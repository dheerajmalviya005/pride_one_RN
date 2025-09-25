import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Image
} from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Colors from '../../../Constants/ColorConstants';
import logo from '../../../AssetsComponent/PrideLogo.png'
import AntDesign from 'react-native-vector-icons/AntDesign';

const marketData = [
    {
        id: 1,
        name: 'EMAMI',
        cmp: '572',
        description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit fermentum a porta, odio tristiq erat congue cursus turpis vitae dictumst lobortis.',
        details: {
            buy: '98.78',
            target1: '98.78',
            target2: '98.78',
            stopLoss: '98.78',
        },
    },
    {
        id: 2,
        name: 'ZOMATO',
        cmp: '572',
        description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit',
    },
    {
        id: 3,
        name: 'WIPRO',
        cmp: '572',
        description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit',
    },
    {
        id: 4,
        name: 'TCS',
        cmp: '572',
        description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit',
    },
];

const ReportsList = () => {
    const [expanded, setExpanded] = useState(1);

    const toggleExpand = (id) => {
        setExpanded((prev) => (prev === id ? null : id));
    };

    const renderDetails = (details) => (
        <View style={styles.detailBox}>
            {Object.entries(details).map(([key, value]) => (
                <View style={styles.detailRow} key={key}>
                    <View style={styles.labelIconRow}>
                        <Text style={styles.detailLabel}>{formatKey(key)}</Text>
                        <FontAwesome6 name="arrow-right-long" size={moderateScale(20)} color={Colors.primary} />
                    </View>
                    <Text style={styles.detailValue}>${value}</Text>
                </View>
            ))}
        </View>
    );


    const formatKey = (key) => {
        switch (key) {
            case 'buy': return 'Buy';
            case 'target1': return 'Target 1';
            case 'target2': return 'Target 2';
            case 'stopLoss': return 'Stop Loss';
            default: return key;
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.headerCard}>
                <View style={styles.logoContainer}>
                    <Image source={logo} style={styles.logoImage} resizeMode="contain" />
                </View>

                <View style={{ flex: 1 }}>
                    <Text style={styles.title}>Technical Market Outlook</Text>
                    <Text style={styles.date}>5 September 2025 - 3:23 PM</Text>
                    <Text style={styles.subtitle}>Pride Trading Consultancy Pvt. Ltd.</Text>
                </View>
                <TouchableOpacity style={styles.downloadBtn}>
                    <Feather name="download" size={moderateScale(25)} color={Colors.primary} />
                </TouchableOpacity>
            </View>

            {marketData.map((item) => (
                <TouchableOpacity
                    key={item.id}
                    style={styles.card}
                    onPress={() => toggleExpand(item.id)}
                >
                    <View style={styles.cardHeader}>
                        <View style={{ flex: 1 }}>
                            <View style={styles.nameWrapper}>
                                <View style={styles.smallLogo}>
                                    <Image source={logo} style={styles.smallLogoImage} resizeMode="contain" />
                                </View>

                                <View style={styles.nameRow}>
                                    <Text style={styles.stockName}>{item.name}</Text>
                                    <TouchableOpacity style={styles.smallButton}>
                                        <Text style={styles.buttonText}>CMP - 572</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <Text style={styles.description}>{item.description}</Text>
                        </View>

                        <AntDesign
                            name={expanded === item.id ? 'up' : 'down'}
                            size={moderateScale(16)}
                            color="#000"
                        />
                    </View>


                    {expanded === item.id && item.details && renderDetails(item.details)}
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingBottom: verticalScale(40),
        backgroundColor: '#fff',
        borderRadius: scale(12),
        padding: scale(12),
        marginBottom: verticalScale(12),
        borderWidth: 1,
        borderColor: Colors.primary,
        width: '90%',
        alignSelf: 'center',
        paddingBottom: verticalScale(60),
    },
    headerCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        alignItems: 'center',
        marginBottom: verticalScale(12),

    },
    logoContainer: {
        width: scale(40),
        height: scale(40),
        borderRadius: scale(20),
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: scale(10),
    },
    logoText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: moderateScale(16),
    },
    title: {
        fontSize: moderateScale(16.7),
        fontWeight: '700',
        color: '#000',
    },
    date: {
        fontSize: moderateScale(10.50),
        color: '#555',
        fontWeight: '400',
        marginTop: verticalScale(2),
    },
    subtitle: {
        fontSize: moderateScale(10.50),
        color: '#555',
        fontWeight: '400',
        marginTop: verticalScale(2),
    },
    downloadBtn: {
        padding: scale(6),
        borderRadius: scale(8),
        backgroundColor: "#FFEFAF",
        marginLeft: scale(8),
    },
    card: {
        backgroundColor: '#FFFBEB',
        borderRadius: scale(12),
        padding: scale(12),
        marginBottom: verticalScale(12),
        borderWidth: 1,
        borderColor: '#FFD46A',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    nameWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(5),
    },
    labelIconRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: scale(10),
    },

    smallLogo: {
        width: scale(40),
        height: scale(40),
        borderRadius: scale(5),
        backgroundColor: '#FF6B6B',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: scale(10),
    },
    stockName: {
        fontWeight: '700',
        color: '#000',
        fontSize: moderateScale(12.5),
    },
    description: {
        fontSize: moderateScale(11.53),
        color: '#666',
        marginTop: verticalScale(2),
        fontWeight: '400',

    },
    detailBox: {
        marginTop: verticalScale(10),
        backgroundColor: '#fff',

    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: verticalScale(6),
        borderRadius: scale(20),
        padding: scale(10),
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    detailLabel: {
        fontWeight: '700',
        fontSize: moderateScale(11.53),
        color: '#333',
    },
    detailValue: {
        fontSize: moderateScale(11.24),
        fontWeight: '700',
        color: '#58BD7D',
    },
    smallButton: {
        backgroundColor: Colors.primary,
        paddingHorizontal: scale(2),
        paddingVertical: verticalScale(2),
        borderRadius: scale(4),
    },

    buttonText: {
        fontSize: moderateScale(7.17),
        color: '#fff',
        fontWeight: '900',
    },
});

export default ReportsList;
