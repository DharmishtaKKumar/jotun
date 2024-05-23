/**
 * File : settings.js
 * Description: settings screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context,react-native-onesignal
 * Version: 1.1
 */

import React, { useState, useRef, useEffect, Fragment } from "react";
import { View, Text, ScrollView, TouchableOpacity, Image, PanResponder, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { OneSignal } from 'react-native-onesignal';
import Orientation from 'react-native-orientation-locker';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";

export default function Settings(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [notification, setNotification] = useState(false);


    useEffect(() => {
        _getNotificationStatus();
    }, []);

    async function _getNotificationStatus() {
        let permission = await OneSignal.User.pushSubscription.getOptedInAsync();
        console.log('permission ::=>', permission);
        setNotification(permission);
    }


    // Function - handling notifications switch
    const _handleNotifications = () => {
        if (notification == true) {
            OneSignal.User.pushSubscription.optOut();
            setNotification(false);
        } else {
            OneSignal.User.pushSubscription.optIn();
            setNotification(true);
        }
    }

    // Function - handling navigation
    const _handleNavigation = () => {
        navigation.navigate('reset-password');
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Settings'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorPrimary]} />
                </View>
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>

                    <View style={[Styles.paddingVertical16, Styles.paddingHorizontal12, Styles.borderRadius16, Styles.backgroundColorSpringWood]}>

                        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                            <View style={[Styles.rowCenter]}>
                                <View style={[Styles.heightWidth36, Styles.center, Styles.borderRadius8, Styles.backgroundColorFog, Styles.marginRight16]}>
                                    <Icon name={'notifications'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.BALTIC_SEA} />
                                </View>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen]}>
                                    Notifications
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
                            style={[Styles.rowCenter, Styles.spaceBetween]}
                            onPress={() => _handleNavigation()}>
                            <View style={[Styles.rowCenter]}>
                                <View style={[Styles.heightWidth36, Styles.center, Styles.borderRadius8, Styles.backgroundColorFog, Styles.marginRight16]}>
                                    <Icon name={'security-safe'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.BALTIC_SEA} />
                                </View>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen]}>
                                    Change password
                                </Text>
                            </View>

                            <Icon name={'arrow'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BALTIC_SEA}
                                style={[Styles.transForm180]} />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}