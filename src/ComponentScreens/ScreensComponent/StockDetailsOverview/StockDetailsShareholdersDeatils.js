import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity,Pressable, } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Feather from "react-native-vector-icons/Feather";
import Svg, { G, Circle } from "react-native-svg";

const COLORS = {
    text: "#0F172A",
    sub: "#6B7280",
    brand: "#FDAF17",
    border: "#FFDCA8",
    white: "#FFFFFF",
    cream: "#FFFAEE",
    cNeutral: "#2300A0",
    cHold: "#FF000E",
    cBuy: "#FF9000",
    cSell: "#D63FD9",
    cAcc: "#58BD7D",
};

const HISTORY_DATA = [
    { key: "Neutral", value: 5.5, color: COLORS.cNeutral },
    { key: "Hold", value: 15.1, color: COLORS.cHold },
    { key: "Buy", value: 66.5, color: COLORS.cBuy },
    { key: "Sell", value: 52.1, color: COLORS.cSell },
    { key: "Accumulate", value: 52.1, color: COLORS.cAcc },
];

const PATTERN_DATA = [
    { label: "Shareholding Of Promoter And Promoter Group", pct: 0.38 },
    { label: "FII", pct: 0.52 },
    { label: "Mutual Fund/Insurance", pct: 0.46 },
    { label: "Other", pct: 0.61 },
];
const DEFAULT_OPTS = ["2025 - 03", "2025 - 06", "2025 - 09", "2025 - 12"];

export default function StockDetailsShareholdersDeatils({
    options = DEFAULT_OPTS,
    value: controlledValue,
    onChange = () => { },
    pillWidth = "100%",
}) {
    const [open, setOpen] = useState(false);
    const [internal, setInternal] = useState(options[0]);
    const value = useMemo(
        () => (controlledValue ?? internal),
        [controlledValue, internal]
    );

    const select = (val) => {
        setInternal(val);
        onChange(val);
        setOpen(false);
    };
    return (
        <View style={styles.container}>
            <View style={styles.wrap}>
                <TouchableOpacity
                    activeOpacity={0.9}
                    style={[styles.pill, { width: pillWidth }]}
                    onPress={() => setOpen((s) => !s)}
                >
                    <Feather name="calendar" size={moderateScale(20)} color={COLORS.brand} />
                    <Text style={styles.pillTxt}>{value}</Text>
                    <Feather
                        name={open ? "chevron-up" : "chevron-down"}
                        size={moderateScale(20)}
                        color={COLORS.brand}
                    />
                </TouchableOpacity>

                {open && (
                    <>
                        <Pressable style={StyleSheet.absoluteFill} onPress={() => setOpen(false)} />

                        <View style={[styles.menu, { width: pillWidth }]}>

                            {options.map((opt, idx) => (
                                <View key={opt}>
                                    {idx === 0 ? <View style={styles.sep} /> : null}
                                    <TouchableOpacity
                                        style={styles.item}
                                        activeOpacity={0.8}
                                        onPress={() => select(opt)}
                                    >
                                        <Text
                                            style={[
                                                styles.itemTxt,
                                                opt === value && { color: COLORS.text, fontWeight: "800" },
                                            ]}
                                        >
                                            {opt}
                                        </Text>
                                    </TouchableOpacity>
                                    <View style={styles.sep} />
                                </View>
                            ))}
                        </View>
                    </>
                )}
            </View>


            <Text style={styles.sectionTitle}>Shareholding History</Text>
            <View style={styles.historyWrap}>
                <Donut data={HISTORY_DATA} size={scale(200)} thickness={scale(40)} />
                <Legend data={HISTORY_DATA} />
            </View>

            <Text style={[styles.sectionTitle, { marginTop: verticalScale(12) }]}>
                Shareholding Pattern
            </Text>
            <View style={{ rowGap: verticalScale(14) }}>
                {PATTERN_DATA.map((row) => (
                    <PatternRow key={row.label} {...row} />
                ))}
            </View>
        </View>
    );
}

