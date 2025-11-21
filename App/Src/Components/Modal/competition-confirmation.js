/*
 *   File : competition-confirm.js
 *   Author URI : https://evoqins.com
 *   Description : competition confirmation modal
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { memo } from 'react';
import { View, Text, Modal, TouchableOpacity, Image } from 'react-native';

import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import { I18n } from '../../../Navigator/router';

export default memo(CompetitionConfirmation);
function CompetitionConfirmation(props) {

    // Function - handling close modal
    const _handleConfirm = () => {
        props.onConfirm();
    }

    // Function - handling secondary button
    const _handleBack = () => {
        props.onBack();
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.show}
            onRequestClose={() => null}>

            <View style={[Styles.flexOne, Styles.justifyCenter, Styles.paddingHorizontal10, Styles.backgroundColorBlur]}>
                <View style={[Styles.borderRadius16, Styles.padding16, Styles.backgroundColorWhite]}>
                    {
                        (props.type == 1) &&
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.position, Styles.right16, Styles.top16]}
                            onPress={() => _handleBack()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BALTIC_SEA} />
                        </TouchableOpacity>
                    }

                    {/* modal image */}
                    {

                        (props.type == 1) ?
                            <Image source={require('../../../Assets/images/book.png')}
                                style={[Styles.Width34, Styles.height30, Styles.alignSelfCenter, Styles.marginTop24, Styles.marginBottom12]}
                                resizeMode={'contain'} />
                            :
                            <Image source={require('../../../Assets/images/winer-cup.png')}
                                style={[Styles.width177, Styles.height104, Styles.alignSelfCenter, Styles.marginTop24, Styles.marginBottom12]}
                                resizeMode={'contain'} />
                    }

                    {/* title */}
                    <Text style={[Styles.playfairDisplayRegular, Styles.fontSize18, Styles.lineHeight24, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                        {(props.type == 1) ?
                            I18n.t('confirm_enroll')
                            :
                            I18n.t('enrolled_successfully')
                        }
                    </Text>

                    {/* description */}
                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.marginTop8]}>
                        {
                            (props.type == 1) ?
                                I18n.t('enroll_confirmation')
                                :
                                I18n.t('enroll_ready')
                        }

                    </Text>

                    {/* confirm or close  and back button */}
                    <View style={[Styles.marginTop16, Styles.paddingHorizontal8]}>

                        {/* <PrimaryButton loading={false}
                            type={1}
                            label={(props.type == 1) ? I18n.t('confirm') : I18n.t('close')}
                            buttonStyle={[Styles.marginBottom16]}
                            onPress={(props.type == 1) ? _handleConfirm : _handleBack} /> */}

                        <PrimaryButton type={1}
                            loading={false}
                            label={(props.type == 1) ? I18n.t('confirm') : I18n.t('close')}
                            buttonStyle={[Styles.borderRadius4, Styles.marginBottom16, { backgroundColor: COLORS.CHROME_YELLOW }]}
                            buttonTextStyle={[Styles.colorNavy]}
                            onPress={(props.type == 1) ? _handleConfirm : _handleBack} />

                        {
                            (props.type == 1) &&
                            <SecondaryButton loading={false}
                                label={I18n.t('back')}
                                onPress={_handleBack} />
                        }

                    </View>
                </View>
            </View>
        </Modal>
    )
}