import React from "react";
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    StatusBar,
} from "react-native";
import {
    scale,
    verticalScale,
    moderateScale,
} from "react-native-size-matters";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Feather";

import Header from "../../../../Constants/HeaderReusble";
import GradientWrapper from "../../../../Constants/GradientWrapper";
import Colors, { themeColor } from "../../../../Constants/ColorConstants";

const RefundPolicyScreen = () => {
    return (
        <GradientWrapper>
            <Header title="Refund Policy" />

            <SafeAreaView style={styles.safeArea}>
                <StatusBar barStyle="dark-content" />

                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <LinearGradient
                        colors={themeColor?.header?.bgGradient || Colors.gradientColors}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 3, y: 0 }}
                        style={styles.heroCard}
                    >
                        <View style={styles.heroIconWrap}>
                            <Icon name="refresh-cw" size={moderateScale(22)} color="#fff" />
                        </View>

                        <View style={{ flex: 1 }}>
                            <Text style={styles.heroTitle}>Refund & Cancellation Policy</Text>
                            <Text style={styles.heroSubtitle}>
                                Please read this policy carefully before making any payment.
                            </Text>
                            <Text style={styles.heroMeta}>Last updated: 01 December 2025</Text>
                        </View>
                    </LinearGradient>

                    <View style={styles.infoStrip}>
                        <Icon
                            name="info"
                            size={moderateScale(14)}
                            color={Colors.primary}
                            style={{ marginRight: scale(6) }}
                        />
                        <Text style={styles.infoStripText}>
                            Applicable to all research services provided by the Research
                            Analyst (RA).
                        </Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>Summary at a Glance</Text>
                        <Text style={styles.sectionSubtitle}>
                            Quick overview of key refund & termination terms.
                        </Text>

                        <View style={styles.table}>
                            {/* Header row */}
                            <View style={[styles.tableRow, styles.tableHeaderRow]}>
                                <Text style={[styles.tableHeaderText, { flex: 1.1 }]}>
                                    Clause
                                </Text>
                                <Text style={[styles.tableHeaderText, { flex: 1.9 }]}>
                                    Description
                                </Text>
                            </View>

                            {/* Row 1 */}
                            <View style={styles.tableRow}>
                                <Text style={[styles.tableCellTitle, { flex: 1.1 }]}>
                                    Termination by SEBI
                                </Text>
                                <Text style={[styles.tableCellText, { flex: 1.9 }]}>
                                    If RA registration is suspended or cancelled by SEBI, services
                                    may be stopped.
                                </Text>
                            </View>

                            {/* Row 2 */}
                            <View style={styles.tableRow}>
                                <Text style={[styles.tableCellTitle, { flex: 1.1 }]}>
                                    Pro-rata Refund
                                </Text>
                                <Text style={[styles.tableCellText, { flex: 1.9 }]}>
                                    In case of suspension &gt; 60 days or cancellation, fees will
                                    be refunded on a pro-rata basis for the remaining subscription
                                    period.
                                </Text>
                            </View>

                            {/* Row 3 */}
                            <View style={styles.tableRow}>
                                <Text style={[styles.tableCellTitle, { flex: 1.1 }]}>
                                    Before Payment
                                </Text>
                                <Text style={[styles.tableCellText, { flex: 1.9 }]}>
                                    Clients must read all service details, Terms & Conditions,
                                    Privacy Policy and Refund Policy.
                                </Text>
                            </View>

                            {/* Row 4 */}
                            <View style={styles.tableRowLast}>
                                <Text style={[styles.tableCellTitle, { flex: 1.1 }]}>
                                    No Refund
                                </Text>
                                <Text style={[styles.tableCellTextStrong, { flex: 1.9 }]}>
                                    Apart from cases of SEBI suspension/cancellation as described,
                                    there is no refund possible in any case whatsoever.
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.card}>
                        <View style={styles.sectionHeaderRow}>
                            <Text style={styles.sectionTitle}>Detailed Policy</Text>
                            <View style={styles.chip}>
                                <Icon
                                    name="shield"
                                    size={moderateScale(12)}
                                    color={Colors.primary}
                                />
                                <Text style={styles.chipText}>Regulatory aligned</Text>
                            </View>
                        </View>

                        <View style={styles.block}>
                            <View style={styles.blockTitleRow}>
                                <View style={styles.bulletIcon}>
                                    <Icon
                                        name="slash"
                                        size={moderateScale(11)}
                                        color={Colors.primary}
                                    />
                                </View>
                                <Text style={styles.blockTitle}>
                                    Termination of Service & Refund of Fees
                                </Text>
                            </View>

                            <Text style={styles.blockText}>
                                Termination of service and refund of fees: Disclosure that the
                                RA may suspend or terminate rendering of research services to
                                client on account of suspension/ cancellation of registration of
                                RA by SEBI and shall refund the residual amount to the client.
                            </Text>

                            <Text style={styles.blockText}>
                                In case of suspension of certificate of registration of the RA
                                for more than 60 (sixty) days or cancellation of the RA
                                registration, RA shall refund the fees, on a pro rata basis for
                                the period from the effective date of cancellation/ suspension
                                to end of the subscription period.
                            </Text>
                        </View>

                        {/* 2. Before Payment */}
                        <View style={styles.block}>
                            <View style={styles.blockTitleRow}>
                                <View style={styles.bulletIcon}>
                                    <Icon
                                        name="file-text"
                                        size={moderateScale(11)}
                                        color={Colors.primary}
                                    />
                                </View>
                                <Text style={styles.blockTitle}>Before Making Any Payment</Text>
                            </View>

                            <Text style={styles.blockText}>
                                We strongly recommend that before making a payment, our visitors
                                and potential clients, please:
                            </Text>

                            <View style={styles.bulletRow}>
                                <View style={styles.dot} />
                                <Text style={styles.bulletText}>
                                    Read all information about our services and support given to
                                    our clients.
                                </Text>
                            </View>

                            <View style={styles.bulletRow}>
                                <View style={styles.dot} />
                                <Text style={styles.bulletText}>Read our Terms and Conditions.</Text>
                            </View>

                            <View style={styles.bulletRow}>
                                <View style={styles.dot} />
                                <Text style={styles.bulletText}>
                                    Read our Privacy Policy and Refund Policy.
                                </Text>
                            </View>
                        </View>

                        {/* 3. No Refund Clause */}
                        <View style={styles.block}>
                            <View style={styles.blockTitleRow}>
                                <View style={styles.bulletIcon}>
                                    <Icon
                                        name="x-circle"
                                        size={moderateScale(11)}
                                        color={Colors.primary}
                                    />
                                </View>
                                <Text style={styles.blockTitle}>No-Refund Clause</Text>
                            </View>

                            <View style={styles.highlightNote}>
                                <Icon
                                    name="alert-triangle"
                                    size={moderateScale(14)}
                                    color={Colors.secondary}
                                    style={{ marginRight: scale(8) }}
                                />
                                <Text style={styles.highlightNoteText}>
                                    There is no refund possible in any case whatsoever. Kindly
                                    make the payment only after reading all terms and conditions,
                                    disclaimers and refund policy in detail.
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* Bottom spacing */}
                    <View style={{ height: verticalScale(20) }} />
                </ScrollView>
            </SafeAreaView>
        </GradientWrapper>
    );
};

