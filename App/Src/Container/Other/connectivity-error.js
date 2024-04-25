/* File : connectivity-error.js
 * Description : internet connection file
 *  Author URI : https://evoqins.com
 * Integrations :react-native-community/netinfo
 * Version : v1.1
*/

import React, { useState, useEffect, useContext } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, Image, BackHandler } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Orientation from 'react-native-orientation-locker';

// manual import
import { AuthContext } from "../../../Navigator/router";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { Statusbar } from "../../Components/StatusBar";

export default function ConnectivityError(props) {

    // navigation variable
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    // context variable
    const { unlock, signOut } = useContext(AuthContext);

    // useState variable
    const [loading, setLoading] = useState(false);
    const [isNetwork, setIsNetwork] = useState(null);
    const [isAvailable, setIsAvailable] = useState(false);
    // const [type, setType] = useState(props.route.params.type);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            if (state.isInternetReachable) {
                console.log('state connected ::=>', state.isConnected);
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

    // handle try again
    function _tryAgain() {
        setLoading(true);
        setIsAvailable(!isAvailable);
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

    // handle try again navigation 
    function _handleNavigation() {
        navigation.popToTop();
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

                    <Text style={[Styles.width296,Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDavyGrey, Styles.marginTop32, Styles.textAlignCenter]}>
                        Ensure your device's Wi-Fi or mobile data is turned on and properly connected.
                    </Text>

                </View>
            </View>
        </SafeAreaView >
    )
}
