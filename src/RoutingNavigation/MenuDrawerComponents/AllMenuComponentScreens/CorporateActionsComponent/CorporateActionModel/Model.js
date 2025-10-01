// ./CorporateActionModel/Model.js
import React, { useEffect, useRef } from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  Image,
  Dimensions,
  TouchableWithoutFeedback,
  Animated,
  Easing,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LineChart } from "react-native-chart-kit";

const C = {
  brand: "#FDBD2E",
  text: "#0E1116",
  sub: "#8B9099",
  white: "#FFFFFF",
  card: "#FFFFFF",
  line: "#EAECEF",
  green: "#22C55E",
  greenPillBg: "#E8F7ED",
  grayBg: "#F6F7F9",
};

const SCREEN_H = Dimensions.get("window").height;

const Sparkline = ({ data = [], width = scale(300), height = verticalScale(90) }) => (
  <LineChart
    data={{ labels: data.map((_, i) => String(i + 1)), datasets: [{ data }] }}
    width={width}
    height={height}
    withDots={false}
    withInnerLines={false}
    withOuterLines={false}
    withVerticalLabels={false}
    withHorizontalLabels={false}
    withVerticalLines={false}
    withHorizontalLines={false}
    withShadow
    bezier
    chartConfig={{
      backgroundColor: "transparent",
      backgroundGradientFrom: "transparent",
      backgroundGradientTo: "transparent",
      color: () => C.green,
      labelColor: () => "transparent",
      propsForBackgroundLines: { stroke: "transparent" },
      fillShadowGradientFrom: "#45B26B",
      fillShadowGradientFromOpacity: 0.35,
      fillShadowGradientTo: "#45B26B00",
      fillShadowGradientToOpacity: 0,
      fillShadowGradientOpacity: 1,
    }}
    style={{ backgroundColor: "transparent", alignSelf: "flex-start" }}
  />
);

const Row = ({ left, right, green, bold }) => (
  <View style={styles.row}>
    <Text style={styles.rowLeft}>{left}</Text>
    <Text
      style={[
        styles.rowRight,
        bold && { fontWeight: "700", color: C.text },
        green && { color: C.green, fontWeight: "700" },
      ]}
    >
      {right}
    </Text>
  </View>
);

const FALLBACK = {
  logo: "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png",
  name: "TSLA",
  sub: "Tesla Motors",
  value: "$910,890",
  gainAbs: "$175.8",
  gainPct: "+1.89%",
  qty: "1",
  avgPrice: "$221",
  arr: "+311.4%",
  dayPL: "$182.11",
  current: "$21.98",
  totalPL: "+311.4%",
  series: [7.8, 8.6, 8.3, 8.9, 8.7, 9.4, 10.2, 9.7, 11.8, 7.5],
};

