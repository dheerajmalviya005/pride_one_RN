import React, { useState, useCallback } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Feather from "react-native-vector-icons/Feather";

const COLORS = {
    bg: "#FFFFFF",
    text: "#0F172A",
    sub: "#797979",
    brand: "#FDAF17",
    brandLine: "#FDAF17",
    green: "#4BA338",
    cardBorder: "#FDAF17",
};

const SAMPLE = Array.from({ length: 6 }).map((_, i) => ({
    id: String(i + 1),
    name: "Infosys",
    p2b: 6.64,
    changePct: 1.89,
    details: {
        pe: 22.25,
        mcap: "₹589,846.48 Cr",
        roe5y: 1.89,
    },
}));

export default function StockDetailsPeersandComparison() {
    const [openId, setOpenId] = useState(null);
    const onToggle = useCallback(
        (id) => setOpenId((prev) => (prev === id ? null : id)),
        []
    );

    const renderItem = useCallback(
        ({ item }) => {
            const open = openId === item.id;
            return (
                <View style={styles.cardWrap}>
                    <TouchableOpacity
                        onPress={() => onToggle(item.id)}
                        activeOpacity={0.9}
                        style={[styles.row, open && styles.rowOpen]}
                    >
                        <View style={styles.left}>
                            <Feather
                                name="chevron-right"
                                size={moderateScale(25)}
                                color={COLORS.brand}
                                style={{ transform: [{ rotate: open ? "90deg" : "0deg" }] }}
                            />
                            <Text style={styles.stock}>{item.name}</Text>
                        </View>

                        <Text style={styles.p2b}>{item.p2b.toFixed(2)}</Text>

                        <Text style={styles.change}>
                            ({item.changePct > 0 ? "+" : ""}
                            {item.changePct.toFixed(2)}%)
                        </Text>
                    </TouchableOpacity>

                    {open && (
                        <View style={styles.expanded}>
                            <StatLine label="PE Ration :" value={item.details.pe.toFixed(2)} />
                            <StatLine label="Market Cap :" value={item.details.mcap} boldValue />
                            <RoeLine value={item.details.roe5y} />
                        </View>
                    )}
                </View>
            );
        },
        [openId, onToggle]
    );

    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <Text style={[styles.headTxt, { flex: 1.6 }]}>Stocks</Text>
                <Text style={[styles.headTxt, { flex: 1 }]}>Price To Book</Text>
                <Text style={[styles.headTxt, { flex: 1, textAlign: "right" }]}>
                    Change
                </Text>
            </View>

            <FlatList
                data={SAMPLE}
                keyExtractor={(it) => it.id}
                renderItem={renderItem}
                ItemSeparatorComponent={() => <View style={styles.spacer} />}
                contentContainerStyle={{ paddingBottom: verticalScale(12) }}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

function StatLine({ label, value, boldValue }) {
    return (
        <View style={styles.statRow}>
            <Text style={styles.statLabel}>
                {label}
                <View style={{ width: scale(10) }} />
                <Text style={[styles.statValue, boldValue && { fontWeight: "800" }]}>
                    {value}
                </Text>
            </Text>

        </View>
    );
}

function RoeLine({ value }) {
    return (
        <View style={styles.statRow}>
            <Text style={[styles.statLabel, { color: COLORS.sub, flex: 0 }]}>
                ROE (5Y Avg) :
            </Text>

            <View style={{ width: scale(2) }} />

            <View style={styles.roePill}>
                <Feather name="arrow-up-right" size={moderateScale(12)} color="#fff" />
            </View>

            <View style={{ width: scale(2) }} />

            <Text style={[styles.statValue, { color: COLORS.green, flex: 0 }]}>
                {Number(value).toFixed(2)}%
            </Text>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.bg,
        paddingHorizontal: scale(10),
        paddingTop: verticalScale(8),
    },

    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(6),
        paddingHorizontal: scale(2),
    },
    headTxt: {
        fontSize: moderateScale(14),
        fontWeight: "800",
        color: COLORS.brand,
    },

    spacer: { height: verticalScale(8) },

    cardWrap: {
        borderRadius: moderateScale(10),
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
        overflow: "hidden",
        backgroundColor: COLORS.bg,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(10),
        borderRadius: moderateScale(10),
        borderWidth: 1,
        borderColor: COLORS.brandLine,
        backgroundColor: COLORS.bg,
    },
    rowOpen: {
        borderColor: COLORS.cardBorder,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        borderBottomWidth: 0,
    },

    left: { flexDirection: "row", alignItems: "center", flex: 1.6 },
    stock: {
        marginLeft: scale(6),
        fontSize: moderateScale(16),
        color: COLORS.text,
        fontWeight: "700",
    },

    p2b: {
        flex: 1,
        textAlign: "center",
        fontSize: moderateScale(16),
        fontWeight: "700",
        color: COLORS.text,
    },

    change: {
        flex: 1,
        textAlign: "right",
        fontSize: moderateScale(16),
        fontWeight: "800",
        color: COLORS.green,
    },

    expanded: {
        borderWidth: 1,
        borderTopWidth: 0,
        borderColor: COLORS.cardBorder,
        paddingHorizontal: scale(14),
        paddingVertical: verticalScale(10),
        borderBottomLeftRadius: moderateScale(10),
        borderBottomRightRadius: moderateScale(10),
        backgroundColor: "#FFF",
    },
    statRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: verticalScale(10),
    },
    statLabel: {
        flex: 1.2,
        color: COLORS.sub,
        fontSize: moderateScale(14),
        fontWeight: "500",
        marginLeft: 20

    },
    statValue: {
        flex: 1,
        textAlign: "right",
        color: COLORS.text,
        fontSize: moderateScale(16),
        fontWeight: "700",
    },
    roePill: {
        width: scale(12.9),
        height: scale(11.3),
        borderRadius: moderateScale(4),
        backgroundColor: COLORS.green,
        alignItems: "center",
        justifyContent: "center",
        marginHorizontal: scale(6),
    },
});
