/**
 * File :route.js
 * Description: router file initial file of project
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1 .1
 */

import React from "react";
import { LogBox } from "react-native";
import { createIconSetFromIcoMoon } from 'react-native-vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// manual import
import { TabElement } from "./Tab";
import { DrawerContent } from "../Src/Container/Other";
import { CONSTANTS } from "../Theme";

import { Login, VerifyOtp, SignUp, Information, SetPassword, ForgotPassword } from "../Src/Container/Auth";
import { Home } from "../Src/Container/Home";
import { Chat } from "../Src/Container/Chat";
import { CourseDetails, Learn } from "../Src/Container/Learn";
import { Profile } from "../Src/Container/Profile";

// import icomoon
import icoMoonConfig from '../Assets/icomoon/selection.json';
Icon = createIconSetFromIcoMoon(icoMoonConfig);

// redux
import { Provider as ReduxProvider } from 'react-redux';
import { Store } from "../Store";

// unwanted logs
LogBox.ignoreAllLogs();

// navigation variable
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

// Drawer navigation 

function DrawerScreen() {
    return (
        <Drawer.Navigator drawerContent={(props, navigation) => <DrawerContent {...props} />}
            screenOptions={{
                drawerStyle: {
                    width: CONSTANTS.Width310,
                    overflow: 'hidden',
                    backgroundColor: 'transparent',
                },
                drawerType: 'front',
                swipeEnabled: true, // drawer swiped off
            }}>
            <Stack.Screen name='Tabs'
                component={Tabs}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
                
            <Stack.Screen name='course-details'
                component={CourseDetails}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
                
        </Drawer.Navigator>
    );
}


// Tab navigation 
function Tabs() {
    return (
        <Tab.Navigator backBehavior={'initialRoute'}
            screenOptions={{
                headerShadowVisible: true,
                headerShown: false,
                tabBarShowLabel: false,
                tabBarHideOnKeyboard: true,
                swipeEnabled: true,
                tabBarStyle: {
                    height: 68,
                    // paddingBottom: 32,
                }
            }}>

            <Tab.Screen name='home'
                component={Home}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={0} isFocused={focused} />
                    )
                })} />

            <Tab.Screen name='chat'
                component={Chat}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={1} isFocused={focused} />
                    )
                })} />

            <Tab.Screen name='learn'
                component={Learn}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={2} isFocused={focused} />
                    )
                })} />

            <Tab.Screen name='profile'
                component={Profile}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={3} isFocused={focused} />
                    )
                })} />
        </Tab.Navigator>
    );
}

export default function App() {
    return (
        <ReduxProvider store={Store}>
            <NavigationContainer>
                <Stack.Navigator headerShown='none'
                    initialRouteName="DrawerScreen">
                    <Stack.Screen name="login"
                        component={Login}
                        options={{
                            headerShown: false,
                            gestureEnabled: true,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />

                    <Stack.Screen name="verifyOtp"
                        component={VerifyOtp}
                        options={{
                            headerShown: false,
                            gestureEnabled: true,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />

                    <Stack.Screen name="signUp"
                        component={SignUp}
                        options={{
                            headerShown: false,
                            gestureEnabled: true,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />

                    <Stack.Screen name="information"
                        component={Information}
                        options={{
                            headerShown: false,
                            gestureEnabled: true,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />

                    <Stack.Screen name="forgotPassword"
                        component={ForgotPassword}
                        options={{
                            headerShown: false,
                            gestureEnabled: true,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                        
                    <Stack.Screen name="setPassword"
                        component={SetPassword}
                        options={{
                            headerShown: false,
                            gestureEnabled: true,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />

                    <Stack.Screen name="DrawerScreen"
                        component={DrawerScreen}
                        options={{
                            headerShown: false,
                            gestureEnabled: true
                        }} />
                </Stack.Navigator>
            </NavigationContainer>
        </ReduxProvider>
    );
}