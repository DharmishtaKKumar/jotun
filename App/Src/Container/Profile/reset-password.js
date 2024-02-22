/**
 * File : reset-password.js
 * Description: reset password screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version: 1.1
 */

import React, { useState, useRef, useEffect } from "react";
import { View, Text, StatusBar, ScrollView, FlatList, KeyboardAvoidingView, Platform, Keyboard } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import { PasswordInput } from "../../Components/FormElements";
import { PrimaryButton } from "../../Components/Button";

// password hint data
const PASSWORD_HINT_DATA = [
    'Must be at least 8 characters or longer',
    'Must need one upper-case letter',
    'Must need one lower-case letter',
    'Must one numeric',
    'Must need a special character (e.g. @&$!)',
];

export default function ResetPassword(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // reference variables
    const oldPasswordRef = useRef();
    const newPasswordRef = useRef();
    const confirmNewPasswordRef = useRef();

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [focusId, setFocusId] = useState('');

    // password variables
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
            setOldPasswordError('The old password can not be empty');
            return false;
        } else if (!uppercase_regex.test(oldPassword)) {
            oldPasswordRef.current.focus();
            setOldPasswordError('The old password must be at least one upper-case letter');
            return false;
        } else if (!lowercase_regex.test(oldPassword)) {
            oldPasswordRef.current.focus();
            setOldPasswordError('The old password must be at least one lower-case letter');
            return false;
        } else if (!numeric_regex.test(oldPassword)) {
            oldPasswordRef.current.focus();
            setOldPasswordError('The old password must be at least one numeric');
            return false;
        } else if (!special_character_regex.test(oldPassword)) {
            oldPasswordRef.current.focus();
            setOldPasswordError('The old password must be at least one special character');
            return false;
        } else if (oldPassword.length < 8) {
            oldPasswordRef.current.focus();
            setOldPasswordError('The old password must be at least 8 characters or longer');
            return false;
        } else if (!newPassword) {
            newPasswordRef.current.focus();
            setNewPasswordError('The new password can not be empty');
            return false;
        } else if (!uppercase_regex.test(newPassword)) {
            newPasswordRef.current.focus();
            setNewPasswordError('The new password must be at least one upper-case letter');
            return false;
        } else if (!lowercase_regex.test(newPassword)) {
            newPasswordRef.current.focus();
            setNewPasswordError('The new password must be at least one lower-case letter');
            return false;
        } else if (!numeric_regex.test(newPassword)) {
            newPasswordRef.current.focus();
            setNewPasswordError('The new password must be at least one numeric');
            return false;
        } else if (!special_character_regex.test(newPassword)) {
            newPasswordRef.current.focus();
            setNewPasswordError('The new password must be at least one special character');
            return false;
        } else if (newPassword.length < 8) {
            newPasswordRef.current.focus();
            setNewPasswordError('The new password must be at least 8 characters or longer');
            return false;
        } else if (newPassword != confirmNewPassword) {
            confirmNewPasswordRef.current.focus();
            setConfirmNewPasswordError('The confirm password must be match with new password');
            return false;
        }
        return true;
    };

    // Function - handling primary button
    const _handleContinue = () => {
        setFocusId('');
        let is_valid = _validate();
        if (is_valid == true) {
            Keyboard.dismiss();
            navigation.goBack();
        };
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorLogoBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Reset password'} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                style={[Styles.flexOne, Styles.backgroundColorWhite]}>
                <ScrollView showsVerticalScrollIndicator={false}
                    bounces={false}
                    keyboardShouldPersistTaps={'always'}
                    style={[Styles.flexGrowOne]}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>

                    <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>
                        <View style={[Styles.height32, Styles.backgroundColorPrimary]} />
                    </View>

                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingTop46]}>

                        {/* password input */}
                        <PasswordInput id={'oldPassword'}
                            label={'Enter old password'}
                            placeholder={'Enter old password'}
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

                        {/* password input */}
                        <PasswordInput id={'newPassword'}
                            label={'Enter new password'}
                            placeholder={'Enter new password'}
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

                        {/* password input */}
                        <PasswordInput id={'confirmNewPassword'}
                            label={'Confirm new password'}
                            placeholder={'Re-enter your new password'}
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
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.colorDarkJungleGreen]}>
                                        Password hints
                                    </Text>
                                </View>
                            )}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                                        <View style={[Styles.heightWidth4, Styles.borderRadius100, Styles.backgroundColorDavyGrey, Styles.marginLeft4, Styles.marginRight10]} />
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight14, Styles.colorDavyGrey]}>
                                            {item}
                                        </Text>
                                    </View>

                                )
                            }} />
                    </View>
                </ScrollView>
                <View style={[Styles.padding16]}>
                    <PrimaryButton type={1}
                        label={'Continue'}
                        loading={false}
                        onPress={_handleContinue} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}