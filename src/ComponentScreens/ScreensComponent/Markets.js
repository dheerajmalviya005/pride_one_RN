import React, { useState, useMemo, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  SafeAreaView,
  Image,
  FlatList,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Ionicons from "react-native-vector-icons/Ionicons";
import Stock from "../../AssetsComponent/Stock chart- Rupee.png";
import Expence from "../../AssetsComponent/Expense Tracker-Rupee.png";
import Today from "./MarketEventsSubScreens/Today";
import Upcoming from "./MarketEventsSubScreens/Upcoming";
import Past from "./MarketEventsSubScreens/Past";
import IPO from "./MarketEventsSubScreens/IpoCard";
import OFS from "./MarketEventsSubScreens/OFS";
import GradientWrapper from "../../Constants/GradientWrapper";
import Header from "../../Constants/HeaderReusble";
import { useNavigation } from "@react-navigation/native";

const COLORS = {
  brand: "#FFA900",
  text: "#121417",
  subText: "#6B6E75",
  white: "#FFFFFF",
  cardBorder: "#FFE3A8",
  green: "#2EB576",
  greenSoft: "#F3FFF9",
  red: "#FF0008",
  redSoft: "#FFF1F1",
  grayBg: "#F8F8F8",
  line: "#ECECEC",
};

const SCREENERS = [
  { id: "1", title: "Top Gainers/\nLosers" },
  { id: "2", title: "Upper/Lower\nCircuit" },
  { id: "3", title: "3Day Positive/\nNegative\nRunners" },
  { id: "4", title: "5% Open Gap\nup/ Down" },
  { id: "5", title: "Premium/\nDiscount" },
  { id: "6", title: "52 Week\nHigh/Low" },
];
const TAB = ["Today", "Upcoming", "Past"];

const TABS = ["Indices", "Live Pulse", "Snap Trade", "Screeners", "Events", "IPO", "OFS"];

const INDICES = [
  {
    id: "sensex",
    name: "Sensex",
    price: "25,345.05",
    changeAbs: "$1756.8",
    changePct: "+1.89%",
    date: "19 SEP 2025 07:58 PM",
    up: true,
  },
  {
    id: "nifty",
    name: "NIFTY 50",
    price: "25,345.05",
    changeAbs: "$1756.8",
    changePct: "+1.89%",
    date: "19 SEP 2025 07:58 PM",
    up: false,
  },
];

export default function MarketsHome() {
  const [activeTopTab, setActiveTopTab] = useState("Indices");
  const tabs = useMemo(() => TABS, []);
  const [tabses, setTabs] = useState("Upcoming");

  const navigation = useNavigation();
  const numCols = 3;
  const data = useMemo(() => SCREENERS, []);

  const scrollRef = useRef(null);
  const sectionY = useRef({});
  const isJumpingRef = useRef(false);

  const renderCard = ({ item }) => (
    <View style={styles.card1}>
      <View style={styles.cardTop}>
        <Text style={styles.cardTitle}>{item.title}</Text>
      </View>
      <Pressable
        style={styles.cardBottom}
        onPress={() => navigation.navigate("TopGainersLosers1")}

      >
        <Text style={styles.viewTxt}>View</Text>
        <Ionicons name="chevron-forward" size={moderateScale(26)} color={COLORS.brand} />
      </Pressable>
    </View>
  );

  const renderTabContent = () => {
    switch (tabses) {
      case "Today":
        return <Today />;
      case "Upcoming":
        return <Upcoming />;
      case "Past":
        return <Past />;
      default:
        return null;
    }
  };

  const onSectionLayout = (key) => (e) => {
    sectionY.current[key] = e.nativeEvent.layout.y;
  };

  const handleTabPress = (key) => {
    const y = sectionY.current[key] ?? 0;
    isJumpingRef.current = true;
    setActiveTopTab(key);
    scrollRef.current?.scrollTo({ y: Math.max(0, y - verticalScale(8)), animated: true });
  };

  const handleScroll = (e) => {
    if (isJumpingRef.current) return;
    const y = e.nativeEvent.contentOffset.y;

    const entries = TABS
      .map((k) => [k, sectionY.current[k] ?? Number.POSITIVE_INFINITY])
      .sort((a, b) => a[1] - b[1]);

    let current = entries[0]?.[0] ?? "Indices";
    for (const [k, top] of entries) {
      if (y + verticalScale(20) >= top) current = k;
      else break;
    }
    if (current !== activeTopTab) setActiveTopTab(current);
  };

  const handleScrollEnd = () => {
    isJumpingRef.current = false;
  };

  return (
    <GradientWrapper>
      <Header title="Market" />
      <SafeAreaView style={{ flex: 1, padding: 12 }}>
        <View style={styles.tabsRow}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ alignItems: "center" }}
            style={{ flex: 1 }}
          >
            {tabs.map((t) => {
              const active = t === activeTopTab;
              return (
                <Pressable
                  key={t}
                  onPress={() => handleTabPress(t)}
                  style={[styles.tabBtn, active && styles.tabBtnActive]}
                >
                  <Text style={[styles.tabTxt, active && styles.tabTxtActive]}>{t}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
          <Pressable style={styles.nextWrap}>
            <Ionicons name="chevron-forward" size={moderateScale(18)} color="#000" />
          </Pressable>
        </View>
        <ScrollView
          ref={scrollRef}
          onScroll={handleScroll}
          onMomentumScrollEnd={handleScrollEnd}
          onScrollEndDrag={handleScrollEnd}
          scrollEventThrottle={16}
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          overScrollMode="never"
        >


          <View onLayout={onSectionLayout("Indices")} />
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Indices</Text>
            <Pressable>
              <Text style={styles.viewAll}>View All</Text>
            </Pressable>
          </View>

          <View style={styles.indicesGrid}>
            {INDICES.map((it) => (
              <Pressable
                key={it.id}
                style={[styles.indexCard, it.up ? styles.cardGreen : styles.cardRed]}
                onPress={() => navigation.navigate("IndecasConstituents")}
              >
                <Text style={styles.indexName}>{it.name}</Text>
                <Text style={[styles.indexPrice, { color: it.up ? COLORS.green : COLORS.red }]}>
                  {it.price}
                </Text>

                <View style={styles.changeRow}>
                  <View style={[styles.pill, it.up ? styles.pillGreen : styles.pillRed]}>
                    <Ionicons
                      name={it.up ? "trending-up" : "trending-down"}
                      size={moderateScale(12)}
                      color={it.up ? COLORS.green : COLORS.red}
                    />
                    <Text style={[styles.pillTxt, { color: it.up ? COLORS.green : COLORS.red }]}>
                      {it.changeAbs} ({it.changePct})
                    </Text>
                  </View>
                </View>

                <Text style={styles.dateTxt}>{it.date}</Text>
              </Pressable>
            ))}
          </View>

          <View onLayout={onSectionLayout("Snap Trade")} />
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>F&O Snap Trade</Text>
          </View>

          <Pressable style={[styles.bannerCard, styles.liveBanner]} onPress={() => navigation.navigate("SnapTrade")}>
            <View style={styles.bannerLeftWrap}>
              <View style={styles.bannerBg} />
              <View style={styles.bannerCutout} />
              <View style={styles.bannerLeftContent}>
                <Text style={styles.bannerTitle}>Snap Trade</Text>
                <Text style={styles.bannerSub}>Trade Index Derivatives in a{"\n"}Snap</Text>
              </View>
            </View>
            <View style={styles.bannerRight}>
              <Image source={Expence} style={styles.bannerRightImage} resizeMode="contain" />
            </View>
          </Pressable>

          <View onLayout={onSectionLayout("Live Pulse")} />
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Live Pulse</Text>
          </View>

          <Pressable style={styles.bannerCard1} onPress={() => navigation.navigate("LivePulse")}>
            <View style={styles.topRow}>
              <Text style={styles.bannerTitle1}>Live Pulse</Text>
              <Image source={Stock} style={styles.bannerRightImage} resizeMode="contain" />
            </View>
          </Pressable>

          <View onLayout={onSectionLayout("Screeners")} />
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Screeners</Text>
          </View>

          <FlatList
            data={data}
            keyExtractor={(x) => x.id}
            renderItem={renderCard}
            numColumns={numCols}
            columnWrapperStyle={{ gap: scale(12) }}
            contentContainerStyle={{ paddingBottom: verticalScale(14) }}
            ItemSeparatorComponent={() => <View style={{ height: verticalScale(12) }} />}
            scrollEnabled={false}
          />
          <View onLayout={onSectionLayout("Events")} />
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Events</Text>
            <Pressable>
              <Text style={styles.viewAll}>View All</Text>
            </Pressable>
          </View>

          <View style={styles.tabsWrap}>
            {TAB.map((t) => {
              const active = t === tabses;
              return (
                <Pressable
                  key={t}
                  onPress={() => setTabs(t)}
                  style={[styles.tabBtns, active && styles.tabBtnActives]}
                >
                  <Text style={[styles.tabTxts, active && styles.tabTxtActives]}>{t}</Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.tabContent} key={tabses}>
            {renderTabContent()}
          </View>
          <View onLayout={onSectionLayout("IPO")} />
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>IPO</Text>
            <Pressable>
              <Text style={styles.viewAll}>View All</Text>
            </Pressable>
          </View>
          <IPO />
          <View onLayout={onSectionLayout("OFS")} />
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>OFS</Text>
            <Pressable>
              <Text style={styles.viewAll}>View All</Text>
            </Pressable>
          </View>
          <OFS />
        </ScrollView>
      </SafeAreaView>
    </GradientWrapper>
  );
}

const CARD_RADIUS = 16;
const CARD_W = (scale(350) - scale(12) * 2 - scale(12) * 2) / 3;
const styles = StyleSheet.create({
  container: {
    paddingBottom: verticalScale(78),

  },

  tabsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(10),
    borderRadius: moderateScale(8),
    backgroundColor: "#FFF5D9",
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    paddingVertical: verticalScale(4),
  },
  tabBtn: {
    paddingVertical: verticalScale(6),
    paddingHorizontal: scale(12),
    borderRadius: moderateScale(6),
  },
  tabTxt: {
    fontSize: moderateScale(12),
    color: "#000",
    fontWeight: "700",
  },
  tabTxtActive: { color: "#FFA900", fontSize: moderateScale(14.92), fontWeight: "700", },
  nextWrap: {
    marginLeft: scale(4),
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: scale(6),
  },


  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(6),
    marginBottom: verticalScale(8),
  },
  sectionTitle: {
    flex: 1,
    fontSize: moderateScale(17),
    fontWeight: "700",
    color: COLORS.text,
  },
  viewAll: {
    color: COLORS.brand,
    fontWeight: "700",
    fontSize: moderateScale(13),
  },

  /* Indices */
  indicesGrid: {
    flexDirection: "row",
    gap: scale(10),
    marginBottom: verticalScale(14),
  },
  indexCard: {
    flex: 1,
    borderRadius: moderateScale(CARD_RADIUS),
    padding: scale(12),
    borderWidth: 1.5,
    borderTopWidth: 15,
    borderTopColor: '#FF0008'
  },
  cardGreen: {
    backgroundColor: COLORS.greenSoft,
    borderColor: "#CBEED8",
    borderTopWidth: 15,
    borderTopColor: '#2EB576'
  },
  cardRed: {
    backgroundColor: COLORS.redSoft,
    borderColor: "#F7C7C7",
  },
  indexName: {
    fontSize: moderateScale(15.28),
    color: COLORS.text,
    fontWeight: "800",
    marginBottom: verticalScale(4),
  },
  indexPrice: {
    fontSize: moderateScale(18),
    fontWeight: "800",
    color: COLORS.text,
  },
  changeRow: { marginTop: verticalScale(6), marginBottom: verticalScale(6) },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    alignSelf: "flex-start",
  },
  pillTxt: { fontSize: moderateScale(13.3), fontWeight: "700" },
  dateTxt: { fontSize: moderateScale(11.75), color: "#1E2329" },







  bannerCard: {
    borderRadius: moderateScale(CARD_RADIUS),
    borderWidth: 1.5,
    borderColor: COLORS.cardBorder,
    backgroundColor: COLORS.white,
    marginBottom: verticalScale(14),
    flexDirection: "row",
    alignItems: "center",
  },



  bannerCutout: {
    position: "absolute",
    right: -scale(70),
    top: "50%",
    width: scale(106.5),
    height: scale(105.5),
    marginTop: -scale(52.4),
    backgroundColor: "#FFFBEB",
    borderRadius: scale(120) / 2,
  },

  bannerLeftWrap: {
    width: "70%",   // ✅ red bg 70% left side
  },

  bannerBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#FFA900",
    borderTopLeftRadius: moderateScale(16),
    borderBottomLeftRadius: moderateScale(16),
  },

  bannerLeftContent: {
    padding: scale(12),
  },

  bannerTitle: {
    fontSize: moderateScale(36),
    fontWeight: "800",
    color: "#fff", // ✅ white text over red
  },

  bannerSub: {
    fontSize: moderateScale(14),
    color: "#fff",
    marginTop: verticalScale(4),
    fontWeight: "700",

  },

  bannerRight: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },


  bannerCard1: {
    borderRadius: moderateScale(CARD_RADIUS),
    borderWidth: 1.5,
    borderColor: COLORS.cardBorder,
    backgroundColor: COLORS.white,

    borderBottomColor: '#FFA900',
    borderBottomWidth: 30,

    position: "relative",
    overflow: "hidden",

  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: scale(12),
  },

  bottomBorderText: {
    borderBottomColor: "red",
    borderBottomWidth: 30,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(6),
  },
  bannerTitle1: {
    fontSize: moderateScale(36),
    fontWeight: "800",
    color: "#FFA900",
  },

  bannerSub1: {
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: moderateScale(13),
    fontWeight: "700",
  },



  liveBanner: {
    backgroundColor: "#FFF9F0",
    borderColor: "#FFE7BF",
  },
  sparkWrap: { width: "100%", height: "70%", zIndex: 2, justifyContent: "center" },
  sparkLine: {
    height: scale(2),
    backgroundColor: "#22C55E",
    borderRadius: scale(2),
    width: "90%",
    alignSelf: "center",
  },
  arrowUp: {
    position: "absolute",
    right: scale(12),
    bottom: -scale(2),
    width: 0,
    height: 0,
    borderLeftWidth: scale(6),
    borderRightWidth: scale(6),
    borderBottomWidth: scale(10),
    borderStyle: "solid",
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#22C55E",
  },


















  card1: {
    width: CARD_W,
    borderRadius: moderateScale(18),
    borderWidth: 1.5,
    borderColor: COLORS.cardBorder,
    overflow: "hidden",
    backgroundColor: COLORS.white,
  },
  cardTop: {
    height: verticalScale(78),
    backgroundColor: COLORS.brand,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: scale(8),
  },
  cardTitle: {
    fontSize: moderateScale(13.5),
    color: COLORS.white,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: moderateScale(16),
  },
  cardBottom: {
    height: verticalScale(42),
    backgroundColor: COLORS.white,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: scale(12),
  },
  viewTxt: {
    fontSize: moderateScale(14),
    color: COLORS.brand,
    fontWeight: "600",
  },
  tabsWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.brandSoft,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: moderateScale(17),
    padding: scale(4),
  },
  tabBtns: {
    flex: 1,
    borderRadius: moderateScale(20),
    height: verticalScale(26),
    alignItems: "center",
    justifyContent: "center",
  },
  tabBtnActives: {
    backgroundColor: "#FFE8B7",
    borderWidth: 2,
    borderColor: COLORS.brand,
  },
  tabTxts: {
    fontSize: moderateScale(13.5),
    fontWeight: "700",
    color: "#7A6230",
  },
  tabTxtActives: {
    color: "#1A1A1A",
  },
});
