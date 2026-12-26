/**
 * Channels listed in the sitemap and open to search engines. Every other /watch page works but is noindex:
 * thousands of near-identical pages made Google crawl the whole site and index almost none of it.
 * Keep this list to free channels streamed by their own broadcaster, and never add pay-TV channels:
 * copyright complaints count against the whole domain.
 */
export const POPULAR_CHANNEL_IDS = new Set([
  // Built-in channels (src/data/default-channels.ts)
  "nasa-tv-hd", "redbull-tv", "al-jazeera-en", "abc-news-live", "discover-pakistan", "dunya-news-pk",
  "abn-urdu-pk", "world-poker-tour", "wild-earth",
  // News
  "aaj-tak-hd", "abc-news-australia", "africanews-english", "al-arabiya-english", "al-jazeera",
  "al-jazeera-mubasher", "arirang-tv", "cbs-news-247", "cgtn", "cheddar-news", "current-time-tv",
  "dw-arabic", "dw-english", "dw-espanol", "euronews", "euronews-english", "euronews-spanish",
  "france-24-arabic", "france-24-spanish", "gnn-tv", "i24news-english-world", "india-today",
  "livenow-from-fox", "nbc-news-now", "ndtv", "newsmax-tv",
  "republic-tv", "reuters-tv", "scripps-news", "sky-news-arabia", "telesur-english-hd", "ticker-news",
  "trt-arabi", "trt-haber", "un-web-tv", "voa-tv", "wion", "zee-news",
  // Business and weather
  "accuweather-now", "bloomberg-originals", "bloomberg-tv-asia", "bloomberg-tv-europe", "fox-weather",
  "weathernation", "yahoo-finance",
  // Documentary, sport, kids and faith
  "baby-shark-tv", "babyfirst", "cgtn-documentary", "cna-originals", "court-tv", "documentary", "fifa",
  "fuel-tv", "iqraa-quran", "madani-channel-english", "pbs-kids", "pbs-nature", "peace-tv-english",
  "real-madrid-tv-english-hd", "trt-muzik", "yu-gi-oh",
]);
