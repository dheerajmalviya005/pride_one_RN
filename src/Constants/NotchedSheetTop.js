import React from "react";
import { View, StyleSheet } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";


export default function NotchedSheetTop({
  backdropColor = "#D9D9D9", 
  pillColor = "#FDAF17",
}) {
  const CUT = scale(22);
  const PILL_W = scale(120);
  const PILL_H = verticalScale(10);

  return (
    <View style={styles.wrap} pointerEvents="none">
      <View
        style={[
          styles.pill,
          { width: PILL_W, height: PILL_H, borderRadius: PILL_H / 2, backgroundColor: pillColor },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: verticalScale(24),
    justifyContent: "flex-start",
    alignItems: "center",
    marginBottom: verticalScale(8),
  },
  cut: {
    position: "absolute",
    top: verticalScale(12),
  },
  pill: {
    marginTop: verticalScale(4),
  },
});
