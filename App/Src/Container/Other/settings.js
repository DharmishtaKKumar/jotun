/**
 * File : settings.js
 * Description: settings screen
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version: 1.1
 */

import React, { useState } from "react";
import { View, Text, SafeAreaView, StatusBar, ScrollView, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";

export default function Settings(props) {
    
    // navigation variable
    const navigation = useNavigation();
    
    // useState variables
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    
    // Function - handling notifications switch
    const _handleNotifications = () => {
        setNotificationsEnabled(!notificationsEnabled);
    }
    
    // Function - handling navigation
    const _handleNavigation = () => {
        navigation.navigate('reset-password');
    }
    
    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} />
            <CustomNavigation title={'Settings'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height48, Styles.backgroundColorPrimary]} />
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
                                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                    Notifications
                                </Text>
                            </View>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}       // TODO: needs to update the switch-off image
                                onPress={() => _handleNotifications()}>
                                <Image source={notificationsEnabled == true ? require('../../../Assets/images/switch-on.png') : require('../../../Assets/images/switch-on.png')}
                                    style={[Styles.height24, Styles.Width36]}
                                    resizeMode={'contain'} />
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.rowCenter, Styles.spaceBetween]}
                            onPress={() => _handleNavigation('reset-password')}>
                            <View style={[Styles.rowCenter]}>
                                <View style={[Styles.heightWidth36, Styles.center, Styles.borderRadius8, Styles.backgroundColorFog, Styles.marginRight16]}>
                                    <Icon name={'security-safe'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.BALTIC_SEA} />
                                </View>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                    Reset password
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