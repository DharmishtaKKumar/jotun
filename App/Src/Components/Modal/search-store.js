/* 
    File: search-store.js
    Description: search store modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useState, useRef, memo, Fragment } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from "react-native";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { SearchInput } from "../FormElements";
import { ActivityIndicators } from "../Other";
import { EmptyList } from "../Cards";
import { I18n } from "../../../Navigator/router";


export default memo(SearchStore);
function SearchStore(props) {

    // useRef variables
    const scrollRef = useRef(null);

    // useState variables
    const [searchLoading, setSearchLoading] = useState(false);
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [value, setValue] = useState('');
    const [modalVisible, setModalVisible] = useState(props.show);
    const [data, setData] = useState(props.data);
    const [storeData, setStoreData] = useState(props.data);
    const [searchValue, setSearchValue] = useState('');
    const [focusId, setFocusId] = useState('');
    const [searchActive, setSearchActive] = useState(false);

    // initial set data 
    useEffect(() => {
        setModalVisible(props.show);
        setData(props.data);

        console.log('store data ::=>', props.data);
    }, [setModalVisible]);

    // initial select id
    useEffect(() => {
        setSelectedId(props.selectedId);
        console.log('props.selectedId ::=>', props.selectedId);
    }, [props.selectedId]);

    //close modal
    function _onClose() {
        props.onClose();
    }

    // handle select item
    function _handleSelect(store_id, id) {
        console.log('store id ::=>', id);
        props.onSelect(store_id, id);
        props.onClose();
    }

    // handle search
    function _handleSearch() {
        _onBlurAnimation();
        const filterData = filterStore(searchValue);
        setData(filterData);
        setSearchLoading(false);
    }

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // Function to filter store based on user input
    function filterStore(input) {
        const filteredStore = storeData.filter(item =>
            item.store_name.toLowerCase().includes(input.toLowerCase())
        );
        setSearchActive(true);
        return filteredStore;
    }

    // Function - clearing search states
    const _clearSearch = () => {
        setSearchActive(false);
        setData(storeData);
        setSearchValue('');
    }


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
                style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.alignItemsCenter, Styles.backgroundColorBlur]}>

                <View style={[Styles.fullWidth, Styles.paddingHorizontal24, Styles.paddingBottom24, Styles.paddingTop16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, Styles.backgroundColorWhite, { maxHeight: '70%' }]}>

                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight26, Styles.colorOnyx]}>
                            {I18n.t('select_store')}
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
                        placeholder={I18n.t('search_store')}
                        value={searchValue}
                        focusId={focusId}
                        active={searchActive}
                        onFocus={() => _onFocusAnimation('search')}
                        onEndEditing={() => _onBlurAnimation()}
                        onSubmitEditing={(is_search) => {
                            if (searchValue.length > 0 && !searchActive) {
                                setSearchLoading(true);
                                _handleSearch();
                            } else if (is_search) {
                                _clearSearch();
                            }
                        }}
                        onChangeText={value => {
                            setSearchValue(value);
                            if (value.length > 0) {
                                setSearchActive(false);
                            } else {
                                _clearSearch();

                            }
                        }} />

                    {
                        (data.length > 0) ?
                            <Fragment>
                                {/* store list */}
                                <FlatList data={data}
                                    vertical={true}
                                    keyboardShouldPersistTaps={"always"}
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    contentContainerStyle={[Styles.marginTop8]}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <View>
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingBottom8]}
                                                    onPress={() => _handleSelect(item.store_id, index)}>
                                                    <View style={[Styles.flexOne, Styles.borderRadius4, Styles.padding8, Styles.marginRight8, (selectedId == index) && Styles.backgroundColorCyanBlue]}>
                                                        {/* Store  name */}
                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize16, (selectedId == index) ? Styles.colorDarkJungleGreen : Styles.colorDavyGrey]}>
                                                            {item.store_name}
                                                        </Text>
                                                    </View>

                                                    {/* {
                                            (selectedId == index) && (
                                                <View style={[Styles.width3, Styles.height25, Styles.borderRadius100, Styles.backgroundColorLogoRed]} />
                                            )
                                        } */}
                                                </TouchableOpacity>

                                            </View>
                                        )
                                    }} />
                            </Fragment>
                            :
                            // empty screen
                            <View style={[Styles.padding32]}>
                                <EmptyList description={'No store found.'} />
                            </View>


                    }
                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
}