/**
 * File :favorites.js
 * Description: favorites screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */


import React, { Fragment, useEffect, useState } from "react";
import { View, ScrollView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation, Tab, ActivityIndicators } from "../../Components/Other";
import { ResourcesCard, VideoCard } from "../../Components/Cards";
import { Service } from "../../../Service";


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

export default function Favourites() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [apiLoading, setApiLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState(0);
    const [favoriteData, setFavoriteData] = useState([]);

    // initial get data
    useEffect(() => {
        _getFavoriteData(1);
    }, []);

    // Function - handle selected tab
    function _handleSelectedTab(id) {
        setApiLoading(true);
        _getFavoriteData(id + 1);
        setSelectedTab(id);
    }

    // Function - handle resource card
    function _handleResourceCard() {
        navigation.navigate('course-details');
    }

    // Function - handle video card
    function _handleVideoCard() {
        navigation.navigate('course-details');
    }

    // API Function - get favorite data
    async function _getFavoriteData(type) {
        let get = false;
        let api = "favourite/get-favourite";
        let params = {
            type: (type == 1) ? "COURSE" : "VIDEO"
        };
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setFavoriteData(response.data);
            } else {
                console.log('api error');
            };
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

    // API Function - remove favorite courses 
    async function _handleFavorite(type, id) {
        let get = false;
        let api = "favourite/resource";
        let params = {
            id: id,
            type: (type == 1) ? "COURSE" : "VIDEO"
        };
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                let new_array = [...favoriteData];
                new_array.splice(new_array.findIndex(item => item.course_id === id), 1)
                setFavoriteData(new_array);
            } else {
                console.log('api error');
            };
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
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
                        (apiLoading) ?
                            <ActivityIndicators />
                            :
                            <Fragment>
                                {

                                    (selectedTab == 0) ?
                                        // resources card
                                        <FlatList data={favoriteData}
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
                                                            type={2}
                                                            onPressFavorite={() => _handleFavorite(1, item.course_id)}
                                                            onPress={_handleResourceCard} />
                                                    </View>
                                                )
                                            }} />
                                        :
                                        // video card
                                        <FlatList data={favoriteData}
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
                                                            type={2}
                                                            onPressFavorite={() => _handleFavorite(2, item.video_id)}
                                                            onPress={_handleVideoCard} />
                                                    </View>
                                                )
                                            }} />
                                }
                            </Fragment>
                    }
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}