import React from "react";
import { View, Text, StyleSheet, ScrollView, Linking } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Header from '../../Constants/HeaderReusble'
import LinearGradient from '../../Constants/GradientWrapper'

const investorCharterData = [
    {
        id: "A",
        title: "Vision and Mission Statements for Investors",
        sections: [
            { subtitle: "Vision :", content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do" },
            { subtitle: "Mission :", content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do" }
        ]
    },
    {
        id: "B",
        title: "Details of Business Transacted by the Research Analyst with respect to the Investors",
        bullets: [
            "Lorem ipsum dolor sit amet",
            "Lorem ipsum dolor sit amet",
            "Lorem ipsum dolor sit amet",
            "Lorem ipsum dolor sit amet"
        ]
    },
    {
        id: "C",
        title: "Details of Services Provided to Investors (No Indicative Timelines)",
        sections: [
            {
                subtitle: "Onboarding of Clients :",
                bullets: [
                    "Lorem ipsum dolor sit amet",
                    "Lorem ipsum dolor sit amet"
                ]
            },
            {
                subtitle: "Disclosure to Clients :",
                bullets: [
                    "Lorem ipsum dolor sit amet",
                    "Lorem ipsum dolor sit amet"
                ]
            }
        ]
    },
    {
        id: "D",
        title: "Expectations from the Investors (Responsibilities of Investors)",
        sections: [
            {
                subtitle: "Do’s :",
                bullets: [
                    "Lorem ipsum dolor sit amet",
                    "Lorem ipsum dolor sit amet",
                    "Lorem ipsum dolor sit amet",
                    "Lorem ipsum dolor sit amet"
                ]
            }
        ],
        link: "https://www.lorem.ipsum.com"
    }
];

const InvestorCharter = () => {
    return (
        <LinearGradient>
        <ScrollView style={screenStyles.root} contentContainerStyle={screenStyles.container}>
            <Header title="Investor Charter" />

            {investorCharterData.map((section) => (
                <View key={section.id}>
                    <Text>
                        <Text style={screenStyles.sectionId}>{section.id}. </Text>
                        <Text style={screenStyles.sectionTitle}>{section.title}</Text>
                    </Text>
                    {section.sections &&
                        section.sections.map((sec, idx) => (
                            <View key={idx} style={{ marginBottom: verticalScale(8) }}>
                                {sec.subtitle && (
                                    <Text style={screenStyles.subTitle}>{sec.subtitle}</Text>
                                )}
                                {sec.content && (
                                    <Text style={screenStyles.paragraph}>{sec.content}</Text>
                                )}
                                {sec.bullets &&
                                    sec.bullets.map((b, i) => (
                                        <Text key={i} style={screenStyles.bullet}>• {b}</Text>
                                    ))}
                            </View>
                        ))}

                    {section.bullets &&
                        section.bullets.map((b, i) => (
                            <Text key={i} style={screenStyles.bullet}>• {b}</Text>
                        ))}

                    {section.link && (
                        <Text
                            style={screenStyles.linkBullet}
                            onPress={() => Linking.openURL(section.link)}
                        >
                            • {section.link}
                        </Text>
                    )}

                </View>
            ))}
        </ScrollView>
        </LinearGradient>
    );
};

const screenStyles = StyleSheet.create({
    root: {
        flex: 1,
        marginTop:-20
    },
    container: {
        padding: scale(15),
        paddingBottom: verticalScale(70)
    },
    mainHeading: {
        fontSize: moderateScale(16),
        fontWeight: "bold",
        color: "#000",
        marginBottom: verticalScale(10),
    },
    sectionId: {
        fontSize: moderateScale(24),
        fontWeight: "800",
        color: "#FDAF17",
    },
    sectionTitle: {
        fontSize: moderateScale(16),
        fontWeight: "800",
        color: "#313A34",
    },
    subTitle: {
        fontSize: moderateScale(14),
        fontWeight: "700",
        color: "#000",
    },
    paragraph: {
        fontSize: moderateScale(14),
        color: "#444",
        marginBottom: verticalScale(4),
        fontWeight: "400",

    },
    bullet: {
        fontSize: moderateScale(14),
        color: "#444",
        marginLeft: scale(15),
        marginBottom: verticalScale(4),
        fontWeight: "400",

    },
    smallNote: {
        fontSize: moderateScale(11),
        color: "#444",
        fontWeight: "400",
        marginBottom: verticalScale(6),
    },
    link: {
        fontSize: moderateScale(12),
        color: "blue",
        marginTop: verticalScale(8),
        textDecorationLine: "underline",
    },
    linkBullet: {
        fontSize: moderateScale(14),
        color: "#FDAF17",
        marginLeft: scale(15),
        marginBottom: verticalScale(4),
        fontWeight: "600",
        textDecorationLine: "underline",
    },

});

export default InvestorCharter;
