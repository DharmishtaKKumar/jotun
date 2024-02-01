
/**
 * File : notification.js
 * Description: notification screen
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

import React, { useState } from "react";
import { View, Text, SafeAreaView, StatusBar, ScrollView, TouchableOpacity } from "react-native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { NotificationCard } from "../../Components/Cards";
import { SearchInput } from "../../Components/FormElements";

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

    // useState variables
    const [searchValue, setSearchValue] = useState('');
    const [focusId, setFocusId] = useState('');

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

    return (
        <SafeAreaView Style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>
                <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} />

                <View style={[Styles.backgroundColorPrimary]}>
                    {/* header tab */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.padding16, Styles.backgroundColorPrimary]}>
                        <Icon name={'arrow-left'}
                            size={CONSTANTS.Width24}
                            color={COLORS.WHITE}
                            style={[Styles.marginRight8]} />

                        <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>
                            Notifications
                        </Text>
                    </View>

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
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop16, { marginTop: -32 }]}>

                    {/* notification card */}
                    <NotificationCard
                        data={NOTIFICATION_DATA} />

                </View>
            </ScrollView>
        </SafeAreaView>
    )
}