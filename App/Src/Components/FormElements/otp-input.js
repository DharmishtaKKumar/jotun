/* 
    File: otp-input.js
    Description: OTP input component
     Author URI : https://evoqins.com
    Integration:NA
    Version:V1.1
*/

import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Keyboard } from 'react-native';


// Manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function OTPInput(props) {


    // UseState variables
    const [value, setValue] = useState('');
    const [selected, setSelected] = useState(null);
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);

    // Input ref
    const inputRef = useRef();

    // Back handler
    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                setKeyboardVisible(true); // or some other action
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setKeyboardVisible(false); // or some other action
            }
        );

        return () => {
            keyboardDidHideListener.remove();
            keyboardDidShowListener.remove();
        };
    }, []);

    useEffect(() => {
        if (props.onFocus == null) {
            setKeyboardVisible(false);
        } else if (props.onFocus === false) {
            inputRef.current.blur();
        } else {
            inputRef.current.focus();
        }
    }, [props.onFocus]);



    //Call back for values
    useEffect(() => {

        // initially focused
        setSelected(value.length + 1);

        // update props
        if (value.length > 3) {
            props.onChangeOTP(true, value);
            setSelected(null);
            Keyboard.dismiss();
        } else {
            props.onChangeOTP(false, value);
        }
    }, [value])


    // Focus on click
    function _focusFields() {

        if (value.length == 0) {
            setSelected(1);
        } else if (value.length == 4) {
            setSelected(4);
        } else {
            setSelected(value.length + 1);
        }

        // note: directly not interact with keyboard 
        if (isKeyboardVisible == false) {
            inputRef.current.blur();
            inputRef.current.focus();
        }
    }

    return (
        <View style={[Styles.paddingHorizontal16]}>
            <View >
                <View style={[Styles.row,Styles.alignSelfCenter, Styles.position]}>
                    {/* Input one */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.heightWidth48, Styles.borderRadius8, Styles.borderWidth2, Styles.center, (selected == 1 && (inputRef.current != null && inputRef.current.isFocused())) ? Styles.borderColorMercury : Styles.borderColorMercury]}
                        onPress={() => _focusFields()}>
                        {(!value.charAt(0)) ? null : <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen, Styles.paddingVertical16, Styles.textAlignCenter]}>*</Text>}
                    </TouchableOpacity>

                    {/* Input Two */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.heightWidth48, Styles.borderRadius8, Styles.center, Styles.marginLeft16, Styles.borderWidth2, (selected == 2 && (inputRef.current != null && inputRef.current.isFocused())) ? Styles.borderColorMercury : Styles.borderColorMercury]}
                        onPress={() => _focusFields()}>
                        {(!value.charAt(1)) ? null : <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen, Styles.paddingVertical16, Styles.textAlignCenter]} >*</Text>}
                    </TouchableOpacity>

                    {/* Input Three */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.heightWidth48, Styles.borderRadius8, Styles.center, Styles.marginLeft16, Styles.borderWidth2, (selected == 3 && (inputRef.current != null && inputRef.current.isFocused())) ? Styles.borderColorMercury : Styles.borderColorMercury]}
                        onPress={() => _focusFields()}>
                        {(!value.charAt(2)) ? null : <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen, Styles.paddingVertical16, Styles.textAlignCenter]}>*</Text>}
                    </TouchableOpacity>

                    {/* Input Four */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.heightWidth48, Styles.borderRadius8, Styles.center, Styles.marginLeft16, Styles.borderWidth2, (selected == 4 && (inputRef.current != null && inputRef.current.isFocused())) ? Styles.borderColorMercury : Styles.borderColorMercury]}
                        onPress={() => _focusFields()}>
                        {(!value.charAt(3)) ? null : <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen, Styles.paddingVertical16, Styles.textAlignCenter]}>*</Text>}
                    </TouchableOpacity>
                </View>

                {/* Text input */}
                <TextInput value={value}
                    ref={inputRef}
                    caretHidden={true}
                    autoFocus={props.onFocus == undefined}
                    keyboardType={'number-pad'}
                    secureTextEntry={true}
                    returnKeyType={'done'}
                    allowFontScaling={false}
                    maxLength={props.maxLength}
                    style={[Styles.Width32, { color: 'transparent'}]}
                    onSubmitEditing={() => setSelected(null)}selectionColor={COLORS.PLATINUM}
                    placeholderTextColor={COLORS.BOULDER}
                    cursorColor={COLORS.DARK_JUNGLE_GREEN}
                    onChangeText={(text) => {
                        setValue(text);
                    }} />
            </View>

            {/* error */}
            {props.hideError ?
                null :
                <View style={[Styles.height20, Styles.marginTop4,Styles.marginBottom16]}>
                    {
                        (props.error != undefined && props.error.length != 0) &&
                        <View style={[Styles.row, Styles.alignItemsCenter,Styles.marginLeft24]}>
                         {/* danger icon */}
                            <Icon name={'danger'}
                                size={CONSTANTS.Width16}
                                color={COLORS.LOGO_RED} />
                                
                            {/* error message */}
                            <Text style={[Styles.flexOne,Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorLogoRed,Styles.marginTop4,Styles.marginLeft4]}
                                numberOfLines={1}>
                                {props.error}
                            </Text>
                        </View>
                    }
                </View>
            }
        </View>
    );
}


OTPInput.defaultProps = {
    maxLength: 4
}