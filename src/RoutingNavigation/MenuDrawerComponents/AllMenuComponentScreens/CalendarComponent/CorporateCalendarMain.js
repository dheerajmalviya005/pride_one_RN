import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, Pressable, ScrollView, SafeAreaView } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import { COLORS, TAB_ITEMS } from "../CalendarComponent/tabs/ColorCalender";
import GradientWrapper from "../../../../Constants/GradientWrapper";
import Header from '../../../../Constants/HeaderReusble'

function StatCard({ label, value, isLast }) {
    return (
        <View style={[styles.statCard, !isLast && styles.statDivider]}>
            <Text style={styles.statValue}>{String(value)}</Text>
            <Text style={styles.statLabel}>{label}</Text>
        </View>
    );
}

function SegmentTabs({ value, onChange }) {
    const items = useMemo(() => TAB_ITEMS, []);
    return (
        <View style={styles.tabsWrap}>
            {items.map((t) => {
                const active = value === t;
                return (
                    <Pressable key={t} onPress={() => onChange(t)} style={[styles.tabBtn, active && styles.tabBtnActive]}>
                        <Text style={[styles.tabTxt, active && styles.tabTxtActive]}>{t}</Text>
                    </Pressable>
                );
            })}
        </View>
    );
}

import TodayEvents from "../CalendarComponent/tabs/TodayEvents";
import UpcomingEvents from "../CalendarComponent/tabs/UpcomingEvents";
import PastEvents from "../CalendarComponent/tabs/PastEvents";

export default function CalendarScreen() {
    const [tab, setTab] = useState(TAB_ITEMS[0]);

    const SUMMARY = [
        { id: "found", label: "Events Found", value: 34 },
        { id: "types", label: "Events Types", value: 8 },
        { id: "total", label: "Total Events", value: 100 },
    ];

    const renderTab = () => {
        if (tab === "Today") return <TodayEvents />;
        if (tab === "Upcoming") return <UpcomingEvents />;
        return <PastEvents />;
    };

    return (
        <GradientWrapper>
            <Header />
            <SafeAreaView style={{ flex: 1, }}>
                <ScrollView contentContainerStyle={styles.container}>
                    <Text style={styles.title}>Calendar</Text>

                    <View style={styles.summaryWrap}>
                        {SUMMARY.map((s, i) => (
                            <StatCard key={s.id} label={s.label} value={s.value} isLast={i === SUMMARY.length - 1} />
                        ))}
                    </View>

                    <SegmentTabs value={tab} onChange={setTab} />

                    <Text style={styles.sectionTitle}>{tab}</Text>

                    {renderTab()}
                </ScrollView>
            </SafeAreaView>
        </GradientWrapper>
    );
}

const styles = StyleSheet.create({
    container: { padding: scale(14), paddingBottom: verticalScale(34) },
    title: { fontSize: moderateScale(18), fontWeight: "700", color: COLORS.text, marginBottom: verticalScale(10) },

    summaryWrap: {
        flexDirection: "row",
        backgroundColor: COLORS.white,
        borderRadius: moderateScale(14),
        borderWidth: 2,
        borderColor: COLORS.border,
        overflow: "hidden",
        marginBottom: verticalScale(14),
    },
    statCard: { flex: 1, paddingVertical: verticalScale(12), alignItems: "center", justifyContent: "center" },
    statDivider: { borderRightWidth: 1, borderRightColor: COLORS.border },
    statValue: { fontSize: moderateScale(25), fontWeight: "500", color: COLORS.text },
    statLabel: { marginTop: verticalScale(2), fontSize: moderateScale(13), color: COLORS.subText },

    tabsWrap: {
        flexDirection: "row",
        borderRadius: moderateScale(14),
        padding: scale(4),
        marginBottom: verticalScale(10),
        borderColor: '#FFEECC',
        borderWidth: 1
    },
    tabBtn: { flex: 1, paddingVertical: verticalScale(10), borderRadius: moderateScale(12), alignItems: "center" },
    tabBtnActive: { backgroundColor: COLORS.brandSoft, borderWidth: 1, borderColor: COLORS.border },
    tabTxt: { fontSize: moderateScale(13), color: "#000000", fontWeight: "800" },
    tabTxtActive: { color: COLORS.text },

    sectionTitle: { fontSize: moderateScale(18), fontWeight: "700", color: COLORS.text, marginVertical: verticalScale(8) },
});
