import React, { useEffect, useRef, useState } from "react";
import {
    View, Text, StyleSheet, Pressable, Animated, Dimensions,
    TextInput, KeyboardAvoidingView, Platform, ScrollView
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import NotchedSheetTop from '../../../../Constants/NotchedSheetTop'
const H = Dimensions.get("window").height;

export default function AddCardSheet({ visible, onClose, onSubmit }) {
    const [name, setName] = useState("Vivek vivek");
    const [number, setNumber] = useState("1234  4567  7890  1234");
    const [expiry, setExpiry] = useState("02/24");
    const [cvv, setCvv] = useState("");

    const y = useRef(new Animated.Value(H)).current;
    const scrollRef = useRef(null);

    useEffect(() => {
        if (visible) {
            Animated.spring(y, { toValue: 0, useNativeDriver: true, bounciness: 6, speed: 14 }).start();
        } else {
            Animated.timing(y, { toValue: H, duration: 180, useNativeDriver: true }).start();
        }
    }, [visible]);

    const close = () => onClose && onClose();

    const submit = () => {
        onSubmit?.({ name, number, expiry, cvv });
        close();
    };

    const formatCard = (v) =>
        v.replace(/[^\d]/g, "").slice(0, 16).replace(/(\d{4})/g, "$1  ").trim();

    const formatExpiry = (v) => {
        const d = v.replace(/[^\d]/g, "").slice(0, 4);
        if (d.length <= 2) return d;
        return d.slice(0, 2) + "/" + d.slice(2);
    };

    const scrollToCTA = () => {
        requestAnimationFrame(() => {
            scrollRef.current?.scrollToEnd({ animated: true });
        });
    };

    if (!visible) return null;

    return (
        <>
            <Pressable style={StyleSheet.absoluteFill} onPress={close}>
                <View style={styles.scrim} />
            </Pressable>

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === "ios" ? 12 : 0}
                pointerEvents="box-none"
                style={StyleSheet.absoluteFill}
            >

                <Animated.View style={[styles.sheet, { transform: [{ translateY: y }] }]}>
                    <NotchedSheetTop
                        backdropColor="rgba(0,0,0,0.45)"
                        pillColor="#FDAF17"
                        onPress={close}
                    />


                    <ScrollView
                        ref={scrollRef}
                        keyboardShouldPersistTaps="handled"
                        contentContainerStyle={styles.content}
                    >
                        <Text style={styles.title}>Add New Card</Text>

                        <View style={styles.field}>
                            <Text style={styles.label}>Name on card</Text>
                            <TextInput
                                value={name}
                                onChangeText={setName}
                                onFocus={scrollToCTA}
                                placeholder="Full name"
                                style={styles.input}
                                placeholderTextColor="#9CA3AF"
                                returnKeyType="next"
                            />
                        </View>

                        <View style={styles.field}>
                            <Text style={styles.label}>Card number</Text>
                            <TextInput
                                value={number}
                                onChangeText={(t) => setNumber(formatCard(t))}
                                onFocus={scrollToCTA}
                                keyboardType="numeric"
                                placeholder="1234  5678  9012  3456"
                                style={styles.input}
                                maxLength={22}
                                placeholderTextColor="#9CA3AF"
                                returnKeyType="next"
                            />
                        </View>

                        <View style={styles.row}>
                            <View style={[styles.field, { flex: 1, marginRight: scale(8) }]}>
                                <Text style={styles.label}>Expiry date</Text>
                                <TextInput
                                    value={expiry}
                                    onChangeText={(t) => setExpiry(formatExpiry(t))}
                                    onFocus={scrollToCTA}
                                    keyboardType="numeric"
                                    placeholder="MM/YY"
                                    style={styles.input}
                                    maxLength={5}
                                    placeholderTextColor="#9CA3AF"
                                    returnKeyType="next"
                                />
                            </View>
                            <View style={[styles.field, { flex: 1, marginLeft: scale(8) }]}>
                                <Text style={styles.label}>CVV</Text>
                                <TextInput
                                    value={cvv}
                                    onChangeText={setCvv}
                                    onFocus={scrollToCTA}
                                    keyboardType="number-pad"
                                    secureTextEntry
                                    placeholder="•••"
                                    style={styles.input}
                                    maxLength={4}
                                    placeholderTextColor="#9CA3AF"
                                    returnKeyType="done"
                                />
                            </View>
                        </View>

                        <View style={{ height: verticalScale(8) }} />

                        <Pressable onPress={submit} style={styles.cta}>
                            <Text style={styles.ctaTxt}>ADD CARD</Text>
                        </Pressable>

                        <View style={{ height: verticalScale(16) }} />
                    </ScrollView>
                </Animated.View>
            </KeyboardAvoidingView>
        </>
    );
}

const COLORS = {
    brand: "#FDAF17",
    text: "#111827",
    scrim: "rgba(0,0,0,0.45)",
    divider: "#E5E7EB",
    hint: "#9CA3AF",
    white: "#FFFFFF",
};

const styles = StyleSheet.create({
    scrim: { flex: 1, backgroundColor: COLORS.scrim },
    sheet: {
        position: "absolute",
        left: 0, right: 0, bottom: 0,
        backgroundColor: COLORS.white,
        paddingTop: verticalScale(6),
        borderTopLeftRadius: moderateScale(22),
        borderTopRightRadius: moderateScale(22),
        maxHeight: H * 0.9,
    },
    grabWrap: { alignItems: "center", paddingVertical: verticalScale(6) },
    grab: {
        width: scale(60), height: verticalScale(6),
        backgroundColor: "#E6E6E6", borderRadius: scale(6),
    },
    content: {
        paddingHorizontal: scale(18),
        paddingBottom: verticalScale(12),
    },
    title: {
        fontSize: moderateScale(22),
        fontWeight: "700",
        color: COLORS.text,
        marginTop: verticalScale(6),
        marginBottom: verticalScale(10),
    },
    field: { marginBottom: verticalScale(10) },
    label: {
        fontSize: moderateScale(12),
        color: COLORS.hint,
        marginBottom: verticalScale(6),
        fontWeight: "400",
    },
    input: {
        height: verticalScale(42),
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: COLORS.divider,
        fontSize: moderateScale(16),
        color: COLORS.text,
        paddingVertical: 0,
        fontWeight: "400",
    },
    row: { flexDirection: "row" },
    cta: {
        marginTop: verticalScale(14),
        backgroundColor: COLORS.brand,
        height: verticalScale(46),
        borderRadius: scale(26),
        alignItems: "center",
        justifyContent: "center",
    },
    ctaTxt: { color: COLORS.white, fontWeight: "800", fontSize: moderateScale(14.5) },
});
