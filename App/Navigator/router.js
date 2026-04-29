/**
 * File :route.js
 * Description: router file initial file of project
 * Author URI : https://evoqins.com
 * Integrations: react-native-vector-icons,@react-navigation/native,@react-navigation/stack,'@react-navigation/drawer,
 *               react-native-code-push, @react-navigation/bottom-tabs, react-native-encrypted-storage, react-native-safe-area-context,
 *               react-native-onesignal, react-native-config, @sentry/react-native
 * Version:1 .1
 */

import React, { useEffect } from "react";
import { LogBox, Platform, View, I18nManager, Text } from "react-native";
import { createIconSetFromIcoMoon } from 'react-native-vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import EncryptedStorage from 'react-native-encrypted-storage';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { LogLevel, OneSignal } from 'react-native-onesignal';
import Config from "react-native-config";
import Toast, { BaseToast } from 'react-native-toast-message';
import CodePush from "react-native-code-push";
import { I18n as Translator } from 'i18n-js';
import RNRestart from 'react-native-restart';
import * as Sentry from '@sentry/react-native';
import crashlytics, { log } from '@react-native-firebase/crashlytics';

// manual import
import { TabElement } from "./Tab";
import { DrawerContent, FAQ, FAQDetail, NewsDetail, NewsListing, Settings, MyPoints, AccountVerification, ScannedInvoiceDetails, RewardRedeemList, RedeemRewardDetail, RedeemDetailInfo, ProductCatalogueListing, ProductCatalogueDetails, FindDealer, FindColor } from "../Src/Container/Other";
import { Styles, CONSTANTS, COLORS } from "../Theme";

import { Login, VerifyOtp, SignUp, CompleteProfile, SetPassword, ForgotPassword } from "../Src/Container/Auth";
import { Home, InvoiceSalesQuantity, ScanInvoice, ScanUploadInvoice, Update } from "../Src/Container/Home";
import { Chat } from "../Src/Container/Chat";
import { CourseDetails, FlashVideo, Learn, Quiz, Search, QuizSummary, } from "../Src/Container/Learn";
import { Notification, NotificationDetail, ConnectivityError, WebViews, CompetitionList } from "../Src/Container/Other";
import { Profile, Favourites, SalesPerformance, CouponsRedemptionsListing, ResetPassword, CourseStatus, FlashQuizStatus, QuizStatus, VideoWatchedStatus, OnGoingCourseStatus, EditDOB, AppLanguage, GiftDetail, CouponsNormalRedemptionsListing, OcrScanFailed } from "../Src/Container/Profile";
import { _checkAppUpdateStatus, _profile, _unreadMessages } from "../Helper/api";

import en from '../Locales/en.json';
import ar from '../Locales/ar.json';

// import icomoon
import icoMoonConfig from '../Assets/icomoon/selection.json';
Icon = createIconSetFromIcoMoon(icoMoonConfig);

// redux
import { Provider as ReduxProvider, useSelector } from 'react-redux';
import { Store } from "../Store";

// create auth context
export const AuthContext = React.createContext();

// languages context
export const I18n = new Translator();
I18n.translations = { en, ar };

// unwanted logs
LogBox.ignoreAllLogs();
Text.defaultProps = { allowFontScaling: false };

