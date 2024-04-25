/**
 * File : video.js
 * Description: custom video component
 * Author URI : https://evoqins.com
 * Integrations: react-native-video-cache, react-native-video-player
 * Version:1.1
 */

import React, { useRef, useState, useEffect, memo } from "react";
import { View, Dimensions, Platform, StyleSheet } from "react-native";
import convertToProxyURL from 'react-native-video-cache';
import VideoPlayerIos from 'react-native-video-player';

// manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import VideoPlayer from '../../Plugins/VideoPlayer';


export default memo(CustomVideoPlayer);
function CustomVideoPlayer(props) {

    // reference variables
    const isAndroid = useRef(Platform.OS == 'android');

    // useState variables
    const [fullScreenEnabled, setFullScreenEnabled] = useState(props.fullScreenEnabled);
    const [seekLayoutWidth, setSeekLayoutWidth] = useState(1);
    const [duration, setDuration] = useState(1);
    const [seekFill, setSeekFill] = useState(1);
    const [seekBarShow, setSeekBarShow] = useState(false);


    useEffect(() => {
        setFullScreenEnabled(props.fullScreenEnabled);
    }, [props.fullScreenEnabled]);

    useEffect(() => {
        if (duration > 1) {
            let calculateSeekWidth = (props.fillWidth / duration) * seekLayoutWidth;
            setSeekFill(calculateSeekWidth);
            setSeekBarShow(true);
        }
    }, [seekLayoutWidth, duration]);

    return (
        <View style={[Styles.flexOne]}>
            <View style={[isAndroid.current ?
                fullScreenEnabled ? [{ width: '100%', height: '100%' }] : [Styles.marginVertical16, Styles.height220, Styles.fullWidth, Styles.borderRadius16, Styles.backgroundTransparent, Styles.overFlow] :
                [Styles.marginVertical16, Styles.height220, Styles.fullWidth, Styles.borderRadius16, Styles.backgroundTransparent, Styles.overFlow]
            ]}>
                {
                    (isAndroid.current) ? (
                        // time add in video url to update the video cache
                        <VideoPlayer
                            source={{ uri: convertToProxyURL(props.video) }}
                            // source={{ uri: convertToProxyURL('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4') }}
                            poster={props.poster}
                            ref={props.videoPlayerRef}
                            // currentPlaybackTime={20}
                            disableBack={true}
                            disableVolume={false}
                            fullscreenAutorotate={true}
                            fullscreenOrientation="landscape"
                            fullScreen={fullScreenEnabled}
                            posterResizeMode={"cover"}
                            resizeMode={"contain"}
                            showSeekBar={seekBarShow}
                            fillWidth={seekFill}
                            seekTo={props.fillWidth}
                            endWithThumbnail={true}
                            paused={props.isPaused}
                            style={{ ...StyleSheet.absoluteFill, }}
                            videoStyle={(fullScreenEnabled && [Styles.backgroundColorBlack, Styles.alignSelfCenter])}
                            onLoad={(duration) => {
                                console.log('seek duration ::=>', duration.duration);
                                setDuration(duration.duration);
                            }}
                            onBuffer={() => {
                                console.log('on buffer call back function')
                            }}
                            onEnd={() => props.onEnd()}
                            onPause={() => props.onPause()}
                            onPlay={() => props.onPlay()}
                            onProgress={(value) => props.onProgress(value)}
                            onEnterFullscreen={() => {
                                props.onFullScreen(true);
                            }}
                            toggleResizeModeOnFullscreen={false} // toggle resize mode on fullscreen
                            onExitFullscreen={() => props.onFullScreen(false)}
                            onChangeSeekLayout={(width) => {
                                console.log('seek width ::=>', width);
                                setSeekLayoutWidth(width);
                            }} />
                    ) : (
                        <VideoPlayerIos video={{ uri: convertToProxyURL(props.video) }}
                            videoWidth={CONSTANTS.Width}
                            videoHeight={CONSTANTS.Height}
                            disableFullscreen={false}
                            hideControlsOnStart={true}
                            resizeMode={'cover'}
                            style={[Styles.borderRadius16, Styles.fullHeight, Styles.fullWidth]} />
                    )
                }
            </View>
        </View>
    )
}