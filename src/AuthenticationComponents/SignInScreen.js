
import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Image
} from 'react-native';
import { scale, verticalScale } from 'react-native-size-matters';
import LinearGradient from 'react-native-linear-gradient';
import CustomTextInput from '../Constants/CustomTextInput';
import DropDownPicker from 'react-native-dropdown-picker';
import Icon from 'react-native-vector-icons/Feather';
import CustomButton from '../Constants/CustomButton'
import Colors from '../Constants/ColorConstants'
import LogoIcon from '../AssetsComponent/Frame 1000004256.png'
import { KeyboardAvoidingView, Platform } from 'react-native';
import GradientWrapper from '../Constants/GradientWrapper';
const SignInScreen = ({ navigation }) => {
    const [open, setOpen] = useState(false);
    const [services, setServices] = useState([]);
    const [showPassword, setShowPassword] = useState(false);
    const [items, setItems] = useState([
        { label: 'Equity Cash', value: 'equity', icon: 'trending-up' },
        { label: 'Stock Future', value: 'stock_future', icon: 'bar-chart' },
        { label: 'Index Future', value: 'index_future', icon: 'activity' },
        { label: 'Index Option', value: 'index_option', icon: 'pie-chart' },
        { label: 'Index Option 2', value: 'index_option_2', icon: 'layers' },
    ]);


    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
        >

            <GradientWrapper>
                <ScrollView
                    contentContainerStyle={styles.scroll}
                >
                    <View style={styles.logoContainer}>
                        <Image
                            source={LogoIcon}
                            style={styles.logoImage}
                            resizeMode="contain"
                        />
                    </View>
                    <Text style={styles.title}>Sign In</Text>
                    {/* <CustomTextInput
                        label="Name"
                        placeholder="Enter your name..."
                        iconName="user"
                    /> */}
                    <CustomTextInput
                        label="Email Address"
                        placeholder="Enter your email address..."
                        iconName="mail"
                    />
                    {/* <CustomTextInput
                        label="Phone Number"
                        placeholder="Enter your phone number..."
                        iconName="phone"
                    /> */}
                    <CustomTextInput
                        label="Password"
                        placeholder="Enter your password..."
                        iconName="lock"
                        secureTextEntry={!showPassword}
                        isPassword={true}
                        rightIcon={
                            <TouchableOpacity onPress={() => setShowPassword(prev => !prev)}>
                                <Icon
                                    name={showPassword ? 'eye-off' : 'eye'}
                                    size={20}
                                    color="#9CA3AF"
                                />
                            </TouchableOpacity>
                        }
                    />

                    {/* <Text style={styles.dropdownLabel}>Select Trading Services</Text>
                    <DropDownPicker
                        multiple={true}
                        min={0}
                        max={5}
                        open={open}
                        value={services}
                        items={items}
                        setOpen={setOpen}
                        setValue={setServices}
                        setItems={setItems}
                        placeholder="Select Services..."
                        style={styles.dropdown}
                        dropDownContainerStyle={styles.dropdownBox}
                        listMode="SCROLLVIEW"
                        renderListItem={({ item }) => {
                            const isSelected = services.includes(item.value);
                            return (
                                <TouchableOpacity
                                    key={item.value}
                                    style={[
                                        styles.listItem,
                                        isSelected && { backgroundColor: '#FFF5F5' },
                                    ]}
                                    onPress={() => {
                                        if (isSelected) {
                                            setServices(prev => prev.filter(val => val !== item.value));
                                        } else {
                                            setServices(prev => [...prev, item.value]);
                                        }
                                    }}
                                >
                                    <Icon
                                        name={isSelected ? 'check-square' : 'square'}
                                        size={20}
                                        color={isSelected ? '#57534E' : '#57534E'}
                                        style={styles.icon}
                                    />

                                    <Icon
                                        name={item.icon}
                                        size={20}
                                        color="#333"
                                        style={styles.icon}
                                    />

                                    <Text style={styles.listItemText}>{item.label}</Text>
                                </TouchableOpacity>
                            );
                        }}
                    /> */}
                    <TouchableOpacity
                        onPress={() => navigation.navigate('ForgotPasswordScreen')}
                    >
                        <Text style={styles.forgotText}>Forgot Password</Text>
                    </TouchableOpacity>
                    <CustomButton
                        title="Sign In"
                        onPress={() => navigation.navigate('BottomNavigation')}
                        style={styles.getStartedButton}
                    />
                    <TouchableOpacity
                        style={styles.createAccountButton}
                        onPress={() => navigation.navigate('CreateNewAccount')}
                    >
                        <Text style={styles.linkText}>Create New Account</Text>
                    </TouchableOpacity>


                </ScrollView>
            </GradientWrapper>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scroll: {
        padding: scale(20),
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: verticalScale(40),

    },
    title: {
        fontSize: scale(30),
        fontWeight: '700',
        textAlign: 'center',
        lineHeight: scale(38),
        letterSpacing: -0.013 * scale(30),
        fontFamily: 'Onest-Bold',
        marginBottom: verticalScale(20),
    },

    dropdownLabel: {
        fontSize: scale(14),
        color: Colors.secondary,
        marginBottom: verticalScale(4),
        marginTop: verticalScale(1),
        fontWeight: 600
    },
    dropdown: {
        borderRadius: scale(25),
        borderColor: '#E5E7EB',
        backgroundColor: '#fff',
    },
    dropdownBox: {
        borderColor: Colors.borderColor,
    },
    getStartedButton: {
        marginTop: verticalScale(15),
    },
    createAccountButton: {
        minHeight: verticalScale(48),
        paddingVertical: verticalScale(12),
        paddingHorizontal: scale(10),
        borderWidth: 1,
        borderColor: Colors.primary,
        borderRadius: 9999,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: verticalScale(5),
        flexDirection: 'row',
        gap: scale(10),
    },

    linkText: {
        textAlign: 'center',
        fontWeight: '600',
        color: Colors.primary,
        fontSize: scale(16),

    },
    forgotText: {
        textAlign: 'right',
        marginTop: verticalScale(10),
        color: Colors.primary,
        fontSize: scale(16),
        fontWeight: '600',
        borderBottomColor: Colors.primary,
        borderBottomWidth: 1,
        alignSelf: 'flex-end',
    },



    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(12),
        borderBottomWidth: 0.5,
        borderColor: '#E5E7EB',
    },

    icon: {
        marginRight: scale(10),
    },

    listItemText: {
        fontSize: scale(14),
        color: '#000',
        flex: 1,
    },


});

export default SignInScreen;
