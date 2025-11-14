/* File : Update.js
 * Description : update file
 *  Author URI : https://evoqins.com
 * Integrations : react-native-splash-screen, @react-native-community/netinfo
 * Version : v1.1
*/

import React, { useState, useRef, useEffect } from "react";
import { View, Text, Image, Linking, Platform, AppState } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import SplashScreen from 'react-native-splash-screen';
import NetInfo from '@react-native-community/netinfo';

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { Statusbar } from "../../Components/StatusBar";
import { I18n } from "../../../Navigator/router";

export default function Update(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const appStateRef = useRef(AppState.currentState);

    // useState variables
    const [appState, setAppState] = useState(AppState.currentState);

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

    useEffect(() => {
        SplashScreen.hide();
    }, []);

    // API Function - handle update
    const _update = async () => {
        let android_url = 'https://play.google.com/store/apps/details?id=com.thejotunway';
        let ios_url = 'https://apps.apple.com/us/app/the-jotun-way-app/id6737190345';
        let url = Platform.OS == 'ios' ? ios_url : android_url;

        const supported = await Linking.canOpenURL(url);
        await Linking.openURL(url);
        if (supported) {
            await Linking.openURL(url);
        }
    }

    return (

        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <View style={[Styles.height100, Styles.backgroundColorNavyBlue]} />

            {/* chat container */}
            <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>
                <View style={[Styles.center, Styles.marginTop8]}>
                    <Image source={require('../../../Assets/images/update.gif')}
                        style={[Styles.heightWidth204]}
                        resizeMode={'contain'} />

                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize16, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.marginTopMinus16]}>
                        {I18n.t('update_required')}
                    </Text>

                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorDavyGrey, Styles.marginTop24, Styles.textAlignCenter, Styles.paddingHorizontal16]}>
                        {I18n.t('update_required_desc')}
                    </Text>
                </View>

                {/* update button  */}
                <View style={[Styles.paddingHorizontal16, Styles.paddingTop35]}>
                    <PrimaryButton type={1}
                        label={I18n.t('update_app')}
                        disabled={false}
                        onPress={_update} />
                </View>
            </View>
        </SafeAreaView>
    )
}
