/*
 *   File : account-delete.js
 *   Author URI : https://evoqins.com
 *   Description : account delete modal
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useContext, useState } from "react";
import { View, Text, Modal, TouchableOpacity, Image } from 'react-native';
import Toast from 'react-native-toast-message';

import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import { err } from "react-native-svg";
import { Service } from "../../../Service";
import { AuthContext, toastConfig } from "../../../Navigator/router";

export default function AccountDeleteModal(props) {

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);

    // Function - handling close modal
    const _onClose = () => {
        props.onClose();
    }

    // API - handling delete account
    const _handleDeleteAccount = async () => {
        let is_get = true;
        let api = 'profile/delete-account';
        let params = null;

        try {
            setApiLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', response);

            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'Account removed successfully' });
                setTimeout(() => {
                    signOut();
                }, 1000);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', err);
        }
    }

    return (
        <Modal animationType={'slide'}
            statusBarTranslucent
            transparent
            visible={props.show}
            onRequestClose={() => null}>

            <View style={[Styles.flexOne, Styles.justifyCenter, Styles.paddingHorizontal10, Styles.backgroundColorBlur]}>
                <View style={[Styles.borderRadius16, Styles.padding16, Styles.backgroundColorWhite]}>

                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom12]}>
                        <View style={[Styles.heightWidth40, Styles.center, Styles.borderRadius8, Styles.backgroundColorCarminePink]}>
                            <Icon name={'delete'}
                                size={CONSTANTS.Width24}
                                color={COLORS.WHITE} />
                        </View>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.center, Styles.borderRadius100, Styles.backgroundColorDawnPink]}
                            onPress={() => _onClose()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BALTIC_SEA} />
                        </TouchableOpacity>
                    </View>

                    <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorDarkJungleGreen, Styles.textAlignLeft]}>
                        Do you want to delete account?
                    </Text>

                    <View style={[Styles.marginTop12]}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorDarkJungleGreen, Styles.textAlignLeft]}>
                            You won't able to learn new product info until you login again.
                        </Text>
                    </View>

                    <View style={[Styles.paddingHorizontal8, Styles.marginTop24]}>
                        <PrimaryButton loading={apiLoading}
                            type={1}
                            label={'Delete Account'}
                            buttonStyle={[Styles.marginBottom16]}
                            onPress={_handleDeleteAccount} />

                        <SecondaryButton loading={false}
                            label={'Cancel'}
                            onPress={_onClose} />
                    </View>
                </View>
            </View>

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                swipeable={false}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}