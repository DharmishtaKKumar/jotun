/*
 *   File : invoice-uploaded.js
 *   Author URI : https://evoqins.com
 *   Description : invoice uploaded modal
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableOpacity, Image, ActivityIndicator } from 'react-native';

import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import { I18n } from "../../../Navigator/router";
import WebView from "react-native-webview";

export default function PreviewInvoiceModal(props) {

    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(true);
    const [isPdf, setIsPdf] = useState(false);

    useEffect(()=>{
        const baseUrl = props?.url?.split("?")[0];
        setUrl(baseUrl);
        console.log('props.url', props.url, baseUrl);
    }, [props.url])

    useEffect(()=>{
        setIsPdf(/\.pdf(\?.*)?$/i.test(url));
    }, [url])

    // Function - handling close modal
    const _onClose = () => {
        props.onClose();
    }


    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.show}
            onRequestClose={() => null}>

            <View style={[Styles.flexOne, Styles.justifyCenter, Styles.paddingHorizontal16, Styles.backgroundColorBlur]}>
                <View style={[Styles.borderRadius16, Styles.padding16, Styles.backgroundColorWhite]}>
                    <View style= {[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                        <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.textAlignCenter]}>
                 {I18n.t('scanned_invoice')}
                        </Text>

                        {/* modal close button */}
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style= {[Styles.borderRadius100, Styles.borderWidth2, {borderColor: COLORS.BALTIC_SEA}]}
                            onPress={() => props.onClose(false)}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width16}
                                color={COLORS.BALTIC_SEA} />
                        </TouchableOpacity>
    
                    </View>

                    {
                        (isPdf) ?
                        <View style={{ height: 375, width: '100%' }}>
                            {loading && (
                                <View
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        zIndex: 10,
                                    }}
                                    >
                                        <ActivityIndicator size="small" color= {COLORS.PRIMARY_COLOR}/>
                                    </View>
                                )}
                            <WebView
                                onLoadStart={() => setLoading(true)}
                                onLoadEnd={() => setLoading(false)}
                                source={{uri: `https://docs.google.com/gview?embedded=true&url=${url}`}}
                                style={{ height: 375, width: '100%' }}/>
                        </View>
                        :
                        <Image source={{uri: url}}
                            style={[ {height: 375, width: '100%'}, Styles.marginTop16, Styles.marginBottom8]}
                            resizeMode={'contain'} />
                    }
                </View>
            </View>
        </Modal>
    )
}