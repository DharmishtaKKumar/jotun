/**
 * File : verify-otp.js
 * Description: verify otp screen
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */


import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, KeyboardAvoidingView, ScrollView, Keyboard } from "react-native";
import { useNavigation } from "@react-navigation/native";

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton } from "../../Components/Button";
import { OTPInput } from "../../Components/FormElements";

export default function VerifyOtp(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const otpRef = useRef();

    // useState variable
    const [flowType, setFlowType] = useState(props.route.params?.flow);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

    // initial set flow type
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            // The screen is focused
            // Call any action
            setFlowType(props.route.params.type);

        });

        // Return the function to unsubscribe from the event so it gets removed on unmount
        return unsubscribe;

    }, [navigation]);

    // handle update OTP
    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        if (status == true) {
            setOtp(data);
        } else {
            setOtp('')
        }
    }

    // verify code/otp handle button function 
    function _handleVerifyCode() {
        Keyboard.dismiss();
        let valid = _validateFields();
        if (valid == true) {
            setOtp([]);
            Keyboard.dismiss();
            if (flowType == 'login') {
                navigation.navigate('signUp');
            } else {
                navigation.navigate('information');
            }

        } else {

        }
    }

    // otp validation function
    function _validateFields() {
        if (otp.length != 4) {
            setOtpError('Invalid OTP')
            return false;
        }
        return true;
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                style={[Styles.flexOne]}>

                <ScrollView style={[Styles.flexGrowOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>
                    {/* auth banner */}
                    <AuthBanner bannerTitle={`Enter verification ${"\n"}code`} />

                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop40, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.marginTopMinus24]}>

                        {/* otp input */}
                        <View style={[Styles.marginTop16]}>
                            <OTPInput reference={otpRef}
                                error={otpError}
                                onChangeOTP={_handleUpdateOtp} />
                        </View>

                        {/* resend otp button */}
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} >
                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.marginTop32]}>
                                Don’t receive the OTP?
                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize14, Styles.lineHeight14, Styles.colorLogoRed, Styles.underLine]}>
                                    {' '}Resend now
                                </Text>
                            </Text>
                        </TouchableOpacity>


                    </View>
                    {/* verify code  Button */}
                    <View style={[Styles.marginHorizontal16, Styles.marginBottom16]}>
                        <PrimaryButton
                            label={'Verify code'}
                            loading={false}
                            isDisabled={false}
                            onPress={_handleVerifyCode} />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}