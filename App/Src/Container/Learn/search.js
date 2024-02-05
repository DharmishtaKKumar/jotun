
/**
 * File : search.js
 * Description: search screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-encrypted-storage
 * Version:1.1
 */

import React, { Fragment, useEffect, useState } from "react";
import { View, Text, SafeAreaView, StatusBar, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import EncryptedStorage from 'react-native-encrypted-storage';


// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { SearchInput } from "../../Components/FormElements";
import { CustomNavigation } from "../../Components/Other";

// popular search data
const POPULAR_SEARCH_DATA = ['Sales', 'Skill development', 'Marketing', 'Sales and marketing', 'Limited time offer', 'Top selling', 'Marketing strategy'];

// recent search data
const RECENT_SEARCH_DATA = ['Sales and marketing', 'Market research', 'Marketing analytics', 'Marketing analytics foundation'];

export default function Search() {

    // navigation declaration
    const navigation = useNavigation();


    // get initial recent search data 
    useEffect(() => {
        _getRecentSearchData();
    }, []);


    // useState variables
    const [searchValue, setSearchValue] = useState('');
    const [searchActive, setSearchActive] = useState(false);
    const [recentSearchData, setRecentSearchData] = useState([]);
    const [focusId, setFocusId] = useState('');


    // Function - get recent search data
    async function _getRecentSearchData() {
        var recent_search_data = await EncryptedStorage.getItem('@RECENT_SEARCH');
        if (recent_search_data != null) {
            console.log('data is null');
            setRecentSearchData(recent_search_data);
        }
    }


    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // Function - handle search
    async function _handleSearch() {

        setSearchActive(!searchActive);
        console.log('handle search', recentSearchData);
        

        // if (recentSearchData.length == 0) {
        //     console.log('print 1');
        //     let new_search = ['sales', 'skill development'];
        //     let string = JSON.stringify(new_search);
        //     await EncryptedStorage.setItem('@RECENT_SEARCH', string);
        // } else {
        //     var new_data = recentSearchData;
        //     console.log('new data :;=>', new_data);
        //     new_data.push('top selling');
        //     console.log('new_arry ::=>', new_data);
        // }

        
    }

    // Function - handle popular search
    function _handlePopularSearch(data) {
        setSearchValue(data);
        console.log('search data ::=>', data);
    }

    // Function -  handle clear all
    function _handleClearAll() {


    }

    // Function - handle recent search
    function _handleRecentSearch() {

    }



    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} />
            <CustomNavigation title={'Search'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorPrimary]}>

                    {/* search input */}
                    <View style={[Styles.marginHorizontal16]}>
                        <SearchInput
                            type={2}
                            id={'search'}
                            placeholder={'Search for resources, mcq quiz'}
                            value={searchValue}
                            focusId={focusId}
                            active={searchActive}
                            onFocus={() => _onFocusAnimation('search')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={_handleSearch}
                            onChangeText={value => {
                                setSearchValue(value);
                            }} />
                    </View>

                    <View style={[Styles.height64]} />
                </View>


                {/* search  */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop16, Styles.paddingHorizontal16, { marginTop: -32 }]}>

                    {/* popular searches */}

                    {
                        (!searchActive) ?
                            <Fragment>
                                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                    Popular searches
                                </Text>

                                {/* popular search list */}
                                <View style={[Styles.row, Styles.flexWrap, Styles.paddingTop16]}>
                                    {
                                        POPULAR_SEARCH_DATA.map((item, index) => {
                                            return (
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => { _handlePopularSearch(item) }}
                                                    style={[Styles.row, Styles.alignItemsCenter, Styles.borderRadius20, Styles.padding8, Styles.marginRight8, Styles.marginBottom8, Styles.backgroundColorPeriwinkleGrey]}>
                                                    <Icon name={'search-normal'}
                                                        size={CONSTANTS.Width12}
                                                        color={COLORS.BALTIC_SEA_DARK} />
                                                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.marginLeft4]}>
                                                        {item}
                                                    </Text>
                                                </TouchableOpacity>

                                            )
                                        })
                                    }
                                </View>

                                {/* recent search */}
                                <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsFlexEnd, Styles.marginTop16]}>
                                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                        Recent searches
                                    </Text>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={_handleClearAll}>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLogoRed]}>
                                            Clear all
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                {/* recent search list */}
                                {
                                    RECENT_SEARCH_DATA.map((item) => {
                                        return (
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                style={[Styles.row, Styles.spaceBetween, Styles.alignItemsFlexEnd, Styles.paddingTop16]}
                                                onPress={_handleRecentSearch}>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                    {item}
                                                </Text>
                                                <Icon name={'link'}
                                                    size={CONSTANTS.Width16}
                                                    color={COLORS.DARK_JUNGLE_GREEN} />
                                            </TouchableOpacity>
                                        )
                                    })
                                }
                            </Fragment>
                            :
                            <Fragment>
                                {/* Search results*/}
                                <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsFlexEnd, Styles.marginTop16]}>
                                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                        Search results
                                    </Text>
                                </View>

                                {/* recent search list */}
                                {
                                    RECENT_SEARCH_DATA.map((item) => {
                                        return (
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                style={[Styles.row, Styles.spaceBetween, Styles.alignItemsFlexEnd, Styles.paddingTop16]}
                                                onPress={_handleRecentSearch}>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                    {item}
                                                </Text>
                                                <Icon name={'link'}
                                                    size={CONSTANTS.Width16}
                                                    color={COLORS.DARK_JUNGLE_GREEN} />
                                            </TouchableOpacity>
                                        )
                                    })
                                }
                            </Fragment>

                    }


                </View>
            </ScrollView>
        </SafeAreaView>
    )
}