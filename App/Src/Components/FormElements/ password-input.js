/* 
    File: password-input.js
    Description: password input component
    Author URI : https://evoqins.com
    Integration:NA
    Version:V1.1
*/

import React, { useState } from 'react';
import { View, TextInput, Text, I18nManager } from 'react-native';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { TouchableOpacity } from 'react-native-gesture-handler';

export default function PasswordInput(props) {

    // useState variables
    const [secureInput, setSecureInput] = useState(true);

    // common props for text input
    let { id, label, value, placeholder, onChangeText, onSubmitEditing, editable, returnKeyType, keyboardType, onFocus = () => { }, onBlur = () => { }, selectionColor, error, focusId, inputRef } = { ...props };


    // handle secure input
    function _handleSecureInput() {
        setSecureInput(!secureInput);
    }

    return (
        <View>
            {/* text input label */}
            {(label) &&
                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight18,props.type ==1 ? Styles.colorWhite: Styles.colorDarkJungleGreen, Styles.paddingBottom8]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {label}
                </Text>
            }

            {/* phone text input */}
            <View style={[Styles.row, Styles.alignItemsCenter, Styles.borderWidth3, Styles.borderRadius8,props.type == 1? Styles.borderColorLightishGrey: Styles.borderColorDarkGray, Styles.paddingHorizontal16, focusId == id && [Styles.borderColorSilverSand]]}>
                <TextInput style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize16, props.type == 1? Styles.colorWhite:  Styles.colorDarkJungleGreen, Styles.alignItemsCenter, Styles.height48]}
                    placeholder={placeholder}
                    autoCorrect={false}
                    spellCheck={false}
                    secureTextEntry={secureInput}
                    // value={(secureInput) ? '*'.repeat(value.length) : value}
                    value={value}
                    allowFontScaling={false}
                    editable={editable != undefined ? editable : true}
                    ref={inputRef}
                    returnKeyType={returnKeyType != undefined ? returnKeyType : 'done'}
                    keyboardType={keyboardType != undefined ? keyboardType : 'default'}
                    autoComplete='off'
                    autoCompleteType='off'
                    autoFocus={false}
                    textAlign={I18nManager.isRTL ? 'right' : 'left'}
                    // maxLength={8}
                    selectionColor={COLORS.PLATINUM}
                    placeholderTextColor={COLORS.BOULDER}
                    cursorColor={COLORS.BLUE_BELL}
                    onFocus={() => onFocus(id)}
                    onBlur={() => onBlur()}
                    onChangeText={onChangeText}
                    onSubmitEditing={onSubmitEditing}
                />
                <TouchableOpacity onPress={() => _handleSecureInput()}
                    hitSlop={CONSTANTS.normalHitSlop}>
                    <Icon name={secureInput ? 'eye' : 'eye-slash'}
                        size={CONSTANTS.Width16}
                        color={COLORS.DARK_JUNGLE_GREEN} />
                </TouchableOpacity>

            </View>

            {/* error */}
            {props.hideError ?
                null :
                <View style={[(I18nManager.isRTL ? Styles.height18 : Styles.height16), Styles.marginTop4, Styles.marginBottom16]}>
                    {
                        (error != undefined && error.length != 0) &&
                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                            {/* danger icon */}
                            <Icon name={'danger'}
                                size={CONSTANTS.Width16}
                                color={COLORS.LOGO_RED} />

                            {/* error message */}
                            <Text style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize12, (I18nManager.isRTL ? Styles.lineHeight16 : Styles.lineHeight12), Styles.colorLogoRed, Styles.marginTop4, Styles.marginLeft4]}
                                numberOfLines={1}>
                                {error}
                            </Text>
                        </View>
                    }
                </View>
            }
        </View>
    )
}
