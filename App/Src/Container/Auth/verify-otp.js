/**
 * File : verify-otp.js
 * Description: verify otp screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native, react-native-safe-area-context, react-native-config, react-native-encrypted-storage
 * Version:1.1
 */

import React, { useState, useEffect, useRef, useContext } from "react";
import { View, Text, Image, TouchableOpacity, KeyboardAvoidingView, ScrollView, Keyboard, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';
import Config from 'react-native-config';
import EncryptedStorage from 'react-native-encrypted-storage';

// manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton } from "../../Components/Button";
import { CustomTextInput, OTPInput, PasswordInput } from "../../Components/FormElements";
import { Service } from "../../../Service";
import { Store } from "../../../Store";
import { AuthContext, I18n } from "../../../Navigator/router";
import { _unreadMessages, _ocrEnabledCountries } from "../../../Helper/api";

export default function VerifyOtp(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signIn, verifyAccount } = useContext(AuthContext);

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const emailOtpRef = useRef();
    const otpRef = useRef();

    // useState variable
    const [flowType, setFlowType] = useState(props.route.params?.flow_type);
    const [countryCode, setCountryCode] = useState(props.route.params.country_code);
    const [phoneNumber, setPhoneNumber] = useState(props.route.params.phone_number);

    // const [emailId, setEmailId] = useState(props.route.params.email_id);
    const [emailOtp, setEmailOtp] = useState('');
    const [emailOtpError, setEmailOtpError] = useState('');
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [second, setSecond] = useState(0);
    const [apiLoading, setApiLoading] = useState(false);
    const [focusId, setFocusId] = useState('');

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            // The screen is focused
            setFlowType(props.route.params.flow_type);
        });

        return unsubscribe;
    }, [navigation]);

    // Set timer
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        }
    }, [second]);

    useEffect(() => {
        setOtpError('');
    }, [otp]);

    // useEffect(() => {
    //     setEmailOtpError('');
    // }, [emailOtp]);

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };


    // Function - handle update OTP
    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        setOtp(data);
    }

    // Function -  verify code/otp handle button function 
    function _handleVerifyCode() {
        Keyboard.dismiss();
        let valid = _validateFields();
        if (valid == true) {
            // setEmailOtp([]);
            setOtp([]);
            setApiLoading(true);
            Keyboard.dismiss();
            if (flowType == 'login') {
                navigation.replace('signUp');
            } else {
                _verifyOtp();
            }
        }
    }

    // Function - otp validation function
    function _validateFields() {
        if (flowType == 'SIGNUP') {
            // if (emailOtp.length != 4) {
            //     setEmailOtpError(I18n.t('invalid_otp'));
            //     return false;
            // }
            if (otp.length != 4) {
                setOtpError(I18n.t('invalid_otp'));
                return false;
            }
        } else {
            if (otp.length != 4) {
                setOtpError(I18n.t('invalid_otp'));
                return false;
            }
        }


        return true;
    }

    //  API Function - verify sign up otp 
    async function _verifyOtp() {
        let get = false;
        let api = 'auth/verify-otp';
        let token = null;
        let params = {
            country_code: countryCode,
            mobile: phoneNumber,
            otp: otp,
            // ...(flowType === 'SIGNUP' && emailOtp ? { emailOtp: emailOtp, email: emailId }:{}) ,
            type: (flowType == 'SIGNUP') ? "SIGNUP" : flowType == 'FORGOT_PASSWORD' ? "FORGET_PASSWORD" : 'LOGIN'
        };
        // console.log('params ::=>', params);
        try {
            let response = await Service(get, api, params, token);
            console.log(api, 'response ::=>', response, params);
            if (response.status_code == 200) {
                let temp_token = response.data.temp_token;
                if (flowType == 'SIGNUP') {

                    // ------------ register/signup flow ------------
                    setApiLoading(false);
                    navigation.replace('completeProfile', { flow_type: 'SIGNUP', temp_token: temp_token });
                } else if (flowType == 'FORGOT_PASSWORD') {

                    // ------------ forgot password flow ------------
                    setApiLoading(false);
                    navigation.replace('setPassword', { flow_type: 'FORGOT_PASSWORD', temp_token: temp_token });
                } else {

                    // ------------ login flow ------------
                    let access_token = response.data.access_token;
                    Store.dispatch({ type: 'SIGN_IN', payload: access_token });
                    await EncryptedStorage.setItem('@ACCESS_TOKEN', access_token);
                    _profile();
                              _unreadMessages(access_token);
                }
            } else {
                setApiLoading(false);
                Toast.show({ type: 'failure', text1: response.message });
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

    // API Function - resend otp 
    async function _handleResendOtp() {
        // setEmailOtp('');
        setOtp('');
        setSecond(30); // set time 
        let get = false;
        let api = 'auth/get-reg-otp';
        let token = null;
        let params = {
            country_code: countryCode,
            mobile: phoneNumber,
            type: "RESEND",
            // ...(emailId ? { email: emailId } : {})
        };
        try {
            let response = await Service(get, api, params, token);
            console.log(api, 'response |', params, response);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: I18n.t('otp_sent_toast') });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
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
                    _setLanguage();         // user account approved by admin
                } else {
                    verifyAccount();    // user not approved by admin (approval pending or on hold)
                }
            }
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

    // API - set the language
    const _setLanguage = async () => {
        let SELECTED_LANGUAGE_ID = Store.getState().Reducer.LANG_SELECTED;
        let get = false;
        let api = "profile/set-language";
        let params = {
            language_id: SELECTED_LANGUAGE_ID
        };

        try {
            let response = await Service(get, api, params);
            console.log('home language response  ===>', response, params);
            if (response.status_code == 200) {
                // await Store.dispatch({ type: 'LANGUAGE_SELECTION', payload: defaultLang.locale_name });
            } else if (response.status_code == 400) {
                // Toast.show({ type: 'failure', text1: response.message });
            }
            signIn();  // Navigate to dashboard
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { paddingTop: -insets.top, paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={COLORS.NAVY}
                translucent={true} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne, Styles.backgroundColorNavy]}>

                <ScrollView
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    style={[Styles.flexGrowOne]}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>
                    {/* auth banner */}
                    {/* <AuthBanner bannerTitle={`${I18n.t('enter_verification_code')}`}
                        appLang={false} /> */}

                    <View style={[Styles.flexOne, Styles.backgroundColorNavy, Styles.paddingHorizontal16, Styles.paddingTop40]}>

                        <View style={[Styles.justifyCenter, Styles.width127, Styles.height37, Styles.alignSelfCenter, Styles.marginTop16]}>
                            <Image source={require('../../../Assets/images/logo.png')}
                                resizeMode={'contain'}
                                style={[Styles.fullHeight, Styles.fullWidth]} />
                        </View>

                        <Text style={[Styles.playfairDisplayRegular, Styles.fontSize32, Styles.lineHeight40, Styles.colorWhite, Styles.paddingVertical12, Styles.textAlignCenter, Styles.paddingTop64]}>
                         {I18n.t('enter_4_digit_verification_code')}
                        </Text>
                    </View>

                    <View style={[Styles.backgroundColorNavy, Styles.paddingHorizontal16, Styles.paddingTop40, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32]}>

                        {/* otp input */}
                        <View style={[Styles.marginTop16]}>
                            {/* <OTPInput reference={otpRef}
                                error={otpError}
                                onChangeOTP={_handleUpdateOtp} /> */}

                            {/* {
                                flowType == 'SIGNUP' &&
                                <CustomTextInput id={'emailOtp'}
                                    label={'Enter Email verification code'}
                                    value={emailOtp}
                                    placeholder= {'0000'}
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={emailOtpRef}
                                    returnKeyType={'done'}
                                    keyboardType={'number-pad'}
                                    secureTextEntry={false}
                                    autoCompleteType={'off'}
                                    error={emailOtpError}
                                    maxLength={4}
                                    onFocus={() => _onFocusAnimation('otp')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => _onBlurAnimation()}
                                    onChangeText={value => {
                                        setEmailOtp(value);
                                    }} />
                            } */}


                            <CustomTextInput id={'otp'}
                            type={1}
                                label={`Enter verification code`}
                                value={otp}
                                focusId={focusId}
                                editable={true}
                                placeholder= {'0000'}
                                inputRef={otpRef}
                                returnKeyType={'done'}
                                keyboardType={'number-pad'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                error={otpError}
                                maxLength={4}
                                onFocus={() => _onFocusAnimation('otp')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => _onBlurAnimation()}
                                onChangeText={value => {
                                    setOtp(value);
                                }} />
                        </View>

                        {/* resend otp button */}
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _handleResendOtp()}
                            style={[Styles.marginTopMinus16]}
                            disabled={second > 0}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight14, Styles.colorWhite]}>
                                {I18n.t('dont_receive_the_code')}{' '}
                                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight14, Styles.colorChromeYellow]}>
                                    {I18n.t('send_again')}
                                </Text>
                            </Text>

                            {/* <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight14, (second != 0) ? [Styles.colorDarkJungleGreen] : [Styles.colorLogoRed, Styles.underLine]]}>
                                    {(second == 0) ? I18n.t('resend_now') : (second > 1) ? second + ` ${I18n.t('seconds')}` : second + ` ${I18n.t('second')}`}
                                </Text> */}

                        </TouchableOpacity>
                    </View>
                </ScrollView>

                {/* verify code  Button */}

                <View style={[Styles.backgroundColorNavy]}>
                    <View style={[Styles.paddingHorizontal16, Styles.marginBottom24, Styles.marginTop24]}>
                        <PrimaryButton type={1}
                            label={I18n.t('verify_code')}
                            loading={apiLoading}
                            buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                            buttonTextStyle={[Styles.colorNavy]}
                            onPress={_handleVerifyCode} />
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}