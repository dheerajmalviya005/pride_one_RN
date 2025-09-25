import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import Laptop from '../../AssetsComponent/Laptop.jpg'
import Header from '../../Constants/HeaderReusble'
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import GradientWrapper from '../../Constants/GradientWrapper';
const NewHubScreen = () => {
    return (
        <GradientWrapper>
        <View style={styles.container}>
            <Header title="New Hub" />

            <View style={styles.card}>
                <Image
                    source={Laptop}
                    style={styles.image}
                />

                <View style={styles.content}>
                    <Text style={styles.title}>Lorem Ipsum Dolor Sit Amet Consectetur</Text>
                    <Text style={styles.description} numberOfLines={2}>
                        Lorem Ipsum Dolor Sit Amet Consectetur Adipiscing Elit Fermentum A Porta,
                        Odio Tristiq Er...
                    </Text>
                </View>

                <View style={styles.footer}>
                    <Image
                        source={Laptop}
                        style={styles.logo}
                    />
                    <View style={{ flex: 1 }}>
                        <Text style={styles.source}>Economic Times</Text>
                        <Text style={styles.date}>August 18, 2022</Text>
                        <View style={styles.meta}>
                            <Entypo name="eye" size={scale(14)} color="gray" />
                            <Text style={styles.metaText}>45,476</Text>
                            <Icon name="schedule" size={scale(14)} color="gray" />
                            <Text style={styles.metaText}>4 mins</Text>
                        </View>
                    </View>
                    <View style={styles.meta}>
                        <FontAwesome name="bookmark-o" size={scale(24)} color="gray" />
                    </View>
                </View>
            </View>
        </View>
        </GradientWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: moderateScale(12),
        overflow: 'hidden',
        margin: scale(10),
        elevation: 4,
    },
    image: {
        width: '95%',
        height: verticalScale(150),
        margin: scale(10),
        borderRadius: scale(5),
        alignSelf: 'center',
    },
    content: {
        padding: scale(10),
    },
    title: {
        fontSize: moderateScale(16),
        fontWeight: '800',
        color: '#333',
    },
    description: {
        fontSize: moderateScale(14),
        color: '#666',
        marginTop: verticalScale(4),
        fontWeight: '400',

    },
    footer: {
        backgroundColor: '#FFFBEB',
        margin: scale(10),
        borderRadius: scale(8),
        flexDirection: 'row',
        alignItems: 'center',
        padding: scale(10),
    },
    logo: {
        width: scale(52),
        height: scale(52),
        borderRadius: scale(5),
        marginRight: scale(8),
    },
    source: {
        fontSize: moderateScale(14),
        fontWeight: '500',
        color: '#333',
    },
    date: {
        fontSize: moderateScale(12),
        fontWeight: '400',
        color: '#777',
    },
    meta: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metaText: {
        fontSize: moderateScale(12),
        color: '#666',
        marginHorizontal: scale(4),
    },
});

export default NewHubScreen;
