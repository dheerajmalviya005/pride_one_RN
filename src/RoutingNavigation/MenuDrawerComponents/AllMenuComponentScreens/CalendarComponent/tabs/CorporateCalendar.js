import React, { useState, useMemo } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Ionicons from "react-native-vector-icons/Ionicons";
import { COLORS } from "./ColorCalender";

function makeImageSource(input) {
    if (typeof input === "number") return input;
    if (typeof input === "string") {
        const s = input.trim();
        if (!s) return null;
        if (s.startsWith("data:image/")) return { uri: s };
        try {
            const u = new URL(s);
            if (u.protocol === "https:" || u.protocol === "http:") return { uri: s };
        } catch { }
    }
    return null;
}

function getInitials(name = "") {
    const parts = String(name).trim().split(/\s+/).slice(0, 2);
    return parts.map(p => (p[0] || "").toUpperCase()).join("") || "C";
}


export default function CorporateCalendarMain({ item = {}, index, isLast }) {
    const [logoError, setLogoError] = useState(false);        
    const src = makeImageSource(item?.logo);
    const showImage = !!src && !logoError;                    
    const initials = useMemo(() => getInitials(item?.company), [item?.company]);
    return (
        <View style={styles.timelineRow}>
            <View style={styles.timelineCol}>
                {index === 0 ? <View style={{ height: verticalScale(5) }} /> : <View style={styles.line} />}
                <View style={styles.dot} />
                {isLast ? <View style={{ height: verticalScale(16) }} /> : <View style={styles.line} />}
            </View>

            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <View style={styles.logoWrap}>
                        {showImage ? (
                            <Image
                                source={src}
                                resizeMode="contain"
                                onError={() => setLogoError(true)}        
                            />
                        ) : (
                            <View style={styles.fallbackAvatar}>         
                                <Text style={styles.fallbackText}>{initials}</Text>
                            </View>
                        )}
                    </View>

                    <View style={{ flex: 1 }}>
                        <Text style={styles.company}>{item.company}</Text>
                        <Text style={styles.eventType}>{item.type}</Text>
                    </View>

                    <View style={{ alignItems: "flex-end" }}>
                        <Text style={styles.price}>{item.price.toFixed(2)}</Text>
                        <View style={styles.gainWrap}>
                            <Ionicons name="trending-up" size={moderateScale(12)} color={COLORS.green} />
                            <Text style={styles.gainTxt}>
                                ${item.changeAbs.toFixed(1)} (+{item.changePct}%)
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={styles.row2}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.metaLabel}>Announced Date</Text>
                        <Text style={styles.metaValue}>{item.announced}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.metaLabel}>Ex - Date</Text>
                        <Text style={styles.metaValue}>{item.exDate}</Text>
                    </View>
                </View>

                <View style={styles.tagRow}>
                    <View style={styles.dotSmall} />
                    <Text style={styles.tagTxt}>{item.type}</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    timelineRow: { flexDirection: "row", alignItems: "flex-start" },
    timelineCol: { width: scale(15), alignItems: "center" },
    line: { width: scale(3), backgroundColor: COLORS.timeline, flexGrow: 1 },
    dot: {
        width: scale(15),
        height: scale(15),
        borderRadius: scale(30),
        backgroundColor: COLORS.timeline,
        borderWidth: 2,
        borderColor: COLORS.white,
    },
    card: {
        flex: 1,
        backgroundColor: COLORS.white,
        borderRadius: moderateScale(16),
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
        padding: scale(12),
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        marginBottom: verticalScale(10),
    },
    cardHeader: { flexDirection: "row", alignItems: "center" },
    logoWrap: {
        width: scale(50),
        height: scale(50),
        borderRadius: scale(50),
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(10),
        overflow: "hidden",
    },
    logo: { width: "70%", height: "70%", resizeMode: "contain" },
    company: { fontSize: moderateScale(16.7), fontWeight: "700", color: COLORS.text },
    eventType: { fontSize: moderateScale(14), color: COLORS.brand, fontWeight: "700", marginTop: verticalScale(2) },
    price: { fontSize: moderateScale(16.7), color: COLORS.text, fontWeight: "700" },
    gainWrap: {
        marginTop: verticalScale(4),
        borderRadius: moderateScale(10),
        paddingHorizontal: scale(6),
        paddingVertical: verticalScale(2),
        flexDirection: "row",
        alignItems: "center",
        gap: scale(4),
    },
    gainTxt: { fontSize: moderateScale(11.7), color: COLORS.green, fontWeight: "600" },
    row2: { marginTop: verticalScale(10), flexDirection: "row", gap: scale(12) },
    metaLabel: { fontSize: moderateScale(14), color: COLORS.subText, marginBottom: verticalScale(4), fontWeight: "300" },
    metaValue: { fontSize: moderateScale(14), color: COLORS.text, fontWeight: "700" },
    tagRow: { marginTop: verticalScale(12), flexDirection: "row", alignItems: "center" },
    dotSmall: { width: scale(12), height: scale(12), borderRadius: scale(50), backgroundColor: "#FFDA93", marginRight: scale(6) },
    tagTxt: { fontSize: moderateScale(14), color: COLORS.subText, fontWeight: "600" },
});
