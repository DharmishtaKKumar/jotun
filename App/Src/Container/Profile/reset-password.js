/**
 * File : reset-password.js
 * Description: reset password screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context,react-native-toast-message
 * Version: 1.1
 */

import React, { useState, useRef, useEffect, useContext } from "react";
import { View, Text, ScrollView, FlatList, KeyboardAvoidingView, Platform, Keyboard } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';


// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import { PasswordInput } from "../../Components/FormElements";
import { PrimaryButton } from "../../Components/Button";
import { Service } from "../../../Service";
import { AuthContext, I18n } from "../../../Navigator/router";

// password hint data
const PASSWORD_HINT_DATA = ['must_8_characters', 'must_1_uppercase', 'must_1_lowecase', 'must_1_numeric', 'must_special_character'];

export default function ResetPassword(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // reference variables
    const oldPasswordRef = useRef();
    const newPasswordRef = useRef();
    const confirmNewPasswordRef = useRef();

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [focusId, setFocusId] = useState('');

    // password variables
    const [apiLoading, setApiLoading] = useState(false);
    const [oldPassword, setOldPassword] = useState('');
    const [oldPasswordError, setOldPasswordError] = useState('');

    // new password variables
    const [newPassword, setNewPassword] = useState('');
    const [newPasswordError, setNewPasswordError] = useState('');

    // confirm new password variables
    const [confirmNewPassword, setConfirmNewPassword] = useState('');
    const [confirmNewPasswordError, setConfirmNewPasswordError] = useState('');

    // clearing errors
    useEffect(() => {
        setOldPasswordError('');
    }, [oldPassword]);

    useEffect(() => {
        setNewPasswordError('');
    }, [newPassword]);

    useEffect(() => {
        setConfirmNewPasswordError('');
    }, [confirmNewPassword]);

    // Function - handling textInput focus
    const _onFocusAnimation = (id) => {
        setFocusId(id);
    }

    // Function - fields validation
    function _validate() {
        var uppercase_regex = /^(?=.*[A-Z]).*$/;
        var lowercase_regex = /^(?=.*[a-z]).*$/;
        var numeric_regex = /^(?=.*[0-9]).*$/;
        var special_character_regex = /^(?=.*[~`!@#$%^&*()--+={}\[\]|\\:;"'<>,.?/_₹]).*$/;

        if (!oldPassword) {
            oldPasswordRef.current.focus();
            setOldPasswordError(I18n.t('old_pass_empty'));
            return false;
        }
        // else if (!uppercase_regex.test(oldPassword)) {
        //     oldPasswordRef.current.focus();
        //     setOldPasswordError(I18n.t('old_password_err_msg_one_uppercase'));
        //     return false;
        // } else if (!lowercase_regex.test(oldPassword)) {
        //     oldPasswordRef.current.focus();
        //     setOldPasswordError(I18n.t('err_msg_one_lower'));
        //     return false;
        // } else if (!numeric_regex.test(oldPassword)) {
        //     oldPasswordRef.current.focus();
        //     setOldPasswordError(I18n.t('err_msg_one_numberic'));
        //     return false;
        // } else if (!special_character_regex.test(oldPassword)) {
        //     oldPasswordRef.current.focus();
        //     setOldPasswordError(I18n.t('err_msg_one_special'));
        //     return false;
        // } else if (oldPassword.length < 8) {
        //     oldPasswordRef.current.focus();
        //     setOldPasswordError(I18n.t('err_msg_eight_character'));
        //     return false;
        // }
        else if (!newPassword) {
            newPasswordRef.current.focus();
            setNewPasswordError(I18n.t('new_password_empty'));
            return false;
        } else if (!uppercase_regex.test(newPassword)) {
            newPasswordRef.current.focus();
            setNewPasswordError(I18n.t('atleast_one_uppercase'));
            return false;
        } else if (!lowercase_regex.test(newPassword)) {
            newPasswordRef.current.focus();
            setNewPasswordError(I18n.t('atleast_one_lowercase'));
            return false;
        } else if (!numeric_regex.test(newPassword)) {
            newPasswordRef.current.focus();
            setNewPasswordError(I18n.t('atleast_one_numeric'));
            return false;
        } else if (!special_character_regex.test(newPassword)) {
            newPasswordRef.current.focus();
            setNewPasswordError(I18n.t('one_special_character'));
            return false;
        } else if (newPassword.length < 8) {
            newPasswordRef.current.focus();
            setNewPasswordError(I18n.t('atleast_eight_longer'));
            return false;
        } else if (newPassword != confirmNewPassword) {
            confirmNewPasswordRef.current.focus();
            setConfirmNewPasswordError(I18n.t('confirm_newpassword'));
            return false;
        }
        return true;
    };

    // Function - handling primary button
    const _handleContinue = () => {
        setFocusId('');
        let is_valid = _validate();
        console.log('is_valid ::=>', is_valid);
        if (is_valid == true) {
            Keyboard.dismiss();
            setApiLoading(true);
            _changePassword();
        };
    }

    // API Function - set password
    async function _changePassword() {
        let get = false;
        let api = "profile/change-password";
        let token = null;
        let params = {
            current_password: oldPassword,
            new_password: newPassword
        };
        try {
            let response = await Service(get, api, params, token);
            console.log(api, 'response', params, response);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: I18n.t('password_reset_success') });
                navigation.goBack();
            } else if (response.status_code == 401) {
                signOut();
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
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
<SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
            edges={['top']}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={I18n.t('reset_password')} back_navigation={true} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                style={[Styles.flexOne, Styles.backgroundColorWhite]}>
                <ScrollView showsVerticalScrollIndicator={false}
                    bounces={false}
                    keyboardShouldPersistTaps={'always'}
                    style={[Styles.flexGrowOne]}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>

                    <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                        <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
                    </View>

                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingTop46]}>

                        {/* password input */}
                        <PasswordInput id={'oldPassword'}
                            label={I18n.t('enter_old_password_must')}
                            placeholder={I18n.t('enter_old_password')}
                            value={oldPassword}
                            focusId={focusId}
                            editable={true}
                            inputRef={oldPasswordRef}
                            error={oldPasswordError}
                            returnKeyType={'next'}
                            keyboardType={'default'}
                            onFocus={() => _onFocusAnimation('oldPassword')}
                            onEndEditing={() => _onFocusAnimation('')}
                            onSubmitEditing={() => newPasswordRef.current.focus()}
                            onChangeText={(value) => {
                                setOldPassword(value);
                            }} />

                        <View style={[Styles.marginTopMinus14]} />
                        {/* password input */}
                        <PasswordInput id={'newPassword'}
                            label={I18n.t('enter_new_pass_must')}
                            placeholder={I18n.t('enter_new_pass')}
                            value={newPassword}
                            focusId={focusId}
                            editable={true}
                            inputRef={newPasswordRef}
                            error={newPasswordError}
                            returnKeyType={'next'}
                            keyboardType={'default'}
                            onFocus={() => _onFocusAnimation('newPassword')}
                            onEndEditing={() => _onFocusAnimation('')}
                            onSubmitEditing={() => confirmNewPasswordRef.current.focus()}
                            onChangeText={(value) => {
                                setNewPassword(value);
                            }} />
                        <View style={[Styles.marginTopMinus14]} />
                        {/* password input */}
                        <PasswordInput id={'confirmNewPassword'}
                            label={I18n.t('confirm_new_pass_must')}
                            placeholder={I18n.t('re_enter_your_new_password')}
                            value={confirmNewPassword}
                            focusId={focusId}
                            editable={true}
                            inputRef={confirmNewPasswordRef}
                            error={confirmNewPasswordError}
                            returnKeyType={'done'}
                            keyboardType={'default'}
                            onFocus={() => _onFocusAnimation('confirmNewPassword')}
                            onEndEditing={() => _onFocusAnimation('')}
                            onSubmitEditing={() => _onFocusAnimation('')}
                            onChangeText={(value) => {
                                setConfirmNewPassword(value);
                            }} />
                        <View style={[Styles.marginTopMinus16]} />
                        {/* hint list */}
                        <FlatList data={PASSWORD_HINT_DATA}
                            bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            showsVerticalScrollIndicator={false}
                            keyExtractor={(item, index) => `key_${index}`}
                            ListHeaderComponent={() => (
                                <View style={[Styles.row, Styles.alignItemsCenter]}>
                                    {/* hint icon */}
                                    <Icon name={'shield-tick'}
                                        size={CONSTANTS.Width16}
                                        color={COLORS.DARK_JUNGLE_GREEN}
                                        style={[Styles.marginRight4]} />

                                    {/* hint title */}
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                                        {I18n.t('password_hints')}
                                    </Text>
                                </View>
                            )}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                                        <View style={[Styles.heightWidth4, Styles.borderRadius100, Styles.backgroundColorDavyGrey, Styles.marginLeft4, Styles.marginRight10]} />
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDavyGrey]}>
                                            {I18n.t(item)}
                                        </Text>
                                    </View>
                                )
                            }} />
                    </View>
                </ScrollView>

                <View style={[Styles.padding16]}>
                    <PrimaryButton type={1}
                        label={I18n.t('continue')}
                        loading={false}
                        buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                        buttonTextStyle={[Styles.colorNavy]}
                        onPress={_handleContinue} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}