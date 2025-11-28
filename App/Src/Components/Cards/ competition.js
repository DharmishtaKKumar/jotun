/**
 * File : competition.js
 * Description: competition card
 * Author URI : https://evoqins.com
 * Integrations: react-native-linear-gradient
 * Version:1.1
*/

import React, { Fragment, useState, useEffect, memo } from 'react';
import { View, Text, Image, FlatList } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../Button';
import { Chip } from '../Other';
import { I18n } from '../../../Navigator/router';

export default memo(CompetitionCard);
function CompetitionCard(props) {

    // useState variable 
    const [data, setData] = useState(props.data);


    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    const itemId = data?.target?.[0]?.competition_item_id;
    const productName = data?.target?.[0]?.target_product ?? '-';
    const enrolledItem = data?.enrolled_data?.data?.find(
        x => x.competition_item_id === itemId
    ) || {};

    const currentUnit = Number(enrolledItem?.current_unit ?? 0);
    const maxUnit = Number(enrolledItem?.max_unit ?? 1);

    const salesCompleted = Number(enrolledItem?.sales_completed ?? 0);
    const pendingSale = Number(enrolledItem?.pending_sale ?? 0);

    const progress = (currentUnit / maxUnit) * 100;

    // inline Component
    function Title(props) {
        return (
            <View style={[Styles.row, Styles.flexTwo, Styles.marginTop8, Styles.alignItelmsCenter]}>
                {/* title */}
                <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                    {props.title}:{' '}
                </Text>
                {/* {
                    (props.type == 2) &&
                    <Image source={require('../../../Assets/images/lit.png')}
                        resizeMode="contain"
                        style={[Styles.heightWidth16]} />
                } */}

                {/* value */}

                <Text style={[Styles.notoSansSemiBold, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                    {props.value}{' '}
                </Text>

                {/* unit */}
                {
                    (props.unit) &&
                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                        {props.unit}
                    </Text>
                }
            </View>
        )
    }


    return (
        <Fragment>
            {
                (data.is_enrolled) ?
                    <View style={[Styles.padding16, Styles.marginHorizontal16, Styles.borderRadius16, Styles.backgroundColorFloralWhite, Styles.marginBottom16]}>
                        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                            <Chip type={5}
                                item={I18n.t('enrolled')}
                                chipStyle={[Styles.backgroundColorDairyGreen]}
                                isDisabled={true} />

                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                                {I18n.t('competition_ends_in')}{''}
                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize12, Styles.lineHeight18]}>
                                    {data.enrolled_data.remaining_days}
                                </Text>
                            </Text>
                        </View>

                        {/* title */}
                        <Text style={[Styles.playfairDisplayBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.marginTop8]}>
                            {data.title}
                        </Text>

                        {/* description */}
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDavyGrey, Styles.marginTop4, Styles.marginBottom4]}>
                            {data.description}
                        </Text>

                        {/* target */}
                        <Title type={1}
                            title={I18n.t('target_product')}
                            value={productName} />

                        {/* reward points */}
                        <Title type={2}
                            title={I18n.t('reward_point')}
                            value={data.point}
                            unit={(data.point > 1) ? I18n.t('sc_points') : I18n.t('point')} />

                        <View style={[Styles.fullWidth, Styles.height2, Styles.backgroundColorEggShell, Styles.marginTop16]} />


                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.marginTop16]}>
                            {I18n.t('sales_target_achieved')}
                        </Text>

                        <View style={[Styles.fullWidth, Styles.height8, Styles.borderRadius8, Styles.marginTop16, { backgroundColor: '#EFE5CF' }]}>
                            <LinearGradient colors={[COLORS.CUSTARD, COLORS.DARK_ORANGE]}
                                start={{ x: 0, y: 1.5 }} end={{ x: 0, y: 0 }}
                                style={[Styles.backgroundColorLogoYellow, Styles.height8, Styles.borderRadius8, { width: `${progress}%` }]}>
                                <Image source={require('../../../Assets/images/knob.png')}
                                    resizeMode="contain"
                                    style={[Styles.heightWidth24, Styles.position, { left: '95%', bottom: -7 }]} />
                            </LinearGradient>
                        </View>

                        <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop8]}>
                            <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                0{' '}
                                <Text style={[Styles.notoSansRegular, Styles.fontSize8, Styles.lineHeight14, Styles.colorDavyGrey]}>
                                    {I18n.t('unit')}
                                </Text>
                            </Text>
                            <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                {maxUnit}{' '}
                                <Text style={[Styles.notoSansRegular, Styles.fontSize8, Styles.lineHeight14, Styles.colorDavyGrey]}>
                                    {maxUnit > 1 ? I18n.t('cap_units') : I18n.t('unit')}
                                </Text>
                            </Text>
                        </View>

                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom8]}>

                            {/* sales completed */}
                            <Title type={1}
                                title={I18n.t('sales_completed')}
                                value={salesCompleted}
                                unit={(salesCompleted > 1) ? I18n.t('units') : I18n.t('unit')} />

                            {/* pending sales */}
                            <Title type={1}
                                title={I18n.t('pending_sales')}
                                value={pendingSale}
                                unit={(pendingSale > 1) ? I18n.t('units') : I18n.t('unit')}
                            />
                        </View>

                    </View>
                    :
                    <View style={[Styles.padding8, Styles.marginHorizontal16, Styles.borderRadius16, Styles.backgroundColorLavenderMist, Styles.marginBottom16]}>
                        <View style={[Styles.row, Styles.spaceBetween]}>
                            <Image source={require('../../../Assets/images/win-trophy.png')}
                                resizeMode="contain"
                                style={[Styles.height84, Styles.Width64]} />
                            <View style={[Styles.flexOne]}>
                                {/* title */}
                                <Text style={[Styles.playfairDisplayBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.marginTop8]}>
                                    {data.title}
                                </Text>

                                {/* description */}
                                <Text style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDavyGrey, Styles.marginTop4]}>
                                    {data.description}
                                </Text>
                            </View>
                        </View>

                        <View style={[Styles.paddingHorizontal8, Styles.paddingBottom8]}>

                            {/* competition date */}
                            <View style={[Styles.row]}>
                                <View style={[Styles.flexOne]}>
                                    <Title type={1}
                                        title={I18n.t('from')}
                                        value={data.date_from} />
                                </View>
                                <View style={[Styles.flexOne, Styles.alignItemsFlexEnd]}>
                                    <Title type={1}
                                        title={I18n.t('to')}
                                        value={data.date_to} />
                                </View>

                            </View>
                            {/* reward points */}
                            <Title type={2}
                                title={I18n.t('reward_point')}
                                value={data.point}
                                unit={(data.point > 1) ? I18n.t('sc_points') : I18n.t('point')} />

                            {
                                (data.target != null) && (
                                    <View style={[Styles.marginTop16]}>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorDarkJungleGreen]}>
                                            {I18n.t('products')}:
                                        </Text>

                                        <FlatList data={data.target}
                                            vertical={true}
                                            showsVerticalScrollIndicator={false}
                                            keyExtractor={(item, i) => `key-${i}`}
                                            contentContainerStyle={[Styles.flexOne]}
                                            renderItem={({ item, index }) => {
                                                console.log('::::', item);

                                                return (
                                                    <View style={[Styles.paddingVertical6, Styles.borderBottomColorGrey, Styles.borderBottomWidth1]}>
                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.flexOne]}>
                                                            {item.target_product}
                                                        </Text>
                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                            {I18n.t('sales_target')}: <Text style={[Styles.notoSansSemiBold]}>{item.sales_target}</Text>{' '}{(item.sales_target > 1) ? I18n.t('units') : I18n.t('unit')}
                                                        </Text>
                                                    </View>
                                                )
                                            }} />
                                    </View>
                                )
                            }

                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                                <Icon name={'rule'}
                                    size={CONSTANTS.Width16}
                                    color={COLORS.DARK_JUNGLE_GREEN} />
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorDarkJungleGreen, Styles.marginTop8, Styles.marginLeft8]}>
                                    {I18n.t('rules')}
                                </Text>
                            </View>
                            <FlatList data={data.rules}
                                vertical={true}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={(item, i) => `key-${i}`}
                                contentContainerStyle={[Styles.flexOne]}
                                style={[Styles.marginBottom16]}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.row, Styles.alignItemCenter, Styles.flexOne]}>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                {index + 1}.{' '}
                                            </Text>
                                            <Text style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                {item}
                                            </Text>
                                        </View>
                                    )
                                }} />

                            {/* enroll button */}
                            <PrimaryButton type={2}
                                label={I18n.t('enroll_now')}
                                loading={false}
                                onPress={props.onSelect} />
                        </View>
                    </View>
            }
        </Fragment>
    )
}