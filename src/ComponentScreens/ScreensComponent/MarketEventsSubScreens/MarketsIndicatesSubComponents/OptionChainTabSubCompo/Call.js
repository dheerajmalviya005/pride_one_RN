import React, { useMemo } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

const COLORS = {
  bg: "#FFFFFF",
  text: "#0F172A",
  sub: "#6B7280",
  brand: "#FDAF17",
  brandBorder: "#FDAF17",
  line: "#F4F4F4",
  pillBg: "#FCEFD6",         
  red: "#FF0008",
  green: "#21BF73",
};

const COLS = ["OI", "LTP", "STRIKE"];
const widths = ["28%", "28%", "44%"]; 

const makeRows = (n = 8) =>
  Array.from({ length: n }).map((_, i) => ({
    id: String(i + 1),
    oi: 35.66,
    oiChg: -4.5,
    ltp: 28.3,
    ltpChg: +4.5,
    strike: "24,850",
  }));

export default function Call() {
  const rows = useMemo(() => makeRows(8), []);

  const Header = () => (
    <View style={styles.headerRow}>
      {COLS.map((t, i) => (
        <View
          key={t}
          style={[
            styles.headCell,
            { width: widths[i] },
            i === 0 && { alignItems: "flex-start" },
            i === 1 && { alignItems: "center" },
            i === 2 && { alignItems: "flex-end" },
          ]}
        >
          <Text style={styles.headTxt}>{t}</Text>
        </View>
      ))}
    </View>
  );

  const Row = ({ item }) => (
    <View style={styles.row}>
      <View style={[styles.cell, { width: widths[0], alignItems: "flex-start" }]}>
        <Text style={styles.value}>{item.oi.toFixed(2)}</Text>
        <Text style={[styles.delta, { color: COLORS.red }]}>
          {item.oiChg > 0 ? "+" : ""}
          {item.oiChg.toFixed(1)}%
        </Text>
      </View>

      <View style={[styles.cell, { width: widths[1], alignItems: "center" }]}>
        <Text style={styles.value}>{item.ltp.toFixed(2)}</Text>
        <Text style={[styles.delta, { color: COLORS.green }]}>
          {item.ltpChg > 0 ? "+" : ""}
          {item.ltpChg.toFixed(1)}%
        </Text>
      </View>

      <View style={[styles.cell, { width: widths[2], alignItems: "flex-end" }]}>
        <View style={styles.strikePill}>
          <Text style={styles.strikeTxt}>{item.strike}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.wrap}>
      <Header />
      <FlatList
        data={rows}
        keyExtractor={(x) => x.id}
        renderItem={Row}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        scrollEnabled={false}
        contentContainerStyle={{ paddingBottom: verticalScale(12) }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: COLORS.bg,
    paddingHorizontal: scale(12),
  },

  headerRow: {
    flexDirection: "row",
    paddingHorizontal: scale(4),
    paddingBottom: verticalScale(8),
  },
  headCell: { justifyContent: "center" },
  headTxt: {
    fontSize: moderateScale(12.5),
    color: COLORS.brand,
    fontWeight: "800",
    letterSpacing: 0.2,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  cell: { justifyContent: "center" },

  value: {
    fontSize: moderateScale(15),
    fontWeight: "800",
    color: COLORS.text,
  },
  delta: {
    marginTop: verticalScale(2),
    fontSize: moderateScale(12),
    fontWeight: "700",
  },

  strikePill: {
    minWidth: scale(94),
    paddingVertical: verticalScale(6),
    paddingHorizontal: scale(2),
    borderRadius: scale(2),
    backgroundColor: COLORS.pillBg,
 
    alignItems: "center",
  },
  strikeTxt: {
    fontSize: moderateScale(14.5),
    fontWeight: "800",
    color: COLORS.text,
  },

  sep: {
    height: 1,
    backgroundColor: COLORS.line,
    marginVertical: verticalScale(6),
  },
});
