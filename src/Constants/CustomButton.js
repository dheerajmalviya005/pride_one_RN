import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Colors from '../Constants/ColorConstants';
import { scale, verticalScale } from 'react-native-size-matters';

import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const iconSets = {
    Feather,
    AntDesign,
    Entypo,
    FontAwesome,
};

const CustomButton = ({
    title,
    onPress,
    style,
    textStyle,
    iconName,
    iconSize = 20,
    iconColor = '#fff',
    iconPosition = 'left',
    iconType = 'Feather',
}) => {
    const IconComponent = iconSets[iconType] || Feather;

    return (
        <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
            <View
                style={[
                    styles.contentContainer,
                    iconPosition === 'right' && { flexDirection: 'row-reverse' },
                ]}
            >
                {iconName && (
                    <IconComponent
                        name={iconName}
                        size={iconSize}
                        color={iconColor}
                        style={iconPosition === 'right' ? styles.iconRight : styles.iconLeft}
                    />
                )}
                <Text style={[styles.buttonText, textStyle]}>{title}</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        backgroundColor: Colors.primary,
        width: '100%',
        paddingVertical: verticalScale(10),
        borderRadius: scale(30),
        alignItems: 'center',
        marginBottom: verticalScale(5),
    },
    buttonText: {
        color: Colors.buttonText,
        fontSize: 26,
        fontWeight: 'bold',
    },
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconLeft: {
        marginRight: scale(10),
    },
    iconRight: {
        marginLeft: scale(10),
    },
});

export default CustomButton;
