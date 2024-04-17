
/**
 * File : notification.js
 * Description: notification screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState, Fragment } from "react";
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
// profile tab data
const NOTIFICATION_TAB_DATA = ['All ', 'Jotun news', 'Product promotions', 'Competition'];

// notification card data
const NOTIFICATION_DATA = [
    {
        id: 1,
        title: `🎉 Exciting News! Don't Miss Out on Our Exclusive Campaign! 🎁`,
        description: 'Dear Valued Customers,We are thrilled to announce our latest marketing campaign designed exclusively for you!',
        image: null
    },
    {
        id: 2,
        title: `Exclusive Limited-Time Offers!`,
        description: `Keep an eye out for special deals available only during this campaign. Act fast to grab these before they're gone!`,
        image: require('../../../Assets/images/notification.png')
    },
    {
        id: 3,
        title: `🏆 Exciting Daily Competition Alert! 🎉`,
        description: `Join today's challenge for a chance to win big! Act fast—competition ends soon.Explore our amazing products, contribute to sales targets, and earn bonus reward points.Don't miss out! 🚀 #CompetitionTime #WinBig`,
        image: null
    },
    {
        id: 4,
        title: `🎉 Exciting News! Don't Miss Out on Our Exclusive Campaign! 🎁`,
        description: 'Dear Valued Customers,We are thrilled to announce our latest marketing campaign designed exclusively for you!',
        image: null
    },
]

export default function Notification() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(true);
    const [searchValue, setSearchValue] = useState('');
    const [focusId, setFocusId] = useState('');
    const [selectedTab, setSelectedTab] = useState(null);
    const [notificationData, setNotificationData] = useState([]);
    const [tabData, setTabData] = useState([]);
    const [pageNum, setPageNum] = useState(1);


    // initial get data
    useEffect(() => {
        _getNotificationList();
        _getNotificationFilterData();
    }, []);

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
        _searchNotification();
        console.log('handle search data ::=>',);

    }

    // function handle notification
    function _handleNotification() {
        console.log('notification detail ');
        navigation.navigate('notificationDetail');

    }

    // Function - handle selected tab
    function _handleSelectedTab(id) {
        console.log('selected id :;=>', id);
        setSelectedTab(id);
        setApiLoading(true);
        _getNotificationList(id);
    }



    // Function - handling the pagination
    const _handlePagination = () => {
        console.log('no end reach');
        setPageNum(pageNum + 1);
    }

    // API Function- get notification list data
    const _getNotificationList = async (id) => {
        let get = false;
        let api = "notification/list";
        let params = {
            page_num: 1,
            category_id: id
        };
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response));
            if (response.status_code == 200) {
                setNotificationData(response.data);
                setApiLoading(false);
            } else {
                console.log('api response error');
            }
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }


    // API Function  - get notification filter data
    const _getNotificationFilterData = async () => {
        let get = true;
        let api = "notification/filter-data";
        let params = null;
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', response.data);
            if (response.status_code == 200) {
                setTabData(response.data);
                setScreenLoading(false);
            }
        } catch (err) {
            console.log(api, 'catch error |', err);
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
            console.log(api, 'response |', response.data, params);
            if (response.status_code == 200) {
                setScreenLoading(false);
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
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Notifications'} />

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
                            placeholder={'Search by title'}
                            value={searchValue}
                            focusId={focusId}
                            onFocus={() => _onFocusAnimation('search')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={_handleSearch}
                            onChangeText={value => {
                                setSearchValue(value);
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

                                {/* notification tab */}
                                <View style={[Styles.marginVertical16]}>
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
                                                    onPress={() => _handleSelectedTab(item.value)} />
                                            )
                                        }} />
                                </View>

                                <View style={[Styles.flexOne]}>
                                    {
                                        (apiLoading) ?
                                            <ActivityIndicators />
                                            :
                                            <Fragment>
                                                <FlatList data={notificationData}
                                                    vertical={true}
                                                    showsVerticalScrollIndicator={false}
                                                    keyExtractor={(item, i) => `key-${i}`}
                                                    ListEmptyComponent={() => <EmptyList type={8} />}
                                                    onEndReached={() => {
                                                        _handlePagination();
                                                    }}
                                                    renderItem={({ item, index }) => {
                                                        return (
                                                            <NotificationCard data={item}
                                                                lastItem={index == notificationData - 1}
                                                                onSelect={_handleNotification} />
                                                        )
                                                    }} />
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