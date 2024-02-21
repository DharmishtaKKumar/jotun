/**
 * File :favorites.js
 * Description: favorites screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */


import React, { useState } from "react";
import { View, ScrollView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation, Tab } from "../../Components/Other";
import { ResourcesCard, VideoCard } from "../../Components/Cards";


// favorites tab data
const TAB_DATA = [
    {
        id: 1,
        name: 'Resources',
        icon: 'flash'
    },
    {
        id: 2,
        name: 'Videos',
        icon: 'video_player'
    }
];

// resources data 
const RESOURCES_DATA = [
    {
        id: 1,
        title: 'Sales training: Practical sales techniques.',
        section: 14,
        hours: 4,
        image: require('../../../Assets/images/resources-1.png'),
        is_favorite: true,
    },
    {
        id: 2,
        title: 'Successful negotiation : Essential strategies & skills',
        section: 10,
        hours: 2,
        image: require('../../../Assets/images/resources-2.png'),
        is_favorite: true,
    },
    {
        id: 3,
        title: 'Sales training for high performing teams.',
        section: 14,
        hours: 4,
        image: require('../../../Assets/images/resources-3.png'),
        is_favorite: true,
    },
    {
        id: 4,
        title: 'professional selling: 3 steps to high-performance.',
        section: 14,
        hours: 4,
        image: require('../../../Assets/images/resources-1.png'),
        is_favorite: true,
    },
];

const VIDEOS_DATA = [
    {
        is_favorite: true,
    },
    {
        is_favorite: false,
    },
    {
        is_favorite: false,
    },
    {
        is_favorite: false,
    },
    {
        is_favorite: true,
    },
    {
        is_favorite: false,
    },
];

export default function Favorites() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [selectedTab, setSelectedTab] = useState(0);
    const [resourceData, setResourceData] = useState(RESOURCES_DATA);
    const [videosData, setVideosData] = useState(VIDEOS_DATA);

    // Function - handle selected tab
    function _handleSelectedTab(id) {
        setSelectedTab(id);
    }

    // Function - handle resource card
    function _handleResourceCard() {
        navigation.navigate('course-details');
    }

    // Function - handling un favorite resource
    function _handleUnFavorite(type, index) {
        if (type == 1) {            // TYPE-1 :- resource
            let arr = [...resourceData];
            arr = arr.filter((item, iIndex) => iIndex != index);
            setResourceData(arr);
        } else {                    // TYPE-2 :- videos
            let arr = [...videosData];
            arr = arr.filter((item, iIndex) => iIndex != index);
            setVideosData(arr);
        }
    }

    // Function - handle video card
    function _handleVideoCard() {
        navigation.navigate('course-details');
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorLogoBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Favorite courses'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height32, Styles.backgroundColorPrimary]} />

                {/* favorite data */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, { marginTop: -32 }]}>

                    {/* favorite  tab  */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8, Styles.marginBottom16]}>
                        {
                            TAB_DATA.map((item, index) => {
                                return (
                                    <Tab type={2}
                                        icon={item.icon}
                                        item={item.name}
                                        isActive={index == selectedTab}
                                        onPress={() => _handleSelectedTab(index)} />
                                )
                            })
                        }
                    </View>

                    {
                        (selectedTab == 0) ?
                            // resources card
                            <FlatList data={resourceData}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                numColumns={2}
                                showsVerticalScrollIndicator={false}
                                key={'_'}
                                keyExtractor={(item, index) => `key_${index}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.marginBottom18, index % 2 == 0 ? Styles.marginRight16 : null]}>
                                            <ResourcesCard data={item}
                                                onPressFavorite={() => _handleUnFavorite(1, index)}
                                                onPress={_handleResourceCard} />
                                        </View>
                                    )
                                }} />
                            :
                            // video card
                            <FlatList data={videosData}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                numColumns={1}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={Styles.paddingBottom80}
                                key={'-'}
                                keyExtractor={(item, index) => `key_-${index}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.marginBottom16]}>
                                            <VideoCard data={item}
                                                onPressFavorite={() => _handleUnFavorite(2, index)}
                                                onPress={_handleVideoCard} />
                                        </View>
                                    )
                                }} />
                    }
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}