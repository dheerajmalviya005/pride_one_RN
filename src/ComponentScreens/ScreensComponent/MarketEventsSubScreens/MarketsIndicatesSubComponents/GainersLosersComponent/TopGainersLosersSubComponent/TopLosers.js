import React, { useMemo } from "react";
import {
    View,
    Text,
    Image,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Feather from "react-native-vector-icons/Feather";
import Svg, { Polyline } from "react-native-svg";

const makeSpark = () =>
    Array.from({ length: 30 }, (_, i) => {
        const base = Math.sin(i / 3) * 0.2 + 0.7;
        const noise = (Math.random() - 0.5) * 0.06;
        return Math.min(1, Math.max(0, base + noise));
    });

const DATA = Array.from({ length: 5 }).map((_, i) => ({
    id: String(i + 1),
    symbol: "TSLA",
    name: "Tesla Motors",
    price: 910.89,
    change: -17.8,
    logo: require("../../../../../../AssetsComponent/81786d71a00a49ee1532a32bf40c630c29505048.png"),
    spark: makeSpark(),
}));

const StockRow = ({ item, onPress }) => {
    const isUp = item.change >= 0;

    return (
        <TouchableOpacity style={styles.row} activeOpacity={0.85} onPress={onPress}>
            <View style={styles.logoWrap}>
                <Image source={item.logo} style={styles.logo} resizeMode="contain" />
            </View>

            <View style={styles.mid}>
                <View>
                    <Text style={styles.symbol}>{item.symbol}</Text>
                    <Text style={styles.name}>{item.name}</Text>
                </View>


            </View>

            <View style={styles.right}>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>

                <View style={[styles.pill, isUp ? styles.pillUp : styles.pillDown]}>
                    <View
                        style={[
                            styles.iconWrap,
                            isUp ? styles.iconUp : styles.iconDown,
                        ]}
                    >
                        <Feather
                            name={isUp ? "arrow-up-right" : "arrow-down-right"}
                            size={moderateScale(12)}
                            color="#fff"
                        />
                    </View>

                    <Text
                        style={[
                            styles.pillTxt,               
                            !isUp && styles.pillTxtDown,  
                        ]}
                    >
                        {isUp ? "+" : ""}
                        {item.change.toFixed(1)}
                    </Text>

                </View>
            </View>
        </TouchableOpacity>
    );
};

export default function TopLosers({ navigation }) {
    const renderItem = ({ item }) => (
        <StockRow
            item={item}
            onPress={() => {
                navigation?.navigate?.("StockDetails", { symbol: item.symbol });
            }}
        />
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={DATA}
                keyExtractor={(x) => x.id}
                renderItem={renderItem}
                // ItemSeparatorComponent={() => <View style={styles.separator} />}
                contentContainerStyle={{ paddingVertical: verticalScale(8) }}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const COLORS = {
    bg: "#FFFFFF",
    text: "#111827",
    sub: "#6B7280",
    border: "#E5E7EB",
    green: "#5EAE8A",
    red: "#FF0008",
    logoBg: "#FDE3E3",
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bg,
        paddingHorizontal: scale(12),
    },

    row: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(8),
        borderBottomWidth: 2,
        borderBottomColor: COLORS.border,
    },


    logoWrap: {
        width: scale(44),
        height: scale(44),

        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(12),
        overflow: "hidden",
    },

    logo: {
        width: scale(38),
        height: scale(38),
        borderRadius: scale(4),

    },

    mid: {
        flex: 1,
        justifyContent: "center",
    },

    symbol: {
        fontSize: moderateScale(16),
        fontWeight: "700",
        color: COLORS.text,
    },

    name: {
        fontSize: moderateScale(12.5),
        color: COLORS.sub,
        marginTop: verticalScale(2),
    },




    price: {
        fontSize: moderateScale(16),
        fontWeight: "700",
        color: COLORS.text,
    },

    pill: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(3),
        borderRadius: scale(12),
        gap: scale(4),
        justifyContent: "center",
    },

    iconWrap: {

        borderRadius: scale(1),
        alignItems: "center",
        justifyContent: "center",
    },
    iconUp: {
        backgroundColor: "#5EAE8A",
    },
    iconDown: {
        backgroundColor: "#FF0008",
    },


    pillTxt: {
        color: "#5EAE8A",
        fontSize: moderateScale(12),
        fontWeight: "700",
    },
    pillTxtDown: {
        color: "#FF0008",
    },
});
