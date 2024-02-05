/**
 * File :favorites.js
 * Description: favorites screen
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */


import React, { useState } from "react";
import { View, SafeAreaView, StatusBar, ScrollView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation, Chip } from "../../Components/Other";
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
        image: require('../../../Assets/images/resources-1.png')
    },
    {
        id: 2,
        title: 'Successful negotiation : Essential strategies & skills',
        section: 10,
        hours: 2,
        image: require('../../../Assets/images/resources-2.png')
    },
    {
        id: 3,
        title: 'Sales training for high performing teams.',
        section: 14,
        hours: 4,
        image: require('../../../Assets/images/resources-3.png')
    },
    {
        id: 4,
        title: 'professional selling: 3 steps to high-performance.',
        section: 14,
        hours: 4,
        image: require('../../../Assets/images/resources-1.png')
    },
]

export default function Favorites() {
    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [selectedTab, setSelectedTab] = useState(0);

    // function handle selected tab
    function _handleSelectedTab(id) {
        console.log('selectd id ::=>', id);
        setSelectedTab(id);
    }

    // Function - handle resource card
    function _handleResourceCard() {

    }

    // Function - handle video card
    function _handleVideoCard() {

    }

    return (
        <SafeAreaView Style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} />
            <CustomNavigation title={'Favorite courses'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}

                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height40, Styles.backgroundColorPrimary]} />


                {/* favorite data */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, { marginTop: -32 }]}>

                    {/* favorite  tab  */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8, Styles.marginBottom12]}>
                        {
                            TAB_DATA.map((item, index) => {
                                return (
                                    <Chip key={index}
                                        type={3}
                                        item={item.name}
                                        icon={item.icon}
                                        isActive={index == selectedTab}
                                        isDisabled={false}
                                        onPress={() => { _handleSelectedTab(index) }} />
                                )
                            })
                        }
                    </View>

                    {
                        (selectedTab == 0) ?
                            // resources card
                            < FlatList data={RESOURCES_DATA}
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
                                            <ResourcesCard
                                                onPress={_handleResourceCard} />
                                        </View>
                                    )
                                }} />
                            :
                            // video card
                            <FlatList data={[1, 2, 3, 4, 5]}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                numColumns={1}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={Styles.paddingBottom80}
                                key={'_-'}
                                keyExtractor={(item, index) => `key_-${index}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.marginBottom16]}>
                                            <VideoCard onPress={_handleVideoCard} />
                                        </View>
                                    )
                                }} />
                    }

                    <View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}