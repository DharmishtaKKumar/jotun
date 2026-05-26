/* 
    File: message-options.js
    Description: message options modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useRef, useState } from "react";
import { View, Text, Modal, Image, TouchableOpacity, FlatList, ActivityIndicator, TouchableWithoutFeedback } from "react-native";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { I18n } from "../../../Navigator/router";

export default function MessageOptions(props) {

    // Function - closing modal
    const _onClose = () => {
        props.onClose();
    }

    return (
        <Modal animationType={'slide'}
            transparent={true}
            visible={props.show}
            style={[Styles.backgroundColorBlur]}
            onRequestClose={() => _onClose()}>

            <TouchableWithoutFeedback onPress={() => _onClose()}>
                <View style={[Styles.flexOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            <View style={[Styles.justifyFlexEnd]}>

                <View style={[Styles.paddingVertical8, Styles.backgroundColorWhite]}>
                    {
                        (props.showCopy == true) && (
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.padding16]}
                                onPress={() => props.onCopy && props.onCopy()}>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                               {I18n.t('copy_text')}
                                </Text>
                            </TouchableOpacity>
                        )
                    }

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.padding16]}
                        onPress={() => _onClose()}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                            {I18n.t('cancel')}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    )
}