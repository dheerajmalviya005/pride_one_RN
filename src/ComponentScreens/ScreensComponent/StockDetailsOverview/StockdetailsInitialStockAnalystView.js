import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Feather from "react-native-vector-icons/Feather";

const COLORS = {
    text: "#0F172A",
    sub: "#6B7280",
    white: "#fff",
    green: "#4BA338",
    greenSoft: "#DCFFD4",
    red: "#FF0008",
    redSoft: "#FFC4C4",
    amber: "#FDAF17",
    amberSoft: "#FFE7B7",
    brand: "#FDAF17",
    border: "#E5E7EB",
};

const VARIANTS = {
    strong_buy: { title: "Strong Buy", color: COLORS.green, bar: "#BCECC7", icon: "arrow-up-circle" },
    buy: { title: "Buy", color: COLORS.green, bar: "#BCECC7", icon: "arrow-up-circle" },
    strong_sell: { title: "Strong Sell", color: COLORS.red, bar: "#FFC2C2", icon: "arrow-down-circle" },
    sell: { title: "Sell", color: COLORS.red, bar: "#FFC2C2", icon: "arrow-down-circle" },
    hold: { title: "On Hold", color: COLORS.amber, bar: "#FFE29F", icon: "clock" },
    total: { title: "Total", color: COLORS.amber, bar: "#FFE29F", icon: "menu" },
};

const SAMPLE = [
    { id: "1", variant: "strong_buy", rating: 1, latest: 14, progress: 0.8, ago: { "1W": 9, "2W": 8, "1M": 9, "2M": 8 } },
    { id: "2", variant: "buy", rating: 2, latest: 14, progress: 0.75, ago: { "1W": 9, "2W": 8, "1M": 9, "2M": 8 } },
    { id: "3", variant: "strong_sell", rating: 1, latest: 14, progress: 0.9, ago: { "1W": 9, "2W": 8, "1M": 9, "2M": 8 } },
    { id: "4", variant: "sell", rating: 2, latest: 14, progress: 0.85, ago: { "1W": 9, "2W": 8, "1M": 9, "2M": 8 } },
    { id: "5", variant: "hold", rating: 1, latest: 14, progress: 0.6, ago: { "1W": 9, "2W": 8, "1M": 9, "2M": 8 } },
    { id: "6", variant: "total", rating: 2, latest: 14, progress: 0.65, ago: { "1W": 9, "2W": 8, "1M": 9, "2M": 8 } },
];

export default function StockdetailsInitialStockAnalystView({ data = SAMPLE }) {
    return (
        <View style={styles.wrap}>
            <Text style={styles.heading}>Analyst View</Text>

            <FlatList
                data={data}
                keyExtractor={(it) => it.id}
                numColumns={2}
                showsVerticalScrollIndicator={false}
                columnWrapperStyle={styles.row}
                renderItem={({ item }) => <AnalystCard {...item} />}
                contentContainerStyle={{ paddingBottom: verticalScale(12) }}
            />
        </View>
    );
}

function AnalystCard({ variant, rating, latest, progress, ago }) {
    const v = VARIANTS[variant] ?? VARIANTS.buy;

    return (
        <View style={[styles.card, { borderColor: tint(v.color, 0.5) }]}>
            <View style={styles.titleRow}>
                <Feather name={v.icon} size={moderateScale(28)} color={v.color} />
                <Text style={[styles.title, { color: v.color }]}>{v.title}</Text>
            </View>

            <View style={styles.metaRow}>
                <View style={[styles.pill, { backgroundColor: soft(v.color) }]}>
                    <Text style={[styles.pillTxt, { color: v.color }]}>Rating : {rating}</Text>
                </View>

                <View style={styles.metaRight}>
                    <Text style={styles.metaLabel}>Latest Analysts :</Text>
                    <Text style={[styles.metaValue, { color: v.color }]}>{latest}</Text>
                </View>
            </View>

            <View style={[styles.progressTrack, { backgroundColor: soft(v.color) }]}>
                <View style={[styles.progressFill, { width: `${Math.max(0, Math.min(1, progress)) * 100}%`, backgroundColor: v.color }]} />
            </View>

            <View style={styles.agoGrid}>
                <Text style={styles.agoItem}>1W Ago: <Text style={styles.agoVal}>{ago["1W"]}</Text></Text>
                <Text style={styles.agoItem}>1M Ago: <Text style={styles.agoVal}>{ago["1M"]}</Text></Text>
            </View>
            <View style={styles.agoGrid}>
                <Text style={styles.agoItem}>2W Ago: <Text style={styles.agoVal}>{ago["2W"]}</Text></Text>
                <Text style={styles.agoItem}>2M Ago: <Text style={styles.agoVal}>{ago["2M"]}</Text></Text>
            </View>
        </View>
    );
}

function soft(hex) { return hex === COLORS.red ? COLORS.redSoft : hex === COLORS.green ? COLORS.greenSoft : COLORS.amberSoft; }
function tint(hex, f = 0.5) {
    const c = hex.replace("#", "");
    const r = parseInt(c.substring(0, 2), 16);
    const g = parseInt(c.substring(2, 4), 16);
    const b = parseInt(c.substring(4, 6), 16);
    const mix = (x) => Math.round(x + (255 - x) * f);
    return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

const styles = StyleSheet.create({
    wrap: {
        paddingTop: verticalScale(8),
    },
    heading: {
        fontSize: moderateScale(17),
        fontWeight: "700",
        color: COLORS.text,
        marginBottom: verticalScale(8),
    },

    row: {
        justifyContent: "space-between",
        marginBottom: verticalScale(10),
    },

    card: {
        width: "48%",
        backgroundColor: COLORS.white,
        borderRadius: moderateScale(14),
        borderWidth: 1.5,
        padding: scale(12),
    },

    titleRow: {
        flexDirection: "row",
        alignItems: "center",
        columnGap: scale(8),
        marginBottom: verticalScale(6),
    },
    title: {
        fontSize: moderateScale(18),
        fontWeight: "700",
    },

    metaRow: {

        marginBottom: verticalScale(6),
    },
    pill: {
        borderRadius: moderateScale(10),
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(2),
        marginBottom: verticalScale(6),
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "flex-start",
        width: "auto",
    },

    pillTxt: {
        fontSize: moderateScale(12),
        fontWeight: "500",
    },
    metaRight: { flexDirection: "row", alignItems: "center",justifyContent: "space-between", },
    metaLabel: {
        fontSize: moderateScale(12),
        color: COLORS.sub,
        marginRight: scale(4),
        fontWeight: "500",
    },
    metaValue: {
        fontSize: moderateScale(14),
        fontWeight: "900",

    },

    progressTrack: {
        height: verticalScale(8),
        borderRadius: moderateScale(6),
        overflow: "hidden",
        marginBottom: verticalScale(8),
    },
    progressFill: {
        height: "100%",
        borderRadius: moderateScale(6),
    },

    agoGrid: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        rowGap: verticalScale(4),
    },
    agoItem: {
        fontSize: moderateScale(12.3),
        color: COLORS.sub,
        fontWeight: "500",
    },
    agoVal: {
   fontSize: moderateScale(12.3),
        color: COLORS.sub,
        fontWeight: "500",
    },
    alignRight: { textAlign: "right" },
});
