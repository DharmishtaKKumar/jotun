/**
 * File :route.js
 * Description: router file initial file of project
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1 .1
 */

import React, { useEffect } from "react";
import { LogBox } from "react-native";
import { createIconSetFromIcoMoon } from 'react-native-vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import EncryptedStorage from 'react-native-encrypted-storage';

// manual import
import { TabElement } from "./Tab";
import { DrawerContent } from "../Src/Container/Other";
import { CONSTANTS } from "../Theme";

import { Login, VerifyOtp, SignUp, CompleteProfile, SetPassword, ForgotPassword } from "../Src/Container/Auth";
import { Home } from "../Src/Container/Home";
import { Chat } from "../Src/Container/Chat";
import { CourseDetails, Learn } from "../Src/Container/Learn";
import { Profile } from "../Src/Container/Profile";
import { Notification } from "../Src/Container/Other";

// import icomoon
import icoMoonConfig from '../Assets/icomoon/selection.json';
Icon = createIconSetFromIcoMoon(icoMoonConfig);

// redux
import { Provider as ReduxProvider } from 'react-redux';
import { Store } from "../Store";

// create auth context
export const AuthContext = React.createContext();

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




// login function 
function LoginStack() {
    return (
        <Stack.Navigator headerShown='none'
        // initialRouteName='unlockRouter'
        >
            <Stack.Screen name="login" component={Login}
                options={{
                    headerShown: false,
                    gestureEnabled: true,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="verifyOtp" component={VerifyOtp}
                options={{
                    headerShown: false,
                    gestureEnabled: true,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="signUp" component={SignUp}
                options={{
                    headerShown: false,
                    gestureEnabled: true,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="completeProfile" component={CompleteProfile}
                options={{
                    headerShown: false,
                    gestureEnabled: true,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="forgotPassword" component={ForgotPassword}
                options={{
                    headerShown: false,
                    gestureEnabled: true,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="setPassword" component={SetPassword}
                options={{
                    headerShown: false,
                    gestureEnabled: true,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    )
}

// Sign function 
function SignIn() {
    return (
        <Stack.Navigator headerShown='none'
            initialRouteName="DrawerScreen">
            <Stack.Screen name="DrawerScreen" component={DrawerScreen}
                options={{
                    headerShown: false,
                    gestureEnabled: true,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name="notification" component={Notification}
                options={{
                    headerShown: false,
                    gestureEnabled: true,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    )
}

export default function App() {
    const authContext = React.useMemo(() => ({
        login: async (data) => {
            dispatch({ type: 'LOGIN', token: null });
        },
        signIn: async data => {
            user_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
            dispatch({ type: 'SIGN_IN', token: user_token });
        },
        signOut: async () => {
            dispatch({ type: 'SIGN_OUT', token: null });
            _clearAll();
        }
    }), []);

    async function _clearAll() {
        try {
            await EncryptedStorage.removeItem("@REFRESH_TOKEN");
        } catch (error) {
            console.log("error occur to clear EncryptedStorage");
        }
    }

    const [state, dispatch] = React.useReducer(
        (prevState, action) => {
            switch (action.type) {
                case 'LOGIN':
                    return {
                        ...prevState,
                        userToken: null,
                        isSignup: false,
                    };
                case 'SIGN_IN':
                    return {
                        ...prevState,
                        userToken: action.token,
                        isSignup: true,
                    };
                case 'SIGN_OUT':
                    return {
                        ...prevState,
                        userToken: null,
                        isSignup: false,
                    };
            }
        },
        {

            userToken: null,
            isSignup: false,
        }
    );

    useEffect(() => {
        const bootstrapAsync = async () => {
            let user_token = null;
            try {
                user_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
                if (user_token == null) {
                    dispatch({ type: 'LOGIN', token: null });
                } else {
                    dispatch({ type: 'SIGN_IN', token: user_token });
                }
            } catch (error) {
                console.log('Encrypted Storage Error :: ', error)
            }
        };
        bootstrapAsync();
    }, []);

    return (
        <ReduxProvider store={Store}>
            <AuthContext.Provider value={authContext}>
                <NavigationContainer>

                    {
                        (state.userToken == null) ?
                            <LoginStack />
                            :
                            <SignIn />
                    }
                </NavigationContainer>
            </AuthContext.Provider>
            
            {/*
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
             */}
        </ReduxProvider>
    );
}