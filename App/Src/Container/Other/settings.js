/**
 * File : settings.js
 * Description: settings screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version: 1.1
 */

import React, { useState, useRef, useEffect, Fragment } from "react";
import { View, Text, ScrollView, TouchableOpacity, Image, PanResponder, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Video from 'react-native-video';
import Orientation from 'react-native-orientation-locker';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";

export default function Settings(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variable
    const navigation = useNavigation();

    const videoPlayerRef = useRef();
    const seekerMaxWidthRef = useRef(0);
    const durationRef = useRef(0);
    const timerRef = useRef(0);

    // useState variables
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    // video player useStates
    const [isPaused, setIsPaused] = useState(true);
    const [seekerWidth, setSeekerWidth] = useState(0);
    const [isVideoLoading, setIsVideoLoading] = useState(true);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [update, setUpdate] = useState(new Date());

    useEffect(() => {
        if (!isVideoLoading) {
            // timerRef.current = 30;
            // videoPlayerRef.current.seek(30);
            // setIsPaused(false);
        }
    }, [isVideoLoading]);

    // seek bar responder
    const panResponder = React.useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: (evt, gestureState) => true,
            onMoveShouldSetPanResponder: (evt, gestureState) => true,
            onPanResponderGrant: (evt, gestureState) => {
                setSeekerWidth(evt.nativeEvent.locationX);
            },
            onPanResponderMove: (evt, gestureState) => {
                if (evt.nativeEvent.locationX > seekerMaxWidthRef.current) {
                    setSeekerWidth(seekerMaxWidthRef.current);
                } else {
                    setSeekerWidth(evt.nativeEvent.locationX);
                }
            },
            onPanResponderRelease: (evt, gestureState) => {
                if (evt.nativeEvent.locationX >= seekerMaxWidthRef.current) {
                    videoPlayerRef.current.seek(durationRef.current);
                } else {
                    let seek_p = evt.nativeEvent.locationX / seekerMaxWidthRef.current;
                    let seek_time = seek_p * durationRef.current;
                    videoPlayerRef.current.seek(seek_time);
                }
            }
        })
    ).current;

    const _togglePlayPause = () => {
        setIsPaused(!isPaused);
    }
    
    const _toggleFullScreen = () => {
        if (isFullScreen) {
            Orientation.lockToPortrait();
            videoPlayerRef.current.dismissFullscreenPlayer();
        } else {
            Orientation.lockToLandscape();
            videoPlayerRef.current.presentFullscreenPlayer();
        }
        setIsFullScreen(!isFullScreen);
    }

    const increaseTime = () => {
        videoPlayerRef.current.seek(50);
    }

    // Function - handling notifications switch
    const _handleNotifications = () => {
        setNotificationsEnabled(!notificationsEnabled);
    }

    // Function - handling navigation
    const _handleNavigation = () => {
        navigation.navigate('reset-password');
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Settings'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorPrimary]} />
                </View>
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>

                    <View style={[Styles.paddingVertical16, Styles.paddingHorizontal12, Styles.borderRadius16, Styles.backgroundColorSpringWood]}>

                        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                            <View style={[Styles.rowCenter]}>
                                <View style={[Styles.heightWidth36, Styles.center, Styles.borderRadius8, Styles.backgroundColorFog, Styles.marginRight16]}>
                                    <Icon name={'notifications'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.BALTIC_SEA} />
                                </View>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen]}>
                                    Notifications
                                </Text>
                            </View>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handleNotifications()}>
                                <Image source={notificationsEnabled == true ? require('../../../Assets/images/switch-on.png') : require('../../../Assets/images/switch-off.png')}
                                    style={[Styles.height24, Styles.Width36]}
                                    resizeMode={'contain'} />
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.rowCenter, Styles.spaceBetween]}
                            onPress={() => _handleNavigation()}>
                            <View style={[Styles.rowCenter]}>
                                <View style={[Styles.heightWidth36, Styles.center, Styles.borderRadius8, Styles.backgroundColorFog, Styles.marginRight16]}>
                                    <Icon name={'security-safe'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.BALTIC_SEA} />
                                </View>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen]}>
                                    Reset password
                                </Text>
                            </View>

                            <Icon name={'arrow'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BALTIC_SEA}
                                style={[Styles.transForm180]} />
                        </TouchableOpacity>
                    </View>

                    {/* <View style={[Styles.marginVertical24, Styles.height220, Styles.fullWidth, Styles.borderRadius16, Styles.backgroundTransparent, Styles.overFlow]}>
                        <Video source={{ uri: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4' }}
                            ref={videoPlayerRef}
                            // poster={require('../../../Assets/images/banner-bg2.png')}
                            paused={isPaused}
                            fullscreen={isFullScreen}
                            onLoadStart={() => setIsVideoLoading(true)}
                            onLoad={(data) => {
                                durationRef.current = data.duration;
                                setIsVideoLoading(false);
                                setIsPaused(false);
                            }}
                            onProgress={(data) => {
                                timerRef.current = Math.round(data.currentTime);
                                let width_p = data.currentTime / data.seekableDuration;
                                setSeekerWidth(width_p * seekerMaxWidthRef.current);
                            }}
                            onEnd={() => {
                                setIsPaused(true);
                                videoPlayerRef.current.seek(0);
                            }}

                            onError={(err) => console.log('error |', err)}
                            style={[Styles.backgroundColorBlack, Styles.fullWidth, Styles.fullHeight]} />

                        {
                            isVideoLoading == true ? (
                                <ActivityIndicator color={COLORS.WHITE} size={40} style={[Styles.position, Styles.alignSelfCenter, { top: CONSTANTS.Width90 }]} />
                            ) : (
                                <Fragment>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _togglePlayPause()}
                                        style={[Styles.position, Styles.alignSelfCenter, Styles.center, Styles.heightWidth44, Styles.backgroundColorWhite, Styles.borderRadius32, { top: CONSTANTS.Width88 }]}>
                                        <Icon name={isPaused ? 'play-circle' : 'pause-circle'}
                                            size={CONSTANTS.Width20}
                                            color={COLORS.LOGO_RED} />
                                    </TouchableOpacity>

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _toggleFullScreen()}
                                        style={[Styles.position, Styles.right16, Styles.top16]}>
                                            <Text>full screen</Text>
                                    </TouchableOpacity>
                                </Fragment>
                            )
                        }

                        {
                            isVideoLoading == false && (
                                <View style={[Styles.position, Styles.alignSelfCenter, Styles.bottom15, Styles.fullWidth85, Styles.height10, Styles.backgroundColorWhite]}
                                    collapsable={false}
                                    {...panResponder.panHandlers}
                                    onLayout={(event) => seekerMaxWidthRef.current = event.nativeEvent.layout.width}>

                                    <View style={[Styles.height10, Styles.backgroundColorLogoRed, { width: seekerWidth, maxWidth: seekerMaxWidthRef.current }]} />
                                </View>
                            )
                        }
                    </View>

                    <View style={[Styles.padding16]}>
                        <Text>
                            {timerRef.current}/{Math.round(durationRef.current)}
                        </Text>
                    </View>

                    <PrimaryButton loading={false}
                        label={'update'}
                        onPress={() => increaseTime()} /> */}
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}