/**
 * File : complete-profile.js
 * Description: complete profile screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { View, KeyboardAvoidingView, ScrollView,Image,Text, Keyboard, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

// manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton } from "../../Components/Button";
import { DropDownModal, SearchStore } from "../../Components/Modal";
import { CustomTextInput, DatePicker, DropdownView } from "../../Components/FormElements";
import { _formatDate, _getAge } from "../../../Helper";
import { Service } from "../../../Service";
import { I18n } from "../../../Navigator/router";

export default function CompleteProfile(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const nameRef = useRef();

    // useState variables
    const [showStoreModal, setShowStoreModal] = useState(false);
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [countriesList, setCountriesList] = useState([]);
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [countryId, setCountryId] = useState(null);
    const [countryError, setCountryError] = useState('');
    const [showCountryModal, setShowCountryModal] = useState(false);
    const [storeData, setStoreData] = useState([]);
    const [selectedStoreName, setSelectedStoreName] = useState('');
    const [storeId, setStoreId] = useState(null);
    const [selectedStoreError, setSelectedStoreError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [maxDate, setMaxDate] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [tempToken, setTempToken] = useState(props.route.params?.temp_token);

    useLayoutEffect(() => {
        _getCountriesList();
        _maxDate(18);
    }, []);

    // initial set max date
    useEffect(() => {
        _getStoreData();
    }, [countryId]);

    // clear name error
    useEffect(() => {
        setCountryError('');
    }, [selectedCountry]);

    useEffect(() => {
        setNameError('');
    }, [name]);

    useEffect(() => {
        setSelectedStoreError('');
    }, [selectedStoreName]);

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // handle continue button
    function _handleContinue() {
        setFocusId('');
        let valid = _validate();
        console.log('valid::', valid);
        
        if (valid == true) {
            Keyboard.dismiss();
            _saveUserInfo();
            setApiLoading(true);

        };
        // setShowStoreModal(true);
    }

    // handle store modal 
    const _handleModal = (type) => {
        if (type == 1) {
            setShowCountryModal(true);
        } else {
            setShowStoreModal(true);
        }
    }

    // handle close modal
    function _handleCloseModal(type) {
        if (type == 1) {
            setShowCountryModal(false);
        } else {
            setShowStoreModal(false);
        }
    }

    // select country
    function _handleSelectCountry(item, index) {
        setSelectedCountry(index);
        setCountryId(item.country_id);
        setSelectedStoreName('');
        setStoreId(null);
    }

    // handle on select item
    function _handleOnSelection(store_id, name) {
        console.log('ids |', store_id, name);
        
        setSelectedStoreName(name);
        setStoreId(store_id);
    }

    // get 18 year ago date
    function _maxDate(years) {
        var today_date = new Date();
        let d = (today_date.getUTCDate() < 10 ? '0' : '') + today_date.getUTCDate();
        let y = today_date.getUTCFullYear() - years;
        let m = ((today_date.getUTCMonth()) < 10 ? '0' : '') + (today_date.getUTCMonth() + 1);
        let js_date = [d, m, y].join('-');
        js_date = _formatDate(js_date);
        let date = new Date(js_date + 'T00:00:00.000Z');
        setMaxDate(date);
    }

    // handle date
    function _handleDate(date) {
        setDateOfBirthError('');
        setDateOfBirth(date.string);
        let age = _getAge(date.date);  // checking minor status
    }

    // validate 
    function _validate() {
        if (name.length == 0) {
            nameRef.current.focus();
            setNameError(I18n.t('name_empty_error'));
            return false;
        } else if (dateOfBirth.length == 0) {
            setDateOfBirthError(I18n.t('dob_empty_error'));
            return false;
        } else if (selectedStoreName == '') {
            setSelectedStoreError(I18n.t('store_empty_error'));
            return false;
        }
        return true;
    };

    // API Function - get store data
    async function _getCountriesList() {
        let get = true;
        let api = 'auth/get-country';
        let token = null;
        let params = null;

        try {
            let response = await Service(get, api, params, token);
            // console.log(api, 'response |', response);

            if (response.status_code == 200) {
                let data = response.data.map((item) => {
                    return {
                        ...item,
                        value: item.country_name,
                        id: item.country_id
                    }
                });
                setCountriesList(data);
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    // API Function - get store data
    async function _getStoreData() {
        console.log('countryId:', countryId);
        
        let get = false;
        let api = 'auth/get-store-data';
        let token = null;
        let params = {
            country_id: countryId
        };

        try {
            let response = await Service(get, api, params, token);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                setStoreData(response.data);
            }
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

    // API Function - save user data
    async function _saveUserInfo() {
        date = dateOfBirth.split("-").reverse().join("-");
        let get = false;
        let api = 'auth/register';
        let token = null;
        let params = {
            name: name.replace(/\s+/g, ' '),
            store_id: storeId,
            date_of_birth: date,
            temp_token: tempToken,
            
        };
        try {
            let response = await Service(get, api, params, token);
            console.log(api, 'resposnse:', response, params);
            
            if (response.status_code == 200) {
                let temp_token = response.data.temp_token;
                navigation.navigate('setPassword', { flow_type: 'SIGNUP', temp_token: temp_token });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { paddingTop: -insets.top, paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'}
                translucent={true} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                style={[Styles.flexOne, Styles.backgroundColorWhite]}
                keyboardShouldPersistTaps={'always'}>

                <ScrollView
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    style={[Styles.flexGrowOne]}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>

                    {/* auth banner */}
                    {/* <AuthBanner bannerTitle={`${I18n.t('add_additional_info')}`}
                        appLang={false} /> */}
                         <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop40]}>
                        
                                                <View style={[Styles.justifyCenter, Styles.width127, Styles.height37, Styles.alignSelfCenter, Styles.marginTop16]}>
                                                    <Image source={require('../../../Assets/images/logo.png')}
                                                        resizeMode={'contain'}
                                                        style={[Styles.fullHeight, Styles.fullWidth]} />
                                                </View>
                        
                                                <Text style={[Styles.playfairDisplayRegular, Styles.fontSize32, Styles.lineHeight40, Styles.colorRaisinBlack, Styles.paddingVertical12,Styles.paddingHorizontal24, Styles.textAlignCenter, Styles.paddingTop64]}>
                                                    {`${I18n.t('add_additional_info')}`}
                                                </Text>
                                            </View>
                    <View style={[ Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop40]}>

                        {/* name input */}
                        <CustomTextInput id={'name'}
                            label={I18n.t('name_must')}
                            placeholder={'Aiden Declan'}
                            value={name}
                            autoCapitalize='words'
                            focusId={focusId}
                            editable={true}
                            inputRef={nameRef}
                            returnKeyType={'done'}
                            keyboardType={'default'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            error={nameError}
                            maxLength={null}
                            onFocus={() => _onFocusAnimation('name')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => _onBlurAnimation()}
                            onChangeText={value => {
                                setName(value);
                            }} />

                        {/* date picker */}
                        <DatePicker label={I18n.t('date_of_birth_must')}
                            maxDate={maxDate}
                            value={dateOfBirth}
                            error={dateOfBirthError}
                            onConfirm={_handleDate} />

                        {/* country dropdown*/}
                        <DropdownView value={countriesList[selectedCountry]?.country_name}
                            disabled={countriesList.length == 0}
                            label={I18n.t('select_your_country_must')}
                            placeholder={I18n.t('select_country')}
                            error={countryError}
                            onPress={() => _handleModal(1)} />

                        {/* store dropdown*/}
                        <DropdownView value={selectedStoreName}
                            disabled={selectedCountry == null || storeData.length == 0}
                            label={I18n.t('select_your_store_must')}
                            placeholder={I18n.t('select_store')}
                            error={selectedStoreError}
                            onPress={() => _handleModal(2)} />
                    </View>
                </ScrollView>

                {/* continue button */}
                   <View style={[Styles.backgroundColorWhite]}>
                                    <View style={[Styles.paddingHorizontal16, Styles.marginBottom24, Styles.marginTopMinus16]}>
                                        <PrimaryButton type={1}
                                            label={'Create account'}
                                            loading={apiLoading}
                                            buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                            buttonTextStyle={[Styles.colorNavy]}
                                            onPress={_handleContinue} />
                                    </View>
                                </View>
            </KeyboardAvoidingView>

            {/* store modal */}
            {
                (showStoreModal) &&
                <SearchStore show={showStoreModal}
                    data={storeData}
                    selectedId={storeId}
                    onClose={() => _handleCloseModal(2)}
                    onSelect={_handleOnSelection} />
            }

            {/* countries dropdown modal */}
            {
                (showCountryModal == true) && (
                    <DropDownModal show={showCountryModal}
                        data={countriesList}
                        selectedId={countryId}
                        onClose={() => _handleCloseModal(1)}
                        onSelect={_handleSelectCountry} />
                )
            }
        </SafeAreaView>
    )
}