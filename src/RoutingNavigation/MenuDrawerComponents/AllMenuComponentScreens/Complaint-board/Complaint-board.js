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

import { COMPLAINT_BOARD_DATA } from "../../../../Data/data";
import Colors, { themeColor } from "../../../../Constants/ColorConstants";
import Header from "../../../../Constants/HeaderReusble";
import GradientWrapper from "../../../../Constants/GradientWrapper";

const ComplaintBoardScreen = () => {
    const {
        pageTitle,
        sectionTitle,
        tagline,
        monthEnd,
        monthlySummary,
        monthlyTrend,
        annualTrend,
        complianceAudit,
    } = COMPLAINT_BOARD_DATA;

    const annualTotalRow =
        annualTrend.rows.find((r) => r.isTotal) ||
        annualTrend.rows[annualTrend.rows.length - 1];

    const monthlyGrandTotalRow =
        monthlySummary.rows.find((r) => r.isTotal) ||
        monthlySummary.rows[monthlySummary.rows.length - 1];

    const totalComplaints = annualTotalRow?.received ?? 0;
    const pendingComplaints = annualTotalRow?.pending ?? 0;
    const avgResolution = monthlyGrandTotalRow?.avgResolutionDays ?? 0;

    return (
        <GradientWrapper>
            <Header title="Complaint Board" />

            <SafeAreaView style={styles.safeArea}>
                <StatusBar barStyle="dark-content" />
                <View style={styles.root}>
                    <ScrollView
                        style={styles.scroll}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.headerCard}>
                            <Text style={styles.pageTitle}>{pageTitle}</Text>
                            <Text style={styles.sectionTitle}>{sectionTitle}</Text>
                            <Text style={styles.tagline}>{tagline}</Text>

                            <View style={styles.monthChip}>
                                <Text style={styles.monthChipLabel}>Month End:</Text>
                                <Text style={styles.monthChipValue}>{monthEnd}</Text>
                            </View>
                        </View>

                        <StatsRow
                            totalComplaints={totalComplaints}
                            pendingComplaints={pendingComplaints}
                            avgResolution={avgResolution}
                        />


                        <SectionCard
                            title={monthlySummary.heading}
                            subtitle="Summary of complaints across sources"
                        >
                            <DataTable
                                columns={monthlySummary.columns}
                                rows={monthlySummary.rows}
                                labels={MONTHLY_SUMMARY_LABELS}
                                alignRightKeys={[
                                    "pendingEndOfMonth",
                                    "received",
                                    "resolved",
                                    "totalPending",
                                    "pendingMoreThan3Months",
                                    "avgResolutionDays",
                                ]}
                            />
                            <InfoNote text={monthlySummary.note} />
                        </SectionCard>

                        <SectionCard
                            title={monthlyTrend.heading}
                            subtitle={`Financial Year ${monthlyTrend.financialYear}`}
                        >
                            <DataTable
                                columns={monthlyTrend.columns}
                                rows={monthlyTrend.rows}
                                labels={MONTHLY_TREND_LABELS}
                                alignRightKeys={[
                                    "carriedForward",
                                    "received",
                                    "resolved",
                                    "pending",
                                ]}
                            />
                            {monthlyTrend.notes?.map((n, idx) => (
                                <InfoNote key={idx} text={n} />
                            ))}
                        </SectionCard>

                        <SectionCard
                            title={annualTrend.heading}
                            subtitle="Year-wise status of complaints"
                        >
                            <DataTable
                                columns={annualTrend.columns}
                                rows={annualTrend.rows}
                                labels={ANNUAL_TREND_LABELS}
                                alignRightKeys={[
                                    "carriedForward",
                                    "received",
                                    "resolved",
                                    "pending",
                                ]}
                            />
                            {annualTrend.notes?.map((n, idx) => (
                                <InfoNote key={idx} text={n} />
                            ))}
                        </SectionCard>

                        <SectionCard
                            title={complianceAudit.heading}
                            subtitle="SEBI Compliance Audit Status"
                        >
                            <Text style={styles.referenceText}>
                                {complianceAudit.reference}
                            </Text>

                            <DataTable
                                columns={complianceAudit.columns}
                                rows={complianceAudit.rows}
                                labels={COMPLIANCE_AUDIT_LABELS}
                                alignRightKeys={[]}
                            />

                            {complianceAudit.notes?.map((n, idx) => (
                                <InfoNote key={idx} text={n} />
                            ))}
                        </SectionCard>

                        <View style={{ height: verticalScale(20) }} />
                    </ScrollView>
                </View>
            </SafeAreaView>
        </GradientWrapper>
    );
};



