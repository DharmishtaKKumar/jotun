/* 
    File: phone-input.js
    Description: Phone input component
    Author URI : https://evoqins.com
    Integration:NA
    Version:V1.1
*/

import React, { useEffect, useState } from 'react';
import { View, TextInput, Text, Image, TouchableOpacity, I18nManager } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { CountryModal } from '../Modal';

// country data
const COUNTRY_DATA = [
    {
        id: 0,
        country_name: 'Egypt',
        flag_image: require('../../../Assets/images/egypt.png'),
        country_code: '+20'
    },
    {
        id: 1,
        country_name: 'United Arab Emirates',
        flag_image: require('../../../Assets/images/uae.png'),
        country_code: '+971'
    },
    {
        id: 2,
        country_name: 'Saudi Arabia',
        flag_image: require('../../../Assets/images/sa.png'),
        country_code: '+966'
    },
];

export default function PhoneInput(props) {
    
    // useState variables
    const [showModal, setShowModal] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState(0);

    useEffect(() => {
        let index = COUNTRY_DATA.findIndex((item) => item.country_code == props.countryCode);
        if (index != -1) {
            setSelectedCountry(COUNTRY_DATA[index].id);
        }
    }, [props.countryCode]);

    // common props for text input
    let { id, label, value, placeholder, onChangeText, onSubmitEditing, editable, returnKeyType, keyboardType, onFocus = () => { }, onBlur = () => { }, selectionColor, error, focusId, inputRef } = { ...props };

    // handle close modal
    function _handleCloseModal() {
        setShowModal(false);
    }

    // handle show modal
    function _handleShowModal() {
        setShowModal(true);
    }

    // handle on selection
    function _handleOnSelection(id, country_code) {
        setSelectedCountry(id);
        props.onChangeCountryCode && props.onChangeCountryCode(country_code);
    }

    return (
        <View>
            {/* text input label */}
            {(label) &&
                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight18,props.type == 1? Styles.colorWhite: Styles.colorDarkJungleGreen, Styles.paddingBottom8]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {label}
                </Text>
            }

            {/* phone text input */}
            <View style={[I18nManager.isRTL ? [Styles.rowReverse] : [Styles.row], Styles.alignItemsCenter, Styles.borderWidth3, Styles.borderRadius8, props.type == 1 ? Styles.borderColorLightishGrey:  Styles.borderColorDarkGray, Styles.paddingHorizontal16, focusId == id && [Styles.borderColorDarkGray]]}>

                <TouchableOpacity style={[I18nManager.isRTL ? [Styles.rowReverse] : [Styles.row], Styles.alignItemsCenter]}
                    // disabled={true}
                    onPress={() => _handleShowModal()}>
                    {/* country flag */}
                    <View style={[Styles.width20, Styles.height15, I18nManager.isRTL ? [Styles.marginLeft4] : [Styles.marginRight4]]}>
                        <Image source={COUNTRY_DATA[selectedCountry].flag_image}
                            resizeMode={'contain'}
                            style={[Styles.fullHeight, Styles.fullWidth, Styles.borderColorBlue,Styles.borderRadius4]} />
                    </View>
                    {/* country code */}
                    <Text style={[Styles.notoSansRegular, Styles.fontSize16, props.type == 1 ? Styles.colorWhite: Styles.colorDarkBlack, Styles.paddingRight4]}>
                        {COUNTRY_DATA[selectedCountry].country_code}
                    </Text>
                    <Icon name={'arrow'}
                        size={CONSTANTS.Width16}
                        color={COLORS.WHITE}
                        style={Styles.transForm270} />
                </TouchableOpacity>

                <TextInput style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize16, Styles.colorWhite, Styles.paddingLeft8, Styles.alignItemsCenter, Styles.height48]}
                    placeholder={placeholder}
                    autoCorrect={false}
                    spellCheck={false}
                    value={value}
                    maxLength={11}
                    allowFontScaling={false}
                    editable={editable != undefined ? editable : true}
                    ref={inputRef}
                    returnKeyType={returnKeyType != undefined ? returnKeyType : 'done'}
                    keyboardType={keyboardType != undefined ? keyboardType : 'default'}
                    autoComplete='off'
                    autoCompleteType='off'
                    autoFocus={false}
                    selectionColor={COLORS.PLATINUM}
                    placeholderTextColor={COLORS.BOULDER}
                    cursorColor={COLORS.BLUE_BELL}
                    onFocus={() => onFocus(id)}
                    onBlur={onBlur()}
                    onChangeText={onChangeText}
                    onSubmitEditing={onSubmitEditing}
                />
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

            {/* country modal */}
            {
                (showModal) &&
                <CountryModal show={showModal}
                    data={COUNTRY_DATA}
                    selectedId={selectedCountry}
                    onClose={_handleCloseModal}
                    onSelect={_handleOnSelection} />
            }
        </View>
    )
}
