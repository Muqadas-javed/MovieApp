import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Text,
    StatusBar,
    ActivityIndicator,
    SafeAreaView,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { WebView } from 'react-native-webview';
import { RootStackParamList } from '../../navigation/AppNavigator';

type TrailerPlaybackRouteProp = RouteProp<RootStackParamList, 'TrailerPlayback'>;
type TrailerPlaybackNavigationProp = StackNavigationProp<RootStackParamList, 'TrailerPlayback'>;

const TrailerPlaybackScreen = () => {
    const navigation = useNavigation<TrailerPlaybackNavigationProp>();
    const route = useRoute<TrailerPlaybackRouteProp>();
    const { trailerUrl } = route.params;

    const [loading, setLoading] = useState(true);
    const webViewRef = useRef<WebView>(null);

    // Extract YouTube video ID from URL
    const getYouTubeVideoId = (url: string): string | null => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return match && match[2].length === 11 ? match[2] : null;
    };

    const videoId = getYouTubeVideoId(trailerUrl);

    // YouTube embed URL with autoplay
    const embedUrl = videoId
        ? `https://www.youtube.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0&modestbranding=1`
        : null;

    useEffect(() => {
        // Hide status bar for fullscreen experience
        StatusBar.setHidden(true);
        return () => {
            StatusBar.setHidden(false);
        };
    }, []);

    const handleClose = () => {
        navigation.goBack();
    };

    if (!embedUrl) {
        return (
            <SafeAreaView style={styles.errorContainer}>
                <Text style={styles.errorText}>Invalid trailer URL</Text>
                <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
                    <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    return (
        <View style={styles.container}>
            {/* Close Button */}
            <TouchableOpacity style={styles.doneButton} onPress={handleClose}>
                <Text style={styles.doneButtonText}>✕ Done</Text>
            </TouchableOpacity>

            {/* Loading Indicator */}
            {loading && (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#fff" />
                    <Text style={styles.loadingText}>Loading trailer...</Text>
                </View>
            )}

            {/* YouTube WebView */}
            <WebView
                ref={webViewRef}
                source={{ uri: embedUrl }}
                style={styles.webView}
                allowsFullscreenVideo
                allowsInlineMediaPlayback
                mediaPlaybackRequiresUserAction={false}
                javaScriptEnabled
                domStorageEnabled
                onLoadStart={() => setLoading(true)}
                onLoadEnd={() => setLoading(false)}
                onError={() => {
                    setLoading(false);
                    console.error('WebView error');
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    doneButton: {
        position: 'absolute',
        top: 50,
        right: 20,
        zIndex: 10,
        backgroundColor: 'rgba(0,0,0,0.7)',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 20,
    },
    doneButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    webView: {
        flex: 1,
        backgroundColor: '#000',
    },
    loadingContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000',
        zIndex: 5,
    },
    loadingText: {
        color: '#fff',
        fontSize: 16,
        marginTop: 16,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000',
        padding: 20,
    },
    errorText: {
        color: '#fff',
        fontSize: 18,
        marginBottom: 24,
        textAlign: 'center',
    },
    closeButton: {
        backgroundColor: '#61c3f2',
        paddingHorizontal: 32,
        paddingVertical: 14,
        borderRadius: 12,
    },
    closeButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default TrailerPlaybackScreen;