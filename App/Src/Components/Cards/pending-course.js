/**
 * File : pending-course.js
 * Description: pending course card component
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useEffect, useState, memo } from 'react';
import { View, Text, TouchableOpacity, I18nManager } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { ProgressBar } from '../Other';
import { I18n } from '../../../Navigator/router';

export default memo(PendingCourseCard);
function PendingCourseCard(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    // initial get data
    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => props.onPress(data.course_id)}
            style={[Styles.width283, Styles.backgroundColorEggSour, Styles.borderRadius16, Styles.padding8, props.cardStyle && props.cardStyle]}>

            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom8]}>
                <View style={[Styles.paddingVertical4, Styles.paddingHorizontal10, Styles.borderRadius16, Styles.backgroundColorBananaMania]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                        {I18n.t(data.status_text == 'Completed' ? 'completed' : data.status_text == 'In progress' ? 'in_progress' : 'new')}
                    </Text>
                </View>

                <View style={[Styles.row, Styles.alignItemsCenter]}>
                    <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight12, Styles.colorGrey]}>
                        {data.total_modules} {(data.total_modules == 1) ? I18n.t('card_units') : I18n.t('card_units_plular')}
                    </Text>

                    <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.backgroundColorGrey, Styles.borderRadius4]} />

                    <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight12, Styles.colorGrey]}>
                        {data.duration_in_text}
                    </Text>
                </View>
            </View>

            <View style={[Styles.height36, (I18nManager.isRTL ? Styles.rowCenter : Styles.row)]}>
                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen]}
                    numberOfLines={2}>
                    {data.course_name}
                </Text>
            </View>

            <View style={[(I18nManager.isRTL ? Styles.rowCenter : Styles.row), Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginTop4, Styles.marginBottom6]}>
                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorGrey]}>
                    {I18n.t('completed_colun')}
                </Text>
                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorGrey]}>
                    {data.completed_modules}/{data.total_modules}
                </Text>
            </View>

            {/* progress bar */}
            <ProgressBar progress={data.completed_modules / data.total_modules}
                selectedColor={COLORS.LOGO_YELLOW}
                unSelectedColor={COLORS.DUST_STORM} />

            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginTop16]}>
                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorDarkJungleGreen]}>
                    {I18n.t('continue_to_learn')}
                </Text>
                <Icon name={'arrow'}
                    size={CONSTANTS.Width16}
                    color={COLORS.DARK_JUNGLE_GREEN}
                    style={[!I18nManager.isRTL && [Styles.transForm180]]} />
            </View>
        </TouchableOpacity>
    )
}