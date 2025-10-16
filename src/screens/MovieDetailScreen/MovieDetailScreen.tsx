import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    Dimensions,
    SafeAreaView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { api } from '../../services/api';

type MovieDetailRouteProp = RouteProp<RootStackParamList, 'MovieDetail'>;
type MovieDetailNavigationProp = StackNavigationProp<RootStackParamList, 'MovieDetail'>;

interface MovieDetail {
    id: number;
    title: string;
    overview: string;
    release_date: string;
    poster_path: string;
    backdrop_path: string;
    runtime?: number;
    vote_average?: number;
    genres?: { id: number; name: string }[];
    videos?: {
        results: { key: string; site: string; type: string }[];
    };
}

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const { width } = Dimensions.get('window');

// Genre color mapping
const getGenreColor = (genreName: string): string => {
    const colors: { [key: string]: string } = {
        'Action': '#15d2bc',
        'Comedy': '#C364C5',
        'Drama': '#4E4E50',
        'Thriller': '#C364C5',
        'Science Fiction': '#5454D4',
        'Science': '#5454D4',
        'Fiction': '#FFA235',
        'Horror': '#FF4458',
        'Romance': '#FF6B9D',
        'Adventure': '#00D9FF',
        'Fantasy': '#9B59B6',
        'Animation': '#F39C12',
        'Crime': '#E74C3C',
        'Mystery': '#8E44AD',
    };
    return colors[genreName] || '#95A5A6';
};

const MovieDetailScreen = () => {
    const navigation = useNavigation<MovieDetailNavigationProp>();
    const route = useRoute<MovieDetailRouteProp>();
    const { movieId } = route.params;

    const [movie, setMovie] = useState<MovieDetail | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const fetchMovieDetail = async () => {
        try {
            const res = await api.get(`/movie/${movieId}`, {
                params: { append_to_response: 'videos' },
            });
            setMovie(res.data);
        } catch (err) {
            console.error('Error fetching movie detail:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMovieDetail();
    }, []);

    if (loading) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator size="large" color="#61c3f2" />
            </View>
        );
    }

    if (!movie) return null;

    // Find trailer video
    const trailer = movie.videos?.results?.find(
        (v) => v.type === 'Trailer' && v.site === 'YouTube'
    );
    const trailerUrl = trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : null;

    const releaseDate = movie.release_date
        ? new Date(movie.release_date).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        })
        : 'TBA';

    return (
        <View style={styles.container}>
            {/* Back Button Header */}
            <SafeAreaView style={styles.headerContainer}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="chevron-back-outline" size={22} color="#fff" />
                    <Text style={styles.backText}>Watch</Text>
                </TouchableOpacity>
            </SafeAreaView>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Backdrop/Poster Image with Overlay */}
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: `${IMAGE_BASE_URL}${movie.backdrop_path || movie.poster_path}` }}
                        style={styles.backdropImage}
                    />
                    {/* Dark overlay gradient */}
                    <View style={styles.overlayGradient} />

                    {/* Content on top of image */}
                    <View style={styles.imageContentContainer}>
                        <Text style={styles.movieTitleOnImage}>{movie.title}</Text>
                        <Text style={styles.releaseDateText}>In Theaters {releaseDate}</Text>

                        {/* Buttons on Image */}
                        <View style={styles.imageButtonContainer}>
                            <TouchableOpacity
                                style={[styles.button, styles.primaryButton]}
                                onPress={() => navigation.navigate('SeatMapping', {
                                    movieTitle: movie.title
                                })}
                            >
                                <Text style={styles.buttonTextPrimary}>Get Tickets</Text>
                            </TouchableOpacity>

                            {trailerUrl && (
                                <TouchableOpacity
                                    style={[styles.button, styles.secondaryButton]}
                                    onPress={() => navigation.navigate('TrailerPlayback', { trailerUrl })}
                                >
                                    <Text style={styles.buttonTextSecondary}>▶ Watch Trailer</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                </View>

                {/* Movie Info - White Card Section */}
                <View style={styles.contentCard}>
                    {/* Genre Badges */}
                    <View style={styles.genreContainer}>
                        <Text style={styles.genreLabel}>Genres</Text>
                        <View style={styles.genreBadgesContainer}>
                            {movie.genres?.map((genre) => (
                                <View
                                    key={genre.id}
                                    style={[
                                        styles.genreBadge,
                                        { backgroundColor: getGenreColor(genre.name) }
                                    ]}
                                >
                                    <Text style={styles.genreBadgeText}>{genre.name}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* Overview */}
                    <View style={styles.overviewContainer}>
                        <Text style={styles.sectionTitle}>Overview</Text>
                        <Text style={styles.overviewText}>{movie.overview}</Text>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1a1a2e',
    },
    headerContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
        backgroundColor: 'transparent',
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        gap: 2,
    },
    backText: {
        fontSize: 20,
        color: '#fff',
        fontWeight: '400',
        paddingLeft: 20,
    },
    scrollView: {
        flex: 1,
    },
    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1a1a2e',
    },
    imageContainer: {
        width: width,
        height: 450,
        position: 'relative',
    },
    backdropImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    overlayGradient: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    imageContentContainer: {
        position: 'absolute',
        bottom: 30,
        left: 0,
        right: 0,
        paddingHorizontal: 20,
        alignItems: 'center',
    },
    movieTitleOnImage: {
        fontSize: 28,
        fontWeight: '400',
        color: '#f4cb15',
        textAlign: 'center',
        marginBottom: 8,
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 10,
    },
    releaseDateText: {
        fontSize: 18,
        color: '#ffffff',
        marginBottom: 20,
        fontWeight: '500',
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 5,
    },
    imageButtonContainer: {
        width: '70%',
        gap: 12,
    },
    button: {
        borderRadius: 8,
        paddingVertical: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primaryButton: {
        backgroundColor: '#61c3f2',
    },
    secondaryButton: {
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    buttonTextPrimary: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    buttonTextSecondary: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    contentCard: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        marginTop: -20,
        paddingTop: 24,
        paddingHorizontal: 20,
        paddingBottom: 30,
    },
    genreContainer: {
        marginBottom: 24,
    },
    genreLabel: {
        fontSize: 18,
        color: "black",
        marginBottom: 12,
        fontWeight: '600',
    },
    genreBadgesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    genreBadge: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    genreBadgeText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '600',
    },
    overviewContainer: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#2e2739',
        marginBottom: 12,
    },
    overviewText: {
        fontSize: 14,
        lineHeight: 22,
        color: '#6e6e6e',
    },
});

export default MovieDetailScreen;