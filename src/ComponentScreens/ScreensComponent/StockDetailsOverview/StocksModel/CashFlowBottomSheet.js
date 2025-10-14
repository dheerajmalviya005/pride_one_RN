// CashFlowBottomSheet.jsx
import React, { useEffect, useRef, useState } from "react";
import {
  View, Text, StyleSheet, Animated, PanResponder, Pressable, FlatList,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

const COLORS = {
  dim: "rgba(0,0,0,0.45)",
  card: "#FFFFFF",
  text: "#1F2937",
  sub: "#4B5563",
  brand: "#FDAF17",
  border: "#FFC766",       // orange border
  headBg: "#FFF3D6",
  neg: "#E53935",
};

const SAMPLE = [
  { id: "1", label: "Net Income/ Starting Line", value: 48797.0 },
  { id: "2", label: "Depreciation/ Depletion", value: 5242.0 },
  { id: "3", label: "Non- Cash Items", value: 13814.0 },
  { id: "4", label: "Changesin Working Capital", value: -18945 },
  { id: "5", label: "Cashfrom Operating Activities", value: 48908.0 },
  { id: "6", label: "Capital Expenditures", value: -5000 },
  { id: "7", label: "Other Investing Cash Flow Items Total", value: 2682.0 },
  { id: "8", label: "Cashfrom Investing Activities", value: 2318.0 },
  { id: "9", label: "Financing Cash Flow Items", value: 910.0 },
];

export default function CashFlowBottomSheet({
  visible = false,
  data = SAMPLE,
  onClose = () => {},
}) {
  const H = verticalScale(520);
  const translateY = useRef(new Animated.Value(H)).current;
  const [open, setOpen] = useState(visible);

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, g) => translateY.setValue(Math.max(0, g.dy)),
      onPanResponderRelease: (_, g) => {
        if (g.dy > 120 || g.vy > 0.9) close();
        else Animated.spring(translateY, { toValue: 0, bounciness: 0, useNativeDriver: true }).start();
      },
    })
  ).current;

  useEffect(() => {
    if (visible) {
      setOpen(true);
      translateY.setValue(H);
      Animated.timing(translateY, { toValue: 0, duration: 220, useNativeDriver: true }).start();
    } else {
      close();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const close = () =>
    Animated.timing(translateY, { toValue: H, duration: 200, useNativeDriver: true }).start(() => {
      setOpen(false);
      onClose();
    });

  if (!open) return null;

  const renderItem = ({ item }) => {
    const isNeg = item.value < 0;
    return (
      <>
        <View style={styles.row}>
          <Text style={styles.label} numberOfLines={2}>{item.label}</Text>
          <Text style={[styles.value, { color: isNeg ? COLORS.neg : COLORS.brand }]}>
            {format(item.value)}
          </Text>
        </View>
        <View style={styles.sep} />
      </>
    );
  };

  return (
    <View style={StyleSheet.absoluteFill}>
      <Pressable style={styles.dim} onPress={close} />

      <Animated.View style={[styles.sheet, { height: H, transform: [{ translateY }] }]}>
        {/* grabber */}
        <View style={styles.grabberWrap} {...pan.panHandlers}>
          <View style={styles.grabber} />
        </View>

        {/* card */}
        <View style={styles.card}>
          {/* header */}
          <View style={styles.header}>
            <Text style={styles.hLeft}>Description</Text>
            <Text style={styles.hRight}>Value</Text>
          </View>

          <FlatList
            data={data}
            keyExtractor={(i) => i.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: verticalScale(12) }}
          />
        </View>
      </Animated.View>
    </View>
  );
}

const format = (n) =>
  Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    .replace(/^/, n < 0 ? "-" : "");

const styles = StyleSheet.create({
  dim: { ...StyleSheet.absoluteFillObject, backgroundColor: COLORS.dim },

  sheet: { position: "absolute", left: scale(6), right: scale(6), bottom: verticalScale(6) },

  grabberWrap: { alignItems: "center", marginBottom: verticalScale(6) },
  grabber: {
    width: scale(68),
    height: verticalScale(10),
    borderRadius: moderateScale(8),
    backgroundColor: COLORS.brand,
  },

  card: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: moderateScale(22),
    borderWidth: 2,                     // thick orange border
    borderColor: COLORS.border,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -2 },
    elevation: 8,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.headBg,
    paddingVertical: verticalScale(10),
    borderBottomWidth: 2,
    borderColor: COLORS.border,
  },
  hLeft: {
    flex: 1.45,
    paddingLeft: scale(12),
    color: COLORS.brand,
    fontWeight: "900",
    fontSize: moderateScale(16),
  },
  hRight: {
    flex: 0.8,
    paddingRight: scale(12),
    textAlign: "right",
    color: COLORS.brand,
    fontWeight: "900",
    fontSize: moderateScale(16),
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(12),
    paddingLeft: scale(12),
    paddingRight: scale(12),
    backgroundColor: COLORS.card,
  },
  label: { flex: 1.45, color: COLORS.text, fontSize: moderateScale(13), fontWeight: "700" },
  value: { flex: 0.8, textAlign: "right", fontSize: moderateScale(13), fontWeight: "800" },

  sep: {
    height: 2,                           // orange thin lines
    backgroundColor: COLORS.border,
    marginLeft: scale(12),
    marginRight: scale(12),
  },
});
