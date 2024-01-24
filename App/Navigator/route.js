/**
 * File :route.js
 * Description:router file initial file of project
 * Author URI : https://evoquins.com
 * Integrations:NA
 * Version:1.1
 */


import React from "react";
import { createIconSetFromIcoMoon } from 'react-native-vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator,TransitionPresets} from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// manual import
import { Login, SignUp } from "../Src/Container/Auth";
import { TabElement } from "./Tab";
import { Home } from "../Src/Container/Home";
import { Chat } from "../Src/Container/Chat";
import { UpSkill } from "../Src/Container/Upskill";
import { Profile } from "../Src/Container/Profile";



// import icomoon
import icoMoonConfig from '../../App/Assets/icomoon/selection.json';
Icon = createIconSetFromIcoMoon(icoMoonConfig);


// navigation variable
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();



// Drawer navigation 
function DrawerScreen() {
    return (
        <Drawer.Navigator>
            <Drawer.Screen name="login" component={Login} />
            <Drawer.Screen name="signup" component={SignUp} />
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
                    height: 96,
                    paddingBottom: 32,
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

            <Tab.Screen name='upskill'
                component={UpSkill}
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
        <NavigationContainer>
            <Stack.Navigator headerShown='none'>
                <Stack.Screen name="DrawerScreen" component={DrawerScreen}
                    options={{
                        headerShown: false,
                        gestureEnabled: true
                    }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}