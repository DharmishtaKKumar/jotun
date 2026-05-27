/**
 * File : video-watched-status.js
 * Description: video watched status screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version:1.1
 */

import React, { useState, useEffect, useContext, Fragment } from "react";
import { View, ScrollView, Image, Text, FlatList } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation, ActivityIndicators } from "../../Components/Other";
import { Service } from "../../../Service";
import { EmptyList } from "../../Components/Cards";
import { AuthContext, I18n } from "../../../Navigator/router";

export default function VideoWatchedStatus(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // useState variable
    const [videoData, setVideoData] = useState([]);
    const [screenLoading, setScreenLoading] = useState(true);

    // initial get data 
    useEffect(() => {
        _getVideosWatched();
    }, []);

    // API Function - get quiz completed data
    async function _getVideosWatched() {
        let get = true;
        let api = "training/tracking/video-watched";
        let params = null;
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setVideoData(response.data);
                setScreenLoading(false);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setScreenLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    // INLINE - COMPONENT learning status card
    function LearningStatusCard(props) {
        return (
            <Fragment>
                {/* course status card */}
                <View style={[Styles.borderRadius16, Styles.padding8, Styles.marginBottom8, Styles.backgroundColorEarlyDawn]} >
                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <View style={[Styles.width218]}>
                        {/* course title */}
                            <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.textAlignLeft]}>
                                {props.data.video_name}
                            </Text>
                            {/* course start date */}
                            <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4]}>
                                {I18n.t('video_watched_on')}: {props.data.watched_on}
                            </Text>
                        </View>

                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4]}>
                            {props.data.duration}
                        </Text>
                    </View>

                    {/* course status */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                        {/* <Image source={require('../../../Assets/images/lit.png')}
                            style={[Styles.heightWidth16]} /> */}
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen, Styles.paddingHorizontal4]}>
                            {props.data.points}
                        </Text>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                            {(props.data.points == 1) ? I18n.t('earned_point') : I18n.t('earned_points')}
                        </Text>
                    </View>
                </View>
            </Fragment>
        )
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
            <CustomNavigation title={I18n.t('videos_watched')} back_navigation={true}/>

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
               style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height40, Styles.backgroundColorNavyBlue]} />

                {/* courses data */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>
                    {
                        (screenLoading) ?
                            <View style={[Styles.flexOne, Styles.center]}>
                                <ActivityIndicators />
                            </View>
                            :
                            (videoData.data.length > 0) ?
                                <Fragment>
                                    {/* course status */}
                                    <View style={[Styles.flexOne, Styles.padding16]}>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.paddingBottom16]}>
                                            {videoData.video_watched} {I18n.t('videos_watched')}
                                        </Text>

                                        {/* learning status list */}
                                        <View style={[Styles.flexOne]}>
                                            <FlatList data={videoData.data}
                                                bounces={false}
                                                horizontal={false}
                                                overScrollMode={'never'}
                                                showsHorizontalScrollIndicator={false}
                                                keyExtractor={(item, index) => `key_${index}`}
                                                renderItem={({ item, index }) => {
                                                    return (
                                                        // learning status card
                                                        <LearningStatusCard data={item} />
                                                    );
                                                }} />
                                        </View>
                                    </View>
                                </Fragment>
                                :
                                <View style={[Styles.flexOne, Styles.center]}>
                                    <EmptyList />
                                </View>
                    }
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}