export default RefundPolicyScreen;

/* ----------------------------- STYLES ----------------------------- */

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: scale(16),
        paddingTop: verticalScale(12),
        paddingBottom: verticalScale(20),
    },

    /* HERO */
    heroCard: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: scale(16),
        paddingVertical: verticalScale(16),
        borderRadius: moderateScale(20),
        marginBottom: verticalScale(14),
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,
        borderWidth: 1,
        borderColor: Colors.borderColor,
        backgroundColor: Colors.backgroundcolor,
    },
    heroIconWrap: {
        width: scale(40),
        height: scale(40),
        borderRadius: moderateScale(20),
        backgroundColor: "rgba(0,0,0,0.12)",
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(12),
    },
    heroTitle: {
        fontSize: moderateScale(18),
        fontWeight: "800",
        color: Colors.textDark,
        marginBottom: verticalScale(4),
    },
    heroSubtitle: {
        fontSize: moderateScale(11),
        color: Colors.textLight,
    },
    heroMeta: {
        marginTop: verticalScale(6),
        fontSize: moderateScale(10),
        color: Colors.textLight,
    },

    /* INFO STRIP */
    infoStrip: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFF7ED",
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(6),
        borderRadius: moderateScale(12),
        borderWidth: 1,
        borderColor: "#FED7AA",
        marginBottom: verticalScale(14),
    },
    infoStripText: {
        flex: 1,
        fontSize: moderateScale(11),
        color: Colors.textDark,
    },

    /* CARD */
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: moderateScale(18),
        paddingHorizontal: scale(14),
        paddingVertical: verticalScale(14),
        marginBottom: verticalScale(14),
        borderWidth: 1,
        borderColor: Colors.borderColor,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
        elevation: 2,
    },

    sectionHeaderRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: verticalScale(10),
    },

    sectionTitle: {
        fontSize: moderateScale(16),
        fontWeight: "700",
        color: Colors.textDark,
        marginBottom: verticalScale(4),
    },
    sectionSubtitle: {
        fontSize: moderateScale(11),
        color: Colors.textLight,
        marginBottom: verticalScale(12),
    },

    chip: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FEF3C7",
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(4),
        borderRadius: moderateScale(16),
    },
    chipText: {
        fontSize: moderateScale(10),
        color: Colors.primary,
        fontWeight: "600",
        marginLeft: scale(6),
    },

    /* TABLE */
    table: {
        borderWidth: 1,
        borderColor: Colors.borderColor,
        borderRadius: moderateScale(12),
        overflow: "hidden",
    },
    tableRow: {
        flexDirection: "row",
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(10),
        borderBottomWidth: 1,
        borderBottomColor: Colors.borderColor,
        backgroundColor: "#FFFFFF",
    },
    tableRowLast: {
        flexDirection: "row",
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(10),
        backgroundColor: "#FFF7ED",
    },
    tableHeaderRow: {
        backgroundColor: "#F3F4F6",
    },
    tableHeaderText: {
        fontSize: moderateScale(11),
        fontWeight: "700",
        color: Colors.textDark,
        textTransform: "uppercase",
        letterSpacing: 0.6,
    },
    tableCellTitle: {
        fontSize: moderateScale(11),
        fontWeight: "700",
        color: Colors.textDark,
        paddingRight: scale(8),
    },
    tableCellText: {
        fontSize: moderateScale(11),
        color: Colors.textLight,
        lineHeight: moderateScale(15),
    },
    tableCellTextStrong: {
        fontSize: moderateScale(11),
        color: Colors.textDark,
        fontWeight: "700",
        lineHeight: moderateScale(15),
    },

    /* BLOCKS */
    block: {
        marginTop: verticalScale(10),
    },
    blockTitleRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: verticalScale(6),
    },
    bulletIcon: {
        width: scale(20),
        height: scale(20),
        borderRadius: moderateScale(10),
        backgroundColor: "#FEF3C7",
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(8),
    },
    blockTitle: {
        fontSize: moderateScale(13),
        fontWeight: "700",
        color: Colors.textDark,
    },
    blockText: {
        fontSize: moderateScale(11),
        color: Colors.textLight,
        lineHeight: moderateScale(16),
        marginTop: verticalScale(4),
    },

    /* BULLETS */
    bulletRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginTop: verticalScale(6),
    },
    dot: {
        width: scale(5),
        height: scale(5),
        borderRadius: scale(2.5),
        backgroundColor: Colors.primary,
        marginTop: verticalScale(5),
        marginRight: scale(8),
    },
    bulletText: {
        flex: 1,
        fontSize: moderateScale(11),
        color: Colors.textDark,
        lineHeight: moderateScale(15),
    },

    /* HIGHLIGHT NOTE */
    highlightNote: {
        flexDirection: "row",
        alignItems: "flex-start",
        backgroundColor: "#FEF2F2",
        borderRadius: moderateScale(14),
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(8),
        borderWidth: 1,
        borderColor: "#FECACA",
        marginTop: verticalScale(6),
    },
    highlightNoteText: {
        flex: 1,
        fontSize: moderateScale(11),
        color: "#991B1B",
        lineHeight: moderateScale(15),
    },
});
