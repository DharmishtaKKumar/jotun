/**
 * File : pending-course.js
 * Description: pending course card component
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { memo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { ProgressBar } from '../Other';

export default memo(PendingCourseCard);
function PendingCourseCard(props) {
    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => props.onPress()}
            style={[Styles.width283, Styles.backgroundColorEggSour, Styles.borderRadius16, Styles.padding8]}>

            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom8]}>
                <View style={[Styles.paddingVertical4, Styles.paddingHorizontal10, Styles.borderRadius16, Styles.backgroundColorBananaMania]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                        InProgress
                    </Text>
                </View>

                <View style={[Styles.row, Styles.alignItemsCenter]}>
                    <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight12, Styles.colorGrey]}>
                        14 sections
                    </Text>

                    <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.backgroundColorDavyGrey, Styles.borderRadius4]} />

                    <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight12, Styles.colorGrey]}>
                        4 hours
                    </Text>
                </View>
            </View>

            <View style={[Styles.height36]}>
                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen]}
                    numberOfLines={2}>
                    Strategic customer relationship management & sales technique
                </Text>
            </View>

            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginTop4, Styles.marginBottom6]}>
                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorGrey]}>
                    Completed:
                </Text>
                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorGrey]}>
                    7/14
                </Text>
            </View>

            {/* progress bar */}
            <ProgressBar progress={50}
                selectedColor={COLORS.LOGO_YELLOW}
                unSelectedColor={COLORS.DUST_STORM} />

            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginTop16]}>
                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorDarkJungleGreen]}>
                    Continue to learn
                </Text>
                <Icon name={'arrow'}
                    size={CONSTANTS.Width16}
                    color={COLORS.DARK_JUNGLE_GREEN}
                    style={[Styles.transForm180]} />
            </View>
        </TouchableOpacity>
    )
}