import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import Icon from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native';
import ResearchList from './Research&ReportComponent/ResearchList';
import ReportsList from './Research&ReportComponent/ReportsList';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../../Constants/HeaderReusble'
// import GradientWrapper from '../../Constants/GradientWrapper';

const RecommendationsScreen = () => {
    const [selectedTab, setSelectedTab] = useState('research');
    const navigation = useNavigation();

    const reports = [];
    const recommendations = [];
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
        <>

            <SafeAreaView style={styles.container}>
                <Header />
                {renderTabs()}

                {selectedTab === 'research' && <ResearchList data={recommendations} />}
                {selectedTab === 'reports' && <ReportsList data={reports} />}
            </SafeAreaView>
        </>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop:40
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
