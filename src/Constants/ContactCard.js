import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Icon from "react-native-vector-icons/MaterialIcons";

const ContactCard = ({ icon, title, value }) => {
    return (
        <View style={styles.box}>
            <View style={styles.iconCircle}>
                <Icon name={icon} size={scale(28)} color="#fff" />
            </View>

            <View style={styles.info}>
                <Text style={styles.label}>{title}</Text>
                <Text style={styles.text}>{value}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    box: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#eee",
        borderRadius: scale(10),
        padding: scale(12),
        marginBottom: verticalScale(12),
        backgroundColor: "#fff",
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 5,
    },
    iconCircle: {
        width: scale(50),
        height: scale(50),
        borderRadius: scale(25),
        backgroundColor: "#F7A600",
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(12),
    },
    info: { flex: 1 },
    label: {
        fontSize: moderateScale(16),
        fontWeight: "700",
        color: "#000",
    },
    text: {
        fontSize: moderateScale(16),
        color: "#444",
                fontWeight: "400",
        marginTop: verticalScale(2),
    },
});

export default ContactCard;
