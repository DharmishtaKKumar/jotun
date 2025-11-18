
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
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { ActivityIndicators, CustomNavigation } from "../../Components/Other";
import { I18n } from "../../../Navigator/router";
import { err } from "react-native-svg";
import { Service } from "../../../Service";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { PreviewInvoiceModal } from "../../Components/Modal";

export default function ScannedInvoiceDetails(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();
    
    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [invoiceData, setInvoiceData] = useState({});
        const [showScannedDoc, setShowScannedDoc] = useState(false);

    useEffect(() => {
        _getInvoiceDetails();
    }, []);

    // Function - back to home
    const _backToHome = () => {
        navigation.popToTop();
    }

    // Function - back to my points
    const _viewWallet = () => {
        navigation.goBack();
    }

    // Function - scan new invoice
    const _scanNewInvoice = () => {
        navigation.popToTop();
        navigation.navigate('scan-invoice');
    }


//function to handle the invoice modal 
    function _showInvoice(data) {
        console.log("DATA :: ", data)
        setShowScannedDoc(true);
    }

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
                setInvoiceData(response.data);
            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', err);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <CustomNavigation title={'Scan invoice'}back_navigation={true} />

            {/* notification data */}
            <View style={[Styles.flexOne, Styles.backgroundColorCultured, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop8]}>
                {
                    (screenLoading) ? <ActivityIndicators /> : (
                        <View style={[Styles.flexOne]}>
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

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingVertical4, Styles.marginTop8, Styles.borderBottomWidth1, { borderBottomColor: '#F7F7F7' }]}>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            Date:
                                        </Text>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            {invoiceData?.data?.date}
                                        </Text>
                                    </View>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingVertical4, Styles.borderBottomWidth1, { borderBottomColor: '#F7F7F7' }]}>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            Invoice number:
                                        </Text>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            {invoiceData?.data?.invoice_no}
                                        </Text>
                                    </View>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingVertical4, Styles.borderBottomWidth1, { borderBottomColor: '#F7F7F7' }]}>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            No. of items sold:
                                        </Text>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            {invoiceData?.data?.no_of_item_sold}
                                        </Text>
                                    </View>

                                    <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween, Styles.paddingVertical4, Styles.borderBottomWidth1, { borderBottomColor: '#F7F7F7' }]}>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                    products sold:
                                        </Text>
                                        <View style={[Styles.marginLeft20]}>
                                            {/* {
                                                invoiceData?.data?.items?.map((item, index) => {
                                                    return (
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.textAlignRight, { width: '80%' }]}
                                                            key={index}>
                                                            {item?.product_name}
                                                        </Text>
                                                    )
                                                })
                                            } */}
                                               <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.textAlignRight,]}
                                                         >
                                                     Fenomastic LUX{' '}<Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight20, Styles.colorDavyGrey, Styles.textAlignRight,]}
                                                         > 10 Units</Text>
                                                        </Text>
                                                           <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.textAlignRight]}
                                                        >Fenomastic Shield{' '}<Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight20, Styles.colorDavyGrey, Styles.textAlignRight,]}
                                                         > 01 Units</Text>
                                                        </Text>
                                                           <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.textAlignRight]}
                                                     >LUX{' '}<Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight20, Styles.colorDavyGrey, Styles.textAlignRight,]}
                                                         > 05 Units</Text>
                                                        </Text>
                                                           <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.textAlignRight]}
                                                       >Jota Shield{' '}<Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight20, Styles.colorDavyGrey, Styles.textAlignRight,]}
                                                         > 05 Units</Text>
                                                        </Text>

                                        </View>

                                    </View>
                                                                             

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingVertical4]}>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                        Total sales quantity:
                                        </Text>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            {/* ${invoiceData?.data?.total_sale_amount} */} 21 units
                                        </Text>
                                    </View>

                                      <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                                                                    style={[Styles.paddingTop24, Styles.alignItemsCenter]}
                                                                                                                    onPress={() => _showInvoice(invoiceData)}>
                                                                                                                    <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorPrimary]}>
                                                                                                                     View invoice
                                                                                                                    </Text>
                                                                                                                </TouchableOpacity>
                                </View>

                                <View style={[Styles.margin16, Styles.padding16, Styles.borderRadius16, { backgroundColor: '#F3F4ED' }]}>
                                    <View style={[Styles.alignContentCenter, Styles.marginlBottom12]}>

                                    <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.marginHorizontal16]}>
                                  You have earned{' '}<Text style={[Styles.notoSansSemiBold, Styles.fontSize24, Styles.lineHeight32, Styles.colorCarminePink]}>
                                            {invoiceData?.total_points}
                                        </Text>{' '}points on this sale
                                    </Text>
                                        {/* <Image source={require('../../../Assets/images/lit.png')}
                                            resizeMode="contain"
                                            style={[Styles.heightWidth32]} /> */}
                                 
                                    </View>

                                    {/* <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.marginHorizontal16]}>
                                        By scanning this invoice you have earned reward point
                                    </Text> */}
                                </View>
                            </ScrollView>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.padding8, Styles.alignSelfCenter, Styles.marginBottom12]}
                                onPress={() => _backToHome()}>
                                <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorNavy, Styles.textAlignCenter]}>
                                    Back to home
                                </Text>
                            </TouchableOpacity>

                            <View style={[Styles.rowCenter, Styles.marginBottom16, Styles.marginHorizontal16]}>
                                <SecondaryButton loading={false}
                                    label={'Scan new invoice'}
                                    buttonStyle={[Styles.flexTwo, Styles.borderRadius4, Styles.marginRight16]}
                                    buttonTextStyle={[Styles.colorNavy]}
                                    onPress={_scanNewInvoice} />

                                <PrimaryButton type={1}
                                    label={'View wallet'}
                                    loading={false}
                                    buttonStyle={[Styles.flexTwo, Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                    buttonTextStyle={[Styles.colorNavy]}
                                    onPress={_viewWallet} />
                            </View>
                        </View>
                    )
                }
            </View>

                        {
                            (showScannedDoc) &&
                            <PreviewInvoiceModal show={showScannedDoc}
                                onClose= {()=> setShowScannedDoc(false)}/>
                        }
        </SafeAreaView>
    )
}