import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import CustomButton from '../Constants/CustomButton';
import Colors from '../Constants/ColorConstants';

import ResetIllustration from '../AssetsComponent/ResetIllustration.png';

const PasswordResetSentScreen = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <Image
                source={ResetIllustration}
                style={styles.image}
                resizeMode="contain"
            />

            <Text style={styles.title}>Password Reset Sent.</Text>

            <Text style={styles.subtitle}>
                Please check your email in a few minutes - {'\n'}
                we’ve sent you an email containing password recovery link.
            </Text>

            <CustomButton
                title="Continue"
                onPress={() => navigation.navigate('ResetPasswordLoadingScreen')}
                style={styles.button}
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

    title: {
        fontSize: moderateScale(24),
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: verticalScale(8),
    },
    subtitle: {
        fontSize: moderateScale(16),
        textAlign: 'center',
        color: Colors.textGray,
        marginBottom: verticalScale(20),
        lineHeight: verticalScale(20),
        fontWeight: '400',

    },
    button: {
        marginBottom: verticalScale(20),
        width: '100%',
    },
    helpText: {
        textAlign: 'center',
        fontSize: moderateScale(14),
        color: Colors.textGray,
        fontWeight: '700',

    },
    link: {
        color: Colors.primary,
        fontWeight: '700',
    },
});

export default PasswordResetSentScreen;
