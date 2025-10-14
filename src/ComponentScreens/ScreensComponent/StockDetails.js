import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Feather from "react-native-vector-icons/Feather";
import GradientWrapper from "../../Constants/GradientWrapper";
import Header from "../../Constants/HeaderReusble";

import StockDetailOverview from "./StockDetailsOverview/StockDetailsOverview";
import StockDetailPeersandComparison from "./StockDetailsOverview/StockDetailsPeersandComparison";
import StockdetailsInitialStockFinancialData from './StockDetailsOverview/StockdetailsInitialStockFinancialData'
import StockdetailsInitialStockAnalystView from './StockDetailsOverview/StockdetailsInitialStockAnalystView'
import StockDetailsShareholdersDeatils from './StockDetailsOverview/StockDetailsShareholdersDeatils'
import FinancialStatements from './StockDetailsOverview/FinancialStatements'

const COLORS = {
  text: "#0F172A",
  sub: "#111827",
  brand: "#FDAF17",
  brandText: "#FFFFFF",
};

const DEFAULT_TABS = [
  { key: "overview", label: "Overview" },
  { key: "peers", label: "Peers " },
  { key: "officers", label: "Company" },
  { key: "AnalystView", label: "Analyst" },
  { key: "Shareholders", label: "Shareholders" },
  { key: "Financial", label: "Financial" },
  { key: "ownership", label: "Ownership" },
  { key: "dividends", label: "Dividends" },
  { key: "filings", label: "Filings" },
  { key: "analysis", label: "Analysis" },
];

function ComingSoon({ title }) {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderTitle}>{title}</Text>
      <Text style={styles.placeholderSub}>Coming soon…</Text>
    </View>
  );
}

export default function StockDetailsTabs3({ tabs = DEFAULT_TABS }) {
  const WINDOW = 3;
  const [start, setStart] = useState(0);
  const [activeKey, setActiveKey] = useState(tabs[0]?.key ?? "");

  const end = Math.min(start + WINDOW, tabs.length);
  const shown = tabs.slice(start, end);

  const hasNext = start + WINDOW < tabs.length;
  const hasPrev = start > 0;

  const slideRight = () => {
    if (!hasNext) return;
    const nextStart = Math.min(start + 1, tabs.length - WINDOW);
    setStart(nextStart);
    const nextShown = tabs.slice(nextStart, nextStart + WINDOW);
    if (!nextShown.find((t) => t.key === activeKey)) {
      setActiveKey(nextShown[0].key);
    }
  };

  const slideLeft = () => {
    if (!hasPrev) return;
    const nextStart = Math.max(0, start - 1);
    setStart(nextStart);
    const nextShown = tabs.slice(nextStart, nextStart + WINDOW);
    if (!nextShown.find((t) => t.key === activeKey)) {
      setActiveKey(nextShown[0].key);
    }
  };

  const ScreenByKey = useMemo(
    () => ({
      overview: StockDetailOverview,
      peers: StockDetailPeersandComparison,
      officers: StockdetailsInitialStockFinancialData,
      AnalystView: StockdetailsInitialStockAnalystView,
      Shareholders: StockDetailsShareholdersDeatils,
      Financial: FinancialStatements,
      ownership: () => <ComingSoon title="Ownership" />,
      dividends: () => <ComingSoon title="Dividends" />,
      filings: () => <ComingSoon title="Filings" />,
      analysis: () => <ComingSoon title="Analysis" />,
    }),
    []
  );

  const ActiveScreen = ScreenByKey[activeKey] ?? (() => <ComingSoon title="Details" />);

  const hit = { top: 6, bottom: 6, left: 6, right: 6 };

  return (
    <GradientWrapper>
      <Header />

      {/* Tab row */}
      <View style={styles.row}>
        {hasPrev ? (
          <TouchableOpacity hitSlop={hit} onPress={slideLeft} style={styles.chevWrapLeft}>
            <Feather name="chevron-left" size={moderateScale(30)} color={COLORS.brand} />
          </TouchableOpacity>
        ) : (
          <View style={styles.chevSpacer} />
        )}

        <View style={styles.window}>
          {shown.map((t) => {
            const isActive = t.key === activeKey;
            return (
              <TouchableOpacity
                key={t.key}
                hitSlop={hit}
                onPress={() => setActiveKey(t.key)}
                activeOpacity={0.9}
                style={[styles.pill, isActive && styles.pillActive]}
              >
                <Text style={[styles.pillText, isActive && styles.pillTextActive]}>
                  {t.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {hasNext ? (
          <TouchableOpacity hitSlop={hit} onPress={slideRight} style={styles.chevWrapRight}>
            <Feather name="chevron-right" size={moderateScale(30)} color={COLORS.brand} />
          </TouchableOpacity>
        ) : (
          <View style={styles.chevSpacer} />
        )}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <ActiveScreen />
      </ScrollView>
    </GradientWrapper>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
  },

  chevWrapLeft: { marginRight: scale(8) },
  chevWrapRight: { marginLeft: scale(8) },
  chevSpacer: { width: scale(22) },

  window: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  pill: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: scale(2),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(16),
    backgroundColor: "transparent",
  },
  pillActive: { backgroundColor: COLORS.brand },

  pillText: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    color: COLORS.text,
    textAlign: "center",
  },
  pillTextActive: { color: COLORS.brandText },

  content: {
    paddingHorizontal: scale(12),
    paddingBottom: verticalScale(20),
  },

  placeholder: {
    paddingVertical: verticalScale(40),
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderTitle: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: verticalScale(6),
  },
  placeholderSub: {
    fontSize: moderateScale(12),
    color: COLORS.sub,
  },
});
