import React, { useMemo, useRef, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    TouchableOpacity,
    Image,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Chatbot from '../../../../AssetsComponent/DIV-171.png'

const COLORS = {
    bg: "#FFFFFF",
    headerBg: "#FFFFFF",
    headerText: "#151D28",
    online: "#22C55E",

    botBubble: "#FFFAF0",
    botText: "#151D28",
    botBorder: "#FFA900",

    userBubble: "#FCC7D7",
    userText: "#151D28",

    chipBg: "#FFF3D9",
    chipText: "#151D28",
    chipBorder: "#FFA900",

    inputBg: "#F3F4F6",
    inputText: "#0F172A",
    inputIcon: "#6B7280",
    send: "#111827",

    timestamp: "#9CA3AF",
};

const INITIAL = [
    {
        id: "m1",
        role: "bot",
        text:
            "Hello! I’m your Support Bot. I’m here to help you with any questions or issues you might have. How can I assist you today?",
        time: "11:47 PM",
    },
    { id: "m2", role: "user", text: "TCS Hello! I’m your Support Bot. I’m here to help you with any questions or issues", time: "11:47 PM" },
    {
        id: "m3",
        role: "bot",
        text:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do Lorem ipsum dolor sit amet, consectetur adipiscing eli",
        time: "11:47 PM",
    },
];

const QUICK = ["Report an issue", "Billing question"];

export default function ChatScreen() {
    const [messages, setMessages] = useState(INITIAL);
    const [text, setText] = useState("");
    const listRef = useRef(null);

    const onSend = (val) => {
        const content = (val ?? text).trim();
        if (!content) return;

        const next = {
            id: String(Date.now()),
            role: "user",
            text: content,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };

        setMessages((prev) => [...prev, next]);
        setText("");
        setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 0);

        setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                {
                    id: String(Date.now() + 1),
                    role: "bot",
                    text:
                        "Thanks! I’ll check that for you. Could you share a bit more detail about the request?",
                    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                },
            ]);
            setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 0);
        }, 600);
    };

    const renderItem = ({ item }) => {
        const isUser = item.role === "user";
        return (
            <View style={[styles.row, isUser ? styles.rightRow : styles.leftRow]}>
                {!isUser && (
                    <Image
                        source={{ uri: "https://i.pravatar.cc/100?img=12" }}
                        style={styles.avatar}
                    />
                )}

                <View style={[styles.bubbleWrap, isUser ? styles.right : styles.left]}>
                    <View
                        style={[
                            styles.bubble,
                            isUser ? styles.userBubble : styles.botBubble,
                        ]}
                    >
                        <Text style={[styles.msgText, isUser ? styles.userText : styles.botText]}>
                            {item.text}
                        </Text>
                    </View>

                    {item.time ? (
                        <Text style={[styles.time, isUser ? styles.timeRight : styles.timeLeft]}>
                            {item.time}
                        </Text>
                    ) : null}
                </View>


            </View>
        );
    };

    const ListHeader = useMemo(
        () => (
            <>
                <View style={styles.quickWrap}>
                    {QUICK.map((q) => (
                        <TouchableOpacity
                            key={q}
                            style={styles.chip}
                            activeOpacity={0.8}
                            onPress={() => onSend(q)}
                        >
                            <Text style={styles.chipText}>{q}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </>
        ),
        []
    );

    return (
        <View style={styles.container}>
            <Header />

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
                keyboardVerticalOffset={Platform.OS === "ios" ? verticalScale(8) : 0}
            >
                <FlatList
                    ref={listRef}
                    data={messages}
                    renderItem={renderItem}
                    keyExtractor={(it) => it.id}
                    contentContainerStyle={styles.listPad}
                    ListHeaderComponent={ListHeader}
                    showsVerticalScrollIndicator={false}
                    onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
                    onLayout={() => listRef.current?.scrollToEnd({ animated: false })}
                />

                <InputBar
                    value={text}
                    onChangeText={setText}
                    onSend={() => onSend()}
                />
            </KeyboardAvoidingView>
        </View>
    );
}

function Header() {
    return (
        <View style={styles.header}>
            <View style={styles.headerSide}>
                <TouchableOpacity style={styles.iconBtn}>
                    <MaterialCommunityIcons
                        name="arrow-left"
                        size={moderateScale(30)}
                        color={COLORS.headerText}
                    />
                </TouchableOpacity>
            </View>

            <View style={styles.headerCenter}>
                <View style={styles.centerRow}>
                    <Image
                        source={Chatbot}
                        style={styles.centerAvatar}
                    />
                    <Text style={styles.centerTitle}>AI Assistant</Text>

                </View>
                <View style={styles.centerRow}>

                    <View style={styles.onlineDot} />
                    <Text style={styles.onlineText}>Online</Text>
                </View>
            </View>

            <View style={styles.headerSide} />
        </View>
    );
}


function InputBar({ value, onChangeText, onSend }) {
    return (
        <View style={styles.inputWrap}>
            <View style={styles.inputField}>
                <TouchableOpacity style={styles.iconInside} activeOpacity={0.7}>
                    <MaterialCommunityIcons
                        name="paperclip"
                        size={moderateScale(20)}
                        color={COLORS.inputIcon}
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.iconInside} activeOpacity={0.7}>
                    <MaterialCommunityIcons
                        name="emoticon-outline"
                        size={moderateScale(20)}
                        color={COLORS.inputIcon}
                    />
                </TouchableOpacity>

                <TextInput
                    style={styles.textInputInner}
                    placeholder="Type a message..."
                    placeholderTextColor={COLORS.timestamp}
                    value={value}
                    onChangeText={onChangeText}
                    multiline
                />
            </View>

            <TouchableOpacity style={styles.sendBtn} onPress={onSend} activeOpacity={0.85}>
                <MaterialCommunityIcons name="send" size={moderateScale(20)} color={COLORS.text} />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.bg },
    listPad: {
        paddingTop: verticalScale(6),
        paddingBottom: verticalScale(12),
    },

    header: {
        backgroundColor: COLORS.headerBg,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-start",     
        paddingVertical: verticalScale(10),
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: "#E5E7EB",
        paddingHorizontal: scale(12),         
    },

    headerSide: {
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(10),             
    },

    iconBtn: {
        width: scale(34),
        height: scale(34),
        alignItems: "center",
        justifyContent: "center",
        borderRadius: moderateScale(17),
    },

    headerCenter: {
        flex: 0,                              
        alignItems: "flex-start",          
        justifyContent: "center",
    },

    centerRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: scale(10),                       
    },

    centerAvatar: {
        width: scale(28),
        height: scale(28),
        borderRadius: scale(14),
    },

    centerTitle: {
        fontSize: moderateScale(16),
        fontWeight: "700",
        color: COLORS.headerText,
    },

    onlineDot: {
        width: scale(8),
        height: scale(8),
        backgroundColor: COLORS.online,
        borderRadius: scale(4),
        marginLeft: scale(30),  
    },

    onlineText: {
        color: COLORS.online,
        fontSize: moderateScale(12),
        fontWeight: "600",
    },

    quickWrap: {
        flexDirection: "row",
        gap: scale(10),
        paddingHorizontal: scale(40),
        paddingVertical: verticalScale(8),

    },
    chip: {
        paddingHorizontal: scale(12),
        paddingVertical: verticalScale(8),
        borderRadius: moderateScale(20),
        backgroundColor: COLORS.chipBg,
        borderWidth: 1,
        borderColor: COLORS.chipBorder,
    },
    chipText: { color: COLORS.chipText, fontWeight: "600" },

    row: { flexDirection: "row", marginBottom: verticalScale(8), paddingHorizontal: scale(12), },
    leftRow: { justifyContent: "flex-start" },
    rightRow: { justifyContent: "flex-end" },
    avatar: {
        width: scale(28),
        height: scale(28),
        borderRadius: scale(14),
        marginRight: scale(8),
        marginTop: verticalScale(2),
    },
    bubbleWrap: { maxWidth: "80%" },
    left: { alignItems: "flex-start" },
    right: { alignItems: "flex-end" },

    bubble: {
        borderRadius: moderateScale(16),
        paddingHorizontal: scale(12),
        paddingVertical: verticalScale(10),
    },
    botBubble: {
        backgroundColor: COLORS.botBubble,
        borderWidth: 1,
        borderColor: COLORS.botBorder,
    },
    userBubble: { backgroundColor: COLORS.userBubble },

    msgText: { fontSize: moderateScale(13), lineHeight: moderateScale(18) },
    botText: { color: COLORS.botText },
    userText: { color: COLORS.userText },

    time: {
        fontSize: moderateScale(11),
        color: COLORS.timestamp,
        marginTop: verticalScale(4),
    },
    timeLeft: { alignSelf: "flex-start" },
    timeRight: { alignSelf: "flex-end" },

    userPinWrap: {
        alignSelf: "flex-end",
        marginLeft: scale(6),
        marginBottom: verticalScale(6),
    },
    userPin: {
        width: scale(22),
        height: scale(22),
        borderRadius: scale(11),
        backgroundColor: "#F2A5B7",
        alignItems: "center",
        justifyContent: "center",
    },

    inputWrap: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(8),
        gap: scale(8),
        backgroundColor: COLORS.bg,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: "#E5E7EB",
    },

    // NEW: rounded field that contains icons + text input
    inputField: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.inputBg,
        borderRadius: moderateScale(22),
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(6),
        minHeight: verticalScale(36),
        maxHeight: verticalScale(120),
    },
    iconInside: {
        width: scale(32),
        height: scale(32),
        borderRadius: moderateScale(16),
        alignItems: "center",
        justifyContent: "center",
        marginRight: scale(4),
    },
    textInputInner: {
        flex: 1,
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(4),
        color: COLORS.inputText,
        textAlignVertical: "center",
    },

    sendBtn: {
        width: scale(40),
        height: scale(40),
        borderRadius: moderateScale(50),
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: COLORS.inputBg,
    },
});
