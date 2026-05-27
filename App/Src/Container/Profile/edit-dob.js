/**
 * File :edit-dob.js
 * Description: date of birth edit screen
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
 */

import React, { useState, useEffect, useRef } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

// manual imports
import { CONSTANTS, Styles, COLORS } from "../../../Theme";
import { CustomNavigation, ActivityIndicators } from "../../Components/Other";
import { Statusbar } from "../../Components/StatusBar";
import { Service } from "../../../Service";
import { DatePicker } from "../../Components/FormElements";
import { _formatDate } from "../../../Helper";
import { PrimaryButton } from "../../Components/Button";
import { _profile } from "../../../Helper/api";
import { I18n } from "../../../Navigator/router";

export default function EditDOB(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variables
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // reference variables
    const initialDOB = useRef('');

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false)
    const [maxDate, setMaxDate] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [DOBText, setDOBText] = useState(props.route.params?.dob_text);

    useEffect(() => {
        if (isFocused) {
            _getMaxDate(18);
            let dob = props.route?.params?.dob;
            let initial_dob = dob.split("-").reverse().join("-")
            setDateOfBirth(initial_dob);
            initialDOB.current = initial_dob;
            setDOBText(props.route.params?.dob_text);
            setScreenLoading(false);
        }
    }, [isFocused]);

    // Function - going back
    const _handleCancel = () => {
        navigation.goBack();
    }

    // get 18 year ago date
    function _getMaxDate(years) {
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
    }

    // Function - DOB validation
    const _validateDate = () => {
        if (dateOfBirth.length == 0) {
            setDateOfBirthError(I18n.t('dob_empty_error'));
            return false;
        }
        if (initialDOB.current == dateOfBirth) {
            Toast.show({ type: 'failure', text1: I18n.t('edit_dob_to_send_request') });
            return false;
        }
        return true;
    }

    // API - sending request to edit DOB
    const _sendRequest = async () => {
        let is_valid = _validateDate();

        if (is_valid) {
            setApiLoading(true);
            dob = dateOfBirth.split("-").reverse().join("-");

            let is_get = false;
            let api = 'profile/dob-update-request';
            let params = {
                type: 1,
                dob: dob,
            };

            try {
                let response = await Service(is_get, api, params);
                console.log(api, 'response |', params, response);
                if (response.status_code == 200) {
                    await _profile();
                    Toast.show({ type: 'success', text1: I18n.t('dob_edit_request_sent') });
                    navigation.goBack();
                } else {
                    Toast.show({ type: 'failure', text1: response.message });
                };
                setApiLoading(false);
            } catch (err) {
                console.log('Something went wrong while fetching data. ', err);
                setApiLoading(false);
            }
        }
    }

    return (
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
<SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
            edges={['top']}
            forceInset={CONSTANTS.forceInset}>
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <CustomNavigation title={I18n.t('edit_date_of_birth')} back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
               style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, { marginTop: -32 }]}>

                    {
                        (screenLoading == true) ? (
                            <ActivityIndicators />
                        ) : (
                            <View style={[Styles.flexOne]}>
                                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize14, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                                    {I18n.t('change_date_of_birth')}
                                </Text>

                                <View style={[Styles.marginTop8, Styles.marginBottom16]}>
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                        {I18n.t('change_dob_desc')}
                                    </Text>
                                </View>

                                {/* current DOB */}
                                <View style={[Styles.padding16, Styles.marginBottom16, Styles.borderRadius16, Styles.backgroundColorEarlyDawn]}>
                                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                                        {I18n.t('your_current_dob')}
                                    </Text>

                                    <View style={[Styles.marginTop8]}>
                                        <Text style={[Styles.notoSansSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorDarkJungleGreen]}>
                                            {DOBText}
                                        </Text>
                                    </View>
                                </View>

                                {/* date picker */}
                                <DatePicker label={I18n.t('add_new_date_of_birth')}
                                    maxDate={maxDate}
                                    value={dateOfBirth}
                                    error={dateOfBirthError}
                                    onConfirm={_handleDate} />

                                {/* <PrimaryButton type={1}
                                    label={I18n.t('send_request')}
                                    loading={apiLoading}
                                    onPress={_sendRequest} /> */}
                                <View style={[Styles.backgroundColorWhite, Styles.marginlBottom24]}>
                                    <View style={[Styles.marginBottom24]}>
                                        <PrimaryButton type={1}
                                            label={I18n.t('send_request')}
                                            loading={false}
                                            buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                            buttonTextStyle={[Styles.colorNavy]}
                                            onPress={_sendRequest} />
                                    </View>
                                </View>

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _handleCancel()}
                                    style={[Styles.paddingVertical16, Styles.paddingHorizontal8]}>
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorPrimary, Styles.textAlignCenter, Styles.underLine]}>
                                        {I18n.t('cancel')}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        )
                    }
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}