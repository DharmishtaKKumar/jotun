/**
 * File : video.js
 * Description: custom video component
 * Author URI : https://evoqins.com
 * Integrations: react-native-video-cache, react-native-video-player
 * Version:1.1
 */

import React, { useRef, useState, useEffect, memo } from "react";
import { View, Dimensions, Platform, StyleSheet } from "react-native";
// react-native-video-cache removed; no-op shim (incompatible with react-native-video v6)
const convertToProxyURL = (url) => url;
// import VideoPlayerIos from 'react-native-video-player';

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
    const [lastVideo, setLastVideo] = useState(props.lastVideo);


    useEffect(() => {
        setLastVideo(props.lastVideo);
        console.log('props.lastVideo ::=>', props.lastVideo);
    }, [props.lastVideo]);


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
        <View style={[Styles.flexOne, Styles.center]}>
            <View style={[
                fullScreenEnabled ? [{ width: '100%', height: '100%' }] : [Styles.marginVertical16, Styles.height220, Styles.fullWidth, Styles.borderRadius16, Styles.backgroundTransparent, Styles.overFlow]
            ]}>
                <VideoPlayer
                    type={props.type}
                    source={{ uri: convertToProxyURL(props.video) }}
                    poster={props.poster}
                    ref={props.videoPlayerRef}
                    videoWidth={CONSTANTS.Width}
                    videoHeight={CONSTANTS.Height}
                    resizeMode={''}
                    disableBack={true}
                    disableVolume={false}
                    fullscreenAutorotate={true}
                    fullscreenOrientation="landscape"
                    fullScreen={fullScreenEnabled}
                    lastVideo={lastVideo}
                    posterResizeMode={"cover"}
                    showSeekBar={seekBarShow}
                    fillWidth={seekFill}
                    seekTo={props.fillWidth}
                    endWithThumbnail={true}
                    paused={props.isPaused}
                    style={{ ...StyleSheet.absoluteFill }}
                    videoStyle={(fullScreenEnabled && [Styles.backgroundColorBlack, Styles.alignSelfCenter])}
                    onLoad={(duration) => {
                        setDuration(duration.duration);
                    }}
                    onEnd={() => props.onEnd()}
                    onPause={() => props.onPause()}
                    onPlay={() => props.onPlay()}
                    onProgress={(value) => props.onProgress(value)}
                    onEnterFullscreen={() => {
                        props.onFullScreen(true);
                    }}
                    onBuffer={(e) => {
                        props.onBuffer(e);
                    }}
                    toggleResizeModeOnFullscreen={false} // toggle resize mode on fullscreen
                    onExitFullscreen={() => props.onFullScreen(false)}
                    onChangeSeekLayout={(width) => {
                        setSeekLayoutWidth(width);
                    }} />

            </View>
        </View>
    )
}