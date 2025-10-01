import React from "react";
import { View, FlatList } from "react-native";
import { verticalScale } from "react-native-size-matters";
import CorporateCalendarMain from "./CorporateCalendar";
import Tesla from '../../../../../AssetsComponent/Tesla - png.png'

const PAST_EVENTS = [
    {
        id: "p1",
        company: "Reliance",
        type: "AGM",
        logo: Tesla,
        price: 2750.0,
        changeAbs: -10.2,
        changePct: -0.37,
        announced: "20 Sep 2025",
        exDate: "21 Sep 2025",
    },
    {
        id: "p2",
        company: "Reliance",
        type: "AGM",
        logo: Tesla,
        price: 2750.0,
        changeAbs: -10.2,
        changePct: -0.37,
        announced: "20 Sep 2025",
        exDate: "21 Sep 2025",
    },
    {
        id: "p3",
        company: "Reliance",
        type: "AGM",
        logo: Tesla,
        price: 2750.0,
        changeAbs: -10.2,
        changePct: -0.37,
        announced: "20 Sep 2025",
        exDate: "21 Sep 2025",
    },
];

export default function PastEvents() {
    return (
        <FlatList
            data={PAST_EVENTS}
            keyExtractor={(x) => x.id}
            scrollEnabled={false}
            contentContainerStyle={{ paddingBottom: verticalScale(24) }}
            renderItem={({ item, index }) => (
                <CorporateCalendarMain item={item} index={index} isLast={index === PAST_EVENTS.length - 1} />
            )}
            ItemSeparatorComponent={() => <View style={{ height: verticalScale(0) }} />}
        />
    );
}
