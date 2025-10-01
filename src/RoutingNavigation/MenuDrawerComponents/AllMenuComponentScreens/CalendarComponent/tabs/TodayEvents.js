import React from "react";
import { View, FlatList } from "react-native";
import { verticalScale } from "react-native-size-matters";
import CorporateCalendarMain from "./CorporateCalendar";
import Tesla from '../../../../../AssetsComponent/Tesla - png.png'

const TODAY_EVENTS = [
    {
        id: "t1",
        company: "Bajaj Finance",
        type: "Board Meeting",
        logo: Tesla,
        price: 228.56,
        changeAbs: 175.8,
        changePct: 1.89,
        announced: "27 Sep 2025",
        exDate: "27 Sep 2025",
    },
    {
        id: "t2",
        company: "Bajaj Finance",
        type: "Board Meeting",
        logo: Tesla,
        price: 228.56,
        changeAbs: 175.8,
        changePct: 1.89,
        announced: "27 Sep 2025",
        exDate: "27 Sep 2025",
    },
    {
        id: "t3",
        company: "Bajaj Finance",
        type: "Board Meeting",
        logo: Tesla,
        price: 228.56,
        changeAbs: 175.8,
        changePct: 1.89,
        announced: "27 Sep 2025",
        exDate: "27 Sep 2025",
    },
];

export default function TodayEvents() {
    return (
        <FlatList
            data={TODAY_EVENTS}
            keyExtractor={(x) => x.id}
            scrollEnabled={false}
            contentContainerStyle={{ paddingBottom: verticalScale(24) }}
            renderItem={({ item, index }) => (
                <CorporateCalendarMain item={item} index={index} isLast={index === TODAY_EVENTS.length - 1} />
            )}
            ItemSeparatorComponent={() => <View style={{ height: verticalScale(0) }} />}
        />
    );
}
