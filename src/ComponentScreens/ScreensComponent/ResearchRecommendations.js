import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import Icon from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';
import ResearchList from './Research&ReportComponent/ResearchList';
import ReportsList from './Research&ReportComponent/ReportsList';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../../Constants/HeaderReusble'
import GradientWrapper from '../../Constants/GradientWrapper';

const RecommendationsScreen = () => {
    const [selectedTab, setSelectedTab] = useState('research');
    const navigation = useNavigation();

    const reports = [];
    const recommendations = [
        {
            id: 1,
            title: 'Pride Trading',
            date: '5 September 2025 - 3:23 PM',
            buyPrice: '227.0',
            targetPrice: '250.0',
            stopLoss: '220.0',
            description: 'Close All Intraday Positions',
            subDescription: 'Kindly close all remaining positions before market Closes',
            website: 'Pudecons.com'
        },
        {
            id: 2,
            title: 'Pride Trading',
            date: '5 September 2025 - 3:23 PM',
            buyPrice: '227.0',
            targetPrice: '250.0',
            stopLoss: '220.0',
            description: 'Close All Intraday Positions',
            subDescription: 'Kindly close all remaining positions before market Closes',
            website: 'Pudecons.com'
        },
        {
            id: 3,
            title: 'Pride Trading',
            date: '5 September 2025 - 3:23 PM',
            buyPrice: '227.0',
            targetPrice: '250.0',
            stopLoss: '220.0',
            description: 'Close All Intraday Positions',
            subDescription: 'Kindly close all remaining positions before market Closes',
            website: 'Pudecons.com'
        }
    ];
    const renderTabs = () => (
        <View style={styles.container1}>
            <TouchableOpacity
                style={[styles.tab, selectedTab === 'research' && styles.activeTab]}
                onPress={() => setSelectedTab('research')}
            >
                <Feather name="file-text" size={moderateScale(18)} color={selectedTab === 'research' ? '#fff' : '#888'} />
                <Text style={[styles.tabText, selectedTab === 'research' && styles.activeTabText]}> Research </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.tab, selectedTab === 'reports' && styles.activeTab]}
                onPress={() => setSelectedTab('reports')}
            >
                <Icon name="bar-graph" size={moderateScale(18)} color={selectedTab === 'reports' ? '#fff' : '#888'} />
                <Text style={[styles.tabText, selectedTab === 'reports' && styles.activeTabText]}> Reports </Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <GradientWrapper>

            <SafeAreaView style={styles.container}>
                <Header title="Recommendations" />
                {renderTabs()}

                {selectedTab === 'research' && <ResearchList data={recommendations} />}
                {selectedTab === 'reports' && <ReportsList data={reports} />}
            </SafeAreaView>
        </GradientWrapper>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    container1: {
        flexDirection: 'row',
        backgroundColor: '#FFF4D9',
        borderRadius: scale(25),
        padding: scale(4),
        alignSelf: 'center',
        marginVertical: verticalScale(15),
        width: '90%',
    },
    tab: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: verticalScale(8),
        paddingHorizontal: scale(16),
        borderRadius: scale(20),
        width: '50%',
    },
    activeTab: {
        backgroundColor: '#FFB718',
    },
    tabText: {
        fontSize: moderateScale(16.66),
        color: '#888',
        fontWeight: '600',
        marginLeft: scale(6),
    },
    activeTabText: {
        color: '#fff',
    },
});



export default RecommendationsScreen;
