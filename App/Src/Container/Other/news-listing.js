/**
 * File : news-listing.js
 * Description: news listing screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version: 1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation, Tab, ActivityIndicators } from "../../Components/Other";
import { SearchInput } from "../../Components/FormElements";
import { NewsCard, EmptyList } from "../../Components/Cards";
import { Service } from "../../../Service";

// news tab data
const NEWS_TYPES = [
    {
        id: 0,
        icon: 'document',
        title: 'All'
    },
    {
        id: 1,
        icon: 'flash-circle',
        title: 'Product launch'
    },
    {
        id: 2,
        icon: 'notifications',
        title: 'Company updates'
    },
    {
        id: 3,
        icon: 'jotun-news',
        title: 'Industry insights'
    },
];


export default function NewsListing() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [apiLoading, setApiLoading] = useState(true);
    const [searchValue, setSearchValue] = useState('');
    const [searchActive, setSearchActive] = useState(false);
    const [focusId, setFocusId] = useState('');
    const [selectedType, setSelectedType] = useState(0);
    const [newsData, setNewsData] = useState([]);

    // initial get news data
    useEffect(() => {
        _getNewsData(0);
    }, []);

    // Function - handling textInput focus
    const _onFocusAnimation = (id) => {
        setFocusId(id);
    }

    // Function - handle search
    async function _handleSearch() {
        if (searchActive) {
            setSearchValue('');
        } else {
            console.log('call api');
        }
        setSearchActive(!searchActive);
    }

    // Function - handling news type change
    const _handleNewsTypeChange = (id) => {
        setSelectedType(id)
        setApiLoading(true);
        _getNewsData(id);
    }

    // Function - handling news detail
    const _handleNewsDetail = (id) => {
        navigation.push('news-detail', { id });
    }


    // API - handle search
    async function _getNewsData(type) {
        let get = false;
        let api = 'news/get-news';
        let params = {
            type: type
        };

        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                setNewsData(response.data);
            } else {
                console.log('api response error ')
            }
            setApiLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Jotun news'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>

                    {/* search input */}
                    {/* <SearchInput type={2}
                        id={'search'}
                        placeholder={'Search by news category'}
                        value={searchValue}
                        focusId={focusId}
                        active={searchActive}
                        onFocus={() => _onFocusAnimation('search')}
                        onEndEditing={() => _onFocusAnimation('')}
                        onSubmitEditing={_handleSearch}
                        onChangeText={value => setSearchValue(value)} /> */}

                    <View style={[Styles.height56]} />
                </View>
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32,  Styles.paddingVertical24]}>

                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorBlack,Styles.paddingHorizontal16]}>
                        News for you
                    </Text>

                    <View style={[Styles.marginVertical16]}>
                        <FlatList data={NEWS_TYPES}
                            bounces={false}
                            overScrollMode={'never'}
                            horizontal={true}
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item, index) => `key_${index}`}
                            renderItem={({ item, index }) => {
                                return (
                                    <Tab type={2}
                                        icon={item.icon}
                                        item={item.title}
                                        chipStyle={[(index == 0) && Styles.marginLeft16, (index == NEWS_TYPES.length - 1) && Styles.marginRight16]}
                                        isActive={item.id == selectedType}
                                        onPress={() => _handleNewsTypeChange(item.id)} />
                                )
                            }} />
                    </View>

                    {
                        (apiLoading) ?
                            <ActivityIndicators />
                            :
                            <FlatList data={newsData}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                numColumns={2}
                                showsVerticalScrollIndicator={false}
                                key={'_'}
                                contentContainerStyle={[Styles.paddingHorizontal16]}
                                keyExtractor={(item, index) => `key_${index}`}
                                ListEmptyComponent={() => (<EmptyList type={7} />)}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.width156, Styles.marginBottom16, index % 2 == 0 ? Styles.marginRight16 : null]}>
                                            <NewsCard data={item}
                                                onPress={_handleNewsDetail} />
                                        </View>
                                    )
                                }} />
                    }


                </View>
            </ScrollView>
        </SafeAreaView>
    )
}