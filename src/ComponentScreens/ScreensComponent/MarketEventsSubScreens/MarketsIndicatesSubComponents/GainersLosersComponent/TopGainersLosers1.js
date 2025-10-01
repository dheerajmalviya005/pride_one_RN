import React, { useState } from "react";
import { View, Text, TouchableOpacity, SafeAreaView, StyleSheet } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Feather from "react-native-vector-icons/Feather";
import Entypo from "react-native-vector-icons/Entypo";
import { useNavigation } from "@react-navigation/native";

import TopGainers from "./TopGainersLosersSubComponent/TopGainers";
import TopLosers from "./TopGainersLosersSubComponent/TopLosers";
import GradientWrapper from "../../../../../Constants/GradientWrapper";
import Header from "../../../../../Constants/HeaderReusble";
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import { Filter } from '../../../../../RoutingNavigation/MenuDrawerComponents/MenuIcons'
const COLORS = {
    pillBg: "#FFF4D9",
    active: "#FFB718",
    textMuted: "#888",
    white: "#fff",
};

const TopGainersLosers1 = () => {
    const [selectedTab, setSelectedTab] = useState("gainers");
    const navigation = useNavigation();

    const renderTabs = () => (
        <View style={styles.tabsWrap}>
            <TouchableOpacity
                style={[styles.tab, selectedTab === "gainers" && styles.activeTab]}
                onPress={() => setSelectedTab("gainers")}
                activeOpacity={0.9}
            >
                {/* <Feather
                    name="trending-up"
                    size={moderateScale(18)}
                    color={selectedTab === "gainers" ? COLORS.white : COLORS.textMuted}
                /> */}
                <Text style={[styles.tabText, selectedTab === "gainers" && styles.activeTabText]}>
                    Top Gainers
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.tab, selectedTab === "losers" && styles.activeTab]}
                onPress={() => setSelectedTab("losers")}
                activeOpacity={0.9}
            >
                {/* <Entypo
                    name="arrow-long-down"
                    size={moderateScale(18)}
                    color={selectedTab === "losers" ? COLORS.white : COLORS.textMuted}
                /> */}
                <Text style={[styles.tabText, selectedTab === "losers" && styles.activeTabText]}>
                    Top Losers
                </Text>
            </TouchableOpacity>

        </View>
    );

    return (
        <GradientWrapper>
            <Header title="Top Gainers/Losers" />
            <View style={styles.researchHeader}>
                <Text style={styles.researchText}>Top Gainers/Losers</Text>
                <Filter size={moderateScale(27)} color="#FDAF17" />

            </View>
            <SafeAreaView style={styles.container}>
                {renderTabs()}
                {selectedTab === "gainers" ? <TopGainers /> : <TopLosers />}

            </SafeAreaView>
        </GradientWrapper>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },

    tabsWrap: {
        flexDirection: "row",
        backgroundColor: COLORS.pillBg,
        borderRadius: scale(25),
        padding: scale(4),
        alignSelf: "center",
        marginVertical: verticalScale(2),
        width: "90%",
    },

    tab: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: verticalScale(8),
        paddingHorizontal: scale(16),
        borderRadius: scale(20),
        width: "50%",
        gap: scale(6),
    },

    activeTab: {
        backgroundColor: COLORS.active,
    },

    tabText: {
        fontSize: moderateScale(16.66),
        color: COLORS.textMuted,
        fontWeight: "600",
    },

    activeTabText: {
        color: COLORS.white,
    },
    researchHeader: {
        width: '90%',
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: verticalScale(10),
    },
    researchText: {
        fontSize: moderateScale(16.23),
        fontWeight: '700',
        color: '#333',
    },
});

export default TopGainersLosers1;
