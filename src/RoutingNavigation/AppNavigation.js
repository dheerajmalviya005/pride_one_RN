import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../ComponentScreens/SplashScreenComponent/SplashScreen';
import Welcome from '../AuthenticationComponents/WelcomeScreen'
import SignInScreen from '../AuthenticationComponents/SignInScreen'
import CreateNewAccount from '../AuthenticationComponents/CreateNewAccount'
import ForgotPasswordScreen from '../AuthenticationComponents/ForgotPasswordScreen'
import PasswordResetSentScreen from '../AuthenticationComponents/PasswordResetSentScreen'
import ResetPasswordLoadingScreen from '../AuthenticationComponents/ResetPasswordLoadingScreen'
import BottomNavigation from '../RoutingNavigation/BottomNavigation'
import PanCardKYC2 from '../ComponentScreens/ScreensComponent/PanCardKYCScreen/PanCardKYC2'

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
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
          name="PanCardKYC2"
          component={PanCardKYC2}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
