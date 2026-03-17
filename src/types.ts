export interface AnimeItem {
    title: string;
    slug: string;
    image: string;
    status: string;
    type: string;
    sub: string;
    url: string;
}

export interface EpisodeItem {
    title: string;
    slug: string;
    url: string;
    date?: string;
}

export interface SeriesDetail {
    title: string;
    image: string;
    synopsis: string;
    genres: string[];
    status: string;
    type: string;
    released?: string;
    author?: string;
    episodes: EpisodeItem[];
}

export interface EpisodeDetail {
    title: string;
    servers: {
        name: string;
        type: 'embed';
        embedUrl: string;
    }[];
    prevEpisode?: string;
    nextEpisode?: string;
    allEpisodes?: string;
}
