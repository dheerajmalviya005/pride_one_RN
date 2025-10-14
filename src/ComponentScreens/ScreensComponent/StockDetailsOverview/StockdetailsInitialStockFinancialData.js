import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

const COLORS = {
    text: "##000000",
    sub: "##000000",
    brand: "#FDAF17",
    brandLine: "#FDAF17",
    white: "#FFFFFF",
    border: "#FDAF17",
};

const SAMPLE = Array.from({ length: 8 }).map((_, i) => ({
    id: String(i + 1),
    title: "Total\nRevenue",
    value: 12698.0,
}));

export default function StockdetailsInitialStockFinancialData({ data = SAMPLE }) {
    return (
        <FlatList
            data={data}
            numColumns={2}
            keyExtractor={(it) => it.id}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listPad}
            renderItem={({ item }) => <MetricCard title={item.title} value={item.value} />}
            showsVerticalScrollIndicator={false}
        />
    );
}

function MetricCard({ title, value }) {
    return (
        <View style={styles.cardWrap}>
            <View style={styles.badge}>
                <Text style={styles.badgeTxt}>{title}</Text>
            </View>

            <View style={styles.valueBox}>
                <Text style={styles.valueTxt}>{value.toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    listPad: {
        paddingVertical: verticalScale(12),
    },
    row: {
        justifyContent: "space-between",
        marginBottom: verticalScale(18),
    },

    cardWrap: {
        width: "45%",
        alignItems: "center",
    },

    badge: {
        width: scale(64),
        height: scale(64),
        borderRadius: scale(32),
        backgroundColor: COLORS.white,
        borderWidth: 5,
        borderColor: COLORS.brand,
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2,
    },
    badgeTxt: {
        textAlign: "center",
        fontSize: moderateScale(12),
        fontWeight: "500",
        color: COLORS.sub,
        lineHeight: verticalScale(14),
    },

    valueBox: {
        marginTop: -verticalScale(12),
        width: "100%",
        backgroundColor: COLORS.white,
        borderWidth: 1.5,
        borderColor: COLORS.border,
        borderRadius: moderateScale(14),
        paddingVertical: verticalScale(14),
        paddingHorizontal: scale(16),
        alignItems: "center",
    },
    valueTxt: {
        fontSize: moderateScale(21),
        fontWeight: "800",
        color: COLORS.text,
    },
});
