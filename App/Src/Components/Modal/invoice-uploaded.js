/*
 *   File : invoice-uploaded.js
 *   Author URI : https://evoqins.com
 *   Description : invoice uploaded modal
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableOpacity, Image } from 'react-native';

import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import { I18n } from "../../../Navigator/router";

export default function InvoiceUplaodedModal(props) {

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
                    <Image source={require('../../../Assets/images/invoice-uploaded.png')}
                        style={[Styles.heightWidth32, Styles.alignSelfCenter, Styles.marginBottom8]}
                        resizeMode={'contain'} />

                    <View style={[Styles.paddingHorizontal8, Styles.marginBottom24]}>
                        <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.textAlignCenter]}>
                            Sometimes, it might take a little longer than expected to process. Don't worry we'll notify you as soon as your points are added to your wallet.
                        </Text>
                    </View>

                    <PrimaryButton loading={false}
                        type={1}
                        label={'Ok, understood'}
                        buttonStyle={[Styles.height40, Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                        buttonTextStyle={[Styles.colorNavy]}
                        onPress={_onClose} />
                </View>
            </View>
        </Modal>
    )
}