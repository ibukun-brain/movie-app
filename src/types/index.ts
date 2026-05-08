export interface Movie {
    adult: boolean;
    backdrop_path: string | null;
    genre_ids: number[];
    id: number;
    original_language: string;
    original_title: string | null;
    original_name: string | null;
    overview: string;
    popularity: number;
    poster_path: string | null;
    release_date: string;
    title: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
    media_type?: "movie";
    homepage?: string,
}

export interface TVShow {
    adult: boolean;
    backdrop_path: string | null;
    genre_ids: number[];
    id: number;
    origin_country: string[];
    original_language: string;
    original_name: string;
    overview: string;
    popularity: number;
    poster_path: string | null;
    first_air_date: string;
    name: string;
    vote_average: number;
    vote_count: number;
    media_type?: "tv";
    homepage?: string,
}

export interface PaginatedResponse<T> {
    page: number;
    results: T[];
    total_pages: number;
    total_results: number;
}

export interface Video {
    name: string;
    site: string;
    key: string;
    type: string;
    id: string;
}

export type MovieDetailVideoAppendResponse = (Movie | TVShow) & {
    videos: {
        results: Video[]
    }
}