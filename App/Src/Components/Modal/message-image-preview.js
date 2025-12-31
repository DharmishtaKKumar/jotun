/* 
    File: message-image-preview.js
    Description: message image previewer
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Modal, Image, TouchableOpacity } from "react-native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function MessageImagePreview(props) {

    // useState variables
    const [imageURI, setImageURI] = useState(props.image);

    useEffect(() => {
        setImageURI(props.image);
    }, [props.image]);

    // Function - closing the image preview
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
                    <Image source={{uri: imageURI}}
                        style={[Styles.fullWidth, Styles.fullHeight]}
                        resizeMode={'contain'} />
                </View>
            </View>
        </Modal>
    )
}