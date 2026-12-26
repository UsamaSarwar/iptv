import { POPULAR_CHANNEL_IDS } from "@/data/popular-channels";
import { getAllServerChannels } from "@/lib/server-channels";
import { getChannelSlug } from "@/lib/seo";
import { IPTVChannel } from "@/types/iptv";

export const SITE_HOST = "iptv.usama.dev";
export const BASE_URL = `https://${SITE_HOST}`;

export const popularChannels = (channels: IPTVChannel[]) =>
  channels.filter((channel) => POPULAR_CHANNEL_IDS.has(getChannelSlug(channel)));

/**
 * Pages open to search engines: the sitemap lists these, and IndexNow reads the sitemap.
 */
export async function getSitemapUrls(): Promise<string[]> {
  const allChannels = await getAllServerChannels();

  const staticPages = [`${BASE_URL}/`, `${BASE_URL}/terms/`, `${BASE_URL}/privacy/`];

  const channelPages = popularChannels(allChannels).map(
    (channel) => `${BASE_URL}/watch/${getChannelSlug(channel)}/`
  );

  return [...staticPages, ...channelPages];
}
