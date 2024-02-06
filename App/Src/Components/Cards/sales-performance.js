/**
 * File :sales-performance.js
 * Description: sales performance card
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React, { useState, Fragment } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';

export default function SalesPerformanceCard(props) {
    
    // navigation variable
    const navigation = useNavigation();
    
    // Function - handling navigation
    const _hanldeSeeAll = () => {
        navigation.navigate('sales-performance');
    }
    
    return (
        <Fragment>
            <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginBottom16]}>
                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                    {props.label}
                </Text>

                {
                    props.type == 1 && (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _hanldeSeeAll()}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLogoRed]}>
                                See all
                            </Text>
                        </TouchableOpacity>
                    )
                }
            </View>

            <View style={[Styles.backgroundColorSoftPeach, Styles.padding16, Styles.borderRadius16, Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                <View style={[Styles.center]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                        Painters visited
                    </Text>
                    <View style={[Styles.marginTop8, Styles.row, Styles.alignItemsFlexEnd]}>
                        <Icon name={'profile-group'}
                            size={CONSTANTS.Width16}
                            color={COLORS.LOGO_RED}
                            style={[Styles.marginRight4]} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                            10
                        </Text>
                    </View>
                </View>
                <View style={[Styles.center]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                        Sales done
                    </Text>
                    <View style={[Styles.marginTop8, Styles.row, Styles.alignItemsFlexEnd]}>
                        <Icon name={'chart-up'}
                            size={CONSTANTS.Width16}
                            color={COLORS.LOGO_RED}
                            style={[Styles.marginRight4]} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                            50K
                        </Text>
                    </View>
                </View>
                <View style={[Styles.center]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                        Premium sales
                    </Text>
                    <View style={[Styles.marginTop8, Styles.row, Styles.alignItemsFlexEnd]}>
                        <Icon name={'chart-favourite'}
                            size={CONSTANTS.Width16}
                            color={COLORS.LOGO_RED}
                            style={[Styles.marginRight4]} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                            10K
                        </Text>
                    </View>
                </View>
            </View>
        </Fragment>
    )
}