import React, { useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    Animated,
} from 'react-native';
import { useNavigation, useRoute, RouteProp, CommonActions } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

type BookingSuccessRouteProp = RouteProp<RootStackParamList, 'BookingSuccess'>;
type BookingSuccessNavigationProp = StackNavigationProp<RootStackParamList, 'BookingSuccess'>;

const BookingSuccessScreen = () => {
    const navigation = useNavigation<BookingSuccessNavigationProp>();
    const route = useRoute<BookingSuccessRouteProp>();
    const {
        movieTitle = 'Movie Title',
        selectedSeats = [],
        totalAmount = 0,
        showTime = 'Today, 7:00 PM',
    } = route.params;

    const scaleAnim = new Animated.Value(0);
    const fadeAnim = new Animated.Value(0);

    useEffect(() => {
        // Animate the success icon
        Animated.sequence([
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 50,
                friction: 3,
                useNativeDriver: true,
            }),
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const handleBackToHome = () => {
        navigation.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [{ name: 'MainTabs' }],
            })
        );
    };

    const generateBookingId = () => {
        const timestamp = Date.now().toString().slice(-6);
        const random = Math.floor(Math.random() * 1000);
        return `BK${timestamp}${random}`;
    };

    const bookingId = generateBookingId();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                {/* Success Icon */}
                <Animated.View
                    style={[
                        styles.iconContainer,
                        { transform: [{ scale: scaleAnim }] },
                    ]}
                >
                    <View style={styles.successCircle}>
                        <Text style={styles.checkmark}>✓</Text>
                    </View>
                </Animated.View>

                <Animated.View style={[styles.textContainer, { opacity: fadeAnim }]}>
                    <Text style={styles.successTitle}>Booking Confirmed!</Text>
                    <Text style={styles.successSubtitle}>
                        Your tickets have been successfully booked
                    </Text>

                    {/* Booking Details Card */}
                    <View style={styles.detailsCard}>
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Booking ID</Text>
                            <Text style={styles.detailValue}>{bookingId}</Text>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Movie</Text>
                            <Text style={[styles.detailValue, styles.movieTitle]}>
                                {movieTitle}
                            </Text>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Show Time</Text>
                            <Text style={styles.detailValue}>{showTime}</Text>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Seats</Text>
                            <Text style={styles.detailValue}>
                                {selectedSeats.join(', ')}
                            </Text>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Total Amount</Text>
                            <Text style={[styles.detailValue, styles.totalAmount]}>
                                ${totalAmount.toFixed(2)}
                            </Text>
                        </View>
                    </View>

                    {/* Info Message */}
                    <View style={styles.infoBox}>
                        <Text style={styles.infoIcon}>ℹ️</Text>
                        <Text style={styles.infoText}>
                            A confirmation email has been sent to your registered email address.
                            Please show this booking ID at the cinema counter.
                        </Text>
                    </View>
                </Animated.View>
            </View>

            {/* Bottom Buttons */}
            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={handleBackToHome}
                >
                    <Text style={styles.primaryButtonText}>Back to Home</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => {
                        // In a real app, this would download/share the ticket
                        console.log('Download ticket');
                    }}
                >
                    <Text style={styles.secondaryButtonText}>📥 Download Ticket</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 60,
    },
    iconContainer: {
        alignItems: 'center',
        marginBottom: 30,
    },
    successCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#15d2bc',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        shadowColor: '#15d2bc',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    checkmark: {
        fontSize: 60,
        color: '#fff',
        fontWeight: '700',
    },
    textContainer: {
        alignItems: 'center',
    },
    successTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: '#2e2739',
        marginBottom: 8,
        textAlign: 'center',
    },
    successSubtitle: {
        fontSize: 16,
        color: '#827d88',
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 22,
    },
    detailsCard: {
        width: '100%',
        backgroundColor: '#f8f9fa',
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: '#e5e5e5',
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingVertical: 12,
    },
    detailLabel: {
        fontSize: 14,
        color: '#827d88',
        fontWeight: '500',
        flex: 1,
    },
    detailValue: {
        fontSize: 14,
        color: '#2e2739',
        fontWeight: '600',
        flex: 1,
        textAlign: 'right',
    },
    movieTitle: {
        fontSize: 15,
    },
    totalAmount: {
        fontSize: 18,
        color: '#61c3f2',
    },
    divider: {
        height: 1,
        backgroundColor: '#e5e5e5',
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: '#e6f7ff',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#91d5ff',
        alignItems: 'flex-start',
    },
    infoIcon: {
        fontSize: 20,
        marginRight: 12,
    },
    infoText: {
        flex: 1,
        fontSize: 13,
        color: '#2e2739',
        lineHeight: 20,
    },
    buttonContainer: {
        padding: 20,
        gap: 12,
    },
    primaryButton: {
        backgroundColor: '#61c3f2',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    secondaryButton: {
        backgroundColor: 'transparent',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#e5e5e5',
    },
    secondaryButtonText: {
        color: '#2e2739',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default BookingSuccessScreen;