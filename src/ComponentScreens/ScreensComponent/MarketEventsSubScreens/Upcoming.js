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

import Tesla from "../../../AssetsComponent/81786d71a00a49ee1532a32bf40c630c29505048.png";

const COLORS = {
    brand: "#FDBD2E",
    borderSoft: "#FFE7B8",
    text: "#101114",
    subText: "#A6A9AF",
    white: "#FFFFFF",
};

const DATA = [
    {
        id: "1",
        company: "Bajaj Finance",
        type: "Board Meeting",
        logo: Tesla,
        announced: "23 May 2025",
        exDate: "25 May 2025",
    },
    {
        id: "2",
        company: "Bajaj Finance",
        type: "Board Meeting",
        logo: Tesla,
        announced: "23 May 2025",
        exDate: "25 May 2025",
    },
];

const Card = ({ item }) => {
    return (
        <View style={styles.card}>
            <View style={styles.leftRow}>
                <View style={styles.logoWrap}>
                    <Image source={item.logo} style={styles.logo} />
                </View>

                <View>
                    <Text style={styles.company}>{item.company}</Text>
                    <Text style={styles.eventType}>{item.type}</Text>
                </View>
            </View>

            <View style={styles.rightCol}>
                <Text style={styles.metaLabel}>Announcement Date:</Text>
                <Text style={styles.metaValue}>{item.announced}</Text>

                <Text style={[styles.metaLabel, { marginTop: verticalScale(8) }]}>
                    Ex - Date:
                </Text>
                <Text style={styles.metaValue}>{item.exDate}</Text>
            </View>
        </View>
    );
};

export default function Today() {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
            <FlatList
                contentContainerStyle={{ padding: scale(1),marginTop:10  }}
                data={DATA}
                keyExtractor={(x) => x.id}
                renderItem={({ item }) => <Card item={item} />}
                ItemSeparatorComponent={() => (
                    <View style={{ height: verticalScale(12) }} />
                )}
            />
        </SafeAreaView>
    );
}

const CARD_RADIUS = 18;

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        backgroundColor: COLORS.white,
        borderRadius: moderateScale(CARD_RADIUS),
        borderWidth: 1.5,
        borderColor: COLORS.borderSoft,
        paddingHorizontal: scale(6),
        paddingVertical: verticalScale(5),
    },

    leftRow: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },

    logoWrap: {
        width: scale(96),
        height: scale(96),
        borderRadius: moderateScale(12),

        marginRight: -scale(30),
        marginTop: -35,

    },
    logo: {
        width: "55%",
        height: "55%",
        marginTop: 40,
        borderRadius: moderateScale(12),

    },

    company: {
        fontSize: moderateScale(16),
        color: COLORS.text,
        fontWeight: "800",
    },
    eventType: {
        fontSize: moderateScale(14),
        color: COLORS.brand,
        fontWeight: "800",
    },

    rightCol: {
        width: "34%",
    },
    metaLabel: {
        fontSize: moderateScale(10.5),
        color: COLORS.subText,
        fontWeight: "600",
    },
    metaValue: {
        fontSize: moderateScale(10.5),
        color: COLORS.text,
        fontWeight: "800",
    },
});
