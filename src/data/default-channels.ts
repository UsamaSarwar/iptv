import { IPTVChannel } from "@/types/iptv";

export const DEFAULT_CHANNELS: IPTVChannel[] = [
	// FEATURED / SPOTLIGHT
	{
		id: "nasa-tv-hd",
		name: "NASA TV HD",
		group: "Documentary & Science",
		url: "https://ntv1.akamaized.net/hls/live/2014075/NASA-NTV1-HLS/master.m3u8",
		logo: "/logos/nasa.svg",
		quality: "HD",
		country: "United States",
		language: "English",
		featured: true,
		description:
			"Experience the universe live from the International Space Station, rocket launches, deep-space explorations, and scientific missions with official NASA coverage.",
		backdrop:
			"https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=70&w=1200&auto=format&fit=crop",
	},
	{
		id: "redbull-tv",
		name: "Red Bull TV",
		group: "Sports & Action",
		url: "https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8",
		logo: "/icon-192.png",
		quality: "FHD",
		country: "Austria",
		language: "English",
		featured: true,
		description:
			"High adrenaline action sports, live world cup events, extreme outdoor adventures, motorsport rallies, and ground-breaking documentaries.",
		backdrop:
			"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=70&w=1200&auto=format&fit=crop",
	},
	{
		id: "al-jazeera-en",
		name: "Al Jazeera English",
		group: "News",
		url: "https://live-hls-apps-aje-fa.getaj.net/AJE/index.m3u8",
		logo: "/icon-192.png",
		quality: "HD",
		country: "Qatar",
		language: "English",
		featured: true,
		description:
			"Unbiased global breaking news coverage, investigative reports, in-depth analysis, and international debates around the clock.",
		backdrop:
			"https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=70&w=1200&auto=format&fit=crop",
	},
	{
		id: "abc-news-live",
		name: "ABC News Live",
		group: "News",
		url: "https://abcnews-streams.akamaized.net/hls/live/2023560/abcnewshudson1/master.m3u8",
		logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/ABC_News_Live_logo_2021.svg/960px-ABC_News_Live_logo_2021.svg.png",
		quality: "FHD",
		country: "United States",
		language: "English",
		featured: true,
		description:
			"24/7 breaking news coverage, live special reports, and in-depth journalism from ABC News.",
		backdrop:
			"https://images.unsplash.com/photo-1495020689067-958852a7765e?q=70&w=1200&auto=format&fit=crop",
	},

	// PAKISTAN LIVE STREAMS
	{
		id: "discover-pakistan",
		name: "Discover Pakistan HD",
		group: "Documentary & Science",
		url: "https://livecdn.live247stream.com/discoverpakistan/web/playlist.m3u8",
		logo: "https://i.imgur.com/IJH47fJ.png",
		quality: "FHD",
		country: "Pakistan",
		language: "Urdu",
		featured: true,
		description:
			"Pakistan's premier tourism, nature, culture, and heritage satellite television channel in crystal clear 1080p.",
		backdrop:
			"https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=60&w=1000&auto=format&fit=crop",
	},
	{
		id: "dunya-news-pk",
		name: "Dunya News HD",
		group: "News",
		url: "https://imob.dunyanews.tv/livehd/ngrp:dunyalivehd_2_all/playlist.m3u8",
		logo: "https://i.imgur.com/1PbtW0y.png",
		quality: "HD",
		country: "Pakistan",
		language: "Urdu",
		featured: false,
		description:
			"24/7 breaking news, current affairs, talk shows, political analysis, and live updates from across Pakistan.",
		backdrop:
			"https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=70&w=1200&auto=format&fit=crop",
	},
	{
		id: "abn-urdu-pk",
		name: "ABN Urdu",
		group: "News",
		url: "https://mediaserver.abnvideos.com/streams/abnurdu.m3u8",
		logo: "https://i.imgur.com/Y9ScPIl.png",
		quality: "SD",
		country: "Pakistan",
		language: "Urdu",
		featured: false,
		description:
			"Live Urdu satellite broadcast featuring community news, global bulletins, and lifestyle coverage.",
		backdrop:
			"https://images.unsplash.com/photo-1495020689067-958852a7765e?q=70&w=1200&auto=format&fit=crop",
	},

	// ENTERTAINMENT & MOVIES
	{
		id: "00s-replay-movies",
		name: "00s Replay",
		group: "Movies & Cinema",
		url: "https://jmp2.uk/plu-62ba60f059624e000781c436.m3u8",
		logo: "https://images.pluto.tv/channels/62ba60f059624e000781c436/colorLogoPNG.png",
		quality: "HD",
		country: "United States",
		language: "English",
		featured: true,
		description:
			"Iconic cinematic hits, blockbuster movies, and classic 2000s entertainment around the clock.",
		backdrop:
			"https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=70&w=1200&auto=format&fit=crop",
	},
	{
		id: "90s-throwback-movies",
		name: "90s Throwback",
		group: "Movies & Cinema",
		url: "https://jmp2.uk/plu-5f4d86f519358a00072b978e.m3u8",
		logo: "https://i.imgur.com/KoGko6M.png",
		quality: "HD",
		country: "United States",
		language: "English",
		featured: false,
		description:
			"Retro 90s cinema, cult film favorites, beloved comedies, and nostalgic cinema classics.",
		backdrop:
			"https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=70&w=1200&auto=format&fit=crop",
	},
	{
		id: "50-cent-action",
		name: "50 Cent Action",
		group: "Movies & Cinema",
		url: "https://jmp2.uk/plu-68487fb3f212bedacf5a53e3.m3u8",
		logo: "https://provider-static.plex.tv/epg/cms/production/bcfb9977-809f-49ae-acc7-430f2c6ffb26/50CentAction_Logo_1500x1000_DarkBG_-_Chris_Connors.png",
		quality: "HD",
		country: "United States",
		language: "English",
		featured: false,
		description:
			"High-octane action thrillers, martial arts showdowns, heist flicks, and pulse-pounding drama.",
		backdrop:
			"https://images.unsplash.com/photo-1485846234645-a62644f84728?q=70&w=1200&auto=format&fit=crop",
	},

	// SPORTS
	{
		id: "world-poker-tour",
		name: "World Poker Tour",
		group: "Sports & Action",
		url: "https://amg00477-samsungelectron-worldpokertour-samsunguk-81igb.amagi.tv/playlist/amg00477-samsungelectron-worldpokertour-samsunguk/playlist.m3u8",
		logo: "/icon-192.png",
		quality: "HD",
		country: "United States",
		language: "English",
		featured: false,
		description:
			"High-stakes tournament poker series, championship finals, celebrity showdowns, and iconic player profiles.",
		backdrop:
			"https://images.unsplash.com/photo-1511193311914-0346f16efe90?q=70&w=1200&auto=format&fit=crop",
	},

	// TECH & NATURE
	{
		id: "wild-earth",
		name: "WildEarth TV",
		group: "Documentary & Science",
		url: "https://wildearth-xumo.amagi.tv/master.m3u8",
		logo: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=320&auto=format&fit=crop",
		quality: "FHD",
		country: "South Africa",
		language: "English",
		featured: true,
		description:
			"Live African safaris, wilderness game drives, magnificent wildlife tracking in real-time with expert naturalists.",
		backdrop:
			"https://images.unsplash.com/photo-1516426122078-c23e76319801?q=70&w=1200&auto=format&fit=crop",
	},
];

