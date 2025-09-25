import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Platform,
    Modal,
    Dimensions,
} from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import Header from "../../../Constants/HeaderReusble";
import Colors from "../../../Constants/ColorConstants";
import { SafeAreaView } from "react-native-safe-area-context";
import DateTimePicker from "@react-native-community/datetimepicker";
import Icon from "react-native-vector-icons/MaterialIcons";
import GradientWrapper from "../../../Constants/GradientWrapper";
const screenHeight = Dimensions.get("window").height;

/* ----------------- State Bottom Sheet ----------------- */
const StateBottomSheet = ({ visible, onClose, options, selected, onChange }) => {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={[styles.modalContent, { height: screenHeight * 0.4 }]}>
                    {/* Header */}
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalHeading}>Select State</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Icon name="close" size={22} color="#333" />
                        </TouchableOpacity>
                    </View>

                    <ScrollView>
                        {options.map((opt, idx) => (
                            <TouchableOpacity
                                key={idx}
                                style={styles.option}
                                onPress={() => {
                                    onChange(opt);
                                    onClose();
                                }}
                            >
                                <View
                                    style={[
                                        styles.modalRadio,
                                        selected === opt && styles.modalRadioChecked,
                                    ]}
                                >
                                    {selected === opt && <Text style={styles.tick}>✓</Text>}
                                </View>
                                <Text style={styles.optionText}>{opt}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

/* ----------------- Single Select Dropdown ----------------- */
/* ----------------- Single Select Dropdown ----------------- */
const SingleSelectDropdown = ({ label, options, selected, onChange }) => {
    const [open, setOpen] = useState(false);

    return (

        <View style={{ marginBottom: verticalScale(12) }}>
            <TouchableOpacity
                style={[styles.input, styles.dropdownInput]}
                onPress={() => setOpen(!open)}
            >
                <Text style={{ color: selected ? "#000" : "#999", flex: 1 }}>
                    {selected || label}
                </Text>
                <Icon name="keyboard-arrow-down" size={22} color="#666" />
            </TouchableOpacity>

            {open && (
                <View style={styles.dropdown}>
                    {options.map((opt, idx) => (
                        <TouchableOpacity
                            key={idx}
                            style={styles.option}
                            onPress={() => {
                                onChange(opt);
                                setOpen(false);
                            }}
                        >
                            <View
                                style={[
                                    styles.radio,
                                    selected === opt && styles.radioChecked,
                                ]}
                            />
                            <Text style={styles.optionText}>{opt}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}
        </View>
    );
};

const PanCardKYC2 = () => {
    const [form, setForm] = useState({
        fullName: "",
        fatherName: "",
        alternateMobile: "",
        dob: "",
        city: "",
        address: "",
        pincode: "",
        occupation: "",
    });

    const [showDate, setShowDate] = useState(false);

    const [nationality, setNationality] = useState("");
    const [gender, setGender] = useState("");
    const [maritalStatus, setMaritalStatus] = useState("");
    const [selectedState, setSelectedState] = useState("");
    const [stateModalVisible, setStateModalVisible] = useState(false);

    const handleChange = (key, value) => {
        setForm({ ...form, [key]: value });
    };

    return (
        <GradientWrapper>
        <SafeAreaView style={styles.root} edges={["left", "right"]}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
            <Header title="KYC" />

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                {/* ---------- Stepper ---------- */}
                <View style={styles.stepper}>
                    <View style={styles.step}>
                        <View style={[styles.circle, styles.activeCircle]}>
                            <Text style={styles.circleText}>1</Text>
                        </View>
                        <Text style={styles.stepLabel}>Pan Card</Text>
                    </View>
                    <View style={[styles.line, styles.activeLine]} />
                    <View style={styles.step}>
                        <View style={[styles.circle, styles.activeCircle]}>
                            <Text style={styles.circleText}>2</Text>
                        </View>
                        <Text style={styles.stepLabel}>Personal Details</Text>
                    </View>
                    <View style={styles.line} />
                    <View style={styles.step}>
                        <View style={styles.circle}>
                            <Text style={styles.circleText}>3</Text>
                        </View>
                        <Text style={styles.stepLabel}>Photo</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <Text style={styles.heading}>Personal</Text>
                    <Text style={styles.subHeading}>
                        Please enter your personal details
                    </Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Full Name"
                        value={form.fullName}
                        onChangeText={(val) => handleChange("fullName", val)}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Father Name"
                        value={form.fatherName}
                        onChangeText={(val) => handleChange("fatherName", val)}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Alternate Mobile (Optional)"
                        keyboardType="phone-pad"
                        value={form.alternateMobile}
                        onChangeText={(val) => handleChange("alternateMobile", val)}
                    />

                    {/* DOB with calendar icon */}
                    <TouchableOpacity
                        style={[styles.input, styles.dateInput]}
                        onPress={() => setShowDate(true)}
                    >
                        <Text style={{ color: form.dob ? "#000" : "#999" }}>
                            {form.dob || "DOB"}
                        </Text>
                        <Icon
                            name="calendar-today"
                            size={20}
                            color="#666"
                            style={styles.calendarIcon}
                        />
                    </TouchableOpacity>
                    {showDate && (
                        <DateTimePicker
                            mode="date"
                            display={Platform.OS === "ios" ? "spinner" : "default"}
                            value={form.dob ? new Date(form.dob) : new Date()}
                            onChange={(e, date) => {
                                setShowDate(false);
                                if (date) {
                                    const formatted = date.toISOString().split("T")[0];
                                    handleChange("dob", formatted);
                                }
                            }}
                        />
                    )}

                    <SingleSelectDropdown
                        label="Select Nationality"
                        options={["Indian", "Other"]}
                        selected={nationality}
                        onChange={setNationality}
                    />
                    <SingleSelectDropdown
                        label="Select Gender"
                        options={["Male", "Female", "Other"]}
                        selected={gender}
                        onChange={setGender}
                    />
                    <SingleSelectDropdown
                        label="Select Marital Status"
                        options={["Single", "Married"]}
                        selected={maritalStatus}
                        onChange={setMaritalStatus}
                    />

                    <TouchableOpacity
                        style={styles.input}
                        onPress={() => setStateModalVisible(true)}
                    >
                        <Text style={{ color: selectedState ? "#000" : "#999" }}>
                            {selectedState || "Select State"}
                        </Text>
                    </TouchableOpacity>

                    <TextInput
                        style={styles.input}
                        placeholder="City"
                        value={form.city}
                        onChangeText={(val) => handleChange("city", val)}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Address"
                        value={form.address}
                        onChangeText={(val) => handleChange("address", val)}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Pincode"
                        keyboardType="numeric"
                        value={form.pincode}
                        onChangeText={(val) => handleChange("pincode", val)}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Occupation"
                        value={form.occupation}
                        onChangeText={(val) => handleChange("occupation", val)}
                    />

                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>Submit</Text>
                    </TouchableOpacity>
                </View>

                <StateBottomSheet
                    visible={stateModalVisible}
                    onClose={() => setStateModalVisible(false)}
                    options={["Madhya Pradesh", "Maharashtra", "Delhi"]}
                    selected={selectedState}
                    onChange={setSelectedState}
                />
            </ScrollView>
        </SafeAreaView>
        </GradientWrapper>
    );
};

const styles = StyleSheet.create({
    root: { flex: 1, },
    scroll: { flex: 1,  },
    container: { flexGrow: 1, padding: scale(16), },

    // Stepper
    stepper: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: verticalScale(20),
    },
    step: { alignItems: "center", width: scale(60) },
    circle: {
        width: scale(28),
        height: scale(28),
        borderRadius: scale(14),
        borderWidth: 2,
        borderColor: "#E0E0E0",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFF",
    },
    activeCircle: { backgroundColor: Colors.primary, borderColor: Colors.primary },
    circleText: { fontSize: moderateScale(12), fontWeight: "bold", color: "#000" },
    stepLabel: {
        marginTop: verticalScale(4),
        fontSize: moderateScale(10),
        textAlign: "center",
        color: "#444",
    },
    line: {
        flex: 1,
        height: 5,
        backgroundColor: "#E0E0E0",
        marginHorizontal: -scale(15),
        marginTop: -20,
    },
    activeLine: { backgroundColor: Colors.primary },

    // Card
    card: {
        width: "100%",
        backgroundColor: "#FFF",
        borderRadius: moderateScale(12),
        borderWidth: 1,
        borderColor: Colors.primary,
        padding: scale(16),
    },
    heading: {
        fontSize: moderateScale(18),
        fontWeight: "500",
        color: "#000",
        marginBottom: verticalScale(4),
        textAlign: "left",
    },
    subHeading: {
        fontSize: moderateScale(10),
        color: "#666",
        marginBottom: verticalScale(12),
        textAlign: "left",
        fontWeight: "500",
    },
    input: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#E0E0E0",
        borderRadius: scale(8),
        padding: scale(10),
        fontSize: moderateScale(12),
        marginBottom: verticalScale(12),
        backgroundColor: "#FFF",
    },
    button: {
        width: "100%",
        backgroundColor: Colors.primary,
        borderRadius: scale(8),
        paddingVertical: verticalScale(12),
        alignItems: "center",
        marginTop: verticalScale(8),
    },
    buttonText: {
        fontSize: moderateScale(14),
        fontWeight: "bold",
        color: "#FFF",
    },

    // Dropdown Styles
    dateInput: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    calendarIcon: {
        marginLeft: 8,
    },
    dropdown: {
        borderWidth: 1,
        borderColor: "#E0E0E0",
        borderRadius: 8,
        backgroundColor: "#FAFAFA",
        marginTop: 4,
    },
    option: { flexDirection: "row", alignItems: "center", padding: 10 },
    optionText: { fontSize: 14, color: "#333" },

    // Radio for dropdowns
    radio: {
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#666",
        marginRight: 8,
    },
    radioChecked: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },

    // Modal
    modalOverlay: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(0,0,0,0.4)",
    },
    modalContent: {
        backgroundColor: "#FFF",
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        padding: 16,
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },
    modalHeading: { fontSize: 16, fontWeight: "600", color: "#000" },

    // Modal Radio
    modalRadio: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#666",
        marginRight: 8,
        alignItems: "center",
        justifyContent: "center",
    },
    modalRadioChecked: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    tick: {
        color: "#FFF",
        fontSize: 14,
        fontWeight: "bold",
    },
    dropdownInput: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

});

export default PanCardKYC2;
