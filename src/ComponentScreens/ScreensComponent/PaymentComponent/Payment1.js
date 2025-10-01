import React, { useState, useRef, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    FlatList,
    Dimensions,
    Image
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Icon from "react-native-vector-icons/MaterialIcons";
import logo from '../../../AssetsComponent/Frame 11.png'
import UPI from '../../../AssetsComponent/image 46.png'
import Kotak from '../../../AssetsComponent/image 47.png'
import GradientWrapper from '../../../Constants/GradientWrapper'
import Header from '../../../Constants/HeaderReusble'
import AddCardSheet from './AddCardSheetBottomModel/AddCardSheet'

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.7;
const SPACING = scale(10);
const savedCards = [
    { id: 1, image: logo },
    { id: 2, image: logo },
    { id: 3, image: logo },
];


const paymentOptions = [
    { id: "upi", label: "UPI", icon: UPI },
    { id: "paypal", label: "PayPal", icon: UPI },
    { id: "gpay", label: "Google Pay", icon: UPI },
    { id: "netbanking", label: "Net Banking", icon: UPI },
];


const banks = [
    { id: 'Kotak', label: 'Kotak', icon: Kotak },
    { id: 'Axis', label: 'Axis', icon: Kotak },
    { id: 'PNB', label: 'PNB', icon: Kotak },
    { id: 'BOB', label: 'BOB', icon: Kotak },
];

const Payment1 = () => {
    const [selectedOption, setSelectedOption] = useState("netbanking");
    const [selectedBank, setSelectedBank] = useState("BOB");
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef(null);
    const [showAdd, setShowAdd] = useState(false);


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
    const handleSelectOption = (id) => {
        setSelectedOption(id);

    };

    const handleBankPress = (bank) => {
        setSelectedBank(bank.id);
        if (selectedOption === 'netbanking') {
            setShowAdd(true);
        }
    }

    return (
        <>
            <GradientWrapper>
                <Header title="Payment" />
                <ScrollView style={styles.root} contentContainerStyle={styles.container}>

                    <View style={styles.rowBetween}>
                        <Text style={styles.sectionTitle}>Saved Cards</Text>
                        <TouchableOpacity>
                            <Text style={styles.addNew}>+ Add New Card</Text>
                        </TouchableOpacity>
                    </View>

                    <FlatList
                        ref={flatListRef}
                        data={LOOP_DATA}
                        keyExtractor={(item, index) => `${item.id}-${index}`}
                        renderItem={({ item }) => (
                            <View style={styles.cardWrap}>
                                <Image source={item.image} style={styles.cardImage} />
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


                    <Text style={styles.sectionTitle}>Other Payment Options</Text>
                    {paymentOptions.map((opt) => (
                        <TouchableOpacity
                            key={opt.id}
                            style={styles.optionRow}
                            onPress={() => handleSelectOption(opt.id)}
                        >
                            <View style={styles.optionLeft}>
                                {opt.icon && (
                                    <Image source={opt.icon} style={styles.optionIcon} resizeMode="contain" />
                                )}
                                <Text style={styles.optionText}>{opt.label}</Text>
                            </View>

                            <Icon
                                name={selectedOption === opt.id ? "radio-button-checked" : "radio-button-unchecked"}
                                size={22}
                                color="#FDAF17"
                            />
                        </TouchableOpacity>
                    ))}


                    {selectedOption === "netbanking" && (
                        <View style={styles.bankGrid}>
                            {banks.map((bank) => (
                                <TouchableOpacity
                                    key={bank.id}
                                    style={[styles.bankBox, selectedBank === bank.id && styles.activeBank]}
                                    onPress={() => handleBankPress(bank)}
                                    activeOpacity={0.85}
                                >
                                    <View style={styles.bankRow}>
                                        {bank.icon ? (
                                            <Image source={bank.icon} style={styles.bankIcon} resizeMode="contain" />
                                        ) : (
                                            <View style={[styles.bankIcon, { backgroundColor: '#eee', borderRadius: 6 }]} />
                                        )}
                                        <Text style={styles.bankText}>{bank.label}</Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}

                </ScrollView>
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
                        <Text style={styles.summaryLabel1}>Summary</Text>
                        <Text style={styles.summaryPrice1}>₹ 1299.00</Text>
                    </View>
                    <TouchableOpacity style={styles.payButton}>
                        <Text style={styles.payText}>PAY NOW</Text>
                    </TouchableOpacity>
                </View>
            </GradientWrapper>
            <AddCardSheet
                visible={showAdd}
                onClose={() => setShowAdd(false)}
                onSubmit={(payload) => {
                }}
            />

        </>
    );
};

const styles = StyleSheet.create({
    root: { flex: 1, },
    container: { padding: scale(15), },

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
        fontSize: moderateScale(17.42),
        fontWeight: "600",
        color: "#000",
        marginVertical: 8,
    },
    addNew: {
        fontSize: moderateScale(14),
        fontWeight: "600",
        color: "#FDAF17",
    },

    cardWrap: {
        width: CARD_WIDTH,
        height: verticalScale(150),
        borderRadius: scale(12),
        overflow: "hidden",
        marginHorizontal: SPACING / 2,
        backgroundColor: "#eee",
    },

    cardImage: {
        width: "100%",
        height: "100%",
        borderRadius: scale(12),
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

    optionRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 10,
    },
    optionLeft: {
        flexDirection: "row",
        alignItems: "center",
    },
    optionIcon: {
        width: scale(22),
        height: scale(22),
        marginRight: scale(8),
    },

    optionText: { fontSize: moderateScale(14), color: "#000" },

    bankGrid: { flexDirection: "row", flexWrap: "wrap", marginVertical: 10 },
    bankBox: {
        width: "45%",
        padding: scale(5),
        borderRadius: scale(8),
        borderWidth: 1,
        borderColor: "#ccc",
        margin: "1.5%",
        alignItems: "center",
    },
    bankRow: {
        flexDirection: "row",
        alignItems: "center",
        width: "100%",
    },

    bankIcon: {
        width: scale(26),
        height: scale(26),
        marginRight: scale(8),
    },
    activeBank: { borderColor: "#FDAF17", backgroundColor: "#FFF8E1" },
    bankText: {
        flex: 1,
        textAlign: "center",

        fontSize: moderateScale(13),
        fontWeight: "600",
        color: "#000",
    },

    summaryBox: {
        padding: scale(15),
        borderRadius: scale(8),
        backgroundColor: "#fff",
        marginBottom: 90,
    },
    summaryRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 3,
    },
    summaryLabel: { fontSize: moderateScale(11.48), color: "#424347" },
    summaryValue: { fontSize: moderateScale(11.48), fontWeight: "600", color: "#424347" },
    summaryLabel1: { fontSize: moderateScale(15.43), color: "#424347" },
    summaryValue1: { fontSize: moderateScale(15.43), fontWeight: "600", color: "#424347" },
    summaryPrice: {
        fontSize: moderateScale(14),
        fontWeight: "700",
        color: "#000",
    },

    payButton: {
        backgroundColor: "#FDAF17",
        paddingVertical: verticalScale(14),
        borderRadius: scale(25),
        alignItems: "center",
        marginTop: 10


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
