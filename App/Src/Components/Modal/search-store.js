/* 
    File: search-store.js
    Description: search store modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useState, useRef, memo } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, FlatList, KeyboardAvoidingView, ScrollView, Platform } from "react-native";

//manual importss
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { SearchInput } from "../FormElements";

export default memo(SearchStore);
function SearchStore(props) {

    // useRef variables
    const scrollRef = useRef(null);

    // useState variables
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [value, setValue] = useState('');
    const [modalVisible, setModalVisible] = useState(props.show);
    const [data, setData] = useState(props.data);
    const [searchValue, setSearchValue] = useState('');
    const [focusId, setFocusId] = useState('');

    // initial set data 
    useEffect(() => {
        setModalVisible(props.show);
        setData(props.data);
    }, [setModalVisible]);

    // initial select id
    useEffect(() => {
        setSelectedId(props.selectedId);
    }, [props.selectedId]);

    //close modal
    function _onClose() {
        props.onClose();
    }

    // handle select item
    function _handleSelect(id) {
        props.onSelect(id);
        props.onClose();
    }

    // handle search
    function _handleSearch() {
        _onBlurAnimation()
    }

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    return (
        <Modal statusBarTranslucent={true}
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            style={[Styles.backgroundColorBlur]}
            onRequestClose={() => _onClose()}>

            <TouchableWithoutFeedback onPress={() => _onClose()}>
                <View style={[Styles.flexOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.alignItemsCenter, Styles.backgroundColorBlur]}
                keyboardShouldPersistTaps={'always'}>

                <View style={[Styles.fullWidth, Styles.paddingHorizontal24, Styles.paddingBottom24, Styles.paddingTop16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, Styles.backgroundColorWhite, { maxHeight: '70%' }]}>

                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight26, Styles.colorOnyx]}>
                            Filter
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.center, Styles.borderRadius24, Styles.backgroundColorDawnPink]}
                            onPress={() => _onClose()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    {/* search input */}
                    <SearchInput type={1}
                        id={'search'}
                        placeholder={'Search by store'}
                        value={searchValue}
                        focusId={focusId}
                        onFocus={() => _onFocusAnimation('search')}
                        onEndEditing={() => _onBlurAnimation()}
                        onSubmitEditing={_handleSearch}
                        onChangeText={value => {
                            setSearchValue(value);
                        }} />

                    {/* store list */}
                    <FlatList data={props.data}
                        vertical={true}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, i) => `key-${i}`}
                        contentContainerStyle={[Styles.marginTop8]}
                        renderItem={({ item, index }) => {
                            return (
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingBottom8]}
                                    onPress={() => _handleSelect(item.store_id)}>
                                    <View style={[Styles.flexOne, Styles.borderRadius4, Styles.padding8, Styles.marginRight8, (selectedId - 1 == index) && Styles.backgroundColorCyanBlue]}>
                                        {/* Store  name */}
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize16, (selectedId - 1 == index) ? Styles.colorDarkJungleGreen : Styles.colorDavyGrey]}>
                                            {item.store_name}
                                        </Text>
                                    </View>

                                    {/* {
                                            (selectedId == index) && (
                                                <View style={[Styles.width3, Styles.height25, Styles.borderRadius100, Styles.backgroundColorLogoRed]} />
                                            )
                                        } */}
                                </TouchableOpacity>
                            )
                        }} />
                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
}