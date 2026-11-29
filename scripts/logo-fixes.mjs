/**
 * Channel logo sanitizer shared by sync-channels.mjs and one-off snapshot fixes.
 * Replaces logo URLs that Ahrefs / browsers report as 400/404 with a local asset.
 */

export const LOGO_PLACEHOLDER = "/icon-192.png";

// Wikimedia/axios URLs that 400/404 for crawlers -> self-hosted copies in public/logos/
const SELF_HOSTED = [
  [/WeatherNation_Logo\.svg\//, "/logos/weathernation.png"],
  [/A%26E_Network_logo\.svg\//, "/logos/ae-network.png"],
  [/CTV_Life_Channel_2019\.svg\//, "/logos/ctv-life.png"],
  // Wikimedia SVG often times out / mis-typed for Ahrefs crawler
  [/\/NASA_logo\.svg$/, "/logos/nasa.svg"],
];

// Known-dead remote files (deleted from Wikimedia / removed from CDN)
const DEAD = [
  /images\.axios\.com\//,
  /Red_Bull_TV_logo\.svg/,
  /Al_Jazeera_English_logo\.svg/,
  /World_Poker_Tour_logo\.svg/,
  /KMCT_Monroe%27s_Christian_Television_logo\.png/,
  // Wikimedia Sky Cinema logos (404 for Ahrefs / crawlers)
  /Sky_Cinema_(Action|Collection|Family|Suspense|Uno|Due)_-_Logo_2021\.svg/,
  // Oversized logos Ahrefs flags as "image file size too large"
  /i\.imgur\.com\/6mNQ9mM\.png/,
  /i\.imgur\.com\/1Za9gNQ\.jpg/,
  /MEGOGO_Music_/,
];

// Hosts that consistently return 4xx/5xx or HTML instead of images
const DEAD_HOSTS = [
  "static.wikia.nocookie.net",
  "assets.antenaplay.ro",
  "assets.mbcmood.com",
  "www.primaplay.ro",
  "a.jsrdn.com",
];

function hostOf(url) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return "";
  }
}

export function fixLogo(url) {
  if (!url || typeof url !== "string") return url;
  for (const [re, local] of SELF_HOSTED) if (re.test(url)) return local;
  if (DEAD.some((re) => re.test(url))) return LOGO_PLACEHOLDER;
  if (DEAD_HOSTS.includes(hostOf(url))) return LOGO_PLACEHOLDER;
  return url;
}
