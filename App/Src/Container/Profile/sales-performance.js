/**
 * File : sales-performance.js
 * Description: sales performance screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version: 1.1
 */

import React, { useEffect, useState, useContext, Fragment } from "react";
import { View, Text, ScrollView, FlatList } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { ActivityIndicators, CustomNavigation } from "../../Components/Other";
import { EmptyList, SalesPerformanceCard } from "../../Components/Cards";
import { Service } from "../../../Service";
import { AuthContext, I18n } from "../../../Navigator/router";
import { Store } from "../../../Store";
import { TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { PreviewInvoiceModal } from "../../Components/Modal";

export default function SalesPerformance(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // useState variable
    const [salesData, setSalesData] = useState([]);
    const [pageLoading, setPageLoading] = useState(true);
    const [userData, setUserData] = useState(Store.getState().Reducer.USER_DATA);
    const [invoiceUrl, setInvoiceUrl] = useState('');
    const [showScannedDoc, setShowScannedDoc] = useState(false);

    // initial get data
    useEffect(() => {
        _getSalesDetail();
    }, []);


    // handle scan 
    function _handleScan() {
        navigation.navigate('scan-invoice');
    }

    // Function - invoice details
    function _invoiceDetails(id) {
        {
            userData?.country_id != 3 &&
                navigation.navigate('scanned-invoice-details', { id: id });
        }

    }

    function _showInvoice(data) {
        console.log("DATA :: ", data)
        setInvoiceUrl(data?.invoice_url ?? '');
        setShowScannedDoc(true);
    }


    // API Function - get sales detail data
    async function _getSalesDetail() {
        let get = true;
        let api = "sales/get";
        let params = null;
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setSalesData(response.data);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
            setPageLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setPageLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={I18n.t('sales_performance')} back_navigation={true} />


            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
                </View>

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>


                    {
                        (pageLoading) ?
                            <ActivityIndicators />
                            :
                            <Fragment>

                                {/* sales performance */}
                                <View style={[Styles.marginBottom24]}>
                                    <SalesPerformanceCard data={salesData.sale_summary}
                                        label={I18n.t('sales_summary')}
                                        label_size_difference={true}
                                        type={2} />
                                </View>

                                <FlatList data={salesData.sale_activity}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    keyboardShouldPersistTaps={'always'}
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={(item, index) => `key_${index}`}
                                    ItemSeparatorComponent={() => <View style={[Styles.marginBottom8]} />}
                                    ListHeaderComponent={() => (
                                        <View style={[Styles.marginBottom16]}>
                                            <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                {I18n.t('sales_activity')}
                                            </Text>
                                        </View>
                                    )}
                                    ListEmptyComponent={() => <EmptyList type={5} />}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <TouchableOpacity
                                                activeOpacity={userData?.country_id != 3 ? Styles.opacity0 : CONSTANTS.activeOpacity}
                                                onPress={() => _invoiceDetails(item?.ocr_id)}
                                                style={[Styles.borderWidth2, Styles.borderColorMercury, Styles.borderRadius16, Styles.paddingVertical8, Styles.paddingHorizontal14]}>
                                                <View style={[Styles.rowCenter]}><Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                                                    Invoice uploaded on{' '}
                                                </Text>
                                                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                                                        {item.date}
                                                    </Text>

                                                </View>

                                                <View style={[Styles.rowCenter, Styles.marginTop4]}>

                                                    {/* Painters visited */}
                                                    {
                                                        (userData?.country_id == 3) &&
                                                        <View style={[Styles.flexOne]}>
                                                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                                {I18n.t('painters_visited')}
                                                            </Text>
                                                            <View style={[Styles.marginTop4]}>
                                                                <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                                    {item.painters_visited}
                                                                </Text>
                                                            </View>
                                                        </View>
                                                    }

                                                    {/* Sales done */}
                                                    <View style={[Styles.flexOne]}>
                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                            {I18n.t('sales_done')}
                                                        </Text>
                                                        <View style={[Styles.marginTop4, Styles.row, Styles.alignItemsCenter]}>
                                                            <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                                {item.sales_done}{' '}
                                                            </Text>
                                                            <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                                ({userData?.country_id == 3 ? 'Units' : 'Ltrs'})
                                                            </Text>
                                                        </View>
                                                    </View>

                                                    {/* Premium sales */}
                                                    <View style={[Styles.flexOne]}>
                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                            {/* {I18n.t('premium_sales')} */}
                                                            Premium Sales
                                                        </Text>
                                                        <View style={[Styles.marginTop4]}>
                                                            <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                                {item.premium_sale}
                                                            </Text>
                                                        </View>
                                                    </View>
                                                </View>
                                                {
                                                    userData?.country_id != 3 &&
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        key={index}
                                                        style={[Styles.paddingTop12]}
                                                        onPress={() => _showInvoice(item)}>
                                                        <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorPrimary]}>
                                                            View scanned invoice
                                                        </Text>
                                                    </TouchableOpacity>
                                                }
                                            </TouchableOpacity>
                                        )
                                    }} />
                            </Fragment>
                    }


                </View>
            </ScrollView>
            <View style={[Styles.backgroundColorWhite, Styles.padding16]}>
                {
                    (userData?.country_id != 3) &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.height48, Styles.borderRadius4, Styles.alignItemsCenter, Styles.row, Styles.backgroundColorLogoYellow, Styles.center]}
                        onPress={() => _handleScan()}>
                        <Icon name={'scan'}
                            size={CONSTANTS.Width16}
                            color={COLORS.PRIMARY_COLOR} />
                        <View style={[Styles.marginLeft6]}>
                            <Text style={[Styles.colorPrimary, Styles.notoSansMedium, Styles.fontSize16]}>
                                Scan invoice
                            </Text>
                        </View>
                    </TouchableOpacity>
                }
            </View>
            {
                (showScannedDoc) &&
                <PreviewInvoiceModal show={showScannedDoc}
                    url={invoiceUrl}
                    onClose={() => setShowScannedDoc(false)} />
            }
        </SafeAreaView>

    )
}