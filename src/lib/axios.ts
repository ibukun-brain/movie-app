import { BASE_API_URL, TMDB_ACCESS_TOKEN } from "@/constants";
import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: BASE_API_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`,
  },
  withCredentials: true,
});
