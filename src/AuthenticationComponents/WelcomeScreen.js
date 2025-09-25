import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import CustomButton from '../Constants/CustomButton'
import LinearGradient from 'react-native-linear-gradient';
import Colors from '../Constants/ColorConstants'
import Frame from '../AssetsComponent/Frame.png'
import Entypo from 'react-native-vector-icons/Entypo';

const WelcomeScreen = ({ navigation }) => {
    return (
        <LinearGradient
            colors={['#FFEDED', '#FFFFFF']}
            locations={[0, 0.3]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={styles.container}
        >
            <Text style={styles.title}>
                Stock Market Made Simple With research
                Investment Guidance !!
            </Text>

            <Text style={styles.subtitle}>
                Professional share market trading consulting services to help.
            </Text>

            <View style={styles.circleContainer}>
                <Image source={Frame} style={styles.centerLogo} />
            </View>
            <CustomButton
                title="Get Started"
                iconName="arrow-right"
                iconType="Feather"
                iconPosition="right"
                iconSize={30}
                iconColor={Colors.buttonText}
                onPress={() => navigation.navigate('SignInScreen')}
                style={styles.getStartedButton}
            />

            <TouchableOpacity style={styles.loginLink}>
                <View style={styles.loginContent}>
                    <Entypo name="login" size={20} color={Colors.primary} style={styles.loginIcon} />
                    <Text style={styles.loginText}>I already have an account</Text>
                </View>
            </TouchableOpacity>


        </LinearGradient>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingTop: verticalScale(50),
        paddingHorizontal: scale(20),
    },
    title: {
        fontSize: moderateScale(22),
        color: Colors.secondary,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: verticalScale(10),
        fontSize: 30,

    },

    subtitle: {
        fontSize: moderateScale(16),
        color: '#555',
        textAlign: 'center',
        marginBottom: verticalScale(20),
        fontWeight: '400',
    },
    getStartedButton: {
        marginTop: verticalScale(40),
    },
    loginLink: {
        marginTop: verticalScale(5),
    },
    loginContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    loginIcon: {
        marginRight: scale(8),
    },
    loginText: {
        fontSize: moderateScale(16),
        color: Colors.primary,
        fontWeight: '600',
    },
});

export default WelcomeScreen;
