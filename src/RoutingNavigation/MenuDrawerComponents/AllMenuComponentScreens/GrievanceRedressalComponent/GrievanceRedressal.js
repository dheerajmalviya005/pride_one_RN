import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Linking,
} from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import illustra from '../../../../AssetsComponent/Frame (3).png'
import GradientWrapper from "../../../../Constants/GradientWrapper";
import Header from '../../../../Constants/HeaderReusble'

const COLORS = {
    bg: "#FFFFFF",
    text: "#0F172A",
    sub: "#6B7280",
    accent: "#FDAF17",
    border: "#E6B24C",
    chipBg: "#FFF3D9",
    link: "#F59E0B",
    cardText: "#1E2329",
};

const CONTACTS = [
    {
        id: "1",
        designation: "Customer Care",
        person: "Ms. ANJALI",
        phone: "+91 9999999999",
    },
    {
        id: "2",
        designation: "Compliance Officer",
        person: "Mr. AJAY KUMAR",
        phone: "+91 9999999999",
    },
    {
        id: "3",
        designation: "Compliance Officer",
        person: "Mr. AJAY KUMAR",
        phone: "+91 9999999999",
        details: {
            address: "VADODARA GUJARAT",
            email: "compliance@pridecons.com",
            hours: "Mon–Fri 10AM – 05PM",
            site: "https://www.Lorem ipsum.com",
        },
    },
];

export default function GrievanceRedressal() {
    const [openId, setOpenId] = useState("3");

    const toggle = (id) => {
        setOpenId((prev) => (prev === id ? "" : id));
    };

    return (
        <GradientWrapper>
            <Header title="Grievance Redressal"/>
            <View style={styles.container}>
                <Text style={styles.hero}>
                    We aim to resolve all grievances within 21 working days from date of receipt
                </Text>


                <Image
                    source={illustra}
                    style={styles.illustration}
                    resizeMode="contain"
                />

                <Text style={styles.sectionTitle}>Contact Information</Text>

                <View style={styles.headerRow}>
                    <Text style={[styles.headCell, { flex: 1.2 }]}>Designation</Text>
                    <Text style={[styles.headCell, { flex: 1 }]}>Contact Person</Text>
                    <Text style={[styles.headCell, { flex: 1 }]}>Contact Number</Text>
                </View>

                {CONTACTS.map((c) => {
                    const isOpen = openId === c.id;
                    return (
                        <View key={c.id} style={styles.card}>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                style={styles.cardMainRow}
                                onPress={() => toggle(c.id)}
                            >
                                <MaterialCommunityIcons
                                    name="chevron-right"
                                    size={moderateScale(30)}
                                    color={COLORS.accent}
                                    style={{ transform: [{ rotate: isOpen ? "90deg" : "0deg" }] }}
                                />
                                <View style={[styles.cardCols, { flex: 1.2 }]}>
                                    <Text style={styles.cardTitle}>{c.designation}</Text>
                                </View>
                                <View style={[styles.cardCols, { flex: 1 }]}>
                                    <Text style={styles.cardText}>{c.person}</Text>
                                </View>
                                <View style={[styles.cardCols, { flex: 1, alignItems: "flex-end" }]}>
                                    <Text style={styles.cardPhone}>{c.phone}</Text>
                                </View>
                            </TouchableOpacity>

                            {isOpen && c.details && (
                                <View style={styles.detailsWrap}>
                                    <RowLabel label="Address" value={c.details.address} />
                                    <RowLabel
                                        label="Email ID"
                                        value={c.details.email}
                                        onPress={() => Linking.openURL(`mailto:${c.details.email}`)}
                                        isLink
                                    />
                                    <RowLabel label="Working Hours" value={c.details.hours} />
                                </View>
                            )}
                        </View>
                    );
                })}

                <Text style={styles.note} numberOfLines={3}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do Lorem ipsum
                    dolor sit amet, consectetur adipiscing elit, sed do
                </Text>
                <TouchableOpacity onPress={() => Linking.openURL("https://www.loremipsum.com")}>
                    <Text style={styles.link}>www.Lorem ipsum.com</Text>
                </TouchableOpacity>
            </View>
        </GradientWrapper>
    );
}

function RowLabel({ label, value, icon, onPress, isLink }) {
    return (
        <TouchableOpacity
            activeOpacity={onPress ? 0.8 : 1}
            onPress={onPress}
            style={styles.detailRow}
        >
            <Text style={styles.detailKey}>{label} :</Text>
            {icon ? (
                <MaterialCommunityIcons
                    name={icon}
                    size={moderateScale(14)}
                    color={COLORS.sub}
                    style={{ marginRight: scale(4) }}
                />
            ) : null}
            <Text style={[styles.detailVal, isLink && { color: COLORS.link }]}>
                {value}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: scale(10),
        paddingBottom: verticalScale(20),
    },

    hero: {
        fontSize: moderateScale(20),
        fontWeight: "700",
        marginBottom: verticalScale(10),
    },
    heroBold: {
        fontSize: moderateScale(20),
        fontWeight: "700",
    },

    illustration: {
        width: "100%",
        height: verticalScale(140),
        marginBottom: verticalScale(12),
    },

    sectionTitle: {
        fontSize: moderateScale(16),
        color: COLORS.text,
        fontWeight: "700",
        marginTop: verticalScale(4),
        marginBottom: verticalScale(8),
    },

    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(8),
        paddingHorizontal: scale(10),
        marginBottom: verticalScale(8),
    },
    headCell: {
        fontSize: moderateScale(12.88),
        color: COLORS.accent,
        fontWeight: "700",
    },

    card: {
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: moderateScale(10),
        backgroundColor: COLORS.bg,
        marginBottom: verticalScale(10),
        overflow: "hidden",
    },
    cardMainRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(10),
        gap: scale(8),
    },
    cardCols: {
        justifyContent: "center",
    },
    cardTitle: {
        fontSize: moderateScale(10),
        color: COLORS.cardText,
        fontWeight: "700",
    },
    cardText: {
        fontSize: moderateScale(10),
        color: COLORS.cardText,
        fontWeight: "700",
    },
    cardPhone: {
        fontSize: moderateScale(10),
        color: COLORS.cardText,
        fontWeight: "700",
    },

    detailsWrap: {

        paddingHorizontal: scale(12),
        paddingVertical: verticalScale(8),
    },
    detailRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(4),
    },
    detailKey: {
        fontSize: moderateScale(12),
        color: COLORS.accent,
        fontWeight: "700",
        width: scale(92),
    },
    detailVal: {
        fontSize: moderateScale(12),
        color: COLORS.cardText,
        flexShrink: 1,
    },

    note: {
        textAlign: "center",
        color: COLORS.sub,
        fontSize: moderateScale(12),
        lineHeight: moderateScale(18),
        marginTop: verticalScale(8),
        paddingHorizontal: scale(8),
    },
    link: {
        textAlign: "center",
        color: COLORS.link,
        fontSize: moderateScale(13),
        fontWeight: "700",
        marginTop: verticalScale(6),
    },
});
