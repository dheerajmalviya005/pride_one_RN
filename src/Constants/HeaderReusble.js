// components/ScreenHeader.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Entypo';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { useNavigation } from '@react-navigation/native';

const ScreenHeader = ({ title }) => {
    const navigation = useNavigation();

    return (
        <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Icon name="chevron-thin-left" size={24} color="#333" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{title}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: scale(16),
        paddingVertical: verticalScale(12),
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
        position: 'relative',
        marginTop: verticalScale(30),
    },
    backButton: {
        position: 'absolute',
        left: scale(16),
    },
    headerTitle: {
        fontSize: moderateScale(28.85),
        fontWeight: 'bold',
        color: '#333333',
        textAlign: 'center',
    },
});

export default ScreenHeader;
