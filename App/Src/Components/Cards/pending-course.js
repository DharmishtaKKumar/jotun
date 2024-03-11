/**
 * File : pending-course.js
 * Description: pending course card component
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useEffect, useState, memo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { ProgressBar } from '../Other';

export default memo(PendingCourseCard);
function PendingCourseCard(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    // initial get data
    useEffect(() => {
        setData(props.data);
        console.log('course id ::=>', props.data.course_id);
    }, [props.data]);



    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => props.onPress(data.course_id)}
            style={[Styles.width283, Styles.backgroundColorEggSour, Styles.borderRadius16, Styles.padding8]}>

            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom8]}>
                <View style={[Styles.paddingVertical4, Styles.paddingHorizontal10, Styles.borderRadius16, Styles.backgroundColorBananaMania]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                        {data.status_text}
                    </Text>
                </View>

                <View style={[Styles.row, Styles.alignItemsCenter]}>
                    <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight12, Styles.colorGrey]}>
                        {data.completed_modules} {(data.completed_modules == 1) ? 'module' : 'modules'}
                    </Text>

                    <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.backgroundColorGrey, Styles.borderRadius4]} />

                    <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight12, Styles.colorGrey]}>
                        {data.duration_in_text}
                    </Text>
                </View>
            </View>

            <View style={[Styles.height36]}>
                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen]}
                    numberOfLines={2}>
                    {data.course_name}
                </Text>
            </View>

            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginTop4, Styles.marginBottom6]}>
                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorGrey]}>
                    Completed:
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