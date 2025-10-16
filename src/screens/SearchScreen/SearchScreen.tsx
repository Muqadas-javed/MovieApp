import React, { useState, useEffect } from "react";
import {
    View,
    TextInput,
    FlatList,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    Keyboard,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { CompositeNavigationProp } from "@react-navigation/native";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList, TabParamList } from "../../navigation/AppNavigator";
import { api } from "../../services/api";
import comdey from '../../assets/Images/comedy.png';
import crime from '../../assets/Images/crime.png';
import family from '../../assets/Images/family.png';
import Doctumentation from '../../assets/Images/doct.png';
import Drama from '../../assets/Images/drama.png';
import holiday from '../../assets/Images/holiday.png';
import fantasy from '../../assets/Images/fantasy.png';
import horror from '../../assets/Images/horror.png';
import Scific from '../../assets/Images/Scific.png';
import thriller from '../../assets/Images/thriller.png';
import Ionicons from 'react-native-vector-icons/Ionicons';

type SearchScreenNavigationProp = CompositeNavigationProp<
    BottomTabNavigationProp<TabParamList, 'Search'>,
    StackNavigationProp<RootStackParamList>
>;

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

interface SearchResult {
    id: number;
    title: string;
    poster_path: string;
    release_date: string;
    overview: string;
}

interface Genre {
    id: number;
    name: string;
    image: string;
}

const GENRES: Genre[] = [
    { id: 35, name: "Comedies", image: comdey },
    { id: 80, name: "Crime", image: crime },
    { id: 18, name: "Family", image: family },
    { id: 99, name: "Documentaries", image: Doctumentation },
    { id: 18, name: "Dramas", image: Drama },
    { id: 14, name: "Fantasy", image: fantasy },
    { id: 10751, name: "Holidays", image: holiday },
    { id: 27, name: "Horror", image: horror },
    { id: 878, name: "Sci-Fi", image: Scific },
    { id: 53, name: "Thriller", image: thriller },
];

