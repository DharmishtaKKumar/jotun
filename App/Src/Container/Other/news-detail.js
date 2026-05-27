/**
 * File : news-detail.js
 * Description: news details screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-render-html,react-native-safe-area-context
 * Version: 1.1
 */

import React, { useState, useEffect, useContext, Fragment, isFocused } from "react";
import { View, Text, ScrollView, Image, FlatList, TouchableOpacity, I18nManager } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation, ActivityIndicators } from "../../Components/Other";
import { Service } from "../../../Service";
import { HtmlParsers } from "../Other";
import { AuthContext, I18n } from "../../../Navigator/router";
import { useIsFocused } from '@react-navigation/native';


export default function NewsDetail(props) {

    //useIsFocused variable
    const isFocused = useIsFocused();

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // useState variables
    const [apiLoading, setApiLoading] = useState(true);
    const [newsData, setNewsData] = useState([]);

    // initial get data
    useEffect(() => {
        if (isFocused) {
            _getNewsDetail(props.route.params.id);
        }
    }, [isFocused, props.route.params.id]);

    // Function - handling related news
    const _handleRelatedNews = (id) => {
        setApiLoading(true);
        _getNewsDetail(id);
    }

    // API - handle search
    async function _getNewsDetail(id) {
        let get = false;
        let api = 'news/detail';
        let params = {
            id: id
        };
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));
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
            <CustomNavigation title={I18n.t('news_details')} back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorWhite, Styles.textAlignLeft]}>
                        {newsData.title}
                    </Text>

                    <View style={[Styles.height56]} />
                </View>
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>
                    {
                        (apiLoading) ?

                            <View style={[Styles.flexOne]}>
                                <ActivityIndicators />
                            </View>
                            :
                            <Fragment>
                                {/* news image */}
                                <Image source={{ uri: newsData.thumbnail_url }}
                                    resizeMode={'contain'}
                                    style={[Styles.fullWidth, Styles.height220, Styles.borderRadius8]} />

                                <HtmlParsers
                                    type={2}
                                    data={newsData.description} />

                                {(newsData.related_news.length > 0) &&
                                    <View style={[Styles.marginVertical16]}>
                                        <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, (I18nManager.isRTL ? Styles.lineHeight20 : Styles.lineHeight16), Styles.colorBlack]}>
                                            {I18n.t('more_related_news')}
                                        </Text>
                                    </View>
                                }

                                <FlatList data={newsData.related_news}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    keyboardShouldPersistTaps={'always'}
                                    showsHorizontalScrollIndicator={false}
                                    horizontal={true}
                                    key={'_'}
                                    keyExtractor={(item, index) => `key_${index}`}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                onPress={() => _handleRelatedNews(item.news_id)}
                                                style={[Styles.width192, Styles.marginBottom16, index != newsData.related_news.length - 1 && Styles.marginRight16]}>
                                                <Image source={{ uri: item.thumbnail_url }}
                                                    resizeMode={'cover'}
                                                    style={[Styles.fullWidth, Styles.height100, Styles.borderRadius8]} />

                                                <View style={[Styles.marginTop11, Styles.marginBottom5]}>
                                                    <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.textAlignLeft]}
                                                        numberOfLines={3}
                                                        ellipsizeMode={'tail'}>
                                                        {item.title}
                                                    </Text>
                                                </View>

                                                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorLogoRed, Styles.textAlignLeft]}>
                                                    {item.news_category}
                                                </Text>
                                            </TouchableOpacity>
                                        )
                                    }} />
                            </Fragment>
                    }
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}