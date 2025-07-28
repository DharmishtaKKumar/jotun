/* File : invoice-sales-quantity.js
 * Description : invoice sales quantity page
 *  Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
*/

import React, { useState, useRef, useEffect } from "react";
import { View, Text, Image, Linking, Platform, AppState } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import SplashScreen from 'react-native-splash-screen';
import NetInfo from '@react-native-community/netinfo';

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { Statusbar } from "../../Components/StatusBar";
import { I18n } from "../../../Navigator/router";
import { CustomNavigation } from "../../Components/Other";
import { TouchableOpacity } from "react-native";

export default function InvoiceSalesQuantity(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // Function - handling scan and upload
    const _handleScanUpload = (type) => {
        navigation.navigate('scan-upload-invoice', { type });
    }

    return (

        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <CustomNavigation title={'Scan Invoice'} />

            <View style={[Styles.height40, Styles.backgroundColorPrimary]} />

            <View style={[Styles.flexOne, Styles.padding16, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>

            </View>
        </SafeAreaView>
    )
}
