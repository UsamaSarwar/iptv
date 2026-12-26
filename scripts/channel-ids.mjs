/**
 * Permanent channel ids. The id is the /watch/{id}/ address, so it must be the same on every sync:
 * it comes from the channel name, never from anything random.
 */
const slugify = (text) =>
  String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

function hash(text) {
  let h = 5381;
  for (const char of text) h = (Math.imul(h, 33) ^ char.codePointAt(0)) >>> 0;
  return h.toString(36);
}

/** "Al Jazeera (1080p) [Not 24/7]" -> "al-jazeera" */
const cleanSlug = (name) => slugify(name.replace(/\[[^\]]*\]/g, " ").replace(/\(\d{3,4}[pi]\)/gi, " "));

/**
 * Gives every channel without an id one. The first channel with a name gets the clean id; later ones
 * fall back to the full name, then to a hash of the name and stream address.
 */
export function assignIds(channels) {
  const taken = new Set(channels.filter((c) => c.id).map((c) => slugify(c.id)));
  return channels.map((channel) => {
    if (channel.id) return channel;
    const clean = cleanSlug(channel.name);
    const unique = `${clean || "channel"}-${hash(channel.name + channel.url)}`;
    const id = [clean, slugify(channel.name), unique].find((candidate) => candidate && !taken.has(candidate));
    if (!id) throw new Error(`No free id for ${channel.name} (${channel.url})`);
    taken.add(id);
    return { id, ...channel };
  });
}
