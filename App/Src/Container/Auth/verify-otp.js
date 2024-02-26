/**
 * File : verify-otp.js
 * Description: verify otp screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */


import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, KeyboardAvoidingView, ScrollView, Keyboard, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton } from "../../Components/Button";
import { OTPInput } from "../../Components/FormElements";
import { Service } from "../../../Service";

export default function VerifyOtp(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const otpRef = useRef();

    // useState variable
    const [flowType, setFlowType] = useState(props.route.params?.flow_type);
    const [phoneNumber, setPhoneNumber] = useState(props.route.params.phone_number);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [apiLoading, setApiLoading] = useState(false);



    // initial set flow type
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            // The screen is focused
            setFlowType(props.route.params.flow_type);
        });

        // Return the function to unsubscribe from the event so it gets removed on unmount
        return unsubscribe;

    }, [navigation]);

    // Function - handle update OTP
    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        setOtp(data);
        // if (status == true) {

        // } else {
        //     setOtp('')
        // }
    }

    // Function -  verify code/otp handle button function 
    function _handleVerifyCode() {
        Keyboard.dismiss();
        let valid = _validateFields();
        if (valid == true) {
            setOtp([]);
            setApiLoading(true);
            Keyboard.dismiss();
            if (flowType == 'login') {
                navigation.replace('signUp');
            } else if (flowType == 'signup') {
                // _verifySignUpOtp();
                navigation.replace('completeProfile', { flow_type: 'signup' });
            } else {
                // _verifyForgetPasswordOtp();
                navigation.replace('setPassword', { flow_type: 'forgot_password' });
            }
        }
    }

    // Function - otp validation function
    function _validateFields() {
        if (otp.length != 4) {
            setOtpError('Invalid OTP')
            return false;
        }
        return true;
    }

    //  API Function - verify sign up otp 
    async function _verifySignUpOtp() {
        let get = false;
        let api = '/auth/verify-reg-otp';
        let token = null;
        let params = {
            country_code: '+91',
            mobile: phoneNumber,
            otp: otp
        };
        try {
            let response = await Service(get, api, params, token);
            if (response.status_code == 200) {
                console.log('testing api response ::=>', response);
            } else {
                console.log('this is error');
            };
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

    // API Function - verify forget-password otp 
    async function _verifyForgetPasswordOtp() {
        let get = false;
        let api = 'auth/forget-password/verify-otp';
        let token = null;
        let params = {
            country_code: '+91',
            mobile: phoneNumber,
            otp: otp
        };
        try {
            let response = await Service(get, api, params, token);
            if (response.status_code == 200) {
                console.log('testing api response ::=>', response);
            } else {
                console.log('this is error');
            };
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

    // API Function - resend otp 
    async function _handleResendOtp() {
        let get = false;
        let api = 'auth/get-reg-otp';
        let token = null;
        let params = {
            country_code: '+91',
            mobile: phoneNumber,
            type: "RESEND"
        };
        try {
            let response = await Service(get, api, params, token);
            if (response.status_code == 200) {
                console.log('testing api response ::=>', response);
            } else {
                console.log('this is error');
            };
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { paddingTop: -insets.top, paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'}
                translucent={true} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                style={[Styles.flexOne, Styles.backgroundColorWhite]}>

                <ScrollView
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    style={[Styles.flexGrowOne]}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>
                    {/* auth banner */}
                    <AuthBanner bannerTitle={`Enter verification ${"\n"}code`} />

                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop40, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32]}>

                        {/* otp input */}
                        <View style={[Styles.marginTop16]}>
                            <OTPInput reference={otpRef}
                                error={otpError}
                                onChangeOTP={_handleUpdateOtp} />
                        </View>

                        {/* resend otp button */}
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} onPress={_handleResendOtp} >
                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                Don’t receive the OTP?{' '}
                                <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight14, Styles.colorLogoRed, Styles.underLine]}>
                                    Resend now
                                </Text>
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>

                {/* verify code  Button */}
                <View style={[Styles.margin16]}>
                    <PrimaryButton type={1}
                        label={'Verify code'}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={_handleVerifyCode} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}