export const POPULAR_PLAYLIST_SOURCES = [
	{
		name: "IPTV-org News Broadcasts",
		url: "https://iptv-org.github.io/iptv/categories/news.m3u",
		description: "24/7 global news networks, live breaking reports, and financial journalism.",
	},
	{
		name: "IPTV-org English Channels",
		url: "https://iptv-org.github.io/iptv/languages/eng.m3u",
		description:
			"English language live streams including international news, documentaries, and lifestyle.",
	},
	{
		name: "IPTV-org Movies & Cinema",
		url: "https://iptv-org.github.io/iptv/categories/movies.m3u",
		description: "Public broadcast movie streams and classic cinema channels.",
	},
	{
		name: "IPTV-org Sports Broadcasts",
		url: "https://iptv-org.github.io/iptv/categories/sports.m3u",
		description: "Motorsports, extreme athletics, football, and fitness streams.",
	},
	{
		name: "IPTV-org Music & Concerts",
		url: "https://iptv-org.github.io/iptv/categories/music.m3u",
		description: "Electronic, pop, rock, classical and 24/7 music video television.",
	},
	{
		name: "IPTV-org Entertainment & Series",
		url: "https://iptv-org.github.io/iptv/categories/entertainment.m3u",
		description: "Entertainment broadcasts, comedy, drama, and general television.",
	},
];
