/**
 * File : jotun-alert.js
 * Description: jotun alter modal component
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React from 'react';
import { View, Image, Text, Modal, TouchableWithoutFeedback, StatusBar, TouchableOpacity } from 'react-native';

// manual imports
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { PrimaryButton } from '../Button';


export default function JotunAlert(props) {
    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={props.show}
            style={[Styles.backgroundColorBlur]}
            onRequestClose={() => null}>

            <TouchableWithoutFeedback onPress={() => props.onClose(false)}>
                <View style={[Styles.flexOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            <View style={[Styles.flexGrowOne, Styles.justifyFlexCenter, Styles.alignItemsCenter, Styles.backgroundColorBlur]}>
                <View style={[{ height: StatusBar.currentHeight }]} />
                <View style={[Styles.paddingTop16, Styles.paddingHorizontal21, Styles.paddingBottom32, Styles.margin16, Styles.borderRadius16, Styles.backgroundColorWhite]}>

                    {/* modal close button */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.position, Styles.top16, Styles.right16]}
                        onPress={() => props.onClose(false)} >
                        <Icon name={'close'}
                            color={COLORS.BALTIC_SEA}
                            style={[Styles.fontSize24]} />
                    </TouchableOpacity>

                    {/* modal image */}
                    <Image source={require('../../../Assets/images/challenge-alert.png')}
                        style={[Styles.width286, Styles.height159, Styles.marginTop32]} />

                    {/* modal title */}
                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize24, Styles.lineHeight24, Styles.colorDarkJungleGreen, Styles.marginTop32]}>
                        {(props.type == 1) ? 'Challenge alert' : 'Weekend workshop alert!'}
                    </Text>

                    {/* modal description */}
                    <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.paddingTop24]}>
                        Can you conquer today’s challenge? Test your knowledge and earn <Text style={[Styles.notoSansSemiBold, Styles.colorLogoBlue]}>500 </Text>extra  points. Click to participate now.
                    </Text>

                    {/* modal navigation button */}
                    <View style={[Styles.marginTop24]}>
                        <PrimaryButton type={1}
                            label={(props.type == 1) ? 'Got to quiz' : 'View course'}
                            loading={false}
                            onPress={() => props.onClose(true)} />
                    </View>
                </View>
            </View>
        </Modal>
    )
}