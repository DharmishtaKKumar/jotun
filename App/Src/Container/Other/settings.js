/**
 * File : settings.js
 * Description: settings screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context,react-native-onesignal
 * Version: 1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity, Image, I18nManager } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { OneSignal } from 'react-native-onesignal';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import { I18n } from "../../../Navigator/router";
import { AccountDeleteModal } from "../../Components/Modal";

export default function Settings(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [notification, setNotification] = useState(false);
    const [deleteAccountModalVisible, setDeleteAccountModalVisible] = useState(false);
    const [hasPermission, setHasPermission] = useState(false);

    // initial get notification status
    useEffect(() => {
        _getNotificationStatus();
    }, []);

    async function _getNotificationStatus() {
        try {
            const permission = await OneSignal.Notifications.hasPermission();

            const subscribed = OneSignal.User.pushSubscription.getOptedIn();
            setHasPermission(permission);
            setNotification(subscribed);

        } catch (e) {
            console.log("Error getting notification permission:", e);
        }
    }

    useEffect(() => {
        // Check permission on first load
        fetchPermissionStatus();
    }, []);


    const fetchPermissionStatus = async () => {
        try {
            const permission = await OneSignal.Notifications.hasPermission();

            setHasPermission(permission);
        } catch (e) {
            console.log('Error checking permission:', e);
        }
    };


    // Function - handling notifications switch
    const _handleNotifications = async () => {

        // if (notification == true) {
        //     OneSignal.User.pushSubscription.optOut();
        //     setNotification(false);
        // } else {
        //     OneSignal.User.pushSubscription.optIn();
        //     setNotification(true);
        // }
        try {
            if (notification) {
                // Turn OFF notifications
                OneSignal.User.pushSubscription.optOut();
                setNotification(false);
            }
            if (!hasPermission) {
                const permission = await OneSignal.Notifications.requestPermission(true);

                if (!permission) {
                    console.log("User denied notification permission");
                    return;
                }

                setHasPermission(true);
            }
        } catch (error) {
            console.log("Error toggling notifications:", error);
        }
    }

    // Function - handling navigation
    const _handleNavigation = () => {
        navigation.navigate('reset-password');
    }

    // Function - toggling account deletion modal
    const _toggleDeleteModal = (status) => {
        setDeleteAccountModalVisible(status);
    }

    const _handleAppLang = () => {
        navigation.navigate('app-language');
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={I18n.t('settings')} back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
                </View>

                <View style={[Styles.flexOne, Styles.backgroundColorCultured, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>

                    <View style={[Styles.paddingVertical16, Styles.paddingHorizontal12, Styles.borderRadius16, Styles.backgroundColorWhite]}>

                        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                            <View style={[Styles.rowCenter]}>
                                <View style={[Styles.heightWidth36, Styles.center, Styles.borderRadius8, Styles.backgroundColorIsabelline, Styles.marginRight16]}>
                                    <Icon name={'notifications'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.BALTIC_SEA} />
                                </View>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen]}>
                                    {I18n.t('notifications')}
                                </Text>
                            </View>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handleNotifications(notification)}>
                                <Image source={notification == true ? require('../../../Assets/images/switch-on.png') : require('../../../Assets/images/switch-off.png')}
                                    style={[Styles.height24, Styles.Width36]}
                                    resizeMode={'contain'} />
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}
                            onPress={() => _handleNavigation()}>
                            <View style={[Styles.rowCenter]}>
                                <View style={[Styles.heightWidth36, Styles.center, Styles.borderRadius8, Styles.backgroundColorIsabelline, Styles.marginRight16]}>
                                    <Icon name={'password-key'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.BALTIC_SEA} />
                                </View>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen]}>
                                    {I18n.t('change_password')}
                                </Text>
                            </View>

                            <Icon name={'arrow'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BALTIC_SEA}
                                style={[!I18nManager.isRTL && Styles.transForm180]} />
                        </TouchableOpacity>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}
                            onPress={() => _handleAppLang()}>
                            <View style={[Styles.rowCenter]}>
                                <View style={[Styles.heightWidth36, Styles.center, Styles.borderRadius8, Styles.backgroundColorIsabelline, Styles.marginRight16]}>
                                    <Icon name={'language-app-transalate'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.BALTIC_SEA} />
                                </View>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen]}>
                                    {I18n.t('app_language')}
                                </Text>
                            </View>

                            <Icon name={'arrow'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BALTIC_SEA}
                                style={[!I18nManager.isRTL && Styles.transForm180]} />
                        </TouchableOpacity>

                        {/* account delete section */}
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.rowCenter, Styles.spaceBetween]}
                            onPress={() => _toggleDeleteModal(true)}>
                            <View style={[Styles.rowCenter]}>
                                <View style={[Styles.heightWidth36, Styles.center, Styles.borderRadius8, Styles.backgroundColorIsabelline, Styles.marginRight16]}>
                                    <Icon name={'cross-delete'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.BALTIC_SEA} />
                                </View>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen]}>
                                    {I18n.t('delete_account')}
                                </Text>
                            </View>

                            <Icon name={'arrow'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BALTIC_SEA}
                                style={[!I18nManager.isRTL && Styles.transForm180]} />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            {/* account delete modal */}
            {
                (deleteAccountModalVisible == true) && (
                    <AccountDeleteModal show={deleteAccountModalVisible}
                        onClose={() => _toggleDeleteModal(false)} />
                )
            }
        </SafeAreaView>
    )
}