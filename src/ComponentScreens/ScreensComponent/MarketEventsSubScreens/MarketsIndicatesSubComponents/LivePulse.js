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
import { useNavigation } from "@react-navigation/native";
import GradientWrapper from "../../../../Constants/GradientWrapper";
import Header from '../../../../Constants/HeaderReusble'
import { Filter } from '../../../../RoutingNavigation/MenuDrawerComponents/MenuIcons'

const makeSpark = () =>
    Array.from({ length: 30 }, (_, i) => {
        const base = Math.sin(i / 3) * 0.2 + 0.7;
        const noise = (Math.random() - 0.5) * 0.06;
        return Math.min(1, Math.max(0, base + noise));
    });

const DATA = Array.from({ length: 15 }).map((_, i) => ({
    id: String(i + 1),
    symbol: "TSLA",
    datetime: "23 SEP 15:29:59",
    price: 910.89,
    change: +17.8,
    changePct: 33,
    logo: require("../../../../AssetsComponent/81786d71a00a49ee1532a32bf40c630c29505048.png"),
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
                    <View style={styles.exchangePill}>
                        <Text style={styles.exchangeTxt}>NSE</Text>
                    </View>
                    <Text style={styles.datetime}>{item.datetime}</Text>
                </View>


            </View>

            <View style={styles.right}>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>

                <View style={[styles.pill, isUp ? styles.pillUp : styles.pillDown]}>
                    <View style={[styles.iconWrap, isUp ? styles.iconUp : styles.iconDown]}>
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
                        {typeof item.changePct === "number" ? ` (${item.changePct}%)` : ""}
                    </Text>
                </View>

            </View>
        </TouchableOpacity>
    );
};

export default function LivePulse({ navigation }) {

    const renderItem = ({ item }) => (
        <StockRow
            item={item}
            onPress={() => {
                navigation?.navigate?.("StockDetails", { symbol: item.symbol });
            }}
        />
    );

    return (
        <GradientWrapper>
            <Header title="Live Pulse" />
            <View style={styles.container}>
                <View style={styles.researchHeader}>
                    <Text style={styles.researchText}>Top Gainers/Losers</Text>
                    <Filter size={moderateScale(27)} color="#FDAF17" />
                </View>
                <FlatList
                    data={DATA}
                    keyExtractor={(x) => x.id}
                    renderItem={renderItem}
                    // ItemSeparatorComponent={() => <View style={styles.separator} />}
                    contentContainerStyle={{ paddingVertical: verticalScale(8) }}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </GradientWrapper>
    );
}

const COLORS = {
    bg: "#FFFFFF",
    text: "#111827",
    sub: "#6B7280",
    border: "#E5E7EB",
    green: "#4BA338",
    red: "#FF0008",
    logoBg: "#FDE3E3",
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bg,
        paddingHorizontal: scale(12),
    },
 researchHeader: {
        width: '100%',
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: verticalScale(10),
    },
    researchText: {
        fontSize: moderateScale(16.23),
        fontWeight: '700',
        color: '#333',
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(5),
        borderBottomWidth: 2,
        borderBottomColor: COLORS.border,
    },


    logoWrap: {


        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(12),
        overflow: "hidden",
    },

    logo: {
        width: scale(54),
        height: scale(50),
        borderRadius: scale(8),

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

    datetime: {
        fontSize: moderateScale(11),
        color: COLORS.sub,
        marginTop: verticalScale(2),
    },


    right: {
        alignItems: "flex-end",
        justifyContent: "center",
    },


    price: {
        fontSize: moderateScale(16),
        fontWeight: "700",
        color: COLORS.text,
    },

    pill: {
        flexDirection: "row",
        alignItems: "center",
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
        backgroundColor: "#4BA338",
    },
    iconDown: {
        backgroundColor: "#FF0008",
    },


    pillTxt: {
        color: "#4BA338",
        fontSize: moderateScale(12),
        fontWeight: "700",
    },
    pillTxtDown: {
        color: "#FF0008",
    },
    exchangePill: {
        width: scale(40),
        height: verticalScale(13),
        borderRadius: scale(25.18),
        backgroundColor: "#FDAF17",
        alignItems: "center",
        justifyContent: "center",
        opacity: 1,
    },
    exchangeTxt: {
        color: "#FFFFFF",
        fontSize: moderateScale(9.5),
        fontWeight: "700",
        lineHeight: verticalScale(12),
    },

});
