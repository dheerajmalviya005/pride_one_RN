import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import ResearchRecommendation from '../ComponentScreens/ScreensComponent/ResearchRecommendations'
import Markets from '../ComponentScreens/ScreensComponent/Markets'
import PanCardKYC1 from '../ComponentScreens/ScreensComponent/PanCardKYCScreen/PanCardKYC1'
// import AbouteUs from '../ComponentScreens/Aboute&TermCondition&Investor/AbouteUs'
// import TermCondition from '../ComponentScreens/Aboute&TermCondition&Investor/Terms&Conditions'
// import InvestorCharter from '../ComponentScreens/Aboute&TermCondition&Investor/InvestorCharter'
import Payment from '../ComponentScreens/ScreensComponent/PaymentComponent/Payment1'
import Search from '../ComponentScreens/ScreensComponent/SearchScreen'
const { width } = Dimensions.get('window');
const height = 70;
const centerRadius = 35;
const centerOffset = centerRadius + 10;

const Tab = createBottomTabNavigator();

const Screen = ({ title }) => (
    <View style={styles.screenContainer}>
        <Text style={{ fontSize: 24 }}>{title}</Text>
    </View>
);

const tabIcons = {
    Home: 'home',
    Market: 'line-chart',
    Portfolio: 'pie-chart',
    Profile: 'user',
};

const CustomBottomBar = ({ state, navigation }) => {
    return (
        <View style={styles.bottomBarWrapper}>
            <View style={{ position: 'absolute', bottom: 0 }}>
                <Svg width={width} height={height + 20}>
                    <Path
                        d={`
      M0 10
      Q0 0 10 0
      H${width / 2 - centerOffset}
     
      C${width / 2 - 27} 0, ${width / 2 - 27} 20, ${width / 2} 27
      C${width / 2 + 27} 20, ${width / 2 + 27} 0, ${width / 2 + centerOffset} 0

      H${width - 10}
      Q${width} 0 ${width} 10
      V${height}
      Q${width} ${height + 10} ${width - 10} ${height + 10}
      H10
      Q0 ${height + 10} 0 ${height}
      Z
    `}
                        fill="#fff"
                    />

                    <Path
                        d={`
      M0 10
      Q0 0 10 0
      H${width / 2 - centerOffset}
     
      C${width / 2 - 27} 0, ${width / 2 - 27} 27, ${width / 2} 27
      C${width / 2 + 27} 27, ${width / 2 + 27} 0, ${width / 2 + centerOffset} 0

      H${width - 10}
      Q${width} 0 ${width} 10
    `}
                        fill="none"
                        stroke="#FEC657"
                        strokeWidth={1.5}
                    />
                </Svg>

                <View style={styles.tabContainer}>
                    {state.routes.map((route, index) => {
                        const isFocused = state.index === index;
                        const onPress = () => navigation.navigate(route.name);

                        const isSearchTab = route.name === 'Search';

                        return (
                            <TouchableOpacity
                                key={route.key}
                                onPress={onPress}
                                style={styles.tabButton}
                                activeOpacity={0.7}
                            >
                                {!isSearchTab && (
                                    <FontAwesome
                                        name={tabIcons[route.name]}
                                        size={20}
                                        color={isFocused ? '#FEC657' : '#aaa'}
                                        style={{ marginBottom: 2 }}
                                    />
                                )}
                                <Text
                                    style={{
                                        color: isFocused ? '#FEC657' : '#aaa',
                                        fontSize: 12,
                                        fontWeight: '600',
                                        marginTop: isSearchTab ? 0 : 4,
                                    }}
                                    numberOfLines={1}
                                    adjustsFontSizeToFit
                                >
                                    {route.name}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>

            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('Search')}
                activeOpacity={0.8}
            >
                <FontAwesome name="search" size={24} color="#fff" />
            </TouchableOpacity>
        </View>
    );
};

export default function App() {
    return (
        <Tab.Navigator
            tabBar={(props) => <CustomBottomBar {...props} />}
            screenOptions={{ headerShown: false }}
        >
            <Tab.Screen name="Home" component={ResearchRecommendation} />
            <Tab.Screen name="Market" component={Markets} />
            <Tab.Screen name="Search" component={Search} />
            <Tab.Screen name="Portfolio" component={PanCardKYC1} />
            {/* <Tab.Screen name="Profile" component={AbouteUs} /> */}
            {/* <Tab.Screen name="Profile" component={TermCondition} /> */}
            {/* <Tab.Screen name="Profile" component={InvestorCharter} /> */}
            <Tab.Screen name="Profile" component={Payment} />


        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomBarWrapper: {
        position: 'absolute',
        bottom: -10,
        width: width,
        height: height + 40,
        alignItems: 'center',
    },
    fab: {
        position: 'absolute',
        top: -25,
        backgroundColor: '#FEC657',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    tabContainer: {
        position: 'absolute',
        bottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: width,
        height: height,
        alignItems: 'flex-end',
        paddingBottom: 8,
    },
    tabButton: {
        flex: 1,
        alignItems: 'center',
    },
});
