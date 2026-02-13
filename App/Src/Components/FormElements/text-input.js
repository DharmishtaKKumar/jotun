/* File : text-input.js
 * Description : text input component
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { Fragment } from 'react';
import { View, Text, TextInput } from 'react-native';

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function CustomTextInput(props) {

    // props variables
    let { id, label, value, placeholder,textContentType, onChangeText, onSubmitEditing, editable, autoFocus, returnKeyType, keyboardType, autoCompleteType, autoCapitalize, maxLength, onFocus = () => { }, onBlur = () => { }, error, focusId, inputRef } = { ...props };

    return (
        <Fragment>
            {/* text input label */}
            {(label) &&
                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight18,props.type ==1 ? Styles.colorWhite: Styles.colorDarkJungleGreen, Styles.paddingBottom8]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {label}
                </Text>
            }

            {/* text input */}
            <View style={[Styles.height48, Styles.borderWidth3, Styles.borderRadius8, props.type == 1? Styles.borderColorLightishGrey:Styles.borderColorDarkGray, Styles.paddingHorizontal16, focusId == id && [Styles.borderColorDarkGray], props.inputStyle && props.inputStyle]}>
                <TextInput style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize16,props.type ==1 ? Styles.colorWhite: Styles.colorDarkJungleGreen, Styles.alignItemsCenter, Styles.height48]}
                    autoCorrect={false}
                    spellCheck={false}
                    placeholder={placeholder}
                    value={value}
                    autoFocus={autoFocus}
                    editable={editable}
                    ref={inputRef}
                    returnKeyType={returnKeyType}
                    secureTextEntry={false}
                    textContentType={textContentType}
                    keyboardType={keyboardType}
                    maxLength={maxLength}
                    autoCapitalize={autoCapitalize}
                    autoCompleteType={autoCompleteType}
                    importantForAutofill={'no'}
                    selectionColor={COLORS.PLATINUM}
                    placeholderTextColor={COLORS.BOULDER}
                    cursorColor={COLORS.BLUE_BELL}
                    onFocus={() => onFocus(id)}
                    onBlur={onBlur()}
                    onSubmitEditing={onSubmitEditing}
                    onChangeText={onChangeText}
                    {...props} />
            </View>

            {/* error */}
            {props.hideError ?
                null :
                <View style={[Styles.height16, Styles.marginTop4, Styles.marginBottom16]}>
                    {
                        (error != undefined && error.length != 0) &&
                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                            {/* danger icon */}
                            <Icon name={'danger'}
                                size={CONSTANTS.Width16}
                                color={COLORS.LOGO_RED} />

                            {/* error message */}
                            <Text style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorLogoRed, Styles.marginTop4, Styles.marginLeft4]}
                                numberOfLines={1}>
                                {error}
                            </Text>
                        </View>
                    }
                </View>
            }
        </Fragment>
    );
}

CustomTextInput.defaultProps = {
    disableButton: false,
    validInput: false,
    inputButton: false,
    buttonType: 1,
    approxInput: false,
    approxValue: 0
}