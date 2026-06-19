/*
 *   File : redeem-success.js
 *   Author URI : https://evoqins.com
 *   Description : redeem success modal
 *   Integrations : NA
 *   Version : v1.1
 */

import React from "react";
import { View, Text, Modal, Image } from 'react-native';

import { COLORS, Styles } from "../../../Theme";
import { PrimaryButton } from "../Button";
import { I18n } from "../../../Navigator/router";

export default function RedeemSuccessModal(props) {

    // Function - handling secondary button
    const _handlePrimaryButton = () => {
        props.onClose();
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.show}
            onRequestClose={() => null}>

            <View style={[Styles.flexOne, Styles.justifyCenter, Styles.paddingHorizontal10, Styles.backgroundColorBlur]}>
                <View style={[Styles.borderRadius16, Styles.padding16, Styles.backgroundColorWhite]}>


                    <Image source={require('../../../Assets/images/celebration.png')}
                        style={[Styles.heightWidth32, Styles.alignSelfCenter, Styles.marginTop16, Styles.marginBottom16]}
                        resizeMode={'contain'} />


                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize18, Styles.lineHeight20, Styles.colorBlack, Styles.textAlignCenter]}>
                        {I18n.t('redemption_request_received')}
                    </Text>

                    <View style={[Styles.marginTop8, Styles.marginBottom24]}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.textAlignCenter]}>
                            {/* {I18n.t('redeemed_voucher_sent_email')} */} Your redemption was succesful! Check Redeemed Coupons to view your code.
                        </Text>
                    </View>

                    {
                        // conversion rate text from reward/redeem response, e.g. "You can redeem 100 Points for 1 AED."
                        props?.conversion_message ? (
                            <View style={[Styles.backgroundColorLightCream, Styles.marginHorizontal16, Styles.borderRadius8, Styles.padding12, Styles.marginBottom24]}>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack, Styles.textAlignCenter]}>
                                    {props?.conversion_message}
                                </Text>
                            </View>
                        ) : null
                    }
                    <View style={[Styles.backgroundColorWhite, Styles.marginHorizolntal16, Styles.marginlBottom24]}>
                        <View style={[Styles.marginHorizontal16, Styles.marginBottom24]}>
                            <PrimaryButton type={1}
                                // label={I18n.t('ok_understood')}
                                label={'View'}
                                loading={false}
                                buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                buttonTextStyle={[Styles.colorNavy]}
                                onPress={() => _handlePrimaryButton()} />
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    )
}