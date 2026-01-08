import React, { useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LockLogo from '../AssetsComponent/LockLogo.png';
import CustomTextInput from '../Constants/CustomTextInput';
import CustomButton from '../Constants/CustomButton';
import Colors from '../Constants/ColorConstants';

const ForgotPasswordScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const validateEmail = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError('Invalid email address!');
            return false;
        } else {
            setError('');
            return true;
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.iconWrapper}>
                <Image source={LockLogo} style={styles.image} resizeMode="contain" />
            </View>

            <Text style={styles.title}>Forgot Password</Text>
            <Text style={styles.subtitle}>
                Please enter your email address to reset your password.
            </Text>

            <CustomTextInput
                placeholder="Enter your email address..."
                iconName="mail"
                value={email}
                onChangeText={setEmail}
                error={!!error}
            />
            {error ? (
                <View style={styles.errorBox}>
                    <Icon name="error-outline" size={scale(16)} color="#DC2626" style={{ marginRight: scale(8) }} />
                    <Text style={styles.errorText}>{error}</Text>
                </View>
            ) : null}

            <CustomButton
                title="Continue"
                onPress={() => {
                    if (validateEmail()) {
                        navigation.navigate('PasswordResetSentScreen');
                    }
                }}
            />
            <Text style={styles.helpText}>
                Don’t remember your email?{'\n'}
                Contact us at <Text style={styles.link}>help@prideone.com</Text>
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: scale(20),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.backgroundcolor,
    },
    iconWrapper: {
        marginBottom: verticalScale(20),
    },
    title: {
        fontSize: moderateScale(20),
        fontWeight: '700',
        marginBottom: verticalScale(8),
        fontSize: moderateScale(24),
    },
    subtitle: {
        fontSize: moderateScale(16),
        textAlign: 'center',
        color: Colors.textGray,
        marginBottom: verticalScale(20),
        fontWeight: '400',

    },
    errorBox: {
        flexDirection: 'row',
        alignItems: 'center',
        width: scale(313),
        height: verticalScale(40),
        borderRadius: scale(20),
        borderWidth: 1,
        borderColor: '#DC2626',
        backgroundColor: '#FEF2F2',
        paddingHorizontal: scale(12),
        marginBottom: verticalScale(10),
    },
    errorText: {
        fontFamily: 'Onest',
        fontWeight: '700',
        fontSize: moderateScale(14),
        lineHeight: verticalScale(20),
        letterSpacing: -0.6,
        color: '#DC2626',
    },

    helpText: {
        textAlign: 'center',
        fontSize: moderateScale(14),
        color: Colors.textGray,
        marginTop: verticalScale(20),
        fontWeight: '700',

    },
    link: {
        color: Colors.primary,
        fontWeight: '600',
        textDecorationLine: 'underline',

    },
});

export default ForgotPasswordScreen;