const MONTHLY_SUMMARY_LABELS = {
    receivedFrom: "Received From",
    pendingEndOfMonth: "Pending at End of Month",
    received: "Received in Month",
    resolved: "Resolved in Month",
    totalPending: "Total Pending",
    pendingMoreThan3Months: "> 3 Months Pending",
    avgResolutionDays: "Avg. Resolution Time (Days)",
};

const MONTHLY_TREND_LABELS = {
    month: "Month",
    carriedForward: "Carried Forward",
    received: "Received",
    resolved: "Resolved",
    pending: "Pending",
};

const ANNUAL_TREND_LABELS = {
    year: "Year",
    carriedForward: "Carried Forward",
    received: "Received",
    resolved: "Resolved",
    pending: "Pending",
};

const COMPLIANCE_AUDIT_LABELS = {
    financialYear: "Financial Year",
    status: "Status",
    remarks: "Remarks",
};



const StatsRow = ({ totalComplaints, pendingComplaints, avgResolution }) => {
    return (
        <View style={styles.statsRow}>
            <StatChip
                label="Total Complaints (FY)"
                value={totalComplaints}
            />
            <StatChip
                label="Pending Complaints"
                value={pendingComplaints}
            />
            <StatChip
                label="Avg. Resolution (Days)"
                value={avgResolution}
            />
        </View>
    );
};

const StatChip = ({ label, value }) => (
    <View style={styles.statChip}>
        <View style={styles.statDot} />
        <Text style={styles.statLabel} numberOfLines={2}>
            {label}
        </Text>
        <Text style={styles.statValue}>{value}</Text>
    </View>
);

const SectionCard = ({ title, subtitle, children }) => {
    return (
        <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
                <View style={{ flex: 1 }}>
                    <Text style={styles.sectionTitleText}>{title}</Text>
                    {subtitle ? (
                        <Text style={styles.sectionSubtitleText}>{subtitle}</Text>
                    ) : null}
                </View>
                <View style={styles.sectionBadge}>
                    <Text style={styles.sectionBadgeText}>Updated</Text>
                </View>
            </View>
            {children}
        </View>
    );
};

const InfoNote = ({ text }) => (
    <Text style={styles.infoNote}>• {text}</Text>
);

const DataTable = ({ columns, rows, labels = {}, alignRightKeys = [] }) => {
    return (
        <View style={styles.tableWrapper}>
            {/* Header Row */}
            <View style={styles.tableHeaderRow}>
                {columns.map((colKey) => (
                    <View
                        key={colKey}
                        style={[
                            styles.tableHeaderCell,
                            colKey === "receivedFrom" ||
                                colKey === "month" ||
                                colKey === "year" ||
                                colKey === "financialYear"
                                ? styles.tableHeaderCellWide
                                : styles.tableHeaderCellNarrow,
                        ]}
                    >
                        <Text style={styles.tableHeaderText} numberOfLines={2}>
                            {labels[colKey] || colKey}
                        </Text>
                    </View>
                ))}
            </View>

            {/* Body Rows */}
            {rows.map((row, idx) => {
                const isTotal = row.isTotal;
                const rowStyle = [
                    styles.tableRow,
                    idx % 2 === 0 ? styles.tableRowStriped : null,
                    isTotal ? styles.tableRowTotal : null,
                ];

                return (
                    <View key={row.id} style={rowStyle}>
                        {columns.map((colKey) => {
                            const value = row[colKey];
                            const isRight = alignRightKeys.includes(colKey);

                            return (
                                <View
                                    key={colKey}
                                    style={[
                                        styles.tableCell,
                                        colKey === "receivedFrom" ||
                                            colKey === "month" ||
                                            colKey === "year" ||
                                            colKey === "financialYear"
                                            ? styles.tableCellWide
                                            : styles.tableCellNarrow,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.tableCellText,
                                            isRight && { textAlign: "right" },
                                            isTotal && styles.tableCellTotalText,
                                        ]}
                                        numberOfLines={2}
                                    >
                                        {value}
                                    </Text>
                                </View>
                            );
                        })}
                    </View>
                );
            })}
        </View>
    );
};


