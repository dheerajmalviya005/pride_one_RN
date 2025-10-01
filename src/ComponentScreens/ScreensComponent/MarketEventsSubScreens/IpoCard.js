import React from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    FlatList,
    Pressable,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Ionicons from "react-native-vector-icons/Ionicons";

import Tesla from "../../../AssetsComponent/81786d71a00a49ee1532a32bf40c630c29505048.png";

const C = {
    brandSoft: "#FFF5D9",
    border: "#FFE7B8",
    text: "#101114",
    sub: "#8C9198",
    white: "#FFFFFF",
    red: "#EE3A43",
    green: "#16A34A",
    shadow: "#000000",
};

const DATA = [
    {
        id: "1",
        logo: Tesla,
        name: "Tesla Motors",
        symbol: "TSLA",
        price: "$910.89",
        change: "-17.8",
        priceRange: "$98.78",
        ipoType: "$234 - $250",
        minQty: "98 (1 Lots)",
        minAmt: "$600",
        up: false,
    },
    {
        id: "2",
        logo: Tesla,
        name: "Tesla Motors",
        symbol: "TSLA",
        price: "$910.89",
        change: "-17.8",
        priceRange: "$98.78",
        ipoType: "$234 - $250",
        minQty: "98 (1 Lots)",
        minAmt: "$600",
        up: false,
    },
];

const CARD_W =
    (scale(302) - scale(7) * 2 /*screen padding*/ - scale(7)) / 2;

function IpoCard({ item, onPress }) {
    const changeColor = item.up ? C.green : C.red;
    const logoSource =
        typeof item.logo === "string" ? { uri: item.logo } : item.logo;

    return (
        <Pressable onPress={() => onPress?.(item)} style={[styles.card]}>
            <View style={styles.notchCircle}>
                <Ionicons name="resize" size={moderateScale(16)} color="#F1B51C" />
            </View>

            <View style={styles.topRow}>
                <View style={styles.logoWrap}>
                    <Image source={logoSource} style={styles.logo} />
                </View>

                <View style={{ flex: 1, }}>
                    <View style={styles.priceRow}>
                        <Text style={styles.price}>{item.price}</Text>

                    </View>
                    <View style={styles.changeRow}>
                        <View style={styles.changePill}>
                            <Ionicons
                                name={item.up ? "caret-up" : "caret-down"}
                                size={moderateScale(12)}
                                color={C.white}
                            />
                        </View>

                        <Text style={[styles.changeTxt, { color: changeColor }]}>
                            {item.change}
                        </Text>
                    </View>


                </View>
            </View>

            <View style={{ marginTop: verticalScale(6) }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.symbol}>{item.symbol}</Text>
            </View>

            <View style={styles.gridRow}>
                <View style={styles.gridCol}>
                    <Text style={styles.metaLabel}>PRICE RANGE</Text>
                    <Text style={styles.metaValue}>{item.priceRange}</Text>
                </View>
                <View style={styles.gridCol}>
                    <Text style={styles.metaLabel}>IPO TYPE</Text>
                    <Text style={styles.metaValue}>{item.ipoType}</Text>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.gridRow}>
                <View style={styles.gridCol}>
                    <Text style={styles.metaLabel}>MIN. QTY</Text>
                    <Text style={styles.metaValue}>{item.minQty}</Text>
                </View>
                <View style={styles.gridCol}>
                    <Text style={styles.metaLabel}>MIN. AMOUNT</Text>
                    <Text style={styles.metaValue}>{item.minAmt}</Text>
                </View>
            </View>
        </Pressable>
    );
}

export default function IpoCardsGrid() {
    return (
        <FlatList
            data={DATA}
            numColumns={2}
            keyExtractor={(x) => x.id}
            columnWrapperStyle={{ gap: scale(20) }}
            contentContainerStyle={{ padding: scale(7) }}
            renderItem={({ item }) => (
                <IpoCard item={item} onPress={() => { }} />
            )}
            ItemSeparatorComponent={() => <View style={{ height: verticalScale(12) }} />}
        />
    );
}

const styles = StyleSheet.create({
    card: {
        width: CARD_W,
        backgroundColor: C.white,
        borderRadius: moderateScale(18),
        borderWidth: 1.5,
        borderColor: C.border,
        padding: scale(12),


    },

    // small circle overlapping top-right border
    notchCircle: {
        position: "absolute",
        right: -scale(15),
        width: scale(36),
        height: scale(36),
        borderRadius: scale(18),
        backgroundColor: C.white,
        borderWidth: 1.5,
        borderColor: C.border,
        alignItems: "center",
        justifyContent: "center",
        marginTop: -10
    },

    topRow: {
        flexDirection: "row",
        alignItems: "center",
    },

    logoWrap: {
        width: scale(56),
        height: scale(56),
        borderRadius: moderateScale(12),

    },
    logo: {
        width: "58%",
        height: "58%",
                borderRadius: moderateScale(4),

    },

    priceRow: {
        flexDirection: "row",
        marginLeft: -20,
        marginTop: -20
    },
    price: {
        fontSize: moderateScale(16),
        color: C.text,
        fontWeight: "700",
    },
    changeRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: verticalScale(4),
        gap: 10,
        marginLeft: -20,

    },
    changePill: {
        width: scale(12),
        height: scale(12),
        borderRadius: scale(2),
        backgroundColor: C.red,
        alignItems: "center",
        justifyContent: "center",
    },
    changeTxt: {
        fontSize: moderateScale(12.5),
        marginTop: verticalScale(2),
        fontWeight: "700",
    },

    name: {
        fontSize: moderateScale(14),
        color: C.text,
        fontWeight: "800",
    },
    symbol: {
        fontSize: moderateScale(12),
        color: C.sub,
        marginTop: verticalScale(2),
        fontWeight: "700",
    },

    gridRow: {
        flexDirection: "row",
        marginTop: verticalScale(12),
    },
    gridCol: {
        flex: 1,
    },
    metaLabel: {
        fontSize: moderateScale(9.3),
        color: C.sub,
        fontWeight: "300",
        marginBottom: verticalScale(6),
        gap:10
    },
    metaValue: {
        fontSize: moderateScale(11.1),
        color: C.text,
        fontWeight: "600",
    },

    divider: {
        height: 1,
        backgroundColor: C.border,
        opacity: 0.45,
        marginTop: verticalScale(10),
    },
});
