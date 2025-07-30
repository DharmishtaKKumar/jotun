
/**
 * File : scanned-invoice-details.js
 * Description: scanned invoice details screen
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
 */

import React, { useEffect, useState } from "react";
import { View, ScrollView, Image, Text } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { ActivityIndicators, CustomNavigation } from "../../Components/Other";
import { I18n } from "../../../Navigator/router";
import { err } from "react-native-svg";
import { Service } from "../../../Service";

export default function ScannedInvoiceDetails(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [invoiceData, setInvoiceData] = useState({});

    useEffect(() => {
        _getInvoiceDetails();
    }, []);

    // API - invoice details
    const _getInvoiceDetails = async () => {
        let is_get = false;
        let api = 'ocr/reward-detail';
        let params = {
            ocr_id: props.route.params.id
        };

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {

            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', err);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <CustomNavigation title={'Scan invoice'} />



            <View style={[Styles.height36, Styles.backgroundColorPrimary]} />

            {/* notification data */}
            <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop8, { marginTop: -32 }]}>
                {
                    (screenLoading) ? <ActivityIndicators /> : (
                        <View>
                            <ScrollView showsVerticalScrollIndicator={false}
                                bounces={false}
                                keyboardShouldPersistTaps={'always'}
                                style={[Styles.fullHeight]}
                                contentContainerStyle={[Styles.flexGrowOne]}
                                overScrollMode={'never'}>
                                <View style={[Styles.rowCenter, Styles.padding16]}>
                                    <Icon name={'tick-circle'}
                                        size={CONSTANTS.Width16}
                                        color={'#329E36'}
                                        style={[Styles.marginRight4]} />
                                    <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, { color: '#329E36' }]}>
                                        Successfully uploaded invoice
                                    </Text>
                                </View>

                                <View style={[Styles.padding12, Styles.marginHorizontal16, Styles.borderRadius16, Styles.cardShadow, Styles.backgroundColorWhite]}>
                                    <View style={[Styles.rowCenter]}>
                                        <Icon name={'scan'}
                                            size={CONSTANTS.Width20}
                                            color={'#202020'}
                                            style={[Styles.marginRight4]} />
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                                            Invoice details
                                        </Text>
                                    </View>
                                </View>
                            </ScrollView>

                        </View>
                    )
                }
            </View>
        </SafeAreaView>
    )
}