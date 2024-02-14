
import React, { useEffect, useState, useRef } from "react";
import { View, StyleSheet, SafeAreaView, Platform } from 'react-native';
import Video from 'react-native-video';


// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import Orientation from 'react-native-orientation-locker';


export default function VideoExample() {

    const [fullScreenEnabled, setFullScreenEnabled] = useState(false);

    const isAndroid = useRef(Platform.OS == 'android');

    useEffect(() => {
        if (isAndroid.current) {
            if (fullScreenEnabled == true) {
                Orientation.lockToLandscape();
            } else {
                Orientation.lockToPortrait();
            }
        }
    }, [fullScreenEnabled]);
    return (
        <SafeAreaView style={[fullScreenEnabled ? Styles.flexOne : [Styles.fullWidth, Styles.height180], Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            <View style={[, Styles.flexOne, Styles.backgroundColorLogoYellow]}>
                <Video source={{ uri: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4' }}   // Can be a URL or a local file.
                    ref={(ref) => {
                        this.player = ref
                    }}                                      // Store reference
                    onBuffer={this.onBuffer}                // Callback when remote video is buffering
                    onError={this.videoError}               // Callback when video cannot be loaded
                    style={styles.backgroundVideo}
                    fullscreenOrientation={'landscape'}
                    resizeMode="contain"
                    controls={true} />
            </View>
        </SafeAreaView>
    )
}

// Later on in your styles..
var styles = StyleSheet.create({
    backgroundVideo: {
        position: 'absolute',
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        borderWidth: 5,
        borderColor: 'red'
    },
});