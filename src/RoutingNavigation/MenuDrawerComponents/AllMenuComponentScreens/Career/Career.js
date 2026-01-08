// src/screens/CareerScreen.jsx
import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    StatusBar,
    TextInput,
    TouchableOpacity,
    Image,
    Dimensions,
} from "react-native";
import {
    scale,
    verticalScale,
    moderateScale,
} from "react-native-size-matters";
import Icon from "react-native-vector-icons/Feather";
import LinearGradient from "react-native-linear-gradient";

import Colors, { themeColor } from "../../../../Constants/ColorConstants";
import Header from "../../../../Constants/HeaderReusble";
import GradientWrapper from "../../../../Constants/GradientWrapper";
import DocumentPicker, { types } from "@react-native-documents/picker";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const HERO_TITLE = "Join Our Team";
const HERO_SUBTITLE = "Build Your Career With Pride";
const HERO_TAGLINE =
    "Join a dynamic team of innovators shaping the future of financial markets. Your journey to meaningful work starts here.";

const HIGHLIGHTS = [
    { id: 1, icon: "zap", label: "Fast-growing", sublabel: "organisation" },
    { id: 2, icon: "users", label: "Young &", sublabel: "passionate team" },
    { id: 3, icon: "activity", label: "Market +", sublabel: "technology focused" },
    { id: 4, icon: "aperture", label: "Innovative", sublabel: "work environment" },
];

const PARAGRAPHS = [
    "Attracting and developing the best talent is always an important area of focus for Pride Trading Consultancy Pvt. Ltd. as we believe that our people are not only our greatest asset but also our biggest competitive advantage.",
    "We are an independent entity. We work for our internal and external customers' satisfaction. What drives our business today is in-depth knowledge of financial markets and technology.",
    "We are an organization of young, certified, equipped and passionate professionals who have mastered the financial markets and redefined trading patterns with their innovative approach.",
    "Working in a dynamic market makes you more swift and flexible. The economy is becoming more dynamic and liberal; working in such a competitive environment dramatically increases your ability.",
    "Careers grow best when companies are growing. You can contact us at info.prideconsultancy@gmail.com regarding your career. To make every employee's work experience exciting and enriching.",
];

const BENEFITS = [
    {
        id: 1,
        icon: "award",
        title: "Competitive Salary",
        description: "Industry-leading compensation with performance bonuses"
    },
    {
        id: 2,
        icon: "home",
        title: "Flexible Work",
        description: "Hybrid work model with remote options"
    },
    {
        id: 3,
        icon: "trending-up",
        title: "Growth Path",
        description: "Clear career progression and mentorship"
    },
    {
        id: 4,
        icon: "heart",
        title: "Health First",
        description: "Comprehensive health and wellness programs"
    },
];

const OPEN_POSITIONS = [
    { id: 1, title: "Research Analyst", type: "Full-time", location: "Mumbai" },
    { id: 2, title: "Telecaller Executive", type: "Full-time", location: "Remote" },
    { id: 3, title: "Financial Consultant", type: "Full-time", location: "Delhi" },
    { id: 4, title: "Marketing Manager", type: "Full-time", location: "Bangalore" },
];

