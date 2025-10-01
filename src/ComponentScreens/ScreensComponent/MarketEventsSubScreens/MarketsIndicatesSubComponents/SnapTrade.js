import React, { useMemo, useState, useCallback } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import { CandlestickChart } from "react-native-wagmi-charts";
import Feather from "react-native-vector-icons/Feather";
import Haptics from "react-native-haptic-feedback";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { runOnJS } from "react-native-reanimated";

const COLORS = {
  bg: "#FFFFFF",
  text: "#0F172A",
  sub: "#6B7280",
  up: "#16a34a",
  down: "#dc2626",
  brand: "#FDAF17",
  cardBorder: "#E5E7EB",
  chipBg: "#FFF5D9",
  axis: "#9CA3AF",
};

const makeSampleCandles = (n = 60) => {
  const start = Date.now() - 1000 * 60 * n;
  let price = 9450;
  const arr = [];
  for (let i = 0; i < n; i++) {
    const ts = start + i * 60 * 1000;
    const vol = Math.max(6, Math.random() * 60);
    const dir = Math.random() > 0.5 ? 1 : -1;
    const open = price;
    const close = open + dir * (Math.random() * 35);
    const high = Math.max(open, close) + Math.random() * vol;
    const low = Math.min(open, close) - Math.random() * vol;
    price = close;
    arr.push({ timestamp: ts, open, high, low, close });
  }
  return arr;
};

// (Fixed) dummy maker example (if you need it later)
const now = Date.now();
const STEP = 60 * 1000;
const RAW = [
  { o: 9460, h: 9490, l: 9435, c: 9475 },
  { o: 9475, h: 9485, l: 9440, c: 9450 },
  { o: 9450, h: 9460, l: 9415, c: 9420 },
  { o: 9420, h: 9445, l: 9400, c: 9440 },
  { o: 9440, h: 9468, l: 9430, c: 9460 },
  { o: 9460, h: 9495, l: 9445, c: 9482 },
  { o: 9482, h: 9500, l: 9470, c: 9491 },
  { o: 9491, h: 9502, l: 9465, c: 9469 },
  { o: 9469, h: 9478, l: 9438, c: 9444 },
  { o: 9444, h: 9452, l: 9412, c: 9426 },
  { o: 9426, h: 9458, l: 9419, c: 9450 },
  { o: 9450, h: 9470, l: 9436, c: 9441 },
  { o: 9441, h: 9462, l: 9422, c: 9430 },
  { o: 9430, h: 9445, l: 9405, c: 9411 },
  { o: 9411, h: 9432, l: 9398, c: 9424 },
];
const DUMMY_CANDLES = RAW.map((k, i, a) => ({
  timestamp: now - (a.length * STEP) + i * STEP,
  open: k.o, high: k.h, low: k.l, close: k.c,
}));

const tabs = ["NIFTY 50", "NIFTY BANK", "SENSEX"];

