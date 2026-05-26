/*
 *   File : choose-language.js
 *   Author URI : https://evoqins.com
 *   Description : choose language modal
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useEffect } from "react";
import { View, Text, Modal, TouchableOpacity, KeyboardAvoidingView, FlatList } from 'react-native';

import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { useState } from "react";
import i18n from "../../../Navigator/router";

export default function ChooseLanguageModal(props) {
    const [selectedId, setSelectedId] = useState(props.selectedId);

    // initial select id
    useEffect(() => {
        setSelectedId(props.selectedId);
    }, [props.selectedId]);

    // Function - handling close button
    const _onClose = () => {
        props.onClose();
    }

    // handle select item
    const _handleSelect = (item) => {
        props.onSelect(item.id, item.name);
        props.onClose();
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.show}
            onRequestClose={() => _onClose()}>
            <KeyboardAvoidingView KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={Styles.flexOne}>
                <View style={[Styles.flexOne, Styles.justifyCenter, Styles.backgroundColorBlur, Styles.justifyFlexEnd]}>
                    <View style={[Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, Styles.padding16, Styles.backgroundColorWhite]}>
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorBoulder]}>
                       {I18n.t('choose_language')}
                            </Text>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.heightWidth16, Styles.borderRadius24, Styles.borderWidth2, Styles.borderColorPrimary]}
                                onPress={() => _onClose()}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width14}
                                    color={COLORS.PRIMARY_COLOR} />
                            </TouchableOpacity>
                        </View>

                        <FlatList data={props.data}
                            vertical={true}
                            showsVerticalScrollIndicator={false}
                            keyExtractor={(item, i) => `key-${i}`}
                            renderItem={({ item, index }) => {
                                return (
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.paddingBottom8]}
                                        onPress={() => _handleSelect(item)}>
                                        <View style={[Styles.flexOne, Styles.borderRadius4, Styles.paddingBottom8, Styles.paddingHorizontal16, Styles.marginRight8, (selectedId == item.id) && Styles.backgroundColorCyanBlue]}>
                                            <Text style={[Styles.notoSansRegular, Styles.paddingVertical10, Styles.paddingHorizontal16, Styles.fontSize16, (selectedId == item.id) ? [Styles.borderRadius8, Styles.colorDarkJungleGreen] : Styles.colorDavyGrey]}
                                                numberOfLines={1}>
                                                {item.name}
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                )
                            }} />
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
}