const CareerScreen = () => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [role, setRole] = useState("");
    const [message, setMessage] = useState("");
    const [selectedPosition, setSelectedPosition] = useState("");
    const [resume, setResume] = useState(null);
    const [resumeFile, setResumeFile] = useState(null);

    const handleSubmit = () => {
        console.log({
            fullName,
            email,
            mobile,
            role: role || selectedPosition,
            message,
        });
        // Reset form
        setFullName("");
        setEmail("");
        setMobile("");
        setRole("");
        setMessage("");
        setSelectedPosition("");
    };

    const handlePositionSelect = (position) => {
        setSelectedPosition(position);
        setRole(position);
    };
    const handleResumePick = async () => {
        try {
            const res = await DocumentPicker.pickSingle({
                type: [types.pdf, types.doc, types.docx],
                copyTo: 'cachesDirectory',
            });

            console.log("Picked file: ", res);
            setResumeFile(res);
        } catch (err) {
            if (DocumentPicker.isCancel(err)) {
                console.log("User cancelled picker");
            } else {
                console.log("Resume pick error", err);
            }
        }
    };


    return (
        <GradientWrapper>
            <Header title="Careers" />

            <SafeAreaView style={styles.safeArea}>
                <StatusBar barStyle="light-content" />
                <View style={styles.root}>
                    <ScrollView
                        style={styles.scroll}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* -------------------- MODERN HERO SECTION -------------------- */}
                        <LinearGradient
                            colors={["#FFEDED", "#FFFFFF"]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 0, y: 1 }}
                            style={styles.heroContainer}
                        >
                            <View style={styles.heroContent}>
                                <View style={styles.heroBadge}>
                                    <Icon name="briefcase" size={moderateScale(14)} color="#000000ff" />
                                    <Text style={styles.heroBadgeText}>We're Hiring</Text>
                                </View>

                                <Text style={styles.heroTitle}>{HERO_TITLE}</Text>
                                <Text style={styles.heroSubtitle}>{HERO_SUBTITLE}</Text>
                                <Text style={styles.heroTagline}>{HERO_TAGLINE}</Text>

                                <TouchableOpacity style={styles.ctaButton}>
                                    <Text style={styles.ctaButtonText}>View Open Positions</Text>
                                    <Icon name="arrow-right" size={moderateScale(16)} color="#000000ff" />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.heroImageContainer}>
                                <Image
                                    source={{ uri: 'https://images.unsplash.com/photo-1551836026-d5c2c5af78e4?w=800&auto=format&fit=crop' }}
                                    style={styles.heroImage}
                                    resizeMode="cover"
                                />
                                <LinearGradient
                                    colors={['transparent', 'rgba(0,0,0,0.1)']}
                                    style={styles.imageOverlay}
                                />
                            </View>
                        </LinearGradient>

                        {/* ----------------- HIGHLIGHT CARDS SECTION ---------------- */}
                        <View style={styles.highlightSection}>
                            <Text style={styles.sectionHeader}>Why Choose Pride?</Text>
                            <Text style={styles.sectionSubheader}>Experience growth in a forward-thinking environment</Text>

                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                style={styles.highlightsScroll}
                                contentContainerStyle={styles.highlightsContent}
                            >
                                {HIGHLIGHTS.map((item) => (
                                    <LinearGradient
                                        key={item.id}
                                        colors={['#FFFFFF', '#F8FAFF']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        style={styles.highlightCard}
                                    >
                                        <View style={styles.highlightIconContainer}>
                                            <LinearGradient
                                                colors={[Colors.primary + '20', Colors.secondary + '20']}
                                                style={styles.highlightIconGradient}
                                            >
                                                <Icon
                                                    name={item.icon}
                                                    size={moderateScale(20)}
                                                    color={Colors.primary}
                                                />
                                            </LinearGradient>
                                        </View>
                                        <Text style={styles.highlightCardTitle}>{item.label}</Text>
                                        <Text style={styles.highlightCardSubtitle}>{item.sublabel}</Text>
                                    </LinearGradient>
                                ))}
                            </ScrollView>
                        </View>

                        {/* ------------------- BENEFITS SECTION ------------------ */}
                        <View style={styles.benefitsSection}>
                            <View style={styles.sectionTitleRow}>
                                <View>
                                    <Text style={styles.sectionHeader}>Employee Benefits</Text>
                                    <Text style={styles.sectionSubheader}>We take care of our team</Text>
                                </View>
                                <Icon name="star" size={moderateScale(20)} color={Colors.secondary} />
                            </View>

                            <View style={styles.benefitsGrid}>
                                {BENEFITS.map((benefit) => (
                                    <View key={benefit.id} style={styles.benefitCard}>
                                        <LinearGradient
                                            colors={[Colors.primary + '15', Colors.secondary + '15']}
                                            style={styles.benefitIconWrapper}
                                        >
                                            <Icon name={benefit.icon} size={moderateScale(18)} color={Colors.primary} />
                                        </LinearGradient>
                                        <Text style={styles.benefitTitle}>{benefit.title}</Text>
                                        <Text style={styles.benefitDescription}>{benefit.description}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        {/* ------------------- OPEN POSITIONS SECTION ------------------ */}
                        <View style={styles.positionsSection}>
                            <View style={styles.sectionTitleRow}>
                                <View>
                                    <Text style={styles.sectionHeader}>Open Positions</Text>
                                    <Text style={styles.sectionSubheader}>Join our growing team</Text>
                                </View>
                                <TouchableOpacity style={styles.viewAllButton}>
                                    <Text style={styles.viewAllText}>View All</Text>
                                    <Icon name="chevron-right" size={moderateScale(12)} color={Colors.primary} />
                                </TouchableOpacity>
                            </View>

                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                style={styles.positionsScroll}
                                contentContainerStyle={styles.positionsContent}
                            >
                                {OPEN_POSITIONS.map((position) => (
                                    <TouchableOpacity
                                        key={position.id}
                                        style={[
                                            styles.positionCard,
                                            selectedPosition === position.title && styles.positionCardSelected
                                        ]}
                                        onPress={() => handlePositionSelect(position.title)}
                                        activeOpacity={0.7}
                                    >
                                        <LinearGradient
                                            colors={
                                                selectedPosition === position.title
                                                    ? [Colors.primary, Colors.secondary]
                                                    : ['#FFFFFF', '#F8FAFF']
                                            }
                                            style={styles.positionCardGradient}
                                        >
                                            <View style={styles.positionHeader}>
                                                <View style={styles.positionTypeBadge}>
                                                    <Text style={[
                                                        styles.positionTypeText,
                                                        selectedPosition === position.title && styles.positionTypeTextSelected
                                                    ]}>
                                                        {position.type}
                                                    </Text>
                                                </View>
                                                <Icon
                                                    name={selectedPosition === position.title ? "check-circle" : "briefcase"}
                                                    size={moderateScale(16)}
                                                    color={selectedPosition === position.title ? "#fff" : Colors.primary}
                                                />
                                            </View>
                                            <Text style={[
                                                styles.positionTitle,
                                                selectedPosition === position.title && styles.positionTitleSelected
                                            ]}>
                                                {position.title}
                                            </Text>
                                            <View style={styles.positionLocation}>
                                                <Icon name="map-pin" size={moderateScale(12)} color={
                                                    selectedPosition === position.title ? "#fff" : Colors.textLight
                                                } />
                                                <Text style={[
                                                    styles.positionLocationText,
                                                    selectedPosition === position.title && styles.positionLocationTextSelected
                                                ]}>
                                                    {position.location}
                                                </Text>
                                            </View>
                                            <Text style={[
                                                styles.positionApplyText,
                                                selectedPosition === position.title && styles.positionApplyTextSelected
                                            ]}>
                                                {selectedPosition === position.title ? "Selected" : "Tap to apply"}
                                            </Text>
                                        </LinearGradient>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        {/* -------------------- ABOUT SECTION -------------------- */}
                        <View style={styles.aboutSection}>
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop' }}
                                style={styles.aboutImage}
                                resizeMode="cover"
                            />
                            <LinearGradient
                                colors={['rgba(255,255,255,0.95)', 'rgba(255,255,255,0.98)']}
                                style={styles.aboutContent}
                            >
                                <Text style={styles.sectionHeader}>Our Culture</Text>
                                <Text style={styles.sectionSubheader}>Where innovation meets passion</Text>

                                {PARAGRAPHS.slice(0, 3).map((para, idx) => (
                                    <View key={idx} style={styles.aboutParagraph}>
                                        <View style={styles.aboutBullet}>
                                            <Icon name="check" size={moderateScale(10)} color={Colors.primary} />
                                        </View>
                                        <Text style={styles.aboutText}>{para}</Text>
                                    </View>
                                ))}
                            </LinearGradient>
                        </View>

                        <View style={styles.formSection}>
                            <LinearGradient
                                colors={["#FFFFFF", "#F8FAFF"]}
                                style={styles.formCard}
                            >
                                <View style={styles.formHeader}>
                                    <View>
                                        <Text style={styles.formTitle}>Apply Now</Text>
                                        <Text style={styles.formSubtitle}>
                                            Share your details and we'll contact you for matching opportunities
                                        </Text>
                                    </View>

                                </View>

                                {/* ---- SINGLE COLUMN INPUTS ---- */}
                                <View style={styles.formFieldBlock}>
                                    <FloatingInput
                                        label="Full Name"
                                        icon="user"
                                        value={fullName}
                                        onChangeText={setFullName}
                                        placeholder="John Doe"
                                    />
                                </View>

                                <View style={styles.formFieldBlock}>
                                    <FloatingInput
                                        label="Email Address"
                                        icon="mail"
                                        value={email}
                                        onChangeText={setEmail}
                                        placeholder="john@example.com"
                                        keyboardType="email-address"
                                    />
                                </View>

                                <View style={styles.formFieldBlock}>
                                    <FloatingInput
                                        label="Mobile Number"
                                        icon="phone"
                                        value={mobile}
                                        onChangeText={setMobile}
                                        placeholder="9876543210"
                                        keyboardType="phone-pad"
                                    />
                                </View>

                                <View style={styles.formFieldBlock}>
                                    <FloatingInput
                                        label="Preferred Role"
                                        icon="target"
                                        value={role}
                                        onChangeText={setRole}
                                        placeholder="Select or type"
                                    />
                                </View>

                                {/* Message */}
                                <View style={styles.messageContainer}>
                                    <View style={styles.messageLabel}>
                                        <Icon
                                            name="message-circle"
                                            size={moderateScale(14)}
                                            color={Colors.primary}
                                        />
                                        <Text style={styles.messageLabelText}>
                                            Cover Letter / Message
                                        </Text>
                                    </View>
                                    <TextInput
                                        style={styles.messageInput}
                                        value={message}
                                        onChangeText={setMessage}
                                        placeholder="Tell us about your experience, skills, and why you want to join Pride..."
                                        multiline
                                        numberOfLines={4}
                                        placeholderTextColor={Colors.textLight + "99"}
                                    />
                                </View>

                                {/* Buttons row same rehne do */}
                                <View style={styles.formFooter}>
                                    <TouchableOpacity
                                        style={styles.uploadButton}
                                        activeOpacity={0.8}
                                        onPress={handleResumePick}
                                    >
                                        <Icon
                                            name="paperclip"
                                            size={moderateScale(16)}
                                            color={Colors.primary}
                                        />
                                        <Text style={styles.uploadButtonText}>
                                            {resumeFile ? "Change Resume" : "Attach Resume"}
                                        </Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={styles.submitButton}
                                        activeOpacity={0.85}
                                        onPress={handleSubmit}
                                    >
                                        <Text style={styles.submitButtonText}>Submit</Text>
                                        <Icon
                                            name="arrow-right"
                                            size={moderateScale(16)}
                                            color="#fff"
                                        />
                                    </TouchableOpacity>
                                </View>

                            </LinearGradient>
                        </View>




                    </ScrollView>
                </View>
            </SafeAreaView>
        </GradientWrapper>
    );
};

/* -------------------------------------------------------------------------- */
/*                           FLOATING INPUT COMPONENT                         */
/* -------------------------------------------------------------------------- */

const FloatingInput = ({
    label,
    icon,
    style,
    ...props
}) => {
    const [focused, setFocused] = useState(false);

    return (
        <View style={[
            styles.inputContainer,
            focused && styles.inputContainerFocused,
            style
        ]}>
            <View style={styles.inputLabelRow}>
                <Icon
                    name={icon}
                    size={moderateScale(14)}
                    color={focused ? Colors.primary : Colors.textLight}
                    style={styles.inputIcon}
                />
                <Text style={[
                    styles.inputLabel,
                    { color: focused ? Colors.primary : Colors.textLight }
                ]}>
                    {label}
                </Text>
            </View>
            <TextInput
                {...props}
                style={styles.textInput}
                placeholderTextColor={Colors.textLight + "99"}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
            />
        </View>
    );
};

/* -------------------------------------------------------------------------- */
/*                                   STYLES                                   */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    root: {
        flex: 1,
    },
    scroll: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: verticalScale(16),
    },

    /* --------------------------- HERO SECTION --------------------------- */
    heroContainer: {
        flexDirection: 'row',
        minHeight: verticalScale(220),
        paddingHorizontal: scale(20),
        paddingVertical: verticalScale(25),
        borderBottomLeftRadius: moderateScale(30),
        borderBottomRightRadius: moderateScale(30),
        overflow: 'hidden',
    },
    heroContent: {
        flex: 1,
        justifyContent: 'center',
        paddingRight: scale(10),
    },
    heroBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: scale(12),
        paddingVertical: verticalScale(5),
        borderRadius: moderateScale(20),
        alignSelf: 'flex-start',
        marginBottom: verticalScale(15),
    },
    heroBadgeText: {
        marginLeft: scale(6),
        fontSize: moderateScale(11),
        fontWeight: '600',
        color: '#000000ff',
    },
    heroTitle: {
        fontSize: moderateScale(28),
        fontWeight: '800',
        color: '#000000ff',
        marginBottom: verticalScale(5),
        lineHeight: moderateScale(32),
    },
    heroSubtitle: {
        fontSize: moderateScale(16),
        fontWeight: '600',
        color: '#000000ff',
        marginBottom: verticalScale(10),
    },
    heroTagline: {
        fontSize: moderateScale(12),
        color: '#000000ff',
        lineHeight: moderateScale(18),
        marginBottom: verticalScale(20),
    },
    ctaButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: scale(20),
        paddingVertical: verticalScale(12),
        borderRadius: moderateScale(12),
        alignSelf: 'flex-start',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    ctaButtonText: {
        fontSize: moderateScale(13),
        fontWeight: '600',
        color: '#FDAF17',
        marginRight: scale(8),
    },
    heroImageContainer: {
        width: scale(120),
        height: scale(120),
        borderRadius: moderateScale(20),
        overflow: 'hidden',
        alignSelf: 'center',
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    imageOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },

    /* ----------------------- HIGHLIGHTS SECTION ----------------------- */
    highlightSection: {
        paddingHorizontal: scale(20),
        paddingVertical: verticalScale(25),
    },
    sectionHeader: {
        fontSize: moderateScale(20),
        fontWeight: '700',
        color: Colors.textDark,
        marginBottom: verticalScale(4),
    },
    sectionSubheader: {
        fontSize: moderateScale(12),
        color: Colors.textLight,
        marginBottom: verticalScale(20),
    },
    highlightsScroll: {
        marginHorizontal: scale(-20),
        paddingHorizontal: scale(20),
    },
    highlightsContent: {
        paddingRight: scale(20),
    },
    highlightCard: {
        width: scale(130),
        height: verticalScale(110),
        padding: scale(15),
        borderRadius: moderateScale(16),
        marginRight: scale(12),
        borderWidth: 1,
        borderColor: "rgba(0,0,0,0.05)",
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
    },

    highlightIconContainer: {
        marginBottom: verticalScale(10),
    },
    highlightIconGradient: {
        width: scale(40),
        height: scale(40),
        borderRadius: moderateScale(12),
        alignItems: 'center',
        justifyContent: 'center',
    },
    highlightCardTitle: {
        fontSize: moderateScale(14),
        fontWeight: '700',
        color: Colors.textDark,
        marginBottom: verticalScale(2),
    },
    highlightCardSubtitle: {
        fontSize: moderateScale(11),
        color: Colors.textLight,
    },

    /* ----------------------- BENEFITS SECTION ----------------------- */
    benefitsSection: {
        paddingHorizontal: scale(20),
        paddingVertical: verticalScale(20),
        backgroundColor: '#FAFBFF',
    },
    sectionTitleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(20),
    },
    benefitsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    benefitCard: {
        width: "48%",
        height: verticalScale(110),
        backgroundColor: "#fff",
        padding: scale(15),
        borderRadius: moderateScale(16),
        marginBottom: verticalScale(12),
        borderWidth: 1,
        borderColor: "rgba(0,0,0,0.05)",
        elevation: 1,
        shadowColor: "#000",
        shadowOpacity: 0.03,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
    },

    benefitIconWrapper: {
        width: scale(36),
        height: scale(36),
        borderRadius: moderateScale(10),
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: verticalScale(10),
    },
    benefitTitle: {
        fontSize: moderateScale(13),
        fontWeight: '700',
        color: Colors.textDark,
        marginBottom: verticalScale(4),
    },
    benefitDescription: {
        fontSize: moderateScale(10),
        color: Colors.textLight,
        lineHeight: moderateScale(14),
    },

    /* -------------------- POSITIONS SECTION -------------------- */
    positionsSection: {
        paddingHorizontal: scale(20),
        paddingVertical: verticalScale(25),
    },
    viewAllButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    viewAllText: {
        fontSize: moderateScale(12),
        color: Colors.primary,
        fontWeight: '600',
        marginRight: scale(4),
    },
    positionsScroll: {
        marginHorizontal: scale(-20),
        paddingHorizontal: scale(20),
    },
    positionsContent: {
        paddingRight: scale(20),
    },
    positionCard: {
        width: scale(170),
        height: verticalScale(140),
        marginRight: scale(12),
        borderRadius: moderateScale(18),
        overflow: "hidden",
        borderWidth: 2,
        borderColor: "transparent",
    },
    positionCardSelected: {
        borderColor: Colors.primary,
    },
    positionCardGradient: {
        flex: 1,
        padding: scale(15),
        borderRadius: moderateScale(16),
    },

    positionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(10),
    },
    positionTypeBadge: {
        backgroundColor: 'rgba(255,255,255,0.9)',
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(3),
        borderRadius: moderateScale(12),
    },
    positionTypeText: {
        fontSize: moderateScale(9),
        fontWeight: '700',
        color: Colors.primary,
    },
    positionTypeTextSelected: {
        color: Colors.primary,
    },
    positionTitle: {
        fontSize: moderateScale(15),
        fontWeight: '700',
        color: Colors.textDark,
        marginBottom: verticalScale(8),
    },
    positionTitleSelected: {
        color: '#fff',
    },
    positionLocation: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: verticalScale(10),
    },
    positionLocationText: {
        fontSize: moderateScale(11),
        color: Colors.textLight,
        marginLeft: scale(4),
    },
    positionLocationTextSelected: {
        color: 'rgba(255,255,255,0.9)',
    },
    positionApplyText: {
        fontSize: moderateScale(10),
        color: Colors.primary,
        fontWeight: '600',
    },
    positionApplyTextSelected: {
        color: '#fff',
    },

    /* -------------------- ABOUT SECTION -------------------- */
    aboutSection: {
        marginHorizontal: scale(20),
        marginBottom: verticalScale(25),
        borderRadius: moderateScale(20),
        overflow: 'hidden',
        height: verticalScale(380),
    },
    aboutImage: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    aboutContent: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: scale(20),
        borderTopLeftRadius: moderateScale(20),
        borderTopRightRadius: moderateScale(20),
    },
    aboutParagraph: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginTop: verticalScale(10),
    },
    aboutBullet: {
        width: scale(18),
        height: scale(18),
        borderRadius: scale(9),
        backgroundColor: Colors.primary + '20',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: scale(10),
        marginTop: verticalScale(2),
    },
    aboutText: {
        flex: 1,
        fontSize: moderateScale(11),
        color: Colors.textDark,
        lineHeight: moderateScale(16),
    },

    /* -------------------- FORM SECTION -------------------- */
    // FORM SECTION
    formSection: {
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(10),
    },
    formFieldBlock: {
        marginBottom: verticalScale(10),
    },

    formCard: {
        borderRadius: moderateScale(26),
        padding: scale(18),
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: Colors.borderColor,
        alignSelf: "center",
        width: "100%",
        maxWidth: 420, // card width limit – tablet pe bhi slim dikhe
        elevation: 5,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 8 },
    },

    formHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: verticalScale(18),
    },

    formTitle: {
        fontSize: moderateScale(20),
        fontWeight: "800",
        color: Colors.textDark,
        marginBottom: verticalScale(4),
    },

    formSubtitle: {
        fontSize: moderateScale(11),
        color: Colors.textLight,
        maxWidth: "80%",
    },

    formBadge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: Colors.primary,
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(5),
        borderRadius: moderateScale(20),
    },
    formBadgeText: {
        marginLeft: scale(5),
        fontSize: moderateScale(10),
        color: "#fff",
        fontWeight: "600",
    },

    formGrid: {
        flexDirection: 'row',
        marginBottom: verticalScale(12),
    },
    formColumn: {
        flex: 1,
        marginRight: scale(12),
    },
    formColumnFirst: {
        marginRight: scale(12),
    },
    formColumnLast: {
        marginRight: 0,
    },

    /* -------------------- INPUT STYLES -------------------- */
    inputContainer: {
        backgroundColor: "#FAFAFA",
        borderRadius: moderateScale(18),
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(6),
        borderWidth: 1,
        borderColor: Colors.borderColor,
    },

    inputContainerFocused: {
        borderColor: Colors.primary,
        backgroundColor: "#FFFFFF",
        elevation: 3,
        shadowColor: Colors.primary,
        shadowOpacity: 0.12,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 3 },
    },

    inputLabelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: verticalScale(6),
    },
    inputIcon: {
        marginRight: scale(6),
    },
    inputLabel: {
        fontSize: moderateScale(11),
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    textInput: {
        fontSize: moderateScale(14),
        color: Colors.textDark,
        padding: 0,
        minHeight: verticalScale(5),
    },

    /* -------------------- MESSAGE INPUT -------------------- */
    messageContainer: {
        backgroundColor: "#FAFAFA",
        borderRadius: moderateScale(18),
        padding: scale(16),
        borderWidth: 1,
        borderColor: Colors.borderColor,
        marginBottom: verticalScale(18),
    },

    messageLabel: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: verticalScale(6),
    },

    messageLabelText: {
        fontSize: moderateScale(11),
        fontWeight: "700",
        color: Colors.primary,
        marginLeft: scale(6),
        textTransform: "uppercase",
        letterSpacing: 0.8,
    },

    messageInput: {
        fontSize: moderateScale(13),
        color: Colors.textDark,
        minHeight: verticalScale(90),
        textAlignVertical: "top",
    },


    /* -------------------- FORM FOOTER -------------------- */
    formFooter: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: verticalScale(16),
        marginTop: verticalScale(4),
    },

    uploadButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        minHeight: verticalScale(44),
        paddingHorizontal: scale(10),
        borderRadius: moderateScale(14),
        backgroundColor: Colors.primary + "10",
        borderWidth: 1,
        borderColor: Colors.primary + "30",
    },

    uploadButtonText: {
        fontSize: moderateScale(12),
        color: Colors.primary,
        fontWeight: "600",
        marginLeft: scale(6),
        textAlign: "center",
    },

    submitButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        minHeight: verticalScale(44),
        marginLeft: scale(12),
        borderRadius: moderateScale(14),
        backgroundColor: Colors.primary,
    },

    submitButtonText: {
        fontSize: moderateScale(14),
        fontWeight: "700",
        color: "#fff",
        marginRight: scale(6),
        textAlign: "center",
    },




});

export default CareerScreen;
