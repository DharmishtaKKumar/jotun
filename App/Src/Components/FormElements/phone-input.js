/*
    File: phone-input.js
    Description: Phone input component
    Author URI : https://evoqins.com
    Integration:NA
    Version:V1.1
*/

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, TextInput, Text, Image, TouchableOpacity, I18nManager } from 'react-native';
import { useSelector } from 'react-redux';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { CountryModal } from '../Modal';
import { _getCountries } from '../../../Helper/api';
import { flagSource } from '../../../Helper/country';

export default function PhoneInput(props) {

    // country list — sourced only from API (general/countries)
    const reduxCountries = useSelector(state => state.Reducer.COUNTRIES);
    const countries = useMemo(() => reduxCountries || [], [reduxCountries]);

    // useState variables — selectedCountry holds a country id (not an array index)
    const [showModal, setShowModal] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [loadingCountries, setLoadingCountries] = useState(false);

    // fetch the country list (with loading flag for the dropdown loader)
    const _loadCountries = useCallback(async () => {
        setLoadingCountries(true);
        try {
            await _getCountries();
        } finally {
            setLoadingCountries(false);
        }
    }, []);

    // fetch once if not already in the store
    useEffect(() => {
        if (!reduxCountries || reduxCountries.length == 0) {
            _loadCountries();
        }
    }, [reduxCountries, _loadCountries]);

    // keep the selected country in sync with the dial code passed by the parent
    useEffect(() => {
        setSelectedCountry((prev) => {
            // keep the user's pick (e.g. Dubai) when it already matches the incoming
            // dial code, even though UAE/Abu Dhabi share the same +971 code
            const current = countries.find((item) => item.id == prev);
            if (current && current.country_code == props.countryCode) {
                return prev;
            }
            const match = countries.find((item) => item.country_code == props.countryCode);
            return match ? match.id : prev;
        });
    }, [props.countryCode, countries]);

    // currently selected country row — match user's pick, else the parent's dial code
    // (never an arbitrary first item, so the displayed code can't disagree with countryCode)
    const selected = countries.find((item) => item.id == selectedCountry)
        || countries.find((item) => item.country_code == props.countryCode);

    // common props for text input
    let { id, label, value, placeholder, onChangeText, onSubmitEditing, editable, returnKeyType, keyboardType, onFocus = () => { }, onBlur = () => { }, selectionColor, error, focusId, inputRef } = { ...props };

    // handle close modal
    function _handleCloseModal() {
        setShowModal(false);
    }

    // handle show modal — retry the fetch if the list is empty
    function _handleShowModal() {
        setShowModal(true);
        if (!countries.length && !loadingCountries) {
            _loadCountries();
        }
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
                        <Image source={flagSource(selected?.flag_image)}
                            resizeMode={'contain'}
                            style={[Styles.fullHeight, Styles.fullWidth, Styles.borderColorBlue,Styles.borderRadius4]} />
                    </View>
                    {/* country code */}
                    <Text style={[Styles.notoSansRegular, Styles.fontSize16, props.type == 1 ? Styles.colorWhite: Styles.colorDarkBlack, Styles.paddingRight4]}>
                        {selected?.country_code}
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
                    data={countries}
                    loading={loadingCountries}
                    selectedId={selectedCountry}
                    onClose={_handleCloseModal}
                    onSelect={_handleOnSelection} />
            }
        </View>
    )
}
