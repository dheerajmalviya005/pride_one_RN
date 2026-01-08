import React, { createContext, useContext, useMemo, useRef, useState } from "react";
import { Animated, Dimensions, PanResponder, Pressable, StyleSheet, View, Text } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import { MENU_ITEMS, MORE_CHILD_KEYS } from "./menuConfig";
import Entypo from 'react-native-vector-icons/Entypo';
import ConfirmDeleteModal from '../../ComponentScreens/ModelsComponents/ConfirmDeleteModal'
import { ROUTES } from '../menuRoutes'
const W = Dimensions.get("window").width;
const MENU_W = Math.min(W * 0.78, scale(300));

const COLORS = {
    brand: "#FDAF17",
    brandDark: "#FDAF17",
    white: "#FFFFFF",
    text: "#101114",
    icon: "#262B33",
    highlight: "#FFC84D",
    danger: "#FF0008",
    divider: "#E8E8ED",
    scrim: "rgba(0,0,0,0.35)",
};

const MenuCtx = createContext(null);

export const MenuProvider = ({ children }) => {
    const [activeKey, setActiveKey] = useState("ipo");
    const [items, setItems] = useState(MENU_ITEMS);
    const [showDelete, setShowDelete] = useState(false);
    const tx = useRef(new Animated.Value(-MENU_W)).current;
    const [visible, setVisible] = useState(false);
    const [showMore, setShowMore] = useState(false);
    const open = () => {
        setVisible(true);
        Animated.spring(tx, { toValue: 0, useNativeDriver: true, bounciness: 6, speed: 12 }).start();
    };
    const close = () => {
        setShowMore(false);
        Animated.spring(tx, { toValue: -MENU_W, useNativeDriver: true, bounciness: 0, speed: 20 })
            .start(() => setVisible(false));
    };
    const toggle = () => (visible ? close() : open());  
    const activate = (k) => setActiveKey(k);

    const pan = useRef(
        PanResponder.create({
            onMoveShouldSetPanResponder: (_, g) => g.dx < -10 || g.dy > 10 || g.dy < -10,
            onPanResponderMove: (_, g) => {
                const v = Math.max(-MENU_W, Math.min(0, g.dx));
                tx.setValue(v);
            },
            onPanResponderRelease: (_, g) => {
                if (g.dx < -MENU_W * 0.35) close();
                else open();
            },
        })
    ).current;

    const ctx = useMemo(
        () => ({ open, close, toggle, activate, activeKey, setItems }),
        [activeKey, visible]
    );

    const hasItems = items && items.length > 0;
    const lastItem = hasItems ? items[items.length - 1] : null;
    const LastIcon = lastItem ? lastItem.Icon : null;
    const handleConfirmDelete = async () => {
        setShowDelete(false);
        onDelete.current && onDelete.current();
    };
    return (
        <MenuCtx.Provider value={ctx}>
            {children}

            {visible && (
                <Pressable style={StyleSheet.absoluteFill} onPress={close}>
                    <View style={{ flex: 1, backgroundColor: COLORS.scrim }} />
                </Pressable>
            )}

            <Animated.View
                style={[
                    styles.sheet,
                    { width: MENU_W, transform: [{ translateX: tx }] },
                ]}
                {...pan.panHandlers}
            >
                <View style={styles.header}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>M</Text>
                    </View>
                    <Text style={styles.menuTitle}>Menu</Text>
                    <Pressable onPress={close} style={styles.headerRightBtn} hitSlop={10}>
                        <Entypo name="chevron-right" size={52} color="#FFFFFF" />
                    </Pressable>
                    <View />
                </View>

                <View style={styles.listWrap}>
                    {(items || [])
                        .slice(0, Math.max(0, (items || []).length - 1))
                        .map((it) => {
                            if (MORE_CHILD_KEYS.includes(it.key)) return null;

                            if (it.key === "more") {
                                const IconComp = it.Icon;
                                const childItems = (items || []).filter((c) =>
                                    MORE_CHILD_KEYS.includes(c.key)
                                );

                                return (
                                    <React.Fragment key="more">
                                        <Pressable
                                            onPress={() => setShowMore((prev) => !prev)}
                                            style={[styles.row, showMore && styles.rowActive]}
                                        >
                                            <View style={[styles.iconWrap, showMore && styles.iconActive]}>
                                                <IconComp color={showMore ? COLORS.text : COLORS.icon} />
                                            </View>
                                            <Text
                                                style={[styles.label, showMore && styles.labelActive]}
                                                numberOfLines={1}
                                            >
                                                {it.label}
                                            </Text>
                                            <Entypo
                                                name={showMore ? "chevron-up" : "chevron-down"}
                                                size={18}
                                                color={COLORS.icon}
                                            />
                                        </Pressable>

                                        {showMore && (
                                            <View style={styles.moreGroup}>
                                                {childItems.map((child) => {
                                                    const ChildIcon = child.Icon;
                                                    const isActive = activeKey === child.key;
                                                    return (
                                                        <Pressable
                                                            key={child.key}
                                                            onPress={() => {
                                                                setActiveKey(child.key);
                                                                close();
                                                                const screen = ROUTES[child.key];
                                                                if (screen) {
                                                                    onItemPress.current && onItemPress.current(child);
                                                                }
                                                            }}
                                                            style={[
                                                                styles.row,
                                                                styles.moreRow,
                                                                isActive && styles.rowActive,
                                                            ]}
                                                        >
                                                            <View
                                                                style={[
                                                                    styles.iconWrap,
                                                                    styles.moreIconWrap,
                                                                    isActive && styles.iconActive,
                                                                ]}
                                                            >
                                                                <ChildIcon
                                                                    color={isActive ? COLORS.text : COLORS.icon}
                                                                    size={18}
                                                                />
                                                            </View>
                                                            <Text
                                                                style={[
                                                                    styles.label,
                                                                    styles.moreLabel,
                                                                    isActive && styles.labelActive,
                                                                ]}
                                                                numberOfLines={1}
                                                            >
                                                                {child.label}
                                                            </Text>
                                                        </Pressable>
                                                    );
                                                })}
                                            </View>
                                        )}
                                    </React.Fragment>
                                );
                            }

                            const Active = activeKey === it.key;
                            const IconComp = it.Icon;

                            return (
                                <Pressable
                                    key={it.key}
                                    onPress={() => {
                                        setActiveKey(it.key);
                                        close();
                                        if (it.key === "delete") {
                                            setTimeout(() => setShowDelete(true), 120);
                                            return;
                                        }
                                        const screen = ROUTES[it.key];
                                        if (screen) {
                                            onItemPress.current && onItemPress.current(it);
                                        }
                                    }}
                                    style={[styles.row, Active && styles.rowActive]}
                                >
                                    <View style={[styles.iconWrap, Active && styles.iconActive]}>
                                        <IconComp color={Active ? COLORS.text : COLORS.icon} />
                                    </View>
                                    <Text
                                        style={[styles.label, Active && styles.labelActive]}
                                        numberOfLines={1}
                                    >
                                        {it.label}
                                    </Text>
                                </Pressable>
                            );
                        })}
                    {lastItem && (
                        <Pressable
                            onPress={() => {
                                setActiveKey(lastItem.key);
                                close();
                                setTimeout(() => setShowDelete(true), 120);
                            }}
                            style={styles.row}
                        >
                            <View style={styles.iconWrap}>
                                {LastIcon && <LastIcon color={COLORS.danger} />}
                            </View>
                            <Text
                                style={[styles.label, { color: COLORS.danger, fontWeight: "700" }]}
                            >
                                {lastItem.label}
                            </Text>
                        </Pressable>
                    )}
                </View>

                <View style={styles.footer}>
                    <Pressable onPress={() => { close(); onLogout.current && onLogout.current(); }} style={styles.logoutBtn}>
                        <Text style={styles.logoutText}>Logout</Text>
                    </Pressable>
                </View>
            </Animated.View>
            <ConfirmDeleteModal
                visible={showDelete}
                onClose={() => setShowDelete(false)}
                onConfirm={handleConfirmDelete}
            />
        </MenuCtx.Provider>
    );
};