function Donut({ data, size = 160, thickness = 24 }) {
    const [selectedIdx, setSelectedIdx] = useState(-1);

    const radius = size / 2;
    const r = radius - thickness / 2;
    const circumference = 2 * Math.PI * r;

    const total = useMemo(() => data.reduce((s, d) => s + d.value, 0), [data]);

    let acc = 0;
    const arcs = data.map((d, i) => {
        const frac = total === 0 ? 0 : d.value / total;
        const len = circumference * frac;
        const dasharray = `${len} ${circumference - len}`;
        const dashoffset = -acc;
        acc += len;
        return { i, color: d.color, dasharray, dashoffset, value: d.value, key: d.key };
    });

    const picked = selectedIdx >= 0 ? data[selectedIdx] : null;

    return (
        <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
            <Svg width={size} height={size}>
                <G rotation="-90" originX={radius} originY={radius}>
                    <Circle cx={radius} cy={radius} r={r} stroke="#F0F0F0" strokeWidth={thickness} fill="transparent" />
                    {arcs.map((a) => (
                        <Circle
                            key={a.i}
                            cx={radius}
                            cy={radius}
                            r={r}
                            stroke={a.color}
                            strokeWidth={thickness}
                            strokeDasharray={a.dasharray}
                            strokeDashoffset={a.dashoffset}
                            strokeLinecap="butt"
                            fill="transparent"
                            onPress={() => setSelectedIdx(a.i)}
                        />
                    ))}
                </G>
                <Circle cx={radius} cy={radius} r={r - thickness / 1.7} fill="#fff" />
            </Svg>

            <View style={{ position: "absolute", alignItems: "center" }}>
                <Text style={{ fontSize: moderateScale(12), fontWeight: "800", color: "#0F172A" }}>
                    {picked ? picked.key : "Tap a slice"}
                </Text>
                <Text style={{ fontSize: moderateScale(16), fontWeight: "900", color: "#0F172A" }}>
                    {picked ? `${picked.value.toFixed(1)}%` : ""}
                </Text>
            </View>
        </View>
    );
}

function Legend({ data }) {
    return (
        <View style={styles.legend}>
            {data.map((d) => (
                <View key={d.key} style={styles.legendRow}>
                    <View style={[styles.dot, { backgroundColor: d.color }]} />
                    <Text style={[styles.legendLabel, { color: d.color }]}>{d.key}</Text>
                    <Text style={[styles.legendValue, { color: d.color }]}>
                        {d.value.toFixed(1)}%
                    </Text>
                </View>
            ))}
        </View>
    );
}


function PatternRow({ label, pct }) {
    return (
        <View>
            <Text style={styles.patternLabel} numberOfLines={2}>
                {label}
            </Text>
            <View style={styles.track}>
                <View style={[styles.fill, { width: `${Math.max(0, Math.min(1, pct)) * 100}%` }]} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
        paddingTop: verticalScale(8),
    },

    wrap: {
        alignItems: "center",
        zIndex:99
    },

    pill: {
        alignSelf: "center",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(12),
        borderWidth: 1.6,
        borderColor: COLORS.border,
        borderRadius: moderateScale(12),
        backgroundColor: COLORS.white,
    },
    pillTxt: {
        fontSize: moderateScale(14),
        fontWeight: "900",
        color: COLORS.brand,
    },

    menu: {
        position: "absolute",
        top: verticalScale(48),
        borderRadius: moderateScale(12),
        backgroundColor: COLORS.cream,
        borderWidth: 1.6,
        borderColor: COLORS.border,
        overflow: "hidden",
    },
    menuHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: scale(12),
        paddingVertical: verticalScale(10),
    },
    menuHeaderTxt: {
        fontSize: moderateScale(14),
        fontWeight: "900",
        color: COLORS.brand,
    },

    item: {
        paddingVertical: verticalScale(12),
        alignItems: "center",
        backgroundColor: "transparent",
    },
    itemTxt: {
        fontSize: moderateScale(14),
        color: COLORS.sub,
        fontWeight: "800",
    },

    sep: {
        height: StyleSheet.hairlineWidth * 3,
        backgroundColor: "#EDE8D8",
        marginHorizontal: scale(12),
    },

    sectionTitle: {
        marginTop: verticalScale(12),
        marginBottom: verticalScale(8),
        fontSize: moderateScale(17),
        fontWeight: "700",
        color: COLORS.text,
    },

    historyWrap: {
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        rowGap: verticalScale(12),
    },

    legend: {
        width: "100%",
        marginLeft: 0,
        rowGap: verticalScale(8),
        alignItems: "center",
    },

    legendRow: {
        width: "70%",
        flexDirection: "row",
        alignItems: "center",
    },

    dot: {
        width: scale(15),
        height: scale(15),
        borderRadius: scale(15),
        marginRight: scale(8),
    },
    legendLabel: {
        flex: 1,
        fontSize: moderateScale(15.45),
        color: COLORS.text,
        fontWeight: "700",
    },
    legendValue: {
        fontSize: moderateScale(15.45),
        color: COLORS.text,
        fontWeight: "700",
    },

    patternLabel: {
        fontSize: moderateScale(12.9),
        color: COLORS.sub,
        fontWeight: "400",
        marginBottom: verticalScale(6),
    },
    track: {
        height: verticalScale(8),
        borderRadius: moderateScale(6),
        backgroundColor: "#FFE9BE",
        overflow: "hidden",
    },
    fill: {
        height: "100%",
        backgroundColor: COLORS.brand,
        borderRadius: moderateScale(6),
    },
});
