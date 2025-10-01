// OptionChainTab.js
import React, { useMemo, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    ScrollView,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Ionicons from "react-native-vector-icons/Ionicons";


const COLORS = {
    bg: "#FFFFFF",
    card: "#FFFFFF",
    text: "#111827",
    sub: "#6B7280",
    line: "#EFEFEF",
    brand: "#FDAF17",
    brandSoft: "#FFE2A8",
    brandBorder: "#FDAF17",
    pill: "#FFFBEB",
    green: "#4BA338",
    red: "#FF0008",
};



const COLS = ["OI", "LTP", "STRIKE", "LTP", "OI"];
const COL_WIDTHS = ["22%", "22%", "12%", "22%", "22%"];

const makeRows = (n = 10) =>
    Array.from({ length: n }).map((_, i) => ({
        id: String(i + 1),
        call: { oi: 35.66, ltp: 28.3, oiChg: -4.5, ltpChg: +4.5 },
        strike: "24,850",
        put: { oi: 28.3, ltp: 35.66, oiChg: +4.5, ltpChg: -4.5 },
    }));

export default function Both() {

    const rows = useMemo(() => makeRows(8), []);

    const renderHeader = () => (
        <View style={styles.headRow}>
            {COLS.map((t, i) => (
                <View
                    key={t}
                    style={[
                        styles.headCellBase,
                        { width: COL_WIDTHS[i] },
                        i < 2 && styles.alignStart,
                        i === 2 && styles.alignCenter,
                        i > 2 && styles.alignEnd,
                    ]}
                >
                    <Text style={[styles.headLabel, i === 2 && styles.headLabelStrike]}>{t}</Text>
                </View>
            ))}
        </View>
    );

    const Row = ({ item }) => {
        const C = item.call;
        const P = item.put;

        return (
            <View style={styles.row}>
                <View style={[styles.cellBase, styles.alignStart, { width: COL_WIDTHS[0] }]}>
                    <ValueWithDelta value={C.oi} delta={C.oiChg} textAlign="left" />
                </View>

                <View style={[styles.cellBase, styles.alignStart, { width: COL_WIDTHS[1] }]}>
                    <ValueWithDelta value={C.ltp} delta={C.ltpChg} textAlign="left" />
                </View>

                <View style={[styles.cellBase, styles.alignCenter, { width: COL_WIDTHS[2] }]}>
                    <View style={styles.strikePill}>
                        <Text style={styles.strikeTxt}>{item.strike}</Text>
                    </View>
                </View>

                <View style={[styles.cellBase, styles.alignEnd, { width: COL_WIDTHS[3] }]}>
                    <ValueWithDelta value={P.ltp} delta={P.ltpChg} textAlign="right" />
                </View>

                <View style={[styles.cellBase, styles.alignEnd, { width: COL_WIDTHS[4] }]}>
                    <ValueWithDelta value={P.oi} delta={P.oiChg} textAlign="right" />
                </View>
            </View>
        );
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: verticalScale(16) }}>



            <View style={styles.tableCard}>
                {renderHeader()}
                <FlatList
                    data={rows}
                    keyExtractor={(x) => x.id}
                    renderItem={Row}
                    ItemSeparatorComponent={() => <View style={styles.sep} />}
                    scrollEnabled={false}
                />
            </View>
        </ScrollView>
    );
}

function ValueWithDelta({ value, delta, textAlign = "center" }) {
    const isUp = delta >= 0;
    const color = isUp ? COLORS.green : COLORS.red;
    return (
        <View>
            <Text style={[styles.cellValue, { textAlign }]}>{Number(value).toFixed(2)}</Text>
            <Text style={[styles.cellDelta, { color, textAlign }]}>
                {`${isUp ? "+" : ""}${Math.abs(delta).toFixed(1)}%`}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.bg, },


    tableCard: {
        backgroundColor: COLORS.card,

    },

    headRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingBottom: verticalScale(6),
    },
    headCellBase: { justifyContent: "center" },
    alignStart: { alignItems: "flex-start" },
    alignCenter: { alignItems: "center" },
    alignEnd: { alignItems: "flex-end" },
    headLabel: {
        fontSize: moderateScale(11.5),
        color: COLORS.brand,
        fontWeight: "800",
    },

    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    cellBase: { justifyContent: "center" },

    strikePill: {
        backgroundColor: "#FFEECC",

        borderRadius: scale(2),
        paddingVertical: verticalScale(6),
        paddingHorizontal: scale(6),
        minWidth: scale(64),
        alignItems: "center",
    },
    strikeTxt: { fontSize: moderateScale(13.5), fontWeight: "800", color: COLORS.text },

    cellValue: {
        fontSize: moderateScale(13.5),
        fontWeight: "700",
        color: COLORS.text,
    },
    cellDelta: {
        fontSize: moderateScale(11.5),
        fontWeight: "700",
    },

    sep: { height: 1, backgroundColor: COLORS.line, marginVertical: verticalScale(4) },
});
