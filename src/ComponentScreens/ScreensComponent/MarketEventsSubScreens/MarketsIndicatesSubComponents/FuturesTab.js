import React from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Ionicons from "react-native-vector-icons/Ionicons";

const COLORS = {
    bg: "#FFFFFF",
    text: "#1A1A1A",
    sub: "#555C66",
    card: "#FFFFFF",
    brand: "#FDAF17",
    brandBorder: "#FDAF17",
    green: "#4BA338",
    greenText: "#4BA338",
    red: "#FF0008",
    redText: "#FF0008",
    shadow: "#00000022",
};

const DATA = Array.from({ length: 8 }).map((_, i) => ({
    id: String(i + 1),
    date: "30 SEP 2025",
    subtitle: "Premium Discount - 82.50",
    price: "25252.00",
    change: i % 2 ? "-17.8" : "+17.8",
}));

const FuturesTab = () => {
    const renderItem = ({ item }) => {
        const numeric = parseFloat(item.change);
        const isUp = !isNaN(numeric) && numeric >= 0;

        return (
            <TouchableOpacity activeOpacity={0.8} style={styles.card}>
                <View style={styles.rightBgBorder}>
                    <View style={styles.rightBgFill} />
                </View>
                <View style={styles.leftBlock}>
                    <Text style={styles.date}>{item.date}</Text>

                    {(() => {
                        const parts = (item.subtitle || "").split("-");
                        const left = (parts[0] || "").trim();
                        const right = parts.slice(1).join("-").trim();
                        return (
                            <Text style={styles.subtitle}>
                                {left} - <Text style={styles.subtitleValue}>{right}</Text>
                            </Text>
                        );
                    })()}
                </View>


                <View style={styles.rightBlock}>
                    <Text style={styles.price}>{item.price}</Text>

                    <View style={styles.changeChip}>
                        <View
                            style={[
                                styles.changeIcon,
                                { backgroundColor: isUp ? COLORS.green : COLORS.red },
                            ]}
                        >
                            <Ionicons
                                name={isUp ? "arrow-up" : "arrow-down"}
                                size={moderateScale(10)}
                                color="#fff"
                            />
                        </View>
                        <Text
                            style={[
                                styles.changeTxt,
                                { color: isUp ? COLORS.greenText : COLORS.redText },
                            ]}
                        >
                            {item.change}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={DATA}
                keyExtractor={(x) => x.id}
                renderItem={renderItem}
                ItemSeparatorComponent={() => (
                    <View style={{ height: verticalScale(8) }} />
                )}
                contentContainerStyle={{ paddingVertical: verticalScale(12) }}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

export default FuturesTab;
const BW = scale(1);
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bg,
        paddingHorizontal: scale(12),
    },

    card: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: COLORS.card,
        borderRadius: scale(16),
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(12),

        borderWidth: scale(1.5),
        borderColor: COLORS.brandBorder,

        shadowColor: COLORS.shadow,
        shadowOpacity: 0.25,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
        position: "relative",
        overflow: "hidden",
    },
    rightBgBorder: {
        position: "absolute",
        top: 0,
        bottom: 0,
        right: 0,
        width: "40%",
        backgroundColor: "#FFE2A8",
        borderTopLeftRadius: scale(36),
        borderBottomLeftRadius: scale(36),
    },

    rightBgFill: {
        flex: 1,
        backgroundColor: "#FFFBEB",
        borderTopLeftRadius: scale(36) - BW,
        borderBottomLeftRadius: scale(36) - BW,
        margin: BW,
    },
    leftBlock: { flex: 1, paddingRight: scale(10) },
    date: {
        fontSize: moderateScale(15),
        fontWeight: "700",
        color: COLORS.brand,
        letterSpacing: 0.2,
    },
    subtitle: {
        marginTop: verticalScale(2),
        fontSize: moderateScale(12),
        color: COLORS.sub,
        fontWeight: "500",
    },

    rightBlock: { alignItems: "flex-end" },
    price: {
        fontSize: moderateScale(17.5),
        fontWeight: "700",
        color: COLORS.text,
    },

    changeChip: {
        marginTop: verticalScale(6),
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: scale(8),
    },
    changeIcon: {
        width: scale(16),
        height: scale(16),
        borderRadius: scale(4),
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(6),
    },
    changeTxt: {
        fontSize: moderateScale(12.3),
        fontWeight: "800",
        color: COLORS.greenText,
    },
    subtitleValue: {
        fontSize: moderateScale(14),
        color: COLORS.text,
        fontWeight: "800",
    },
});
