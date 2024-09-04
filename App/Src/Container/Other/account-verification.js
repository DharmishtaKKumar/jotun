/* File : account-verification.js
 * Description : internet connection file
 *  Author URI : https://evoqins.com
 * Integrations : react-native-safe-area-context,react-native-splash-screen, @react-native-community/netinfo
 * Version : v1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, ImageBackground, Image, Linking, TouchableOpacity, ScrollView, AppState } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import SplashScreen from 'react-native-splash-screen';
import NetInfo from '@react-native-community/netinfo';
import { useNavigation } from "@react-navigation/native";

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import Statusbar from "../../Components/StatusBar/status-bar";
import { Store } from "../../../Store";
import { I18n } from "../../../Navigator/router";

export default function AccountVerification(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const appStateRef = useRef(AppState.currentState);

    // useState variables
    const [appState, setAppState] = useState(AppState.currentState);
    const [image, setImage] = useState('');
    const [title, setTitle] = useState('');
    const [subTitle, setSubTitle] = useState('');
    const [userStatus, setUserStatus] = useState('');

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

    // net-info listener
    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            // console.log('state of internet :::=>',state.isInternetReachable, appState);
            if (state.isInternetReachable == false && appState == 'active') {
                navigation.navigate('connectivity-error');
            }
        });
        return unsubscribe;
    }, [appState]);

    // initial hide splash screen
    useEffect(() => {
        SplashScreen.hide();
        let user_data = Store.getState().Reducer.USER_DATA;
        setUserStatus(user_data.approval_status);
    }, []);

    // initial set data
    useEffect(() => {
        switch (userStatus) {
            case "PENDING":
                setImage(require('../../../Assets/images/sand-timer.png'));
                setTitle(I18n.t('pending_approval'));
                setSubTitle(I18n.t('pending_approval_desc'));
                break;
            default:
                setImage(require('../../../Assets/images/calender.png'));
                setTitle(I18n.t('account_on_hold'));
                setSubTitle(I18n.t('account_hold_desc'));
                break;
        }
        console.log('user status ::=>', userStatus);
    }, [userStatus]);

    // Function - handle connection
    function _handleConnect() {
        Linking.openURL('mailto:jotunconnects@gmail.com');
    }

    return (
        <SafeAreaView style={[Styles.flexOne, { paddingTop: -insets.top, paddingBottom: -insets.bottom }]}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <View style={[Styles.flexOne]}>
                <ScrollView showsVerticalScrollIndicator={false}
                    bounces={false}
                    keyboardShouldPersistTaps={'always'}
                    style={[Styles.fullHeight]}
                    contentContainerStyle={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
                    overScrollMode={'never'}>

                    {/* background image */}
                    <ImageBackground source={require('../../../Assets/images/home-bg.png')}
                        style={[Styles.fullWidth]}
                        imageStyle={[Styles.padding16]}>

                        <View style={[Styles.paddingTop48]}>
                            <Image source={require('../../../Assets/images/logo.png')}
                                style={[Styles.width100, Styles.height30, Styles.alignSelfCenter]}
                                resizeMode={'contain'} />
                        </View>

                        <View style={[Styles.alignSelfCenter, Styles.paddingTop40, Styles.paddingBottom12]}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight28, Styles.playfairDisplaySemiBold, Styles.colorWhite]}>
                                {title}
                            </Text>
                        </View>

                        <View style={[Styles.marginBottom32]} />

                    </ImageBackground>

                    <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.justifyCenter, Styles.paddingTop24]}>

                        <Image source={image}
                            style={[Styles.heightWidth72, Styles.alignSelfCenter]}
                            resizeMode="contain" />

                        <View style={[Styles.paddingTop16, Styles.paddingHorizontal50, Styles.alignSelfCenter,]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight18, Styles.playfairDisplaySemiBold, Styles.colorBlack, Styles.textAlignCenter]}>
                                {subTitle}
                            </Text>

                            <View style={[Styles.paddingTop32]}>
                                <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorDavyGrey, Styles.textAlignCenter]}>
                                    {I18n.t('contact_us_for_moreinfo')}
                                </Text>
                                {/* <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={_handleConnect}>
                                    <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorDavyGrey, Styles.textAlignCenter]}>
                                        jotunconnects@gmail.com
                                    </Text>
                                </TouchableOpacity> */}
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    )
}