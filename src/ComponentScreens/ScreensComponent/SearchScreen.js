import React, { useMemo, useState } from "react";
import {
    SafeAreaView,
    View,
    Text,
    TextInput,
    StyleSheet,
    Image,
    Pressable,
    ScrollView,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Ionicons from "react-native-vector-icons/Ionicons";
import Illustration from "../../AssetsComponent/Frame (2).png";
import Tesla from '../../AssetsComponent/81786d71a00a49ee1532a32bf40c630c29505048.png'
import GradientWrapper from "../../Constants/GradientWrapper";
import { useNavigation } from "@react-navigation/native";

const COLORS = {
    brand: "#FDAF17",
    text: "#0F1115",
    sub: "#69707A",
    white: "#FFFFFF",
    chipBg: "#FFEFC7",
    chipText: "#925D00",
    line: "#E9EDF2",
    green: "#22C55E",
};


const TAGS = Array.from({ length: 12 }).map((_, i) => `STOCKNAME`);

export default function SearchStocksScreen() {
    const [query, setQuery] = useState("");
    const navigation = useNavigation();

    const goToSearchScreen = () => {
        navigation.navigate("SearcScreen2", { prefill: query });
    };


    return (
        <GradientWrapper>
            <SafeAreaView style={{ flex: 1, }}>
                <ScrollView contentContainerStyle={styles.container}>
                    <View style={styles.searchRow}>
                        <Pressable
                            style={styles.backBtn}
                            onPress={() => navigation.goBack()}
                        >
                            <Ionicons name="close" size={moderateScale(25)} color="#000" />
                        </Pressable>

                        <Pressable
                            style={styles.searchInputWrap}
                            onPress={goToSearchScreen}
                            android_ripple={{ color: "#f2f2f2" }}
                            accessibilityRole="button"
                            accessibilityLabel="Search stocks"
                        >
                            <View style={styles.searchIconWrap}>
                                <Ionicons
                                    name="search"
                                    size={moderateScale(25)}
                                    color="#fff"
                                />
                            </View>
                            <TextInput
                                value={query}
                                onChangeText={setQuery}
                                placeholder="Search stocks"
                                placeholderTextColor="#999"
                                style={styles.searchInput}
                                editable={false}           
                                pointerEvents="none"       
                            />
                        </Pressable>
                    </View>

                    <Text style={styles.h2}>Recently Searched</Text>

                    <View style={styles.card}>
                        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
                            <View style={styles.logoWrap}>
                                <Image
                                    source={Tesla}
                                    style={styles.logo}
                                />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.ticker}>TSLA</Text>
                                <Text style={styles.sub}>Tesla Motors</Text>
                            </View>
                        </View>


                        <View style={{ alignItems: "flex-end" }}>
                            <Text style={styles.price}>$910.89</Text>
                            <View style={styles.gainRow}>
                                <Ionicons name="trending-up" size={moderateScale(12)} color={COLORS.green} />
                                <Text style={styles.gainTxt}>+17.8</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.sep} />

                    <Text style={styles.h2}>Recommendations</Text>
                    <View style={styles.tagsWrap}>
                        {TAGS.slice(0, 8).map((t, i) => (
                            <View key={`rec-${i}`} style={styles.tag}>
                                <Text style={styles.tagTxt}>{t}</Text>
                            </View>
                        ))}
                    </View>

                    <Text style={[styles.h2, { marginTop: verticalScale(14) }]}>TRENDING</Text>
                    <View style={styles.tagsWrap}>
                        {TAGS.slice(8).map((t, i) => (
                            <View key={`tr-${i}`} style={styles.tag}>
                                <Text style={styles.tagTxt}>{t}</Text>
                            </View>
                        ))}
                    </View>

                    <View style={styles.illuBox}>
                        <Image source={Illustration} style={styles.illuImg} resizeMode="cover" />
                    </View>
                </ScrollView>
            </SafeAreaView>
        </GradientWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: scale(14),
        paddingTop: verticalScale(40),
        paddingBottom: verticalScale(28),
    },

    // search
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
        paddingHorizontal: scale(5),
        height: scale(49),
    },
    searchIconWrap: {
        width: scale(40),
        height: scale(40),
        borderRadius: 25.5,
        backgroundColor: "#FDAF17",
        alignItems: "center",
        justifyContent: "center",
    },
    searchInput: {
        flex: 1,
        fontSize: moderateScale(13),
        color: COLORS.text,
        paddingVertical: 0,
    },

    h2: {
        fontSize: moderateScale(18),
        color: COLORS.text,
        fontWeight: "700",
        marginBottom: verticalScale(8),
    },

    card: {
        flexDirection: "row",
        alignItems: "center",
        gap: scale(12),
        backgroundColor: COLORS.white,
        paddingHorizontal: scale(12),
        paddingVertical: verticalScale(10),
    },
    logoWrap: {
        width: scale(53),
        height: scale(49),
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(8),
    },
    logo: { width: "100%", height: "100%", resizeMode: "contain", borderRadius: scale(10), },
    ticker: { fontSize: moderateScale(15), fontWeight: "800", color: COLORS.text },
    sub: { fontSize: moderateScale(15), color: "#AAAAAA", marginTop: verticalScale(2), fontWeight: "500", },
    price: { fontSize: moderateScale(16.7), fontWeight: "800", color: "COLORS.text" },
    gainRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: scale(4),
        marginTop: verticalScale(3),
    },
    gainTxt: { fontSize: moderateScale(12), color: "#5EAE8A", fontWeight: "800" },

    sep: {
        height: 1,
        backgroundColor: COLORS.line,
        marginVertical: verticalScale(14),
    },

    // tags
    tagsWrap: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        rowGap: scale(4),
    },
    tag: {
        width: "22%",
        paddingHorizontal: scale(5),
        paddingVertical: verticalScale(6),
        backgroundColor: "#FFE9BF",
        borderRadius: moderateScale(6),
        alignItems: "center",
        marginBottom: scale(8),
    },
    tagTxt: {
        fontSize: moderateScale(9),
        color: '#0000',
        fontWeight: "700",
        letterSpacing: 0.4,
    },

    illuBox: {
        height: verticalScale(160),
        marginTop: verticalScale(18),
        borderRadius: moderateScale(16),
        overflow: "hidden",
        backgroundColor: "#F8FAFD",
    },
    illuImg: {
        width: "100%",
        height: "100%",
        borderRadius: moderateScale(16),
    },

});
