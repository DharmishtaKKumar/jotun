/* 
    File: drop-down.js
    Description: dropdown modal component
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, Image, TouchableWithoutFeedback, TouchableOpacity, FlatList } from "react-native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { I18n } from "../../../Navigator/router";

export default function DropDownModal(props) {

    // useState variables
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [data, setData] = useState(props.data);

    // initial set data 
    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    // initial select id
    useEffect(() => {
        setSelectedId(props.selectedId);
    }, [props.selectedId]);

    //close modal
    const _onClose = () => {
        props.onClose();
    }

    // handle select item
    const _handleSelect = (item, index) => {
        props.onSelect(item, index);
        props.onClose();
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
            <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.alignItemsCenter, Styles.backgroundColorBlur]}>
                <View style={[Styles.fullWidth, Styles.padding16, Styles.borderRadius4, Styles.backgroundColorWhite, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, { maxHeight: '80%' }]}>
                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingBottom8]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.notoSansRegular, Styles.fontSize16, Styles.colorBoulder]}>
                            {/* {I18n.t('select_country')} */}
                            {props.title}
                        </Text>

                        {/* close button */}
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.center, Styles.borderRadius24, Styles.backgroundColorDawnPink, Styles.row, Styles.alignSelfFlexEnd]}
                            onPress={() => _onClose()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    <FlatList data={data}
                        vertical={true}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, i) => `key-${i}`}
                        renderItem={({ item, index }) => {
                            return (
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingBottom8]}
                                    onPress={() => _handleSelect(item, index)}>
                                    <View style={[Styles.flexOne, Styles.row, Styles.alignItemsCenter, Styles.borderRadius4, Styles.padding8, Styles.marginRight8, (selectedId == item.id) && Styles.backgroundColorCyanBlue]}>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize16, (selectedId == item.id) ? Styles.colorDarkJungleGreen : Styles.colorDavyGrey]}
                                            numberOfLines={1}>
                                            {item.value ? item.value : item.label}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            )
                        }} />
                </View>
            </View>
        </Modal>
    )
}