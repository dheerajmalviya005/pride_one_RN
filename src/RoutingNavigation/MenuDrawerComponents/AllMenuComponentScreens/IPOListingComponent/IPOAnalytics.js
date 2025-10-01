import React, { useMemo, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    Pressable,
    ScrollView,
    SafeAreaView,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Ionicons from "react-native-vector-icons/Ionicons";
import Feather from "react-native-vector-icons/Feather";
import { Filter } from '../../MenuIcons';
import Tesla from '../../../../AssetsComponent/Tesla - png.png';
import GradientWrapper from "../../../../Constants/GradientWrapper";
import Header from '../../../../Constants/HeaderReusble'

const COLORS = {
    brand: "#FDAF17",
    brandSoft: "#FFF5D9",
    border: "#FDAF17",
    text: "#101114",
    subText: "#666A72",
    white: "#FFFFFF",
    grayBg: "#F8F8F8",
    cardBorder: "#EFEFEF",
    badge: "#FFEDB7",
    badgeText: "#A66B00",
    pillBg: "#FFFFFF",
    pillBorder: "#F1F1F1",
};

const DATA = [
    {
        id: "ipo1",
        name: "Monarch Surveyors",
        logo: Tesla,
        badge: "oversubscribed",
        blocks: [
            { k: "PRICE RANGE", v: "$98.78" },
            { k: "IPO TYPE", v: "$234 - $250" },
            { k: "MIN. QTY", v: "98 (1 Lots)" },
            { k: "MIN. AMOUNT", v: "$600" },
        ],
    },
    {
        id: "ipo2",
        name: "Monarch Surveyors",
        logo: Tesla,
        badge: "oversubscribed",
        blocks: [
            { k: "ISSUE SIZE", v: "$98.78" },
            { k: "PRICE BAND", v: "$234 - $250" },
            { k: "BID PERIOD", v: "22 Jul, 2025 - 24 Jul, 2025" },
            { k: "LOT SIZE", v: "$600" },
        ],
    },
    {
        id: "ipo3",
        name: "Monarch Surveyors",
        logo: Tesla,
        badge: "oversubscribed",
        blocks: [
            { k: "ISSUE SIZE", v: "$98.78" },
            { k: "PRICE BAND", v: "$234 - $250" },
            { k: "BID PERIOD", v: "22 Jul, 2025 - 24 Jul, 2025" },
            { k: "LOT SIZE", v: "$600" },
        ],
    },
];

const Tabs = ({ value, onChange }) => {
    const items = useMemo(
        () => [
            { id: "upcoming", label: "Upcoming", icon: "rocket-sharp" },
            { id: "top", label: "Top Performers", icon: "trending-up-outline" },
            { id: "worst", label: "Worst Performers", icon: "trending-down-outline" },
            { id: "recent", label: "Recent Listings", icon: "time-outline" },
            { id: "sme", label: "SME IPOs", icon: "briefcase-outline" },
            { id: "all", label: "All", icon: "grid-outline" },
        ],
        []
    );

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsScroll}
            style={styles.tabsScrollView}
        >
            {items.map((t) => {
                const active = value === t.id;
                return (
                    <Pressable
                        key={t.id}
                        style={[styles.tabBtn, active && styles.tabBtnActive]}
                        onPress={() => onChange(t.id)}
                    >
                        <Ionicons
                            name={t.icon}
                            size={moderateScale(14)}
                            color={active ? COLORS.white : "#000000"}
                            style={{ marginRight: scale(6) }}
                        />
                        <Text style={[styles.tabTxt, active && styles.tabTxtActive]}>
                            {t.label}
                        </Text>
                    </Pressable>
                );
            })}
        </ScrollView>
    );
};


const InfoPill = ({ k, v }) => (
    <View style={styles.pill}>
        <Text style={styles.pillKey}>{k}</Text>
        <Text style={styles.pillVal}>{v}</Text>
    </View>
);

const IPOCard = ({ item }) => {
    const imgSrc = (src) => (typeof src === "string" ? { uri: src } : src);

    return (
        <View style={styles.card}>
            <View style={styles.headerRow}>
                <View style={styles.logoWrap}>
                    <Image source={imgSrc(item.logo)} style={styles.logo} />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.company}>{item.name}</Text>
                    <View style={styles.badge}>
                        <Text style={styles.badgeTxt}>{item.badge}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.pillGrid}>
                {item.blocks.map((b) => (
                    <InfoPill key={b.k} k={b.k} v={b.v} />
                ))}
            </View>

            <Pressable style={styles.docBtn} onPress={() => { }}>
                <Feather name="file-text" size={moderateScale(16)} color={COLORS.text} />
                <Text style={styles.docBtnTxt}>View IPO Document</Text>
            </Pressable>
        </View>
    );
};

