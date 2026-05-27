/**
 * File :favorites.js
 * Description: favorites screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState, useContext } from "react";
import { View, ScrollView, FlatList, Text } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";


// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation, Tab, ActivityIndicators } from "../../Components/Other";
import { ResourcesCard, VideoCard, EmptyList } from "../../Components/Cards";
import { Service } from "../../../Service";
import { _favorite } from "../../../Helper";
import Toast from 'react-native-toast-message';
import { AuthContext, I18n } from "../../../Navigator/router";


// favorites tab data
const TAB_DATA = [
    {
        id: 1,
        name: 'Resources',
        // icon: 'flash'
    },
    {
        id: 2,
        name: 'Videos',
        // icon: 'video_player'
    }
];

export default function Favourites() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation declaration
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState(0);
    const [favoriteData, setFavoriteData] = useState([]);
    const [favoriteLoading, setFavoriteLoading] = useState(false);

    console.log('selected tab ::', selectedTab);
    
    // initial get data
    useEffect(() => {
        // if (isFocused) {
        //     console.log('selected tab :::', selectedTab);
        //     setSelectedTab(0)
        setScreenLoading(true);
            _getFavoriteData();
        // }
    }, [selectedTab]);

    // Function - handle selected tab
    function _handleSelectedTab(index) {
        setSelectedTab(index);
        // if (index != selectedTab ) {
        //     setScreenLoading(true);
        //     _getFavoriteData();
        // } else {
        //     setScreenLoading(false);
        //     _getFavoriteData();
        // }
     
    }

    // Function - handle resource card
    function _handleResourceCard(id) {
        navigation.navigate('course-details', { id: id });
    }

    // Function - handle video card
    function _handleVideoCard(id) {
        navigation.navigate('flash-video', { id: id });
    }

    // API Function - get favorite data
    async function _getFavoriteData() {
        let get = false;
        let api = "favourite/get-favourite";
        let params = {
            type: (selectedTab == 0) ? "COURSE" : "VIDEO"
        };
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response), params);
            if (response.status_code == 200) {
                setFavoriteData(response.data);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setScreenLoading(false);
        } catch (err) {
            console.log(api, 'catch error', err);
            setScreenLoading(false);
        }
    }

    // API Function - remove favorite courses 
    async function _handleFavorite(type, data, index) {
        setFavoriteLoading(true);
        let favourite_data = await _favorite((type == 1) ? data.course_id : data.video_id, (type == 1) ? "COURSE" : "VIDEO");
        if (favourite_data.status_code == 200) {
            Toast.show({ type: 'success', text1: (type == 1) ? I18n.t('course_removed_from_favorites') : I18n.t('video_removed_from_favourites') });
            let arr = [...favoriteData];
            arr.splice(index, 1);
            setFavoriteData(arr);
            setFavoriteLoading(false);
        } else {
            Toast.show({ type: 'failure', text1: favourite_data.message });
            setFavoriteLoading(false);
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
            <CustomNavigation title={I18n.t('favorites')} back_navigation={true}/>

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />

                {/* favorite data */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, { marginTop: -32 }]}>

                    {/* favorite  tab  */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8, Styles.marginBottom16]}>
                        {
                            TAB_DATA.map((item, index) => {
                                return (
                                    <Tab key={index}
                                        type={4}
                                                    background_color={COLORS.CHROME_YELLOW}
                                        icon={item.icon}
                                        item={item.name}
                                        isActive={index == selectedTab}
                                        onPress={() => _handleSelectedTab(index)} />
                                )
                            })
                        }
                    </View>

                    {
                        (screenLoading) ? (
                            <ActivityIndicators />
                        ) : (
                            (selectedTab == 0) ? (
                                <FlatList data={favoriteData}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    keyboardShouldPersistTaps={'always'}
                                    numColumns={2}
                                    showsVerticalScrollIndicator={false}
                                    key={'_'}
                                    keyExtractor={(item, index) => `key_${index}`}
                                    ListEmptyComponent={() => (<EmptyList type={3} />)}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <View style={[Styles.marginBottom18, index % 2 == 0 ? Styles.marginRight16 : null]}>
                                                <ResourcesCard data={item}
                                                    id={index}
                                                    type={2}
                                                    favoriteDisable={favoriteLoading}
                                                    onPressFavorite={_handleFavorite}
                                                    onPress={_handleResourceCard} />
                                            </View>
                                        )
                                    }} />
                            ) : (
                                <FlatList data={favoriteData}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    keyboardShouldPersistTaps={'always'}
                                    numColumns={1}
                                    showsVerticalScrollIndicator={false}
                                    contentContainerStyle={Styles.paddingBottom80}
                                    key={'-'}
                                    keyExtractor={(item, index) => `key_-${index}`}
                                    ListEmptyComponent={() => (<EmptyList type={3} />)}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <View style={[Styles.marginBottom16]}>
                                                <VideoCard data={item}
                                                    id={index}
                                                    type={2}
                                                    favoriteDisable={favoriteLoading}
                                                    onPressFavorite={_handleFavorite}
                                                    onPress={_handleVideoCard} />
                                            </View>
                                        )
                                    }} />
                            )
                        )
                    }
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}