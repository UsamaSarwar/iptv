const INDEXNOW_KEY = "ab045a05655e44a8905085dff8b50b72";
const HOST = "iptv.usama.dev";
const BASE_URL = `https://${HOST}`;
const KEY_LOCATION = `${BASE_URL}/${INDEXNOW_KEY}.txt`;
const BATCH_SIZE = 10_000;

const PROVIDERS = [
  { name: "IndexNow", url: "https://api.indexnow.org/indexnow" },
  { name: "Bing", url: "https://www.bing.com/indexnow" },
  { name: "Yandex", url: "https://yandex.com/indexnow" },
  { name: "Naver", url: "https://searchadvisor.naver.com/indexnow" },
  { name: "Yep", url: "https://indexnow.yep.com/indexnow" },
];

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out.length ? out : [[]];
}

function extractUrlsFromSitemap(xml) {
  const urls = [];
  const re = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
  let match;
  while ((match = re.exec(xml)) !== null) {
    urls.push(match[1].trim());
  }
  return urls;
}

async function fetchUrlsFromSitemap() {
  const res = await fetch(`${BASE_URL}/sitemap.xml`, {
    headers: { Accept: "application/xml,text/xml,*/*" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Sitemap HTTP ${res.status}`);
  const urls = extractUrlsFromSitemap(await res.text());
  if (urls.length === 0) throw new Error("Sitemap contained no URLs");
  return urls;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * IndexNow engines fetch the key file to verify ownership, so make sure production serves it.
 */
async function waitForKeyFile({ attempts = 12, delayMs = 5000 } = {}) {
  for (let i = 1; i <= attempts; i++) {
    try {
      const res = await fetch(KEY_LOCATION, { cache: "no-store" });
      const body = res.ok ? (await res.text()).trim() : "";
      if (res.ok && body === INDEXNOW_KEY) {
        console.log(`[IndexNow] Key file verified at ${KEY_LOCATION}`);
        return true;
      }
      console.log(
        `[IndexNow] Key not ready yet (attempt ${i}/${attempts}, HTTP ${res.status})`
      );
    } catch (err) {
      console.log(
        `[IndexNow] Key check failed (attempt ${i}/${attempts}): ${err.message}`
      );
    }
    if (i < attempts) await sleep(delayMs);
  }
  return false;
}

function isVerificationPending(status, error) {
  if (status === 202) return true;
  const text = String(error || "");
  return (
    status === 403 &&
    (/SiteVerificationNotCompleted/i.test(text) ||
      /key couldn't be loaded/i.test(text) ||
      /Failed to get key file/i.test(text) ||
      /Forbidden/i.test(text))
  );
}

async function submitProvider(provider, urlList) {
  const batches = chunk(urlList, BATCH_SIZE);
  let lastStatus = 0;

  for (const batch of batches) {
    if (batch.length === 0) continue;

    const res = await fetch(provider.url, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key: INDEXNOW_KEY,
        keyLocation: KEY_LOCATION,
        urlList: batch,
      }),
    });

    lastStatus = res.status;
    const body = await res.text().catch(() => "");

    // 200 OK / 202 Accepted (verification pending) count as success
    if (res.ok || res.status === 202) {
      continue;
    }

    return {
      provider: provider.name,
      ok: false,
      pending: isVerificationPending(res.status, body),
      status: res.status,
      error: body.slice(0, 300) || res.statusText,
    };
  }

  return {
    provider: provider.name,
    ok: true,
    pending: lastStatus === 202,
    status: lastStatus || 200,
  };
}

async function main() {
  const isCI = process.env.CI === "true" || process.env.GITHUB_ACTIONS === "true";
  const force = process.env.INDEXNOW_FORCE === "1";

  // Only run when explicitly forced or configured
  if (!force && !isCI) {
    console.log(
      `[IndexNow] Skipping submit (Run with INDEXNOW_FORCE=1 to trigger IndexNow submission)`
    );
    return;
  }

  console.log("[IndexNow] Checking that key file is publicly reachable...");
  const keyReady = await waitForKeyFile({ attempts: 3, delayMs: 2000 });

  if (!keyReady) {
    console.warn(
      "[IndexNow] Key file not live yet (expected on first deploy before outputs go public). Daily cron / next deploy will retry."
    );
    return;
  }

  console.log("[IndexNow] Submitting URLs to all providers...");

  const urls = await fetchUrlsFromSitemap();
  console.log(`[IndexNow] Submitting ${urls.length} URLs to ${PROVIDERS.length} providers`);

  const results = await Promise.all(PROVIDERS.map((p) => submitProvider(p, urls)));

  for (const result of results) {
    if (result.ok) {
      const note = result.pending ? " (verification pending)" : "";
      console.log(`[IndexNow] ${result.provider}: OK (HTTP ${result.status})${note}`);
    } else if (result.pending) {
      console.warn(
        `[IndexNow] ${result.provider}: verification pending (HTTP ${result.status}) — will succeed on next run`
      );
    } else {
      console.warn(
        `[IndexNow] ${result.provider}: FAILED (HTTP ${result.status}) ${result.error || ""}`
      );
    }
  }

  const okCount = results.filter((r) => r.ok).length;
  console.log(`[IndexNow] Done — ${okCount}/${results.length} providers accepted submissions`);
}

main().catch((err) => {
  // Never fail the deploy because of IndexNow
  console.warn("[IndexNow] Submit failed (non-fatal):", err);
  process.exit(0);
});
