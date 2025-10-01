import React, { useMemo, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
} from "react-native";
import {
    Svg,
    Defs,
    LinearGradient as SvgLinearGradient,
    Stop,
    Path,
    Circle,
    Rect,
    Text as SvgText,
    G,
} from "react-native-svg";
import Slider from "@react-native-community/slider";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import * as d3 from "d3-shape";
import { Filter } from "../../../../RoutingNavigation/MenuDrawerComponents/MenuIcons";
import LinearGradient from "react-native-linear-gradient";
import GradientWrapper from "../../../../Constants/GradientWrapper";
import Header from '../../../../Constants/HeaderReusble'
const COLORS = {
    bg: "#fff",
    text: "#000000",
    sub: "#C0C0C0",
    green: "#4BA338",
    border: "#F2F2F2",
    tabBg: "#fff7ed",
    tabActive: "#f59e0b",
    rowDivider: "#eef2f7",
    card: "#ffffff",
};

const TABS = ["Constituents", "Overview", "Futures", "Option Chain"];
const SERIES = [5, 14, 11, 13, 16, 15, 18, 21, 20, 26, 24, 30, 29, 32, 12];

export default function IndicesOverview() {
    const [activeTab, setActiveTab] = useState(1);
    const [range, setRange] = useState(100);
    const [hoverIndex, setHoverIndex] = useState(null);
    const [isHovering, setIsHovering] = useState(false);

    const chart = useMemo(() => {
        const W = scale(320);
        const H = verticalScale(160);
        const PAD = scale(8);

        const x = (i) => PAD + (i * (W - PAD * 2)) / (SERIES.length - 1);
        const maxY = Math.max(...SERIES);
        const minY = Math.min(...SERIES);

        const y = (v) => {
            const t = (v - minY) / Math.max(1, maxY - minY);
            return PAD + (1 - t) * (H - PAD * 2);
        };

        const line = d3
            .line()
            .x((_, i) => x(i))
            .y((v) => y(v))
            .curve(d3.curveMonotoneX)(SERIES);

        const area = d3
            .area()
            .x((_, i) => x(i))
            .y0(y(minY))
            .y1((v) => y(v))
            .curve(d3.curveMonotoneX)(SERIES);

        const peakIndex = SERIES.indexOf(Math.max(...SERIES.slice(-6)));
        const cx = x(peakIndex);
        const cy = y(SERIES[peakIndex]);
        const priceLabel = `$${(SERIES[peakIndex] * 27).toFixed(0)}`;

        return { W, H, PAD, line, area, x, y, cx, cy, priceLabel, peakIndex };
    }, []);

    const indexFromX = (px) => {
        const left = chart.PAD;
        const right = chart.W - chart.PAD;
        const clamped = Math.max(left, Math.min(px, right));
        const t = (clamped - left) / (right - left);
        const idx = Math.round(t * (SERIES.length - 1));
        return Math.max(0, Math.min(SERIES.length - 1, idx));
    };

    const handleTouch = (px) => {
        setHoverIndex(indexFromX(px));
        setIsHovering(true);
    };

    const showIndex = isHovering && hoverIndex !== null ? hoverIndex : chart.peakIndex;
    const showX = chart.x(showIndex);
    const showY = chart.y(SERIES[showIndex]);
    const showLabel = `$${(SERIES[showIndex] * 27).toFixed(0)}`;

    const LABEL_W = scale(56);
    const LABEL_H = verticalScale(26);
    const LABEL_PAD = verticalScale(6);
    const bubbleX = Math.max(
        chart.PAD,
        Math.min(showX - LABEL_W / 2, chart.W - chart.PAD - LABEL_W)
    );
    const bubbleY = Math.max(
        chart.PAD,
        Math.min(showY - LABEL_H - LABEL_PAD, chart.H - chart.PAD - LABEL_H)
    );



    const MIN = 1;
    const MAX = 170;
    const [trackW, setTrackW] = useState(0);

    const valueToX = (v) => {
        if (!trackW) return 0;
        const t = (v - MIN) / (MAX - MIN);
        return Math.max(0, Math.min(trackW, t * trackW));
    };

    return (
            <View style={styles.container}>
                <StatusBar barStyle="dark-content" />
                <View style={styles.chartCard}>
                    <View
                        style={{
                            position: "absolute",
                            left: 0,
                            right: 0,
                            top: "50%",
                            borderTopWidth: 1,
                            borderStyle: "dashed",
                            borderColor: COLORS.border,
                        }}
                    />

                    <Svg
                        width={chart.W}
                        height={chart.H}
                        onStartShouldSetResponder={() => true}
                        onMoveShouldSetResponder={() => true}
                        onResponderGrant={(e) => handleTouch(e.nativeEvent.locationX)}
                        onResponderMove={(e) => handleTouch(e.nativeEvent.locationX)}
                        onResponderRelease={() => setIsHovering(false)}
                    >
                        <Defs>
                            <SvgLinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                                <Stop offset="0" stopColor={COLORS.green} stopOpacity="0.35" />
                                <Stop offset="1" stopColor={COLORS.green} stopOpacity="0.05" />
                            </SvgLinearGradient>
                        </Defs>

                        <Path d={chart.area} fill="url(#grad)" />
                        <Path d={chart.line} stroke={COLORS.green} strokeWidth={2} fill="none" />

                        {isHovering && (
                            <Path
                                d={`M ${showX} ${chart.PAD} L ${showX} ${chart.H - chart.PAD}`}
                                stroke={COLORS.border}
                                strokeWidth={1}
                                strokeDasharray="4 4"
                            />
                        )}

                        <Circle cx={showX} cy={showY} r={4} fill="#000" />
                        <Circle cx={showX} cy={showY} r={3} fill="#fff" />

                        <G x={bubbleX} y={bubbleY}>
                            <Rect
                                x={0}
                                y={0}
                                rx={6}
                                ry={6}
                                width={LABEL_W}
                                height={LABEL_H}
                                fill="#fff"
                                stroke={COLORS.green}
                                strokeWidth={1}
                            />
                            <SvgText
                                x={LABEL_W / 2}
                                y={LABEL_H * 0.62}
                                fontSize={moderateScale(11)}
                                fill={COLORS.text}
                                textAnchor="middle"
                            >
                                {showLabel}
                            </SvgText>
                        </G>
                    </Svg>
                </View>

                <View style={styles.rows}>
                    <Row left="OPEN" right="1" muted />
                    <Row left="CLOSE" right="$221" />
                    <Row left="INDICATIVE CLOSE" right="+311.4%" rightColor={COLORS.green} />
                    <Row left="DAILY PRICE AND RANGE" right="$182.11" rightColor={COLORS.green} />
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
                        <Text style={styles.rangeTick}>${Math.round(range)}</Text>
                        <Text style={styles.rangeTick}>${MAX}</Text>
                    </View>
                </View>
            </View>
    );
}

function Row({ left, right, muted, rightColor }) {
    return (
        <View style={styles.row}>
            <Text style={[styles.rowLeft, muted && styles.rowLeftMuted]}>{left}</Text>
            <Text style={[styles.rowRight, rightColor && { color: rightColor }]}>{right}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, },



    chartCard: {
        alignSelf: "center",
        width: scale(320),
        height: verticalScale(160),
        justifyContent: "center",
        alignItems: "center",
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: scale(14),
        paddingVertical: verticalScale(12),
        borderBottomWidth: 1,
        borderBottomColor: COLORS.rowDivider,
    },
    rowLeft: { fontSize: moderateScale(14), color: COLORS.sub, fontWeight: "700" },
    rowRight: { fontSize: moderateScale(17.9), color: COLORS.text, fontWeight: "700" },

    rangeWrap: { paddingHorizontal: scale(14), paddingTop: verticalScale(4) },
    rangeTitle: { fontSize: moderateScale(14), color: COLORS.sub, fontWeight: "700" },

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
