/**
 * File : competition.js
 * Description: competition card
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { Fragment, useState, useEffect, memo, Component } from 'react';
import { View, Text, Image, FlatList } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../Button';
import { Chip } from '../Other';

export default memo(CompetitionCard);
function CompetitionCard(props) {

    // useState variable 
    const [data, setData] = useState([props.data]);

    useEffect(() => {
        setData(props.data);
    }, []);
     
    // inline Component
    function Title(props) {
        return (
            <View style={[Styles.row, Styles.marginTop8, Styles.alignItemsCenter]}>
                {/* title */}
                <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                    {props.title}:{' '}
                </Text>
                {
                    (props.type == 2) &&
                    <Image source={require('../../../Assets/images/lit.png')}
                        resizeMode="contain"
                        style={[Styles.heightWidth16]} />
                }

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
                (!props.data.is_enrolled) ?
                    <View style={[Styles.padding16, Styles.marginHorizontal16, Styles.borderRadius16, Styles.backgroundColorFloralWhite, Styles.marginBottom16]}>
                        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                            <Chip type={5}
                                item={'Enrolled'}
                                chipStyle={[Styles.backgroundColorDairyGreen]}
                                isDisabled={true} />

                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                                Competition ends in {''}
                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize12, Styles.lineHeight18]}>
                                    7 days
                                </Text>
                            </Text>
                        </View>

                        {/* title */}
                        <Text style={[Styles.playfairDisplayBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.marginTop8]}>
                            Color splash challenge
                        </Text>

                        {/* description */}
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDavyGrey, Styles.marginTop4, Styles.marginBottom4]}>
                            Discover the colors of creativity test your wall paint knowledge
                        </Text>

                        {/* target */}
                        <Title type={1}
                            title={'Target Product'}
                            value={'Juta shield'} />

                        {/* reward points */}
                        <Title type={2}
                            title={'Reward point'}
                            value={'500'}
                            unit={'points'} />

                        <View style={[Styles.fullWidth, Styles.height2, Styles.backgroundColorEggShell, Styles.marginTop16]} />


                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.marginTop16]}>
                            Sales target achieved
                        </Text>

                        <View style={[Styles.fullWidth, Styles.height8, Styles.borderRadius8, Styles.marginTop16, { backgroundColor: '#EFE5CF' }]}>
                            <View style={[Styles.backgroundColorLogoYellow, Styles.height8, Styles.borderRadius8, { width: '30%' }]}>
                                <Image source={require('../../../Assets/images/knob.png')}
                                    resizeMode="contain"
                                    style={[Styles.heightWidth24, Styles.position, { left: '95%', bottom: -7 }]} />
                            </View>
                        </View>

                        <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop4]}>
                            <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                0{' '}
                                <Text style={[Styles.notoSansRegular, Styles.fontSize8, Styles.lineHeight14, Styles.colorDavyGrey]}>
                                    Units
                                </Text>
                            </Text>
                            <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                100{' '}
                                <Text style={[Styles.notoSansRegular, Styles.fontSize8, Styles.lineHeight14, Styles.colorDavyGrey]}>
                                    Units
                                </Text>
                            </Text>
                        </View>

                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom8]}>

                            {/* sales completed */}
                            <Title type={1}
                                title={'Sales completed'}
                                value={'25'}
                                unit={'units'} />

                            {/* pending sales */}
                            <Title type={1}
                                title={'Pending sales'}
                                value={'75'}
                                unit={'units'} />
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
                            {/* sale target */}
                            <Title type={1}
                                title={'Sale target'}
                                value={data.target}
                                unit={'units'} />

                            {/* competition date */}
                            <View style={[Styles.row]}>
                                <Title type={1}
                                    title={'From'}
                                    value={data.date_from} />

                                <Title type={1}
                                    title={'To'}
                                    value={data.date_to} />
                            </View>

                            {/* target */}
                            <Title type={1}
                                title={'Target Product'}
                                value={data.product_name} />

                            {/* reward points */}
                            <Title type={2}
                                title={'Reward point'}
                                value={data.point}
                                unit={'points'} />

                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                                <Icon name={'rule'}
                                    size={CONSTANTS.Width16}
                                    color={COLORS.DARK_JUNGLE_GREEN} />
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorDarkJungleGreen, Styles.marginTop8, Styles.marginLeft8]}>
                                    Rules
                                </Text>
                            </View>
                            <FlatList data={props.data.rules}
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

                            <PrimaryButton type={2}
                                label={'Enroll now'}
                                loading={false}
                                onPress={props.onSelect} />
                        </View>
                    </View>
            }
        </Fragment >
    )
}