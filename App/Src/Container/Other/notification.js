
/**
 * File : notification.js
 * Description: notification screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useState } from "react";
import { View, StatusBar, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { NotificationCard } from "../../Components/Cards";
import { SearchInput } from "../../Components/FormElements";
import { CustomNavigation, Tab } from "../../Components/Other";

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
    const [searchValue, setSearchValue] = useState('');
    const [focusId, setFocusId] = useState('');
    const [selectedTab, setSelectedTab] = useState(0);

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

    }

    // function handle notification
    function _handleNotification() {
        console.log('notification detail ');
        navigation.navigate('notificationDetail');

    }

    // Function - handle selected tab
    function _handleSelectedTab(id) {
        console.log('selectd id ::=>', id);
        setSelectedTab(id);
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorLogoBlue, { paddingBottom: -insets.bottom }]}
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
                    <ScrollView horizontal={true}
                        bounces={false}
                        overScrollMode={'never'}
                        showsHorizontalScrollIndicator={false}>
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom12, Styles.paddingLeft16]}>
                            {
                                NOTIFICATION_TAB_DATA.map((item, index) => {
                                    return (
                                        <Tab key={index}
                                            type={1}
                                            item={item}
                                            isActive={index == selectedTab}
                                            onPress={() => _handleSelectedTab(index)} />
                                    )
                                })
                            }
                        </View>
                    </ScrollView>

                    {/* notification card */}
                    <NotificationCard
                        data={NOTIFICATION_DATA}
                        onSelect={_handleNotification} />

                </View>
            </ScrollView>
        </SafeAreaView>
    )
}