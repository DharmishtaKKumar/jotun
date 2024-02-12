/**
 * File : video.js
 * Description: custom video component
 * Author URI : https://evoqins.com
 * Integrations: react-native-video-cache, react-native-video-player
 * Version:1.1
 */

import React, { useRef, useState, useEffect } from "react";
import { View, Dimensions, Platform, StyleSheet, StatusBar } from "react-native";
import convertToProxyURL from 'react-native-video-cache';
import VideoPlayerIos from 'react-native-video-player';

// manual imports
import { COLORS, Styles, CONSTANTS } from "../../../Theme";
import VideoPlayer from '../../Plugins/VideoPlayer';

// window dimensions
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export default function CustomVideoPlayer(props) {

    // reference variables
    const isAndroid = useRef(Platform.OS == 'android');
    
    // useState variables
    const [fullScreenEnabled, setFullScreenEnabled] = useState(props.fullScreenEnabled);
    
    useEffect(() => {
        setFullScreenEnabled(props.fullScreenEnabled);
    }, [props.fullScreenEnabled]);

    return (
        <View style={[Styles.marginVertical16, isAndroid.current ?
            fullScreenEnabled ? [Styles.center, { width: windowHeight, height: windowWidth + StatusBar.currentHeight }] : [Styles.height220, Styles.fullWidth, Styles.borderRadius16, Styles.backgroundTransparent, Styles.overFlow] :
            [Styles.height220, Styles.fullWidth, Styles.borderRadius16, Styles.backgroundTransparent, Styles.overFlow]
        ]}>
            {
                isAndroid.current ? (
                    <VideoPlayer source={{ uri: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4'}}
                        ref={props.videoPlayerRef}
                        disableBack={true}
                        disableVolume={true}
                        fullscreenAutorotate={true}
                        fullscreenOrientation="landscape"
                        fullScreen={fullScreenEnabled}
                        // endWithThumbnail={true}
                        paused={props.isPaused}
                        style={{ ...StyleSheet.absoluteFill, }}
                        videoStyle={(fullScreenEnabled && [Styles.backgroundColorBlack, Styles.alignSelfCenter])}
                        onEnd={() => props.onEnd()}
                        onEnterFullscreen={() => props.onFullScreen(true)}
                        onExitFullscreen={() => props.onFullScreen(false)} />
                ) : (
                    <VideoPlayerIos video={{ uri: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4'}}
                        videoWidth={CONSTANTS.FullWidth}
                        videoHeight={CONSTANTS.FullHeight}
                        disableFullscreen={false}
                        hideControlsOnStart={true}
                        resizeMode={'cover'}
                        style={[Styles.borderRadius16, Styles.fullHeight, Styles.fullWidth]}
                    />
                )
            }
        </View>
    )
}