
/* 
    File: search-store.js
    Description: search store modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, FlatList, KeyboardAvoidingView, ScrollView } from "react-native";


//manual imports 
import { Styles, CONSTANTS } from "../../../Theme";
import { SearchInput } from "../FormElements";



export default function SearchStore(props) {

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
    function _handleSelect(item) {
        props.onSelect(item.id, true, item.country_name);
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
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            style={[Styles.backgroundColorBlur]}
            onRequestClose={() => _onClose()}>



            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                style={[Styles.flexOne, Styles.backgroundColorBlur]}
                keyboardShouldPersistTaps={'always'}>

                <TouchableWithoutFeedback onPress={() => _onClose()}>
                    <View style={[Styles.flexOne, Styles.backgroundColorBlur]} />

                </TouchableWithoutFeedback>

                <ScrollView
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    style={[Styles.flexGrowOne]}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}
                    ref={scrollRef}>


                    <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.alignItemsCenter, Styles.backgroundColorBlur]}>
                        <View style={[Styles.fullWidth, Styles.padding24, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, Styles.backgroundColorWhite]}>

                            {/* search input */}
                            <SearchInput
                                type={1}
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
                                            onPress={() => _handleSelect(item)}>
                                            <View style={[Styles.flexOne, Styles.borderRadius4, Styles.padding8, Styles.marginRight8, (selectedId == index) && Styles.backgroundColorCyanBlue]}>
                                                {/* Store  name */}
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize16, (selectedId == index) ? Styles.colorDarkJungleGreen : Styles.colorDavyGrey]}>
                                                    {item.name}
                                                </Text>
                                            </View>

                                            {/* {
                                        (selectedId == index) &&
                                        <View style={[Styles.width3, Styles.height25, Styles.borderRadius100, Styles.backgroundColorLogoRed]} />

                                    } */}
                                        </TouchableOpacity>
                                    )
                                }} />
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </Modal>
    )
}