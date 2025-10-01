// PlanGridScreen.js
import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, FlatList, Pressable, Dimensions, Modal } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import GradientWrapper from "../../../../Constants/GradientWrapper";
import Header from '../../../../Constants/HeaderReusble'
import PremiumPlanSheet from './PremiumPlanSheetModel/PremiumPlanSheet'

const { width } = Dimensions.get("window");

const COLORS = {
    brand: "#FDAF17",
    brandDark: "#FDAF17",
    text: "#101114",
    subText: "#424347",
    white: "#FFFFFF",
    bullet: "#F6A000",
    success: "#16A34A",
    successText: "#FFFFFF",
    divider: "#FDAF17",
};

const DATA = [
    { id: "p1", tier: "Basic", name: "Premium Cash", price: 24999, features: ["Calls", "Calls", "Calls", "Calls"] },
    { id: "p2", tier: "Premium", name: "Pro Alpha", price: 49999, features: ["Calls", "SMS", "Email", "Support"] },
    { id: "p3", tier: "Basic", name: "Starter", price: 14999, features: ["Calls", "Email", "—", "—"] },
    { id: "p4", tier: "Ultra", name: "Ultra Max", price: 99999, features: ["All Channels", "Priority", "Reports", "SLA"] },
    { id: "p5", tier: "Mega", name: "Enterprise", price: 19999, features: ["Custom", "SLA", "Manager", "Training"] },
    { id: "p6", tier: "Premium", name: "Pro Beta", price: 34999, features: ["Calls", "Email", "Support", "Reports"] },
];

const CATEGORIES = [
    { key: "all", label: "ALL" },
    { key: "basic", label: "BASIC" },
    { key: "premium", label: "PREMIUM" },
    { key: "ultra", label: "ULTRA\nPREMIUM" },
    { key: "mega", label: "MEGA" },
];

