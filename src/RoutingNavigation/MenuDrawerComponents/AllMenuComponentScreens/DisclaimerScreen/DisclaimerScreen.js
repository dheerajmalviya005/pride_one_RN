// src/screens/DisclaimerScreen.jsx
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

const DisclaimerScreen = () => {
    return (
        <GradientWrapper>
            <Header title="Disclaimer" />

            <SafeAreaView style={styles.safeArea}>
                <StatusBar barStyle="dark-content" />

                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* ----------------- HERO ----------------- */}
                    <LinearGradient
                        colors={
                            themeColor?.header?.bgGradient || Colors.gradientColors
                        }
                        start={{ x: 0, y: 0 }}
                        end={{ x: 3, y: 0 }}
                        style={styles.heroCard}
                    >
                        <View style={styles.heroIconWrap}>
                            <Icon name="alert-circle" size={moderateScale(22)} color="#fff" />
                        </View>

                        <View style={{ flex: 1 }}>
                            <Text style={styles.heroTitle}>Important Disclaimer</Text>
                            <Text style={styles.heroSubtitle}>
                                Please read this carefully before using{" "}
                                <Text style={styles.heroSubtitleHighlight}>
                                    www.pridecons.com
                                </Text>
                                {" "}or acting on our services.
                            </Text>
                        </View>
                    </LinearGradient>

                    {/* quick tags */}
                    <View style={styles.tagRow}>
                        <View style={[styles.tagChip, styles.tagChipActive]}>
                            <Text style={[styles.tagText, styles.tagTextActive]}>
                                Information Use
                            </Text>
                        </View>
                        <View style={styles.tagChip}>
                            <Text style={styles.tagText}>Risk</Text>
                        </View>
                        <View style={styles.tagChip}>
                            <Text style={styles.tagText}>No Advice</Text>
                        </View>
                        <View style={styles.tagChip}>
                            <Text style={styles.tagText}>Jurisdiction</Text>
                        </View>
                    </View>

                    {/* ----------------- INFO STRIP ----------------- */}
                    <View style={styles.infoStrip}>
                        <Icon
                            name="info"
                            size={moderateScale(14)}
                            color={Colors.primary}
                            style={{ marginRight: scale(6) }}
                        />
                        <Text style={styles.infoStripText}>
                            By accessing or using this website and its services, you agree to
                            be legally bound by the following disclaimer and user agreement.
                        </Text>
                    </View>

                    {/* ----------------- SUMMARY TABLE ----------------- */}
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>Summary at a Glance</Text>
                        <Text style={styles.sectionSubtitle}>
                            High-level view of the most important disclaimers.
                        </Text>

                        <View style={styles.table}>
                            <View style={[styles.tableRow, styles.tableHeaderRow]}>
                                <Text style={[styles.tableHeaderText, { flex: 1.1 }]}>
                                    Aspect
                                </Text>
                                <Text style={[styles.tableHeaderText, { flex: 1.9 }]}>
                                    Key Note
                                </Text>
                            </View>

                            <View style={styles.tableRow}>
                                <Text style={[styles.tableCellTitle, { flex: 1.1 }]}>
                                    Information
                                </Text>
                                <Text style={[styles.tableCellText, { flex: 1.9 }]}>
                                    Believed to be reliable, but no guarantee of accuracy or
                                    completeness. Use at your own risk.
                                </Text>
                            </View>

                            <View style={styles.tableRow}>
                                <Text style={[styles.tableCellTitle, { flex: 1.1 }]}>
                                    Market Risk
                                </Text>
                                <Text style={[styles.tableCellText, { flex: 1.9 }]}>
                                    Investments in equity & commodities are inherently risky.
                                    Loss of capital possible.
                                </Text>
                            </View>

                            <View style={styles.tableRow}>
                                <Text style={[styles.tableCellTitle, { flex: 1.1 }]}>
                                    No Advice
                                </Text>
                                <Text style={[styles.tableCellText, { flex: 1.9 }]}>
                                    Content is for educational & informational use only. Not a
                                    recommendation or investment advice.
                                </Text>
                            </View>

                            <View style={styles.tableRowLast}>
                                <Text style={[styles.tableCellTitle, { flex: 1.1 }]}>
                                    Jurisdiction
                                </Text>
                                <Text style={[styles.tableCellTextStrong, { flex: 1.9 }]}>
                                    Subject only to jurisdiction of courts at Indore, India.
                                    Intended specifically for users in India.
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* ----------------- USE OF INFORMATION ----------------- */}
                    <View style={styles.card}>
                        <View style={styles.sectionHeaderRow}>
                            <Text style={styles.sectionTitle}>Use of Information</Text>
                            <View style={styles.chip}>
                                <Icon
                                    name="file-text"
                                    size={moderateScale(12)}
                                    color={Colors.primary}
                                />
                                <Text style={styles.chipText}>Website & Reports</Text>
                            </View>
                        </View>

                        <Text style={styles.blockText}>
                            The information and views on{" "}
                            <Text style={styles.bold}>www.pridecons.com</Text> and in all
                            services / reports are believed to be reliable, but Pride Trading
                            Consultancy Pvt. Ltd. does not accept any responsibility or
                            liability for errors of fact or opinion.
                        </Text>

                        <Text style={styles.blockText}>
                            Users have the right and responsibility to choose products /
                            services that suit their own profile. Any loss or profit arising
                            out of acting on our information or recommendations is solely at
                            the user’s risk.
                        </Text>

                        <View style={styles.bulletRow}>
                            <View style={styles.dot} />
                            <Text style={styles.bulletText}>
                                Information is based on analysis and sources we consider
                                reliable, but we do not vouch for its completeness or accuracy.
                            </Text>
                        </View>

                        <View style={styles.bulletRow}>
                            <View style={styles.dot} />
                            <Text style={styles.bulletText}>
                                Material is for{" "}
                                <Text style={styles.bold}>
                                    personal, educational & informational use only
                                </Text>{" "}
                                and should not be used as sole basis for any trading / investing
                                decision.
                            </Text>
                        </View>
                    </View>

                    {/* ----------------- NO OFFER / CONFIDENTIALITY ----------------- */}
                    <View style={styles.card}>
                        <View style={styles.sectionHeaderRow}>
                            <Text style={styles.sectionTitle}>No Offer & Confidentiality</Text>
                            <View style={styles.chipSecondary}>
                                <Icon
                                    name="lock"
                                    size={moderateScale(12)}
                                    color={Colors.secondary || "#166534"}
                                />
                                <Text style={styles.chipTextSecondary}>Important</Text>
                            </View>
                        </View>

                        <Text style={styles.blockText}>
                            Pride Trading Consultancy Pvt. Ltd. does{" "}
                            <Text style={styles.bold}>not</Text> purport to be an invitation
                            or offer to buy or sell any financial instrument. Analysts or
                            related persons may hold positions in recommended securities.
                        </Text>

                        <View style={styles.bulletRow}>
                            <View style={styles.dot} />
                            <Text style={styles.bulletText}>
                                Clients, third parties or anyone else{" "}
                                <Text style={styles.bold}>
                                    cannot forward / share our calls, SMS, reports or information
                                </Text>{" "}
                                received directly or indirectly. Serious legal action may be
                                taken if found so.
                            </Text>
                        </View>
                    </View>

                    {/* ----------------- WEBSITE CONTENT & LINKS ----------------- */}
                    <View style={styles.card}>
                        <View style={styles.sectionHeaderRow}>
                            <Text style={styles.sectionTitle}>Website Content & Links</Text>
                            <View style={styles.chip}>
                                <Icon
                                    name="link-2"
                                    size={moderateScale(12)}
                                    color={Colors.primary}
                                />
                                <Text style={styles.chipText}>Third-party</Text>
                            </View>
                        </View>

                        <Text style={styles.blockText}>
                            <Text style={styles.bold}>www.pridecons.com</Text> has taken due
                            care and caution in compilation of data for its website. Views and
                            tips expressed by investment research are their own and not of the
                            website or management.
                        </Text>

                        {[
                            "We do not guarantee accuracy, adequacy or completeness of any information and are not responsible for errors, omissions or results obtained from using such information.",
                            "The site contains articles contributed by individuals; their views do not necessarily represent those of the website or its management.",
                            "The site may contain links to external websites. We do not control or endorse the content, products or services of linked sites.",
                            "Part of the website may contain advertising / material submitted by third parties. Advertisers are solely responsible for legality and correctness of their material.",
                            "We make no warranty that the site or its contents are free from viruses or other harmful properties.",
                        ].map((item, idx) => (
                            <View style={styles.bulletRow} key={`w-${idx}`}>
                                <View style={styles.dotSmall} />
                                <Text style={styles.bulletText}>{item}</Text>
                            </View>
                        ))}
                    </View>

                    {/* ----------------- TECH & SMS RISKS ----------------- */}
                    <View style={styles.card}>
                        <View style={styles.sectionHeaderRow}>
                            <Text style={styles.sectionTitle}>
                                Internet, SMS & Technical Risks
                            </Text>
                            <View style={styles.chip}>
                                <Icon
                                    name="wifi-off"
                                    size={moderateScale(12)}
                                    color={Colors.primary}
                                />
                                <Text style={styles.chipText}>Delivery</Text>
                            </View>
                        </View>

                        <Text style={styles.blockText}>
                            There are inherent risks associated with utilizing internet and
                            SMS-based information / research dissemination services.
                            Subscribers should understand that services may fail due to
                            hardware, software or network issues.
                        </Text>

                        <View style={styles.bulletRow}>
                            <View style={styles.dot} />
                            <Text style={styles.bulletText}>
                                Delivery of messages to the customer’s handset is the{" "}
                                <Text style={styles.bold}>responsibility of the mobile
                                    network</Text>. SMS may be delayed or not delivered due to
                                technical reasons.{" "}
                                <Text style={styles.bold}>www.pridecons.com</Text> cannot be
                                held responsible.
                            </Text>
                        </View>
                    </View>

                    {/* ----------------- JURISDICTION ----------------- */}
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>Jurisdiction & Territory</Text>

                        <Text style={styles.blockText}>
                            <Text style={styles.bold}>www.pridecons.com</Text> expressly
                            disclaims any implied warranties imputed by laws of any
                            jurisdiction. We consider ourselves and intend to be subject only
                            to the jurisdiction of the courts of{" "}
                            <Text style={styles.bold}>Indore, India</Text>.
                        </Text>

                        <View style={styles.bulletRow}>
                            <View style={styles.dotSmall} />
                            <Text style={styles.bulletText}>
                                This site is specifically for users in the territory of India.
                                Access by users outside India is not denied, but{" "}
                                <Text style={styles.bold}>www.pridecons.com</Text> shall have no
                                legal liabilities whatsoever under laws of any jurisdiction
                                other than India.
                            </Text>
                        </View>

                        <View style={styles.bulletRow}>
                            <View style={styles.dotSmall} />
                            <Text style={styles.bulletText}>
                                We reserve the right to change the site, disclaimers, terms and
                                conditions at any time.
                            </Text>
                        </View>
                    </View>

                    {/* ----------------- TRADING RISK & NO ADVICE ----------------- */}
                    <View style={styles.card}>
                        <View style={styles.sectionHeaderRow}>
                            <Text style={styles.sectionTitle}>Trading Risk & No Advice</Text>
                            <View style={styles.chipSecondary}>
                                <Icon
                                    name="trending-down"
                                    size={moderateScale(12)}
                                    color={Colors.secondary || "#166534"}
                                />
                                <Text style={styles.chipTextSecondary}>High Risk</Text>
                            </View>
                        </View>

                        <Text style={styles.blockText}>
                            Stock / commodity trading is inherently risky. You agree to assume
                            complete and full responsibility for the outcome of all trading
                            decisions, including loss of capital.
                        </Text>

                        <Text style={styles.blockText}>
                            None of the calls, posts, comments or content on{" "}
                            <Text style={styles.bold}>www.pridecons.com</Text> should be
                            construed as an offer to buy / sell securities or as investment
                            advice. All information is for{" "}
                            <Text style={styles.bold}>educational and informational</Text>{" "}
                            purposes only.
                        </Text>

                        {[
                            "www.pridecons.com is not a qualified / registered financial advisor or broker dealer.",
                            "You should consult a SEBI-registered investment advisor or qualified broker before making any investment or trading decisions.",
                            "Do not make actual trades solely based on information, techniques or discussions on this site.",
                            "Hypothetical / simulated performance results have inherent limitations and do not represent actual trading.",
                        ].map((item, idx) => (
                            <View style={styles.bulletRow} key={`t-${idx}`}>
                                <View style={styles.dotSmall} />
                                <Text style={styles.bulletText}>{item}</Text>
                            </View>
                        ))}

                        <View style={styles.highlightNote}>
                            <Icon
                                name="alert-triangle"
                                size={moderateScale(14)}
                                color={Colors.secondary || "#B91C1C"}
                                style={{ marginRight: scale(8), marginTop: verticalScale(2) }}
                            />
                            <Text style={styles.highlightNoteText}>
                                Profit / loss resulting from trading or investment is{" "}
                                entirely borne by the client. Subscription fees once paid are{" "}
                                <Text style={styles.bold}>non-refundable</Text>.
                            </Text>
                        </View>
                    </View>

                    {/* ----------------- CHAT ROOM & USER CONTENT ----------------- */}
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>Chat Room & User Content</Text>

                        <Text style={styles.blockText}>
                            <Text style={styles.bold}>www.pridecons.com</Text> operates a
                            real-time chat room / private forum for discussion of investing
                            techniques. By accessing this, you agree that{" "}
                            <Text style={styles.bold}>www.pridecons.com</Text> bears no
                            liability for any postings on the website.
                        </Text>

                        {[
                            "We reserve the right to deny service to anyone.",
                            "You, and not www.pridecons.com, assume the entire cost and risk of any trading you choose to undertake.",
                            "Information and commentaries are guides only and must be evaluated along with your own research and experience.",
                            "We do not represent ourselves as acting as investment advisor / manager for use of information in this service.",
                        ].map((item, idx) => (
                            <View style={styles.bulletRow} key={`c-${idx}`}>
                                <View style={styles.dotSmall} />
                                <Text style={styles.bulletText}>{item}</Text>
                            </View>
                        ))}
                    </View>

                    {/* ----------------- ACCURACY & PERFORMANCE ----------------- */}
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>
                            Accuracy, Research & Performance
                        </Text>

                        <Text style={styles.blockText}>
                            <Text style={styles.bold}>www.pridecons.com</Text>, its
                            management, associate companies and employees{" "}
                            take no responsibility for veracity, validity or correctness of
                            research recommendations or other information.
                        </Text>

                        {[
                            "Information is gathered from various sources believed to be reliable, but accuracy is not guaranteed.",
                            "Any prediction on market / stock direction may prove to be incorrect.",
                            "Users are expected to cross-check information with other independent investment resources.",
                            "Past performance is not an indicator of future returns.",
                        ].map((item, idx) => (
                            <View style={styles.bulletRow} key={`p-${idx}`}>
                                <View style={styles.dotSmall} />
                                <Text style={styles.bulletText}>{item}</Text>
                            </View>
                        ))}
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>Service & Advice Disclaimer</Text>

                        <Text style={styles.blockText}>
                            Neither <Text style={styles.bold}>www.pridecons.com</Text> nor its
                            principals, agents, associates or employees are licensed to
                            provide investment advice. Nothing on the site should be taken as
                            investment advice in any manner whatsoever.
                        </Text>

                        <Text style={styles.blockText}>
                            Use all information only as a{" "}
                            <Text style={styles.bold}>starting point</Text> for further
                            independent research and for forming your own opinion regarding
                            investments. By using this site, you agree that the service is
                            used entirely at your own risk.
                        </Text>
                    </View>

                    {/* ----------------- LAST LINE ----------------- */}
                    <View style={styles.finalNote}>
                        <Text style={styles.finalNoteText}>
                            Any browsing, reading or use of information on{" "}
                            <Text style={styles.bold}>www.pridecons.com</Text> shall be deemed
                            to be an acceptance of this Disclaimer in full.
                        </Text>
                    </View>

                    <View style={{ height: verticalScale(28) }} />
                </ScrollView>
            </SafeAreaView>
        </GradientWrapper>
    );
};

