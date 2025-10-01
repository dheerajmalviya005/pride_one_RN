// PremiumPlanSheet.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Platform,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

const COLORS = {
  brand: "#FDAF17",
  brandDark: "#F19F00",
  text: "#101114",
  subText: "#9CA3AF",
  white: "#FFFFFF",
  border: "#FFE3B6",
  divider: "#E5E7EB",
  value: "#0B0C0E",
  chipText: "#101114",
};

const Row = ({ label, value, dim = false }) => (
  <View style={styles.row}>
    <Text style={[styles.rowLabel, dim && styles.rowLabelDim]}>{label}</Text>
    <Text style={[styles.rowValue, dim && styles.rowValueDim]}>{value}</Text>
  </View>
);

const Chip = ({ text, onPress }) => (
  <Pressable onPress={onPress} style={styles.chip}>
    <Text style={styles.chipText} numberOfLines={1}>
      {text}
    </Text>
  </Pressable>
);
export default function PremiumPlanSheet({
  title = "Premium Cash",
  tags = [
    "EQUITY CASH BUY",
    "EQUITY CASH SELL",
    "STOCK OPTION CALL BUY",
    "STOCK OPTION",
    "EQUITY CASH BUY",
    "EQUITY CASH SELL",
  ],
  specs = [
    { label: "CALLS", value: "85", dim: false },
    { label: "LOREM IPSUM", value: "$311.4", dim: false },
    { label: "EQUITY CASH BUY SELL", value: "$182.11", dim: true },
    { label: "EQUITY CASH BUY SELL", value: "$182.11", dim: true },
  ],
  onBuy = () => {},
  buyText = "Buy",
}) {
  return (
    <View style={styles.sheetShadowWrap}>
      <View style={styles.sheet}>
        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: verticalScale(20) }}
        >
          <Text style={styles.title}>Premium Cash</Text>

          <View style={styles.chipsWrap}>
            {tags.map((t, i) => (
              <Chip key={`${t}-${i}`} text={t} />
            ))}
          </View>

          <View style={styles.hr} />

          {specs.map((s, i) => (
            <View key={`row-${i}`}>
              <Row label={s.label} value={s.value} dim={!!s.dim} />
              {i !== specs.length - 1 ? <View style={styles.hr} /> : null}
            </View>
          ))}

          <Pressable onPress={onBuy} style={styles.buyBtn}>
            <Text style={styles.buyTxt}>{buyText}</Text>
          </Pressable>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheetShadowWrap: {
    paddingTop: verticalScale(8),
  },
  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: moderateScale(22),
    borderTopRightRadius: moderateScale(22),
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(16),
    // subtle card-like elevation
    ...Platform.select({
      android: { elevation: 6 },
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 6 },
      },
    }),
  },

  title: {
    fontSize: moderateScale(22),
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: verticalScale(10),
  },

  chipsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: scale(10),
    marginBottom: verticalScale(14),
  },
  chip: {
    borderWidth: 1.5,
    borderColor: COLORS.brand,
    paddingVertical: verticalScale(6),
    paddingHorizontal: scale(10),
    borderRadius: moderateScale(20),
    backgroundColor: COLORS.white,
  },
  chipText: {
    fontSize: moderateScale(11.5),
    fontWeight: "800",
    color: COLORS.chipText,
    letterSpacing: 0.2,
  },

  hr: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.divider,
    marginVertical: verticalScale(10),
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(5),
  },
  rowLabel: {
    flex: 1,
    fontSize: moderateScale(14.23),
    color: COLORS.subText,
    letterSpacing: 0.3,
    textTransform: "uppercase",
    fontWeight: "700",
  },
  rowLabelDim: {
    color: "#C7C9CD",
  },
  rowValue: {
    fontSize: moderateScale(16),
    color: COLORS.value,
    fontWeight: "900",
  },
  rowValueDim: {
    color: "#A0A3A8",
    fontWeight: "800",
  },

  buyBtn: {
    marginTop: verticalScale(18),
    alignSelf: "center",
    backgroundColor: COLORS.brand,
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(40),
    borderRadius: moderateScale(26),
    // full-width pill look while keeping margins
    width: "86%",
    alignItems: "center",
    justifyContent: "center",
  },
  buyTxt: {
    color: COLORS.white,
    fontWeight: "800",
    fontSize: moderateScale(14.5),
  },
});