export default function PlanGridScreen() {
    const [tab, setTab] = useState("all");
    const [selected, setSelected] = useState("p3");
    const [sheetVisible, setSheetVisible] = useState(false);
    const [sheetItem, setSheetItem] = useState(null);

    const modalTags = React.useMemo(() => {
        if (!sheetItem) return [];
        return [
            sheetItem.tier?.toUpperCase() || "PLAN",
            "EQUITY CASH BUY",
            "EQUITY CASH SELL",
            "EQUITY CASH SELL",
            "EQUITY CASH SELL",
            "EQUITY CASH SELL",
        ];
    }, [sheetItem]);

    const modalSpecs = React.useMemo(() => {
        if (!sheetItem) return [];
        return [
            { label: "CALLS", value: String(sheetItem.features?.length || 0) },
            { label: "PRICE", value: `₹ ${Intl.NumberFormat("en-IN").format(sheetItem.price || 0)}` },
            { label: "TIER", value: sheetItem.tier || "-" },
        ];
    }, [sheetItem]);



    const numCols = 3;
    const H_PADDING = scale(14);
    const GUTTER = scale(10);
    const CARD_W = (width - H_PADDING * 2 - GUTTER * (numCols - 1)) / numCols;
    const CARD_H = verticalScale(180);

    const filtered = useMemo(() => {
        if (tab === "all") return DATA;
        return DATA.filter(p => p.tier?.toLowerCase().includes(tab));
    }, [tab]);

    const renderTab = (t) => {
        const active = tab === t.key;
        return (
            <Pressable
                key={t.key}
                onPress={() => setTab(t.key)}
                style={[styles.tabBtn, active && styles.tabBtnActive]}
            >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>{t.label}</Text>
            </Pressable>
        );
    };
    const openSheet = (item) => {
        setSelected(item.id);
        setSheetItem(item);
        setSheetVisible(true);
    };
    const renderItem = ({ item }) => {
        const isSel = selected === item.id;
        return (
            <View style={[styles.cardWrap, { width: CARD_W, height: CARD_H }]}>
                <Pressable
                    onPress={() => setSelected(item.id)}
                    style={[
                        styles.card,
                        { borderColor: isSel ? COLORS.brand : COLORS.divider, height: CARD_H },
                    ]}
                >
                    <View style={styles.radioWrap}>
                        <View style={styles.radioOuter}>
                            {isSel ? <View style={[styles.radioDot, { backgroundColor: COLORS.brand }]} /> : null}
                        </View>
                    </View>

                    <Text style={styles.title} numberOfLines={1}>{item.name}</Text>

                    <View style={styles.tierPill}>
                        <Text style={styles.tierTxt}>{item.tier}</Text>
                    </View>

                    <View style={{ marginTop: verticalScale(6), marginBottom: verticalScale(6) }}>
                        {item.features.map((f, i) => (
                            <View key={`${item.id}-f-${i}`} style={styles.row}>
                                <View style={styles.bullet} />
                                <Text style={styles.rowTxt}>{f}</Text>
                            </View>
                        ))}
                    </View>

                    <Text style={styles.price}>
                        ₹ {Intl.NumberFormat("en-IN").format(item.price)}
                    </Text>
                </Pressable>

                {isSel ? (
                    <Pressable style={styles.ctaAttached} onPress={() => openSheet(item)}>
                        <Text style={styles.ctaTxt}>View Details</Text>
                    </Pressable>
                ) : null}
            </View>
        );
    };

    return (
        <GradientWrapper>
            <Header />
            <View style={styles.root}>
                <View style={styles.tabsWrap}>{CATEGORIES.map(renderTab)}</View>

                <FlatList
                    data={filtered}
                    keyExtractor={(it) => it.id}
                    numColumns={numCols}
                    renderItem={(args) => renderItem({ ...args, numCols, gutter: GUTTER })}
                    columnWrapperStyle={{ justifyContent: "flex-start", marginBottom: verticalScale(14), gap: 10 }}
                    contentContainerStyle={{
                        paddingHorizontal: H_PADDING,
                        paddingTop: verticalScale(14),
                        paddingBottom: verticalScale(24),
                    }}
                    showsVerticalScrollIndicator={false}
                />
            </View>
            <Modal
                visible={sheetVisible}
                animationType="slide"
                transparent
                onRequestClose={() => setSheetVisible(false)}
            >
                <Pressable style={styles.backdrop} onPress={() => setSheetVisible(false)} />
                <View style={styles.sheetContainer}>
                    {sheetItem && (
                        <PremiumPlanSheet
                            title={sheetItem.name}
                            tags={modalTags}
                            specs={modalSpecs}
                            onBuy={() => {
                                setSheetVisible(false);
                            }}
                            buyText="Buy"
                        />
                    )}
                </View>
            </Modal>
        </GradientWrapper>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, },

    cardWrap: { position: "relative", marginTop: verticalScale(30), },

    card: {
        backgroundColor: COLORS.white,
        borderRadius: moderateScale(16),
        borderWidth: 2,
        padding: scale(12),
        marginTop: 20,
    },

    radioWrap: {
        position: "absolute",
        top: -verticalScale(14),
        left: 0,
        right: 0,
        alignItems: "center",
        zIndex: 2,
    },
    radioOuter: {
        width: scale(26),
        height: scale(26),
        borderRadius: scale(13),
        borderWidth: 3,
        borderColor: "#111",
        backgroundColor: COLORS.white,
        alignItems: "center",
        justifyContent: "center",
    },
    radioDot: {
        width: scale(14),
        height: scale(14),
        borderRadius: scale(7),
    },

    title: { marginTop: verticalScale(6), fontSize: moderateScale(16), fontWeight: "800", color: COLORS.text },

    tierPill: {
        alignSelf: "flex-start",
        marginTop: verticalScale(6),
        backgroundColor: COLORS.success,
        borderRadius: scale(10),
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(2),
    },
    tierTxt: { color: COLORS.successText, fontWeight: "800", fontSize: moderateScale(10) },

    row: { flexDirection: "row", alignItems: "center", marginTop: verticalScale(6) },
    bullet: { width: scale(7), height: scale(7), borderRadius: scale(3.5), backgroundColor: COLORS.bullet, marginRight: scale(8) },
    rowTxt: { fontSize: moderateScale(12.5), color: COLORS.subText },

    price: { fontSize: moderateScale(18), fontWeight: "800", color: COLORS.brand },

    ctaAttached: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: -verticalScale(40),
        backgroundColor: COLORS.brand,
        height: verticalScale(36),
        borderBottomLeftRadius: moderateScale(14),
        borderBottomRightRadius: moderateScale(14),
        alignItems: "center",
        justifyContent: "center",
    },
    ctaTxt: { color: COLORS.white, fontWeight: "800", fontSize: moderateScale(13.5) },

    tabsWrap: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "center",
        borderRadius: moderateScale(14),
        padding: scale(6),
        gap: scale(6),
        borderWidth: 1,
        borderColor: "#FFEECC",
        marginTop: verticalScale(14),
        marginBottom: -verticalScale(20),
    },
    tabBtn: {
        paddingVertical: verticalScale(8),
        paddingHorizontal: scale(12),
        borderRadius: moderateScale(12),
        backgroundColor: COLORS.white,

    },
    tabBtnActive: {
        backgroundColor: "#FFEECC",
        borderWidth: 1,
        borderColor: COLORS.brand,

    },
    tabText: {
        fontSize: moderateScale(11.5),
        color: COLORS.subText,
        textAlign: "center",
        lineHeight: moderateScale(14),
        fontWeight: "700",
    },
    tabTextActive: {
        color: COLORS.text,
    },
     backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  sheetContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    // sheet ki own bg + radius PremiumPlanSheet ke andar hai,
    // yaha thoda bottom padding to show outside button nicely
    paddingBottom: verticalScale(0),
  },
});