export const toastConfig = {
    /*
      Overwrite 'success' type,
      by modifying the existing `BaseToast` component
    */
    success: (props) => (
        <View>
            {
                props.text1 != undefined && // block to avoid unwanted toast while initiating RP SDK. https://github.com/calintamas/react-native-toast-message/issues/428
                <View style={[Styles.row, Styles.backgroundColorToastGreen, Styles.borderRadius8, Styles.margin8, Styles.height48, Styles.marginHorizontal16]}>
                    <BaseToast {...props}
                        style={[Styles.fullWidth, Styles.fullHeight, Styles.row, Styles.borderLeftColorGreen, Styles.backgroundColorToastGreen]}
                        contentContainerStyle={[Styles.paddingHorizontal16]}
                        text1Style={[Styles.fontSize12, Styles.lineHeight16, Styles.colorWhite, Styles.notoSansMedium, Styles.fontWeight500]}
                        text1NumberOfLines={10}
                        renderTrailingIcon={() =>
                            <View style={[Styles.justifyCenter, Styles.paddingRight16, Styles.backgroundColorToastGreen, Styles.borderBottomRightRadius8, Styles.borderTopRightRadius8]}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.WHITE} />
                            </View>
                        } />
                </View>
            }
        </View>
    ),
    failure: (props) => (
        <View style={[Styles.row, Styles.backgroundColorToastRed, Styles.borderRadius8, Styles.margin8, Styles.height48, Styles.marginHorizontal16]}>
            <BaseToast {...props}
                style={[Styles.fullWidth, Styles.fullHeight, Styles.row, Styles.borderLeftColorRed, Styles.borderRightColorRed, Styles.backgroundColorToastRed]}
                contentContainerStyle={[Styles.backgroundColorToastRed, Styles.paddingVertical8]}
                text1Style={[Styles.fontSize12, Styles.lineHeight16, Styles.colorWhite, Styles.notoSansMedium, Styles.fontWeight500]}
                text1NumberOfLines={10}
                renderTrailingIcon={() =>
                    <View style={[Styles.justifyCenter, Styles.paddingRight16, Styles.borderTopRightRadius8, Styles.borderBottomRightRadius8, Styles.backgroundColorToastRed]}>
                        <Icon name={'close'}
                            size={CONSTANTS.Width24}
                            color={COLORS.WHITE} />
                    </View>
                } />
        </View>
    ),

    null: (props) => (
        <View style={[Styles.row, Styles.borderRadius8, Styles.margin8, Styles.height48, Styles.marginHorizontal16, Styles.backgroundColorToastRed]} />
    )
};

// navigation variables
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

// Drawer navigation 
function DrawerScreen() {
    return (
        <Drawer.Navigator drawerContent={(props) => <DrawerContent {...props} />}
            screenOptions={{
                drawerStyle: {
                    width: CONSTANTS.Width310,
                    overflow: 'hidden',
                    backgroundColor: 'transparent',
                },
                // drawerType: 'front',
                // swipeEnabled: true, // drawer swiped off
            }}>

            <Drawer.Screen name='Tabs'
                component={Tabs}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Drawer.Navigator>
    );
}

// Tab navigation 
function Tabs() {
    const USER_INFO = useSelector(state => state.Reducer.USER_DATA);
    const isScanEnabled = USER_INFO?.country_id == 2 || USER_INFO?.country_id == 1;

    const tabs = [
        {
            name: 'home',
            component: Home,
            icon: 'home',
            label: 'Home',
        },
        ...(isScanEnabled
            ? [{
                name: 'scan',
                component: ScanInvoice,
                icon: 'scan',
                label: 'Scan',
            }]
            : []),
        {
            name: 'learn',
            component: Learn,
            icon: 'up-skill',
            label: 'Training',
            showBadge: true,
        },
        {
            name: 'profile',
            component: Profile,
            icon: 'profile',
            label: 'Profile',
        },
    ];


    return (
        <Tab.Navigator backBehavior={'initialRoute'}
            safeAreaInsets={{ bottom: 0, top: 0 }}
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarHideOnKeyboard: true,
                swipeEnabled: false,
                tabBarVisible: false,
                tabBarStyle: {
                    height: CONSTANTS.Width62,
                    paddingTop: CONSTANTS.Width8,
                    paddingBottom: CONSTANTS.Width8,
                }
            }}>

            {/* <Tab.Screen name='home'
                component={Home}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={0} isFocused={focused} />
                    )
                })} />
            {isScanEnabled && (
                <Tab.Screen
                    name='scan'
                    component={ScanInvoice}
                    options={{
                        tabBarIcon: ({ focused }) => (
                            <TabElement index={1} isFocused={focused} />
                        )
                    }}
                />
            )
            }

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
                        <TabElement index={isScanEnabled ? 2 : 1} isFocused={focused} />
                    )
                })} />

            <Tab.Screen name='profile'
                component={Profile}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={isScanEnabled ? 3 : 2} isFocused={focused} />
                    )
                })} /> */}

            {tabs.map((tab) => (
                <Tab.Screen
                    key={tab.name}
                    name={tab.name}
                    component={tab.component}
                    options={{
                        tabBarIcon: ({ focused }) => (
                            <TabElement
                                icon={tab.icon}
                                label={tab.label}
                                isFocused={focused}
                                showBadge={tab.showBadge}
                            />
                        )
                    }}
                />
            ))}

        </Tab.Navigator>

    );
}

