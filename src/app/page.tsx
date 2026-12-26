import { MainDashboard } from "@/components/main-dashboard";
import { cleanChannelNameAndExtractQuality } from "@/lib/m3u-parser";
import { getChannelSlug } from "@/lib/seo";
import { getAllServerChannels } from "@/lib/server-channels";
import { popularChannels } from "@/lib/sitemap-urls";

export default async function Home() {
  const popular = popularChannels(await getAllServerChannels())
    .map((channel) => ({
      slug: getChannelSlug(channel),
      name: cleanChannelNameAndExtractQuality(channel.name).cleanName,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return <MainDashboard isHomePage popularChannels={popular} />;
}
