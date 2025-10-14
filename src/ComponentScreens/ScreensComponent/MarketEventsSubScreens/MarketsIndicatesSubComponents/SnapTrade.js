import React, { useMemo, useState, useCallback, useRef, useEffect } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Platform, PermissionsAndroid, Alert
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import { CandlestickChart } from "react-native-wagmi-charts";
import Feather from "react-native-vector-icons/Feather";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import Haptics from "react-native-haptic-feedback";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { runOnJS } from "react-native-reanimated";
import ViewShot from "react-native-view-shot";
import CameraRoll from "@react-native-camera-roll/camera-roll";
import { useToast } from '../../../../Constants/ToastProvider'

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

const tabs = ["NIFTY 50", "NIFTY BANK", "SENSEX"];

const DESIRED_CANDLE_PX = 10;

const Divider = () => <View style={styles.divider} />;

const Hit = { top: 6, bottom: 6, left: 6, right: 6 };

export default function SnapTrade({
  timeframe = "1m",
  preset = "Default",
  onTimeframePress,
  onCandlesPress,
  onFxPress,
  onGridPress,
  onUndo,
  onRedo,
  onPresetPress,
  onSettings,
  onCamera,
}) {
  const [activeTab, setActiveTab] = useState("NIFTY 50");
  const [fullData, setFullData] = useState(() => makeSampleCandles(200));
  const shotRef = useRef(null);
  const { showToast } = useToast();

  const MIN_SIZE = 10;
  const MAX_SIZE = Math.max(40, fullData.length);

  const INITIAL_WINDOW = 20;
  const [viewSize, setViewSize] = useState(INITIAL_WINDOW);
  const [viewStart, setViewStart] = useState(() =>
    Math.max(fullData.length - INITIAL_WINDOW, 0)
  );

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

  const [chartWidth, setChartWidth] = useState(0);
  const onChartLayout = (e) => setChartWidth(e.nativeEvent.layout.width);

  const clampJS = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const clampW = (v, lo, hi) => {
    "worklet";
    return Math.max(lo, Math.min(hi, v));
  };

  const atRightEdge = useMemo(() => {
    return viewStart >= Math.max(fullData.length - viewSize, 0);
  }, [viewStart, viewSize, fullData.length]);

  const didSetInitial = useRef(false);
  useEffect(() => {
    if (!chartWidth || didSetInitial.current) return;
    const maxAllowed = Math.min(MAX_SIZE, fullData.length);
    const desired = clampJS(Math.round(chartWidth / DESIRED_CANDLE_PX), MIN_SIZE, maxAllowed);
    setViewSize(desired);
    setViewStart(Math.max(fullData.length - desired, 0));
    didSetInitial.current = true;
  }, [chartWidth, fullData.length]);

  useEffect(() => {
    if (atRightEdge) {
      const nextStart = Math.max(fullData.length - viewSize, 0);
      if (nextStart !== viewStart) setViewStart(nextStart);
    }
  }, [fullData.length]);


  const pan = Gesture.Pan().onChange((e) => {
    if (!chartWidth || visibleData.length === 0) return;
    const pxPerCandle = chartWidth / Math.max(viewSize, 1);
    const deltaCandles = e.changeX / pxPerCandle;
    const nextStart = clampW(
      Math.round(viewStart - deltaCandles),
      0,
      Math.max(fullData.length - viewSize, 0)
    );
    runOnJS(setViewStart)(nextStart);
  });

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

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      const next = clampJS(Math.round(viewSize * 0.85), MIN_SIZE, Math.min(MAX_SIZE, fullData.length));
      if (next !== viewSize) {
        const center = viewStart + viewSize / 2;
        let nextStart = Math.round(center - next / 2);
        nextStart = clampJS(nextStart, 0, Math.max(fullData.length - next, 0));
        runOnJS(setViewSize)(next);
        runOnJS(setViewStart)(nextStart);
      }
    });

  const gestures = Gesture.Simultaneous(pan, pinch, doubleTap);

  const zoomStartRef = useRef({ startSize: viewSize });
  const axisZoom = Gesture.Pan()
    .onBegin(() => {
      zoomStartRef.current = { startSize: viewSize };
    })
    .onChange((e) => {
      const factor = 1 + (e.translationY * 0.005);
      let next = Math.round(zoomStartRef.current.startSize * factor);
      next = clampW(next, MIN_SIZE, Math.min(MAX_SIZE, fullData.length));
      if (next !== viewSize) {
        const center = viewStart + viewSize / 2;
        let nextStart = Math.round(center - next / 2);
        nextStart = clampW(nextStart, 0, Math.max(fullData.length - next, 0));
        runOnJS(setViewSize)(next);
        runOnJS(setViewStart)(nextStart);
      }
    });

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
    const fresh = makeSampleCandles(200);
    setFullData(fresh);

    if (chartWidth) {
      const maxAllowed = Math.min(MAX_SIZE, fresh.length);
      const desired = clampJS(Math.round(chartWidth / DESIRED_CANDLE_PX), MIN_SIZE, maxAllowed);
      setViewSize(desired);
      setViewStart(Math.max(fresh.length - desired, 0));
    } else {
      setViewSize(INITIAL_WINDOW);
      setViewStart(Math.max(fresh.length - INITIAL_WINDOW, 0));
    }
  };


  const requestAndroidPermission = async () => {
    if (Platform.OS !== "android") return true;

    if (Platform.Version >= 33) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }

    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  };

  const captureAndSave = async () => {
    try {
      Haptics.trigger("impactMedium");

      const ok = await requestAndroidPermission();
      if (!ok) {
        showToast({
          type: "warn",
          title: "Permission required",
          message: "Storage/Photos permission is needed to save screenshots.",
          duration: 3500,
        });
        return;
      }

      const uri = await shotRef.current.capture?.();
      if (!uri) throw new Error("Capture failed");

      await CameraRoll.save(uri, { type: "photo", album: "SnapTrade" });

      showToast({
        type: "success",
        title: "Saved",
        message: "Chart screenshot saved to your Photos.",
        duration: 3000,
      });
    } catch (err) {
      console.warn("capture save error:", err);
      showToast({
        type: "error",
        title: "Error",
        message: "Unable to save screenshot. Please try again.",
        duration: 4000,
      });
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.root}
        ref={shotRef}
        options={{ format: "png", quality: 1 }}
      >
        <View style={styles.wrap}>
          <TouchableOpacity hitSlop={Hit} onPress={onTimeframePress}>
            <Text style={styles.timeTxt}>{timeframe}</Text>
          </TouchableOpacity>

          <Divider />

          <TouchableOpacity hitSlop={Hit} onPress={onCandlesPress} style={styles.iconBtn}>
            <MaterialIcons
              name="candlestick-chart"
              size={moderateScale(18)}
              color={COLORS.icon}
            />
          </TouchableOpacity>

          <Divider />

          <TouchableOpacity hitSlop={Hit} onPress={onFxPress}>
            <Text style={styles.fxTxt}>FX</Text>
          </TouchableOpacity>

          <TouchableOpacity hitSlop={Hit} onPress={onGridPress} style={styles.iconBtn}>
            <Ionicons name="grid-outline" size={moderateScale(18)} color={COLORS.icon} />
          </TouchableOpacity>

          <Divider />

          <TouchableOpacity hitSlop={Hit} onPress={onUndo} style={styles.iconBtn}>
            <Feather name="corner-up-left" size={moderateScale(18)} color={COLORS.icon} />
          </TouchableOpacity>
          <TouchableOpacity hitSlop={Hit} onPress={onRedo} style={styles.iconBtn}>
            <Feather name="corner-up-right" size={moderateScale(18)} color={COLORS.icon} />
          </TouchableOpacity>

          <TouchableOpacity hitSlop={Hit} onPress={onPresetPress} style={styles.presetBtn}>
            <Text style={styles.presetTxt}>{preset}</Text>
            <Feather name="chevron-down" size={moderateScale(16)} color={COLORS.sub} />
          </TouchableOpacity>

          <Divider />

          <TouchableOpacity hitSlop={Hit} onPress={onSettings} style={styles.iconBtn}>
            <Feather name="settings" size={moderateScale(18)} color={COLORS.icon} />
          </TouchableOpacity>
          <TouchableOpacity hitSlop={Hit} onPress={captureAndSave} style={styles.iconBtn}>
            <Feather name="camera" size={moderateScale(18)} color={COLORS.icon} />
          </TouchableOpacity>

        </View>
        <View style={styles.leftTools}>
          <Text style={styles.title}>{activeTab}</Text>
          <Text style={styles.price}>
            {Number(price ?? 0).toFixed(2)}{" "}
            <Text style={[styles.delta, { color: changeClr }]}>
              {change >= 0 ? "▲" : "▼"} {Math.abs(Number(change ?? 0)).toFixed(1)}
            </Text>
          </Text>
        </View>

        <View style={styles.chartWrap}>
          <CandlestickChart.Provider data={visibleData}>
            <GestureDetector gesture={Gesture.Simultaneous(pan, pinch, doubleTap)}>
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

                  {/* Axis column with vertical-drag zoom */}
                  <GestureDetector gesture={axisZoom}>
                    <View style={styles.axisCol}>
                      <ScrollView scrollEnabled={false} contentContainerStyle={styles.axisScroll}>
                        {mm.ticks.map((v) => (
                          <Text key={v} style={styles.axisLabel}>
                            {v.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </Text>
                        ))}
                      </ScrollView>
                    </View>
                  </GestureDetector>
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

        <View style={styles.bottomMeta}>
          <TouchableOpacity style={styles.metaLeft}>
            <Text style={styles.metaLabel}>Date Range</Text>
            <Feather name="chevron-down" size={moderateScale(16)} color={COLORS.sub} />
          </TouchableOpacity>
          <Text style={styles.metaCenter}>17:43:05 (UTC +5:30)</Text>
          <Text style={styles.metaRight}>% log <Text style={{ color: COLORS.sub }}>AUTO</Text></Text>
        </View>

        <View style={styles.actionsRow}>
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

            <View style={styles.tabBtn}>
              <TouchableOpacity
                onPress={() => Haptics.trigger("impactMedium")}
                activeOpacity={0.8}
                style={styles.fabTab}
              >
                <Feather name="plus" size={moderateScale(18)} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  root: { flex: 1, paddingHorizontal: scale(10), paddingTop: verticalScale(80) },

  wrap: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    backgroundColor: COLORS.bg,
    marginBottom: 20
  },
  timeTxt: {
    fontSize: moderateScale(13),
    color: COLORS.text,
    fontWeight: "600",
  },
  divider: {
    width: scale(2),
    height: verticalScale(20),
    backgroundColor: COLORS.brand,
    borderRadius: 2,
    marginHorizontal: scale(8),
  },
  iconBtn: { marginHorizontal: scale(3) },
  fxTxt: {
    fontSize: moderateScale(14),
    fontWeight: "700",
    color: COLORS.text,
    marginRight: scale(8),
  },
  presetBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: scale(8),
    marginRight: scale(6),
    paddingHorizontal: scale(6),
    paddingVertical: verticalScale(2),
    borderRadius: 8,
  },
  presetTxt: {
    fontSize: moderateScale(13),
    color: COLORS.text,
    marginRight: scale(4),
    fontWeight: "600",
  },
  title: { fontSize: moderateScale(14), fontWeight: "700", color: COLORS.text },
  price: { marginTop: verticalScale(2), fontSize: moderateScale(12), color: COLORS.text },
  delta: { fontWeight: "600" },




  chartWrap: { overflow: "hidden", marginTop: verticalScale(6) },
  chartRow: { flexDirection: "row", alignItems: "stretch", flexWrap: "nowrap" },
  chartCol: { flex: 1, overflow: "hidden" },

  axisCol: {
    width: scale(56),
    paddingVertical: verticalScale(6),
    justifyContent: "space-between",
    alignItems: "flex-end",
    backgroundColor: "#FFFFFF",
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

  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(12),
  },

  tabsRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",

  },

  tabBtn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(8),
    marginHorizontal: scale(4),
    borderRadius: moderateScale(10),
  },

  tabBtnActive: {
    backgroundColor: "#FDAF17",
  },

  tabTxt: {
    fontSize: moderateScale(12),
    color: COLORS.text,
    fontWeight: "600",
  },
  tabTxtActive: { color: "#fff" },

  fabTab: {
    width: scale(36),
    height: scale(36),
    borderRadius: moderateScale(18),
    backgroundColor: COLORS.brand,
    alignItems: "center",
    justifyContent: "center",

  },

});
