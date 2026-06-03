/**
 * File :login.js
 * Description:login screen
 * Author URI : https://evoqins.com
 * Integrations:@react-navigation/native,react-native-encrypted-storage,react-native-splash-screen,
 *              react-native-safe-area-context,react-native-toast-message,@react-native-community/netinfo,react-native-config
 * Version:1.1
 */

import React, { useState, useRef, useEffect, useContext } from "react";
import { View, Text, Image, TouchableOpacity, KeyboardAvoidingView, ScrollView, Keyboard, Platform, AppState } from "react-native";
import { useNavigation } from "@react-navigation/native";
import EncryptedStorage from 'react-native-encrypted-storage';
import SplashScreen from 'react-native-splash-screen';
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';
import NetInfo from '@react-native-community/netinfo';
// import Config from 'react-native-config';
// import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';

// manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton, SocialLoginButton } from "../../Components/Button";
import { PhoneInput, PasswordInput, CustomTextInput } from "../../Components/FormElements";
import { AuthContext, I18n } from "../../../Navigator/router";
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { _ocrEnabledCountries } from "../../../Helper/api";
import { log } from "@react-native-firebase/crashlytics";
import { ChooseLanguageModal } from "../../Components/Modal";

const CHOOSE_LANGUAGE = [
    {
        id: 1,
        name: 'English'
    },
    {
        id: 2,
        name: 'Arabic'
    }
];

