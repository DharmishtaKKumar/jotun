/**
 * File :sales-performance.js
 * Description: sales performance card
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native
 * Version:1.1
*/

import React, { useEffect, useState, memo, Fragment } from 'react';
import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { SectionTitle } from '../Other';
import { I18n } from '../../../Navigator/router';
import { Store } from '../../../Store';
import { isUaeRegion } from '../../../Helper/country';

export default memo(SalesPerformanceCard);
function SalesPerformanceCard(props) {

    // navigation variable
    const navigation = useNavigation();

    // useState variable
    const [data, setData] = useState(props.data);
    const [type, setType] = useState(props.type);
    const [userData, setUserData] = useState(Store.getState().Reducer.USER_DATA);

    // initial set data
    useEffect(() => {
        setType(props.type);
        setData(props.data);
        setUserData(Store.getState().Reducer.USER_DATA);
        console.log('props.data:', props.data);
        
        console.log('userData::', userData);

    }, [props.data]);

    // Function - handling navigation
    const _handleSeeAll = () => {
        navigation.navigate('sales-performance');
    }

    return (
        <Fragment>
            {props.label_size_difference == true ?
                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorRaisinBlack, Styles.marginBottom14]}>
                    {props.label}
                </Text>
                :
                <SectionTitle leftLabel={props.label}
                    rightLabel={type == 1 ? I18n.t('see_all') : null}
                    onPressRightLabel={_handleSeeAll} />
            }


            <View style={[Styles.backgroundColorIsabelline, Styles.padding16, Styles.borderRadius16, Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                <View style={[Styles.center, Styles.flexOne]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorDarkLiver]}>
                        {/* {I18n.t('painters_visited')} */}{isUaeRegion(userData?.country_id) ? I18n.t('customer_served') : I18n.t('painters_served')}
                    </Text>
                    <View style={[Styles.marginTop8, Styles.row, Styles.alignItemsCenter, Styles.fullWidth, Styles.justifyCenter]}>
                        <Icon name={'group-person'}
                            size={CONSTANTS.Width16}
                            color={COLORS.RAISIN_BLACK}
                            style={[Styles.marginRight4]} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen, { flexShrink: 1 }]}>
                            {data.painters_visited}
                        </Text>
                    </View>
                </View>
                <View style={[Styles.center, Styles.flexOne]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                 {/* {I18n.t('premium_sold_units')} ({userData?.country_id == 3 ? 'Units' : 'Ltrs'}) */}
                 {userData?.country_id == 3 ? I18n.t('premium_sold_units') : I18n.t('premium_sold_ltrs')}
                    </Text>
                    <View style={[Styles.marginTop8, Styles.row, Styles.alignItemsCenter, Styles.fullWidth, Styles.justifyCenter]}>
                        <Icon name={userData?.country_id == 3 ? 'premium-units' : 'premium'}
                            size={CONSTANTS.Width16}
                            color={COLORS.RAISIN_BLACK}
                            style={[Styles.marginRight4]} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen, { flexShrink: 1 }]}>
                            {(type == 1) ? data.premium_sales : data.premium_sale}
                        </Text>
                    </View>
                </View>
                <View style={[Styles.center, Styles.flexOne]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                      {/* {I18n.t('total_sold_units')} ({userData?.country_id == 3 ? 'Units' : 'Ltrs'}) */}
                        {userData?.country_id == 3 ? I18n.t('total_sold_units') : I18n.t('total_sold_ltrs')}
                    </Text>
                    <View style={[Styles.marginTop8, Styles.row, Styles.alignItemsCenter, Styles.fullWidth, Styles.justifyCenter]}>
                        <Icon name={'total-sold'}
                            size={CONSTANTS.Width16}
                            color={COLORS.RAISIN_BLACK}
                            style={[Styles.marginRight4]} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen, { flexShrink: 1 }]}>
                            {data.sales_done}
                        </Text>
                    </View>
                </View>
            </View>
        </Fragment>
    )
}