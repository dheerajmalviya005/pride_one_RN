import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../Constants/ColorConstants'
const ResearchList = ({ data }) => {
    const [selectedTimeFilter, setSelectedTimeFilter] = useState('All Time');
    const timeFilters = ['All Time', '6 Months', '3 Months', 'Past Week'];

    const renderCard = (item) => (

        <View key={item.id} style={styles.cardContainer}>
            <View style={styles.cardHeader}>
                <View style={styles.avatarContainer}>
                    <Text style={styles.avatarText}>T</Text>
                </View>
                <View style={styles.headerInfo}>
                    <Text style={styles.companyName}>{item.title}</Text>
                    <Text style={styles.dateText}>{item.date}</Text>
                </View>
            </View>

            <View style={styles.priceContainer}>
                <View style={styles.priceTag}>
                    <Text style={styles.priceLabel}>Buy - {item.buyPrice}</Text>
                </View>
                <View style={[styles.priceTag, styles.targetTag]}>
                    <Text style={styles.priceLabel}>Target - {item.targetPrice}</Text>
                </View>
                <View style={[styles.priceTag, styles.stopLossTag]}>
                    <Text style={styles.priceLabel}>Stop loss - {item.stopLoss}</Text>
                </View>
            </View>

            <View style={styles.descriptionContainer}>
                <Text style={styles.descriptionTitle}>{item.description}</Text>
                <Text style={styles.descriptionText}>{item.subDescription}</Text>
            </View>

            <TouchableOpacity style={styles.visitButton}>
                <Feather name="copy" size={moderateScale(16)} color={Colors.back} style={{ marginRight: scale(6) }} />
                <Text style={styles.visitText}>Visit </Text>
                <Text style={styles.websiteText}>{item.website}</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <ScrollView contentContainerStyle={{ paddingBottom: verticalScale(70) }}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}

                style={{
                    width: '90%',
                    alignSelf: 'center',
                    borderWidth: 1,
                    borderColor: '#FFA500',
                    borderRadius: scale(12),
                }}
            >

                {timeFilters.map((filter) => (
                    <TouchableOpacity
                        key={filter}
                        style={[
                            styles.filterButton,
                            selectedTimeFilter === filter && styles.activeFilter,
                        ]}
                        onPress={() => setSelectedTimeFilter(filter)}
                    >
                        <Text
                            style={[
                                styles.filterText,
                                selectedTimeFilter === filter && styles.activeFilterText,
                            ]}
                        >
                            {filter}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
            <View style={styles.researchHeader}>
                <Text style={styles.researchText}>100 Research Available</Text>
                <FontAwesome6 name="sliders" size={moderateScale(20)} color={Colors.primary} />

            </View>
            {data.map(renderCard)}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    researchHeader: {
        width: '90%',
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: verticalScale(12),
    },
    researchText: {
        fontSize: moderateScale(16.23),
        fontWeight: '700',
        color: '#333',
    },

    cardContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: scale(12),
        padding: scale(16),
        marginBottom: verticalScale(16),
        width: '90%',
        alignSelf: 'center',
        borderWidth: 1,
        borderColor: '#FFA500',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: verticalScale(12)
    },
    avatarContainer: {
        width: scale(40),
        height: scale(40),
        borderRadius: scale(20),
        backgroundColor: '#FF6B6B',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: scale(12)
    },
    avatarText: {
        color: '#fff',
        fontSize: moderateScale(16),
        fontWeight: 'bold'
    },
    headerInfo: {
        flex: 1
    },
    companyName: {
        fontSize: moderateScale(16),
        fontWeight: '700',
        color: '#333'
    },
    dateText: {
        fontSize: moderateScale(12.63),
        color: '#666',
        marginTop: verticalScale(2),
        fontWeight: '400',

    },
    priceContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: verticalScale(12),
        justifyContent: 'center',
    },
    priceTag: {
        backgroundColor: Colors.primary,
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(4),
        borderRadius: scale(6),
        marginRight: scale(6),
        marginBottom: verticalScale(6)
    },
    targetTag: {
        backgroundColor: Colors.primary
    },
    stopLossTag: {
        backgroundColor: Colors.primary
    },
    priceLabel: {
        color: '#fff',
        fontSize: moderateScale(9.75),
        fontWeight: '900'
    },
    descriptionContainer: {
        backgroundColor: '#FFF8E1',
        padding: scale(12),
        borderRadius: scale(8),
        marginBottom: verticalScale(12),
        borderWidth: 1,
        borderColor: Colors.primary
    },
    descriptionTitle: {
        fontSize: moderateScale(14.42),
        fontWeight: '700',
        color: '#333',
        marginBottom: verticalScale(4)
    },
    descriptionText: {
        fontSize: moderateScale(12.62),
        color: '#666',
        lineHeight: moderateScale(16),
                fontWeight: '600',

    },
    visitButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    visitText: {
        fontSize: moderateScale(13),
        color: Colors.back,
        fontWeight: '500',
    },
    websiteText: {
        fontSize: moderateScale(13),
        color: Colors.primary,
        fontWeight: '500',
        textDecorationLine: 'underline',
    },


    filterButton: {
        paddingHorizontal: scale(12),
        paddingVertical: verticalScale(6),
        marginRight: scale(8)
    },
    filterText: {
        fontSize: moderateScale(13),
        color: '#666666',
        fontWeight: '500'
    },
    activeFilterText: {
        color: '#FFA500',
        fontWeight: '600'
    },
});

export default ResearchList;