const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    root: {
        flex: 1,
        paddingBottom: verticalScale(6),
    },
    scroll: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: scale(14),
        paddingBottom: verticalScale(12),
    },

    /* ---------- HEADER CARD ---------- */
    headerCard: {
        marginTop: verticalScale(10),
        marginBottom: verticalScale(6),
        paddingVertical: verticalScale(16),
        paddingHorizontal: scale(16),
        borderRadius: moderateScale(18),
        backgroundColor: "#FFFFFFEE",
        elevation: 4,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        borderWidth: 1,
        borderColor: Colors.borderColor,
    },
    pageTitle: {
        fontSize: moderateScale(20),
        fontWeight: "700",
        color: Colors.secondary,
        marginBottom: verticalScale(4),
    },
    sectionTitle: {
        fontSize: moderateScale(14),
        fontWeight: "600",
        color: Colors.textDark,
        marginBottom: verticalScale(8),
    },
    tagline: {
        fontSize: moderateScale(11),
        color: Colors.textLight,
        letterSpacing: 0.7,
        textTransform: "uppercase",
    },
    monthChip: {
        marginTop: verticalScale(12),
        alignSelf: "flex-start",
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(5),
        paddingHorizontal: scale(12),
        borderRadius: moderateScale(999),
        backgroundColor: Colors.primary + "22",
    },
    monthChipLabel: {
        fontSize: moderateScale(11),
        color: Colors.textLight,
        marginRight: scale(4),
    },
    monthChipValue: {
        fontSize: moderateScale(11),
        fontWeight: "600",
        color: Colors.secondary,
    },

    /* ---------- KPI ROW ---------- */
    statsRow: {
        flexDirection: "row",
        marginBottom: verticalScale(8),
        columnGap: scale(8),
    },
    statChip: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: moderateScale(14),
        paddingVertical: verticalScale(8),
        paddingHorizontal: scale(10),
        borderWidth: 1,
        borderColor: Colors.borderColor,
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.04,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
    },
    statDot: {
        width: scale(6),
        height: scale(6),
        borderRadius: scale(3),
        backgroundColor: Colors.primary,
        marginBottom: verticalScale(4),
    },
    statLabel: {
        fontSize: moderateScale(10),
        color: Colors.textLight,
        marginBottom: verticalScale(4),
    },
    statValue: {
        fontSize: moderateScale(14),
        fontWeight: "700",
        color: Colors.secondary,
    },

    /* ---------- SECTION CARD ---------- */
    sectionCard: {
        backgroundColor: "#FFFFFFF6",
        borderRadius: moderateScale(18),
        paddingHorizontal: scale(14),
        paddingVertical: verticalScale(10),
        marginBottom: verticalScale(12),
        borderWidth: 1,
        borderColor: Colors.borderColor,
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.04,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
    },
    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: verticalScale(10),
    },
    sectionTitleText: {
        fontSize: moderateScale(14),
        fontWeight: "700",
        color: Colors.textDark,
        marginBottom: verticalScale(3),
    },
    sectionSubtitleText: {
        fontSize: moderateScale(11),
        color: Colors.textLight,
    },
    sectionBadge: {
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(3),
        borderRadius: moderateScale(999),
        backgroundColor: Colors.primary,
        alignSelf: "flex-start",
    },
    sectionBadgeText: {
        fontSize: moderateScale(10),
        color: Colors.buttonText,
        fontWeight: "600",
    },

    /* ---------- TABLE (clean look) ---------- */
    tableWrapper: {
        borderRadius: moderateScale(12),
        overflow: "hidden",
        backgroundColor: "#FFF",
    },
    tableHeaderRow: {
        flexDirection: "row",
        backgroundColor: Colors.primary + "10",
    },
    tableHeaderCell: {
        paddingVertical: verticalScale(7),
        paddingHorizontal: scale(6),
        borderBottomWidth: 1,
        borderColor: Colors.borderColor,
        justifyContent: "center",
    },
    tableHeaderCellWide: {
        flex: 1.5,
    },
    tableHeaderCellNarrow: {
        flex: 0.9,
    },
    tableHeaderText: {
        fontSize: moderateScale(10),
        fontWeight: "700",
        color: Colors.textDark,
    },
    tableRow: {
        flexDirection: "row",
    },
    tableRowStriped: {
        backgroundColor: "#FAFAFA",
    },
    tableRowTotal: {
        backgroundColor: Colors.primary + "18",
    },
    tableCell: {
        paddingVertical: verticalScale(6),
        paddingHorizontal: scale(6),
        borderBottomWidth: 1,
        borderColor: Colors.borderColor,
        justifyContent: "center",
    },
    tableCellWide: {
        flex: 1.5,
    },
    tableCellNarrow: {
        flex: 0.9,
    },
    tableCellText: {
        fontSize: moderateScale(10),
        color: Colors.textDark,
    },
    tableCellTotalText: {
        fontWeight: "700",
        color: Colors.secondary,
    },

    /* ---------- NOTES & REFERENCE ---------- */
    infoNote: {
        marginTop: verticalScale(6),
        fontSize: moderateScale(10),
        color: Colors.textLight,
    },
    referenceText: {
        fontSize: moderateScale(10),
        color: Colors.textLight,
        marginBottom: verticalScale(8),
    },
});

export default ComplaintBoardScreen;
