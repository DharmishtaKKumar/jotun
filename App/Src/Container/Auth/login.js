/**
 * File :login.js
 * Description:login screen
 * Author URI : https://evoquins.com
 * Integrations:NA
 * Version:1.1
 */


import React, { useState, useRef } from "react";
import { View, Text, KeyboardAvoidingView, ScrollView } from "react-native";

// manual import
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton } from "../../Components/Button";
import { PhoneInput } from "../../Components/FormElements";

export default function Login() {

    // useRef and navigation  variables
    const phoneRef = useRef();

    // useState variable
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorPrimary]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                style={[Styles.flexOne]}>

                <ScrollView style={[Styles.flexOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>
                    {/* auth banner */}
                    <AuthBanner bannerTitle={`Welcome back! ${"\n"}You’ve been missed.`} />
                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop40, Styles.marginTop24, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>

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
                            onSubmitEditing={() => _handleGetOtp()}
                            onChangeText={(value) => {
                                setPhone(value);
                            }}
                        />
                        {/* primary  login button */}
                        <PrimaryButton
                            label={'Login'}
                            loading={false}
                            isDisabled={false} />
                    </View>


                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}