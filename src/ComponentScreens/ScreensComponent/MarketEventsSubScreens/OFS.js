// IpoRowCards.js
import React from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    FlatList,
    SafeAreaView,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Tesla from '../../../AssetsComponent/81786d71a00a49ee1532a32bf40c630c29505048.png'

const C = {
    text: "#0E1116",
    sub: "#8B9099",
    white: "#FFFFFF",
    tileRed: "#EE3A43",
    gold: "#FDBD2E",
    border: "#FFE7B8",
    openBg: "#FFEDBF",
    closedBg: "#E9E9E9",
    closedText: "#A6A9AF",
};

const DATA = [
    {
        id: "1",
        logo: Tesla,
        name: "Indosolar limited",
        exchange: "NSE - OTS",
        status: "OPEN",
        floor: "$612.00",
        issue: "$612.00",
        bidding: "$612.00",
    },
    {
        id: "2",
        logo: Tesla,
        name: "Indosolar limited",
        exchange: "NSE - OTS",
        status: "CLOSED",
        floor: "$612.00",
        issue: "$612.00",
        bidding: "$612.00",
    },
];

function RowCard({ item }) {
    const isClosed = item.status === "CLOSED";

    return (
        <View style={[styles.card, isClosed && styles.cardClosed]}>
            <View style={styles.leftRow}>
                <View style={styles.logoWrap}>
                    <Image source={item.logo} style={styles.logo} />
                </View>

                <View style={{ flex: 1 }}>
                    <Text style={[styles.name, isClosed && styles.dimStrong]}>
                        {item.name}
                    </Text>
                    <View style={{ alignItems: "flex-start", }}>
                        <Text style={[styles.exchange, isClosed && styles.dim]}>
                            {item.exchange}
                        </Text>

                        <View
                            style={[
                                styles.pill,
                                isClosed ? styles.pillClosed : styles.pillOpen,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.pillTxt,
                                    isClosed ? styles.pillTxtClosed : styles.pillTxtOpen,
                                ]}
                            >
                                {item.status}
                            </Text>
                        </View>
                    </View>
                </View>
            </View>

            <View style={styles.rightCol}>
                <Text style={[styles.label, isClosed && styles.dim]}>Floor Price - <Text style={[styles.value, isClosed ? styles.dim : styles.gold]}>{item.floor}</Text></Text>
                <Text style={[styles.label, isClosed && styles.dim]}>Issue Price - <Text style={[styles.value, isClosed ? styles.dim : styles.gold]}>{item.issue}</Text></Text>
                <Text style={[styles.label, isClosed && styles.dim]}>Bidding Date - <Text style={[styles.value, isClosed ? styles.dim : styles.gold]}>{item.bidding}</Text></Text>
            </View>
        </View>
    );
}

export default function IpoRowCards() {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: C.white }}>
            <FlatList
                data={DATA}
                keyExtractor={(x) => x.id}
                contentContainerStyle={{ padding: scale(2) }}
                ItemSeparatorComponent={() => <View style={{ height: verticalScale(12) }} />}
                renderItem={({ item }) => <RowCard item={item} />}
            />
        </SafeAreaView>
    );
}

const R = 18;

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: moderateScale(R),
        backgroundColor: C.white,
        borderWidth: 1.5,
        borderColor: C.border,
        paddingHorizontal: scale(8),
    },
    cardClosed: {
        opacity: 0.85,
    },

    leftRow: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },

    logoWrap: {
        width: scale(70),
        height: scale(70),
        marginTop: 20
    },
    logo: {
        width: "65%",
        height: "65%",
        borderRadius: moderateScale(8),
    },

    name: {
        fontSize: moderateScale(12.8),
        color: C.text,
        fontWeight: "800",
        marginLeft: -20,
    },
    exchange: {
        fontSize: moderateScale(12),
        color: C.sub,
        fontWeight: "700",
    },

    pill: {
        borderRadius: moderateScale(10),
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(3),

    },
    pillOpen: {
        backgroundColor: C.openBg,
        borderWidth: 1,
        borderColor: C.gold,
    },
    pillClosed: {
        backgroundColor: C.closedBg,
    },
    pillTxt: {
        fontSize: moderateScale(10.8),
        fontWeight: "800",
        letterSpacing: 0.3,
    },
    pillTxtOpen: { color: "#D48E00" },
    pillTxtClosed: { color: "#6F7680" },

    rightCol: {
        width: "45%",
    },

    label: {
        fontSize: moderateScale(12.5),
        color: C.sub,
        fontWeight: "700",
        textAlign: "right",
        marginVertical: verticalScale(2),
    },
    value: {
        fontSize: moderateScale(12.5),
        fontWeight: "800",
    },
    gold: { color: C.gold },

    dim: { color: C.closedText },
    dimStrong: { color: "#6F7680" },
});
