import * as React from 'react';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../ComponentScreens/SplashScreenComponent/SplashScreen';
import Welcome from '../AuthenticationComponents/WelcomeScreen'
import SignInScreen from '../AuthenticationComponents/SignInScreen'
import CreateNewAccount from '../AuthenticationComponents/CreateNewAccount'
import ForgotPasswordScreen from '../AuthenticationComponents/ForgotPasswordScreen'
import PasswordResetSentScreen from '../AuthenticationComponents/PasswordResetSentScreen'
import ResetPasswordLoadingScreen from '../AuthenticationComponents/ResetPasswordLoadingScreen'
import BottomNavigation from '../RoutingNavigation/BottomNavigation'
import PanCardKYC1 from '../ComponentScreens/ScreensComponent/PanCardKYCScreen/PanCardKYC1';
import PanCardKYC2 from '../ComponentScreens/ScreensComponent/PanCardKYCScreen/PanCardKYC2'
import Plan1 from '../.../../RoutingNavigation/MenuDrawerComponents/AllMenuComponentScreens/PlanScreens/Plan1'
import InvestorCharter from '../ComponentScreens/Aboute&TermCondition&Investor/InvestorCharter'
import AbouteUs from '../ComponentScreens/Aboute&TermCondition&Investor/AbouteUs'
import TermsCondition from '../ComponentScreens/Aboute&TermCondition&Investor/Terms&Conditions'
import { MenuProvider, useMenu } from "../RoutingNavigation/MenuDrawerComponents/MenuController";
import ContactCardScreen from '../../src/RoutingNavigation/MenuDrawerComponents/AllMenuComponentScreens/ContactUsScreen/ContactCardScreen'
import CorporateCalendarMain from '../RoutingNavigation/MenuDrawerComponents/AllMenuComponentScreens/CalendarComponent/CorporateCalendarMain'
import IPOAnalytics from '../RoutingNavigation/MenuDrawerComponents/AllMenuComponentScreens/IPOListingComponent/IPOAnalytics'
import CorporateAction from '../RoutingNavigation/MenuDrawerComponents/AllMenuComponentScreens/CorporateActionsComponent/CorporateActions'
import { ROUTES } from './menuRoutes'
import IndecasConstituents from '../ComponentScreens/ScreensComponent/MarketEventsSubScreens/MarketsIndicatesSubComponents/IndicesConstituents'
import TopGainersLosers1 from '../ComponentScreens/ScreensComponent/MarketEventsSubScreens/MarketsIndicatesSubComponents/GainersLosersComponent/TopGainersLosers1'
import LivePulse from '../ComponentScreens/ScreensComponent/MarketEventsSubScreens/MarketsIndicatesSubComponents/LivePulse'
import SnapTrade from '../ComponentScreens/ScreensComponent/MarketEventsSubScreens/MarketsIndicatesSubComponents/SnapTrade'
import SearcScreen2 from '../ComponentScreens/ScreensComponent/SearchScreen2'
import StockDetails from '../ComponentScreens/ScreensComponent/StockDetails'
import GrievanceRedressal from '../RoutingNavigation/MenuDrawerComponents/AllMenuComponentScreens/GrievanceRedressalComponent/GrievanceRedressal'
import Chatbot from '../RoutingNavigation/MenuDrawerComponents/AllMenuComponentScreens/ChatbotComponent/Chatbot'


import Complaintboard from '../RoutingNavigation/MenuDrawerComponents/AllMenuComponentScreens/Complaint-board/Complaint-board';
import Career from '../RoutingNavigation/MenuDrawerComponents/AllMenuComponentScreens/Career/Career';
import RefundPolicy from '../RoutingNavigation/MenuDrawerComponents/AllMenuComponentScreens/RefundPolicy/RefundPolicy';
import Disclosure from "../RoutingNavigation/MenuDrawerComponents/AllMenuComponentScreens/Disclosure/Disclosure";
import Disclaimer from "../RoutingNavigation/MenuDrawerComponents/AllMenuComponentScreens/DisclaimerScreen/DisclaimerScreen";
const Stack = createNativeStackNavigator();
export const navRef = createNavigationContainerRef();


function LinkMenuToNav() {
  const { registerOnSelect } = useMenu();
  React.useEffect(() => {
    registerOnSelect((item) => {
      const screen = ROUTES[item.key];
      if (screen && navRef.current) navRef.current.navigate(screen);
    });
  }, [registerOnSelect]);
  return null;
}
export default function App() {
  return (
    <MenuProvider>
      <NavigationContainer ref={navRef}>
        <Stack.Navigator initialRouteName="SplashScreen">
          <Stack.Screen
            name="SplashScreen"
            component={SplashScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Welcome"
            component={Welcome}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SignInScreen"
            component={SignInScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="CreateNewAccount"
            component={CreateNewAccount}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ForgotPasswordScreen"
            component={ForgotPasswordScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="PasswordResetSentScreen"
            component={PasswordResetSentScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ResetPasswordLoadingScreen"
            component={ResetPasswordLoadingScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="BottomNavigation"
            component={BottomNavigation}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="PanCardKYC1"
            component={PanCardKYC1}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="PanCardKYC2"
            component={PanCardKYC2}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Plan1"
            component={Plan1}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ContactCardScreen"
            component={ContactCardScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="InvestorCharter"
            component={InvestorCharter}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="AbouteUs"
            component={AbouteUs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="TermsCondition"
            component={TermsCondition}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="CorporateCalendarMain"
            component={CorporateCalendarMain}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="IPOAnalytics"
            component={IPOAnalytics}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="CorporateAction"
            component={CorporateAction}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="IndecasConstituents"
            component={IndecasConstituents}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="TopGainersLosers1"
            component={TopGainersLosers1}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="LivePulse"
            component={LivePulse}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SnapTrade"
            component={SnapTrade}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SearcScreen2"
            component={SearcScreen2}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="StockDetails"
            component={StockDetails}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="GrievanceRedressal"
            component={GrievanceRedressal}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Chatbot"
            component={Chatbot}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Complaintboard"
            component={Complaintboard}
            options={{ headerShown: false }}
          />
           <Stack.Screen
            name="Career"
            component={Career}
            options={{ headerShown: false }}
          />
           <Stack.Screen
            name="RefundPolicy"
            component={RefundPolicy}
            options={{ headerShown: false }}
          />
           <Stack.Screen
            name="Disclosure"
            component={Disclosure}
            options={{ headerShown: false }}
          />
           <Stack.Screen
            name="Disclaimer"
            component={Disclaimer}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <LinkMenuToNav />
    </MenuProvider>
  );
}
