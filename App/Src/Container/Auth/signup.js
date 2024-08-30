/**
 * File :signup.js
 * Description: signup screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native, react-native-safe-area-context, react-native-config
 * Version:1.1
 */

import React, { useState, useRef, useEffect } from "react";
import { View, Text, TouchableOpacity, KeyboardAvoidingView, ScrollView, Keyboard, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';
import Config from 'react-native-config';

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton, SocialLoginButton } from "../../Components/Button";
import { PhoneInput } from "../../Components/FormElements";
import { Service } from "../../../Service";
import { I18n } from "../../../Navigator/router";

export default function SignUp() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // useRef and navigation  variables
    const phoneRef = useRef();

    // useState variable
    const [countryCode, setCountryCode] = useState('+20');
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

    // clear phone input error 
    useEffect(() => {
        setPhoneError('');
    }, [phone]);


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

    // handle login
    const _handleSingUp = () => {
        setFocusId('');
        let valid = _validate();
        if (valid == true) {
            Keyboard.dismiss();
            setApiLoading(true);
            _getOtp();
        };
    };

    // Function - validate input field 
    function _validate() {
        if (!phone) {
            phoneRef.current.focus();
            setPhoneError(I18n.t('phone_empty_error'));
            return false;
        }
        // if (phone.length != 10) {
        //     phoneRef.current.focus();
        //     setPhoneError('Phone number can only be ten digits');
        //     return false;
        // }
        return true;
    };

    // Function - handle gmail login
    function _handleGmailLogin() {

    }

    // API Function - get otp
    async function _getOtp() {
        let get = false;
        let api = "auth/get-reg-otp";
        let token = null;
        let params = {
            country_code: countryCode,
            mobile: phone,
            type: null
        };
        try {
            let response = await Service(get, api, params, token);
            // console.log('get otp response :;=>',response); 
            if (response.status_code == 200) {
                navigation.navigate('verifyOtp', { flow_type: 'SIGNUP', phone_number: phone, country_code: countryCode });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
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

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                style={[Styles.flexOne]}>

                <ScrollView
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    style={[Styles.flexGrowOne]}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>

                    {/* auth banner */}
                    <AuthBanner bannerTitle={`${I18n.t('enter_the_gateway')} ${"\n"}${I18n.t('to_possibilities')}`}
                        appLang={true} />

                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop40, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32]}>

                        {/* phone input */}
                        <PhoneInput id={'phone'}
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
                            onSubmitEditing={() => _onBlurAnimation()}
                            onChangeCountryCode={(code) => _handleCountryCode(code)}
                            onChangeText={(value) => {
                                setPhone(value);
                            }}
                        />

                        {/* receive an otp text */}
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDavyGrey]}>
                            {I18n.t('otp_received_desc')}
                        </Text>

                        {/* primary  sign up button */}
                        <View style={[Styles.marginTop135]}>
                            <PrimaryButton type={1}
                                label={I18n.t('signup_with_phone')}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={_handleSingUp} />
                        </View>

                        {/* or text */}
                        {/* <View style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter, Styles.marginVertical16]}>
                            <View style={[Styles.width25, Styles.height2, Styles.backgroundColorMercury, Styles.marginRight4]} />
                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight14, Styles.colorDavyGrey]}>
                                {I18n.t('or')}
                            </Text>
                            <View style={[Styles.width25, Styles.height2, Styles.backgroundColorMercury, Styles.marginLeft2]} />
                        </View> */}

                        {/* continue with gmail button */}
                        {/* <SocialLoginButton label={I18n.t('continue_with_gmail')}
                            loading={false}
                            imageSource={require('../../../Assets/images/gmail.png')}
                            onPress={_handleGmailLogin} /> */}

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => navigation.navigate('login')}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.marginVertical16]}>
                                {I18n.t('have_account')}{' '}
                                <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight14, Styles.colorLogoRed, Styles.underLine, Styles.marginLeft2]}>
                                    {I18n.t('login')}
                                </Text>
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}