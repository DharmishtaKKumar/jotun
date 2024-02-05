/**
 * File : forgot-password.js
 * Description: forgot password screen
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */


import React, { useState, useRef, useEffect } from "react";
import { View, KeyboardAvoidingView, ScrollView, Keyboard, SafeAreaView } from "react-native";
import { useNavigation } from "@react-navigation/native";

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton } from "../../Components/Button";
import { PhoneInput } from "../../Components/FormElements";

export default function ForgotPassword() {

    // navigation declaration
    const navigation = useNavigation();

    // useRef and navigation  variables
    const phoneRef = useRef();
    const passwordRef = useRef();

    // useState variable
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
    // handle send code
    const _handleSendCode = () => {
        setFocusId('');
        let valid = _validate();
        if (valid == true) {
            Keyboard.dismiss();
            setApiLoading(true);
            navigation.navigate('verifyOtp', { flow_type: 'forgot_password' });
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
        }
        return true;
    };


    return (
        <SafeAreaView style={[Styles.flexGrowOne]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'}
                translucent={true} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                style={[Styles.flexOne, Styles.backgroundColorWhite]}>

                <ScrollView
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    style={[Styles.flexGrowOne]}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>
                    {/* auth banner */}
                    <AuthBanner bannerTitle={`Forgot password? ${"\n"}Verify your number. `} />
                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop40, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.marginTopMinus24]}>

                        {/* phone input */}
                        <PhoneInput
                            id={'phone'}
                            label={'Verify phone number'}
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
                            onSubmitEditing={() => _handleSendCode()}
                            onChangeText={(value) => {
                                setPhone(value);
                            }}
                        />
                    </View>
                </ScrollView>
                {/* Send code Button */}
                <View style={[Styles.margin16]}>
                    <PrimaryButton
                        type={1}
                        label={'Send Code'}
                        loading={false}
                        isDisabled={false}
                        onPress={_handleSendCode} />
                </View>
            </KeyboardAvoidingView>


        </SafeAreaView >
    )
}