// login function 
function LoginStack() {
    return (
        <Stack.Navigator headerShown='none'>
            <Stack.Screen name="login" component={Login}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="verifyOtp" component={VerifyOtp}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="signUp" component={SignUp}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="completeProfile" component={CompleteProfile}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="forgotPassword" component={ForgotPassword}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="setPassword" component={SetPassword}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="connectivity-error" component={ConnectivityError}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    )
}

// Sign function 
function SignIn() {
    return (
        <Stack.Navigator headerShown='none'
            initialRouteName="drawer-screen">


            <Stack.Screen name="drawer-screen" component={DrawerScreen}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="notification" component={Notification}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="connectivity-error" component={ConnectivityError}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='notificationDetail'
                component={NotificationDetail}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='course-details'
                component={CourseDetails}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='flash-video'
                component={FlashVideo}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='quiz'
                component={Quiz}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />


            <Stack.Screen name='quiz-summary'
                component={QuizSummary}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='search'
                component={Search}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='course-status'
                component={CourseStatus}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='flash-quiz-status'
                component={FlashQuizStatus}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='quiz-status'
                component={QuizStatus}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='video-watched-status'
                component={VideoWatchedStatus}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='on-going-course-status'
                component={OnGoingCourseStatus}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='favorites'
                component={Favourites}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='settings'
                component={Settings}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />


            <Stack.Screen name='my-points'
                component={MyPoints}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='faq'
                component={FAQ}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='faq-detail'
                component={FAQDetail}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='sales-performance'
                component={SalesPerformance}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='coupons-redemptions'
                component={CouponsRedemptionsListing}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='coupons-listing'
                component={CouponsNormalRedemptionsListing}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />


            <Stack.Screen name='reward-redeem'
                component={RewardRedeemList}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />


            <Stack.Screen name='gift-detail'
                component={GiftDetail}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='reward-redeem-detail'
                component={RedeemRewardDetail}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='redeem-detail-info'
                component={RedeemDetailInfo}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='reset-password'
                component={ResetPassword}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='app-language'
                component={AppLanguage}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='news-listing'
                component={NewsListing}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name='news-detail'
                component={NewsDetail}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="webviews"
                component={WebViews}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="competition-list"
                component={CompetitionList}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="edit-dob"
                component={EditDOB}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="scan-invoice"
                component={ScanInvoice}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="scan-upload-invoice"
                component={ScanUploadInvoice}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name="invoice-sales-quantity"
                component={InvoiceSalesQuantity}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name="scanned-invoice-details"
                component={ScannedInvoiceDetails}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name="product-catalogue-listing"
                component={ProductCatalogueListing}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name="product-catalogue-detail"
                component={ProductCatalogueDetails}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name="find-dealer"
                component={FindDealer}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name="find-color"
                component={FindColor}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name="ocr-scan-failed"
                component={OcrScanFailed}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    )
}


// Function - account verification 
function Verification() {
    return (
        <Stack.Navigator headerShown='none'>
            <Stack.Screen name="account-verification"
                component={AccountVerification}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="connectivity-error" component={ConnectivityError}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    )
}

