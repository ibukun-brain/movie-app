import { axiosInstance } from "@/lib/axios";
import { Movie, MovieDetailVideoAppendResponse, PaginatedResponse, TVShow } from "@/types";

export async function fetchNowPlayingMovies(query?: any): Promise<PaginatedResponse<Movie>> {
  try {
    const response = await axiosInstance.get("/movie/now_playing");
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function fetchUpcomingMovies(query?: any): Promise<PaginatedResponse<Movie>> {
  try {
    const response = await axiosInstance.get("/movie/upcoming");
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function searchMovies({ queryKey }: { queryKey: any[] }): Promise<PaginatedResponse<Movie>> {
  const query = queryKey[queryKey.length - 1];
  try {
    const response = await axiosInstance.get(`/search/movie?query=${query}`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function getMovieDetail({ queryKey }: { queryKey: any[] }): Promise<MovieDetailVideoAppendResponse> {
  const movieId = queryKey[queryKey.length - 1];
  try {
    const response = await axiosInstance.get(`/movie/${movieId}?append_to_response=videos`);
    return response.data;
  } catch (error) {
    throw error;
  }
}


export async function fetchTrendingMovies(query?: any): Promise<PaginatedResponse<Movie>> {
  try {
    const response = await axiosInstance.get("/trending/movie/week");
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function fetchTVAiringToday(query?: any): Promise<PaginatedResponse<TVShow>> {
  try {
    const response = await axiosInstance.get("/tv/airing_today");
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function fetchTVTopRated(query?: any): Promise<PaginatedResponse<TVShow>> {
  try {
    const response = await axiosInstance.get("/tv/top_rated");
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function fetchTVTrending(query?: any): Promise<PaginatedResponse<TVShow>> {
  try {
    const response = await axiosInstance.get("/trending/tv/week");
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function searchTV({ queryKey }: { queryKey: any[] }): Promise<PaginatedResponse<TVShow>> {
  const query = queryKey[queryKey.length - 1];
  try {
    const response = await axiosInstance.get(`/search/tv?query=${query}`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function getTvDetail({ queryKey }: { queryKey: any[] }): Promise<MovieDetailVideoAppendResponse> {
  const tvId = queryKey[queryKey.length - 1];
  try {
    const response = await axiosInstance.get(`/tv/${tvId}?append_to_response=videos`);
    return response.data;
  } catch (error) {
    throw error;
  }
}