import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import Ionicons from 'react-native-vector-icons/Ionicons';

type SeatMappingRouteProp = RouteProp<RootStackParamList, 'SeatMapping'>;
type SeatMappingNavigationProp = StackNavigationProp<RootStackParamList, 'SeatMapping'>;

type SeatStatus = 'available' | 'selected' | 'occupied' | 'vip';

interface Seat {
    id: string;
    row: string;
    number: number;
    status: SeatStatus;
    price: number;
}

const SEAT_PRICE = 50;
const VIP_SEAT_PRICE = 65;
const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
const SEATS_PER_ROW = 18;

const SeatMappingScreen = () => {
    const navigation = useNavigation<SeatMappingNavigationProp>();
    const route = useRoute<SeatMappingRouteProp>();
    const { movieTitle, showTime } = route.params;

    // Initialize seats
    const [seats, setSeats] = useState<Seat[]>(() => {
        const allSeats: Seat[] = [];
        const occupiedSeats = [
            'A2', 'A5', 'A8', 'A12', 'B3', 'B7', 'B10', 'B15',
            'C1', 'C4', 'C9', 'C14', 'D2', 'D6', 'D11', 'D16',
            'E3', 'E8', 'E12', 'F1', 'F5', 'F10', 'F15',
        ];
        const vipSeats = ['I', 'J'];

        ROWS.forEach((row) => {
            for (let i = 1; i <= SEATS_PER_ROW; i++) {
                const seatId = `${row}${i}`;
                let status: SeatStatus = 'available';

                if (occupiedSeats.includes(seatId)) {
                    status = 'occupied';
                } else if (vipSeats.includes(row)) {
                    status = 'vip';
                }

                allSeats.push({
                    id: seatId,
                    row,
                    number: i,
                    status,
                    price: vipSeats.includes(row) ? VIP_SEAT_PRICE : SEAT_PRICE,
                });
            }
        });
        return allSeats;
    });

    const handleSeatPress = (seatId: string) => {
        setSeats((prevSeats) =>
            prevSeats.map((seat) => {
                if (seat.id === seatId && seat.status !== 'occupied') {
                    return {
                        ...seat,
                        status: seat.status === 'selected' ? seat.status === 'vip' ? 'vip' : 'available' : 'selected',
                    };
                }
                return seat;
            })
        );
    };

    const selectedSeats = seats.filter((seat) => seat.status === 'selected');
    const totalAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

    const handleProceedToPayment = () => {
        if (selectedSeats.length === 0) return;

        navigation.navigate('Payment', {
            totalAmount,
            selectedSeats: selectedSeats.map((s) => s.id),
        });
    };

    const getSeatsByRow = (row: string) => {
        return seats.filter((seat) => seat.row === row);
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={28} color="#2e2739" />
                </TouchableOpacity>
                <View style={styles.headerTitles}>
                    <Text style={styles.movieTitleHeader}>{movieTitle || 'The King\'s Man'}</Text>
                    <Text style={styles.showTimeHeader}>
                        {showTime || 'March 5, 2025 | 12:30 Hall 1'}
                    </Text>
                </View>
                <View style={{ width: 28 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollContent}>
                {/* Screen */}
                <View style={styles.screenContainer}>
                    <View style={styles.screen} />
                    <Text style={styles.screenText}>SCREEN</Text>
                </View>

                {/* Seat Grid */}
                <View style={styles.seatsContainer}>
                    {ROWS.map((row) => (
                        <View key={row} style={styles.rowContainer}>
                            <Text style={styles.rowLabel}>{row}</Text>
                            <View style={styles.seatsRow}>
                                {getSeatsByRow(row).map((seat) => (
                                    <TouchableOpacity
                                        key={seat.id}
                                        style={[
                                            styles.seat,
                                            seat.status === 'selected' && styles.seatSelected,
                                            seat.status === 'occupied' && styles.seatOccupied,
                                            seat.status === 'vip' && styles.seatVip,
                                        ]}
                                        onPress={() => handleSeatPress(seat.id)}
                                        disabled={seat.status === 'occupied'}
                                    >
                                        {seat.status === 'selected' && (
                                            <Ionicons name="checkmark" size={12} color="#fff" />
                                        )}
                                    </TouchableOpacity>
                                ))}
                            </View>
                            <Text style={styles.rowLabel}>{row}</Text>
                        </View>
                    ))}
                </View>

                {/* Legend */}
                <View style={styles.legendContainer}>
                    <View style={styles.zoomContainer}>
                        <TouchableOpacity style={styles.zoomButton}>
                            <Text style={styles.zoomText}>+</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.zoomButton}>
                            <Text style={styles.zoomText}>−</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.legendRow}>

                        <View style={styles.legendItem}>
                            <View style={[styles.legendBox, styles.legendSelected]} />
                            <Text style={styles.legendText}>Selected</Text>
                        </View>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendBox, styles.legendOccupied]} />
                            <Text style={styles.legendText}>Not available</Text>
                        </View>
                    </View>
                    <View style={styles.legendRow}>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendBox, styles.legendVip]} />
                            <Text style={styles.legendText}>VIP (160$)</Text>
                        </View>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendBox, styles.legendAvailable]} />
                            <Text style={styles.legendText}>Regular (50 $)</Text>
                        </View>
                    </View>
                </View>

                {/* Zoom Controls */}

            </ScrollView>

            {/* Bottom Bar */}
            <View style={styles.bottomBar}>
                <View style={styles.selectedInfo}>
                    <Text style={styles.selectedCount}>
                        {selectedSeats.length}/{SEATS_PER_ROW} <Text style={styles.selectedRow}>3 row</Text>
                    </Text>
                    <TouchableOpacity>
                        <Ionicons name="close" size={18} color="#827d88" />
                    </TouchableOpacity>
                </View>
                <View style={styles.divider} />
                <View style={styles.priceSection}>
                    <View>
                        <Text style={styles.priceLabel}>Total Price</Text>
                        <Text style={styles.totalPrice}>${totalAmount}</Text>
                    </View>
                    <TouchableOpacity
                        style={[
                            styles.proceedButton,
                            selectedSeats.length === 0 && styles.proceedButtonDisabled,
                        ]}
                        onPress={handleProceedToPayment}
                        disabled={selectedSeats.length === 0}
                    >
                        <Text style={styles.proceedButtonText}>Proceed to pay</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f8f8',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    headerTitles: {
        flex: 1,
        alignItems: 'center',
    },
    movieTitleHeader: {
        fontSize: 18,
        fontWeight: '700',
        color: '#2e2739',
        marginBottom: 2,
    },
    showTimeHeader: {
        fontSize: 12,
        color: '#61c3f2',
    },
    scrollContent: {
        flex: 1,
        paddingTop: 20,
    },
    screenContainer: {
        alignItems: 'center',
        marginBottom: 30,
    },
    screen: {
        width: '75%',
        height: 6,
        backgroundColor: '#61c3f2',
        borderRadius: 3,
        marginBottom: 8,
    },
    screenText: {
        fontSize: 11,
        color: '#827d88',
        fontWeight: '600',
        letterSpacing: 1,
    },
    seatsContainer: {
        paddingHorizontal: 8,
    },
    rowContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    rowLabel: {
        width: 20,
        fontSize: 11,
        fontWeight: '600',
        color: '#827d88',
        textAlign: 'center',
    },
    seatsRow: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
    },
    seat: {
        width: 24,
        height: 24,
        borderRadius: 4,
        backgroundColor: '#e8e8ec',
        justifyContent: 'center',
        alignItems: 'center',
    },
    seatSelected: {
        backgroundColor: '#f5a623',
    },
    seatOccupied: {
        backgroundColor: '#d0d0d5',
    },
    seatVip: {
        backgroundColor: '#4a3f88',
    },
    legendContainer: {
        marginHorizontal: 16,
        marginTop: 24,
        marginBottom: 20,
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
    },
    legendRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    legendBox: {
        width: 16,
        height: 16,
        borderRadius: 3,
    },
    legendAvailable: {
        backgroundColor: '#e8e8ec',
    },
    legendSelected: {
        backgroundColor: '#f5a623',
    },
    legendOccupied: {
        backgroundColor: '#d0d0d5',
    },
    legendVip: {
        backgroundColor: '#4a3f88',
    },
    legendText: {
        fontSize: 12,
        color: '#827d88',
    },
    zoomContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginBottom: 20,
        gap: 12,
    },
    zoomButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e8e8ec',
    },
    zoomText: {
        fontSize: 20,
        fontWeight: '600',
        color: '#827d88',
    },
    bottomBar: {
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#e8e8ec',
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 16,
    },
    selectedInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
        paddingBottom: 12,
    },
    selectedCount: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2e2739',
    },
    selectedRow: {
        fontSize: 12,
        fontWeight: '500',
        color: '#827d88',
    },
    divider: {
        height: 1,
        backgroundColor: '#e8e8ec',
        marginBottom: 12,
    },
    priceSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    priceLabel: {
        fontSize: 12,
        color: '#827d88',
        marginBottom: 4,
    },
    totalPrice: {
        fontSize: 20,
        fontWeight: '700',
        color: '#2e2739',
    },
    proceedButton: {
        backgroundColor: '#61c3f2',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
    },
    proceedButtonDisabled: {
        backgroundColor: '#d0d0d5',
    },
    proceedButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default SeatMappingScreen;