export default function SnapTrade() {
  const [activeTab, setActiveTab] = useState("NIFTY 50");

  // full series
  const [fullData, setFullData] = useState(() => makeSampleCandles(200));

  // window controls
  const MIN_SIZE = 20;
  const MAX_SIZE = Math.max(40, fullData.length);
  const [viewSize, setViewSize] = useState(70);
  const [viewStart, setViewStart] = useState(() =>
    Math.max(fullData.length - 70, 0)
  ); // start near the end (latest on right)

  // derive visible slice (this feeds the chart)
  const visibleData = useMemo(() => {
    const start = Math.max(0, Math.min(viewStart, Math.max(fullData.length - 1, 0)));
    const end = Math.min(start + viewSize, fullData.length);
    return fullData.slice(start, end);
  }, [fullData, viewStart, viewSize]);

  const last = visibleData[visibleData.length - 1];
  const first = visibleData[0];
  const price = last ? last.close : 0;
  const change = last && first ? price - first.close : 0;
  const changeClr = change >= 0 ? COLORS.up : COLORS.down;

  // y-axis domain & ticks based on visible window
  const mm = useMemo(() => {
    if (!visibleData.length) {
      return { minY: 0, maxY: 1, ticks: [1, 0.8, 0.6, 0.4, 0.2, 0] };
    }
    const lows = visibleData.map(d => d.low);
    const highs = visibleData.map(d => d.high);
    const min = Math.floor(Math.min(...lows) / 50) * 50;
    const max = Math.ceil(Math.max(...highs) / 50) * 50;
    const steps = 6;
    const ticks = Array.from({ length: steps + 1 }, (_, i) => min + ((max - min) * i) / steps).reverse();
    return { minY: min, maxY: max, ticks };
  }, [visibleData]);

  // layout width for pan scale
  const [chartWidth, setChartWidth] = useState(0);
  const onChartLayout = (e) => setChartWidth(e.nativeEvent.layout.width);

  // small util usable from worklet
  const clampW = (v, lo, hi) => {
    "worklet";
    return Math.max(lo, Math.min(hi, v));
  };

  // PAN: move the window left/right
  const pan = Gesture.Pan().onChange((e) => {
    if (!chartWidth || visibleData.length === 0) return;
    const pxPerCandle = chartWidth / viewSize;
    const deltaCandles = e.changeX / pxPerCandle;

    // NOTE: If direction feels inverted, flip the sign:
    // const nextStart = clampW(Math.round(viewStart + deltaCandles), 0, Math.max(fullData.length - viewSize, 0));
    const nextStart = clampW(
      Math.round(viewStart - deltaCandles),
      0,
      Math.max(fullData.length - viewSize, 0)
    );
    runOnJS(setViewStart)(nextStart);
  });

  // PINCH: zoom around the center (same visual center)
  const pinch = Gesture.Pinch().onChange((e) => {
    const scaledSize = Math.round(viewSize / e.scale);
    const nextSize = clampW(
      scaledSize,
      MIN_SIZE,
      Math.min(MAX_SIZE, fullData.length)
    );
    if (nextSize !== viewSize) {
      const center = viewStart + viewSize / 2;
      let nextStart = Math.round(center - nextSize / 2);
      nextStart = clampW(nextStart, 0, Math.max(fullData.length - nextSize, 0));
      runOnJS(setViewSize)(nextSize);
      runOnJS(setViewStart)(nextStart);
    }
  });

  const gestures = Gesture.Simultaneous(pan, pinch);

  const formatPriceWorklet = useCallback((val) => {
    "worklet";
    const v = (val && typeof val === "object" && "value" in val) ? val.value : val;
    if (v == null) return "--";
    const n = Number(v);
    if (isNaN(n)) return "--";
    return n.toFixed(2);
  }, []);

  const onTab = (t) => {
    Haptics.trigger("impactLight");
    setActiveTab(t);
    // load/replace series per tab; keeping same length so zoom/pan UX stays consistent
    const fresh = makeSampleCandles(200);
    setFullData(fresh);
    // reset window to latest
    setViewSize(70);
    setViewStart(Math.max(fresh.length - 70, 0));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.root}>
        {/* Toolbar */}
        <View style={styles.toolbar}>
          <View style={styles.leftTools}>
            <Text style={styles.title}>{activeTab}</Text>
            <Text style={styles.price}>
              {Number(price ?? 0).toFixed(2)}{" "}
              <Text style={[styles.delta, { color: changeClr }]}>
                {change >= 0 ? "▲" : "▼"} {Math.abs(Number(change ?? 0)).toFixed(1)}
              </Text>
            </Text>
          </View>

          <View style={styles.rightTools}>
            <Chip text={`${viewSize}c`} />
            <Feather name="bar-chart-2" size={moderateScale(18)} color={COLORS.text} style={styles.icon} />
            <Text style={styles.fx}>FX</Text>
            <Feather name="rotate-cw" size={moderateScale(18)} color={COLORS.text} style={styles.icon} />
            <Feather name="sliders" size={moderateScale(18)} color={COLORS.text} style={styles.icon} />
            <Feather name="settings" size={moderateScale(18)} color={COLORS.text} style={styles.icon} />
          </View>
        </View>

        {/* Chart */}
        <View style={styles.chartWrap}>
          <CandlestickChart.Provider data={visibleData}>
            <GestureDetector gesture={gestures}>
              <Animated.View onLayout={onChartLayout}>
                <View style={styles.chartRow}>
                  <View style={styles.chartCol}>
                    <CandlestickChart height={verticalScale(360)} domain={{ min: mm.minY, max: mm.maxY }}>
                      <CandlestickChart.Candles />
                      <CandlestickChart.Crosshair>
                        <CandlestickChart.Tooltip />
                      </CandlestickChart.Crosshair>
                    </CandlestickChart>
                  </View>

                  <View style={styles.axisCol}>
                    <ScrollView scrollEnabled={false} contentContainerStyle={styles.axisScroll}>
                      {mm.ticks.map((v) => (
                        <Text key={v} style={styles.axisLabel}>
                          {v.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </Text>
                      ))}
                    </ScrollView>
                  </View>
                </View>
              </Animated.View>
            </GestureDetector>

            <View style={styles.infoRow}>
              <Text style={styles.infoText}>
                {(() => {
                  const ts = visibleData?.[visibleData.length - 1]?.timestamp ?? Date.now();
                  const d = new Date(ts);
                  const pad = (n) => (n < 10 ? `0${n}` : `${n}`);
                  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
                })()}
              </Text>
              <CandlestickChart.PriceText
                format={formatPriceWorklet}
                style={[styles.infoText, { textAlign: "right" }]}
              />
            </View>
          </CandlestickChart.Provider>
        </View>

        {/* Meta */}
        <View style={styles.bottomMeta}>
          <TouchableOpacity style={styles.metaLeft}>
            <Text style={styles.metaLabel}>Date Range</Text>
            <Feather name="chevron-down" size={moderateScale(16)} color={COLORS.sub} />
          </TouchableOpacity>
          <Text style={styles.metaCenter}>17:43:05 (UTC +5:30)</Text>
          <Text style={styles.metaRight}>% log <Text style={{ color: COLORS.sub }}>AUTO</Text></Text>
        </View>

        {/* Tabs */}
        <View style={styles.tabsRow}>
          {tabs.map((t) => {
            const active = t === activeTab;
            return (
              <TouchableOpacity
                key={t}
                style={[styles.tabBtn, active && styles.tabBtnActive]}
                onPress={() => onTab(t)}
                activeOpacity={0.8}
              >
                <Text style={[styles.tabTxt, active && styles.tabTxtActive]}>{t}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* FAB */}
        <TouchableOpacity style={styles.fab} onPress={() => Haptics.trigger("impactMedium")}>
          <Feather name="plus" size={moderateScale(22)} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function Chip({ text }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipTxt}>{text}</Text>
    </View>
  );
}

/** STYLES */
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  root: { flex: 1, paddingHorizontal: scale(10), paddingTop: verticalScale(80) },

  toolbar: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    marginBottom: verticalScale(6),
  },
  leftTools: { flexDirection: "column" },
  rightTools: { flexDirection: "row", alignItems: "center" },

  title: { fontSize: moderateScale(14), fontWeight: "700", color: COLORS.text },
  price: { marginTop: verticalScale(2), fontSize: moderateScale(12), color: COLORS.text },
  delta: { fontWeight: "600" },

  icon: { marginLeft: scale(10) },
  fx: { marginLeft: scale(10), fontWeight: "700", color: COLORS.text },

  chip: {
    paddingHorizontal: scale(8), paddingVertical: verticalScale(4),
    backgroundColor: COLORS.chipBg, borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.brand, borderRadius: moderateScale(8), marginRight: scale(8),
  },
  chipTxt: { color: COLORS.text, fontSize: moderateScale(11), fontWeight: "600" },

  chartWrap: { overflow: "hidden", marginTop: verticalScale(6) },
  chartRow: { flexDirection: "row", alignItems: "stretch", flexWrap: "nowrap" },
  chartCol: { flex: 1, overflow: "hidden" },

  axisCol: {
    width: scale(56),
    paddingVertical: verticalScale(6),
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  axisScroll: {
    justifyContent: "space-between",
    height: verticalScale(360),
    paddingVertical: verticalScale(2),
  },

  axisLabel: { textAlign: "right", color: COLORS.axis, fontSize: moderateScale(10), paddingRight: scale(6) },

  infoRow: {
    flexDirection: "row", justifyContent: "space-between",
    paddingHorizontal: scale(8), paddingVertical: verticalScale(6),
    borderTopWidth: 1, borderTopColor: COLORS.cardBorder, backgroundColor: "#fff",
  },
  infoText: { fontSize: moderateScale(11), color: COLORS.text },

  bottomMeta: {
    marginTop: verticalScale(10),
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
  },
  metaLeft: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: scale(8), paddingVertical: verticalScale(4),
    borderRadius: moderateScale(8), backgroundColor: "#F9FAFB",
    borderWidth: 1, borderColor: COLORS.cardBorder,
  },
  metaLabel: { color: COLORS.sub, fontSize: moderateScale(11), marginRight: scale(4) },
  metaCenter: { color: COLORS.sub, fontSize: moderateScale(11) },
  metaRight: { color: COLORS.text, fontSize: moderateScale(11), fontWeight: "600" },

  tabsRow: {
    flexDirection: "row", alignItems: "center",
    marginTop: verticalScale(12), borderRadius: moderateScale(8),
    backgroundColor: COLORS.chipBg, borderWidth: 1, borderColor: COLORS.cardBorder,
    paddingVertical: verticalScale(4), paddingHorizontal: scale(6),
    justifyContent: "space-between",
  },
  tabBtn: {
    flex: 1, marginHorizontal: scale(4),
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(10), alignItems: "center",
  },
  tabBtnActive: { backgroundColor: "#fff", borderWidth: 1, borderColor: COLORS.brand },
  tabTxt: { fontSize: moderateScale(12), color: COLORS.text, fontWeight: "600" },
  tabTxtActive: { color: COLORS.text },

  fab: {
    position: "absolute", right: scale(10), bottom: verticalScale(14),
    width: scale(40), height: scale(40), borderRadius: moderateScale(20),
    alignItems: "center", justifyContent: "center", backgroundColor: COLORS.brand,
    shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 }, elevation: 5,
  },
});
