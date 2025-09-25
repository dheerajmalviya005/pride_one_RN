import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import PrideLogo from '../AssetsComponent/PrideLogo.png'
import CustomLoader from '../Constants/CustomLoader'
import CustomColor from '../Constants/ColorConstants'
const ResetPasswordLoadingScreen = () => {
    return (
        <View style={styles.container}>
            <Image
                source={PrideLogo}
                style={styles.logo}
                resizeMode="contain"
            />

            <CustomLoader style={styles.loader} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: CustomColor.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: scale(100),
        height: verticalScale(100),
        marginBottom: moderateScale(150),
    },
   
});

export default ResetPasswordLoadingScreen;
