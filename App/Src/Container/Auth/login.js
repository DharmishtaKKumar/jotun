/**
 * File :login.js
 * Description:login screen
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */


import React, { useState, useRef, useEffect, useContext } from "react";
import { View, Text, Image, TouchableOpacity, KeyboardAvoidingView, ScrollView, Keyboard, SafeAreaView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import EncryptedStorage from 'react-native-encrypted-storage';




// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton, SocialLoginButton } from "../../Components/Button";
import { PhoneInput, PasswordInput } from "../../Components/FormElements";
import { AuthContext } from "../../../Navigator/route";

export default function Login() {

    // useContext variable
    const { signIn } = useContext(AuthContext);

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const scrollRef = useRef(null);
    const phoneRef = useRef();
    const passwordRef = useRef();

    // useState variable
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [password, setPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

    //
    useEffect(() => {
        scrollRef.current.scrollTo({
            x: 0,
            y: 0, // Required
            animated: true
        });
    }, [])

    // initial set screen
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            // The screen is focused
            // Call any action
            scrollRef.current.scrollTo({
                x: 0,
                y: 0, // Required
                animated: true
            });

        });
        // Return the function to unsubscribe from the event so it gets removed on unmount
        return unsubscribe;

    }, [navigation]);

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
    async function _handleLogin() {
        setFocusId('');
        let valid = _validate();
        if (valid == true) {
            Keyboard.dismiss();
            setApiLoading(true);
            await EncryptedStorage.setItem('@REFRESH_TOKEN', 'refresh_token');
            signIn();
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
        } else if (password.length < 8) {
            passwordRef.current.focus();
            setPasswordError('Password can not be less than 8');
            return false;
        }
        return true;
    };

    // function handle forgot password
    function _handleForgotPassword() {
        navigation.navigate('forgotPassword');
    }

    // function handle register user
    function _handleRegister() {
        navigation.navigate('signUp');
    }

    // function handle gmail login
    function _handleGmailLogin() {
        console.log('this is gamil login button');
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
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
                    overScrollMode={'never'}
                    ref={scrollRef}>

                    {/* auth banner */}

                    <AuthBanner bannerTitle={`Welcome back! ${"\n"}You’ve been missed.`} />
                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop40, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.marginTopMinus24]}>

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
                            returnKeyType={'next'}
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
                            placeholder={'Enter your password'}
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
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleForgotPassword}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                Have you forgotten your password?
                            </Text>
                        </TouchableOpacity>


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
                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.colorDavyGrey]}>
                                Or
                            </Text>
                            <View style={[Styles.width24, Styles.height2, Styles.backgroundColorMercury, Styles.marginLeft4]} />
                        </View>


                        {/* login with email Button */}
<<<<<<< HEAD
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.height48, Styles.borderRadius48, Styles.borderWidth2, Styles.borderColorMercury, Styles.backgroundColorWhite, Styles.alignItemsCenter, Styles.justifyCenter]}
                            onPress={_handleGmailLogin}>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.row, Styles.alignItemsCenter]}
                                onPress={_handleGmailLogin}>

                                <Image source={require('../../../Assets/images/gmail.png')}
                                    resizeMode={'contain'}
                                    style={[Styles.heightWidth24, Styles.marginRight8]} />
                                <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight16, Styles.colorLogoBlue]}>
                                    {'Continue with gmail '}
                                </Text>
                            </TouchableOpacity>

                        </TouchableOpacity>
=======
                        <SocialLoginButton label={'Continue with gmail'}
                            loading={false}
                            imageSource={require('../../../Assets/images/gmail.png')}
                            onPress={_handleGmailLogin} />
>>>>>>> origin/sampath-dev

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleRegister} >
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