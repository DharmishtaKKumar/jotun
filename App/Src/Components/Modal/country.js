
/* 
    File: country.js
    Description: country modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, Image, TouchableWithoutFeedback, TouchableOpacity, FlatList } from "react-native";


//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function CountryModal(props) {

    // useState variables
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [value, setValue] = useState('');
    const [modalVisible, setModalVisible] = useState(props.show);
    const [data, setData] = useState(props.data);

    useEffect(() => {
        console.log('this is country modal ');
        setModalVisible(props.show);
        setData(props.data);
    }, [setModalVisible]);

    // initial select id
    useEffect(() => {
        setSelectedId(props.selectedId);
    }, [props.selectedId]);

    //close modal
    const _onClose = () => {
        props.onClose();
    }

    // handle select item
    const _handleSelect = (item) => {
        props.onSelect(item.id, true, item.name);
        props.onClose();
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => _onClose()}>

            <TouchableWithoutFeedback onPress={() => _onClose()}>
                <View style={[Styles.backgroundColorWhite, Styles.flexOne]} />
            </TouchableWithoutFeedback>

            {/* name of the  dropdown and list*/}
            <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorWhite]}>
                <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>
                    <FlatList data={props.data}
                        vertical={true}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, i) => `key-${i}`}
                        renderItem={({ item, index }) => {
                            return (
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.row, Styles.alignItemsCenter, Styles.paddingBottom14]}
                                    onPress={() => _handleSelect(item)}>
                                    {/* country flag */}
                                    <View style={[Styles.width20, Styles.height15, Styles.paddingRight4]}>
                                        <Image source={item.flag_image}
                                            resizeMode={'contain'}
                                            style={[Styles.fullHeight, Styles.fullWidth, Styles.borderColorBlue]} />
                                    </View>

                                    <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.paddingHorizontal16]}>
                                        {item.country_name}
                                    </Text>

                                </TouchableOpacity>
                            )
                        }} />




                </View>
            </View>
        </Modal>
    )
}