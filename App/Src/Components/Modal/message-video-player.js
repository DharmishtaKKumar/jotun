/* 
    File: message-video-player.js
    Description: video player of message
    Author URI : https://evoqins.com
    Integration: react-native-video-player
    Version: V1.1
*/

import React, { useEffect, useRef, useState } from "react";
import { View, Text, Modal, Image, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import VideoPlayer from 'react-native-video-player';

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function MessageVideoPlayer(props) {

    const [videoURI, setVideoURI] = useState(props.video);
    const [videoThumbnail, setVideoThumbnail] = useState(props.thumbnail)

    useEffect(() => {
        setVideoURI(props.video);
    }, [props.video]);

    // reference variables
    const playerRef = useRef(null);

    // Function - closing the video player
    const _onClose = () => {
        props.onClose();
    }

    return (
        <Modal animationType={'slide'}
            transparent={true}
            visible={props.show}
            style={[Styles.backgroundColorBlur]}
            onRequestClose={() => _onClose()}>
            <View style={[Styles.flexOne, Styles.backgroundColorBlack]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.margin16]}
                    onPress={() => _onClose()}>
                    <Icon name={'close'}
                        size={CONSTANTS.Width24}
                        color={COLORS.WHITE} />
                </TouchableOpacity>

                <View style={[Styles.flexOne, Styles.justifyCenter]}>
                    <VideoPlayer ref={playerRef}
                        endWithThumbnail={true}
                        thumbnail={{ uri: videoThumbnail }}
                        source={{ uri: videoURI }}
                        onError={(e) => console.log(e)}
                        showDuration={true} />
                </View>
            </View>
        </Modal>
    )
}