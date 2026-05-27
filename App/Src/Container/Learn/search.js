
/**
 * File : search.js
 * Description: search screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native, react-native-safe-area-context
 * Version:1.1
 */

import React, { Fragment, useEffect, useState, useContext } from "react";
import { View, Text, ScrollView, TouchableOpacity, I18nManager } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { SearchInput } from "../../Components/FormElements";
import { ActivityIndicators, Chip, CustomNavigation } from "../../Components/Other";
import { Service } from "../../../Service";
import { EmptyList } from "../../Components/Cards";
import { AuthContext, I18n } from "../../../Navigator/router";

export default function Search() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [searchLoading, setSearchLoading] = useState(false);
    const [popularSearches, setPopularSearches] = useState([]);
    const [recentSearches, setRecentSearches] = useState([]);
    const [searchResult, setSearchResult] = useState([]);
    const [searchValue, setSearchValue] = useState('');
    const [searchActive, setSearchActive] = useState(false);
    const [focusId, setFocusId] = useState('');

    // get initial recent search data 
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _getSearchHistory();
        });
        return subscribe;
    }, [navigation]);

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // Function - handle clear all recent search 
    async function _handleClearAll() {
        //
    }

    // Function - handling on press of search link
    function _handleLink(obj) {
        console.log('obj ::=>', obj);

        // resource_type_id: 2 => course
        // resource_type_id: 3 => quiz
        // resource_type_id: 4 => video

        if (obj != null) {
            navigation.pop();
            if (obj.resource_type_id == 2) {
                navigation.navigate('course-details', { id: obj.resource_id });
            } else if (obj.resource_type_id == 3) {
                navigation.navigate('flash-video', { id: obj.resource_id });
            }
            // _addSearchedResource(obj);
        }
    }

    // Function - clearing search states
    const _clearSearch = () => {
        setSearchActive(false);
        setSearchResult([]);
        setSearchValue('');
    }

    // API - handle search
    async function _handleSearch(data) {
        if (searchActive) {
            _clearSearch();
        } else {
            let get = false;
            let api = 'training/search';
            let params = {
                query: data
            };

            try {
                setSearchLoading(true);
                let response = await Service(get, api, params);
                console.log(api, 'response |', { params }, JSON.stringify(response));
                if (response.status_code == 200) {
                    setSearchActive(true);
                    setSearchResult(response.data);
                } else if (response.status_code == 401) {
                    signOut();
                } else {
                    console.log('api response error');
                }
                setSearchLoading(false);
            } catch (error) {
                console.log(api, 'catch error |', error);
            }
        }
    }

    // API - add searched resource to search history list
    const _addSearchedResource = async (obj) => {
        let get = false;
        let api = 'training/searched-resource';
        let params = {
            resource_type_id: obj.resource_type_id,
            resource_id: obj.resource_id
        }

        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // API - get recent search history and popular searches
    const _getSearchHistory = async () => {
        let get = true;
        let api = 'training/list-search-history';
        let params = null;

        try {
            setScreenLoading(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response));
            if (response.status_code == 200) {
                setPopularSearches(response.data.tending_search);
                setRecentSearches(response.data.search_history);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    return (
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
                    edges={['top']}
                    forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={I18n.t('search')} back_navigation={true}/>

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
 style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>
                <View style={[Styles.backgroundColorNavyBlue]}>

                    {/* search input */}
                    <View style={[Styles.marginHorizontal16]}>
                        <SearchInput type={2}
                            id={'search'}
                            placeholder={I18n.t('search_courses_videos')}
                            value={searchValue}
                            focusId={focusId}
                            loading={searchLoading}
                            active={searchActive}
                            autoFocus={true}
                            editable={!searchLoading}                   // disabling editing while searching
                            onFocus={() => _onFocusAnimation('search')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={(is_search) => {
                                if (searchValue.length > 0 && !searchActive) {
                                    _handleSearch(searchValue);
                                } else if (is_search) {
                                    _clearSearch();
                                }
                            }}
                            onChangeText={value => {
                                setSearchValue(value);
                                if (value.length > 0 || searchActive) {
                                    setSearchActive(false);
                                } else {
                                    _clearSearch();
                                }
                            }} />
                    </View>

                    <View style={[Styles.height64]} />
                </View>
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingVertical24, Styles.paddingHorizontal16, Styles.marginTopMinus32]}>

                    {
                        screenLoading == true ? (
                            <ActivityIndicators />
                        ) : (
                            (searchActive == false) ? (
                                <Fragment>

                                    {/* popular search list */}
                                    {
                                        popularSearches.length > 0 && (
                                            <Fragment>
                                                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                    {I18n.t('popular_searches')}
                                                </Text>

                                                <View style={[Styles.row, Styles.flexWrap, Styles.paddingTop16]}>
                                                    {
                                                        popularSearches.map((item, index) => {
                                                            return (
                                                                <View style={[Styles.marginBottom8]}
                                                                    key={index}>
                                                                    <Chip type={2}
                                                                        item={item.name}
                                                                        icon={'search-normal'}
                                                                        onPress={() => {
                                                                            setSearchValue(item.name);
                                                                            _handleSearch(item.name);

                                                                        }} />
                                                                </View>
                                                            )
                                                        })
                                                    }
                                                </View>
                                            </Fragment>
                                        )
                                    }

                                    {/* recent searches */}
                                    {
                                        (recentSearches.length > 0) &&
                                        <View>
                                            <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginTop16, Styles.marginBottom8]}>
                                                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                    {I18n.t('recent_search')}
                                                </Text>
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => _handleClearAll()}>
                                                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLogoRed]}>
                                                        {I18n.t('clear_all')}
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>

                                            {
                                                recentSearches.map((item, index) => {
                                                    return (
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            key={index}
                                                            style={[Styles.row, Styles.spaceBetween, Styles.alignItemsFlexStart, Styles.paddingTop16]}
                                                            onPress={() => _handleLink(item)}>
                                                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                                {item.name}
                                                            </Text>
                                                            <Icon name={'link'}
                                                                size={CONSTANTS.Width16}
                                                                color={COLORS.DARK_JUNGLE_GREEN} />
                                                        </TouchableOpacity>
                                                    );
                                                })
                                            }
                                        </View>
                                    }
                                </Fragment>
                            ) : (
                                <Fragment>
                                    {/* Search results*/}
                                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsFlexEnd, Styles.marginBottom8]}>
                                        <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                            {I18n.t('search_result')}
                                        </Text>
                                    </View>

                                    {/* recent search list */}
                                    {
                                        searchResult.length > 0 ? (
                                            searchResult.map((item, index) => {
                                                return (
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        key={index}
                                                        style={[Styles.row, Styles.spaceBetween, Styles.alignItemsFlexStart,Styles.alignItemsCenter, Styles.paddingTop16]}
                                                        onPress={() => _handleLink(item)}>
                                                        <View style={[Styles.width304]}>
                                                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                                {item.resource_name}
                                                            </Text>
                                                        </View>
                                                        <Icon name={'link'}
                                                            size={CONSTANTS.Width16}
                                                            style={[I18nManager.isRTL && Styles.marginLeft12]}
                                                            color={COLORS.DARK_JUNGLE_GREEN} />
                                                    </TouchableOpacity>
                                                )
                                            })
                                        ) : searchActive && (
                                            <View style={[Styles.flexOne, Styles.center]}>
                                                <EmptyList description={I18n.t('no_search_found')} />
                                            </View>
                                        )
                                    }
                                </Fragment>
                            )
                        )
                    }
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}