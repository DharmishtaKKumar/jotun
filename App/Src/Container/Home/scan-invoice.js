/* File : scan-invoice.js
 * Description : invoice scaning page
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

export default function ScanInvoice(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // Function - handling scan and upload
    const _handleScanUpload = (type) => {
        navigation.navigate('scan-upload-invoice', { type });
    }

    return (

        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <CustomNavigation title={'Scan Invoice'} back_navigation={true} />

            <View style={[Styles.height40, Styles.backgroundColorNavyBlue]} />

            <View style={[Styles.flexOne, Styles.spaceBetween, Styles.padding16, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>
                <View>
                    <View style={[Styles.marginBottom24, Styles.padding16, Styles.borderRadius8, Styles.borderWidth2, Styles.row, Styles.alignItemsFlexStart, { backgroundColor: '#F3F4ED', borderColor: '#FBE6B3' }]}>
                        <Icon name={'award-start'}
                            color={COLORS.CHROME_YELLOW}
                            size={CONSTANTS.Width16}
                            style={[Styles.marginRight8]} />

                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, { color: '#202020' }]}>
                            Scan invoices and earn points based on the sale.
                        </Text>
                    </View>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleScanUpload(1)}
                        style={[Styles.center, Styles.fullWidth, Styles.height210, Styles.borderRadius8, Styles.borderWidth2, Styles.borderDash, Styles.marginBottom16, { borderColor: COLORS.CHROME_YELLOW }]}>
                        <Icon name={'doc-scan'}
                            size={CONSTANTS.Width40}
                            color={COLORS.CHROME_YELLOW}
                            styl={[Styles.marginBottom8]} />

                        <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, { color: COLORS.CHROME_YELLOW }]}>
                            Tap to scan invoices
                        </Text>
                    </TouchableOpacity>

                    <View style={[Styles.rowCenter, Styles.marginBottom12]}>
                        <View style={[Styles.flexOne, Styles.height1, { backgroundColor: COLORS.PLATINUM }]} />
                        <Text style={[Styles.marginHorizontal16, Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, { color: '#B3B3B3' }]}>
                            OR
                        </Text>
                        <View style={[Styles.flexOne, Styles.height1, { backgroundColor: COLORS.PLATINUM }]} />
                    </View>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleScanUpload(2)}
                        style={[Styles.rowCenter, Styles.alignSelfCenter, Styles.paddingHorizontal24, Styles.paddingVertical10, Styles.borderRadius4, Styles.borderWidth2, Styles.borderDash, { borderColor: '#CCCCCC' }]}>
                        <Icon name={'upload'}
                            size={CONSTANTS.Width16}
                            color={COLORS.NAVY}
                            style={[Styles.marginRight6]} />

                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorNavy]}>
                            Upload from local files
                        </Text>
                    </TouchableOpacity>
                </View>

                <View>
                    <View style={[Styles.rowCenter, Styles.alignSelfCenter, Styles.marginBottom8]}>
                        <Icon name={'circle-question'}
                            size={CONSTANTS.Width16}
                            color={'#202020'}
                            style={[Styles.marginRight4]} />

                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorNavy]}>
                            How its works
                        </Text>
                    </View>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight16, Styles.marginHorizontal30, Styles.textAlignCenter, Styles.colorBlack]}>
                        Select from local files or use the camera to scan an invoice to upload and earn points.
                    </Text>
                </View>
            </View>
        </SafeAreaView>
    )
}
