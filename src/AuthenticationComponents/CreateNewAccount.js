import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Image,
    Modal,
    FlatList,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { scale, verticalScale } from "react-native-size-matters";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Feather";
import CustomTextInput from "../Constants/CustomTextInput";
import CustomButton from "../Constants/CustomButton";
import Colors from "../Constants/ColorConstants";
import LogoIcon from "../AssetsComponent/Frame 1000004256.png";
import GradientWrapper from "../Constants/GradientWrapper";

const CreateNewAccount = ({ navigation }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [agreeTerms, setAgreeTerms] = useState(false);

    const [services, setServices] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);

    const items = [
        { label: "Equity Cash", value: "equity", icon: "trending-up" },
        { label: "Stock Future", value: "stock_future", icon: "bar-chart" },
        { label: "Index Future", value: "index_future", icon: "activity" },
        { label: "Index Option", value: "index_option", icon: "pie-chart" },
        { label: "Index Option 2", value: "index_option_2", icon: "layers" },
    ];

    const toggleService = (val) => {
        if (services.includes(val)) {
            setServices((prev) => prev.filter((v) => v !== val));
        } else {
            setServices((prev) => [...prev, val]);
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
        >
            <GradientWrapper>
                <ScrollView contentContainerStyle={styles.scroll}>
                    <View style={styles.logoContainer}>
                        <Image
                            source={LogoIcon}
                            style={styles.logoImage}
                            resizeMode="contain"
                        />
                    </View>

                    <Text style={styles.title}>Sign In</Text>

                    <CustomTextInput
                        label="Name"
                        placeholder="Enter your name..."
                        iconName="user"
                    />
                    <CustomTextInput
                        label="Email Address"
                        placeholder="Enter your email address..."
                        iconName="mail"
                    />
                    <CustomTextInput
                        label="Phone Number"
                        placeholder="Enter your phone number..."
                        iconName="phone"
                    />
                    <CustomTextInput
                        label="Password"
                        placeholder="Enter your password..."
                        iconName="lock"
                        secureTextEntry={!showPassword}
                        isPassword={true}
                        value={password}
                        onChangeText={setPassword}
                        rightIcon={
                            <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)}>
                                <Icon
                                    name={showPassword ? "eye-off" : "eye"}
                                    size={20}
                                    color="#9CA3AF"
                                />
                            </TouchableOpacity>
                        }
                    />
                    <CustomTextInput
                        label="Confirm Password"
                        placeholder="Confirm your password..."
                        iconName="lock"
                        secureTextEntry={!showPassword}
                        isPassword={true}
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        rightIcon={
                            <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)}>
                                <Icon
                                    name={showPassword ? "eye-off" : "eye"}
                                    size={20}
                                    color="#9CA3AF"
                                />
                            </TouchableOpacity>
                        }
                    />

                    {/* Custom Dropdown Trigger */}
                    <Text style={styles.dropdownLabel}>Select Trading Services</Text>
                    <TouchableOpacity
                        style={styles.dropdownButton}
                        onPress={() => setModalVisible(true)}
                    >
                        <Text style={styles.dropdownText}>
                            {services.length > 0
                                ? `${services.length} Selected`
                                : "Select Services..."}
                        </Text>
                        <Icon name="chevron-down" size={20} color="#333" />
                    </TouchableOpacity>

                    <Modal
                        visible={modalVisible}
                        animationType="slide"
                        transparent
                        onRequestClose={() => setModalVisible(false)}
                    >
                        <View style={styles.modalOverlay}>
                            <View style={styles.bottomSheet}>
                                <View style={styles.modalHeader}>
                                    <Text style={styles.sheetTitle}>Select Services</Text>
                                    <TouchableOpacity onPress={() => setModalVisible(false)}>
                                        <Icon name="x" size={24} color="#333" />
                                    </TouchableOpacity>
                                </View>

                                <FlatList
                                    data={items}
                                    keyExtractor={(item) => item.value}
                                    renderItem={({ item }) => {
                                        const isSelected = services.includes(item.value);
                                        return (
                                            <TouchableOpacity
                                                style={[
                                                    styles.listItem,
                                                    isSelected && { backgroundColor: "#FFF5F5" },
                                                ]}
                                                onPress={() => toggleService(item.value)}
                                            >
                                                <Icon
                                                    name={isSelected ? "check-square" : "square"}
                                                    size={20}
                                                    color="#57534E"
                                                    style={{ marginRight: 10 }}
                                                />
                                                <Icon
                                                    name={item.icon}
                                                    size={20}
                                                    color="#333"
                                                    style={{ marginRight: 10 }}
                                                />
                                                <Text style={styles.listItemText}>{item.label}</Text>
                                            </TouchableOpacity>
                                        );
                                    }}
                                />
                            </View>
                        </View>
                    </Modal>

                    <View style={styles.termsContainer}>
                        <TouchableOpacity
                            onPress={() => setAgreeTerms((prev) => !prev)}
                            style={styles.checkbox}
                        >
                            <Icon
                                name={agreeTerms ? "check-square" : "square"}
                                size={20}
                                color={agreeTerms ? Colors.primary : "#9CA3AF"}
                            />
                        </TouchableOpacity>

                        <Text style={styles.termsText}>
                            Agree with all the{" "}
                            <Text style={styles.termsLink}>Terms and Conditions</Text>
                        </Text>
                    </View>

                    <CustomButton
                        title="Create Account"
                        onPress={() => {
                            if (!password || !confirmPassword) {
                                alert("Please fill in both password fields.");
                                return;
                            }
                            if (password !== confirmPassword) {
                                alert("Passwords do not match.");
                                return;
                            }
                            navigation.navigate("SignInScreen");
                        }}
                        style={styles.getStartedButton}
                    />

                    <TouchableOpacity>
                        <Text style={styles.forgotText}>I already have an account</Text>
                    </TouchableOpacity>
                </ScrollView>
            </GradientWrapper>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    scroll: {
        padding: scale(20),
        flexGrow: 1
    },
    logoContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: verticalScale(40),
    },
    title: {
        fontSize: scale(30),
        fontWeight: "700",
        textAlign: "center",
        lineHeight: scale(38),
        marginBottom: verticalScale(20),
    },

    dropdownLabel: {
        fontSize: scale(14),
        color: Colors.secondary,
        marginBottom: verticalScale(4),
        marginTop: verticalScale(1),
        fontWeight: "600",
    },
    dropdownButton: {
        borderWidth: 1,
        borderColor: "#E5E7EB",
        borderRadius: scale(25),
        paddingVertical: verticalScale(12),
        paddingHorizontal: scale(15),
        backgroundColor: "#fff",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    dropdownText: {
        fontSize: scale(14),
        color: "#333"
    },

    modalOverlay: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(0,0,0,0.3)",
    },
    bottomSheet: {
        height: "50%",
        backgroundColor: "#fff",
        borderTopLeftRadius: scale(20),
        borderTopRightRadius: scale(20),
        padding: scale(15),

    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: verticalScale(10),
    },
    sheetTitle: {
        fontSize: scale(16),
        fontWeight: "600",
        color: "#000"
    },

    listItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: verticalScale(10),
        borderBottomWidth: 0.5,
        borderColor: "#E5E7EB",
    },
    listItemText: {
        fontSize: scale(14),
        color: "#000"
    },

    termsContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 15
    },
    checkbox: {
        marginRight: scale(8)
    },
    termsText: {
        fontSize: scale(14),
        color: "#000"
    },
    termsLink: {
        textDecorationLine: "underline",
        color: Colors.primary
    },

    getStartedButton: {
        marginTop: verticalScale(10)
    },
    forgotText: {
        textAlign: "center",
        marginTop: verticalScale(10),
        color: Colors.primary,
        fontSize: scale(16),
        fontWeight: "600",
        borderBottomColor: Colors.primary,
        borderBottomWidth: 1,
        alignSelf: "center",
        paddingBottom: verticalScale(2),
    },
});

export default CreateNewAccount;
