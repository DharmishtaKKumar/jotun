/*
 *   File : redeem-point.js
 *   Author URI : https://evoqins.com
 *   Description : redeem point modal
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useRef, useEffect } from "react";
import { View, Text, Modal, Image,Platform, TouchableOpacity, KeyboardAvoidingView } from 'react-native';

import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton } from "../Button";
import { I18n } from "../../../Navigator/router";
import { useState } from "react";
import { CustomTextInput } from "../FormElements";
import { log } from "@react-native-firebase/crashlytics";

export default function RedeemPointsModal(props) {

    // useRef variables
    const redeemPointRef = useRef();

    const [selectedValue, setSelectedValue] = useState(null);
    const [redeemPoint, setRedeemPoint] = useState('');
    const [redeemPointError, setRedeemPointError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(props.loading);

    useEffect(()=> {
        setApiLoading(props.loading);
    }, [props.loading])

    useEffect(() => {
        setRedeemPointError('');
    }, [redeemPoint]);

    useEffect(() => {
        if (props.show && props.variable_amount === true && props.min_value != null) {
            setRedeemPoint(String(props.min_value));
        }
    }, [props.show, props.variable_amount, props.min_value]);

    // Function - handling close button
    const _onClose = () => {
        props.onClose();
    }

    // "Points to currency" format: backend sends denomination_points (objects with a
    // currency + required_points), instead of the legacy point_chip_data (bare numbers).
    const _isCurrencyMode = () => Array.isArray(props.denomination_points) && props.denomination_points.length > 0;

    //Function to handle the primary button
    const _handleRedeemButton = () => {
        if (_isCurrencyMode() || props.variable_amount === false) {
            // currency denominations spend the option's required_points; legacy chips
            // hand back the chosen point value directly
            const redeem_points = _isCurrencyMode() ? selectedValue?.required_points : selectedValue;
            props.onPress(redeem_points);
        } else {
            let is_valid = _handleValidation();
            if (is_valid == true) {
                props.onPress(redeemPoint);
            }
        }
    };

    //Function to handel the validation
    const _handleValidation = () => {
        const value = Number(redeemPoint);
        if (redeemPoint.length == 0) {
            redeemPointRef.current.focus();
            setRedeemPointError(I18n.t('please_enter_value'));
            return false;
        } else if (isNaN(value)) {
            setRedeemPointError(I18n.t('please_enter_valid_value'));
            return false;
        } else if (value > props.max_value) {
            setRedeemPointError(`Value cannot exceed ${props.max_value}`);
            return false;
        } else if (value < props.min_value) {
            setRedeemPointError(`Value must be at least ${props.min_value}`);
            return false;
        }

        return true;
    }

    //Function to select the item 
    const _handlePress = (value) => {
        setSelectedValue(value);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };
    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.show}
            onRequestClose={() => _onClose()}>
            <KeyboardAvoidingView KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={Styles.flexOne}>
                <View style={[Styles.flexOne, Styles.justifyCenter, Styles.backgroundkxColorBlur, Styles.justifyFlexEnd]}>
                    <View style={[Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, Styles.padding16, Styles.backgroundColorWhite,Styles.backgroundkColorLogoYellow]}>

                        {props.variable_amount == false ?
                            <View>
                                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorBlack]}>
                                        {I18n.t('pick_redemption_point')}
                                    </Text>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.heightWidth20, Styles.center, Styles.borderRadius100, Styles.backgroundColorDawnPink]}
                                        onPress={() => _onClose()}>
                                        <Icon name={'close'}
                                            size={CONSTANTS.Width18}
                                            color={COLORS.BALTIC_SEA} />
                                    </TouchableOpacity>
                                </View>
                                <View style={[Styles.row, Styles.paddingTop16, Styles.paddingBottom64, Styles.flexWrap]}>
                                    {
                                        // currency mode -> denomination_points (objects); legacy -> point_chip_data (numbers)
                                        (_isCurrencyMode() ? props.denomination_points : props?.point_chip_data)?.map((item, index) => {
                                            // points value to display + the redeemability flag for the new shape
                                            const display_points = _isCurrencyMode() ? item?.required_points : item;
                                            const can_redeem = _isCurrencyMode() ? item?.can_redeem !== false : true;

                                            return (
                                                <TouchableOpacity
                                                    key={index}
                                                    activeOpacity={CONSTANTS.activeOpacity}
                                                    disabled={props.isDisabled || !can_redeem}
                                                    style={[
                                                        Styles.row,
                                                        Styles.alignItemsCenter,
                                                        Styles.borderRadius8,
                                                        selectedValue === item
                                                            ? Styles.backgroundColorPalePeach
                                                            : [Styles.borderWidth1, Styles.borderColorAmericanSilver],
                                                        Styles.paddingHorizontal8,
                                                        Styles.paddingVertical8,
                                                        Styles.marginRight8,
                                                        Styles.marginBottom8,
                                                        !can_redeem && { opacity: 0.4 },
                                                        props.chipStyle && props.chipStyle,
                                                    ]}
                                                    onPress={() => _handlePress(item)}
                                                >
                                                    <Text
                                                        style={[Styles.notoSansSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorCarminePink]}>
                                                        {display_points}{' '}
                                                    </Text>

                                                    <Text
                                                        style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorRaisinBlack]}>
                                                        points
                                                    </Text>
                                                </TouchableOpacity>

                                            )
                                        })
                                    }
                                </View>
                                <View style={[Styles.backgroundColorWhite]}>
                                    <PrimaryButton type={1}
                                        label={I18n.t('redeem_now')}
                                        isDisabled={selectedValue == null ? true : false}
                                        loading={apiLoading}
                                        buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                        buttonTextStyle={[Styles.colorNavy]}
                                        onPress={() => _handleRedeemButton()} />
                                </View>

                            </View>
                            :
                            <View style={[Styles.backgroundColorWhite]}>
                                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorBlack]}>
                                        {I18n.t('enter_custom_redemption_point')}
                                    </Text>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.heightWidth20, Styles.center, Styles.borderRadius100, Styles.backgroundColorDawnPink]}
                                        onPress={() => _onClose()}>
                                        <Icon name={'close'}
                                            size={CONSTANTS.Width18}
                                            color={COLORS.BALTIC_SEA} />
                                    </TouchableOpacity>
                                </View>
                                <View style={[Styles.paddingTop24]}>
                                    <CustomTextInput id={'redeemPoint'}
                                        label={I18n.t('enter_point')}
                                        placeholder={I18n.t('enter_the_value')}
                                        value={redeemPoint}
                                        autoCapitalize='words'
                                        focusId={focusId}
                                        editable={true}
                                        inputRef={redeemPointRef}
                                        returnKeyType={'done'}
                                        keyboardType={'number-pad'}
                                        secureTextEntry={false}
                                        autoCompleteType={'off'}
                                        error={redeemPointError}
                                        maxLength={null}
                                        onFocus={() => _onFocusAnimation('redeemPoint')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        onSubmitEditing={() => _onBlurAnimation()}
                                        onChangeText={value => {
                                            setRedeemPoint(value);
                                        }} />
                                    <View style={[(redeemPointError.length != 0) ? Styles.marginTopMinus16 : Styles.marginTopMinus32, Styles.paddingBottom56]}>
                                        <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorJetBlack]}>
                                          {I18n.t('redeem_range_message').replace('{min}', props?.min_value).replace('{max}', props?.max_value)}
                                        </Text>
                                    </View>
                                </View>
                                <View style={[Styles.backgroundColorWhite]}>
                                    <View style={[Styles.marginBottom24]}>
                                    <PrimaryButton type={1}
                                        label={I18n.t('redeem_now')}
                                        loading={apiLoading}
                                        buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                        buttonTextStyle={[Styles.colorNavy]}
                                        onPress={() => _handleRedeemButton()} />
                                    </View>
                                </View>

                            </View>
                        }

                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
}