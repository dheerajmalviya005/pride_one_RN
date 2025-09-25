import React, { useState, useRef, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    FlatList,
    Dimensions,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Icon from "react-native-vector-icons/MaterialIcons";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.7;
const SPACING = scale(10);
// Dummy Saved Cards
const savedCards = [
    { id: 1, number: "5282 3456 7890 1289", holder: "Vivek Vivek", expiry: "09/25" },
    { id: 2, number: "4521 8745 3698 2514", holder: "John Doe", expiry: "11/27" },
    { id: 3, number: "9876 5432 1098 7654", holder: "Amit Kumar", expiry: "05/28" },
];

// Payment options
const paymentOptions = [
    { id: "upi", label: "UPI" },
    { id: "paypal", label: "PayPal" },
    { id: "gpay", label: "Google Pay" },
    { id: "netbanking", label: "Net Banking" },
];

// Banks list
const banks = ["Kotak", "Axis", "PNB", "BOB"];

const Payment1 = () => {
    const [selectedOption, setSelectedOption] = useState("netbanking");
    const [selectedBank, setSelectedBank] = useState("BOB");
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef(null);



    const LOOP_DATA = [...savedCards, ...savedCards, ...savedCards];
    const middleIndex = savedCards.length;

    useEffect(() => {
        setTimeout(() => {
            flatListRef.current?.scrollToIndex({ index: middleIndex, animated: false });
            setCurrentIndex(middleIndex);
        }, 100);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            let nextIndex = currentIndex + 1;
            flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
            setCurrentIndex(nextIndex);
        }, 3000);
        return () => clearInterval(interval);
    }, [currentIndex]);

    const handleScroll = (event) => {
        const index = Math.round(event.nativeEvent.contentOffset.x / (CARD_WIDTH + SPACING));
        setCurrentIndex(index);
        if (index >= LOOP_DATA.length - savedCards.length) {
            flatListRef.current?.scrollToIndex({ index: middleIndex, animated: false });
            setCurrentIndex(middleIndex);
        } else if (index < savedCards.length) {
            flatListRef.current?.scrollToIndex({ index: middleIndex, animated: false });
            setCurrentIndex(middleIndex);
        }
    };


    return (
        <ScrollView style={styles.root} contentContainerStyle={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Icon name="arrow-back" size={24} color="#000" />
                <Text style={styles.headerTitle}>Payment</Text>
            </View>

            {/* Saved Cards */}
            <View style={styles.rowBetween}>
                <Text style={styles.sectionTitle}>Saved Cards</Text>
                <TouchableOpacity>
                    <Text style={styles.addNew}>+ Add New Card</Text>
                </TouchableOpacity>
            </View>

            {/* Vertical Cards Carousel */}
            <FlatList
                ref={flatListRef}
                data={LOOP_DATA}
                keyExtractor={(item, index) => `${item.id}-${index}`}
                renderItem={({ item }) => (
                    <View style={styles.cardBox}>
                        <Text style={styles.cardNumber}>{item.number}</Text>
                        <Text style={styles.cardHolder}>{item.holder}</Text>
                        <Text style={styles.cardExpiry}>{item.expiry}</Text>
                    </View>
                )}
                horizontal
                showsHorizontalScrollIndicator={false}
                snapToInterval={CARD_WIDTH + SPACING}
                decelerationRate="fast"
                onScroll={handleScroll}
                scrollEventThrottle={16}
                contentContainerStyle={{
                    paddingHorizontal: (width - CARD_WIDTH) / 2,
                }}
            />

            {/* Pagination Dots */}
            <View style={styles.dotsContainer}>
                {savedCards.map((_, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[styles.dot, currentIndex === index && styles.activeDot]}
                        onPress={() => {
                            flatListRef.current?.scrollToIndex({ index, animated: true });
                            setCurrentIndex(index);
                        }}
                    />
                ))}
            </View>


            {/* Payment Options */}
            <Text style={styles.sectionTitle}>Other Payment Options</Text>
            {paymentOptions.map((opt) => (
                <TouchableOpacity
                    key={opt.id}
                    style={styles.optionRow}
                    onPress={() => setSelectedOption(opt.id)}
                >
                    <Text style={styles.optionText}>{opt.label}</Text>
                    <Icon
                        name={
                            selectedOption === opt.id
                                ? "radio-button-checked"
                                : "radio-button-unchecked"
                        }
                        size={22}
                        color="#FDAF17"
                    />
                </TouchableOpacity>
            ))}

            {/* Net Banking Banks */}
            {selectedOption === "netbanking" && (
                <View style={styles.bankGrid}>
                    {banks.map((bank) => (
                        <TouchableOpacity
                            key={bank}
                            style={[styles.bankBox, selectedBank === bank && styles.activeBank]}
                            onPress={() => setSelectedBank(bank)}
                        >
                            <Text style={styles.bankText}>{bank}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}

            {/* Summary Section */}
            <View style={styles.summaryBox}>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Plan</Text>
                    <Text style={styles.summaryValue}>Premium</Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Duration</Text>
                    <Text style={styles.summaryValue}>6 Months</Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Summary</Text>
                    <Text style={styles.summaryPrice}>₹ 1299.00</Text>
                </View>
            </View>

            {/* Pay Button */}
            <TouchableOpacity style={styles.payButton}>
                <Text style={styles.payText}>PAY NOW</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: "#fff" },
    container: { padding: scale(15), paddingBottom: verticalScale(70) },

    header: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
    headerTitle: {
        fontSize: moderateScale(18),
        fontWeight: "700",
        color: "#000",
        marginLeft: 10,
    },

    rowBetween: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    sectionTitle: {
        fontSize: moderateScale(14),
        fontWeight: "600",
        color: "#000",
        marginVertical: 8,
    },
    addNew: {
        fontSize: moderateScale(12),
        fontWeight: "600",
        color: "#FDAF17",
    },

    // Cards Carousel
    cardsWrapper: {
        height: verticalScale(180),
        marginBottom: verticalScale(10),
    },
    cardBox: {
        width: "90%",
        height: verticalScale(120),
        borderRadius: scale(12),
        backgroundColor: "#FDAF17",
        justifyContent: "center",
        padding: scale(15),
        marginBottom: verticalScale(30),
        alignSelf: "center",
    },
    cardNumber: { fontSize: moderateScale(16), fontWeight: "700", color: "#fff" },
    cardHolder: { fontSize: moderateScale(12), color: "#fff" },
    cardExpiry: {
        fontSize: moderateScale(12),
        color: "#fff",
        alignSelf: "flex-end",
    },
    dotsContainer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: verticalScale(20),
    },
    dot: {
        width: scale(8),
        height: scale(8),
        borderRadius: scale(4),
        backgroundColor: "#ccc",
        marginHorizontal: scale(4),
    },
    activeDot: {
        backgroundColor: "#020202ff",
        width: scale(10),
        height: scale(10),
    },

    // Payment options
    optionRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 10,
    },
    optionText: { fontSize: moderateScale(14), color: "#000" },

    // Banks Grid
    bankGrid: { flexDirection: "row", flexWrap: "wrap", marginVertical: 10 },
    bankBox: {
        width: "45%",
        padding: scale(12),
        borderRadius: scale(8),
        borderWidth: 1,
        borderColor: "#ccc",
        margin: "2.5%",
        alignItems: "center",
    },
    activeBank: { borderColor: "#FDAF17", backgroundColor: "#FFF8E1" },
    bankText: {
        fontSize: moderateScale(13),
        fontWeight: "600",
        color: "#000",
    },

    // Summary
    summaryBox: {
        marginTop: 15,
        padding: scale(12),
        borderRadius: scale(8),
        backgroundColor: "#fff",
        elevation: 1,
    },
    summaryRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 3,
    },
    summaryLabel: { fontSize: moderateScale(13), color: "#555" },
    summaryValue: { fontSize: moderateScale(13), fontWeight: "600", color: "#000" },
    summaryPrice: {
        fontSize: moderateScale(14),
        fontWeight: "700",
        color: "#000",
    },

    // Pay Button
    payButton: {
        marginTop: 20,
        backgroundColor: "#FDAF17",
        paddingVertical: verticalScale(14),
        borderRadius: scale(25),
        alignItems: "center",
    },
    payText: {
        fontSize: moderateScale(16),
        fontWeight: "700",
        color: "#fff"
    },
    cardBox: {
        width: CARD_WIDTH,
        height: verticalScale(120),
        borderRadius: scale(12),
        backgroundColor: "#FDAF17",
        justifyContent: "center",
        padding: scale(15),
        marginHorizontal: SPACING / 2,
    },


});

export default Payment1;
