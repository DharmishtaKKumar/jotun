
/**
 * File : notification.js
 * Description: notification screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState, useContext, Fragment, useLayoutEffect, useRef } from "react";
import { View, ScrollView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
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

    // reference variables
    const searchRef = useRef();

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
    const [endReached, setEndReached] = useState(false);
    const [searchActive, setSearchActive] = useState(false);
    const [footerLoader, setFooterLoader] = useState(false);
    const [reloads, setReloads] = useState(0);

    // initial get data
    useLayoutEffect(() => {
        _getNotificationFilterData();
    }, []);

    // get notification list on tap selection 
    useEffect(() => {
        if (tabData.length != 0) {
            _getNotificationList();
        }
    }, [tabData, selectedTab, pageNum, reloads]);

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // function handle search
    function _handleSearch(is_search) {
        searchRef.current.blur();
        if ((is_search && searchActive) || searchValue.length == 0) {
            setSearchValue('');
            setNotificationData([]);
            setApiLoading(true);
            setPageNum(1);
            setSearchActive(false);
            setReloads(reloads + 1);
        } else {
            setApiLoading(true);
            _searchNotification();
        }
    }

    // function handle notification
    function _handleNotification(data) {
        console.log('_handleNotification:::', data);

        if (data.type == 'Jotun news') {
            navigation.navigate('news-detail', { id: data.data_id });
        } else if (data.type == 'Course') {
            console.log('sdcskjcnds');
            
            navigation.navigate('course-details', { id: data.data_id });
        } else {
            navigation.navigate('notificationDetail', { data: data });
        }
    }

    // Function - handle selected tab
    function _handleSelectedTab(id) {
        setApiLoading(true);
        setNotificationData([]);
        setPageNum(1);
        setSelectedTab(id);
        setEndReached(false);
    }

    // Function - handling the pagination
    const _handlePagination = () => {
        if (endReached == false && footerLoader == false && searchValue?.length == 0) {
            console.log('pageNum |', pageNum);
            setPageNum(pageNum + 1);
            setFooterLoader(true);
        }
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
                if (response?.data?.length == 0) {
                    setEndReached(true);
                }
            } else if (response.status_code == 400) {
                setEndReached(true);
            } else if (response.status_code == 401) {
                signOut();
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
            console.log(api, 'response |', params, response);

            if (response.status_code == 200) {
                setNotificationData(response.data);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                setNotificationData([]);
            }
            setSearchActive(true);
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
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
<SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorNavyBlue]}
            edges={['top']}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <CustomNavigation title={I18n.t('notifications')} back_navigation={true} />

            <View style={[Styles.flexOne, Styles.backgroundColorCultured]}>
                <View style={[Styles.backgroundColorNavyBlue]}>

                    {/* search input */}
                    <View style={[Styles.marginHorizontal16]}>
                        <SearchInput type={2}
                            id={'search'}
                            placeholder={I18n.t('search_by_title')}
                            value={searchValue}
                            focusId={focusId}
                            active={searchActive}
                            inputRef={searchRef}
                            onFocus={() => _onFocusAnimation('search')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={_handleSearch}
                            onChangeText={(value) => {
                                setSearchValue(value);
                            }} />
                    </View>
                    <View style={[Styles.height48]} />
                </View>

                {/* notification data */}
                <View style={[Styles.flexOne, Styles.backgroundColorCultured, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop16, Styles.marginTopMinus32]}>

                    {
                        (screenLoading) ?
                            // page loader
                            <ActivityIndicators />
                            :
                            <View style={[Styles.flexOne]}>
                                {/* notification tab */}
                                {(!searchActive) &&

                                    <View style={[Styles.marginVertical8]}>
                                        <FlatList data={tabData}
                                            bounces={false}
                                            overScrollMode={'never'}
                                            horizontal={true}
                                            keyboardShouldPersistTaps={true}
                                            showsHorizontalScrollIndicator={false}
                                            keyExtractor={(item, index) => `key_${index}`}
                                            renderItem={({ item, index }) => {
                                                return (
                                                    <Tab type={1}
                                                        item={item.label}
                                                        is_border={false}
                                                        background_color={COLORS.PEARL}
                                                        isActive={item.value == selectedTab}
                                                        isDisabled={item.value == selectedTab}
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
                                        <FlatList data={notificationData}
                                            bounces={false}
                                            overScrollMode='never'
                                            showsVerticalScrollIndicator={false}
                                            keyExtractor={(item, i) => `key-${i}`}
                                            keyboardShouldPersistTaps={true}
                                            onEndReachedThreshold={0.1}
                                            onEndReached={() => _handlePagination()}
                                            ListEmptyComponent={() => {
                                                return (
                                                    <Fragment>
                                                        {
                                                            (searchActive) ?
                                                                <EmptyList description={`${I18n.t('could_not_find_notification')}`} searchValue={searchValue} />
                                                                :
                                                                <EmptyList type={8} />
                                                        }
                                                    </Fragment>
                                                )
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
                                }
                            </View>
                    }
                </View>
            </View>
        </SafeAreaView>
    )
}