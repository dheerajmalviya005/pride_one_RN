import React, { useEffect, useRef } from "react";
import {
    Modal,
    View,
    Text,
    Pressable,
    StyleSheet,
    Animated,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

const COLORS = {
    brand: "#FDAF17",
    brandDark: "#FDAF17",
    white: "#FFFFFF",
    text: "#101114",
    danger: "#FF0008",
    scrim: "rgba(0,0,0,0.45)",
    divider: "#FF0008",
};

const ConfirmDeleteModal = ({ visible, onClose, onConfirm }) => {
    const fade = useRef(new Animated.Value(0)).current;
    const pop = useRef(new Animated.Value(0.92)).current;

    useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.timing(fade, { toValue: 1, duration: 150, useNativeDriver: true }),
                Animated.spring(pop, { toValue: 1, useNativeDriver: true, speed: 14, bounciness: 6 }),
            ]).start();
        } else {
            fade.setValue(0);
            pop.setValue(0.92);
        }
    }, [visible]);

    return (
        <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
            <Animated.View style={[styles.scrim, { opacity: fade }]} />

            <View style={styles.centerWrap} pointerEvents="box-none">
                <Animated.View style={[styles.card, { transform: [{ scale: pop }] }]}>
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>Delete Account</Text>

                        <Pressable hitSlop={10} onPress={onClose} style={styles.closeBtn}>
                            <Text style={styles.closeTxt}>✕</Text>
                        </Pressable>
                    </View>

                    <View style={styles.body}>
                        <Text style={styles.bodyText}>
                            Are you sure you want to deletethis account ?
                        </Text>
                    </View>

                    <View style={styles.footer}>
                        <Pressable onPress={onClose} style={styles.btnNo}>
                            <Text style={styles.btnNoTxt}>NO</Text>
                        </Pressable>

                        <Pressable onPress={onConfirm} style={styles.btnYes}>
                            <Text style={styles.btnYesTxt}>YES</Text>
                        </Pressable>
                    </View>
                </Animated.View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    scrim: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: COLORS.scrim,
    },
    centerWrap: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: scale(24),
    },
    card: {
        width: "100%",
        borderRadius: moderateScale(12),
        backgroundColor: COLORS.white,
        overflow: "hidden",
        elevation: 10,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 6 },
    },
    header: {
        backgroundColor: COLORS.brand,
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(16),
        alignItems: "center",
        justifyContent: "center",
    },
    headerTitle: {
        fontSize: moderateScale(18),
        fontWeight: "500",
        color: COLORS.white,
    },
    closeBtn: {
        position: "absolute",
        right: scale(12),
        top: verticalScale(8),
        width: scale(28),
        height: scale(28),
        borderRadius: scale(14),
        alignItems: "center",
        justifyContent: "center",
    },
    closeTxt: {
        color: COLORS.white,
        fontSize: moderateScale(14),
        fontWeight: "800",
    },
    body: {
        paddingHorizontal: scale(16),
        paddingVertical: verticalScale(18),
    },
    bodyText: {
        fontSize: moderateScale(18),
        color: COLORS.text,
        textAlign: "left",
        lineHeight: moderateScale(20),
        fontWeight: "500",

    },
    footer: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: scale(12),
        paddingHorizontal: scale(16),
        paddingBottom: verticalScale(14),
        paddingTop: verticalScale(4),
    },
    btnNo: {
        flex: 1,
        backgroundColor: COLORS.brand,
        paddingVertical: verticalScale(10),
        borderRadius: moderateScale(10),
        alignItems: "center",
        justifyContent: "center",
    },
    btnNoTxt: {
        color: COLORS.white,
        fontWeight: "800",
        fontSize: moderateScale(14),
    },
    btnYes: {
        flex: 1,
        backgroundColor: "#FFDDDD",
        paddingVertical: verticalScale(10),
        borderRadius: moderateScale(10),
        borderWidth: 1,
        borderColor: COLORS.divider,
        alignItems: "center",
        justifyContent: "center",
    },
    btnYesTxt: {
        color: COLORS.danger,
        fontWeight: "800",
        fontSize: moderateScale(14),
    },
});

export default ConfirmDeleteModal;
