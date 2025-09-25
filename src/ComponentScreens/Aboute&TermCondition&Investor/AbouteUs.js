import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
    TouchableOpacity,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Icon from "react-native-vector-icons/MaterialIcons";
import Newlogo from '../../AssetsComponent/newlogo.png';
import AboutUs from '../../AssetsComponent/AboutUs.png';
import AboutUs1 from '../../AssetsComponent/Oil_futures_trade_2_.png';
import ContactCard from '../../Constants/ContactCard'
import Header from '../../Constants/HeaderReusble'
const AbouteUs = () => {
    const [textWidth, setTextWidth] = useState(0);

    const cards = [
        {
            id: 1,
            title: "Our Vision",
            icon: "visibility",
            image: AboutUs1,
            description: "We aim to empower traders with clear, transparent and growth-oriented research.",
        },
        {
            id: 2,
            title: "Our Mission",
            icon: "flag",
            image: AboutUs1,
            description: "To make trading simple and effective with deep insights and practical strategies.",
        },
        {
            id: 3,
            title: "Our Values",
            icon: "star",
            image: AboutUs1,
            description: "Integrity, transparency and commitment are the foundation of our consultancy.",
        },
    ];


    const card = [
        {
            id: 1,
            title: "Professional Excellence",
            subtitle: "Invests in companies\ncommitted to sustainability",
            image: AboutUs1,
        },
        {
            id: 2,
            title: "Affordable Solutions",
            subtitle: "Prioritizes assets that\ngenerate consistent income",
            image: AboutUs1,
        },

    ];

    const [expandedCards, setExpandedCards] = useState({});

    const toggleCard = (id) => {
        setExpandedCards((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };
    const contacts = [
        { id: 1, icon: "call", title: "Telephone", value: "(702) 555-0122" },
        { id: 2, icon: "chat", title: "Whatsapp", value: "+91 6783654889" },
        { id: 3, icon: "email", title: "Email", value: "prideone@gmail.com" },
    ];
    return (
        <ScrollView style={styles.root} contentContainerStyle={styles.container}>
            <Header title="About Us" />

            <View style={styles.header}>
                <Image source={Newlogo} style={styles.logo} resizeMode="contain" />
            </View>

            <Text style={styles.subtitle}>SEBI Registered</Text>
            <Text style={styles.subtitle}>Research Analysts</Text>
            <View style={styles.divider} />
            <Image source={AboutUs} style={styles.aboutImage} resizeMode="cover" />

            <View style={styles.foundationWrapper}>
                <Text
                    style={styles.foundationHeading}
                    onLayout={(e) => setTextWidth(e.nativeEvent.layout.width)}
                >
                    Our <Text style={{ color: "#F7A600" }}>FOUNDATION</Text>
                </Text>
                <View style={[styles.textDivider, { width: textWidth }]} />
            </View>

            {cards.map((item) => (
                <View key={item.id} style={styles.card}>
                    <View style={styles.cardHeader}>
                        <View style={styles.iconWrapper}>
                            <Icon name={item.icon} size={35} color="#fff" />
                        </View>
                        <Text style={styles.cardTitle}>{item.title}</Text>

                        <TouchableOpacity onPress={() => toggleCard(item.id)} style={styles.iconButton}>
                            <Icon
                                name={expandedCards[item.id] ? "keyboard-arrow-up" : "keyboard-arrow-down"}
                                size={44}
                                color="#333"
                            />
                        </TouchableOpacity>
                    </View>


                    {expandedCards[item.id] && (
                        <>
                            <Image source={item.image} style={styles.aboutImage1} />
                            <Text style={styles.cardDescription}>{item.description}</Text>
                        </>
                    )}
                </View>
            ))}

            <View style={styles.foundationWrapper}>
                <Text
                    style={styles.foundationHeading}
                    onLayout={(e) => setTextWidth(e.nativeEvent.layout.width)}
                >
                    Why Choose <Text style={{ color: "#F7A600" }}>US</Text>
                </Text>
                <View style={[styles.textDivider, { width: textWidth }]} />
            </View>
            {card
                .map((item) => (
                    <View key={item.id} style={styles.cardBox}>
                        <View style={styles.leftSection}>
                            <Text style={styles.cardHeading}>{item.title}</Text>
                            <Text style={styles.cardText}>{item.subtitle}</Text>
                        </View>
                        <Image
                            source={item.image}
                            style={styles.rightImage}
                            resizeMode="contain"
                        />
                    </View>
                ))}
            <View style={styles.foundationWrapper}>
                <Text
                    style={styles.foundationHeading}
                    onLayout={(e) => setTextWidth(e.nativeEvent.layout.width)}
                >
                    Our <Text style={{ color: "#F7A600" }}>LEADERSHIP</Text>
                </Text>
                <View style={[styles.textDivider, { width: textWidth }]} />
            </View>

            <View style={styles.wrapper}>
                <View style={styles.avatarBox}>
                    <Icon name="person" size={scale(40)} color="#fff" />
                </View>

                <View style={styles.infoBox}>
                    <Text style={styles.name}>Ms. Aparna Bansal</Text>
                    <Text style={styles.role}>Founder and CEO</Text>
                    <Text style={styles.desc}>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                    </Text>

                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>SEBI CERTIFIED</Text>
                    </View>
                </View>
            </View>
            <View style={styles.foundationWrapper}>
                <Text
                    style={styles.foundationHeading}
                    onLayout={(e) => setTextWidth(e.nativeEvent.layout.width)}
                >
                    Get In <Text style={{ color: "#F7A600" }}>TOUCH</Text>
                </Text>
                <View style={[styles.textDivider, { width: textWidth }]} />
            </View>
            <View style={styles.wrap}>
                {contacts.map((item) => (
                    <ContactCard
                        key={item.id}
                        icon={item.icon}
                        title={item.title}
                        value={item.value}
                    />
                ))}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: "#fff"
    },
    container: {
        padding: scale(15),
        paddingBottom: verticalScale(70)
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: verticalScale(10),
        marginTop:20
    },
    logo: { width: scale(160), height: verticalScale(50) },
    subtitle: {
        fontSize: moderateScale(22.46),
        textAlign: "center",
        color: "#000",
        fontWeight: "600",
    },
    divider: {
        width: "90%",
        height: 4,
        backgroundColor: "#F7A600",
        alignSelf: "center",
        marginVertical: verticalScale(12),
        borderRadius: 2,
    },
    aboutImage: {
        width: "100%",
        height: verticalScale(180),
        alignSelf: "center",
    },
    aboutImage1: {
        alignSelf: "center",
        marginBottom: 10,
        width: "100%",
        height: verticalScale(120),
        resizeMode: "contain",
    },
    foundationWrapper: { alignItems: "flex-start", marginVertical: verticalScale(12) },
    foundationHeading: { fontSize: moderateScale(29.95), fontWeight: "600", color: "#000" },
    textDivider: { height: 4, backgroundColor: "#F7A600", marginTop: verticalScale(4), borderRadius: 2 },
    card: {
        backgroundColor: "#fff",
        borderRadius: moderateScale(12),
        borderWidth: 1,
        borderColor: "#eee",
        padding: scale(16),
        marginBottom: verticalScale(20),
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
    },

    iconButton: {
        marginLeft: "auto",
    },
    iconWrapper: {
        backgroundColor: "#F7A600",
        padding: scale(6),
        borderRadius: scale(20),
        marginRight: scale(8),
    },
    cardTitle: { fontSize: moderateScale(16), fontWeight: "600", color: "#000" },
    cardDescription: { fontSize: moderateScale(14), color: "#666", lineHeight: 18 },
    toggleIcon: { marginLeft: "auto" },
    cardBox: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderWidth: 1,
        borderColor: "#F7A600",
        borderRadius: scale(16),
        padding: scale(15),
        marginBottom: verticalScale(15),
        backgroundColor: "#fff",
    },
    leftSection: {
        flex: 1,
        paddingRight: scale(10),
    },
    cardHeading: {
        fontSize: moderateScale(16),
        fontWeight: "600",
        color: "#000",
        marginBottom: verticalScale(4),
    },
    cardText: {
        fontSize: moderateScale(14),
        color: "#444",
        lineHeight: 18,
    },
    rightImage: {
        width: scale(100),
        height: verticalScale(50),
    },
    wrapper: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#F7A600",
        borderRadius: moderateScale(12),
        padding: scale(12),
        backgroundColor: "#fff",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    avatarBox: {
        width: scale(80),
        height: scale(100),
        borderRadius: scale(10),
        backgroundColor: "#F7A600",
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(12),
    },
    infoBox: {
        flex: 1,
    },
    name: {
        fontSize: moderateScale(16),
        fontWeight: "700",
        color: "#000",
        marginBottom: verticalScale(2),
    },
    role: {
        fontSize: moderateScale(14),
        fontWeight: "600",
        color: "#444",
        marginBottom: verticalScale(4),
    },
    desc: {
        fontSize: moderateScale(14),
        color: "#666",
        marginBottom: verticalScale(6),
                fontWeight: "400",

    },
    badge: {
        alignSelf: "flex-start",
        backgroundColor: "#F7A600",
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(4),
        borderRadius: scale(20),
    },
    badgeText: {
        fontSize: moderateScale(13.58),
        color: "#fff",
        fontWeight: "600",
    },
    wrap: {
        flex: 1,
        backgroundColor: "#fff",
    },

});

export default AbouteUs;
