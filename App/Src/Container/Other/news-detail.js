/**
 * File : news-detail.js
 * Description: news details screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-render-html,react-native-safe-area-context
 * Version: 1.1
 */

import React, { useState, useEffect, Fragment } from "react";
import { View, Text, StatusBar, ScrollView, Image, FlatList, TouchableOpacity, Linking } from "react-native";
import { useNavigation } from "@react-navigation/native";
import RenderHtml, { defaultSystemFonts } from 'react-native-render-html';
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation, ActivityIndicators } from "../../Components/Other";
import { Service } from "../../../Service";

const source = {
    html: `
        <html>
            <body>
                <h5 style="color: ${COLORS.LOGO_RED}; margin: 10px 0px;">
                    General news
                </h5>
                <p style="margin: 0px">
                    In a vibrant stride towards industry leadership, Jotun, a renowned player in the paint industry, has emerged as a trailblazer, setting new standards with its innovative products and unwavering commitment to sustainability. Jotun's latest offerings showcase a spectrum of colors that not only inspire creativity but also redefine the painting experience for consumers. From cutting-edge formulations to trendsetting hues, Jotun's commitment to quality and aesthetics positions it at the forefront of the competitive paint market.
                    What truly distinguishes Jotun is its commitment to sustainability, as proven by a line of environmentally friendly products. Jotun not only contributes to a greener globe by incorporating sustainable practices into its manufacturing processes and product compositions, but it also resonates with environmentally aware consumers. While Jotun's vivid success story continues to lead the paint industry, the company's innovative approach and commitment to sustainability serve as a beacon for the entire sector, ushering in a new era of responsible and aesthetically beautiful home design.
                </p>
                
                <a href="https://evoqins.com" style="margin: 10px 0px">A link!</a>
            </body>
        </html>
    `
};

const systemFonts = ['NotoSans-Regular', 'NotoSans-Bold', 'NotoSans-SemiBold', 'NotoSans-Bold', 'PlayfairDisplay-Bold', 'PlayfairDisplay-SemiBold', 'PlayfairDisplay-Medium', 'PlayfairDisplay-Regular', ...defaultSystemFonts];

const tagsStyles = {
    body: {
        whiteSpace: 'normal',
    },
    h1: {
        fontFamily: 'PlayfairDisplay-Bold',
        fontSize: CONSTANTS.Width20,
        fontWeight: 'normal',
    },
    h2: {
        fontFamily: 'PlayfairDisplay-Bold',
        fontSize: CONSTANTS.Width18,
        fontWeight: 'normal',
    },
    h3: {
        fontFamily: 'PlayfairDisplay-SemiBold',
        fontSize: CONSTANTS.Width16,
        fontWeight: 'normal',
    },
    h4: {
        fontFamily: 'PlayfairDisplay-SemiBold',
        fontSize: CONSTANTS.Width14,
        fontWeight: 'normal',
    },
    h5: {
        fontFamily: 'PlayfairDisplay-SemiBold',
        fontSize: CONSTANTS.Width12,
        lineHeight: CONSTANTS.Width16,
        fontWeight: 'normal',
    },
    p: {
        fontFamily: 'NotoSans-Regular',
        fontSize: CONSTANTS.Width14,
        lineHeight: CONSTANTS.Width22,
        color: COLORS.DARK_JUNGLE_GREEN,
    },
    a: {
        fontFamily: 'NotoSans-Regular',
        fontSize: CONSTANTS.Width14,
        lineHeight: CONSTANTS.Width22,
        color: COLORS.DARK_JUNGLE_GREEN,
        textDecorationLine: 'none'
    }
};

const renderersProps = {
    a: {
        onPress(event, url, htmlAttribs, target) {
            console.log('url |', url);
        }
    }
}

export default function NewsDetail(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [apiLoading, setApiLoading] = useState(true);
    const [newsData, setNewsData] = useState([]);

    // initial get data
    useEffect(() => {
        _getNewsDetail(props.route.params.id);
    }, []);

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
            } else {
                console.log('api response error ')
            }
            setApiLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'News details'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>
                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorWhite]}>
                        Vibrant Success: Jotun leads the paint industry with innovative products and sustainable solutions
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
                                <Image source={require('../../../Assets/images/news-image1.png')}
                                    resizeMode={'contain'}
                                    style={[Styles.fullWidth, Styles.height220, Styles.borderRadius8]} />

                                <RenderHtml contentWidth={CONSTANTS.Width}
                                    defaultTextProps={{
                                        extBreakStrategy: 'simple'
                                    }}
                                    renderersProps={renderersProps}
                                    systemFonts={systemFonts}
                                    source={source}
                                    tagsStyles={tagsStyles} />

                                <View style={[Styles.marginVertical16]}>
                                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorBlack]}>
                                        More related news
                                    </Text>
                                </View>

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
                                                onPress={() => _handleRelatedNews(item.news_category)}
                                                style={[Styles.width192, Styles.marginBottom16, index != newsData.related_news.length - 1 && Styles.marginRight16]}>
                                                <Image source={{ uri: item.thumbnail_url }}
                                                    resizeMode={'cover'}
                                                    style={[Styles.fullWidth, Styles.height100, Styles.borderRadius8]} />

                                                <View style={[Styles.marginTop11, Styles.marginBottom5]}>
                                                    <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}
                                                        numberOfLines={3}
                                                        ellipsizeMode={'tail'}>
                                                        {item.title}
                                                    </Text>
                                                </View>

                                                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorLogoRed]}>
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