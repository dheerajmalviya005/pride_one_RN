// PutsOnlyTable.js
import React, { useMemo } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

const COLORS = {
  bg: "#FFFFFF",
  text: "#0F172A",
  brand: "#FDAF17",
  brandBorder: "#FFD89A",
  line: "#F4F4F4",
  pillBg: "#FCEFD6",   
  green: "#21BF73",
  red: "#FF0008",
};

const COLS = ["STRIKE", "OI", "LTP"];
const widths = ["38%", "31%", "31%"]; 

const makeRows = (n = 8) =>
  Array.from({ length: n }).map((_, i) => ({
    id: String(i + 1),
    strike: "24,850",
    oi: 28.3,
    oiChg: +4.5,
    ltp: 35.66,
    ltpChg: -4.5,
  }));

export default function Put() {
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
        <View style={styles.strikePill}>
          <Text style={styles.strikeTxt}>{item.strike}</Text>
        </View>
      </View>

      <View style={[styles.cell, { width: widths[1], alignItems: "center" }]}>
        <Text style={styles.value}>{item.oi.toFixed(2)}</Text>
        <Text style={[styles.delta, { color: COLORS.green }]}>
          {item.oiChg > 0 ? "+" : ""}
          {item.oiChg.toFixed(1)}%
        </Text>
      </View>

      <View style={[styles.cell, { width: widths[2], alignItems: "flex-end" }]}>
        <Text style={styles.value}>{item.ltp.toFixed(2)}</Text>
        <Text style={[styles.delta, { color: COLORS.red }]}>
          {item.ltpChg > 0 ? "+" : ""}
          {item.ltpChg.toFixed(1)}%
        </Text>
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
    paddingTop: verticalScale(8),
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
    fontSize: moderateScale(12),
    fontWeight: "700",
  },

  strikePill: {
    minWidth: scale(100),
    paddingVertical: verticalScale(7),
    borderRadius: scale(4),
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
    marginVertical: verticalScale(8),
  },
});
