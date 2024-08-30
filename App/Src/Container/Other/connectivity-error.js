/* File : connectivity-error.js
 * Description : internet connection file
 *  Author URI : https://evoqins.com
 * Integrations :react-native-community/netinfo,@react-navigation/native,react-native-safe-area-context,react-native-orientation-locker,
 *               react-native-encrypted-storage
 * Version : v1.1
*/

import React, { useState, useEffect, useContext } from "react";
import { View, Text, Image, BackHandler } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Orientation from 'react-native-orientation-locker';
import EncryptedStorage from 'react-native-encrypted-storage';

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { _checkAppUpdateStatus, _profile } from "../../../Helper/api";
import { AuthContext } from "../../../Navigator/router";
import { Store } from "../../../Store";

export default function ConnectivityError(props) {

    // navigation variable
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signIn, verifyAccount, appUpdate, login } = useContext(AuthContext);

    // useState variable
    const [loading, setLoading] = useState(false);
    const [isNetwork, setIsNetwork] = useState(null);
    const [isAvailable, setIsAvailable] = useState(false);
    // const [type, setType] = useState(props.route.params.type);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            if (state.isInternetReachable == true) {
                setIsNetwork(state.isConnected);
            }
        });
        return () => unsubscribe();

    }, [isAvailable]);

    useEffect(() => {
        if (isNetwork == true) {
            _handleNavigation();
        }
    }, [isNetwork]);

    useEffect(() => {
        Orientation.lockToPortrait();   // lock App orientation to portrait mode 
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            return true;
        });
        return () => backHandler.remove();
    }, []);

    // handle try again navigation 
    async function _handleNavigation() {

        // Flow - checking for app update status (user may be logged in or not)
        let update_status = await _checkAppUpdateStatus();
        console.log('update_status |', update_status);
        if (update_status == true) {
            navigation.popToTop();
            appUpdate();                        // if app update is there, then going to app update screen
            return;
        }

        let user_token = await EncryptedStorage.getItem('@ACCESS_TOKEN');
        // console.log('user_token |', user_token);
        if (user_token == null || user_token == undefined) {

            // Flow - user not logged in
            navigation.popToTop();
        } else {

            // Flow - user logged in and getting profile data
            let profile_data = await _profile(user_token);
            navigation.popToTop();
            console.log('profile_data |', profile_data);

            if (profile_data.status_code == 200) {
                Store.dispatch({ type: 'SIGN_IN', payload: user_token });
                if (profile_data.data.approval_status == "APPROVED") {
                    signIn();                       // user account approve by admin
                } else {
                    verifyAccount();                // user account not verify by admin
                }
            } else {
                login();                            // if unable to get the user data, then going back to login screen
            }
        }
    }

    return (

        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />
            <View style={[Styles.center, Styles.paddingTop16]}>
                <Image source={require('../../../Assets/images/logo.png')}
                    style={[Styles.width100, Styles.height30]}
                    resizeMode={'contain'} />

            </View>



            <View style={[Styles.height95, Styles.backgroundColorPrimary]} />

            {/* chat container */}
            <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>
                <View style={[Styles.center, Styles.marginTop24]}>
                    <Image source={require('../../../Assets/images/no-internet.png')}
                        style={[Styles.heightWidth72]}
                        resizeMode={'contain'} />

                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.padding16, Styles.width236, Styles.textAlignCenter]}>
                        No internet, please check your connection
                    </Text>

                    <Text style={[Styles.width296, Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDavyGrey, Styles.marginTop32, Styles.textAlignCenter]}>
                        Ensure your device's Wi-Fi or mobile data is turned on and properly connected.
                    </Text>

                </View>
            </View>
        </SafeAreaView >
    )
}
