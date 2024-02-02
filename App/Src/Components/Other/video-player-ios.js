/*
 *   File : video-player.js
 *   Author URI : https://evoquins.com
 *   Description : video player for ios
 *   Integrations : react-native-video-player
 *   Version : v1.1
 */

import React from 'react';
import VideoPlayer from 'react-native-video-player';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';

export default function VideoPlayerIos(props) {
    return (
        <VideoPlayer video={props.video}
            // thumbnail={require('../../../Assets/images/mira-media-thumbnail.png')}
            // endWithThumbnail={true}
            videoWidth={CONSTANTS.FullWidth}
            videoHeight={CONSTANTS.FullHeight}
            disableFullscreen={false}
            hideControlsOnStart={true}
            resizeMode={'cover'}
            style={[Styles.borderRadius16, Styles.fullHeight, Styles.fullWidth]}
        />
    )
}