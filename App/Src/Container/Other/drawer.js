/*
 *   File : drawer.js
 *   Author URI : https://evoqins.com
 *   Description : Drawer screen for the APP
 *   Integrations :
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState, useContext } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StatusBar, } from 'react-native';
import { SafeAreaView,useSafeAreaInsets} from 'react-native-safe-area-context';
import { useDrawerStatus } from '@react-navigation/drawer';

// manual import 
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../../Src/Components/StatusBar';
import { AuthContext } from "../../../Navigator/route";

export default function DrawerContent({ navigation }) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // drawer open variable
    const isDrawerOpen = useDrawerStatus() === 'open';

    // useRef variable
    const scrollRef = useRef(null);


    // scroll to top
    useEffect(() => {
        if (isDrawerOpen) {
            scrollRef.current.scrollTo({
                x: 0,
                y: 0, // Required
                animated: true
            });
        }
    }, [isDrawerOpen]);

    // close drawer
    function _closeDrawer() {
        navigation.closeDrawer();
    }

    // handle navigation 
    function _handleNavigation(navigationId) {
        if (navigationId == 'logout') {
            signOut();
        } else {
            if (navigationId == 'profile') {
                navigation.navigate('profile', { tab: 0 });
            } else if (navigationId == 'myPoints') {
                navigation.navigate('profile', { tab: 1 });
            } else {
                navigation.navigate(navigationId);
            }
        }
        _closeDrawer();
    }


    // drawer item
    function DrawerItem(props) {
        return (
            <View style={[Styles.paddingHorizontal12, Styles.paddingVertical10, Styles.marginBottom8]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.row, Styles.alignItemsCenter]}
                    onPress={() => _handleNavigation(props.navigationId)}>
                    {/* icon */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginLeft24]}>
                        <Icon name={props.icon}
                            size={CONSTANTS.Width20}
                            color={(props.navigationId == 'logout') ? COLORS.LOGO_RED : COLORS.BLACK} />

                        {/* label */}
                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.marginLeft12, (props.navigationId == 'logout') ? Styles.colorLogoRed : Styles.colorBlack]}>
                            {props.label}
                        </Text>
                    </View>

                </TouchableOpacity>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.center,{ paddingTop: -insets.top, paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset} >

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <ScrollView bounces={false}
                overScrollMode={'never'}
                showsVerticalScrollIndicator={false}
                style={[Styles.flexOne, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                ref={scrollRef}>
                <View style={[Styles.flexOne, Styles.width310]}>

                    <View style={[{ height: insets.top }, Styles.backgroundColorPrimary]} />

                    <View style={[Styles.row, Styles.spaceBetween, Styles.backgroundColorPrimary, Styles.padding24, Styles.marginBottom16]}>

                        <View style={[Styles.row, Styles.alignContentCenter]}>
                            {/* user profile image */}
                            <View style={[Styles.heightWidth48, Styles.borderRadius8, Styles.backgroundColorWhite, Styles.overFlow]}>
                                <Image source={require('../../../Assets/images/user-profile.png')}
                                    resizeMode={'contain'}
                                    style={[Styles.fullHeight, Styles.fullWidth]} />
                            </View>

                            {/* user name and email id */}
                            <View style={[Styles.marginLeft12]}>
                                <Text style={[Styles.playfairDisplayBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorWhite]}>
                                    John Felix Anthony
                                </Text>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorGreyNickel, Styles.marginTop4]}>
                                    felixanthonyjohn@gmail.com
                                </Text>
                            </View>

                        </View>


                        {/* close drawer button */}
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.position, Styles.top8, Styles.right8]}
                            onPress={_closeDrawer} >
                            <Icon name={'close'}
                                color={COLORS.WHITE}
                                style={[Styles.fontSize24]} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.flexOne, Styles.column, Styles.spaceBetween]}>
                        <View>
                            {/* home */}
                            <DrawerItem label={'Home'}
                                navigationId={'home'}
                                icon={'home'} />

                            {/* profile */}
                            <DrawerItem label={'Profile'}
                                navigationId={'profile'}
                                icon={'profile'} />

                            {/* learn with us */}
                            <DrawerItem label={'Learn with us'}    //? commented for production
                                navigationId={'learn'}
                                icon={'learn-with-us'} />

                            {/* my points */}
                            <DrawerItem label={'My points'}
                                navigationId={'myPoints'}
                                icon={'cup'} />

                            {/* Favorites */}
                            <DrawerItem label={'Favorites '}
                                navigationId={'favorites'}
                                icon={'favorites'} />

                            {/* Sales performance */}
                            <DrawerItem label={'Sales performance '}
                                navigationId={'sales-performance'}
                                icon={'sales'} />

                            {/* Jotun news  */}
                            <DrawerItem label={'Jotun news'}
                                navigationId={'news-listing'}
                                icon={'jotun-news'} />

                            {/* Redemption  */}
                            <DrawerItem label={'Redemption'}
                                navigationId={'coupons-redemptions'}
                                icon={'redemption'} />

                            {/* Settings  */}
                            <DrawerItem label={'Settings'}
                                navigationId={'settings'}
                                icon={'setting'} />

                            {/* Support  */}
                            <DrawerItem label={'Support'}
                                navigationId={'support'}
                                icon={'support'} />

                        </View>


                        <View style={[Styles.marginTop32]}>
                            {/* About us */}
                            <DrawerItem label={'FAQ'}
                                navigationId={'faq'}
                                icon={'faq'} />

                            {/* Support  */}
                            <DrawerItem label={'Logout Account'}
                                navigationId={'logout'}
                                icon={'logout'} />
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView >
    )
}
