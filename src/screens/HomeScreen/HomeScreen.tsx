import React, { useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { StackNavigationProp } from '@react-navigation/stack';
import { useMovieStore } from '../../store/movieStore';
import { RootStackParamList, TabParamList } from '../../navigation/AppNavigator';
import Ionicons from 'react-native-vector-icons/Ionicons';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const { width: SCREEN_WIDTH } = Dimensions.get('window');

type HomeScreenNavigationProp = CompositeNavigationProp<
    BottomTabNavigationProp<TabParamList, 'Watch'>,
    StackNavigationProp<RootStackParamList>
>;

const HomeScreen = () => {
    const { movies, loading, error, fetchUpcomingMovies } = useMovieStore();
    const navigation = useNavigation<HomeScreenNavigationProp>();

    useEffect(() => {
        fetchUpcomingMovies();
    }, [fetchUpcomingMovies]);

    if (loading) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator size="large" color="#0296E5" />
                <Text style={styles.loadingText}>Loading movies...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.loader}>
                <Text style={styles.errorText}>⚠️ {error}</Text>
                <TouchableOpacity
                    style={styles.retryButton}
                    onPress={fetchUpcomingMovies}
                >
                    <Text style={styles.retryButtonText}>Retry</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Watch</Text>
                <TouchableOpacity
                    style={styles.searchIcon}
                    onPress={() => navigation.navigate('Search')}
                >
                    <Ionicons name="search-outline" size={20} color="#000" />
                </TouchableOpacity>
            </View>

            {/* Movie List */}
            <FlatList
                data={movies}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.movieCard}
                        onPress={() => navigation.navigate('MovieDetail', { movieId: item.id })}
                        activeOpacity={0.95}
                    >
                        <Image
                            source={{ uri: `${IMAGE_BASE_URL}${item.backdrop_path || item.poster_path}` }}
                            style={styles.movieImage}
                        />
                        <View style={styles.overlay}>
                            <Text style={styles.movieTitle} numberOfLines={1}>
                                {item.title}
                            </Text>
                        </View>
                    </TouchableOpacity>
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No movies available</Text>
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F6FA',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 40,
        paddingBottom: 20,
        backgroundColor: '#F6F6FA',
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#202C43',
        letterSpacing: 0.5,
    },
    searchIcon: {
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContent: {
        paddingHorizontal: 16,
        paddingTop: 20,
        paddingBottom: 100,
        backgroundColor: "#eaeaf8ff"
    },
    movieCard: {
        marginBottom: 16,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: '#fff',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        height: 210,
    },
    movieImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    overlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 16,
        paddingVertical: 14,
        justifyContent: 'flex-end',
    },
    movieTitle: {
        fontSize: 18,
        fontWeight: '500',
        color: '#FFFFFF',
        textShadowColor: 'rgba(0, 0, 0, 0.6)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 4,
    },
    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F6F6FA',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 15,
        color: '#67686D',
        fontWeight: '400',
    },
    errorText: {
        fontSize: 15,
        color: '#d32f2f',
        textAlign: 'center',
        paddingHorizontal: 32,
        lineHeight: 22,
    },
    retryButton: {
        marginTop: 20,
        paddingHorizontal: 28,
        paddingVertical: 12,
        backgroundColor: '#0296E5',
        borderRadius: 8,
    },
    retryButtonText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
    emptyContainer: {
        paddingVertical: 60,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 15,
        color: '#67686D',
    },
});

export default HomeScreen;