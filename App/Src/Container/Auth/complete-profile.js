/**
 * File : complete-profile.js
 * Description: complete profile screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useState, useRef, useEffect } from "react";
import { View, KeyboardAvoidingView, ScrollView, Keyboard, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

// manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton } from "../../Components/Button";
import { SearchStore } from "../../Components/Modal";
import { CustomTextInput, DatePicker, Dropdown } from "../../Components/FormElements";
import { _formatDate, _getAge } from "../../../Helper";
import { Service } from "../../../Service";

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
    // const [minorStatus, setMinorStatus] = useState(false);
    const [storeData, setStoreData] = useState([]);
    const [selectedStore, setSelectedStore] = useState(null);
    const [storeId, setStoreId] = useState(null);
    const [selectedStoreError, setSelectedStoreError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [maxDate, setMaxDate] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [tempToken, setTempToken] = useState(props.route.params?.temp_token);

    // initial set max date
    useEffect(() => {
        _getStoreData();
        _maxDate(18);
    }, []);

    // clear name error
    useEffect(() => {
        setNameError('');
    }, [name]);

    useEffect(() => {
        setSelectedStoreError('');
    }, [selectedStore]);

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
        if (valid == true) {
            Keyboard.dismiss();
            _saveUserInfo();
            setApiLoading(true);

        };
        // setShowStoreModal(true);
    }

    // handle store modal 
    function _handleModal() {
        setShowStoreModal(true);
    }

    // handle close modal
    function _handleCloseModal() {
        setShowStoreModal(false);

    }

    // handle on select item
    function _handleOnSelection(store_id, id) {
        setSelectedStore(id);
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
            setNameError('Name can not be empty');
            return false;
        } else if (dateOfBirth.length == 0) {
            setDateOfBirthError('Date of birth can not be empty');
            return false;
        } else if (selectedStore == null) {
            setSelectedStoreError('Store cannot be empty');
            return false;
        }
        return true;
    };

    // API Function - get store data
    async function _getStoreData() {
        let get = true;
        let api = 'auth/get-store-data';
        let token = null;
        let params = null;
        try {
            let response = await Service(get, api, params, token);
            if (response.status_code == 200) {
                setStoreData(response.data);
            } else {
                console.log('this is error');
            };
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
<<<<<<< HEAD
            name: name.replace(/\s+/g, ''),
            store_id: selectedStore,
            date_of_birth: date,
            temp_token: tempToken
        };

        console.log('_saveUserInfo :;=>', params);
        // try {
        //     let response = await Service(get, api, params, token);
        //     if (response.status_code == 200) {
        //         let temp_token = response.data.temp_token;
        //         navigation.navigate('setPassword', { flow_type: 'SIGNUP', temp_token: temp_token });
        //     } else {
        //         Toast.show({ type: 'failure', text1: response.message });
        //     };
        //     setApiLoading(false);
        // } catch (err) {
        //     console.log('Something went wrong while fetching data. ', err);
        //     setApiLoading(false);
        // }
=======
            name: name.replace(/\s+/g, ' '),
            store_id: storeId,
            date_of_birth: date,
            temp_token: tempToken
        };
        try {
            let response = await Service(get, api, params, token);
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
>>>>>>> origin/main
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
                    <AuthBanner bannerTitle={`Add additional information ${"\n"}about yourself`} />
                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop40, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32]}>

                        {/* name input */}
                        <CustomTextInput id={'name'}
                            label={'Name*'}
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
                        <DatePicker label={'Date of birth*'}
                            maxDate={maxDate}
                            value={dateOfBirth}
                            error={dateOfBirthError}
                            onConfirm={_handleDate} />

                        {/* store dropdown*/}
                        <Dropdown value={storeData[selectedStore]?.store_name}
                            label={'Select your store*'}
                            placeholder={'Select store'}
                            error={selectedStoreError}
                            onSelection={_handleModal} />
                    </View>
                </ScrollView>

                {/* continue button */}
                <View style={[Styles.padding16]}>
                    <PrimaryButton type={1}
                        label={'Continue'}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={_handleContinue} />
                </View>
            </KeyboardAvoidingView>

            {/* store modal */}
            {
                (showStoreModal) &&
                <SearchStore show={showStoreModal}
                    data={storeData}
                    selectedId={selectedStore}
                    onClose={_handleCloseModal}
                    onSelect={_handleOnSelection} />
            }
        </SafeAreaView >
    )
}