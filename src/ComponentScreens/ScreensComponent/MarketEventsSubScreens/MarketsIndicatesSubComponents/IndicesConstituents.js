import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

import { Filter } from '../../../../RoutingNavigation/MenuDrawerComponents/MenuIcons'
import GradientWrapper from "../../../../Constants/GradientWrapper";
import Header from '../../../../Constants/HeaderReusble'
import { useNavigation } from "@react-navigation/native";
import IndicesOverview from './IndicesOverview'
import FuturesTab from './FuturesTab'
import OptionChainTab from './OptionChainTab'
import ConstituentsTab from './ConstituentsTab'

const COLORS = {
    bg: "#ffffff",
    card: "#ffffff",
    textPrimary: "#0f172a",
    textSecondary: "#64748b",
    border: "#e2e8f0",
    tabActive: "#FDAF17",
    tabBg: "#fff7ed",
    green: "#21BF73",
    red: "#FF0008",
    chipBg: "#f1f5f9",
};

const TABS = ["Constituents", "Overview", "Futures", "Option Chain"];

const ROWS = new Array(5).fill(0).map((_, i) => ({
    id: String(i + 1),
    name: "TSLA",
    company: "Tesla Motors",
    exchange: "NSE",
    price: 910.89,
    change: i % 2 === 0 ? 17.8 : -17.8,
    changePct: "+33%",
}));

const IndicesConstituents = () => {
    const [activeTab, setActiveTab] = useState(0);
    const navigation = useNavigation();
    const handleSelectRow = (item) => {
        navigation.navigate("IndicesOverview", { row: item });
    };
 
     

    return (
        <GradientWrapper>
            <Header title="Indices - Constituents" />
            <View style={styles.container}>
                <StatusBar barStyle="dark-content" />

                <View style={styles.header}>
                    <View>
                        <Text style={styles.title}>NIFTY 50</Text>
                        <View style={styles.rowCenter}>
                            <Text style={styles.indexValue}>25,345.05</Text>
                            <Text style={styles.indexDelta}>▼ 1756.8 (+1.89%)</Text>
                        </View>
                        <Text style={styles.timestamp}>19 Sep 2025 07:58 PM</Text>
                    </View>

                    <TouchableOpacity style={styles.filterBtn}>
                        <Filter size={moderateScale(27)} color="#FDAF17" />
                    </TouchableOpacity>
                </View>

                <View style={styles.tabs}>
                    {TABS.map((tab, idx) => {
                        const isActive = idx === activeTab;
                        return (
                            <TouchableOpacity
                                key={tab}
                                activeOpacity={0.8}
                                onPress={() => setActiveTab(idx)}
                                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                                pressRetentionOffset={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                accessibilityRole="button"
                                accessibilityState={{ selected: isActive }}
                                style={[styles.tab, isActive && styles.tabActive]}
                            >
                                <Text style={[styles.tabTxt, isActive && styles.tabTxtActive]}>
                                    {tab}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>



                {activeTab === 0 && (
                    <ConstituentsTab
                        rows={ROWS}
                        colors={COLORS}
                        onSelectRow={handleSelectRow}
                    />
                )}

                {activeTab === 1 && <IndicesOverview colors={COLORS} />}
                {activeTab === 2 && <FuturesTab colors={COLORS} />}
                {activeTab === 3 && <OptionChainTab colors={COLORS} />}
            </View>
        </GradientWrapper>
    );
};

export default IndicesConstituents;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: verticalScale(1),
    },

    /* Header */
    header: {
        paddingHorizontal: scale(14),
        paddingVertical: verticalScale(8),
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    title: {
        fontSize: moderateScale(18),
        fontWeight: "700",
        color: COLORS.textPrimary,
    },
    rowCenter: { flexDirection: "row", alignItems: "center", marginTop: verticalScale(4) },
    indexValue: {
        fontSize: moderateScale(16),
        fontWeight: "600",
        color: COLORS.red,
        marginRight: scale(8),

    },
    indexDelta: {
        fontSize: moderateScale(11),
        fontWeight: "600",
        color: COLORS.red,

    },
    timestamp: {
        marginTop: verticalScale(4),
        fontSize: moderateScale(10),
        color: COLORS.textSecondary,
        fontWeight: "400",

    },
    filterBtn: {

        alignItems: "center",
        justifyContent: "center",

    },

    tabs: {
        flexDirection: "row",
        paddingHorizontal: scale(12),
        paddingVertical: verticalScale(8),
    },

    tab: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: verticalScale(6),
        backgroundColor: COLORS.card,

    },
    tabActive: {
        backgroundColor: COLORS.tabActive,
        borderRadius: scale(20),
        fontWeight: "700",
        fontSize: moderateScale(13.3),
    },
    tabTxt: { fontSize: moderateScale(13.3), color: COLORS.textSecondary, fontWeight: "500" },
    tabTxtActive: { color: COLORS.card },

    separator: { height: 2, backgroundColor: COLORS.border, marginLeft: scale(10), marginRight: scale(10) },
    rowWrap: {
        paddingHorizontal: scale(14),
        paddingVertical: verticalScale(12),
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: COLORS.card,
    },
    leftWrap: { flexDirection: "row", alignItems: "center", flex: 1 },
    logoWrap: {
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(12),
    },
    logo: { width: scale(53), height: scale(50), borderRadius: scale(15), },

    titleWrap: { flex: 1 },
    symbol: { fontSize: moderateScale(15), fontWeight: "800", color: COLORS.textPrimary },
    company: {
        fontSize: moderateScale(11),
        color: COLORS.textSecondary,
        fontWeight: "400",
    },
    pillsRow: { flexDirection: "row", },
    badgeSmall: {
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(3),
        backgroundColor: COLORS.tabActive,
        borderRadius: scale(20),
    },
    badgeSmallTxt: {
        fontSize: moderateScale(10),
        color: COLORS.bg,
        fontWeight: "700",
    },

    rightWrap: { alignItems: "flex-end" },
    price: { fontSize: moderateScale(16), fontWeight: "700", color: COLORS.textPrimary },
    changePill: {
        borderRadius: scale(20),
        flexDirection: "row",
        alignItems: "center",
        gap: scale(6),
    },

    changeTxt: { color: "#8d2c2cff", fontSize: moderateScale(12), fontWeight: "800", },
    iconBg: {
        width: scale(13),
        height: scale(12),
        borderRadius: scale(2),
        alignItems: "center",
        justifyContent: "center",
    },

});
