import React, { useMemo, useState, useCallback } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    Pressable,
    TextInput,
    Image,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import Tesla from "../../AssetsComponent/81786d71a00a49ee1532a32bf40c630c29505048.png";
import GradientWrapper from "../../Constants/GradientWrapper";

const COLORS = {
    bg: "#FFFFFF",
    text: "#0F172A",
    sub: "#6B7280",
    green: "#16a34a",
    brand: "#FDAF17",
    border: "#E5E7EB",
    logoRed: "#E11D48",
    white: "#FFFFFF",
};

const TABS = ["All", "Equity", "Futures", "Options"];

const SAMPLE = Array.from({ length: 12 }).map((_, i) => ({
    id: String(i + 1),
    title: "Wipro",
    subtitle: "Wipro",
    price: 910.89,
    change: +17.8,
    segment: i % 3 === 0 ? "Options" : i % 2 === 0 ? "Equity" : "Futures",
}));

export default function SearchScreen2() {
    const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState("All");
    const [query, setQuery] = useState("");

    const filtered = useMemo(() => {
        const byTab =
            activeTab === "All" ? SAMPLE : SAMPLE.filter((x) => x.segment === activeTab);
        const q = query.trim().toLowerCase();
        if (!q) return byTab;
        return byTab.filter(
            (x) =>
                x.title.toLowerCase().includes(q) ||
                (x.subtitle || "").toLowerCase().includes(q)
        );
    }, [activeTab, query]);

    const renderItem = useCallback(({ item }) => {
        return (
            <View style={styles.row}>
                <View style={styles.logoWrap}>
                    {Tesla ? (
                        <Image source={Tesla} style={styles.logoImg} resizeMode="cover" />
                    ) : (
                        <View style={styles.logoBox}>
                            <Text style={styles.logoTxt}>T</Text>
                        </View>
                    )}
                </View>

                <View style={styles.meta}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.subtitle}>{item.subtitle}</Text>
                </View>

                <View style={styles.rightBlock}>
                    <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                    <View style={styles.changeRow}>
                        {(() => {
                            const isUp = item.change >= 0;
                            const clr = isUp ? COLORS.green : COLORS.logoRed;
                            const bg = isUp ? "#5EAE8A" : "#FF0008";

                            return (
                                <>
                                    <View style={[styles.changeIconWrap, { backgroundColor: bg }]}>
                                        <Ionicons
                                            name={isUp ? "arrow-up" : "arrow-down"}
                                            size={moderateScale(12)}
                                            color={COLORS.white}
                                        />
                                    </View>
                                    <Text style={[styles.changeText, { color: clr }]}>
                                        {isUp ? "+" : "-"}
                                        {Math.abs(item.change).toFixed(1)}
                                    </Text>
                                </>
                            );
                        })()}
                    </View>

                </View>
            </View>
        );
    }, []);

    return (
        <GradientWrapper>
            <View style={styles.container}>
                <View style={styles.searchRow}>
                    <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
                        <Ionicons name="close" size={moderateScale(35)} color="#000" />
                    </Pressable>


                    <View style={styles.searchInputWrap}>
                        <View style={styles.searchIconWrap}>
                            <Ionicons name="search" size={moderateScale(18)} color="#fff" />
                        </View>
                        <TextInput
                            value={query}
                            onChangeText={setQuery}
                            placeholder="Search stocks"
                            placeholderTextColor="#999"
                            style={styles.searchInput}
                            returnKeyType="search"
                        />
                    </View>
                </View>

                <View style={styles.tabsRow}>
                    {TABS.map((t) => {
                        const active = t === activeTab;
                        return (
                            <TouchableOpacity
                                key={t}
                                onPress={() => setActiveTab(t)}
                                activeOpacity={0.85}
                                style={[styles.tabBtn, active && styles.tabBtnActive]}
                            >
                                <Text style={[styles.tabTxt, active && styles.tabTxtActive]}>{t}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                <FlatList
                    data={filtered}
                    keyExtractor={(it) => it.id}
                    renderItem={renderItem}
                    ItemSeparatorComponent={() => <View style={styles.separator} />}
                    contentContainerStyle={{ paddingBottom: verticalScale(12) }}
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false}
                    overScrollMode="never"
                />
            </View>
        </GradientWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: scale(12),
        paddingTop: verticalScale(40),
    },

    /* search */
    searchRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: verticalScale(12),
    },
    backBtn: {
        width: scale(36),
        height: scale(36),
        borderRadius: scale(18),
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(8),
    },
    searchInputWrap: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: scale(8),
        backgroundColor: COLORS.white,
        borderWidth: 2,
        borderColor: "#FFD78A",
        borderRadius: moderateScale(40),
        paddingHorizontal: scale(6),
        height: verticalScale(44),
    },
    searchIconWrap: {
        width: scale(34),
        height: scale(34),
        borderRadius: moderateScale(18),
        backgroundColor: COLORS.brand,
        alignItems: "center",
        justifyContent: "center",
    },
    searchInput: {
        flex: 1,
        fontSize: moderateScale(13),
        color: COLORS.text,
        paddingVertical: 0,
    },

    tabsRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: verticalScale(10),
    },
    tabBtn: {
        paddingVertical: verticalScale(6),
        paddingHorizontal: scale(14),
        borderRadius: moderateScale(16),
    },
    tabBtnActive: {
        backgroundColor: COLORS.brand,
    },
    tabTxt: {
        fontSize: moderateScale(14),
        color: COLORS.text,
        fontWeight: "700",
    },
    tabTxtActive: {
        color: COLORS.white,
        fontWeight: "700",
    },

    row: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(12),
        paddingHorizontal: scale(6),
        backgroundColor: COLORS.bg,
    },
    separator: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: COLORS.border,
    },

    logoWrap: {
        alignItems: "center",
        justifyContent: "center",
    },
    logoImg: {
        width: scale(54),
        height: scale(50),
        borderRadius: moderateScale(8),
        backgroundColor: COLORS.logoRed,
    },
    changeIconWrap: {
        width: scale(18),
        height: scale(18),
        borderRadius: moderateScale(4),   // square-ish; use 9 for circle
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(6),
    },


    meta: {
        flex: 1,
        marginLeft: scale(10),
    },
    title: {
        color: COLORS.text,
        fontSize: moderateScale(15),
        fontWeight: "800",
    },
    subtitle: {
        color: COLORS.sub,
        fontSize: moderateScale(15),
        marginTop: verticalScale(2),
        fontWeight: "500",

    },

    rightBlock: {
        alignItems: "flex-end",
        justifyContent: "center",
        minWidth: scale(90),
    },
    price: {
        color: COLORS.text,
        fontSize: moderateScale(16),
        fontWeight: "700",
    },
    changeRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: verticalScale(4),
    },
    changeDot: {
        width: scale(14),
        height: verticalScale(14),
        borderRadius: moderateScale(3),
        backgroundColor: "#E7F6EC",
        borderWidth: 1,
        borderColor: "#B6E3C5",
        marginRight: scale(6),
    },
    changeText: {
        color: COLORS.green,
        fontSize: moderateScale(12),
        fontWeight: "800",
    },
});
