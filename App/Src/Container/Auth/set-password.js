/**
 * File :set-password.js
 * Description: set password  screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */


import React, { useState, useRef, useEffect } from "react";
import { View, Text, KeyboardAvoidingView, Image, ScrollView, Keyboard, FlatList, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

// manual import
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton } from "../../Components/Button";
import { PasswordInput } from "../../Components/FormElements";
import { Service } from "../../../Service";
import { I18n } from "../../../Navigator/router";


// password hint data
const PASSWORD_HINT_DATA = ['must_8_characters', 'must_1_uppercase', 'must_1_lowecase', 'must_1_numeric', 'must_special_character'];

export default function SetPassword(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // useRef and navigation  variables
    const passwordRef = useRef();
    const confirmPasswordRef = useRef();

    // useState variable
    const [flowType, setFlowType] = useState(props.route.params?.flow);

    const [password, setPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [tempToken, setTempToken] = useState(props.route.params?.temp_token);

    // initial set flow type
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            // The screen is focused
            setFlowType(props.route.params.flow_type);
            // console.log('type ::=>', props.route.params.flow_type);
        });

        // Return the function to unsubscribe from the event so it gets removed on unmount
        return unsubscribe;

    }, [navigation]);

    // clear password input error 
    useEffect(() => {
        setPasswordError('');
    }, [password]);

    // clear confirm password input error 
    useEffect(() => {
        setConfirmPasswordError('');
    }, [confirmPassword]);


    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // handle continue
    const _handleContinue = () => {
        setFocusId('');
        let valid = _validate();
        if (valid == true) {
            Keyboard.dismiss();
            setApiLoading(true);
            _setPassword();

        };
    };

    // Function - for validation input field
    function _validate() {
        var uppercase_regx = /^(?=.*[A-Z]).*$/;
        var lowercase_regx = /^(?=.*[a-z]).*$/;
        var numeric_regx = /^(?=.*[0-9]).*$/;
        var special_character_regx = /^(?=.*[~`!@#$%^&*()--+={}\[\]|\\:;"'<>,.?/_₹]).*$/;

        if (!password) {
            passwordRef.current.focus();
            setPasswordError(I18n.t('the_password_empty_error'));
            return false;
        } else if (!uppercase_regx.test(password)) {
            console.log('password ::=>', password);
            passwordRef.current.focus();
            setPasswordError(I18n.t('pass_upper_case_error'));
            return false;
        } else if (!lowercase_regx.test(password)) {
            passwordRef.current.focus();
            setPasswordError(I18n.t('pass_lower_case_error'));
            return false;
        } else if (!numeric_regx.test(password)) {
            passwordRef.current.focus();
            setPasswordError(I18n.t('pass_numeric_error'));
            return false;
        } else if (!special_character_regx.test(password)) {
            passwordRef.current.focus();
            setPasswordError(I18n.t('pass_special_char_error'));
            return false;
        } else if (password.length < 8) {
            passwordRef.current.focus();
            setPasswordError(I18n.t('pass_8Char_error'));
            return false;
        } else if (!confirmPassword) {
            confirmPasswordRef.current.focus();
            setConfirmPasswordError(I18n.t('confirm_pass_empty_error'));
            return false;
        } else if (!uppercase_regx.test(confirmPassword)) {
            console.log('password ::=>', password);
            confirmPasswordRef.current.focus();
            setConfirmPasswordError(I18n.t('confirm_pass_upper_case_error'));
            return false;
        } else if (!lowercase_regx.test(confirmPassword)) {
            confirmPasswordRef.current.focus();
            setConfirmPasswordError(I18n.t('confirm_pass_lower_case_error'));
            return false;
        } else if (!numeric_regx.test(confirmPassword)) {
            confirmPasswordRef.current.focus();
            setConfirmPasswordError(I18n.t('confirm_pass_numeric_error'));
            return false;
        } else if (!special_character_regx.test(confirmPassword)) {
            confirmPasswordRef.current.focus();
            setConfirmPasswordError(I18n.t('confirm_pass_special_char_error'));
            return false;
        } else if (confirmPassword.length < 8) {
            confirmPasswordRef.current.focus();
            setConfirmPasswordError(I18n.t('confirm_pass_8char_error'));
            return false;
        }
        else if (password != confirmPassword) {
            setConfirmPasswordError(I18n.t('confirm_pass_mismatch_error'));
            return false;
        }
        return true;
    };


    // API Function - set password
    async function _setPassword() {
        let get = false;
        let api = (flowType == 'SIGNUP') ? "auth/set-password" : "auth/reset-password";
        let token = null;
        let params = {
            temp_token: tempToken,
            password: password
        };
        // console.log('params data ::=>', params);
        try {
            let response = await Service(get, api, params, token);
            // console.log('response setpassword::=>',response);
            if (response.status_code == 200) {
                navigation.popToTop();
                navigation.navigate('login');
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

                <ScrollView keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    style={[Styles.flexGrowOne]}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>

                    {/* auth banner */}
                    {/* <AuthBanner bannerTitle={(flowType == 'SIGNUP') ? `${I18n.t('you_need_to_set_password')}` : `${I18n.t('create_new_password_here')}`} /> */}
                    <View style={[Styles.flexOne, Styles.backgroundColorNavy, Styles.paddingHorizontal16, Styles.paddingTop40]}>

                        <View style={[Styles.justifyCenter, Styles.width127, Styles.height37, Styles.alignSelfCenter, Styles.marginTop16]}>
                            <Image source={require('../../../Assets/images/logo.png')}
                                resizeMode={'contain'}
                                style={[Styles.fullHeight, Styles.fullWidth]} />
                        </View>

                        <Text style={[Styles.playfairDisplayRegular, Styles.fontSize32, Styles.lineHeight40, Styles.colorWhite, Styles.paddingHorizontal38, Styles.textAlignCenter, Styles.paddingTop64]}>
                            {(flowType == 'SIGNUP') ? `${I18n.t('you_need_to_set_password')}` : `${I18n.t('create_new_password_here')}`}
                        </Text>
                    </View>

                    <View style={[Styles.backgroundColorNavy, Styles.paddingHorizontal16, Styles.paddingTop40]}>

                        {/* password input */}
                        <PasswordInput id={'password'}
                            type={1}
                            label={(flowType == 'SIGNUP') ? I18n.t('password_must') : I18n.t('enter_new_pass_must')}
                            placeholder={I18n.t('enter_your_password')}
                            value={password}
                            focusId={focusId}
                            editable={true}
                            inputRef={passwordRef}
                            error={passwordError}
                            returnKeyType={'next'}
                            keyboardType={'default'}
                            onFocus={() => _onFocusAnimation('password')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => confirmPasswordRef.current.focus()}
                            onChangeText={(value) => {
                                setPassword(value);
                            }}
                        />
                        {/* Confirm password */}
                        <PasswordInput id={'confirmPassword'}
                            type={1}
                            label={(flowType == 'SIGNUP') ? I18n.t('confirm_pass_must') : I18n.t('confirm_new_pass_must')}
                            placeholder={I18n.t('re_enter_your_pass')}
                            value={confirmPassword}
                            focusId={focusId}
                            editable={true}
                            inputRef={confirmPasswordRef}
                            error={confirmPasswordError}
                            returnKeyType={'done'}
                            keyboardType={'default'}
                            onFocus={() => _onFocusAnimation('confirmPassword')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => _onBlurAnimation()}
                            onChangeText={(value) => {
                                setConfirmPassword(value);
                            }}
                        />

                        {/* password hints */}
                        <View style={[Styles.row, Styles.alignItemsCenter, confirmPasswordError.length == 0 ? Styles.marginTopMinus32 : Styles.marginTopMinus8, Styles.paddingTop4]}>
                            {/* hint icon */}
                            <Icon name={'shield-tick'}
                                size={CONSTANTS.Width16}
                                color={COLORS.WHITE} />

                            {/* hint title */}
                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorWhite, Styles.marginLeft4, Styles.marginTop4]}>
                                {I18n.t('password_hints')}
                            </Text>
                        </View>

                        {/* hint list */}
                        <FlatList data={PASSWORD_HINT_DATA}
                            vertical={true}
                            showsVerticalScrollIndicator={false}
                            keyExtractor={(item, i) => `key-${i}`}
                            contentContainerStyle={[Styles.paddingBottom16]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.row, Styles.marginTop8]}>
                                        <View style={[Styles.heightWidth4, Styles.borderRadius100, Styles.backgroundColorSilverCoin, Styles.marginLeft4, Styles.marginTop4]} />

                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorSilverCoin, Styles.marginLeft10]}>
                                            {I18n.t(item)}
                                        </Text>
                                    </View>
                                )
                            }} />
                    </View>
                </ScrollView>

                {/* Continue Button */}
                <View style={[Styles.backgroundColorNavy]}>
                    <View style={[Styles.paddingHorizontal16, Styles.marginBottom24, Styles.marginTop24]}>
                        <PrimaryButton type={1}
                            label={I18n.t('continue')}
                            loading={apiLoading}
                            buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                            buttonTextStyle={[Styles.colorNavy]}
                            onPress={_handleContinue} />
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}