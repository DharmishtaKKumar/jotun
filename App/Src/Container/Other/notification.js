
/**
 * File : notification.js
 * Description: notification screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState, useContext, Fragment } from "react";
import { View, ScrollView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { NotificationCard, EmptyList } from "../../Components/Cards";
import { SearchInput } from "../../Components/FormElements";
import { CustomNavigation, ActivityIndicators, Tab } from "../../Components/Other";
import { Service } from "../../../Service";
import { AuthContext, I18n } from "../../../Navigator/router";

export default function Notification() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(true);
    const [searchValue, setSearchValue] = useState('');
    const [selectedTab, setSelectedTab] = useState(null);
    const [focusId, setFocusId] = useState('');
    const [notificationData, setNotificationData] = useState([]);
    const [tabData, setTabData] = useState([]);
    const [pageNum, setPageNum] = useState(1);
    const [searchActive, setSearchActive] = useState(false);
    const [footerLoader, setFooterLoader] = useState(false);

    // initial get data
    useEffect(() => {
        _getNotificationList();
        _getNotificationFilterData();
    }, []);

    // get notification list on tap selection 
    useEffect(() => {
        _getNotificationList();
    }, [selectedTab]);

    // 
    useEffect(() => {
        _getNotificationList();
        setFooterLoader(true);
    }, [pageNum]);

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // function handle search
    function _handleSearch() {
        if (searchActive) {
            _clearSearch();
        } else {
            setApiLoading(true);
            _searchNotification();
        }
        setSearchActive(!searchActive);
    }

    // Function - clearing search states
    const _clearSearch = () => {
        setApiLoading(true);
        _getNotificationList();
        setPageNum(1);
        setSearchActive(false);
        setSearchValue('');
    }

    // function handle notification
    function _handleNotification(data) {
        navigation.navigate('notificationDetail', { data: data });
    }

    // Function - handle selected tab
    function _handleSelectedTab(id) {
        setNotificationData([]);
        setPageNum(1);
        setSelectedTab(id);
        setApiLoading(true);
    }

    // Function - handling the pagination
    const _handlePagination = () => {
        console.log('handle pagination ::=>', pageNum);
        setPageNum(pageNum + 1);
    }

    // API Function- get notification list data
    const _getNotificationList = async () => {
        let get = false;
        let api = "notification/list";
        let params = {
            page_num: pageNum,
            category_id: selectedTab
        };
        try {
            let response = await Service(get, api, params);
            console.log('notification/list response ::=>', params, response.data);
            if (response.status_code == 200) {
                setNotificationData([...notificationData, ...response.data]);
                setApiLoading(false);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setApiLoading(false);
            setFooterLoader(false);
        } catch (err) {
            console.log(api, 'catch error |', err);
            setApiLoading(false);
            setFooterLoader(false);
        }
    }

    // API Function  - get notification filter data
    const _searchNotification = async () => {
        let get = false;
        let api = "notification/search";
        let params = {
            query: searchValue
        };
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setNotificationData(response.data);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setApiLoading(false);
        } catch (err) {
            console.log(api, 'catch error |', err);
            setApiLoading(false);
        }
    }

    // API Function  - get notification filter data
    const _getNotificationFilterData = async () => {
        let get = true;
        let api = "notification/filter-data";
        let params = null;
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setTabData(response.data);
                setScreenLoading(false);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <CustomNavigation title={I18n.t('notifications')} />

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
                            placeholder={I18n.t('search_by_title')}
                            value={searchValue}
                            focusId={focusId}
                            active={searchActive}
                            onFocus={() => _onFocusAnimation('search')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={_handleSearch}
                            onChangeText={(value) => {
                                setSearchValue(value);
                                if (value.length > 0 || searchActive) {
                                    setSearchActive(false);
                                    _getNotificationList();
                                } else {
                                    _clearSearch();
                                }
                            }} />
                    </View>
                    <View style={[Styles.height64]} />
                </View>

                {/* notification data */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop16, Styles.marginTopMinus32]}>

                    {
                        (screenLoading) ?
                            // page loader
                            <ActivityIndicators />
                            :
                            <Fragment>
                                <View style={[Styles.flexOne]}>
                                    {/* notification tab */}
                                    {(!searchActive) &&

                                        <View style={[Styles.marginVertical8]}>
                                            <FlatList data={tabData}
                                                bounces={false}
                                                overScrollMode={'never'}
                                                horizontal={true}
                                                showsHorizontalScrollIndicator={false}
                                                keyExtractor={(item, index) => `key_${index}`}
                                                renderItem={({ item, index }) => {
                                                    return (
                                                        <Tab type={1}
                                                            item={item.label}
                                                            isActive={item.value == selectedTab}
                                                            chipStyle={[(index == 0) && Styles.marginLeft16, (index == tabData.length - 1) && Styles.marginRight16]}
                                                            onPress={() => _handleSelectedTab(item.value)} />
                                                    )
                                                }} />
                                        </View>
                                    }
                                    {
                                        (apiLoading) ?
                                            <ActivityIndicators />
                                            :
                                            <Fragment>
                                                {
                                                    (notificationData.length != 0) ?
                                                        <FlatList data={notificationData}
                                                            vertical={true}
                                                            showsVerticalScrollIndicator={false}
                                                            keyExtractor={(item, i) => `key-${i}`}
                                                            onEndReached={() => {
                                                                _handlePagination();
                                                            }}
                                                            renderItem={({ item, index }) => {
                                                                return (
                                                                    <NotificationCard data={item}
                                                                        lastItem={index == notificationData.length - 1}
                                                                        onSelect={_handleNotification} />
                                                                )
                                                            }}
                                                            ListFooterComponent={() => {
                                                                return (
                                                                    <Fragment>
                                                                        {
                                                                            (footerLoader) &&
                                                                            <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                                                                                <ActivityIndicators />
                                                                            </View>
                                                                        }
                                                                    </Fragment>
                                                                )
                                                            }} />

                                                        :
                                                        <Fragment>
                                                            {
                                                                (searchActive) ?
                                                                    <EmptyList description={`${I18n.t('could_not_find_notification')}${searchValue}.`} />
                                                                    :
                                                                    <EmptyList type={8} />
                                                            }
                                                        </Fragment >
                                                }
                                            </Fragment>
                                    }
                                </View>
                            </Fragment>
                    }
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}