/**
 * File : news-listing.js
 * Description: news listing screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version: 1.1
 */

import React, { useState, useEffect, useContext } from "react";
import { View, Text, ScrollView, FlatList, I18nManager } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation, Tab, ActivityIndicators } from "../../Components/Other";
import { NewsCard, EmptyList } from "../../Components/Cards";
import { Service } from "../../../Service";
import { AuthContext, I18n } from "../../../Navigator/router";

// news tab data
const NEWS_TYPES = [
    {
        id: 0,
        icon: 'document',
        title: 'all'
    },
    {
        id: 1,
        icon: 'flash-circle',
        title: 'product_launch'
    },
    {
        id: 2,
        icon: 'notifications',
        title: 'company_updates'
    },
    {
        id: 3,
        icon: 'jotun-news',
        title: 'industry_insights'
    },
];


export default function NewsListing() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [apiLoading, setApiLoading] = useState(true);
    const [selectedType, setSelectedType] = useState(0);
    const [newsData, setNewsData] = useState([]);

    // initial get news data
    useEffect(() => {
        _getNewsData(0);
    }, []);

    // Function - handling news type change
    const _handleNewsTypeChange = (id) => {
        setSelectedType(id)
        setApiLoading(true);
        _getNewsData(id);
    }

    // Function - handling news detail
    const _handleNewsDetail = (id) => {
        navigation.push('news-detail', { id });
    }

    // API - handle search
    async function _getNewsData(type) {
        let get = false;
        let api = 'news/get-news';
        let params = {
            type: type
        };
        try {
            let response = await Service(get, api, params);
            // console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                setNewsData(response.data);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
            setApiLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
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
            <CustomNavigation title={I18n.t('news')} back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
          style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height56]} />
                </View>
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingVertical24]}>

                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, (I18nManager.isRTL ? Styles.lineHeight26 : Styles.lineHeight16), Styles.colorBlack, Styles.paddingHorizontal16]}>
                        {I18n.t('news_for_you')}
                    </Text>

                    <View style={[Styles.marginVertical16]}>
                        <FlatList data={NEWS_TYPES}
                            bounces={false}
                            overScrollMode={'never'}
                            horizontal={true}
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item, index) => `key_${index}`}
                            renderItem={({ item, index }) => {
                                return (
                                    <Tab type={4}
                                        background_color={COLORS.CHROME_YELLOW}
                                        // icon={item.icon}
                                        item={I18n.t(item.title)}
                                        chipStyle={[(index == 0) && Styles.marginLeft16, (index == NEWS_TYPES.length - 1) && Styles.marginRight16]}
                                        isActive={item.id == selectedType}
                                        onPress={() => _handleNewsTypeChange(item.id)} />
                                )
                            }} />
                    </View>

                    {
                        (apiLoading) ?
                            <ActivityIndicators />
                            :
                            <FlatList data={newsData}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                numColumns={2}
                                showsVerticalScrollIndicator={false}
                                key={'_'}
                                contentContainerStyle={[Styles.paddingHorizontal16]}
                                keyExtractor={(item, index) => `key_${index}`}
                                ListEmptyComponent={() => (<EmptyList type={7} />)}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.width156, Styles.marginBottom16, index % 2 == 0 ? Styles.marginRight16 : null]}>
                                            <NewsCard data={item}
                                                onPress={_handleNewsDetail} />
                                        </View>
                                    )
                                }} />
                    }


                </View>
            </ScrollView>
        </SafeAreaView>
    )
}