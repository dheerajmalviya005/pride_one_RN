import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import Illustration from '../../../AssetsComponent/KYC.png';
import Header from '../../../Constants/HeaderReusble';
import Colors from '../../../Constants/ColorConstants';
import { useNavigation } from '@react-navigation/native';
import GradientWrapper from '../../../Constants/GradientWrapper';
const PanCardKYC1 = () => {
    const [pan, setPan] = useState('');
    const navigation = useNavigation();

    return (
        <GradientWrapper>
            <SafeAreaView style={styles.root} edges={['left', 'right']}>
                <StatusBar
                    barStyle="dark-content"
                    backgroundColor="#FFF"
                />
                <View style={styles.page}>
                    <Header title="KYC" />
                    <ScrollView
                        style={styles.scroll}
                        contentContainerStyle={styles.container}
                        keyboardShouldPersistTaps="handled"
                    >
                        <View style={styles.stepper}>
                            <View style={styles.step}>
                                <View style={[styles.circle, styles.activeCircle]}>
                                    <Text style={styles.circleText}>1</Text>
                                </View>
                                <Text style={styles.stepLabel}>Pan Card</Text>
                            </View>

                            <View style={styles.line} />

                            <View style={styles.step}>
                                <View style={styles.circle}>
                                    <Text style={styles.circleText} ellipsizeMode="tail" >2</Text>
                                </View>
                                <Text style={styles.stepLabel}> Details</Text>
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
                            <Text style={styles.heading}>PAN Number</Text>
                            <Text style={styles.subHeading}>
                                Please enter your Pan Card Number.
                            </Text>

                            <Image source={Illustration} style={styles.illustration} />

                            <Text style={styles.inputLabel}>Pan Card number</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Please enter your Pan Card Number."
                                value={pan}
                                onChangeText={setPan}
                            />

                            <TouchableOpacity
                                style={styles.button}
                                onPress={() => navigation.navigate('PanCardKYC2')}
                            >
                                <Text style={styles.buttonText}>Submit</Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </View>
            </SafeAreaView>
        </GradientWrapper>
    );
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
    page: {
        flex: 1,
    },
    scroll: {
        flex: 1,
    },
    container: {
        flexGrow: 1,
        padding: scale(16),
        alignItems: 'center',
    },

    // ---------- Stepper ----------
    stepper: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: verticalScale(20),
    },
    step: {
        alignItems: 'center',
        width: scale(60),
    },
    circle: {
        width: scale(28),
        height: scale(28),
        borderRadius: scale(14),
        borderWidth: 2,
        borderColor: '#E0E0E0',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF',
    },
    activeCircle: {
        backgroundColor: '#FFA500',
        borderColor: '#FFA500',
    },
    circleText: {
        fontSize: moderateScale(12),
        fontWeight: 'bold',
        color: '#000',
    },
    stepLabel: {
        marginTop: verticalScale(4),
        fontSize: moderateScale(10),
        textAlign: 'center',
        color: '#444',
    },
    line: {
        flex: 1,
        height: 5,
        backgroundColor: '#E0E0E0',
        marginHorizontal: -scale(15),
        marginTop: -20,
    },

    // ---------- Card ----------
    card: {
        width: '100%',
        backgroundColor: '#FFF',
        borderRadius: moderateScale(12),
        borderWidth: 1,
        borderColor: Colors.primary,
        padding: scale(16),
        alignItems: 'center',
    },
    heading: {
        fontSize: moderateScale(16),
        fontWeight: 'bold',
        color: '#000',
        marginBottom: verticalScale(4),
        textAlign: 'left',
        alignSelf: 'flex-start'
    },
    subHeading: {
        fontSize: moderateScale(12),
        color: '#666',
        marginBottom: verticalScale(12),
        textAlign: 'left',
        alignSelf: 'flex-start'
    },

    illustration: {
        width: '80%',
        height: verticalScale(150),
        resizeMode: 'contain',
        marginBottom: verticalScale(16),
    },
    inputLabel: {
        fontSize: moderateScale(12),
        color: '#333',
        alignSelf: 'flex-start',
        marginBottom: verticalScale(6),
    },
    input: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: scale(8),
        padding: scale(10),
        fontSize: moderateScale(12),
        marginBottom: verticalScale(16),
        backgroundColor: '#FFF',
    },
    button: {
        width: '100%',
        backgroundColor: Colors.primary,
        borderRadius: scale(8),
        paddingVertical: verticalScale(12),
        alignItems: 'center',
    },
    buttonText: {
        fontSize: moderateScale(14),
        fontWeight: 'bold',
        color: '#FFF',
    },
});

export default PanCardKYC1;