const SearchScreen = () => {
    const navigation = useNavigation<SearchScreenNavigationProp>();
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResult[]>([]);
    const [loading, setLoading] = useState(false);
    const [showGenres, setShowGenres] = useState(true);

    const searchMovies = async (text: string) => {
        if (!text || text.trim().length < 2) {
            setResults([]);
            setShowGenres(true);
            return;
        }
        setShowGenres(false);
        setLoading(true);
        try {
            const res = await api.get("/search/movie", {
                params: {
                    query: text.trim(),
                },
            });
            setResults(res.data.results || []);
        } catch (err) {
            console.error("Error searching movies:", err);
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            if (query.length >= 2) {
                searchMovies(query);
            } else {
                setResults([]);
                setShowGenres(true);
            }
        }, 500);
        return () => clearTimeout(delayDebounce);
    }, [query]);

    const handleClearSearch = () => {
        setQuery("");
        setResults([]);
        setShowGenres(true);
        Keyboard.dismiss();
    };

    const handleGenrePress = (genreId: number, genreName: string) => {
        Keyboard.dismiss();
        navigation.navigate("GenreMovies", { genreId, genreName });
    };

    return (
        <View style={styles.container}>
            {/* Search Header */}
            <View style={styles.searchHeader}>
                <View style={styles.searchBarContainer}>
                    <Ionicons name="search-outline" size={20} color="#000" />
                    <TextInput
                        placeholder="TV shows, movies and more"
                        placeholderTextColor="#9ca3af"
                        style={styles.searchInput}
                        value={query}
                        onChangeText={setQuery}
                        autoFocus
                        returnKeyType="search"
                    />
                    <TouchableOpacity onPress={handleClearSearch}>
                        <Ionicons name="close" size={20} color="#000" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Content with padding for bottom navigation */}
            <View style={styles.contentWrapper}>
                {showGenres ? (
                    <FlatList
                        data={GENRES}
                        numColumns={2}
                        columnWrapperStyle={styles.genreRow}
                        keyExtractor={(item) => item.id.toString()}
                        contentContainerStyle={styles.genreListContent}
                        scrollEnabled={true}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={styles.genreCard}
                                onPress={() => handleGenrePress(item.id, item.name)}
                            >
                                <Image
                                    source={typeof item.image === "string" ? { uri: item.image } : item.image}
                                    style={styles.genreImage}
                                />
                                <View style={styles.genreOverlay} />
                                <Text style={styles.genreName}>{item.name}</Text>
                            </TouchableOpacity>
                        )}
                    />
                ) : loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#61c3f2" />
                    </View>
                ) : (
                    <FlatList
                        data={results}
                        keyExtractor={(item) => item.id.toString()}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.listContent}
                        keyboardShouldPersistTaps="handled"
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={styles.resultCard}
                                onPress={() => {
                                    Keyboard.dismiss();
                                    navigation.navigate("MovieDetail", { movieId: item.id });
                                }}
                            >
                                <Image
                                    source={{
                                        uri: item.poster_path
                                            ? `${IMAGE_BASE_URL}${item.poster_path}`
                                            : "https://via.placeholder.com/120x160/cccccc/666666?text=No+Image",
                                    }}
                                    style={styles.posterImage}
                                />
                                <View style={styles.resultInfo}>
                                    <Text style={styles.resultTitle} numberOfLines={2}>
                                        {item.title}
                                    </Text>
                                    <Text style={styles.resultYear}>
                                        {item.release_date
                                            ? new Date(item.release_date).getFullYear()
                                            : "TBA"}
                                    </Text>
                                    {item.overview ? (
                                        <Text style={styles.resultOverview} numberOfLines={2}>
                                            {item.overview}
                                        </Text>
                                    ) : null}
                                </View>
                            </TouchableOpacity>
                        )}
                        ListEmptyComponent={
                            query.length >= 2 && !loading ? (
                                <View style={styles.emptyContainer}>
                                    <Text style={styles.emptyIcon}>🎬</Text>
                                    <Text style={styles.emptyText}>No movies found</Text>
                                    <Text style={styles.emptySubtext}>
                                        Try searching with different keywords
                                    </Text>
                                </View>
                            ) : null
                        }
                    />
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffffff",
    },
    searchHeader: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 12,
        backgroundColor: "#ffffff",
        borderBottomWidth: 1,
        borderBottomColor: "#f0f0f0",
    },
    searchBarContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
        borderRadius: 12,
        paddingHorizontal: 16,
        height: 50,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: "#2e2739",
        marginHorizontal: 8,
    },
    contentWrapper: {
        flex: 1,
        paddingBottom: 0,
    },
    genreListContent: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 20,
    },
    genreRow: {
        justifyContent: "space-between",
        marginBottom: 16,
    },
    genreCard: {
        width: "48%",
        borderRadius: 12,
        overflow: "hidden",
        height: 100,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
    },
    genreImage: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    genreOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0, 0, 0, 0.3)",
    },
    genreName: {
        position: "absolute",
        bottom: 12,
        left: 12,
        fontSize: 16,
        fontWeight: "600",
        color: "#ffffff",
    },
    listContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 20,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    resultCard: {
        flexDirection: "row",
        marginBottom: 16,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: "#f8f9fa",
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    posterImage: {
        width: 150,
        height: 120,
        resizeMode: "cover",
        borderRadius: 12,
        overflow: "hidden",
    },
    resultInfo: {
        flex: 1,
        padding: 12,
        justifyContent: "center",
    },
    resultTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#2e2739",
        marginBottom: 6,
        lineHeight: 22,
    },
    resultYear: {
        fontSize: 13,
        color: "#827d88",
        marginBottom: 6,
    },
    resultOverview: {
        fontSize: 12,
        color: "#9ca3af",
        lineHeight: 16,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 80,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: "600",
        color: "#2e2739",
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: "#827d88",
        textAlign: "center",
    },
});

export default SearchScreen;