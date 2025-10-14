import React from "react";
import { View, Text, StyleSheet, FlatList, } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
const COLORS = {
    text: "#1E2329",
    sub: "#9A9A9A",
    brand: "#FDAF17",
    sep: "#D5D5D5",
    white: "#FFFFFF",
};

const DATA = Array.from({ length: 15 }).map((_, i) => ({
    id: String(i + 1),
    fiscalYear: 2025 - i,
    statementDate: "2025-03-31",
    endDate: "2025-03-31",
}));

export default function FinancialStatements({ data = DATA }) {
    return (
        <FlatList
            data={data}
            keyExtractor={(it) => it.id}
            renderItem={({ item }) => <Row item={item} />}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={styles.listPad}
            showsVerticalScrollIndicator={false}
        />
    );
}

function Row({ item }) {
    return (
        <View style={styles.row}>
            <View style={styles.leftIcon}>
                <MaterialCommunityIcons name="calendar-month-outline" size={moderateScale(30)} color={COLORS.brand} />
            </View>

            <View style={styles.center}>
                <Text style={styles.title}>Fiscal Year: {item.fiscalYear}</Text>
            </View>

            <View style={styles.right}>
                <Text style={styles.rightLine}>Statement Date: {item.statementDate}</Text>
                <Text style={styles.rightLine}>End Date: {item.endDate}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    listPad: {
        paddingVertical: verticalScale(6),
        backgroundColor: COLORS.white,
    },

    row: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(7),
        gap: scale(10),
    },

    leftIcon: {
        width: scale(34),
        alignItems: "center",
    },

    center: {
        flex: 1,
    },
    title: {
        fontSize: moderateScale(16),
        fontWeight: "700",
        color: COLORS.text,
    },

    right: {
        width: "48%",
        alignItems: "flex-end",
    },
    rightLine: {
        fontSize: moderateScale(12),
        color: COLORS.sub,
        fontWeight: "700",
        lineHeight: verticalScale(16),
    },

    separator: {
        height: 1.5 ,
        backgroundColor: COLORS.sep,
    },
});
