import { create } from 'zustand';
import { api } from '../services/api';

interface Movie {
    id: number;
    title: string;
    poster_path: string;
    backdrop_path: string; // ✅ ADD THIS - for full-width cards
    release_date: string;
    overview: string;
    vote_average?: number; // ✅ ADD THIS - for ratings (optional)
}

interface MovieStore {
    movies: Movie[];
    loading: boolean;
    error: string | null; // ✅ ADD THIS - for error messages
    fetchUpcomingMovies: () => Promise<void>;
}

export const useMovieStore = create<MovieStore>((set) => ({
    movies: [],
    loading: false,
    error: null, // ✅ ADD THIS

    fetchUpcomingMovies: async () => {
        try {
            set({ loading: true, error: null }); // ✅ CHANGE: Reset error

            console.log('🎬 Fetching upcoming movies...'); // ✅ ADD: Debug log

            const response = await api.get('/movie/upcoming');

            console.log('✅ Movies fetched:', response.data.results.length); // ✅ ADD: Success log

            set({
                movies: response.data.results || [], // ✅ CHANGE: Add fallback
                loading: false,
                error: null // ✅ ADD: Clear error on success
            });
        } catch (error: any) { // ✅ CHANGE: Type the error
            console.error('❌ Failed to fetch movies:', error); // ✅ CHANGE: Better log

            // ✅ ADD: Determine error message
            let errorMessage = 'Failed to fetch movies';

            if (error.response?.status === 401) {
                errorMessage = 'Invalid API Key - Please check your TMDB API key';
            } else if (error.response?.status === 404) {
                errorMessage = 'API endpoint not found';
            } else if (!error.response) {
                errorMessage = 'Network error - Check your internet connection';
            }

            set({
                loading: false,
                error: errorMessage,
                movies: []
            });
        }
    },
}));