export default function ActionModel({ visible, onClose, data }) {
  const DATA = { ...FALLBACK, ...(data || {}) };

  const anim = useRef(new Animated.Value(0)).current; 

  useEffect(() => {
    if (visible) {
      Animated.timing(anim, {
        toValue: 1,
        duration: 240,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    } else {
      anim.setValue(0);
    }
  }, [visible, anim]);

  const handleClose = () => {
    Animated.timing(anim, {
      toValue: 0,
      duration: 200,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => finished && onClose?.());
  };

  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [SCREEN_H, 0], 
  });

  const backdropOpacity = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.35],
  });

  return (
    <Modal
      visible={!!visible}
      animationType="none"    
      transparent
      onRequestClose={handleClose}
    >
      <Animated.View style={[styles.overlay, { opacity: backdropOpacity }]}>
        <TouchableWithoutFeedback onPress={handleClose}>
          <View style={StyleSheet.absoluteFill} />
        </TouchableWithoutFeedback>
      </Animated.View>

      <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
        <Pressable onPress={handleClose} style={styles.closeBtn}>
          <Ionicons name="close" size={moderateScale(18)} color={C.text} />
        </Pressable>

        <View style={styles.notch} />

        <View style={styles.headRow}>
          <View style={styles.logoWrap}>
            <Image
              source={typeof DATA.logo === "number" ? DATA.logo : { uri: String(DATA.logo) }}
              style={{ width: "70%", height: "70%", resizeMode: "contain" }}
            />
          </View>
          <View>
            <Text style={styles.title}>{DATA.name}</Text>
            <Text style={styles.subtitle}>{DATA.sub}</Text>
          </View>
        </View>

        <View style={styles.valueRow}>
          <Text style={styles.bigValue}>{DATA.value}</Text>
          <View style={styles.pill}>
            <Ionicons name="trending-up" size={moderateScale(12)} color={C.green} />
            <Text style={styles.pillTxt}>
              {DATA.gainAbs} ({DATA.gainPct})
            </Text>
          </View>
        </View>

        <Sparkline data={DATA.series} />

        <View style={styles.divider} />
        <Row left="QTY" right={DATA.qty} bold />
        <View style={styles.hr} />
        <Row left="AVERAGE PRICE PAID" right={DATA.avgPrice} />
        <View style={styles.hr} />
        <Row left="ANNUALISED RATE OF RETURN" right={DATA.arr} green />
        <View style={styles.hr} />
        <Row left="DAY P&L" right={DATA.dayPL} />

        <View style={styles.bottomBox}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bottomLabel}>CURRENT</Text>
            <Text style={styles.bottomValue}>{DATA.current}</Text>
          </View>
          <View style={styles.vline} />
          <View style={{ flex: 1, alignItems: "flex-end" }}>
            <Text style={styles.bottomLabel}>TOTAL P&L</Text>
            <Text style={[styles.bottomValue, { color: C.green }]}>{DATA.totalPL}</Text>
          </View>
        </View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "black",
  },

  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,                      
    backgroundColor: C.white,
    borderTopLeftRadius: moderateScale(22),
    borderTopRightRadius: moderateScale(22),
    padding: scale(16),
    paddingTop: verticalScale(18),
    maxHeight: SCREEN_H * 0.92,
  },

  notch: {
    position: "absolute",
    top: -verticalScale(6),
    alignSelf: "center",
    width: scale(72),
    height: verticalScale(12),
    backgroundColor: C.brand,
    borderTopLeftRadius: moderateScale(10),
    borderTopRightRadius: moderateScale(10),
    borderBottomLeftRadius: moderateScale(6),
    borderBottomRightRadius: moderateScale(6),
  },
  closeBtn: { position: "absolute", right: scale(8), top: scale(8), padding: scale(6), zIndex: 10 },

  headRow: { flexDirection: "row", alignItems: "center", marginBottom: verticalScale(10) },
  logoWrap: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(10),
    backgroundColor: "#FDE6E6",
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(10),
  },
  title: { fontSize: moderateScale(14), fontWeight: "800", color: C.text, letterSpacing: 0.2 },
  subtitle: { marginTop: verticalScale(2), fontSize: moderateScale(11), color: C.sub },
  valueRow: { flexDirection: "row", alignItems: "center", marginTop: verticalScale(6), marginBottom: verticalScale(6) },
  bigValue: { flex: 1, fontSize: moderateScale(24), fontWeight: "900", color: C.text },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: C.greenPillBg,
    borderRadius: moderateScale(14),
    paddingVertical: verticalScale(4),
    paddingHorizontal: scale(8),
    gap: scale(4),
  },
  pillTxt: { fontSize: moderateScale(11), color: C.green, fontWeight: "700" },
  divider: { height: 1, backgroundColor: C.line, marginTop: verticalScale(6), marginBottom: verticalScale(2) },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: verticalScale(10) },
  rowLeft: { flex: 1, fontSize: moderateScale(11), color: C.sub, letterSpacing: 0.4 },
  rowRight: { fontSize: moderateScale(12), color: "#1F2329" },
  hr: { height: 1, backgroundColor: C.line },
  bottomBox: {
    marginTop: verticalScale(12),
    backgroundColor: C.grayBg,
    borderRadius: moderateScale(14),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(12),
    flexDirection: "row",
    alignItems: "center",
  },
  bottomLabel: { fontSize: moderateScale(11), color: C.sub, marginBottom: verticalScale(6) },
  bottomValue: { fontSize: moderateScale(14), color: C.text, fontWeight: "800" },
  vline: { width: 1, height: "100%", backgroundColor: "#E5E7EB", marginHorizontal: scale(12) },
});
