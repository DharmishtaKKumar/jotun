/**
 * File : jotun-alert.js
 * Description: jotun alter modal component
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useState, useEffect } from 'react';
import { View, Image, Text, Modal, TouchableWithoutFeedback, StatusBar, TouchableOpacity } from 'react-native';

// manual imports
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { PrimaryButton } from '../Button';
import { I18n } from '../../../Navigator/router';

export default function JotunAlert(props) {

    // useState variable
    const [data, setData] = useState([]);

    useEffect(() => {
        setData(props.data);
        // console.log('props.data :::=>', props.data);
    }, [props.data]);

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={props.show}
            style={[Styles.backgroundColorBlur]}
            onRequestClose={() => null}>

            <TouchableWithoutFeedback onPress={() => { props.onClose(false) }}>
                <View style={[Styles.flexOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            <View style={[Styles.flexGrowOne, Styles.justifyFlexCenter, Styles.alignItemsCenter, Styles.backgroundColorBlur]}>
                <View style={[{ height: StatusBar.currentHeight }]} />
                <View style={[Styles.paddingTop16, Styles.paddingHorizontal21, Styles.paddingBottom32, Styles.margin16, Styles.borderRadius16, Styles.backgroundColorWhite]}>

                    {/* modal close button */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.position, Styles.top16, Styles.right16]}
                        onPress={() => { props.onClose(false) }} >
                        <Icon name={'close'}
                            color={COLORS.BALTIC_SEA}
                            style={[Styles.fontSize24]} />
                    </TouchableOpacity>

                    {/* modal image */}
                    <Image source={{ uri: data.alarm_image }}
                        style={[Styles.width286, Styles.height159, Styles.marginTop32]}
                        resizeMode='cover' />

                    {/* modal title */}
                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize24, Styles.lineHeight24, Styles.colorDarkJungleGreen, Styles.marginTop32]}>
                        {data.alarm_title}
                    </Text>

                    {/* modal description */}
                    <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.paddingTop24]}>
                        {data.alarm_description}
                    </Text>

                    {/* modal navigation button */}
                    <View style={[Styles.marginTop24]}>
                        <PrimaryButton type={1}
                            label={(data.resource_type_id == 1) ? I18n.t('go_to_quiz') : I18n.t('view_course')}
                            loading={false}
                            onPress={() => props.onClose(true)} />
                    </View>
                </View>
            </View>
        </Modal>
    )
}