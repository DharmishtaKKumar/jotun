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
import { log } from "@react-native-firebase/crashlytics";

export default function FileSelector(props) {

    const [selectedId, setSelectedId] = useState(null);

    //Function to close the modal
    const _closeModal = () => {
        props.onClose(false)
    }

    function _fileUpload() {
        props.onPress(true, selectedId);
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.show}
            onRequestClose={() => null}>

            <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.borderRadius16, Styles.padding16, Styles.backgroundColorWhite]}>
                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                        <View />

                        {/* modal close button */}
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.borderRadius100, Styles.borderWidth2, { borderColor: COLORS.BALTIC_SEA }]}
                            onPress={() =>_closeModal()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BALTIC_SEA} />
                        </TouchableOpacity>

                    </View>

                    <View>
                        <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter, Styles.paddingVertical12]} activeOpacity={0.8}
                            onPress={() => setSelectedId(1)}>
                            <View style={[{ width: 20, height: 20, borderRadius: 20, borderColor: COLORS.PRIMARY_COLOR, borderWidth: 2 }, Styles.center, Styles.marginRight24]}>
                                {selectedId == 1 && <View style={{ width: 10, height: 10, borderRadius: 20, backgroundColor: COLORS.PRIMARY_COLOR }} />}
                            </View>
                            <Icon name={'gallery'}
                                size={CONSTANTS.Width20}
                                color={COLORS.PRIMARY_COLOR} />
                            {/* <Image source={require('../../../Assets/images/gallery.png')}
                                style= {[Styles.width20, Styles.height20, {tintColor: COLORS.PRIMARY_COLOR}]}/> */}
                            <Text style={[Styles.notoSansMedium, Styles.marginLeft10, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.textAlignCenter]}>
                                {I18n.t('open_gallery')}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter, Styles.paddingVertical12]} activeOpacity={0.8} onPress={() => setSelectedId(2)}>
                            <View style={[{ width: 20, height: 20, borderRadius: 20, borderColor: COLORS.PRIMARY_COLOR, borderWidth: 2 }, Styles.center, Styles.marginRight24]}>
                                {selectedId == 2 && <View style={{ width: 10, height: 10, borderRadius: 20, backgroundColor: COLORS.PRIMARY_COLOR }} />}
                            </View>
                            <Icon name={'document-upload'}
                                size={CONSTANTS.Width20}
                                color={COLORS.PRIMARY_COLOR} />
                            {/* <Image source={require('../../../Assets/images/document.png')}
                                style= {[Styles.width20, Styles.height20, {tintColor: COLORS.PRIMARY_COLOR}]}/> */}
                            <Text style={[Styles.notoSansMedium, Styles.marginLeft10, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.textAlignCenter]}>
                                {I18n.t('document_picker')}
                            </Text>
                        </TouchableOpacity>


                        <PrimaryButton type={1}
                            label={I18n.t('continue')}
                            loading={false}
                            isDisabled={selectedId == null}
                            buttonStyle={[Styles.borderRadius4, Styles.marginTop24, { backgroundColor: COLORS.CHROME_YELLOW }]}
                            buttonTextStyle={[Styles.colorNavy]}
                            onPress={() => _fileUpload()} />
                    </View>
                </View>
            </View>
        </Modal>
    )
}