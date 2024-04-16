/*
 *   File : drawer.js
 *   Author URI : https://evoqins.com
 *   Description : Drawer screen for the APP
 *   Integrations : react-native-safe-area-context,@react-navigation/drawer
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState, useContext } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDrawerStatus } from '@react-navigation/drawer';


// manual import 
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../../Src/Components/StatusBar';
import { AuthContext } from "../../../Navigator/router";
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import { useSelector } from 'react-redux';

export default function DrawerContent({ navigation }) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // drawer open variable
    const isDrawerOpen = useDrawerStatus() === 'open';

    // useRef variable
    const scrollRef = useRef(null);

    // useState variable
    const [profileData, setProfileData] = useState(Store.getState().Reducer.USER_DATA);

    useEffect(() => {
        // initial get profile data
        _profile();
    }, []);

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
    function _handleNavigation(navigationId) {
        if (navigationId == 'logout') {
            signOut();
        } else {
            if (navigationId == 'profile') {
                navigation.navigate('profile', { tab: 0 });
            } else {
                navigation.navigate(navigationId);
            }
        }
        _closeDrawer();
    }

    // API Function - get profile data
    async function _profile() {
        let get = true;
        let api = "profile/get";
        let params = null;
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setProfileData(response.data);
                Store.dispatch({ type: 'PROFILE', payload: response.data });
            } else {
                console.log('this is api error');
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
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
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary]}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <View style={[Styles.flexOne, Styles.width310]}>

                {/* <View style={[{ height: insets.top }]} /> */}
                <View style={[Styles.row, Styles.spaceBetween, Styles.backgroundColorPrimary, Styles.padding24]}>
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
                                <Text style={[Styles.playfairDisplayBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorWhite]}>
                                    {profileData.name}
                                </Text>
                                {
                                    profileData.email != null && (
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorGreyNickel, Styles.marginTop4]}>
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
                    // contentContainerStyle={[Styles.flexOne]}
                    ref={scrollRef}>

                    <View style={[Styles.flexOne, Styles.column, Styles.spaceBetween, Styles.marginTop16]}>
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
                            <DrawerItem label={'Training'}    //? commented for production
                                navigationId={'learn'}
                                icon={'up-skill'} />

                            {/* my points */}
                            <DrawerItem label={'My points'}
                                navigationId={'my-points'}
                                icon={'cup'} />

                            {/* Favourites */}
                            {/* <DrawerItem label={'Favourites '}
                                navigationId={'favorites'}
                                icon={'favorites'} /> */}

                            {/* Sales performance */}
                            <DrawerItem label={'Sales performance '}
                                navigationId={'sales-performance'}
                                icon={'sales'} />

                            {/* Jotun news  */}
                            <DrawerItem label={'News'}
                                navigationId={'news-listing'}
                                icon={'jotun-news'} />

                            {/* Rewards  */}
                            <DrawerItem label={'Rewards'}
                                navigationId={'coupons-redemptions'}
                                icon={'redemption'} />

                            {/* Settings  */}
                            <DrawerItem label={'Settings'}
                                navigationId={'settings'}
                                icon={'setting'} />

                            {/* Support  */}
                            {/* <DrawerItem label={'Support'}
                                navigationId={'support'}
                                icon={'support'} /> */}
                        </View>

                        <View style={[Styles.marginTop32]}>
                            {/* About us */}
                            <DrawerItem label={'FAQ'}
                                navigationId={'faq'}
                                icon={'faq'} />

                            {/* Support  */}
                            <DrawerItem label={'Logout account'}
                                navigationId={'logout'}
                                icon={'logout'} />
                        </View>
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    )
}
