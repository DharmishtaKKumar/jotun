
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
import { Store } from "../../../Store";

export default function ScannedInvoiceDetails(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [invoiceData, setInvoiceData] = useState({});
    const [showScannedDoc, setShowScannedDoc] = useState(false);
    const [userData, setUserData] = useState(Store.getState().Reducer.USER_DATA);

    useEffect(() => {
        _getInvoiceDetails();
        setUserData(Store.getState().Reducer.USER_DATA);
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
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                setInvoiceData(response.data);
            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', err);
        }
    }

    return (
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
                    edges={['top']}
                    forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <CustomNavigation title={I18n.t('scan_invoice')} back_navigation={true} />

            {/* notification data */}
            <View style={[Styles.flexOne, Styles.backgroundColorCultured, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop8]}>
                {
                    (screenLoading) ? <ActivityIndicators /> : (
                        <View style={[Styles.flexOne]}>
                            <ScrollView showsVerticalScrollIndicator={false}
                                bounces={false}
                                keyboardShouldPersistTaps={'always'}
                  style={[Styles.fullHeight, Styles.backgroundColorWhite, Styles.marginTop24]}
                                contentContainerStyle={[Styles.flexGrowOne]}
                                overScrollMode={'never'}>
                                <View style={[Styles.rowCenter, Styles.padding16]}>
                                    <Icon name={'tick-circle'}
                                        size={CONSTANTS.Width16}
                                        color={'#329E36'}
                                        style={[Styles.marginRight4]} />
                                    <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, { color: '#329E36' }]}>
                                        {I18n.t('successfully_uploaded_invoice')}
                                    </Text>
                                </View>

                                <View style={[Styles.padding12, Styles.marginHorizontal16, Styles.borderRadius16, Styles.cardShadow, Styles.backgroundColorWhite]}>
                                    <View style={[Styles.rowCenter]}>
                                        <Icon name={'scan'}
                                            size={CONSTANTS.Width20}
                                            color={'#202020'}
                                            style={[Styles.marginRight4]} />
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                                            {I18n.t('invoice_details')}
                                        </Text>
                                    </View>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingVertical4, Styles.marginTop8, Styles.borderBottomWidth1, { borderBottomColor: '#F7F7F7' }]}>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            {I18n.t('date_label')}
                                        </Text>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            {invoiceData?.data?.date}
                                        </Text>
                                    </View>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingVertical4, Styles.borderBottomWidth1, { borderBottomColor: '#F7F7F7' }]}>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            {I18n.t('invoice_number')}
                                        </Text>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            {invoiceData?.data?.invoice_no}
                                        </Text>
                                    </View>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingVertical4, Styles.borderBottomWidth1, { borderBottomColor: '#F7F7F7' }]}>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            {I18n.t('no_of_items_sold')}
                                        </Text>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            {invoiceData?.data?.no_of_item_sold}
                                        </Text>
                                    </View>

                                    {
                                        invoiceData?.data?.items.length != 0 &&
                                        <View style={[Styles.row, Styles.paddingHorizontal6, Styles.spaceBetween, Styles.paddingVertical4, Styles.borderBottomWidth1, Styles.backgroundColorPorcelain, { borderBottomColor: '#F7F7F7' }]}>
                                            <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                                {I18n.t('product_sold')}
                                            </Text>
                                            <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                                {I18n.t('ltrs')}
                                            </Text>
                                        </View>
                                    }

                                    <View>
                                        <View style={[Styles.borderWidth1, Styles.borderColorCultured]}>
                                            {
                                                invoiceData?.data?.items?.map((item, index) => {
                                                    console.log('item:::', item);

                                                    return (
                                                        <View key={index}>
                                                            <View style={[Styles.row, Styles.marginTop4, Styles.marginBottom4, Styles.flexOne, Styles.rowCenter, Styles.paddingHorizontal6]}>
                                                                <View style={[Styles.flexTwo]}>
                                                                    <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight16, Styles.colorDarkLiverLight]}
                                                                        numberOfLines={2}
                                                                    >{item.product_name}{' '}
                                                                    </Text>
                                                                </View>
                                                                <View style={[Styles.flexOne, Styles.justifyFlexEnd]}>
                                                                    <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight16, Styles.colorDarkLiverLight, Styles.textAlignRight,]}
                                                                    > {item.quantity} {userData?.country_id == 3 ? I18n.t('units_label') : I18n.t('ltrs')}</Text>
                                                                </View>
                                                            </View>
                                                            {index !== invoiceData?.data?.items.length - 1 && (
                                                                <View style={[Styles.height1, Styles.backgroundColorCultured]} />
                                                            )}
                                                        </View>

                                                    )
                                                })
                                            }
                                        </View>
                                    </View>


                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop4, Styles.paddingVertical4]}>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            {I18n.t('total_sales_quantity')}
                                        </Text>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                            {invoiceData?.data?.total_sales_quantity} ({userData?.country_id == 3 ? I18n.t('units_label') : I18n.t('ltrs')})
                                        </Text>
                                    </View>

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.paddingTop24, Styles.alignItemsCenter]}
                                        onPress={() => _showInvoice(invoiceData)}>
                                        <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorPrimary]}>
                                            {I18n.t('view_invoice')}
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                <View style={[Styles.margin16, Styles.padding16, Styles.borderRadius16, { backgroundColor: '#F3F4ED' }]}>
                                    <View style={[Styles.rowCenter, Styles.alignSelfCenter]}>

                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                            {I18n.t('you_have_earned')}{' '}</Text>
                                        <Text style={[Styles.notoSansSemiBold, Styles.fontSize24, Styles.lineHeight32, Styles.colorCarminePink]}>{invoiceData?.total_points}{' '}
                                        </Text>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>{I18n.t('points_on_this_sale')}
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
                                    {I18n.t('back_to_home')}
                                </Text>
                            </TouchableOpacity>

                            <View style={[Styles.rowCenter, Styles.marginBottom16, Styles.marginHorizontal16]}>
                                <SecondaryButton loading={false}
                                    label={I18n.t('scan_new_invoice')}
                                    buttonStyle={[Styles.flexTwo, Styles.borderRadius4, Styles.marginRight16]}
                                    buttonTextStyle={[Styles.colorNavy]}
                                    onPress={_scanNewInvoice} />

                                <PrimaryButton type={1}
                                    label={I18n.t('view_wallet')}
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
                    url={invoiceData?.data?.file ?? ''}
                    onClose={() => setShowScannedDoc(false)} />
            }
        </SafeAreaView>
    )
}