export default function IPOsScreen() {
    const [tab, setTab] = useState("upcoming");

    return (
        <GradientWrapper>
            <Header title="IPO Analytics" />
            <SafeAreaView style={{ flex: 1, }}>
                <ScrollView contentContainerStyle={styles.container}>
                    <Tabs value={tab} onChange={setTab} />

                    <View style={styles.titleRow}>
                        <Text style={styles.title}>Live & Upcoming IPOs</Text>
                        <Pressable style={styles.filterBtn} onPress={() => { }}>
                            <Filter size={moderateScale(32)} color="#FDAF17" />
                        </Pressable>
                    </View>

                    {DATA.map((it) => (
                        <View key={it.id} style={{ marginBottom: verticalScale(12) }}>
                            <IPOCard item={it} />
                        </View>
                    ))}
                </ScrollView>
            </SafeAreaView>
        </GradientWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: scale(12),
        paddingTop: verticalScale(10),
        paddingBottom: verticalScale(24),
    },
    tabsScrollView: {
        marginBottom: verticalScale(12),
    },
    tabsScroll: {
        paddingHorizontal: scale(12),

    },
    tabsWrap: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        marginBottom: verticalScale(12),
        marginTop: verticalScale(40),

    },
    tabBtn: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(8),
        paddingHorizontal: scale(12),
        borderRadius: moderateScale(20),
        marginRight: scale(8),
    },
    tabBtnActive: {
        backgroundColor: COLORS.brand,
    },
    tabTxt: {
        fontSize: moderateScale(14),
        color: "#000000",
        fontWeight: "500",
    },
    tabTxtActive: {
        color: COLORS.white,
    },

    titleRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: verticalScale(10),
    },
    title: {
        flex: 1,
        fontSize: moderateScale(18),
        fontWeight: "800",
        color: COLORS.text,
    },
    filterBtn: {
        width: scale(32),
        height: scale(32),
        alignItems: "center",
        justifyContent: "center",
    },

    card: {
        backgroundColor: COLORS.white,
        borderWidth: 2,
        borderColor: "#FFEECC",
        borderRadius: moderateScale(16),
        padding: scale(12),

    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: verticalScale(10),
    },
    logoWrap: {
        width: scale(50),
        height: scale(50),
        borderRadius: scale(20),
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(10),
        overflow: "hidden",
    },
    logo: {
        width: "90%",
        height: "90%",
        resizeMode: "contain",
    },
    company: {
        fontSize: moderateScale(16),
        color: COLORS.text,
        fontWeight: "700",
        marginBottom: verticalScale(4),
    },
    badge: {
        alignSelf: "flex-start",
        backgroundColor: COLORS.brand,
        borderRadius: moderateScale(10),
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(2),

    },
    badgeTxt: {
        fontSize: moderateScale(11),
        color: COLORS.white,
        fontWeight: "800",
        textTransform: "uppercase",
    },

    pillGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        marginTop: verticalScale(4),
        marginBottom: verticalScale(10),
    },
    pill: {
        width: "48%",
        backgroundColor: COLORS.pillBg,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: moderateScale(12),
        paddingVertical: verticalScale(2),
        paddingHorizontal: scale(10),
        marginTop: verticalScale(8),
        shadowColor: "#FFEECC",
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    pillKey: {
        fontSize: moderateScale(10),
        color: COLORS.subText,
        fontWeight: "300",
        marginBottom: verticalScale(6),
        alignSelf: 'center'
    },
    pillVal: {
        fontSize: moderateScale(12),
        color: COLORS.text,
        fontWeight: "700",
        alignSelf: 'center'

    },

    docBtn: {
        marginTop: verticalScale(2),
        borderWidth: 1.5,
        borderColor: COLORS.border,
        borderRadius: moderateScale(12),
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(12),
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    docBtnTxt: {
        marginLeft: scale(8),
        fontSize: moderateScale(16),
        color: COLORS.text,
        fontWeight: "700",
    },
});
