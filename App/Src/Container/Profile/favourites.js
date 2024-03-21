/**
 * File :favorites.js
 * Description: favorites screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState } from "react";
import { View, ScrollView, FlatList, Text } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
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
    const isFocused = useIsFocused();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState(0);
    const [favoriteData, setFavoriteData] = useState([]);

    // initial get data
    useEffect(() => {
        if (isFocused) {
            _getFavoriteData();
        }
    }, [isFocused, selectedTab]);

    // Function - handle selected tab
    function _handleSelectedTab(index) {
        setScreenLoading(true);
        setSelectedTab(index);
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
            console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                setFavoriteData(response.data);
            }
            setScreenLoading(false);
        } catch (err) {
            console.log(api, 'catch error', err);
        }
    }

    // API Function - remove favorite courses 
    async function _handleFavorite(type, index, id) {
        let get = false;
        let api = "favourite/resource";
        let params = {
            id: id,
            type: (type == 1) ? "COURSE" : "VIDEO"
        };
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                let arr = [...favoriteData];
                arr.splice(index, 1);
                setFavoriteData(arr);
            }
        } catch (err) {
            console.log(api, 'catch error', err);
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
                                    <Tab key={index}
                                        type={2}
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
                                    ListEmptyComponent={() => (
                                        <View style={[Styles.marginVertical24]}>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                No Data Found...
                                            </Text>
                                        </View>
                                    )}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <View style={[Styles.marginBottom18, index % 2 == 0 ? Styles.marginRight16 : null]}>
                                                <ResourcesCard data={item}
                                                    type={2}
                                                    onPressFavorite={() => _handleFavorite(1, index, item.course_id)}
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
                                    ListEmptyComponent={() => (
                                        <View style={[Styles.marginVertical24]}>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                No Data Found...
                                            </Text>
                                        </View>
                                    )}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <View style={[Styles.marginBottom16]}>
                                                <VideoCard data={item}
                                                    type={2}
                                                    onPressFavorite={() => _handleFavorite(2, index, item.video_id)}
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