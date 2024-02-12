/**
 * File :sales-performance.js
 * Description: sales performance card
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React, { memo, Fragment } from 'react';
import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { SectionTitle } from '../Other';

export default memo(SalesPerformanceCard);
function SalesPerformanceCard(props) {

    // navigation variable
    const navigation = useNavigation();

    // Function - handling navigation
    const _handleSeeAll = () => {
        navigation.navigate('sales-performance');
    }

    return (
        <Fragment>
            <SectionTitle leftLabel={props.label}
                rightLabel={ props.type == 1 ? 'See all' : null}
                onPressRightLabel={_handleSeeAll} />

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