import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, Text, StyleSheet } from "react-native";
import HomeScreen from "../screens/HomeScreen/HomeScreen";
import MovieDetailScreen from "../screens/MovieDetailScreen/MovieDetailScreen";
import TrailerPlaybackScreen from "../screens/TrailerPlaybackScreen";
import SearchScreen from "../screens/SearchScreen/SearchScreen";
import SeatMappingScreen from "../screens/SeatMappingScreen/SeatMappingScreen";
import PaymentScreen from "../screens/PaymentScreen/PaymentScreen";
import BookingSuccessScreen from "../screens/BookingSuccessScreen/BookingSuccessScreen";
import Ionicons from "react-native-vector-icons/Ionicons";

export type RootStackParamList = {
    MainTabs: undefined;
    MovieDetail: { movieId: number };
    TrailerPlayback: { trailerUrl: string };
    Search: undefined;
    SeatMapping: {
        movieTitle?: string;
        showTime?: string;
    };
    Payment: {
        totalAmount?: number;
        selectedSeats?: string[];
    };
    BookingSuccess: {
        movieTitle?: string;
        selectedSeats?: string[];
        totalAmount?: number;
        showTime?: string;
    };
};

export type TabParamList = {
    Dashboard: undefined;
    Watch: undefined;
    MediaLibrary: undefined;
    More: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const DashboardScreen = () => (
    <View style={styles.placeholderContainer}>
        <Text style={styles.placeholderText}>Dashboard</Text>
    </View>
);

const MediaLibraryScreen = () => (
    <View style={styles.placeholderContainer}>
        <Text style={styles.placeholderText}>Media Library</Text>
    </View>
);

const MoreScreen = () => (
    <View style={styles.placeholderContainer}>
        <Text style={styles.placeholderText}>More</Text>
    </View>
);

// Bottom Tab Navigator
const MainTabs = () => {
    return (
        <Tab.Navigator
            initialRouteName="Watch"
            screenOptions={{
                headerShown: false,

                tabBarStyle: styles.tabBar,
                tabBarActiveTintColor: "#FFFFFF",
                tabBarInactiveTintColor: "#67686D",
                tabBarLabelStyle: styles.tabLabel,
                tabBarItemStyle: styles.tabItem,
            }}
        >
            <Tab.Screen
                name="Dashboard"
                component={DashboardScreen}
                options={{
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons
                            name={focused ? "grid" : "grid-sharp"}
                            size={22}
                            color={color}
                        />
                    ),
                }}
            />
            <Tab.Screen
                name="Watch"
                component={HomeScreen}
                options={{
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons
                            name={focused ? "logo-youtube" : "logo-youtube"}
                            size={22}
                            color={color}
                        />
                    ),
                }}
            />
            <Tab.Screen
                name="MediaLibrary"
                component={MediaLibraryScreen}
                options={{
                    title: "Media Library",
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons
                            name={focused ? "albums" : "albums-sharp"}
                            size={22}
                            color={color}
                        />
                    ),
                }}
            />
            <Tab.Screen
                name="More"
                component={MoreScreen}
                options={{
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons
                            name={focused ? "list-outline" : "list-sharp"}
                            size={22}
                            color={color}
                        />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

// Main App Navigator
const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: "#2e2739",
                    },
                    headerTintColor: "#fff",
                    headerTitleStyle: {
                        fontWeight: "600",
                        fontSize: 18,
                    },
                    headerBackTitleVisible: false,
                }}
            >
                <Stack.Screen
                    name="MainTabs"
                    component={MainTabs}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="MovieDetail"
                    component={MovieDetailScreen}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="TrailerPlayback"
                    component={TrailerPlaybackScreen}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="Search"
                    component={SearchScreen}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="SeatMapping"
                    component={SeatMappingScreen}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="Payment"
                    component={PaymentScreen}
                    options={{ title: "Payment" }}
                />
                <Stack.Screen
                    name="BookingSuccess"
                    component={BookingSuccessScreen}
                    options={{ headerShown: false }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: "#2E2739",
        borderTopWidth: 0,
        elevation: 10,
        height: 70,
        paddingBottom: 10, borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: "hidden",
        paddingTop: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    tabItem: {
        paddingVertical: 4,
    },
    tabLabel: {
        fontSize: 11,
        fontWeight: "500",
        marginTop: 2,
    },
    placeholderContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F6F6FA",
    },
    placeholderText: {
        fontSize: 24,
        fontWeight: "600",
        color: "#2e2739",
    },
});

export default AppNavigator;