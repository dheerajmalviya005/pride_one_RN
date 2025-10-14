import React, { useRef, useState, useEffect } from "react";
import {
    View, Text, StyleSheet, TouchableOpacity, Image, SafeAreaView,
    Pressable, TextInput
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Feather from "react-native-vector-icons/Feather";
import Ionicons from "react-native-vector-icons/Ionicons";
import Sequer from "../../AssetsComponent/Group.png";
import GradientWrapper from "../../Constants/GradientWrapper";
import Header from "../../Constants/HeaderReusble";
import Tesla from "../../AssetsComponent/81786d71a00a49ee1532a32bf40c630c29505048.png";

const COLORS = {
    bg: "#FFFFFF",
    text: "#0F172A",
    brand: "#FDAF17",
    sub: "#6B7280",
    green: "#4BA338",
    border: "#E5E7EB",
    logoRed: "#E11D48",
    white: "#FFFFFF",
};

export default function WatchlistScreen({
    title = "WIPRO",
    price = 910.89,
    change = 17.8,
    logoSource,
}) {
    const isUp = change >= 0;

    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [hasResult, setHasResult] = useState(false);
    const [isAdded, setIsAdded] = useState(false);

    const inputRef = useRef(null);

    useEffect(() => {
        if (isSearchOpen) setTimeout(() => inputRef.current?.focus(), 50);
    }, [isSearchOpen]);

    const onChangeQuery = (t) => {
        setQuery(t);
        setHasResult(t.trim().length > 0);
    };

    const onAdd = () => {
        setIsAdded(true);
    };

    const showEmpty = !isAdded && !hasResult;

    return (
        <GradientWrapper>
            <Header title="Watchlist" />
            <SafeAreaView style={styles.safe}>
                <View style={styles.container}>
                    {isSearchOpen ? (
                        <View style={styles.searchRow}>
                            <Pressable style={styles.backBtn} onPress={() => { setIsSearchOpen(false); setHasResult(false); setQuery(""); }}>
                                <Ionicons name="close" size={moderateScale(35)} color="#000" />
                            </Pressable>

                            <View style={styles.searchInputWrap}>
                                <View style={styles.searchIconWrap}>
                                    <Ionicons name="search" size={moderateScale(18)} color="#fff" />
                                </View>
                                <TextInput
                                    ref={inputRef}
                                    value={query}
                                    onChangeText={onChangeQuery}
                                    placeholder="Search stocks"
                                    placeholderTextColor="#999"
                                    style={styles.searchInput}
                                    returnKeyType="search"
                                />
                            </View>
                        </View>
                    ) : (
                        <View style={styles.headerRow}>
                            <Text style={styles.headerTitle}>Watchlist</Text>
                            <TouchableOpacity
                                onPress={() => setIsSearchOpen(true)}
                                activeOpacity={0.9}
                                style={styles.addBtn}
                            >
                                <Feather name="plus" size={moderateScale(25)} color="#fff" />
                            </TouchableOpacity>
                        </View>
                    )}

                    {hasResult && (
                        <>
                            <View style={styles.row}>
                                <View style={styles.logoWrap}>
                                    {logoSource ? (
                                        <Image source={Tesla} style={styles.logoImg} resizeMode="cover" />
                                    ) : (
                                        <View style={styles.logoFallback}>
                                            <Text style={styles.logoFallbackTxt}>T</Text>
                                        </View>
                                    )}
                                </View>

                                <View style={styles.centerCol}>
                                    <Text style={styles.title}>{title}</Text>
                                    <Text style={styles.price}>${price.toFixed(2)}</Text>
                                    <View style={styles.changeRow}>
                                        <View style={[styles.changeIconWrap, { backgroundColor: COLORS.green }]}>
                                            <Ionicons
                                                name={isUp ? "arrow-up" : "arrow-down"}
                                                size={moderateScale(12)}
                                                color={COLORS.white}
                                            />
                                        </View>
                                        <Text style={[styles.changeTxt, { color: COLORS.green }]}>
                                            {isUp ? "+" : "-"}
                                            {Math.abs(change).toFixed(1)}
                                        </Text>
                                    </View>
                                </View>

                                {!isAdded && (
                                    <TouchableOpacity onPress={onAdd} activeOpacity={0.9} style={styles.addBtn}>
                                        <Feather name="plus" size={moderateScale(25)} color="#fff" />
                                    </TouchableOpacity>
                                )}
                            </View>
                            <View style={styles.separator} />
                        </>
                    )}

                    {showEmpty && (
                        <View style={styles.centerWrap}>
                            <Image source={Sequer} style={styles.image} resizeMode="contain" />
                            <Text style={styles.message}>Please add stocks in your watchlist</Text>
                        </View>
                    )}
                </View>
            </SafeAreaView>
        </GradientWrapper>
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1 },
    container: {
        flex: 1,
        paddingHorizontal: scale(12),
        paddingTop: verticalScale(10),
    },

    headerRow: {
        flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    },
    headerTitle: {
        fontSize: moderateScale(18), color: COLORS.text, fontWeight: "700",
    },
    addBtn: {
        width: scale(34), height: scale(34), borderRadius: moderateScale(8),
        backgroundColor: COLORS.brand, alignItems: "center", justifyContent: "center",
        shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 3,
        shadowOffset: { width: 0, height: 2 }, elevation: 3,
    },

    /* search */
    searchRow: {
        flexDirection: "row", alignItems: "center", marginBottom: verticalScale(12),
    },
    backBtn: {
        width: scale(36), height: scale(36), borderRadius: scale(18),
        alignItems: "center", justifyContent: "center", marginRight: scale(8),
    },
    searchInputWrap: {
        flex: 1, flexDirection: "row", alignItems: "center", gap: scale(8),
        backgroundColor: COLORS.white, borderWidth: 2, borderColor: "#FFD78A",
        borderRadius: moderateScale(40), paddingHorizontal: scale(6),
        height: verticalScale(44),
    },
    searchIconWrap: {
        width: scale(34), height: scale(34), borderRadius: moderateScale(18),
        backgroundColor: COLORS.brand, alignItems: "center", justifyContent: "center",
    },
    searchInput: {
        flex: 1, fontSize: moderateScale(13), color: COLORS.text, paddingVertical: 0,
    },

    /* result row */
    row: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(10),
        backgroundColor: COLORS.white,
    },
    separator: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: COLORS.border,
    },
    logoWrap: { marginRight: scale(10) },
    logoImg: {
        width: scale(44),
        height: scale(44),
        borderRadius: moderateScale(10),
        backgroundColor: COLORS.logoRed,
    },
    logoFallback: {
        width: scale(54),
        height: scale(50),
        borderRadius: moderateScale(10),
        backgroundColor: COLORS.logoRed,
        alignItems: "center",
        justifyContent: "center",
    },
    logoFallbackTxt: {
        color: COLORS.white,
        fontSize: moderateScale(16),
        fontWeight: "800",
    },
    centerCol: { flex: 1 },
    title: {
        color: COLORS.text, fontSize: moderateScale(15), letterSpacing: 0.5, fontWeight: "800",
    },
    price: {
        color: COLORS.text, fontSize: moderateScale(16), fontWeight: "700",
    },
    changeRow: { flexDirection: "row", alignItems: "center" },
    changeIconWrap: {
        width: scale(12), height: scale(12), borderRadius: moderateScale(2),
        alignItems: "center", justifyContent: "center", marginRight: scale(6),
    },
    changeTxt: {
        fontSize: moderateScale(12), fontWeight: "800",
    },

    /* empty */
    centerWrap: {
        flex: 1, alignItems: "center", justifyContent: "center",
        paddingBottom: verticalScale(40),
    },
    image: {
        width: scale(200), height: verticalScale(200), marginBottom: verticalScale(16),
    },
    message: {
        marginTop: verticalScale(6), fontSize: moderateScale(20), color: COLORS.text,
        fontWeight: "700", textAlign: "center", paddingHorizontal: scale(10),
    },
});
