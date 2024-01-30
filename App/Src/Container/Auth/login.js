/**
 * File :login.js
 * Description:login screen
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */


import React, { useState, useRef, useEffect } from "react";
import { View, Text, TouchableOpacity, KeyboardAvoidingView, ScrollView, Keyboard } from "react-native";
import { useNavigation } from "@react-navigation/native";

// manual import
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton } from "../../Components/Button";
import { PhoneInput, PasswordInput } from "../../Components/FormElements";

export default function Login() {

    // navigation declaration
    const navigation = useNavigation();

    // useRef and navigation  variables
    const phoneRef = useRef();
    const passwordRef = useRef();

    // useState variable
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [password, setPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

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
    // handle login
    const _handleLogin = () => {
        setFocusId('');
        let valid = _validate();
        if (valid == true) {
            Keyboard.dismiss();
            setApiLoading(true);
            navigation.navigate('verifyOtp', { flow: 'login' });
        };
    };

    // validate 
    function _validate() {
        if (!phone) {
            phoneRef.current.focus();
            setPhoneError('Phone number can not be empty');
            return false;
        } else if (phone.length != 10) {
            phoneRef.current.focus();
            setPhoneError('Phone number can only be ten digits');
            return false;
        } else if (!password) {
            passwordRef.current.focus();
            setPasswordError('Password can not be empty');
            return false;
        } else if (password.length != 8) {
            passwordRef.current.focus();
            setPasswordError('Password can not be less than 8');
            return false;
        }
        return true;
    };


    return (
        <SafeAreaView style={[Styles.flexGrowOne]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                style={[Styles.flexOne]}>

                <ScrollView style={[Styles.flexOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>
                    {/* auth banner */}
                    <AuthBanner bannerTitle={`Welcome back! ${"\n"}You’ve been missed.`} />
                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop40, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24,Styles.marginTopMinus24]}>

                        {/* phone input */}
                        <PhoneInput
                            id={'phone'}
                            label={'Phone number'}
                            placeholder={'(250) 555-0199'}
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
                            onChangeText={(value) => {
                                setPhone(value);
                            }}
                        />

                        {/* password input */}
                        <PasswordInput
                            id={'password'}
                            label={'Enter password'}
                            placeholder={'********'}
                            value={password}
                            focusId={focusId}
                            editable={true}
                            inputRef={passwordRef}
                            error={passwordError}
                            returnKeyType={'done'}
                            keyboardType={'default'}
                            onFocus={() => _onFocusAnimation('password')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => _handleLogin()}
                            onChangeText={(value) => {
                                setPassword(value);
                            }}
                        />
                        {/* forgot password text */}
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                            Have you forgotten your password?
                        </Text>

                        {/* primary  login button */}
                        <View style={[Styles.marginTop57]}>
                            <PrimaryButton
                                label={'Login'}
                                loading={false}
                                isDisabled={false}
                                onPress={_handleLogin} />

                        </View>

                        {/* or text */}
                        <View style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter, Styles.marginVertical16]}>
                            <View style={[Styles.width24, Styles.height2, Styles.backgroundColorMercury, Styles.marginRight4]} />
                            <Text style={[Styles.notoSansRegular, Styles.fontSize14,Styles.colorDavyGrey]}>
                                Or
                            </Text>
                            <View style={[Styles.width24, Styles.height2, Styles.backgroundColorMercury, Styles.marginLeft4]} />
                        </View>


                        {/* login with email Button */}
                        <PrimaryButton
                            label={'Login'}
                            loading={false}
                            isDisabled={false}
                            onPress={_handleLogin} />

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} >
                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.marginVertical16]}>
                                Don’t have an account?
                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize14, Styles.lineHeight14, Styles.colorLogoRed, Styles.underLine, Styles.marginLeft2]}>
                                    {' '}Register
                                </Text>
                            </Text>
                        </TouchableOpacity>

                    </View>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}