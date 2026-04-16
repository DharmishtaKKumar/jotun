/* File : invoice-sales-quantity.js
 * Description : invoice sales quantity page
 *  Author URI : https://evoqins.com
 * Integrations : react-native-pdf-thumbnail
 * Version : v1.1
*/

import React, { useState, useRef, useEffect } from "react";
import { View, Text, Image, Linking, Platform, AppState, ActivityIndicator, Modal } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import PdfThumbnail from "react-native-pdf-thumbnail";
import Toast from 'react-native-toast-message';

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { Statusbar } from "../../Components/StatusBar";
import { I18n } from "../../../Navigator/router";
import { CustomNavigation } from "../../Components/Other";
import { AwsService, Service } from "../../../Service";
import { DropDownModal, InvoiceUplaodedModal } from "../../Components/Modal";
import { DropdownView } from "../../Components/FormElements";


export default function InvoiceSalesQuantity(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [navParams, setNavParams] = useState(props.route.params);
    const [pdfData, setPdfData] = useState(null);
    const [showLoader, setShowLoader] = useState(false);
    const [showInvoiceUploaded, setShowInvoiceUploaded] = useState(false);
    const [showCustomerModal, setShowCustomerModal] = useState(false);
    const [customerFilterData, setCustomerFilterData] = useState([]);
    const [customerTypeId, setCustomerTypeId] = useState(1);
    const [selectedCustomerName, setSelectedCustomerName] = useState('');

    useEffect(() => {
        _customerFilter();
    }, []);

    useEffect(() => {
        if (navParams?.file_type == 'application/pdf') {
            _generateThumbnail();
        }
    }, []);


    console.log('upload_type:', props.route.params.upload_type);


    // Function - generating pdf thumbnail
    const _generateThumbnail = async () => {
        const pdf_data = await PdfThumbnail.generateAllPages(navParams?.file_uri);
        setPdfData(pdf_data);
    }

    function _retake() {
        if (props.route.params.upload_type == 'camera_platform') {
            navigation.replace('scan-upload-invoice', { type: 1 });
        } else {
            navigation.goBack();
        }
    }

    // handle store modal 
    const _handleCustomerType = () => {
        setShowCustomerModal(true);
    }

    //Function to handle the select customer
    function _handleSelectCustomer(item) {
        setCustomerTypeId(item.id);
        setSelectedCustomerName(item.label);
    }

    // handle close modal
    function _handleCloseModal() {
        setShowCustomerModal(false);
    }

    // API - api to upload the file to server
    const _fileUpload = async () => {
        let is_get = false;
        let api = 'general/file-upload';
        let params = {
            file: navParams?.file_name,
            is_public: true
        }
        try {
            setShowLoader(true);
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                let aws_fields = response.data.upload_info.fields;
                let aws_url = response.data.upload_info.url;
                try {
                    let file = { name: navParams?.file_name, type: navParams?.file_type, uri: navParams?.file_uri };
                    let awsResponse = await await AwsService(aws_fields, file, aws_url);
                    if (awsResponse.status == 'ok') {
                        _submitRequest(response.data.view_info);
                    } else {
                        Toast.show({ type: 'failure', text1: awsResponse.message });
                        setShowLoader(false);

                    }
                } catch (error) {
                    Toast.show({ type: 'failure', text1: error });
                    setShowLoader(false);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setShowLoader(false);
            }
        } catch (error) {
            console.log(api + ' error |', error);
            setShowLoader(false);
        }
    }

    // API - submiting image or pdf
    const _submitRequest = async (uri) => {
        let is_get = false;
        let api = 'ocr/submit-request';
        let params = {
            file: uri,
            customer_type: customerTypeId
        };

        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                setShowInvoiceUploaded(true);
            } else {
                // Toast.show({ type: 'failure', text1: response.message });
                navigation.navigate("ocr-scan-failed", { upload_type: props?.route?.params?.upload_type });
            }
            setShowLoader(false);
        } catch (error) {
            console.log(api, 'error |', error);
            setShowLoader(false);
        }
    }

    // API - to get the customer type filter
    const _customerFilter = async () => {
        let is_get = true;
        let api = 'ocr/filter-data';

        try {
            let response = await Service(is_get, api);
            console.log(api, 'response |', response);

            if (response.status_code === 200 && response.data?.length > 0) {
                setCustomerFilterData(response.data);
                setCustomerTypeId(response.data[0].id);
                setSelectedCustomerName(response.data[0].label);

            } else {
                setCustomerFilterData([]);
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            console.log(api, 'error |', error);
        }
    };



    return (

        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <CustomNavigation title={I18n.t('scan_invoice')} back_navigation={true} />

            <View style={[Styles.height40, Styles.backgroundColorNavyBlue]} />

            <View style={[Styles.flexOne, Styles.spaceBetween, Styles.padding16, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>
                <View>
                <View style={[Styles.fullWidth, navParams?.file_type != 'application/pdf' && Styles.height156, Styles.borderRadius8, Styles.padding4, { backgroundColor: '#343434' }]}>
                    {
                        (navParams?.file_type == 'application/pdf') ? (
                            (pdfData == null) ? <ActivityIndicator size={'small'} style={[Styles.alignSelfCenter]} /> : (
                                <View>
                                    {/* <Image source={{ uri: pdfData[0]?.uri }}
                                        resizeMode={'cover'}
                                        style={[Styles.fullWidth, Styles.fullHeight, Styles.borderRadius8]} /> */}

                                    <View style={[Styles.fullWidth, Styles.borderRadius8, Styles.padding16, Styles.row, Styles.alignItemsFlexStart, Styles.poskition, Styles.bottom0, { backgroundColor: '#242324' }]}>
                                        <Image source={require('../../../Assets/images/pdf.png')}
                                            resizeMode={'contain'}
                                            style={[Styles.heightWidth20]} />

                                        <View style={[Styles.marginLeft8]}>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorWhite, Styles.flexOne]}
                                                numberOfLines={1}
                                                ellipsizeMode={'middle'}>
                                                {navParams?.file_name}
                                            </Text>

                                            <View style={[Styles.marginTop4, Styles.rowCenter]}>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#CFD0D0' }]}>
                                                    {navParams?.file_size}
                                                </Text>
                                                <View style={[Styles.heightWidth2, Styles.borderRadius10, Styles.marginHorizontal8, { backgroundColor: '#BDBCBC' }]} />
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#CFD0D0' }]}>
                                                    {pdfData?.length} page{pdfData?.length > 1 ? 's' : ''}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            )
                        ) : (
                            <Image source={{ uri: navParams?.file_uri }}
                                resizeMode={'cover'}
                                style={[Styles.fullWidth, Styles.fullHeight, Styles.borderRadius8]} />

                        )
                    }
                    
                </View>

                <View style={[Styles.paddingTop16, Styles.marginTop16, {backgroundColor: 'white'}]}>
                        <DropdownView value={selectedCustomerName}
                            disabled={null}
                            label={I18n.t('select_customer_type')}
                            placeholder={null}
                            error={null}
                            onPress={() => _handleCustomerType()} />
                    </View>
                </View>
                <View>
                    <View style={[Styles.marginBottom16]}>
                        <SecondaryButton type={2}
                            // label={'Retake'}
                            label={I18n.t('re_upload')}
                            loading={false}
                            buttonTextStyle={[Styles.colorNavy]}
                            onPress={() => _retake()} />
                    </View>
                    <PrimaryButton type={1}
                        label={I18n.t('continue')}
                        loading={false}
                        buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                        buttonTextStyle={[Styles.colorNavy]}
                        onPress={() => _fileUpload()} />
                </View>
            </View>

            {
                (showLoader) && (
                    <Modal animationType={'fade'}
                        transparent
                        visible={showLoader}
                        onRequestClose={() => null}>

                        <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorBlur]}>
                            <View style={[Styles.width242, Styles.height123, Styles.center, Styles.borderRadius16, Styles.paddingHorizontal32, Styles.backgroundColorWhite]}>
                                <Image source={require('../../../Assets/images/loader.gif')}
                                    resizeMode={'contain'}
                                    style={[Styles.heightWidth32]} />

                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight18, Styles.textAlignCenter, { color: '#4D4D4D' }]}>
                                    We are adding your invoice Please hang in there.
                                </Text>
                            </View>
                        </View>
                    </Modal>
                )
            }

            {/* invoice uploaded */}
            {
                (showInvoiceUploaded) && (
                    <InvoiceUplaodedModal show={showInvoiceUploaded}
                        onClose={() => {
                            setShowInvoiceUploaded(false);
                            navigation.popToTop();
                        }} />
                )
            }
            {
                <DropDownModal show={showCustomerModal}
                    data={customerFilterData}
                    selectedId={customerTypeId}
                    title={I18n.t('select_customer')}
                    onClose={() => _handleCloseModal(1)}
                    onSelect={_handleSelectCustomer} />
            }
        </SafeAreaView>
    )
}
