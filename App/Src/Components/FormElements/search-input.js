/* 
    File: search-input.js
    Description: file for search input box 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React from "react";
import { View, TouchableOpacity, TextInput, ActivityIndicator, I18nManager } from "react-native";


//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function SearchInput(props) {


    // common props for text input
    let { id, label, value, placeholder, onChangeText, onSubmitEditing, active, editable, returnKeyType, keyboardType, type, onFocus = () => { }, onBlur = () => { }, focusId, inputRef, autoFocus, loading } = { ...props };

    return (

        // search text input 
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            disabled={editable}
            onPress={() => props.onPress && props.onPress()}
            style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.borderWidth3, Styles.borderColorMercury, Styles.overFlow, (type == 1) ? [Styles.borderRadius8] : [Styles.borderRadius32], focusId == id && [Styles.borderColorSilverSand]]} >
            {/* search input icon */}
            <Icon name={'search-normal'}
                size={CONSTANTS.Width16}
                style={[I18nManager.isRTL ? [Styles.paddingRight16] : [Styles.paddingLeft16]]}
                color={(type == 1) ? COLORS.BALTIC_SEA : COLORS.WHITE} />

            <TextInput style={[Styles.flexOne, Styles.notoSansRegular, Styles.paddingLeft16, Styles.alignItemsCenter, Styles.height40, Styles.textAlignRTL, (type == 1) ? [Styles.fontSize14, Styles.colorDarkJungleGreen] : [Styles.fontSize12, Styles.colorWhite]]}
                placeholder={placeholder}
                autoCorrect={false}
                spellCheck={false}
                value={value}
                allowFontScaling={false}
                editable={editable}
                pointerEvents={!editable && 'none'}
                returnKeyType={'done'}
                keyboardType={'default'}
                autoComplete='off'
                autoCompleteType='off'
                autoFocus={autoFocus}
                selectionColor={COLORS.PLATINUM}
                placeholderTextColor={(type == 1) ? COLORS.BOULDER : COLORS.GREY_GOOSE}
                // cursorColor={(type == 1) ? COLORS.DARK_JUNGLE_GREEN : COLORS.GREY_GOOSE}
                cursorColor={COLORS.BLUE_BELL}
                ref={inputRef}
                onFocus={() => onFocus(id)}
                onBlur={onBlur()}
                onChangeText={onChangeText}
                onSubmitEditing={() => onSubmitEditing(false)} />

            {/* search icon */}
            {

                loading == true ? (
                    <View style={[Styles.backgroundColorWhite, Styles.height40, Styles.paddingHorizontal16, Styles.center, Styles.zeroZindex1]}>
                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                    </View>

                ) : (
                    (value.length > 0) &&
                    <View style={[Styles.height40, Styles.paddingHorizontal16, Styles.center, Styles.zeroZindex1, type == 1 ? [Styles.backgroundColorDawnPink] : [Styles.backgroundColorWhite]]}>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => onSubmitEditing(true)}>
                            <Icon name={(active) ? 'close' : 'arrow-left'}
                                size={(active) ? CONSTANTS.Width20 : CONSTANTS.Width16}
                                color={(type == 1) ? COLORS.BALTIC_SEA : COLORS.PRIMARY_COLOR}
                                style={[!I18nManager.isRTL && Styles.transForm180]} />
                        </TouchableOpacity>
                    </View>
                )

            }

        </TouchableOpacity>
    )
}

SearchInput.defaultProps = {
    editable: true
}