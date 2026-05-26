/**
 * File : flash-video.js
 * Description: flash video screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-orientation-locker, react-native-video-cache, react-native-safe-area-context,
 *               react-native-system-navigation-bar
 * Version:1.1
 */

import React, { useState, useRef, useEffect, useContext, Fragment } from "react";
import { View, Text, StatusBar, ScrollView, TouchableOpacity, StyleSheet, Image, FlatList, ImageBackground, Platform, I18nManager } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
// react-native-video-cache removed; no-op shim (incompatible with react-native-video v6)
const convertToProxyURL = (url) => url;
import Orientation from 'react-native-orientation-locker';
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import SystemNavigationBar from 'react-native-system-navigation-bar';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import VideoPlayer from '../../Plugins/VideoPlayer';
import { ActivityIndicators, Chip } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";
import { Service } from "../../../Service";
import { _formatDuration } from "../../../Helper";
import { AuthContext, I18n } from "../../../Navigator/router";

export default function FlashVideo(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation variables
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // reference variables
    const videoPlayerRef = useRef();
    const videoProgressRef = useRef(0);

    // useState variables
    const [videoId, setVideoId] = useState(props.route.params.id && props.route.params.id);
    const [videoData, setVideoData] = useState({});
    const [screenLoading, setScreenLoading] = useState(true);
    const [isPaused, setIsPaused] = useState(false);
    const [isVideoCompleted, setIsVideoCompleted] = useState(false);
    const [pointsEarned, setPointsEarned] = useState(null);
    const [otherVideos, setOtherVideos] = useState([]);

    useEffect(() => {
        if (isFocused) {
            SystemNavigationBar.navigationHide();
            Orientation.unlockAllOrientations();
            _getVideoDetails();
        }
        return () => {
            Orientation.lockToPortrait();
            SystemNavigationBar.navigationShow();
        }
    }, [isFocused, videoId]);

    // Function - handling back button
    const _handleBack = () => {
        navigation.goBack();
    }

    // Function - playing new video
    const _handlePlayNewVideo = (id) => {
        if (id != videoId) {
            Orientation.unlockAllOrientations();
            SystemNavigationBar.navigationHide();
            setScreenLoading(true);
            setVideoId(id);
            setIsVideoCompleted(false);
        }
    }

    // Function - going back to the upSkill tab
    const _handleMoreVideos = () => {
        navigation.navigate('learn', { tab: 1 });
    }

    // API - update video progress
    const _updateVideoProgress = async (is_video_completed) => {
        if (is_video_completed) {
            Orientation.lockToPortrait();
            SystemNavigationBar.navigationShow();
            setIsVideoCompleted(true);
            setScreenLoading(true);
        }

        let get = false;
        let api = 'training/video/update-progress';
        let params = {
            video_id: videoId,
            progress: Math.round(videoProgressRef.current),
            is_completed: is_video_completed
        }

        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                if (response.data != null) {
                    setPointsEarned(response.data.points);
                    setOtherVideos(response.data.other_videos);
                }
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setScreenLoading(false);
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    // API - get the video details
    const _getVideoDetails = async () => {
        let get = false;
        let api = 'training/video/get-url';
        let params = {
            video_id: videoId
        }

        try {
            setScreenLoading(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                setVideoData(response.data);
                var initial_progress = response.data.progress_in_seconds;
                videoProgressRef.current = initial_progress;
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setScreenLoading(false);
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    // Inline component - video content
    function VideoContent() {
        return (
            <View style={[Styles.padding16]}>
                <View style={[Styles.rowCenter, Styles.flexWrap, Styles.marginBottom8]}>
                    {
                        (videoData.tags != null) &&
                        videoData.tags.map((item, index) => (
                            <Chip key={index}
                                type={1}
                                item={item}
                                isDisabled={true}
                                chipStyle={[Styles.backgroundColorWhite]} />
                        ))

                    }
                </View>

                <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorWhite, Styles.textAlignLeft]}
                    ellipsizeMode={'tail'}
                    numberOfLines={2}>
                    {videoData.video_name}
                </Text>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, { paddingTop: -insets.top }]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={isVideoCompleted ? 'dark-content' : 'light-content'}
                backgroundColor={'transparent'} />

            <TouchableOpacity style={[Styles.position, Styles.top16, Styles.left16, Styles.activeZIndex, (Platform.OS == 'ios') ? Styles.marginTop32 : Styles.marginTop16]}
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleBack()}>
                <Icon name={'arrow-left'}
                    size={CONSTANTS.Width24}
                    color={isVideoCompleted ? COLORS.BALTIC_SEA_DARK : COLORS.WHITE}
                    style={[I18nManager.isRTL && [Styles.transForm180]]} />
            </TouchableOpacity>

            {
                screenLoading == true ? (
                    <ActivityIndicators />
                ) : (
                    (isVideoCompleted == false) ? (
                        <View style={[Styles.flexOne]}>
                            {/* time add in video url to update the video cache */}
                            <VideoPlayer
                                type={2}
                                source={{ uri: convertToProxyURL(videoData.video_url) }}
                                ref={videoPlayerRef}
                                disableBack={true}
                                disableVolume={true}
                                fullscreenAutorotate={false}
                                tapAnywhereToPause={false}
                                fullScreen={false}
                                resizeMode={'contain'}
                                paused={isPaused}
                                showOnStart={false}
                                style={[{ ...StyleSheet.absoluteFill, }]}
                                videoStyle={[Styles.fullWidth, Styles.fullHeight]}
                                videoContent={() => <VideoContent />}
                                toggleResizeModeOnFullscreen={false} // toggle resize mode on fullscreen
                                onProgress={(progress) => videoProgressRef.current = progress.currentTime}
                                onPause={() => _updateVideoProgress(false)}
                                onLoadStart={() => {
                                    console.log('this is video loading');
                                }}
                                lastVideo={false}
                                onEnd={() => _updateVideoProgress(true)}
                                onChangeSeekLayout={(width) => {
                                    console.log('seek width ::=>', width);
                                }} />
                        </View>
                    ) : (
                        <ScrollView showsVerticalScrollIndicator={false}
                            bounces={false}
                            keyboardShouldPersistTaps={'always'}
                            style={[Styles.fullHeight]}
                            contentContainerStyle={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
                            overScrollMode={'never'}>
                            <View style={[{ height: StatusBar.currentHeight }]} />

                            {
                                pointsEarned != null && (
                                    <Fragment>
                                        <Image source={require('../../../Assets/images/win.gif')}
                                            style={[Styles.alignSelfCenter, Styles.width218, Styles.height141, Styles.marginTop56, Styles.marginBottom14]}
                                            resizeMode={'contain'} />

                                        <View style={[Styles.marginBottom8, Styles.row, Styles.center]}>
                                            {/* <Image source={require('../../../Assets/images/lit.png')}
                                                style={[Styles.heightWidth40]}
                                                resizeMode={'contain'} /> */}
                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize40, Styles.colorCarminePink]}>
                                                {pointsEarned}
                                            </Text>
                                        </View>

                                        <Text style={[Styles.playfairDisplayRegular, Styles.fontSize16, Styles.lineHeight21, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                            {I18n.t('watch_points_added_to_profile')}
                                        </Text>
                                    </Fragment>
                                )
                            }

                            {
                                (otherVideos != null) &&
                                <Fragment>
                                    <View style={pointsEarned != null ? [Styles.marginTop4] : [Styles.marginTop56]}>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDavyGrey, Styles.textAlignCenter]}>
                                            {I18n.t('watch_videos_earn_rewards')}
                                        </Text>
                                    </View>

                                    <View style={[Styles.fullWidth, Styles.backgroundColorSnowDrift, Styles.borderRadius8, Styles.paddingVertical14, Styles.paddingHorizontal12, Styles.marginTop18]}>
                                        <View style={[Styles.rowCenter, Styles.marginBottom14]}>
                                            <Icon name={'video-octagon'}
                                                size={CONSTANTS.Width24}
                                                color={COLORS.LOGO_RED}
                                                style={[Styles.marginRight8]} />
                                            <Text style={[Styles.playfairDisplayMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                {I18n.t('other_snippet_videos')}
                                            </Text>
                                        </View>

                                        <FlatList data={otherVideos}
                                            bounces={false}
                                            overScrollMode={'never'}
                                            horizontal={true}
                                            showsHorizontalScrollIndicator={false}
                                            keyExtractor={(item, index) => `key-${index}`}
                                            ItemSeparatorComponent={() => <View style={[Styles.width20]} />}
                                            renderItem={({ item, index }) => {

                                                let duration_width = (item.progress / item.duration) * 100;      // progress in percentage
                                                let formatted_duration = _formatDuration(item.duration);        // formatted duration to min:sec format

                                                return (
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        onPress={() => _handlePlayNewVideo(item.video_id)}>
                                                        <ImageBackground source={{ uri: item.thumbnail_url }}
                                                            resizeMode={'cover'}
                                                            style={[Styles.Width138, Styles.height78, Styles.justifyFlexEnd]}
                                                            imageStyle={[Styles.borderRadius8]}>

                                                            <View style={[Styles.borderRadius8, Styles.overFlow]}>

                                                                {/* time */}
                                                                {
                                                                    (item.duration_text != null) &&
                                                                    <View style={[Styles.marginBottom3, Styles.marginRight6, Styles.center, Styles.borderRadius4, Styles.height20, Styles.alignSelfFlexEnd, Styles.paddingHorizontal6, { backgroundColor: '#0F0F0FCC' }]}>
                                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorWhite]}>
                                                                            {/* {formatted_duration} */}
                                                                            {item.duration_text}
                                                                        </Text>
                                                                    </View>
                                                                }


                                                                {/* see bar */}
                                                                {/* <View style={[Styles.fullWidth, Styles.height3, Styles.backgroundColorWhite40]}>
                                                            <View style={[Styles.height3, Styles.backgroundColorLogoRed, { width: `${duration_width}%` }]} />
                                                        </View> */}
                                                            </View>
                                                        </ImageBackground>

                                                        <View style={[Styles.marginTop6, Styles.marginBottom2, Styles.Width138]}>
                                                            <Text numberOfLines={1}
                                                                ellipsizeMode={'tail'}
                                                                style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.textAlignLeft]}>
                                                                {item.name}
                                                            </Text>
                                                        </View>
                                                        <View style={[Styles.Width138]}>
                                                            <Text numberOfLines={1}
                                                                ellipsizeMode={'tail'}
                                                                style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDavyGrey, Styles.textAlignLeft]}>
                                                                {item.description}
                                                            </Text>
                                                        </View>
                                                    </TouchableOpacity>
                                                )
                                            }} />
                                    </View>

                                    <View style={[Styles.margin24]}>
                                        <PrimaryButton type={1}
                                            label={I18n.t('browse_more_videos')}
                                            loading={false}
                                            onPress={_handleMoreVideos} />
                                    </View>
                                </Fragment>
                            }
                        </ScrollView>
                    )
                )
            }
        </SafeAreaView>
    )
}