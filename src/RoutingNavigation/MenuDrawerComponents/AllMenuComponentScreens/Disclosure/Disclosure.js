// src/screens/DisclosureScreen.jsx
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

const DisclosureScreen = () => {
  return (
    <GradientWrapper>
      <Header title="Disclosure" />

      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* ----------------- HERO / HEADER ----------------- */}
          <LinearGradient
            colors={
              themeColor?.header?.bgGradient || [
                Colors.gradientColors[0],
                Colors.gradientColors[2],
              ]
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.heroCard}
          >
            <View style={styles.heroIconWrap}>
              <Icon name="file-text" size={moderateScale(22)} color="#fff" />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.heroTitle}>Research Analyst Disclosure</Text>
              <Text style={styles.heroSubtitle}>
                Prepared as per SEBI (Research Analyst) Regulations, 2014.
              </Text>
              <Text style={styles.heroMeta}>
                Research Analyst: Ms. APEKSHA BANSAL{"\n"}
                Pride Trading Consultancy Private Limited
              </Text>
            </View>
          </LinearGradient>

          {/* small tabs feeling */}
          <View style={styles.tabRow}>
            <View style={[styles.tabChip, styles.tabChipActive]}>
              <Text style={[styles.tabChipText, styles.tabChipTextActive]}>
                Summary
              </Text>
            </View>
            <View style={styles.tabChip}>
              <Text style={styles.tabChipText}>Details</Text>
            </View>
            <View style={styles.tabChip}>
              <Text style={styles.tabChipText}>Definitions</Text>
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
              This document helps prospective clients make an informed decision
              before availing Research & Recommendation Services.
            </Text>
          </View>

          {/* ----------------- SUMMARY TABLE ----------------- */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Summary Snapshot</Text>
            <Text style={styles.sectionSubtitle}>
              Key regulatory and disclosure information at a glance.
            </Text>

            <View style={styles.table}>
              <View style={[styles.tableRow, styles.tableHeaderRow]}>
                <Text style={[styles.tableHeaderText, { flex: 1.1 }]}>
                  Item
                </Text>
                <Text style={[styles.tableHeaderText, { flex: 1.9 }]}>
                  Details
                </Text>
              </View>

              <View style={styles.tableRow}>
                <Text style={[styles.tableCellTitle, { flex: 1.1 }]}>
                  SEBI Registration
                </Text>
                <Text style={[styles.tableCellText, { flex: 1.9 }]}>
                  INH000010362{"\n"}
                  Registered as Research Analyst on 21 Oct 2022.
                </Text>
              </View>

              <View style={styles.tableRow}>
                <Text style={[styles.tableCellTitle, { flex: 1.1 }]}>
                  Associates
                </Text>
                <Text style={[styles.tableCellText, { flex: 1.9 }]}>
                  No associates.
                </Text>
              </View>

              <View style={styles.tableRow}>
                <Text style={[styles.tableCellTitle, { flex: 1.1 }]}>
                  Disciplinary History
                </Text>
                <Text style={[styles.tableCellText, { flex: 1.9 }]}>
                  No penalties / directions issued by SEBI. No material
                  litigations or regulatory actions.
                </Text>
              </View>

              <View style={styles.tableRowLast}>
                <Text style={[styles.tableCellTitle, { flex: 1.1 }]}>
                  Conflicts & Compensation
                </Text>
                <Text style={[styles.tableCellTextStrong, { flex: 1.9 }]}>
                  No material conflicts of interest or compensation from subject
                  companies as per disclosures below.
                </Text>
              </View>
            </View>
          </View>

          {/* ----------------- ABOUT RA & FIRM ----------------- */}
          <View style={styles.card}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Research Analyst & Firm</Text>
              <View style={styles.chip}>
                <Icon
                  name="user-check"
                  size={moderateScale(12)}
                  color={Colors.primary}
                />
                <Text style={styles.chipText}>Profile</Text>
              </View>
            </View>

            <Text style={styles.blockText}>
              The particulars given in this Disclosure Document have been
              prepared in accordance with SEBI (Research Analyst) Regulations,
              2014.
            </Text>

            <Text style={styles.blockText}>
              The purpose of this document is to provide essential information
              about the Research and Recommendation Services in a manner to
              assist and enable the prospective client / client in making an
              informed decision for engaging in such services before investing.
            </Text>

            <View style={styles.block}>
              <View style={styles.blockTitleRow}>
                <View style={styles.bulletIcon}>
                  <Icon
                    name="briefcase"
                    size={moderateScale(11)}
                    color={Colors.primary}
                  />
                </View>
                <Text style={styles.blockTitle}>
                  History, Present Business & Background
                </Text>
              </View>

              <Text style={styles.blockText}>
                Research Analyst is registered with SEBI as Research Analyst
                with Registration No. INH000010362. The firm obtained its
                registration on 21 October 2022 and is engaged in Research and
                Recommendation Services.
              </Text>

              <Text style={styles.blockText}>
                The focus of the Research Analyst is to provide research and
                recommendations services to the clients. The Analyst aligns its
                interests with those of the client and seeks to provide the best
                suited services.
              </Text>

              <Text style={styles.blockText}>
                Terms and conditions of Research and Recommendation Services are
                detailed in the Terms and Conditions document. Clients are
                requested to refer to the same for complete details.
              </Text>
            </View>
          </View>

          {/* ----------------- DISCIPLINARY & ASSOCIATES ----------------- */}
          <View style={styles.card}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>
                Disciplinary History & Associates
              </Text>
              <View style={styles.chipSecondary}>
                <Icon
                  name="check-circle"
                  size={moderateScale(12)}
                  color={Colors.secondary || "#16A34A"}
                />
                <Text style={styles.chipTextSecondary}>Clean record</Text>
              </View>
            </View>

            <Text style={styles.blockText}>
              No penalties / directions have been issued by SEBI under the SEBI
              Act or Regulations made thereunder against the Research Analyst
              relating to Research Analyst services.
            </Text>

            <Text style={styles.blockText}>
              There are no pending material litigations or legal proceedings,
              findings of inspections or investigations for which action has
              been taken or initiated by any regulatory authority against the
              Research Analyst or its employees.
            </Text>

            <View style={styles.bulletRow}>
              <View style={styles.dot} />
              <Text style={styles.bulletText}>
                Details of associates: No associates.
              </Text>
            </View>
          </View>

          {/* ----------------- CONFLICTS & COMPENSATION ----------------- */}
          <View style={styles.card}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>
                Conflicts of Interest & Compensation
              </Text>
              <View style={styles.chip}>
                <Icon
                  name="alert-octagon"
                  size={moderateScale(12)}
                  color={Colors.primary}
                />
                <Text style={styles.chipText}>Disclosures</Text>
              </View>
            </View>

            <Text style={styles.blockText}>
              The Research Analyst may have financial interest or actual /
              beneficial ownership in the securities recommended in its personal
              portfolio. Details of the same, if any, are disclosed at the time
              of specific advice.
            </Text>

            <Text style={styles.blockText}>
              There are no actual or potential conflicts of interest arising
              from any connection to or association with any issuer of products/
              securities, including any material information or facts that might
              compromise its objectivity or independence. Any such conflict, if
              it arises, shall be disclosed to the client as and when it arises.
            </Text>

            <View style={styles.bulletBlock}>
              <Text style={styles.blockSubTitle}>
                With respect to subject companies:
              </Text>

              {[
                "Research Analyst or its employee or its associates have not received any compensation from the subject company in past 12 months.",
                "They have not managed or co-managed the public offering of the subject company in past 12 months.",
                "They have not received compensation for investment banking, merchant banking or brokerage services from the subject company in past 12 months.",
                "They have not received any compensation for products or services other than those mentioned above from the subject company in past 12 months.",
                "They have not received any compensation or other benefits from the subject company or any third party in connection with the research report / recommendation.",
                "The subject company was not a client of the Research Analyst or its employee or associates during twelve months preceding the date of distribution of the research report.",
                "The Research Analyst or its employee or its associates has not served as an officer, director or employee of the subject company.",
                "The Research Analyst has not been engaged in market making activity of the subject company.",
              ].map((item, idx) => (
                <View style={styles.bulletRow} key={idx}>
                  <View style={styles.dotSmall} />
                  <Text style={styles.bulletText}>{item}</Text>
                </View>
              ))}
            </View>

            <View style={styles.block}>
              <Text style={styles.blockSubTitle}>
                General analyst-level disclosures:
              </Text>

              {[
                "The analyst may have holding or position in the securities recommended herein.",
                "The analyst has no connection or association of any sort with any issuer of products/ securities recommended herein.",
                "The analyst has no actual or potential conflicts of interest arising from any connection to or association with any issuer of products/ securities that might compromise its objectivity.",
                "The analyst has not received any kind of remuneration or consideration from the products/ securities recommended herein.",
              ].map((item, idx) => (
                <View style={styles.bulletRow} key={`a-${idx}`}>
                  <View style={styles.dotSmall} />
                  <Text style={styles.bulletText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* ----------------- OWNERSHIP & MATERIAL CONFLICTS ----------------- */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>
              Ownership & Material Conflicts of Interest
            </Text>

            {[
              "The Research Analyst or his relatives or associates do not have financial interest in the subject company.",
              "The Research Analyst or his relatives or associates do not have actual/beneficial ownership of one per cent or more securities of the subject company, at the end of the month immediately preceding the date of publication of the research report.",
              "The Research Analyst or his relatives or associates do not have any other material conflict of interest at the time of publication of the research report.",
            ].map((item, idx) => (
              <View style={styles.bulletRow} key={`o-${idx}`}>
                <View style={styles.dot} />
                <Text style={styles.bulletText}>{item}</Text>
              </View>
            ))}
          </View>

          {/* ----------------- COMPENSATION - PUBLIC APPEARANCE ----------------- */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Compensation (Public Appearance)</Text>

            <View style={styles.bulletRow}>
              <View style={styles.dot} />
              <Text style={styles.bulletText}>
                Whether it or its associates have received any compensation from
                the subject company in the past twelve months –{" "}
                <Text style={styles.bold}>No</Text>.
              </Text>
            </View>

            <View style={styles.bulletRow}>
              <View style={styles.dot} />
              <Text style={styles.bulletText}>
                Whether the subject company is or was a client during twelve
                months preceding the date of distribution of the research report
                – <Text style={styles.bold}>No</Text>.
              </Text>
            </View>
          </View>

          {/* ----------------- DEFINITIONS TABLE ----------------- */}
          <View style={styles.card}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Definitions of Terms Used</Text>
              <View style={styles.chip}>
                <Icon
                  name="book-open"
                  size={moderateScale(12)}
                  color={Colors.primary}
                />
                <Text style={styles.chipText}>Glossary</Text>
              </View>
            </View>

            <View style={styles.table}>
              <View style={[styles.tableRow, styles.tableHeaderRow]}>
                <Text style={[styles.tableHeaderText, { flex: 0.8 }]}>Term</Text>
                <Text style={[styles.tableHeaderText, { flex: 2 }]}>Meaning</Text>
              </View>

              <View style={styles.tableRow}>
                <Text style={[styles.tableCellTitle, { flex: 0.8 }]}>Buy</Text>
                <Text style={[styles.tableCellText, { flex: 2 }]}>
                  Stock recommended to be bought at market price or within price
                  band mentioned. Orders to be executed at CMP or within
                  specified band.
                </Text>
              </View>

              <View style={styles.tableRow}>
                <Text style={[styles.tableCellTitle, { flex: 0.8 }]}>
                  Sell / Target
                </Text>
                <Text style={[styles.tableCellText, { flex: 2 }]}>
                  Price at which the stock must be sold. Stocks reaching /
                  trading above target should be exited around target or within
                  price band mentioned.
                </Text>
              </View>

              <View style={styles.tableRow}>
                <Text style={[styles.tableCellTitle, { flex: 0.8 }]}>Hold</Text>
                <Text style={[styles.tableCellText, { flex: 2 }]}>
                  No exit required. Stock may be held if target not achieved or
                  stop loss not hit, or where further upside is expected.
                </Text>
              </View>

              <View style={styles.tableRowLast}>
                <Text style={[styles.tableCellTitle, { flex: 0.8 }]}>
                  Stop Loss
                </Text>
                <Text style={[styles.tableCellTextStrong, { flex: 2 }]}>
                  Price at which the stock must be exited due to adverse move.
                  If stock trades at / below stop loss level near close, it must
                  be exited. Intra-day spikes may be evaluated at close before
                  exit.
                </Text>
              </View>
            </View>
          </View>

          {/* ----------------- LINKS TO EXCHANGES ----------------- */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Access to Security Information</Text>
            <Text style={styles.blockText}>
              To access key features of the securities, particularly performance
              track record, please refer to the following official exchange
              websites:
            </Text>

            <View style={styles.bulletRow}>
              <View style={styles.dot} />
              <Text style={styles.linkText}>www.bseindia.com</Text>
            </View>
            <View style={styles.bulletRow}>
              <View style={styles.dot} />
              <Text style={styles.linkText}>www.nseindia.com</Text>
            </View>
          </View>

          {/* ----------------- ADDRESS & CONTACT ----------------- */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Contact & Registered Office</Text>

            <Text style={styles.blockText}>
              PRIDE TRADING CONSULTANCY PRIVATE LIMITED{"\n"}
              410-411 Serene Centrum, Gotri Road{"\n"}
              Vadodara, Gujarat – 390021
            </Text>

            <View style={styles.bulletRow}>
              <View style={styles.dotSmall} />
              <Text style={styles.bulletText}>
                Compliance Officer: <Text style={styles.bold}>Mr. Ajay Aarya</Text>
              </Text>
            </View>
            <View style={styles.bulletRow}>
              <View style={styles.dotSmall} />
              <Text style={styles.bulletText}>
                Contact: <Text style={styles.bold}>+91-9981919424</Text>
              </Text>
            </View>
            <View style={styles.bulletRow}>
              <View style={styles.dotSmall} />
              <Text style={styles.bulletText}>
                Email:{" "}
                <Text style={styles.bold}>compliance@pridecons.com</Text>
              </Text>
            </View>
          </View>

          {/* ----------------- WARNING ----------------- */}
          <View style={styles.warningCard}>
            <Icon
              name="alert-triangle"
              size={moderateScale(18)}
              color={Colors.secondary || "#B91C1C"}
              style={{ marginRight: scale(10), marginTop: verticalScale(2) }}
            />
            <Text style={styles.warningText}>
              “Investments in securities market are subject to market risks. Read
              all the related documents carefully before investing”.
            </Text>
          </View>

          {/* ----------------- DISCLAIMER ----------------- */}
          <View style={styles.disclaimerCard}>
            <Icon
              name="shield"
              size={moderateScale(16)}
              color={Colors.primary}
              style={{ marginRight: scale(8), marginTop: verticalScale(2) }}
            />
            <Text style={styles.disclaimerText}>
              “Registration granted by SEBI, membership of a SEBI recognized
              supervisory body (if any) and certification from NISM in no way
              guarantee performance of the intermediary or provide any assurance
              of returns to investors.”
            </Text>
          </View>

          <View style={{ height: verticalScale(28) }} />
        </ScrollView>
      </SafeAreaView>
    </GradientWrapper>
  );
};

export default DisclosureScreen;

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
    borderColor: "rgba(255,255,255,0.45)",
    overflow: "hidden", // kuch bhi bahar na nikle
  },
  heroIconWrap: {
    width: scale(42),
    height: scale(42),
    borderRadius: moderateScale(21),
    backgroundColor: "rgba(0,0,0,0.18)",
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
    fontSize: moderateScale(10),
    color: Colors.textLight,
    marginTop: verticalScale(4),
  },

  /* TOP TABS */
  tabRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  tabChip: {
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(999),
    borderWidth: 1,
    borderColor: Colors.borderColor,
    marginRight: scale(8),
    backgroundColor: "#FFFBEB",
  },
  tabChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabChipText: {
    fontSize: moderateScale(10),
    color: Colors.textLight,
    fontWeight: "600",
  },
  tabChipTextActive: {
    color: Colors.buttonText,
  },

  /* INFO STRIP */
  infoStrip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF7ED",
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(7),
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: "#FED7AA",
    marginBottom: verticalScale(12),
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
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderColor: Colors.borderColor,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
    overflow: "hidden", // inner highlights clip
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
  block: {
    marginTop: verticalScale(8),
  },
  blockTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(4),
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
  bulletBlock: {
    marginTop: verticalScale(4),
  },

  bold: {
    fontWeight: "700",
    color: Colors.textDark,
  },

  /* LINKS */
  linkText: {
    flex: 1,
    fontSize: moderateScale(11),
    color: "#1D4ED8",
    textDecorationLine: "underline",
    lineHeight: moderateScale(15),
  },

  /* WARNING & DISCLAIMER */
  warningCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FEF2F2",
    borderRadius: moderateScale(16),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(10),
    borderWidth: 1,
    borderColor: "#FCA5A5",
    marginTop: verticalScale(4),
    marginBottom: verticalScale(8),
    marginHorizontal: scale(2),
  },
  warningText: {
    flex: 1,
    fontSize: moderateScale(11),
    color: "#991B1B",
    lineHeight: moderateScale(16),
  },
  disclaimerCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#EFF6FF",
    borderRadius: moderateScale(16),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(10),
    borderWidth: 1,
    borderColor: "#BFDBFE",
    marginBottom: verticalScale(10),
    marginHorizontal: scale(2),
  },
  disclaimerText: {
    flex: 1,
    fontSize: moderateScale(11),
    color: "#1E3A8A",
    lineHeight: moderateScale(16),
  },
});
