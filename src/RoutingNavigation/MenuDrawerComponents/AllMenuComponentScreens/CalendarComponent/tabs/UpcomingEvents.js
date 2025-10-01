import React from "react";
import { View, FlatList } from "react-native";
import { verticalScale } from "react-native-size-matters";
import CorporateCalendarMain from "./CorporateCalendar";
import Tesla from '../../../../../AssetsComponent/Tesla - png.png'

const UPCOMING_EVENTS = [
    {
        id: "u1",
        company: "Infosys",
        type: "Earnings Call",
        logo: Tesla,
        price: 1520.25,
        changeAbs: 12.8,
        changePct: 0.85,
        announced: "30 Sep 2025",
        exDate: "03 Oct 2025",
    },
    {
        id: "u2",
        company: "HDFC Bank",
        type: "Dividend",
        logo: Tesla,
        price: 1545.1,
        changeAbs: 8.3,
        changePct: 0.54,
        announced: "01 Oct 2025",
        exDate: "05 Oct 2025",
    },
    {
        id: "u3",
        company: "HDFC Bank",
        type: "Dividend",
        logo: Tesla,
        price: 1545.1,
        changeAbs: 8.3,
        changePct: 0.54,
        announced: "01 Oct 2025",
        exDate: "05 Oct 2025",
    },
];

export default function UpcomingEvents() {
    return (
        <FlatList
            data={UPCOMING_EVENTS}
            keyExtractor={(x) => x.id}
            scrollEnabled={false}
            contentContainerStyle={{ paddingBottom: verticalScale(24) }}
            renderItem={({ item, index }) => (
                <CorporateCalendarMain item={item} index={index} isLast={index === UPCOMING_EVENTS.length - 1} />
            )}
            ItemSeparatorComponent={() => <View style={{ height: verticalScale(0) }} />}
        />
    );
}
