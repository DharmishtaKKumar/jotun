
/* 
    File: country.js
    Description: country modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, Image, TouchableWithoutFeedback, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";


//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { I18n } from "../../../Navigator/router";
import { flagSource } from "../../../Helper/country";

export default function CountryModal(props) {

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
    const _handleSelect = (item) => {
        props.onSelect(item.id, item.country_code);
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
            <View style={[Styles.flexGrowOne, Styles.justifyCenter, Styles.alignItemsCenter, Styles.backgroundColorBlur]}>
                <View style={[Styles.Width250, Styles.height304, Styles.padding16, Styles.borderRadius4, Styles.backgroundColorWhite]}>
                    {
                        (!data || data.length == 0) ?
                            <View style={[Styles.flexOne, Styles.justifyCenter, Styles.alignItemsCenter]}>
                                {
                                    props.loading ?
                                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                                        :
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.colorDavyGrey]}>
                                            {I18n.t('no_data_found')}
                                        </Text>
                                }
                            </View>
                            :
                    <FlatList data={data}
                        vertical={true}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, i) => `key-${i}`}
                        renderItem={({ item, index }) => {
                            return (
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingBottom8]}
                                    onPress={() => _handleSelect(item)}>
                                    <View style={[Styles.flexOne, Styles.row, Styles.alignItemsCenter, Styles.borderRadius4, Styles.padding8, Styles.marginRight8, (selectedId == item.id) && Styles.backgroundColorCyanBlue]}>
                                        {/* country flag */}
                                        <View style={[Styles.width20, Styles.height15, Styles.marginRight8]}>
                                            <Image source={flagSource(item.flag_image)}
                                                resizeMode={'contain'}
                                                style={[Styles.fullHeight, Styles.fullWidth]} />
                                        </View>
                                        {/* country name */}
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize16, (selectedId == item.id) ? Styles.colorDarkJungleGreen : Styles.colorDavyGrey]}
                                            numberOfLines={1}>
                                            {item.country_name}
                                        </Text>
                                    </View>

                                    {/* {
                                        (selectedId == index) &&
                                        <View style={[Styles.width3, Styles.height25, Styles.borderRadius100, Styles.backgroundColorLogoRed]} />

                                    } */}
                                </TouchableOpacity>
                            )
                        }} />
                    }
                </View>
            </View>
        </Modal>
    )
}