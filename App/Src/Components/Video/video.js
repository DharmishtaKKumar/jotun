/**
 * File : video.js
 * Description: custom video component
 * Author URI : https://evoqins.com
 * Integrations: react-native-video-cache, react-native-video-player
 * Version:1.1
 */

import React, { useRef, useState, useEffect } from "react";
import { View, Dimensions, Platform, StyleSheet } from "react-native";
import convertToProxyURL from 'react-native-video-cache';
import VideoPlayerIos from 'react-native-video-player';

// manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import VideoPlayer from '../../Plugins/VideoPlayer';



export default function CustomVideoPlayer(props) {

    // reference variables
    const isAndroid = useRef(Platform.OS == 'android');

    // useState variables
    const [fullScreenEnabled, setFullScreenEnabled] = useState(props.fullScreenEnabled);
    const [seekLayoutWidth, setSeekLayoutWidth] = useState(1);
    const [duration, setDuration] = useState(1);
    const [seekFill, setSeekFill] = useState(1);

    useEffect(() => {
        // console.log('video url :;=>', props.video);
    }, [props.video]);

    useEffect(() => {
        setFullScreenEnabled(props.fullScreenEnabled);
    }, [props.fullScreenEnabled]);

    useEffect(() => {
        let calculateSeekWidth = (props.fillWidth / duration) * seekLayoutWidth;
        setSeekFill(calculateSeekWidth);
    }, [seekLayoutWidth]);

    return (
        <View style={[isAndroid.current ?
            fullScreenEnabled ? [{ width: '100%', height: '100%' }] : [Styles.marginVertical16, Styles.height220, Styles.fullWidth, Styles.borderRadius16, Styles.backgroundTransparent, Styles.overFlow] :
            [Styles.marginVertical16, Styles.height220, Styles.fullWidth, Styles.borderRadius16, Styles.backgroundTransparent, Styles.overFlow]
        ]}>
            {
                (isAndroid.current) ? (
                    <VideoPlayer source={{ uri: convertToProxyURL(props.video) }}
                        poster={props.poster}
                        ref={props.videoPlayerRef}
                        // currentPlaybackTime={20}
                        disableBack={true}
                        disableVolume={true}
                        fullscreenAutorotate={true}
                        fullscreenOrientation="landscape"
                        fullScreen={fullScreenEnabled}
                        posterResizeMode={"cover"}
                        resizeMode={"contain"}
                        showSeekBar={true}
                        fillWidth={seekFill}

                        seekTo= {props.fillWidth}
                        // endWithThumbnail={true}
                        paused={props.isPaused}
                        style={{ ...StyleSheet.absoluteFill, }}
                        videoStyle={(fullScreenEnabled && [Styles.backgroundColorBlack, Styles.alignSelfCenter])}
                        onLoad={(duration) => {
                            setDuration(duration.duration);
                            // console.log("width", props.videoPlayerRef.current);
                            // props.updateSeek(24);
                            
                        }}
                        onEnd={() => props.onEnd()}
                        onPause={() => props.onPause()}
                        onProgress={(value) => props.onProgress(value)}
                        onEnterFullscreen={() => props.onFullScreen(true)}
                        onExitFullscreen={() => props.onFullScreen(false)}
                        onChangeSeekLayout={(width) => {
                            setSeekLayoutWidth(width);
                            console.log("width2", width);
                        }}
                        tapAnywhereToPause={false} />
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
    )
}