export default function Login() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signIn, verifyAccount } = useContext(AuthContext);

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const appStateRef = useRef(AppState.currentState);
    const scrollRef = useRef(null);
    const emailRef = useRef();
    const phoneRef = useRef();
    const passwordRef = useRef();

    // useState variable
    const [appState, setAppState] = useState(AppState.currentState);
    const [countryCode, setCountryCode] = useState('+20');
    const [emailId, setEmailId] = useState('');
    const [emailIdError, setEmailIdError] = useState('');
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [password, setPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    // const [selectedLanguageId, setSelectedLanguageId] = useState(CHOOSE_LANGUAGE[0].id);
    // const [languageModalVisible, setLanguageModalVisible] = useState(false);

    // initial configure google sign in
    useEffect(() => {
        // GoogleSignin.configure({
        //     offlineAccess: true,
        //     webClientId: '459200506069-j4im21ass5j6ei1lbmt1b94talv1ttch.apps.googleusercontent.com', // TODO  we need to change in production 
        //     androidClientId: '459200506069-orn13mso57gcj5ct2me430oq5reremve.apps.googleusercontent.com', // TODO  we need to change in production
        //     scopes: ['profile', 'email']
        // });
    }, []);

    // app state listener
    useEffect(() => {
        const subscription = AppState.addEventListener('change', (nextAppState) => {
            appStateRef.current = nextAppState;
            setAppState(appStateRef.current);
        });
        return () => {
            subscription.remove();
        };
    }, []);

    // initial set screen position
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            scrollRef.current.scrollTo({
                x: 0,
                y: 0, // Required
                animated: true
            });
            SplashScreen.hide(); // hide splashscreen
        });
        return unsubscribe;
    }, [navigation]);

    // Callback  - check_network_status
    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            // console.log('state of internet :::=>',state.isInternetReachable, appState);
            if (state.isInternetReachable == false && appState == 'active') {
                navigation.navigate('connectivity-error');
            }
        });
        return unsubscribe;
    }, [appState]);

    //clear the email input error 
    useEffect(() => {
        setEmailIdError('');
    }, [emailId]);

    // clear phone input error 
    useEffect(() => {
        setPhoneError('');
    }, [phone]);

    // clear password input error 
    useEffect(() => {
        setPasswordError('');
    }, [password]);

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // Function - updating the country code
    const _handleCountryCode = (code) => {
        setCountryCode(code);
        setPhone('');
    }

    //Function to handle the close language modal 
    // const _handleLanguageModalClose = () => {
    //     setLanguageModalVisible(false);
    // }

    // Function - handle login
    async function _handleLogin() {
        setFocusId('');
        let valid = _validate();
        if (valid == true) {
            setApiLoading(true);
            Keyboard.dismiss();
            _login();
        };
    };

    //  Function - validate input field
    function _validate() {
        // const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

        // if (emailId.length === 0) {
        //     emailRef.current.focus();
        //     setEmailIdError('Please enter your email id');
        //     return false;

        // } else if (!emailRegex.test(emailId.trim())) {
        //     emailRef.current.focus();
        //     setEmailIdError('Please enter a valid email address');
        //     return false;
        // }
        if (!phone) {
            phoneRef.current.focus();
            setPhoneError(I18n.t('phone_empty_error'));
            return false;
            // } else if (phone.length != 10) {
            //     phoneRef.current.focus();
            //     setPhoneError('Phone number can only be ten digits');
            //     return false;
        } else if (!password) {
            passwordRef.current.focus();
            setPasswordError(I18n.t('password_empty_error'));
            return false;
        } else if (password.length < 8) {
            passwordRef.current.focus();
            setPasswordError(I18n.t('password_less8_error'));
            return false;
        }
        return true;
    };

    // Function - handle forgot password
    function _handleForgotPassword() {
        setEmailId('');
        setPhone('');
        setPassword('');
        navigation.navigate('forgotPassword');
    }

    // Function - handle register user
    function _handleRegister() {
        setEmailId('');
        setPhone('');
        setPassword('');
        navigation.navigate('signUp');
    }

    //Function - handle the choose language 
    const _handleGlobe = () => {
        setLanguageModalVisible(true);
    }

    //Function to handle selected language 
    const _handleLanguageSelect = (id) => {
        setSelectedLanguageId(id);
    }

    // Function - handle gmail login
    async function _handleGmailLogin() {

        // try {
        //     await GoogleSignin.hasPlayServices();
        //     const userInfo = await GoogleSignin.signIn();
        //     console.log('userInfo ::=>', userInfo);
        //     if (userInfo) {
        //         console.log('user navigation according to requirement');
        //     }
        // } catch (error) {
        //     if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        //         console.log('user cancelled sign in');
        //         // user cancelled the login flow
        //     } else if (error.code === statusCodes.IN_PROGRESS) {
        //         console.log('user  in progress ')
        //         // operation (f.e. sign in) is in progress already
        //     } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        //         // play services not available or outdated
        //         console.log('paly store not available');
        //     } else {
        //         console.log('internal error', error)
        //         // some other error happened
        //     }

        // };


    }

    // API Function - login
    async function _login() {
        let get = false;
        let api = "auth/login";
        let params = {
            country_code: countryCode,
            mobile: phone,
            password: password
        };
        try {
            let response = await Service(get, api, params);
            console.log('user login response :=>', params, response);
            if (response.status_code == 200) {
                navigation.navigate('verifyOtp', { flow_type: 'LOGIN', phone_number: phone, country_code: countryCode });
                // let access_token = response.data.access_token;
                // Store.dispatch({ type: 'SIGN_IN', payload: access_token });
                // await EncryptedStorage.setItem('@ACCESS_TOKEN', access_token);
                // _profile();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data.', err);
            setApiLoading(false);
        }
    }

    // API Function - get profile data
    async function _profile() {
        let get = true;
        let api = "profile/get";
        let params = null;
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response));
            if (response.status_code == 200) {
                Store.dispatch({ type: 'PROFILE', payload: response.data });
                _ocrEnabledCountries();  // load OCR/voucher capability list for this session
                await EncryptedStorage.setItem('@ACCOUNT_STATUS', response.data.approval_status);
                if (response.data.approval_status == "APPROVED") {
                    signIn();  // user account approve by admin
                } else {
                    verifyAccount();  // user not account not verify by admin
                }
            } else {
                console.log('this is api error');
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorNavyBlue]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={COLORS.NAVY} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne]}>

                <ScrollView
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    style={[Styles.flexGrowOne]}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}
                    ref={scrollRef}>

                    {/* auth banner */}
                    {/* <AuthBanner bannerTitle={`${I18n.t('welcome_back')} ${"\n"}${I18n.t('youve_been_missed')}`}
                        canGoBack={false}
                        appLang={true} /> */}

                    <View style={[Styles.flexOne, Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16, Styles.paddingTop40]}>



                        <View style={[Styles.justifyCenter, Styles.alignItemsCenter, Styles.width127, Styles.height37, Styles.alignSelfCenter, Styles.marginTop16]}>
                            <Image source={require('../../../Assets/images/logo.png')}
                                resizeMode={'contain'}
                                style={[Styles.fullHeight, Styles.fullWidth]} />

                        </View>

                        {/* <View style={[Styles.rowCenter, Styles.alignItemsCenter]}>
                            <View style={[Styles.flexOne, Styles.backgroundColorDairyGreen]} />

                            <View style={[Styles.flexOne, Styles.justifyCenter, Styles.alignItemsCenter, Styles.width127, Styles.height37, Styles.alignSelfCenter, Styles.marginTop16]}>
                                <Image source={require('../../../Assets/images/logo.png')}
                                    resizeMode={'contain'}
                                    style={[Styles.fullHeight, Styles.fullWidth]} />

                            </View>
                            <View style={[Styles.flexOne, Styles.alignItemsFlexEnd, Styles.marginTop16]}>
                                <TouchableOpacity
                                    activeOpacity={CONSTANTS.activeOpacity}
                                    style={[
                                        Styles.justifyCenter,
                                        Styles.borderWidth1,
                                        Styles.padding10,
                                        Styles.borderColorStockholm,
                                        Styles.borderRadius12
                                    ]}
                                    onPress={() => _handleGlobe()}
                                ><Icon name={'globe'}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.WHITE} />
                                </TouchableOpacity>
                            </View>
                        </View> */}

                        <Text style={[Styles.playfairDisplayRegular, Styles.fontSize32, Styles.lineHeight40, Styles.colorWhite, Styles.paddingVertical12, Styles.textAlignCenter, Styles.paddingTop64]}>
                            {`${I18n.t('welcome_back')} ${"\n"}${I18n.t('youve_been_missed')}`}
                        </Text>

                        <View style={[Styles.paddingTop36, Styles.flexOne, Styles.justifyFlexEnd]}>
                            {/* email input */}
                            {/* <CustomTextInput id={'email_id'}
                                label={'Enter your email address*'}
                                placeholder={'Please enter the email id'}
                                value={emailId}
                                autoCapitalize='words'
                                focusId={focusId}
                                editable={true}
                                inputRef={emailRef}
                                returnKeyType={'next'}
                                keyboardType={'email-address'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                error={emailIdError}
                                maxLength={null}
                                onFocus={() => _onFocusAnimation('emailId')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => _onBlurAnimation()}
                                onChangeText={value => {
                                    setEmailId(value);
                                }} /> */}

                            {/* phone input */}
                            <View style={[Styles.marginTopMinus14]}>
                                <PhoneInput id={'phone'}
                                    type={1}
                                    label={I18n.t('phone_number_must')}
                                    placeholder={'9834567890'}
                                    countryCode={countryCode}
                                    value={phone}
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={phoneRef}
                                    error={phoneError}
                                    returnKeyType={'done'}
                                    keyboardType={'number-pad'}
                                    onFocus={() => _onFocusAnimation('phone')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => passwordRef.current.focus()}
                                    onChangeCountryCode={(code) => _handleCountryCode(code)}
                                    onChangeText={(value) => {
                                        setPhone(value);
                                    }} />
                            </View>
                            {/* password input */}
                            <View style={[Styles.marginTopMinus14]}>
                                <PasswordInput id={'password'}
                                    type={1}
                                    label={I18n.t('enter_password_must')}
                                    placeholder={I18n.t('enter_your_password')}
                                    value={password}
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={passwordRef}
                                    error={passwordError}
                                    returnKeyType={'done'}
                                    keyboardType={'default'}
                                    onFocus={() => _onFocusAnimation('password')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => _onBlurAnimation()}
                                    onChangeText={(value) => {
                                        setPassword(value);
                                    }} /></View>

                            {/* forgot password text */}
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.marginTopMinus24]}
                                onPress={_handleForgotPassword}>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorWhite]}>
                                    {I18n.t('forgot_pass')}
                                </Text>
                            </TouchableOpacity>

                            {/* primary  login button */}
                            {/* <View style={[Styles.marginTop24]}>
                            <PrimaryButton type={1}
                                label={I18n.t('login')}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={_handleLogin} />
                        </View> */}
                            <View style={[Styles.backgroundColorNavy, Styles.marginHorizondalMinus16, Styles.marginTop12]}>
                                <View style={[Styles.marginHorizondalMinus16, Styles.marginTop12]}>
                                    <PrimaryButton type={1}
                                        label={I18n.t('login')}
                                        loading={apiLoading}
                                        buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                        buttonTextStyle={[Styles.colorNavy]}
                                        onPress={_handleLogin} />
                                </View>
                            </View>
                            {/* register button */}
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={_handleRegister} >
                                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight14, Styles.colorWhite, Styles.textAlignCenter, Styles.marginVertical16]}>
                                    {I18n.t('dont_have_account')}{' '}
                                    <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight14, Styles.colorChromeYellow, Styles.underLine, Styles.marginLeft2]}>
                                        {/* {I18n.t('register')} */}{I18n.t('sign_up')}
                                    </Text>
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            {/* {
                languageModalVisible == true && (
                    <ChooseLanguageModal show={languageModalVisible}
                        data={CHOOSE_LANGUAGE}
                        selectedLanguage={selectedLanguageId}
                        onClose={() => _handleLanguageModalClose()}
                        onSelect={(id) => _handleLanguageSelect(id)} />
                )
            } */}
        </SafeAreaView >
    )
}