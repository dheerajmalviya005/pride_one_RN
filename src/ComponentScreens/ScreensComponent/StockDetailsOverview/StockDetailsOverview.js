import React, { useState, useMemo, useCallback } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Ionicons from "react-native-vector-icons/Ionicons";
import { LineChart } from "react-native-chart-kit";
import { Text as SvgText, Rect, Line, LinearGradient as SvgLinearGradient, } from "react-native-svg";
import TeslaLogo from "../../../AssetsComponent/81786d71a00a49ee1532a32bf40c630c29505048.png";
import LinearGradient from "react-native-linear-gradient";
import Slider from "@react-native-community/slider";

const COLORS = {
    bg: "#FFFFFF",
    text: "#0F172A",
    sub: "#6B7280",
    green: "#4BA338",
    greenSoft: "#E6F6EA",
    red: "#FF0008",
    redSoft: "#FFECEC",
    border: "#F4E5C5",
    brand: "#FDAF17",
    cardBorder: "#FFDCA8",
    line: "#E5E7EB",
};

function Sparkline({ data = [], width = scale(340), height = verticalScale(90) }) {
    const [tip, setTip] = useState(null);
    const pad = 6;

    const { min, max, segW } = useMemo(() => {
        if (!data?.length) return { min: 0, max: 1, segW: width - pad * 2 };
        const _min = Math.min(...data);
        const _max = Math.max(...data);
        const _segW = data.length > 1 ? (width - pad * 2) / (data.length - 1) : width - pad * 2;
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
                data={{
                    labels: data.map((_, i) => String(i + 1)),
                    datasets: [{ data, color: () => "#58BD7D" }],
                }}
                width={width}
                height={height}
                withDots={false}
                withInnerLines={false}
                withOuterLines={false}
                withVerticalLabels={false}
                withHorizontalLabels={false}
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
                    color: () => `#58BD7D`,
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
                onDataPointClick={({ value, x, y, index }) => setTip({ value, x, y, index })}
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

export default function StockDetailsOverview({
    symbol = "TSLA",
    name = "Tesla Motors",
    price = 910890,
    change = 175.8,
    pct = 1.89,
    bid = "-",
    ask = "3678.56",
    ordersAsk = "2",
    qtyAsk = "272",
    series = [90, 900, 905, 920, 30, 1925, 940, 938, 950, 960, 955],
    title = "KET STATS",
    open = 3646.9,
    close = 3646.9,
    rangeLow = 3646.9,
    rangeHigh = 3646.9,
}) {
    const [range, setRange] = useState(100);
    const isUp = change >= 0;
    const MIN = 1;
    const MAX = 170;
    const [trackW, setTrackW] = useState(0);

    const valueToX = (v) => {
        if (!trackW) return 0;
        const t = (v - MIN) / (MAX - MIN);
        return Math.max(0, Math.min(trackW, t * trackW));
    };
    return (
        <View style={styles.card}>
            <View style={styles.headerRow}>
                <View style={styles.logoWrap}>
                    <Image source={TeslaLogo} style={styles.logo} />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.symbol}>{symbol}</Text>
                    <Text style={styles.company}>{name}</Text>
                </View>

            </View>
            <View style={styles.rightPrice}>
                <Text style={styles.bigPrice}>${price.toLocaleString()}</Text>
                <View style={styles.changeRow}>
                    <View
                        style={[
                            styles.pill,
                            { backgroundColor: isUp ? COLORS.green : COLORS.red },
                        ]}
                    >
                        <Ionicons
                            name={isUp ? "arrow-up" : "arrow-down"}
                            size={moderateScale(12)}
                            color="#fff"
                        />
                    </View>
                    <Text
                        style={[
                            styles.changeText,
                            { color: isUp ? COLORS.green : COLORS.red },
                        ]}
                    >
                        ${Math.abs(change).toFixed(1)} ({pct > 0 ? "+" : ""}
                        {pct.toFixed(2)}%)
                    </Text>
                </View>
            </View>
            <View style={styles.sparkRow}>
                <Sparkline data={series} />
            </View>

            <Text style={styles.depthTitle}>MARKET DEPTH</Text>

            <View style={styles.table}>
                <DepthRow label="QTY" value="-" />
                <DepthRow label="ORDERS" value="-" />
                <DepthRow label="BID" value="-" valueColor={COLORS.sub} />
                <DepthRow label="ASK" value={ask} valueColor={COLORS.red} strong />
                <DepthRow label="ORDERS" value={ordersAsk} valueColor={COLORS.red} />
                <DepthRow label="QTY" value={qtyAsk} valueColor={COLORS.red} />
            </View>

            <View style={styles.totalsRow}>
                <TotalChip title="TOTAL BIDS" value="- ( -% )" valueColor={COLORS.green} />
                <TotalChip
                    title="TOTAL ASKS"
                    value={`${qtyAsk} (-%)`}
                    valueColor={COLORS.red}
                    danger
                />
            </View>
            <View style={styles.wrap}>
                <Text style={styles.header}>{title}</Text>
                <StatRow label="OPEN" value={`$${open.toFixed(2)}`} />
                <StatRow label="CLOSE" value={`$${close.toFixed(2)}`} />
                <StatRow
                    label="DAILY PRICE RANGE"
                    value={`$${rangeLow.toFixed(2)} - $${rangeHigh.toFixed(2)}`}
                />
            </View>

            <View style={styles.rangeWrap}>
                <Text style={styles.rangeTitle}>TODAY (LOW - HIGH)</Text>

                <View
                    style={styles.sliderWrap}
                    onLayout={(e) => setTrackW(e.nativeEvent.layout.width)}
                >
                    <LinearGradient
                        colors={["#21BF73", "#FF0008"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.baseTrack}
                    />

                    <Slider
                        minimumValue={MIN}
                        maximumValue={MAX}
                        value={range}
                        onValueChange={setRange}
                        minimumTrackTintColor="transparent"
                        maximumTrackTintColor="transparent"
                        thumbTintColor="transparent"
                        style={styles.nativeSlider}
                    />

                    <View
                        pointerEvents="none"
                        style={[
                            styles.squareHandle,
                            { transform: [{ translateX: valueToX(range) - scale(3.5) }] },
                        ]}
                    />
                </View>

                <View style={styles.rangeLabels}>
                    <Text style={styles.rangeTick}>${MIN}</Text>
                    {/* <Text style={styles.rangeTick}>${Math.round(range)}</Text> */}
                    <Text style={styles.rangeTick}>${MAX}</Text>
                </View>
            </View>
        </View>
    );
}


function DepthRow({ label, value, valueColor = "#0F172A", strong = false }) {
    return (
        <View style={[styles.depthRow, { borderColor: COLORS.line }]}>
            <Text style={[styles.depthLabel, strong && { fontWeight: "800" }]}>
                {label}
            </Text>
            <View style={styles.depthDivider} />
            <Text style={[styles.depthValue, { color: valueColor }]}>{value}</Text>
        </View>
    );
}

function TotalChip({ title, value, valueColor, danger = false }) {
    return (
        <View
            style={[
                styles.totalChip,
                { borderColor: COLORS.cardBorder },
                danger && { borderColor: COLORS.brand },
            ]}
        >
            <Text style={styles.totalTitle}>{title}</Text>
            <Text style={[styles.totalValue, { color: valueColor }]}>{value}</Text>
        </View>
    );
}
function StatRow({ label, value }) {
    return (
        <View style={styles.row}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.bg,
        padding: scale(6),
    },

    headerRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    logoWrap: {
        width: scale(50),
        height: scale(50),
        borderRadius: moderateScale(10),
        overflow: "hidden",
        marginRight: scale(10),
        backgroundColor: "#E11D48",
    },
    logo: { width: "100%", height: "100%" },
    symbol: { fontSize: moderateScale(17.51), color: COLORS.text, fontWeight: "700" },
    company: { marginTop: verticalScale(2), fontSize: moderateScale(16.16), color: COLORS.sub },

    rightPrice: { flexDirection: "row", gap: 20, marginTop: verticalScale(10) }, // added
    bigPrice: { fontSize: moderateScale(27.4), color: COLORS.text, fontWeight: "700" },
    changeRow: { flexDirection: "row", alignItems: "center", marginTop: verticalScale(4) },
    pill: {
        width: scale(18),
        height: scale(18),
        borderRadius: moderateScale(4),
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(6),
    },
    changeText: { fontSize: moderateScale(17), fontWeight: "800" },

    sparkRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: scale(8),
        marginTop: verticalScale(12),
        marginBottom: verticalScale(6),
    },

    /* market depth */
    depthTitle: {
        marginTop: verticalScale(12),
        marginBottom: verticalScale(6),
        fontSize: moderateScale(17.51),
        color: COLORS.text,
        fontWeight: "700",
        letterSpacing: 0.4,
    },
    table: {
        borderRadius: moderateScale(10),
        borderWidth: 0,
    },
    depthRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(12),
        borderBottomWidth: 1,
        borderBottomColor: COLORS.brand
    },
    depthLabel: { width: "35%", fontSize: moderateScale(14), color: COLORS.brand, fontWeight: "700" },
    depthDivider: { flex: 1, marginHorizontal: scale(12) },
    depthValue: { width: "30%", textAlign: "right", fontSize: moderateScale(16), fontWeight: "500" },

    totalsRow: {
        flexDirection: "row",
        columnGap: scale(10),
        marginTop: verticalScale(12),
    },
    totalChip: {
        flex: 1,
        borderWidth: 1,
        borderRadius: moderateScale(10),
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(10),
        backgroundColor: COLORS.bg,
    },
    totalTitle: {
        fontSize: moderateScale(14),
        color: COLORS.brand,
        fontWeight: "700",
        textAlign: "center",
    },
    totalValue: {
        marginTop: verticalScale(4),
        fontSize: moderateScale(15),
        fontWeight: "700",
        textAlign: "center",
    },
    wrap: {
        backgroundColor: COLORS.bg,
        paddingTop: verticalScale(8),
        paddingBottom: verticalScale(6),

    },
    header: {
        fontSize: moderateScale(16),
        fontWeight: "900",
        color: COLORS.text,
        letterSpacing: 0.3,
        marginBottom: verticalScale(8),

    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(10),
        borderBottomWidth: 1,
        borderBottomColor: COLORS.brand
    },
    label: {
        flex: 1,
        fontSize: moderateScale(12),
        fontWeight: "800",
        color: COLORS.brand,
    },
    value: {
        fontSize: moderateScale(14),
        fontWeight: "700",
        color: COLORS.text,
    },


    rangeWrap: {
        paddingTop: verticalScale(4),
        borderBottomWidth: 1,
        borderBottomColor: COLORS.brand,

    },
    rangeTitle: { fontSize: moderateScale(14), color: COLORS.brand, fontWeight: "700" },

    sliderWrap: {
        marginTop: -verticalScale(8),
        height: verticalScale(44),
        justifyContent: "center",
        marginBottom: -30
    },
    baseTrack: {
        position: "absolute",
        left: 0,
        right: 0,
        height: verticalScale(10),
        borderRadius: scale(999),
    },
    nativeSlider: {
        height: verticalScale(44),
    },
    squareHandle: {
        position: "absolute",
        width: scale(7),
        height: scale(24),
        borderRadius: scale(1),
        backgroundColor: "#FDAF17",
        top: (verticalScale(44) - scale(24)) / 2,
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowRadius: 2,
        shadowOffset: { width: 0, height: 1 },
    },
    rangeLabels: {
        marginTop: verticalScale(10),
        flexDirection: "row",
        justifyContent: "space-between",
    },
    rangeTick: { fontSize: moderateScale(17), color: COLORS.text, fontWeight: "600" },
});
