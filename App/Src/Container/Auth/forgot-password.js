/**
 * File : forgot-password.js
 * Description: forgot password screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native, react-native-safe-area-context, react-native-config
 * Version:1.1
 */

import React, { useState, useRef, useEffect } from "react";
import { View, KeyboardAvoidingView, Image, Text, ScrollView, Keyboard, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Service } from "../../../Service";
import Toast from 'react-native-toast-message';
import Config from 'react-native-config';

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton } from "../../Components/Button";
import { PhoneInput } from "../../Components/FormElements";
import { I18n } from "../../../Navigator/router";

export default function ForgotPassword() {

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

    // Function - handle send code
    const _handleSendCode = () => {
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
        // else if (phone.length != 10) {
        //     phoneRef.current.focus();
        //     setPhoneError('Phone number can be only ten digits');
        //     return false;
        // }
        return true;
    };

    // API Function - get otp
    async function _getOtp() {
        let get = false;
        let api = "auth/forget-password";
        let token = null;
        let params = {
            country_code: countryCode,
            mobile: phone,
        };
        try {
            let response = await Service(get, api, params, token);
            // console.log('get otp data ::=>', response);
            if (response.status_code == 200) {
                setPhone('');
                navigation.navigate('verifyOtp', { flow_type: 'FORGOT_PASSWORD', phone_number: phone, country_code: countryCode });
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
                    <View style={[Styles.flexOne, Styles.backgroundColorNavy, Styles.paddingHorizontal16, Styles.paddingTop40]}>

                        <View style={[Styles.justifyCenter, Styles.width127, Styles.height37, Styles.alignSelfCenter, Styles.marginTop16]}>
                            <Image source={require('../../../Assets/images/logo.png')}
                                resizeMode={'contain'}
                                style={[Styles.fullHeight, Styles.fullWidth]} />
                        </View>

                        <Text style={[Styles.playfairDisplayRegular, Styles.fontSize32, Styles.lineHeight40, Styles.colorWhite, Styles.paddingVertical12, Styles.textAlignCenter, Styles.paddingTop64]}>
                            {`${I18n.t('forgot_pass')} ${"\n"}${I18n.t('verify_your_number')}`}
                        </Text>
                    </View>
                </ScrollView>

                {/* Send code Button */}
                <View style={[Styles.margin16]}>
                    <PhoneInput id={'phone'}
                        type={1}
                        label={I18n.t('enter_registered_number')}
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
                        }} />

                    <View style={[Styles.backgroundColorNavy, Styles.marginHorizondalMinus16]}>
                        <View style={[Styles.marginHorizondalMinus16, Styles.marginTop24]}>
                            <PrimaryButton type={1}
                                label={I18n.t('continue')}
                                loading={apiLoading}
                                buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                buttonTextStyle={[Styles.colorNavy]}
                                onPress={_handleSendCode} />
                        </View>
                    </View>

                </View>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}