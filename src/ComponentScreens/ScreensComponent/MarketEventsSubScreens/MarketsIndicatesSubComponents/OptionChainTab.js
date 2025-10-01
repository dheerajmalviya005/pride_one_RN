import React, { useState, memo, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Ionicons from "react-native-vector-icons/Ionicons";

import Both from "./OptionChainTabSubCompo/Both";
import Call from "./OptionChainTabSubCompo/Call";
import Put from "./OptionChainTabSubCompo/Put";

const COLORS = {
  bg: "#FFFFFF",
  card: "#FFFFFF",
  text: "#111827",
  sub: "#6B7280",
  line: "#EFEFEF",
  brand: "#FDAF17",
  brandSoft: "#FFE2A8",
  brandBorder: "#FDAF17",
  pill: "#FFFBEB",
  green: "#4BA338",
  red: "#FF0008",
};

const DATES = ["23 SEP 2025", "30 SEP 2025", "7 OCT 2025", "14 OCT 2025"];
const SEGMENTS = ["Both", "Calls", "Puts"];


const SegmentBody = memo(function SegmentBody({ seg }) {
  if (seg === "Calls") return <Call />;
  if (seg === "Puts") return <Put />;
  return <Both />;
});

export default function OptionChainTab() {
  const [activeDate, setActiveDate] = useState(0);
  const [seg, setSeg] = useState("Both");

  const segments = useMemo(() => SEGMENTS, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: verticalScale(16) }}
    >
      <View style={styles.dateTabs}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ alignItems: "center" }}
        >
          {DATES.map((d, idx) => {
            const active = idx === activeDate;
            return (
              <TouchableOpacity
                key={d}
                onPress={() => setActiveDate(idx)}
                style={[styles.dateBtn, active && styles.dateBtnActive]}
              >
                <Text style={[styles.dateTxt, active && styles.dateTxtActive]}>
                  {d}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        <Ionicons name="chevron-forward" size={moderateScale(25)} color={COLORS.brand} />
      </View>

      <View style={styles.segWrap}>
        {segments.map((s) => {
          const active = seg === s;
          return (
            <TouchableOpacity
              key={s}
              onPress={() => setSeg(s)}
              style={[styles.segBtn, active && styles.segBtnActive]}
            >
              <Text style={[styles.segTxt, active && styles.segTxtActive]}>{s}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <SegmentBody seg={seg} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, padding: scale(12) },

  dateTabs: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: COLORS.brandBorder,
    borderRadius: scale(14),
    paddingHorizontal: scale(2),
    paddingVertical: verticalScale(6),
    marginBottom: verticalScale(10),
    backgroundColor: "#FFF9E8",
  },
  dateBtn: {
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(6),
    borderRadius: scale(10),
    marginRight: scale(8),
  },
 
  dateTxt: { fontSize: moderateScale(12), color: COLORS.sub, fontWeight: "700" },
  dateTxtActive: { color: COLORS.brand },

  /* Segmented */
  segWrap: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    borderWidth: 0.5,
    borderColor: COLORS.brandBorder,
    borderRadius: scale(14),
    padding: scale(2),
    marginBottom: verticalScale(10),
  },
  segBtn: {
    flex: 1,
    height: verticalScale(32),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: scale(10),
  },
  segBtnActive: {
    backgroundColor: COLORS.pill,
    borderWidth: 1.5,
    borderColor: COLORS.brandBorder,
  },
  segTxt: { fontSize: moderateScale(13), fontWeight: "700", color: COLORS.sub },
  segTxtActive: { color: COLORS.text },
});
