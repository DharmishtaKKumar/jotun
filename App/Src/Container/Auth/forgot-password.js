/**
 * File : forgot-password.js
 * Description: forgot password screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */


import React, { useState, useRef, useEffect } from "react";
import { View, KeyboardAvoidingView, ScrollView, Keyboard,Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView,useSafeAreaInsets } from "react-native-safe-area-context";

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton } from "../../Components/Button";
import { PhoneInput } from "../../Components/FormElements";

export default function ForgotPassword() {
    
    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // useRef and navigation  variables
    const phoneRef = useRef();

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
    // Function - handle send code
    const _handleSendCode = () => {
        setFocusId('');
        let valid = _validate();
        if (valid == true) {
            Keyboard.dismiss();
            // setApiLoading(true);
            navigation.navigate('verifyOtp', { flow_type: 'forgot_password' });
        };
    };

    // Function - validate input field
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
        <SafeAreaView style={[Styles.flexGrowOne,{ paddingTop: -insets.top, paddingBottom: -insets.bottom }]}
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
                    <AuthBanner bannerTitle={`Forgot password? ${"\n"}Verify your number. `} />
                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop40, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32]}>

                        {/* phone input */}
                        <PhoneInput id={'phone'}
                            label={'Verify phone number*'}
                            placeholder={'983-456-7890'}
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
                            onChangeText={(value) => {
                                setPhone(value);
                            }} />
                    </View>
                </ScrollView>

                {/* Send code Button */}
                <View style={[Styles.margin16]}>
                    <PrimaryButton type={1}
                        label={'Send Code'}
                        loading={false}
                        isDisabled={false}
                        onPress={_handleSendCode} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}