// Function - app update
function Updation() {
    return (
        <Stack.Navigator headerShown='none'>
            <Stack.Screen name="update"
                component={Update}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

            <Stack.Screen name="connectivity-error" component={ConnectivityError}
                options={{
                    headerShown: false,
                    gestureEnabled: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    )
}

Sentry.init({
    dsn: 'https://5ac14cc4a092cdd8f60f0ae4442f6a95@o4507841003192320.ingest.de.sentry.io/4507841007910992',
    debug: __DEV__,
    tracesSampleRate: 1.0,
    beforeSend(event) {
        if (__DEV__) {
            return null;
        }
        return event;
    },
});

export default function App() {

    // initializing onesignal
    // const _initializeOneSignal = async () => {
    //     // Remove this method to stop OneSignal Debugging
    //     // await OneSignal.Debug.setLogLevel(LogLevel.Verbose);

    //     // OneSignal Initialization
    //     await OneSignal.initialize(Config.ONESIGNAL_APPID);
    //     await OneSignal.Notifications.requestPermission(true);

    //     // Method for listening for notification clicks
    //     // await OneSignal.Notifications.addEventListener('click', (event) => {
    //     // console.log('OneSignal: notification clicked:', event);
    //     // });
    // }
    const _initializeOneSignal = async () => {
        await OneSignal.initialize(Config.ONESIGNAL_APPID);

        // Don't force permission here — only show request when toggle clicked
        // await OneSignal.Notifications.requestPermission(true);

        // Optionally show permission popup only first launch
        const permission = await OneSignal.Notifications.hasPermission();
        if (!permission) {
            await OneSignal.Notifications.requestPermission(true);
        }
    };

    // const insets = useSafeAreaInsets();
    const authContext = React.useMemo(() => ({
        login: async (data) => {
            dispatch({ type: 'LOGIN', token: null });
        },
        signIn: async data => {
            let auth_token = await Store.getState().Reducer.USER_TOKEN;
            dispatch({ type: 'SIGN_IN', token: auth_token });
        },
        verifyAccount: async data => {
            let auth_token = await Store.getState().Reducer.USER_TOKEN;
            dispatch({ type: 'VERIFICATION', token: auth_token });
        },
        signOut: async () => {
            dispatch({ type: 'SIGN_OUT', token: null });
            _clearAll();
        },
        appUpdate: async () => {
            dispatch({ type: 'APP_UPDATE' });
        }
    }), []);

    async function _clearAll() {
        try {
            await EncryptedStorage.removeItem("@ACCESS_TOKEN");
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
                        isLoading: false,
                        userToken: null,
                        isSignup: false,
                        isVerify: true,
                        isUpdation: false,
                    };
                case 'SIGN_IN':
                    return {
                        ...prevState,
                        isLoading: false,
                        userToken: action.token,
                        isSignup: true,
                        isVerify: true,
                        isUpdation: false,
                    };
                case 'VERIFICATION':
                    return {
                        ...prevState,
                        isLoading: false,
                        userToken: action.token,
                        isSignup: false,
                        isVerify: false,
                        isUpdation: false,
                    };
                case 'SIGN_OUT':
                    return {
                        ...prevState,
                        isLoading: false,
                        userToken: null,
                        isSignup: false,
                        isVerify: true,
                        isUpdation: false,
                    };
                case 'APP_UPDATE':
                    return {
                        ...prevState,
                        isLoading: false,
                        userToken: null,
                        isSignup: false,
                        isVerify: true,
                        isUpdation: true,
                    };

            }
        },
        {
            isLoading: true,
            userToken: null,
            isSignup: false,
            isVerify: true,
            isUpdation: false,
        }
    );

    useEffect(() => {
        const bootstrapAsync = async () => {
            try {
                const language = await EncryptedStorage.getItem('@SELECTED_LANGUAGE');
                let rtl = await I18nManager.isRTL;


                if (language == null || language == undefined) {
                    I18n.locale = 'en';
                    await Store.dispatch({ type: 'LANGUAGE_SELECTION', payload: 'en' });
                    await EncryptedStorage.setItem('@SELECTED_LANGUAGE', 'en');
                    await Store.dispatch({ type: 'SELECTED_LANG_ID', payload: 2 });
                    I18nManager.forceRTL(false);
                    I18nManager.allowRTL(false);
                } else {
                    I18n.locale = language;
                    await Store.dispatch({ type: 'LANGUAGE_SELECTION', payload: language });
                    await Store.dispatch({ type: 'SELECTED_LANG_ID', payload: language === 'ar' ? 1 : 2 });
                    // restart the app if language is arabic and the format is not right to left
                    if (language == 'ar' && rtl == false) {
                        I18nManager.forceRTL(true);
                        I18nManager.allowRTL(true);
                        setTimeout(() => {
                            RNRestart.Restart();
                        }, 100);

                        // restart the app if language is english and the format is not left to right
                    } else if (language == 'en' && rtl == true) {
                        I18nManager.forceRTL(false);
                        I18nManager.allowRTL(false);
                        setTimeout(() => {
                            RNRestart.Restart();
                        }, 100);
                    }
                }
            } catch (error) {
                console.log('i18n catch error |', error);
            }

            let update_status = await _checkAppUpdateStatus();
            // console.log('update_status |', update_status);
            if (update_status == true) {
                dispatch({ type: 'APP_UPDATE' });
                return;
            }

            let user_token = null;
            try {
                user_token = await EncryptedStorage.getItem('@ACCESS_TOKEN');
                if (user_token == null) {
                    dispatch({ type: 'LOGIN', token: null });
                } else {
                    _getProfile(user_token);
                    _unreadMessages(user_token);
                }
            } catch (error) {
                dispatch({ type: 'LOGIN', token: null });
                console.log('Encrypted Storage Error :: ', error)
            }
        };
        bootstrapAsync();

        // code-push update
        _codePush();

        // onesignal initialization
        _initializeOneSignal();

        _initializeFirebaseCrashlytics();
    }, []);

    const _initializeFirebaseCrashlytics = async () => {
        let is_enabled = crashlytics().isCrashlyticsCollectionEnabled;

        if (is_enabled == false) {
            await crashlytics().setCrashlyticsCollectionEnabled(true)
                .then(() => console.log('is enabled enabled? = ', crashlytics().isCrashlyticsCollectionEnabled))
        }
    }

    // Function handle code push
    function _codePush() {
        CodePush.sync({
            updateDialog: false,
            installMode: CodePush.InstallMode.ON_NEXT_RESUME,
            minimumBackgroundDuration: 60 * 1,
            rollbackRetryOptions: {
                delayInHours: 1,
                maxRetryAttempts: 3
            }
        });
    }

    // API Function - get profile data
    async function _getProfile(user_token) {
        let profile_data = await _profile(user_token);
        if (profile_data.status_code == 200) {
            Store.dispatch({ type: 'SIGN_IN', payload: user_token });
            if (profile_data.data.approval_status == "APPROVED") {
                dispatch({ type: 'SIGN_IN', token: user_token });           // user account approve by admin
            } else {
                dispatch({ type: 'VERIFICATION', token: user_token });      // user account not verify by admin
            }
        } else {
            dispatch({ type: 'LOGIN', token: null });
            // handle - if 404 need to clear local storage 
            console.log('this is api error', profile_data);
        }
    }

    return (
        <SafeAreaProvider>
            <ReduxProvider store={Store}>
                <AuthContext.Provider value={authContext}>
                    <SafeAreaView style={{ flexGrow: 1, backgroundColor: 'black' }} edges={['bottom']}>
                        <NavigationContainer>
                            {
                                (state.isLoading == false) &&
                                (
                                    (state.isUpdation) ?
                                        <Updation />
                                        :
                                        (state.userToken == null) ?
                                            <LoginStack />
                                            :
                                            (state.isVerify) ?
                                                <SignIn />
                                                :
                                                <Verification />
                                )
                            }
                        </NavigationContainer>
                    </SafeAreaView>

                    <Toast position='bottom'
                        bottomOffset={20}
                        config={toastConfig}
                        autoHide={true}
                        swipeable={false}
                        onPress={() => {
                            Toast.hide();
                        }} />
                </AuthContext.Provider>
            </ReduxProvider>
        </SafeAreaProvider>
    );
}