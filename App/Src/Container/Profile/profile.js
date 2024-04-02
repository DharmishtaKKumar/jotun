/**
 * File :profile.js
 * Description: profile screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { Fragment, useState, useMemo, useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity, StatusBar, Image, FlatList, ImageBackground } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Store } from '../../../Store';

// manual import 
import { CONSTANTS, Styles, COLORS } from "../../../Theme";
import { CustomNavigation, Tab } from "../../Components/Other";
import { Statusbar } from "../../Components/StatusBar";
import { PrimaryButton } from "../../Components/Button";

// profile tab data
const TAB_DATA = ['Training tracking', 'Rewards tracking'];

// training data
const TRAINING_DATA = [
    {
        id: 1,
        icon: 'book',
        title: 'No of course complete',
        count: '3',
        status: 'courses completed',
        navigation: 'course-status'
    },
    {
        id: 2,
        icon: 'up-skill',
        title: 'On going courses',
        count: '1',
        status: '1 course in progress ',
        navigation: 'on-going-course-status'
    },
    {
        id: 3,
        icon: 'cup',
        title: 'Quiz completed',
        count: '3',
        status: 'quizzes played',
        navigation: 'quiz-status'
    },
    {
        id: 4,
        icon: 'video-watch',
        title: 'Videos watched',
        count: '2',
        status: 'Videos watched',
        navigation: 'video-watched-status'
    },
    {
        id: 5,
        icon: 'flash',
        title: 'Flash quiz taken',
        count: '3',
        status: 'flash quizzes played',
        navigation: 'flash-quiz-status'
    },
];

// point earn data
const POINT_EARN = [
    {
        id: 1,
        name: 'Quiz',
        percentage: 15,
        color: '#718AD1'
    },
    {
        id: 2,
        name: 'Courses',
        percentage: 25,
        color: '#4A6AC5'
    },
    {
        id: 3,
        name: 'Videos',
        percentage: 30,
        color: '#718AD1'
    },
    {
        id: 4,
        name: 'Quiz',
        percentage: 30,
        color: '#4A6AC5'
    },
];

// achievements data
const ACHIEVEMENTS_DATA = [
    {
        id: 1,
        name: 'Completed courses',
        score: '150'
    },
    {
        id: 2,
        name: 'Videos watched',
        score: '150'
    },
    {
        id: 3,
        name: 'Completed quiz',
        score: '150'
    },
]
export default function Profile(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useState variables
    const [selectedTab, setSelectedTab] = useState(0);
    const [profileData, setProfileData] = useState(Store.getState().Reducer.USER_DATA);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            let nav_params = props.route?.params;
            if (nav_params != undefined) {
                if (nav_params.tab != null) {
                    setSelectedTab(nav_params.tab);
                }
                navigation.setParams({ tab: null });    // removing the params
            }
        });
        return unsubscribe;
    }, [isFocused]);

    // Function - handle selected tab
    function _handleSelectedTab(id) {
        setSelectedTab(id);
    }

    // Function - handle redeem
    function _handleRedeem() {
        navigation.navigate('coupons-redemptions');
    }

    // Function - handle navigation
    function _handleNavigation(data) {
        navigation.navigate(data);
    }

    // Function - training tracking use memo 
    const TrainingTracking = (tt_props) = useMemo(() => {
        return MemoizedTrainingTracking;
    }, []);


    // INLINE COMPONENT - TRAINING TRACKING
    function MemoizedTrainingTracking(tt_props) {
        return (
            <FlatList data={tt_props.data}
                bounces={false}
                horizontal={false}
                overScrollMode={'never'}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, index) => `key_${index}`}
                renderItem={({ item, index }) => {
                    return (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => { _handleNavigation(item.navigation) }}
                            style={[Styles.row, Styles.alignItemsCenter, Styles.borderRadius16, Styles.backgroundColorSpringWood, Styles.paddingLeft8, Styles.paddingTop12, Styles.paddingBottom9, Styles.paddingRight16, Styles.marginBottom8]}>
                            <Icon name={item.icon}
                                size={CONSTANTS.Width24}
                                color={COLORS.DARK_JUNGLE_GREEN} />

                            <View style={[Styles.flexOne, Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginLeft16]}>
                                <View >
                                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorPurplyBlue]}>
                                        {item.title}
                                    </Text>
                                    <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorLogoRed, Styles.paddingTop4]}>
                                        {item.count}{' '}
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDavyGrey]}>
                                            {item.status}
                                        </Text>
                                    </Text>
                                </View>
                                <Icon name={'arrow'}
                                    size={CONSTANTS.Width16}
                                    color={COLORS.DARK_JUNGLE_GREEN}
                                    style={[Styles.transForm180]} />
                            </View>
                        </TouchableOpacity>
                    );
                }
                } />

        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}

            <CustomNavigation title={'Profile'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                {/* profile detail */}
                <View style={[Styles.backgroundColorWhite, Styles.borderRadius16, Styles.marginHorizontal16, Styles.center, Styles.paddingVertical24, Styles.marginTop8]}>
                    {/* profile image container */}
                    <View style={[Styles.heightWidth108]}>
                        <View style={[Styles.heightWidth104, Styles.marginBottom8]}>
                            {/* user profile image */}
                            <Image source={{ uri: profileData.profile_pic }}
                                resizeMode="contain"
                                style={[Styles.fullHeight, Styles.fullWidth, Styles.borderRadius100, Styles.backgroundColorWhiteRock]} />
                        </View>
                        {/* profile edit button */}
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.borderRadius100, Styles.backgroundColorWhite, Styles.position, Styles.bottom0, Styles.right0, Styles.center]}
                            onPress={() => { null }}>
                            <View style={[Styles.backgroundColorWhiteSmoke, Styles.heightWidth24, Styles.borderRadius100, Styles.center]}>
                                <Icon name={'edit'}
                                    size={CONSTANTS.Width16}
                                    color={COLORS.BLACK} />
                            </View>
                        </TouchableOpacity>
                    </View>


                    {/* user name */}
                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize22, Styles.lineHeight30, Styles.colorDarkJungleGreen, Styles.marginTop8]}>
                        {profileData.name}
                    </Text>

                    {/* user email and phone number */}
                    <View style={[Styles.marginTop4, Styles.center, Styles.marginBottom8]}>
                        {
                            profileData.email != null && (
                                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                    {profileData.email}
                                </Text>
                            )
                        }
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop2]}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                {profileData.mobile}
                            </Text>
                            {/* <Icon name={'edit'}
                                size={CONSTANTS.Width16}
                                color={COLORS.DARK_JUNGLE_GREEN}
                                style={[Styles.marginLeft4]} /> */}
                        </View>
                    </View>

                    {/* store name */}
                    <View style={[Styles.row]}>
                        <Icon name={'company'}
                            size={CONSTANTS.Width16}
                            color={COLORS.DARK_JUNGLE_GREEN} />
                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen, Styles.marginLeft4]}>
                            {profileData.store}
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView >
    )
}