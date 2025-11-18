/* 
    File: drop-down.js
    Description: drop down input 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React from "react";
import { View, Text, TouchableOpacity, TextInput } from "react-native";


//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function DropdownView(props) {


    // common props for text input
    let { label, value, placeholder, error } = { ...props };

    // handle drop down 
    function _handleDropDown() {
        props.onPress();
    }

    return (
        <View>
            {/* text input label */}
            {(label) &&
                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.paddingBottom8]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {label}
                </Text>
            }

            {/* drop down input */}
            <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter, Styles.borderWidth3, Styles.borderRadius8, Styles.borderColorDarkGray, Styles.paddingHorizontal16]}
                disabled={props.disabled ? props.disabled : false}
                onPress={() => _handleDropDown()}>
                <TextInput style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen, Styles.alignItemsCenter, Styles.height48, Styles.textAlignRTL]}
                    placeholder={placeholder}
                    value={value}
                    editable={false}
                    selectionColor={COLORS.PLATINUM}
                    placeholderTextColor={COLORS.BOULDER}
                    pointerEvents={'none'}
                    cursorColor={COLORS.BLUE_BELL}/>
                <Icon name={'arrow'}
                    size={CONSTANTS.Width16}
                    color={COLORS.DARK_JUNGLE_GREEN}
                    style={Styles.transForm270} />
            </TouchableOpacity >

            {/* error */}
            {
                props.hideError ?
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
        </View>
    )
}