const onItemPress = { current: undefined };
const onLogout = { current: undefined };
const onDelete = { current: undefined };
export const useMenu = () => {
    const ctx = useContext(MenuCtx);
    if (!ctx) throw new Error("useMenu must be used inside <MenuProvider />");
    return {
        ...ctx,
        registerOnSelect(cb) { onItemPress.current = cb; },
        registerOnLogout(cb) { onLogout.current = cb; },
        registerOnDelete(cb) { onDelete.current = cb; }
    };
};

const styles = StyleSheet.create({
    sheet: {
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        backgroundColor: COLORS.white,
        elevation: 20,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        borderRightWidth: StyleSheet.hairlineWidth,
        borderRightColor: COLORS.divider,
        borderTopRightRadius: 10,
    },

    header: {
        backgroundColor: COLORS.brand,
        flexDirection: "row",
        alignItems: "center",
        borderTopRightRadius: 10,
        gap: 8, // thoda sa kam gap
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(6),
    },
    moreGroup: {
        marginLeft: scale(18),
        marginTop: verticalScale(2),
    },
    moreRow: {
        paddingVertical: verticalScale(4),
    },
    moreIconWrap: {
        width: scale(20),
        height: scale(20),
        marginRight: scale(6),
    },
    moreLabel: {
        fontSize: moderateScale(14),
    },

    avatar: {
        width: scale(34),
        height: scale(34),
        borderRadius: scale(17),
        backgroundColor: COLORS.white,
        alignItems: "center",
        justifyContent: "center",
    },
    avatarText: {
        fontSize: moderateScale(12),
        fontWeight: "700",
        color: COLORS.brandDark,
    },

    menuTitle: {
        flex: 1,
        fontSize: moderateScale(20), // pehle 24
        fontWeight: "800",
        color: COLORS.white,
    },

    listWrap: {
        paddingVertical: verticalScale(4), // pehle 10
        paddingHorizontal: scale(6),
        flex: 1,
    },

    row: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(6), // pehle 10 – items ke beech ka gap kam
        paddingHorizontal: scale(8),
        borderRadius: moderateScale(10),
    },
    rowActive: { backgroundColor: COLORS.highlight },

    iconWrap: {
        width: scale(24),
        height: scale(24),
        borderRadius: scale(6),
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(8),
    },
    iconActive: { backgroundColor: COLORS.white },

    label: {
        flex: 1,
        fontSize: moderateScale(15), // pehle 18 – font chhota
        color: COLORS.text,
        fontWeight: "500",
    },
    labelActive: { color: COLORS.text },

    footer: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: COLORS.divider,
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(6), // kam spacing
        alignItems: "center",
        justifyContent: "center",
    },

    logoutBtn: {
        flexDirection: "row",
        alignItems: "center",
    },
    logoutText: {
        fontSize: moderateScale(18), // pehle 25
        color: COLORS.text,
        fontWeight: "700",
    },

    headerRightBtn: {
        padding: scale(4),
        borderRadius: scale(16),
        alignItems: "center",
        justifyContent: "center",
    },
});

