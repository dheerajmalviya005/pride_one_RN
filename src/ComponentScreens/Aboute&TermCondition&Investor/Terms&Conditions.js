import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Icon from "react-native-vector-icons/MaterialIcons";
import Header from '../../Constants/HeaderReusble'

const termsData = [
    {
        id: 1,
        title: "General Information",
        content:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    },
    {
        id: 2,
        title: "General Information",
        content:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    },
    {
        id: 3,
        title: "Liability Disclaimer",
        content:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
        id: 4,
        title: "General Information",
        content:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    },
];
const refundData = [
    {
        id: 1,
        title: "IMPORTANT NOTICE",
        content:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt",
        isImportant: true,
    },
    {
        id: 2,
        title: "No Cancellation",
        content:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt",
        isImportant: false,
    },
];
const TermsConditions = () => {
    const [expandedId, setExpandedId] = useState(null);

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <>

            <ScrollView
                style={styles.root}
                contentContainerStyle={styles.container}
            >
                <Header title="Terms & Conditions" />
                <View >
                    <View style={styles.topHeader}>
                        <Text style={styles.heading}>Terms & Conditions</Text>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{termsData.length}</Text>
                        </View>
                    </View>

                    {termsData.map((item) => {
                        const isExpanded = expandedId === item.id;
                        return (
                            <TouchableOpacity
                                key={item.id}
                                activeOpacity={0.8}
                                onPress={() => toggleExpand(item.id)}
                                style={[styles.card, isExpanded && styles.activeCard]}
                            >
                                <View style={styles.headerRow}>
                                    <View style={styles.iconCircle}>
                                        <Icon name="gavel" size={54} color="#fff" />
                                    </View>
                                    <Text style={styles.cardTitle}>{item.title}</Text>

                                    <Icon
                                        name={isExpanded ? "keyboard-arrow-up" : "keyboard-arrow-down"}
                                        size={40}
                                        color="#333"
                                        style={styles.chevron}
                                    />
                                </View>

                                {isExpanded && (
                                    <Text style={styles.cardContent}>{item.content}</Text>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>
                <Text style={styles.refundHeading}>Refund Policy</Text>

                {refundData.map((item) => (
                    <View
                        key={item.id}
                        style={[styles.refundCard, item.isImportant && styles.refundImportantCard]}
                    >
                        <View style={styles.refundHeaderRow}>
                            <View
                                style={[
                                    styles.refundIconCircle,
                                    item.isImportant && styles.refundImportantIconCircle,
                                ]}
                            >
                                <Icon name="gavel" size={24} color="#fff" />
                            </View>
                            <Text
                                style={[
                                    styles.refundCardTitle,
                                    item.isImportant && styles.refundImportantTitle,
                                ]}
                            >
                                {item.title}
                            </Text>
                        </View>

                        <Text
                            style={[
                                styles.refundCardContent,
                                item.isImportant && styles.refundImportantContent,
                            ]}
                        >
                            {item.content}
                        </Text>
                    </View>
                ))}
                <Text style={styles.titleText}>Before Making Payment</Text>

                <View style={styles.outerCard}>
                    <View style={styles.topRowBox}>
                        <View style={styles.leftSquareIcon}>
                            <Icon name="payments" size={scale(28)} color="#fff" />
                        </View>

                        <View style={styles.rightAlertBox}>
                            <Icon name="error-outline" size={scale(20)} color="red" />
                            <Text style={styles.rightAlertText}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.bodyDescription}>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                        eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor
                        sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                        incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt
                    </Text>

                    <Text style={styles.bodyDescription}>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                        eiusmod tempor incididunt Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit, sed do eiusmod tempor incididunt Lorem ipsum dolor
                        sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                        incididunt Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt
                    </Text>
                </View>
            </ScrollView>
        </>
    );
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: "#fff"
    },
    container: {
        padding: scale(15),
        paddingBottom: verticalScale(70),
        marginTop: -20
    },
    topHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: verticalScale(12),
        marginTop: 20
    },
    heading: {
        fontSize: moderateScale(18),
        fontWeight: "700",
        color: "#000",
        flex: 1,
    },
    badge: {
        backgroundColor: "#F7A600",
        borderRadius: scale(20),
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(2),
        fontSize: moderateScale(18),
        fontWeight: "700",
    },
    badgeText: {
        color: "#fff",
        fontWeight: "600",
        fontSize: moderateScale(16),
    },
    card: {
        borderWidth: 1,
        borderColor: "#eee",
        borderRadius: scale(12),
        backgroundColor: "#fff",
        padding: scale(12),
        marginBottom: verticalScale(12),
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    activeCard: {
        borderColor: "#F7A600",
        backgroundColor: "#fff",
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    iconCircle: {
        width: scale(50),
        height: scale(50),
        borderRadius: scale(38),
        backgroundColor: "#F7A600",
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(10),
    },
    cardTitle: {
        flex: 1,
        fontSize: moderateScale(16),
        fontWeight: "600",
        color: "#000",
    },
    chevron: {
        marginLeft: scale(8),
    },
    cardContent: {
        marginTop: verticalScale(8),
        fontSize: moderateScale(12),
        color: "#444",
        lineHeight: 18,
    },
    refundHeading: {
        fontSize: moderateScale(18),
        fontWeight: "700",
        color: "#000",
        marginBottom: verticalScale(12),
    },

    refundCard: {
        borderWidth: 1,
        borderColor: "#FDAF17",
        borderRadius: scale(12),
        backgroundColor: "#FFF",
        padding: scale(14),
        marginBottom: verticalScale(15),
    },
    refundImportantCard: {
        borderColor: "#FF0008",
        backgroundColor: "#FFF1F1",
    },

    refundHeaderRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: verticalScale(8),
    },
    refundIconCircle: {
        width: scale(36),
        height: scale(36),
        borderRadius: scale(18),
        backgroundColor: "#F7A600",
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(10),
    },
    refundImportantIconCircle: {
        backgroundColor: "#FF0008",
    },

    refundCardTitle: {
        fontSize: moderateScale(16),
        fontWeight: "700",
        color: "#000",
    },
    refundImportantTitle: {
        color: "#FF0008",
    },

    refundCardContent: {
        fontSize: moderateScale(14),
        color: "#444",
        lineHeight: 18,
        fontWeight: "400",

    },
    refundImportantContent: {
        color: "#FF0008",
    },
    titleText: {
        fontSize: moderateScale(18),
        fontWeight: "700",
        color: "#000",
        marginBottom: verticalScale(10),
    },

    outerCard: {
        borderWidth: 1,
        borderColor: "#F7A600",
        borderRadius: scale(12),
        padding: scale(12),
        backgroundColor: "#fff",
    },

    topRowBox: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: verticalScale(10),
    },

    leftSquareIcon: {
        width: scale(45),
        height: scale(45),
        borderRadius: scale(8),
        backgroundColor: "#F7A600",
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(10),
    },

    rightAlertBox: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "red",
        borderRadius: scale(8),
        padding: scale(6),
        backgroundColor: "#fff",
    },

    rightAlertText: {
        flex: 1,
        marginLeft: scale(6),
        color: "#FF0008",
        fontSize: moderateScale(13.03),
        fontWeight: "700",
    },

    bodyDescription: {
        fontSize: moderateScale(14),
        color: "#444",
        lineHeight: 18,
        marginBottom: verticalScale(8),
        fontWeight: "400",

    },
});

export default TermsConditions;
