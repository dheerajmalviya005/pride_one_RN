import { useState, useMemo, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Ionicons from "react-native-vector-icons/Ionicons";
import Feather from "react-native-vector-icons/Feather";
import { LineChart } from "react-native-chart-kit";
import { Text as SvgText, Rect, Line } from "react-native-svg";
import GradientWrapper from "../../../../Constants/GradientWrapper";
import Header from '../../../../Constants/HeaderReusble'
import { Filter } from '../../MenuIcons'
import Tesla from '../../../../AssetsComponent/Tesla - png.png'
import ActionModel from './CorporateActionModel/Model'

const COLORS = {
  brand: "#FDAF17",
  brandSoft: "#FFF5D9",
  border: "#FFEBB8",
  text: "#101114",
  subText: "#6B6E75",
  white: "#FFFFFF",
  green: "#58BD7D",
  greenSoft: "#E8F7ED",
  cardBorder: "#EFEFEF",
};

const TABS = [
  { id: "ann", label: "Announcements", icon: "newspaper-outline" },
  { id: "board", label: "Board Meetings", icon: "gift-outline" },
  { id: "agm", label: "Board Meet", icon: "calendar-outline" },
];

const DATA = [
  {
    id: "1",
    company: "Wipro",
    logo: Tesla,
    title: "Announcement Under Regulations",
    date: "5 September 2025",
    time: "3:23 PM",
    change: 17.8,
    series: [8, 9, 8.6, 9.2, 9.1, 9.4, 10.1, 9.9, 11.3, 7.4],
  },
  { id: "2", company: "Wipro", logo: Tesla, title: "Announcement Under Regulations", date: "5 September 2025", time: "3:23 PM", change: 17.8, series: [7.5, 8.2, 8.1, 8.6, 9.1, 9.8, 10.2, 9.4, 10.8, 7.2] },
];
function Sparkline({ data = [], width = scale(340), height = verticalScale(90) }) {
  const [tip, setTip] = useState(null);
  const pad = 6;

  const { min, max, segW } = useMemo(() => {
    if (!data?.length) return { min: 0, max: 1, segW: width - pad * 2 };
    const _min = Math.min(...data);
    const _max = Math.max(...data);
    const _segW =
      data.length > 1 ? (width - pad * 2) / (data.length - 1) : width - pad * 2;
    return { min: _min, max: _max, segW: _segW };
  }, [data, width]);

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  const xyForIndex = useCallback(
    (idx) => {
      const x = pad + idx * segW;
      const rng = max - min || 1;
      const val = data[idx];
      const y = pad + (1 - (val - min) / rng) * (height - pad * 2);
      return { x, y, val };
    },
    [segW, min, max, height, data]
  );

  const updateFromX = useCallback(
    (touchX) => {
      if (!data?.length) return;
      const x = clamp(touchX, 0, width);
      const idx = clamp(Math.round((x - pad) / (segW || 1)), 0, data.length - 1);
      const { x: px, y: py, val } = xyForIndex(idx);
      setTip({ value: val, x: px, y: py, index: idx });
    },
    [data, width, segW, xyForIndex]
  );

  if (!data?.length) return null;

  return (
    <View style={{ width, height }}>
      <LineChart
        data={{ labels: data.map((_, i) => String(i + 1)), datasets: [{ data, color: () => "#58BD7D" }] }}
        width={width}
        height={height}
        withDots={false}
        withInnerLines={true}
        withOuterLines={true}
        withVerticalLabels={false}
        withHorizontalLabels={true}
        withVerticalLines={false}
        withHorizontalLines={false}
        withShadow={true}
        bezier
        chartConfig={{
          backgroundColor: "transparent",
          backgroundGradientFrom: "transparent",
          backgroundGradientTo: "transparent",
          backgroundGradientFromOpacity: 0,
          backgroundGradientToOpacity: 0,
          decimalPlaces: 2,
          color: (o = 1) => `#58BD7D`,
          labelColor: () => "transparent",
          propsForBackgroundLines: { stroke: "transparent" },
          propsForDots: { r: "3" },
          fillShadowGradientFrom: "#45B26B",
          fillShadowGradientFromOpacity: 0.4,
          fillShadowGradientTo: "#45B26B00",
          fillShadowGradientToOpacity: 0,
          fillShadowGradientOpacity: 1,
          useShadowColorFromDataset: false,
        }}
        style={{
          backgroundColor: "transparent",
          paddingRight: 0,
          marginLeft: 0,
          alignSelf: "flex-start",
        }}
        onDataPointClick={({ value, x, y, index }) =>
          setTip({ value, x, y, index })
        }
        decorator={() =>
          tip ? (
            <>
              <Line
                x1={tip.x}
                y1={0}
                x2={tip.x}
                y2={height}
                stroke="#22c55e"
                strokeWidth="1"
                strokeDasharray="4,2"
              />
              <Rect
                x={Math.max(tip.x - 30, 0)}
                y={Math.max(tip.y - 40, 0)}
                rx="6"
                ry="6"
                width="60"
                height="30"
                fill="black"
                opacity={0.8}
              />
              <SvgText
                x={tip.x}
                y={Math.max(tip.y - 20, 10)}
                fontSize="10"
                fill="#fff"
                textAnchor="middle"
                fontWeight="600"
              >
                {`X:${tip.index + 1}  Y:${tip.value}`}
              </SvgText>
            </>
          ) : null
        }
      />

      <View
        pointerEvents="box-only"
        style={{ position: "absolute", left: 0, top: 0, width, height }}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={(e) => updateFromX(e.nativeEvent.locationX)}
        onResponderMove={(e) => updateFromX(e.nativeEvent.locationX)}
        onResponderRelease={() => { }}
      />
    </View>
  );
}



function Tabs({ value, onChange }) {
  const items = useMemo(() => TABS, []);
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.tabsRow}
    >
      {items.map((t) => {
        const active = value === t.id;
        return (
          <Pressable
            key={t.id}
            style={[styles.tabBtn, active && styles.tabBtnActive]}
            onPress={() => onChange(t.id)}
          >
            <Ionicons
              name={t.icon}
              size={moderateScale(14)}
              color={active ? COLORS.white : "#000"}
              style={{ marginRight: scale(6) }}
            />
            <Text style={[styles.tabTxt, active && styles.tabTxtActive]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

function AnnouncementCard({ item, onView }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.logoWrap}>
          <Image source={typeof item.logo === "string" ? { uri: item.logo } : item.logo} style={styles.logo} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.company}>{item.company}</Text>
          <Text style={styles.smallCaps}>ANNOUNCEMENTS</Text>
        </View>
        <View style={{ alignItems: "flex-end" }}>
          <Text style={styles.dateTxt}>{item.date}</Text>
          <Text style={styles.timeTxt}>{item.time}</Text>
        </View>
      </View>

      <View style={styles.sparkRow}>
        <Sparkline data={item.series} />
      </View>

      <Text style={styles.announcement}>{item.title}</Text>

      <Pressable style={styles.btn} onPress={() => onView?.(item)}>
        <Text style={styles.btnTxt}>View Details</Text>
      </Pressable>
    </View>
  );
}

export default function CorporateActions() {
  const [tab, setTab] = useState("ann");
  const [modalOpen, setModalOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(null);

 const openModal = (item) => {
  console.log("OPEN MODAL with:", item); 
  setActiveItem(item);
  setModalOpen(true);
};

  const closeModal = () => {
    setModalOpen(false);
    setActiveItem(null);
  };
  return (
    <GradientWrapper>
      <Header title="Corporate Actions" />
      <SafeAreaView style={{ flex: 1, }}>
        <ScrollView contentContainerStyle={styles.container}>
          <Tabs value={tab} onChange={setTab} />

          <View style={styles.titleRow}>
            <Text style={styles.title}>Announcements</Text>

            <View style={styles.countBubble}>
              <Text style={styles.countTxt}>30</Text>
            </View>

            <Pressable style={styles.filterBtn}>
              <Filter size={moderateScale(27)} color="#FDAF17" />
            </Pressable>
          </View>

          {DATA.map((it) => (
            <View key={it.id} style={{ marginBottom: verticalScale(12) }}>
              <AnnouncementCard item={it} onView={openModal} />
            </View>
          ))}
        </ScrollView>
        <ActionModel
          visible={modalOpen}
          onClose={closeModal}
          data={activeItem}
        />
      </SafeAreaView>
    </GradientWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scale(12),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(24),
  },

  tabsRow: {
    paddingHorizontal: scale(4),
    paddingTop: verticalScale(6),
    paddingBottom: verticalScale(10),
  },
  tabBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(12),
    borderRadius: moderateScale(20),

    marginRight: scale(8),
  },
  tabBtnActive: {
    backgroundColor: COLORS.brand,
    fontSize: moderateScale(13.3),
    color: "#0000",
    fontWeight: "700",
  },
  tabTxt: {
    fontSize: moderateScale(13.3),
    color: "#0000",
    fontWeight: "500",
  },
  tabTxtActive: { color: COLORS.white },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  title: {
    flex: 1,
    fontSize: moderateScale(18),
    fontWeight: "700",
    color: COLORS.text,
  },
  countBubble: {
    paddingHorizontal: scale(10),
    height: scale(23),
    borderRadius: scale(14),
    backgroundColor: COLORS.brand,
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(8),
  },
  countTxt: { color: COLORS.white, fontWeight: "800", fontSize: moderateScale(12) },
  filterBtn: {
    width: scale(32),
    height: scale(32),
    alignItems: "center",
    justifyContent: "center",
  },

  card: {
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: "#FFF0CD",
    borderRadius: moderateScale(16),
    padding: scale(12),
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(8),
  },
  logoWrap: {
    width: scale(60),
    height: scale(60),
    borderRadius: scale(20),
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  logo: { width: "70%", height: "70%", resizeMode: "contain" },
  company: { fontSize: moderateScale(14.24), fontWeight: "700", color: COLORS.text },
  smallCaps: {
    fontSize: moderateScale(10),
    color: COLORS.subText,
    letterSpacing: 1,
    marginTop: verticalScale(2),
    fontWeight: "600",
  },
  dateTxt: { fontSize: moderateScale(12), color: COLORS.text, fontWeight: "400" },
  timeTxt: { fontSize: moderateScale(12), color: COLORS.text, fontWeight: "400" },

  sparkRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    marginTop: verticalScale(8),
    marginBottom: verticalScale(6),
  },
  changePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
    backgroundColor: COLORS.green,
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(10),
  },
  changeTxt: { color: COLORS.white, fontWeight: "800", fontSize: moderateScale(11) },

  announcement: {
    fontSize: moderateScale(14),
    color: COLORS.text,
    fontWeight: "700",
    marginTop: verticalScale(6),
    marginBottom: verticalScale(8),
  },

  btn: {
    borderWidth: 2,
    borderColor: "#FDAF17",
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(10),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
  },
  btnTxt: { fontSize: moderateScale(14), color: COLORS.text, fontWeight: "800" },
});