export default DisclaimerScreen;

/* ----------------------------- STYLES ----------------------------- */

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: scale(14),
        paddingTop: verticalScale(10),
        paddingBottom: verticalScale(24),
    },

    /* HERO */
    heroCard: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: scale(16),
        paddingVertical: verticalScale(18),
        borderRadius: moderateScale(22),
        marginBottom: verticalScale(12),
        shadowColor: "#000",
        shadowOpacity: 0.16,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 5,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.4)",
        overflow: "hidden",
    },
    heroIconWrap: {
        width: scale(42),
        height: scale(42),
        borderRadius: moderateScale(21),
        backgroundColor: "rgba(0,0,0,0.2)",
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
        lineHeight: moderateScale(15),
    },
    heroSubtitleHighlight: {
        fontWeight: "700",
        color: Colors.secondary || Colors.textDark,
    },

    /* TAGS */
    tagRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginBottom: verticalScale(10),
    },
    tagChip: {
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(4),
        borderRadius: moderateScale(999),
        borderWidth: 1,
        borderColor: Colors.borderColor,
        marginRight: scale(6),
        marginBottom: verticalScale(4),
        backgroundColor: "#FFFBEB",
    },
    tagChipActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    tagText: {
        fontSize: moderateScale(10),
        color: Colors.textLight,
        fontWeight: "600",
    },
    tagTextActive: {
        color: Colors.buttonText,
    },

    /* INFO STRIP */
    infoStrip: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FEF3C7",
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(7),
        borderRadius: moderateScale(12),
        borderWidth: 1,
        borderColor: "#FDE68A",
        marginBottom: verticalScale(12),
    },
    infoStripText: {
        flex: 1,
        fontSize: moderateScale(11),
        color: Colors.textDark,
        lineHeight: moderateScale(15),
    },

    /* CARD */
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: moderateScale(18),
        paddingHorizontal: scale(14),
        paddingVertical: verticalScale(14),
        marginBottom: verticalScale(12),
        borderWidth: 1,
        borderColor: Colors.borderColor,
        shadowColor: "#000",
        shadowOpacity: 0.04,
        shadowRadius: 7,
        shadowOffset: { width: 0, height: 3 },
        elevation: 2,
        overflow: "hidden",
    },

    sectionHeaderRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: verticalScale(6),
    },
    sectionTitle: {
        fontSize: moderateScale(15),
        fontWeight: "700",
        color: Colors.textDark,
        marginBottom: verticalScale(2),
    },
    sectionSubtitle: {
        fontSize: moderateScale(11),
        color: Colors.textLight,
        marginBottom: verticalScale(8),
    },

    chip: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FEF3C7",
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(3),
        borderRadius: moderateScale(16),
    },
    chipText: {
        fontSize: moderateScale(10),
        color: Colors.primary,
        fontWeight: "600",
        marginLeft: scale(6),
    },
    chipSecondary: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#DCFCE7",
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(3),
        borderRadius: moderateScale(16),
    },
    chipTextSecondary: {
        fontSize: moderateScale(10),
        color: Colors.secondary || "#166534",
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
        paddingVertical: verticalScale(8),
        borderBottomWidth: 1,
        borderBottomColor: Colors.borderColor,
        backgroundColor: "#FFFFFF",
    },
    tableRowLast: {
        flexDirection: "row",
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(8),
        backgroundColor: "#FFF7ED",
    },
    tableHeaderRow: {
        backgroundColor: "#F3F4F6",
    },
    tableHeaderText: {
        fontSize: moderateScale(10),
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
    blockText: {
        fontSize: moderateScale(11),
        color: Colors.textLight,
        lineHeight: moderateScale(16),
        marginTop: verticalScale(4),
    },
    blockSubTitle: {
        fontSize: moderateScale(12),
        fontWeight: "700",
        color: Colors.textDark,
        marginTop: verticalScale(6),
        marginBottom: verticalScale(4),
    },

    /* BULLETS */
    bulletRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginTop: verticalScale(5),
    },
    dot: {
        width: scale(5),
        height: scale(5),
        borderRadius: scale(2.5),
        backgroundColor: Colors.primary,
        marginTop: verticalScale(5),
        marginRight: scale(8),
    },
    dotSmall: {
        width: scale(4),
        height: scale(4),
        borderRadius: scale(2),
        backgroundColor: Colors.primary,
        marginTop: verticalScale(6),
        marginRight: scale(7),
    },
    bulletText: {
        flex: 1,
        fontSize: moderateScale(11),
        color: Colors.textDark,
        lineHeight: moderateScale(15),
    },

    bold: {
        fontWeight: "700",
        color: Colors.textDark,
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
        borderColor: "#FCA5A5",
        marginTop: verticalScale(8),
    },
    highlightNoteText: {
        flex: 1,
        fontSize: moderateScale(11),
        color: "#991B1B",
        lineHeight: moderateScale(16),
    },

    /* FINAL NOTE */
    finalNote: {
        backgroundColor: "#FFFBEB",
        borderRadius: moderateScale(16),
        paddingHorizontal: scale(12),
        paddingVertical: verticalScale(10),
        borderWidth: 1,
        borderColor: "#FDE68A",
        marginTop: verticalScale(4),
    },
    finalNoteText: {
        fontSize: moderateScale(11),
        color: Colors.textDark,
        lineHeight: moderateScale(15),
        textAlign: "center",
    },
});
