import React from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    Pressable,
    Linking,
    Alert,
    Platform,
    ScrollView,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Images from '../../../../AssetsComponent/Frame (1).png'
import GradientWrapper from "../../../../Constants/GradientWrapper";
import Header from '../../../../Constants/HeaderReusble'
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

const COLORS = {
    brand: "#FDAF17",
    text: "#101114",
    subText: "#424347",
    white: "#FFFFFF",
    pillBorder: "#EFEFEF",
};

const ContactRow = ({ icon, title, value, onPress }) => {
    return (
        <Pressable onPress={onPress} style={styles.rowWrap}>
            <View style={styles.iconBadge}>
                <Text style={styles.iconTxt}>{icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
                <Text style={styles.rowTitle}>{title}</Text>
                <Text style={styles.rowValue}>{value}</Text>
            </View>
        </Pressable>
    );
};

export default function ContactCardScreen() {
    const phone = "(702) 555-0122";
    const phoneDial = "+17025550122";
    const whatsapp = "+916783654889";
    const email = "prideone@gmail.com";
    const website = "www.prideone.com";

    const openTel = async () => {
        const url = `tel:${phoneDial}`;
        try {
            const ok = await Linking.canOpenURL(url);
            if (ok) Linking.openURL(url);
            else Alert.alert("Not supported", "Calling is not supported on this device.");
        } catch (e) {
            Alert.alert("Error", "Unable to start call");
        }
    };

    const openWhatsApp = async () => {
        const appUrl = `whatsapp://send?phone=${whatsapp.replace(/[^\d]/g, "")}`;
        const webUrl = `https://wa.me/${whatsapp.replace(/[^\d]/g, "")}`;
        try {
            const ok = await Linking.canOpenURL(appUrl);
            if (ok) Linking.openURL(appUrl);
            else Linking.openURL(webUrl);
        } catch (e) {
            Linking.openURL(webUrl);
        }
    };

    const openMail = async () => {
        const url = `mailto:${email}`;
        try {
            const ok = await Linking.canOpenURL(url);
            if (ok) Linking.openURL(url);
            else Alert.alert("Not supported", "Email is not configured on this device.");
        } catch (e) {
            Alert.alert("Error", "Unable to open email");
        }
    };

    const openWeb = async () => {
        const url = website.startsWith("http") ? website : `https://${website}`;
        try {
            const ok = await Linking.canOpenURL(url);
            if (ok) Linking.openURL(url);
            else Alert.alert("Not supported", "Cannot open browser.");
        } catch (e) {
            Alert.alert("Error", "Unable to open website");
        }
    };

    return (
        <GradientWrapper>
            <Header title="Contact Us" />
            <ScrollView
                bounces={false}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.container}
            >
                <View style={styles.card}>
                    <Image
                        source={Images}
                        resizeMode="cover"
                        style={styles.heroImg}
                    />

                    <View style={{ gap: verticalScale(10), marginTop: verticalScale(8), marginBottom: verticalScale(6) }}>
                        <ContactRow
                            icon={<Ionicons name="call" size={moderateScale(20)} color="#FFFFFF" />}
                            title="Telephone"
                            value={phone}
                            onPress={openTel}
                        />
                        <ContactRow
                            icon={<Ionicons name="logo-whatsapp" size={moderateScale(20)} color="#FFFFFF" />}
                            title="Whatsapp"
                            value={whatsapp}
                            onPress={openWhatsApp}
                        />
                        <ContactRow
                            icon={<MaterialCommunityIcons name="email" size={moderateScale(20)} color="#FFFFFF" />}
                            title="Email"
                            value={email}
                            onPress={openMail}
                        />
                        <ContactRow
                            icon={<MaterialCommunityIcons name="web" size={moderateScale(20)} color="#FFFFFF" />}
                            title="Website"
                            value={website}
                            onPress={openWeb}
                        />
                    </View>
                </View>
            </ScrollView>
        </GradientWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingTop: verticalScale(18),
    },

    card: {
        borderRadius: moderateScale(20),
        padding: scale(14),

    },
    heroImg: {
        borderRadius: moderateScale(16),
        marginBottom: verticalScale(8),
        alignSelf: "center",
    },

    rowWrap: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        borderRadius: moderateScale(38),
        borderWidth: 1,
        borderColor: "#D3D3D3",
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(12),
    },
    iconTxt: {
        fontSize: moderateScale(20),
        color: COLORS.white,
    },

    rowTitle: {
        fontSize: moderateScale(16),
        color: COLORS.text,
        fontWeight: "700",
    },
    rowValue: {
        marginTop: verticalScale(2),
        fontSize: moderateScale(16.5),
        color: COLORS.subText,
        fontWeight: "400",

    },
    iconBadge: {
        width: scale(42),
        height: scale(42),
        borderRadius: moderateScale(21),
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(12),
        borderRadius: moderateScale(30),
        backgroundColor: COLORS.brand,
    }
});
