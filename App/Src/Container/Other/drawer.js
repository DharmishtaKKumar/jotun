/*
 *   File : drawer.js
 *   Author URI : https://evoqins.com
 *   Description : Drawer screen for the APP
 *   Integrations : react-native-safe-area-context,@react-navigation/drawer, react-native-config
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState, useContext } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Linking, I18nManager, AppState } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDrawerStatus } from '@react-navigation/drawer';
import { useSelector } from 'react-redux';
import Config from 'react-native-config';

// manual import 
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../../Src/Components/StatusBar';
import { AuthContext, I18n } from "../../../Navigator/router";
import { Store } from '../../../Store';
import { navigationRef } from "../../../Helper/converter";
import { _unreadMessages } from '../../../Helper/api';
import { isVoucherEnabled } from '../../../Helper/country';

export default function DrawerContent({ navigation }) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // drawer open variable
    const isDrawerOpen = useDrawerStatus() === 'open';

    // useRef variable
    const scrollRef = useRef(null);
    const appStateRef = useRef(AppState.currentState);  
      const backgroundRef = useRef(0);

    // re-render when the OCR/voucher capability list loads (drives rewards visibility)
    useSelector(state => state.Reducer.OCR_COUNTRIES);

    // useState variable
    const [appState, setAppState] = useState(AppState.currentState);
    const [backgroundCounter, setBackgroundCounter] = useState(0);
    const [profileData, setProfileData] = useState(Store.getState().Reducer.USER_DATA);

        // app state listener
    useEffect(() => {
        const subscription = AppState.addEventListener('change', (nextAppState) => {
            appStateRef.current = nextAppState;
            setAppState(appStateRef.current);
        });
        return () => {
            subscription.remove();
        };
    }, []);

        useEffect(() => {
        if (appState == 'background') {
            backgroundRef.current = backgroundCounter + 1;
        } else if (appState == 'active' && backgroundRef.current > backgroundCounter) {
            console.log('counters |', backgroundRef.current, backgroundCounter)
            setBackgroundCounter(backgroundRef.current);
            let focused_screen = navigationRef?.getCurrentRoute()?.name;
            if (focused_screen != 'chat') {
                _unreadMessages(null);
            }
        }
    }, [appState]);

        // scroll to top
    useEffect(() => {
        if (isDrawerOpen) {
            scrollRef.current.scrollTo({
                x: 0,
                y: 0, // Required
                animated: true
            });
            setProfileData(Store.getState().Reducer.USER_DATA);
        }

    }, [isDrawerOpen]);

    // close drawer
    function _closeDrawer() {
        navigation.closeDrawer();
    }

    // handle navigation 
    async function _handleNavigation(navigationId, is_link) {
        if (navigationId == 'logout') {
            signOut();
        } else {
            if (navigationId == 'profile') {
                navigation.navigate('profile', { tab: 0 });
            } else if (is_link == true) {
                await Linking.openURL(navigationId);
            } else {
                navigation.navigate(navigationId);
            }
        }
        _closeDrawer();
    }

    // Function - handle profile navigation 
    function _handleProfile() {
        navigation.navigate('profile');
    }

    // drawer item
    function DrawerItem(props) {
        return (
            <View style={[Styles.paddingHorizontal12, Styles.paddingVertical10, Styles.marginBottom8]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.row, Styles.alignItemsCenter]}
                    onPress={() => _handleNavigation(props.navigationId, props.link)}>
                    {/* icon */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginLeft24]}>
                        {
                            props.icon != null && (
                                <Icon name={props.icon}
                                    size={CONSTANTS.Width20}
                                    color={(props.navigationId == 'logout') ? COLORS.LOGO_RED : COLORS.BLACK}
                                    style={[Styles.marginRight12, (props.navigationId == 'logout' && I18nManager.isRTL) && [Styles.transForm180]]} />
                            )
                        }

                        {/* label */}
                        <Text style={[Styles.notoSansRegular, Styles.height20,Styles.width304, Styles.fontSize14, Styles.lineHeight20, (props.navigationId == 'logout') ? Styles.colorLogoRed : Styles.colorBlack]}>
                            {props.label}
                        </Text>
                    </View>

                </TouchableOpacity>
            </View>
        )
    }

    return (
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}>
<SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
            edges={['top']}
            forceInset={CONSTANTS.forceInset}>
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <View style={[Styles.flexOne, Styles.width310]}>

                {/* <View style={[{ height: insets.top }]} /> */}
                <View style={[Styles.row, Styles.spaceBetween, Styles.backgroundColorNavyBlue, Styles.padding24]}>
                    <View style={[Styles.row, Styles.alignContentCenter]}>
                        {/* user profile image */}
                        <View style={[Styles.heightWidth48, Styles.borderRadius8, Styles.backgroundColorWhite, Styles.overFlow]}>
                            <Image source={{ uri: profileData.profile_pic }}
                                resizeMode={'cover'}
                                style={[Styles.fullHeight, Styles.fullWidth]} />
                        </View>

                        {/* user name and email id */}
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleProfile}>
                            <View style={[Styles.marginLeft12, Styles.width203]}>
                                <Text style={[Styles.playfairDisplayBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorWhite, Styles.textAlignLeft]}>
                                    {profileData.name}
                                </Text>
                                {
                                    profileData.email != null && (
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorGreyNickel, Styles.marginTop4]}>
                                            {profileData.email}
                                        </Text>
                                    )
                                }
                            </View>
                        </TouchableOpacity>
                    </View>

                    {/* close drawer button */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.position, Styles.top8, Styles.right8]}
                        onPress={_closeDrawer}>
                        <Icon name={'close'}
                            color={COLORS.WHITE}
                            style={[Styles.fontSize24]} />
                    </TouchableOpacity>
                </View>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    showsVerticalScrollIndicator={false}
                    style={[Styles.flexOne, Styles.backgroundColorWhite]}
                    ref={scrollRef}>

                    <View style={[Styles.flexOne, Styles.column, Styles.spaceBetween, Styles.marginTop16]}>
                        <View>
                            {/* home */}
                            <DrawerItem label={I18n.t('home')}
                                navigationId={'home'}
                                icon={'home'} />

                            {/* profile */}
                            <DrawerItem label={I18n.t('profile')}
                                navigationId={'profile'}
                                icon={'profile'} />

                            {/* learn with us */}
                            <DrawerItem label={I18n.t('training')}    //? commented for production
                                navigationId={'learn'}
                                icon={'up-skill'} />

                            {/* product catalogue */}
                            <DrawerItem label={I18n.t('product_catalogue')}
                                navigationId={'product-catalogue-listing'}
                                icon={'trio-shape'} />

                            {/* my points */}
                            <DrawerItem label={I18n.t('my_points')}
                                navigationId={'my-points'}
                                icon={'cup'} />

                                  {/* Favourites */}
                            <DrawerItem label={I18n.t('favorites')}
                                navigationId={'favorites'}
                                icon={'favorites'} />

                            {/* Sales performance */}
                            <DrawerItem label={I18n.t('sales_performance')}
                                navigationId={'sales-performance'}
                                icon={'sales'} />

                            {/* Jotun news  */}
                            <DrawerItem label={I18n.t('news')}
                                navigationId={'news-listing'}
                                icon={'jotun-news'} />

                            <DrawerItem label={I18n.t('competition')}
                                navigationId={'competition-list'}
                                icon={'competitions'} />

                            {/* Rewards  */}
                            {
                                !isVoucherEnabled(profileData?.country_id) &&
                                <DrawerItem label={I18n.t('rewards')}
                                    navigationId={'coupons-listing'}
                                    icon={'redemption'} />
                            }

                               {/* {
                                // (profileData?.country_id != 1) &&
                                <DrawerItem label={I18n.t('gift')}
                                    navigationId={'reward-redeem'}
                                    icon={'redemption'} />
                            } */}

                            {/* Rewards  */}
                            {
                                isVoucherEnabled(profileData?.country_id) &&
                                <DrawerItem label={I18n.t('rewards')}
                                    navigationId={'coupons-redemptions'}
                                    icon={'redemption'} />
                            }

                            {/* Settings  */}
                            <DrawerItem label={I18n.t('settings')}
                                navigationId={'settings'}
                                icon={'setting'} />

                                     <DrawerItem label={I18n.t('faq')}
                                navigationId={'faq'}
                                icon={'faq'} />

                        </View>

                        <View style={[Styles.marginTop32]}>

                            {/* terms and conditions */}
                            {/* <DrawerItem label={I18n.t('terms_and_conditions')}
                                navigationId={Config.TERMS_AND_CONDITIONS}
                                link={true}
                                icon={null} /> */}

                            {/* privacy policy */}
                            {/* <DrawerItem label={I18n.t('privacy_policy')}
                                navigationId={Config.PRIVACY_POLICY}
                                link={true}
                                icon={null} /> */}

                            {/* faq */}
                       

                            {/* Support  */}
                            <DrawerItem label={I18n.t('logout_account')}
                                navigationId={'logout'}
                                icon={'logout'} />
                        </View>
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    )
}
