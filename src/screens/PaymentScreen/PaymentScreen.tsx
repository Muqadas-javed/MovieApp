import React, { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useBookingStore } from "../../store/seatStore";

const paymentOptions = [
    { id: "card", label: "Credit / Debit Card" },
    { id: "wallet", label: "Wallet" },
    { id: "applepay", label: "Apple Pay" },
    { id: "cod", label: "Cash on Delivery" },
];

export default function PaymentScreen() {
    const navigation = useNavigation();
    const { selectedSeats, clearBooking } = useBookingStore();
    const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

    const totalPrice = selectedSeats.length * 12; // assume $12 per ticket

    const handleConfirm = () => {
        alert(`✅ Booking Confirmed!\nSeats: ${selectedSeats.join(", ")}\nPaid via: ${selectedMethod}`);
        clearBooking();
        navigation.navigate("Home" as never);
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Selected Seats</Text>
            <Text style={styles.seats}>
                {selectedSeats.length > 0 ? selectedSeats.join(", ") : "No seats selected"}
            </Text>

            <Text style={styles.title}>Choose Payment Method</Text>
            {paymentOptions.map((opt) => (
                <TouchableOpacity
                    key={opt.id}
                    style={[
                        styles.option,
                        selectedMethod === opt.id && styles.selectedOption,
                    ]}
                    onPress={() => setSelectedMethod(opt.id)}
                >
                    <Text
                        style={[
                            styles.optionText,
                            selectedMethod === opt.id && styles.selectedText,
                        ]}
                    >
                        {opt.label}
                    </Text>
                </TouchableOpacity>
            ))}

            <View style={styles.summaryBox}>
                <Text style={styles.summaryText}>
                    Total: ${totalPrice.toFixed(2)}
                </Text>
            </View>

            <TouchableOpacity
                style={[
                    styles.confirmButton,
                    !selectedMethod && { opacity: 0.6 },
                ]}
                disabled={!selectedMethod}
                onPress={handleConfirm}
            >
                <Text style={styles.confirmText}>Confirm Booking</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: "#fff",
        flexGrow: 1,
    },
    title: {
        fontSize: 18,
        fontWeight: "600",
        marginTop: 20,
        marginBottom: 10,
    },
    seats: {
        fontSize: 16,
        color: "#333",
    },
    option: {
        padding: 15,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 10,
        marginBottom: 12,
    },
    selectedOption: {
        borderColor: "#007bff",
        backgroundColor: "#e8f0fe",
    },
    optionText: {
        fontSize: 16,
    },
    selectedText: {
        color: "#007bff",
        fontWeight: "600",
    },
    summaryBox: {
        marginTop: 20,
        padding: 15,
        borderRadius: 10,
        backgroundColor: "#f5f5f5",
    },
    summaryText: {
        fontSize: 16,
        fontWeight: "600",
        textAlign: "right",
    },
    confirmButton: {
        marginTop: 30,
        backgroundColor: "#007bff",
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: "center",
    },
    confirmText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },
});
