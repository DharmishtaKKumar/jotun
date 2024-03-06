/**
 * File : my-points.js
 * Description: my points screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */


import React, { useEffect, useState } from "react";
import { Text, View, ScrollView, FlatList, ImageBackground, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Service } from "../../../Service";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";

// point earn data
const POINT_EARN = [
    {
        id: 1,
        name: 'Quiz',
        percentage: 15,
        color: '#718AD1'
    },
    {
        id: 2,
        name: 'Courses',
        percentage: 25,
        color: '#4A6AC5'
    },
    {
        id: 3,
        name: 'Videos',
        percentage: 30,
        color: '#718AD1'
    },
    {
        id: 4,
        name: 'Quiz',
        percentage: 30,
        color: '#4A6AC5'
    },
];


// achievements data
const ACHIEVEMENTS_DATA = [
    {
        id: 1,
        name: 'Completed courses',
        score: '150'
    },
    {
        id: 2,
        name: 'Videos watched',
        score: '150'
    },
    {
        id: 3,
        name: 'Completed quiz',
        score: '150'
    },
]

export default function MyPoints() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // Function - handle redeem
    function _handleRedeem() {
        navigation.navigate('coupons-redemptions');
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorLogoBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <CustomNavigation title={'My Points'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height32, Styles.backgroundColorPrimary]} />


                {/* my points  data */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, { marginTop: -32 }]}>

                    {/* title */}
                    <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.marginBottom24, Styles.marginTop2]}>
                        Rewards
                    </Text>

                    <ImageBackground source={require('../../../Assets/images/profile-bg.png')}
                        // resizeMode="contain"
                        style={[Styles.width328, Styles.paddingHorizontal24, Styles.paddingVertical16]}
                        imageStyle={[Styles.borderRadius16]} >

                        <View style={[Styles.center, Styles.marginTop19]}>
                            <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                Total earned points
                            </Text>
                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4]}>
                                <Image source={require('../../../Assets/images/lit.png')}
                                    resizeMode="contain"
                                    style={[Styles.heightWidth24]} />
                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize24, Styles.colorCarminePink]}>
                                    560
                                </Text>
                            </View>

                            <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.marginTop14]}>
                                Achievements
                            </Text>

                        </View>

                        {/* achievements  */}
                        <View style={[Styles.flexOne, Styles.row, Styles.spaceBetween, Styles.paddingHorizontal14, Styles.paddingTop13, Styles.paddingBottom16]}>
                            {
                                ACHIEVEMENTS_DATA.map((item, index) => {
                                    return (
                                        <View style={[Styles.center]}
                                            key={index}>
                                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                <Image source={require('../../../Assets/images/lit.png')}
                                                    resizeMode="contain"
                                                    style={[Styles.heightWidth16]} />
                                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                    {item.score}
                                                </Text>
                                            </View>
                                            <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.Width54]}>
                                                {item.name}
                                            </Text>
                                        </View>
                                    )
                                })
                            }
                        </View>

                        {/* redeem button */}
                        <PrimaryButton
                            type={1}
                            label={'Redeem points'}
                            loading={false}
                            buttonStyle={[Styles.height40]}
                            buttonTextStyle={[Styles.fontSize16, Styles.lineHeight16]}
                            onPress={_handleRedeem} />
                    </ImageBackground>



                    {/* point break down */}
                    <View style={[Styles.borderWidth2, Styles.borderColorMercury, Styles.borderRadius16, Styles.padding16, Styles.marginTop16]}>
                        <Text style={[Styles.playfairDisplayMedium, Styles.fontSize16, Styles.lineHeight16, Styles.colorBlack]}>
                            Points earned breakdown
                        </Text>

                        {/* points earned bar */}
                        <View style={[Styles.row, Styles.fullWidth, Styles.height24, Styles.marginTop16, Styles.borderRadius16]}>
                            {
                                POINT_EARN.map((item, index) => {
                                    return (
                                        <View key={index} style={[Styles.fullHeight, Styles.borderRadius4, { backgroundColor: item.color, zIndex: -index, marginLeft: (index != 0) && -6, width: (index == 0) ? item.percentage + '%' : 2 + item.percentage + '%' }]} />
                                    )
                                })
                            }
                        </View>

                        {/* point break list */}
                        <View style={[Styles.marginTop16]}>
                            <FlatList data={POINT_EARN}
                                bounces={false}
                                horizontal={false}
                                overScrollMode={'never'}
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={(item, index) => `key_${index}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom12]}>
                                            {/* color */}
                                            <View style={[Styles.heightWidth16, Styles.borderRadius4, { backgroundColor: item.color }]} />
                                            {/* name */}
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.colorDavyGrey, Styles.paddingLeft4]}>
                                                {item.name}
                                            </Text>
                                            {/* percentage */}
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.colorDarkJungleGreen, Styles.marginLeft8]}>
                                                {item.percentage}%
                                            </Text>
                                        </View>
                                    );
                                }} />
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}