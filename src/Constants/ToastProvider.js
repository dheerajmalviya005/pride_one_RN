import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { Animated, Easing, SafeAreaView, View, Text, TouchableOpacity, StyleSheet } from "react-native";

const ToastCtx = createContext({ showToast: () => { }, hideToast: () => { } });

export function ToastProvider({ children }) {
    const [visible, setVisible] = useState(false);
    const [opts, setOpts] = useState({ type: "info", title: "", message: "", duration: 3000 });
    const translateY = useRef(new Animated.Value(-120)).current; 
    const opacity = useRef(new Animated.Value(0)).current;
    const timerRef = useRef(null);

    const hideToast = useCallback((immediate = false) => {
        if (timerRef.current) clearTimeout(timerRef.current);
        const anim = [
            Animated.timing(opacity, { toValue: 0, duration: immediate ? 50 : 180, useNativeDriver: true }),
            Animated.timing(translateY, { toValue: -120, duration: immediate ? 80 : 220, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        ];
        Animated.parallel(anim).start(() => setVisible(false));
    }, [opacity, translateY]);

    const showToast = useCallback(({ type = "info", title = "", message = "", duration = 3000 } = {}) => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setOpts({ type, title, message, duration });
        setVisible(true);

        translateY.setValue(-120);
        opacity.setValue(0);
        Animated.parallel([
            Animated.timing(translateY, { toValue: 0, duration: 240, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
            Animated.timing(opacity, { toValue: 1, duration: 180, useNativeDriver: true }),
        ]).start();

        timerRef.current = setTimeout(() => hideToast(), duration);
    }, [hideToast, opacity, translateY]);

    const value = useMemo(() => ({ showToast, hideToast }), [showToast, hideToast]);

    const themeByType = {
        success: { bg: "#0f9d58", text: "#fff" },
        error: { bg: "#d93025", text: "#fff" },
        info: { bg: "#1a73e8", text: "#fff" },
        warn: { bg: "#f9ab00", text: "#fff" },
    }[opts.type] || { bg: "#1a73e8", text: "#fff" };

    return (
        <ToastCtx.Provider value={value}>
            {children}

            {visible ? (
                <Animated.View
                    pointerEvents="box-none"
                    style={[styles.container, { opacity, transform: [{ translateY }] }]}
                >
                    <SafeAreaView style={styles.safeArea} pointerEvents="box-none">
                        <View style={[styles.card, { backgroundColor: themeByType.bg }]}>
                            <View style={{ flex: 1 }}>
                                {!!opts.title && <Text style={[styles.title, { color: themeByType.text }]} numberOfLines={1}>{opts.title}</Text>}
                                {!!opts.message && <Text style={[styles.msg, { color: themeByType.text }]} numberOfLines={3}>{opts.message}</Text>}
                            </View>
                            <TouchableOpacity onPress={() => hideToast()} style={styles.closeBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                                <Text style={[styles.closeText, { color: themeByType.text }]}>✕</Text>
                            </TouchableOpacity>
                        </View>
                    </SafeAreaView>
                </Animated.View>
            ) : null}
        </ToastCtx.Provider>
    );
}

export const useToast = () => useContext(ToastCtx);

const styles = StyleSheet.create({
    container: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
    },
    safeArea: { paddingHorizontal: 12 },
    card: {
        marginTop: 8,
        borderRadius: 14,
        paddingVertical: 10,
        paddingHorizontal: 12,
        flexDirection: "row",
        alignItems: "flex-start",
        shadowColor: "#000",
        shadowOpacity: 0.18,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 8,
    },
    title: { fontSize: 15, fontWeight: "700", marginBottom: 2 },
    msg: { fontSize: 13.5, opacity: 0.95 },
    closeBtn: { paddingLeft: 10, paddingTop: 2 },
    closeText: { fontSize: 16, fontWeight: "700", opacity: 0.9 },
});
