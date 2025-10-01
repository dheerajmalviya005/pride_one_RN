import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    FlatList,
    TouchableOpacity,
    StatusBar,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Icon from "react-native-vector-icons/Feather";
import Tesla from '../../../../AssetsComponent/81786d71a00a49ee1532a32bf40c630c29505048.png'

const COLORS = {
    bg: "#ffffff",
    card: "#ffffff",
    textPrimary: "#0f172a",
    textSecondary: "#64748b",
    border: "#e2e8f0",
    tabActive: "#FDAF17",
    tabBg: "#fff7ed",
    green: "#21BF73",
    red: "#FF0008",
    chipBg: "#f1f5f9",
};


const ROWS = new Array(5).fill(0).map((_, i) => ({
    id: String(i + 1),
    name: "TSLA",
    company: "Tesla Motors",
    exchange: "NSE",
    price: 910.89,
    change: i % 2 === 0 ? 17.8 : -17.8,
    changePct: "+33%",
}));

const IndicesConstituents = () => {


    const renderRow = ({ item }) => {
        const isUp = item.change >= 0;
        return (
            <TouchableOpacity
                style={styles.rowWrap}
                activeOpacity={0.7}


            >
                <View style={styles.leftWrap}>
                    <View style={styles.logoWrap}>
                        <Image
                            source={Tesla}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>

                    <View style={styles.titleWrap}>
                        <Text style={styles.symbol}>{item.name}</Text>
                        <Text style={styles.company} numberOfLines={1}>
                            {item.company}
                        </Text>

                        <View style={styles.pillsRow}>
                            <View style={styles.badgeSmall}>
                                <Text style={styles.badgeSmallTxt}>{item.exchange}</Text>
                            </View>
                        </View>
                    </View>
                </View>

                <View style={styles.rightWrap}>
                    <Text style={styles.price}>${item.price.toFixed(2)}</Text>

                    <View
                        style={[
                            styles.changePill,
                            isUp ? styles.changeUp : styles.changeDown,
                        ]}
                    >
                        <View
                            style={[
                                styles.iconBg,
                                { backgroundColor: isUp ? COLORS.green : COLORS.red },
                            ]}
                        >
                            <Icon
                                name={isUp ? "trending-up" : "trending-down"}
                                size={moderateScale(8)}
                                color="#fff"
                            />
                        </View>
                        <Text
                            style={[
                                styles.changeTxt,
                                { color: isUp ? COLORS.green : COLORS.red },
                            ]}
                        >
                            {isUp ? "+" : ""}
                            {item.change.toFixed(1)} ({item.changePct})
                        </Text>

                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (

        <View style={styles.container}>
            <FlatList
                data={ROWS}
                keyExtractor={(it) => it.id}
                contentContainerStyle={{ paddingBottom: verticalScale(16) }}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                renderItem={renderRow}
            />
        </View>
    );
};

export default IndicesConstituents;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: verticalScale(1),
    },

    /* Header */
    header: {
        paddingHorizontal: scale(14),
        paddingVertical: verticalScale(8),
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    title: {
        fontSize: moderateScale(18),
        fontWeight: "700",
        color: COLORS.textPrimary,
    },
    rowCenter: { flexDirection: "row", alignItems: "center", marginTop: verticalScale(4) },
    indexValue: {
        fontSize: moderateScale(16),
        fontWeight: "600",
        color: COLORS.red,
        marginRight: scale(8),

    },
    indexDelta: {
        fontSize: moderateScale(11),
        fontWeight: "600",
        color: COLORS.red,

    },
    timestamp: {
        marginTop: verticalScale(4),
        fontSize: moderateScale(10),
        color: COLORS.textSecondary,
        fontWeight: "400",

    },
    filterBtn: {

        alignItems: "center",
        justifyContent: "center",

    },

    tabs: {
        flexDirection: "row",
        paddingHorizontal: scale(12),
        paddingVertical: verticalScale(8),
    },

    tab: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: verticalScale(6),
        backgroundColor: COLORS.card,

    },
    tabActive: {
        backgroundColor: COLORS.tabActive,
        borderRadius: scale(20),
        fontWeight: "700",
        fontSize: moderateScale(13.3),
    },
    tabTxt: { fontSize: moderateScale(13.3), color: COLORS.textSecondary, fontWeight: "500" },
    tabTxtActive: { color: COLORS.card },

    separator: { height: 2, backgroundColor: COLORS.border, marginLeft: scale(10), marginRight: scale(10) },
    rowWrap: {
        paddingHorizontal: scale(14),
        paddingVertical: verticalScale(12),
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: COLORS.card,
    },
    leftWrap: { flexDirection: "row", alignItems: "center", flex: 1 },
    logoWrap: {
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(12),
    },
    logo: { width: scale(53), height: scale(50), borderRadius: scale(15), },

    titleWrap: { flex: 1 },
    symbol: { fontSize: moderateScale(15), fontWeight: "800", color: COLORS.textPrimary },
    company: {
        fontSize: moderateScale(11),
        color: COLORS.textSecondary,
        fontWeight: "400",
    },
    pillsRow: { flexDirection: "row", },
    badgeSmall: {
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(3),
        backgroundColor: COLORS.tabActive,
        borderRadius: scale(20),
    },
    badgeSmallTxt: {
        fontSize: moderateScale(10),
        color: COLORS.bg,
        fontWeight: "700",
    },

    rightWrap: { alignItems: "flex-end" },
    price: { fontSize: moderateScale(16), fontWeight: "700", color: COLORS.textPrimary },
    changePill: {
        borderRadius: scale(20),
        flexDirection: "row",
        alignItems: "center",
        gap: scale(6),
    },

    changeTxt: { color: "#8d2c2cff", fontSize: moderateScale(12), fontWeight: "800", },
    iconBg: {
        width: scale(13),
        height: scale(12),
        borderRadius: scale(2),
        alignItems: "center",
        justifyContent: "center",
    },

});
