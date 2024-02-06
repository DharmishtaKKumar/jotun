/*
 *   File : redeem-status.js
 *   Author URI : https://evoqins.com
 *   Description : redeem status modal
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableOpacity, Image } from 'react-native'
import moment from "moment";

import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import CalendarPicker from '../../Plugins/CalendarPicker';
import { PrimaryButton, SecondaryButton } from "../Button";

export default function RedeemStatusModal(props) {

    // Function - handling close modal
    const _onClose = () => {
        props.onClose(false);
    }

    // Function - handling secondary button
    const _handleBackToHome = () => {
        props.onHome();
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.show}
            onRequestClose={() => null}>

            <View style={[Styles.flexOne, Styles.justifyCenter, Styles.paddingHorizontal10, Styles.backgroundColorBlur]}>
                <View style={[Styles.borderRadius16, Styles.padding16, Styles.backgroundColorWhite]}>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.position, Styles.right16, Styles.top16]}
                        onPress={() => _onClose()}>
                        <Icon name={'close'}
                            size={CONSTANTS.Width24}
                            color={COLORS.BALTIC_SEA} />
                    </TouchableOpacity>

                    <Image source={require('../../../Assets/images/redeem-gift.png')}
                        style={[Styles.width118, Styles.height110, Styles.alignSelfCenter, Styles.marginTop24, Styles.marginBottom12]}
                        resizeMode={'contain'} />

                    <Text style={[Styles.playfairDisplayRegular, Styles.fontSize18, Styles.lineHeight24, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                        Your redemption request has been successfully sent to admin
                    </Text>

                    <View style={[Styles.marginTop24, Styles.row, Styles.center]}>
                        <Image source={require('../../../Assets/images/lit.png')}
                            resizeMode="contain"
                            style={[Styles.heightWidth24]} />
                        <Text style={[Styles.notoSansSemiBold, Styles.fontSize24, Styles.lineHeight33, Styles.colorCarminePink]}>
                            100
                        </Text>
                    </View>

                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                        Points redeemed
                    </Text>
                    
                    <View style={[Styles.marginTop48, Styles.paddingHorizontal8]}>
                        <PrimaryButton loading={false}
                            type={1}
                            label={'Close'}
                            buttonStyle={[Styles.marginBottom16]}
                            onPress={_onClose} />
                            
                        <SecondaryButton loading={false}
                            label={'Back to home'}
                            onPress={_handleBackToHome} />
                    </View>
                </View>
            </View>
        </Modal>
    )
}