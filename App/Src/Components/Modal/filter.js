/*
 *   File : filter.js
 *   Author URI : https://evoqins.com
 *   Description : filter modal in Learn tab
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, memo } from "react";
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback } from 'react-native'
import moment from "moment";

import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default function LearnFilterModal(props) {

    // Function- handling on close
    const _onClose = () => {
        props.onClose && props.onClose(false);
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={props.show}
            style={[Styles.backgroundColorBlur]}
            onRequestClose={() => _onClose()}>

            <TouchableWithoutFeedback onPress={() => _onClose()}>
                <View style={[Styles.flexOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            {/* name of the  dropdown and list*/}
            <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.paddingHorizontal16, Styles.paddingVertical24, Styles.borderTopRightRadius16, Styles.borderTopLeftRadius16, Styles.backgroundColorWhite]}>
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight26, { color: '#181614' }]}>
                            Filter
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.center, Styles.borderRadius24, { backgroundColor: '#E6E8EC' }]}
                            onPress={() => _onClose()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    )
}