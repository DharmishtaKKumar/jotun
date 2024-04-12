/**
 * File : my-points.js
 * Description: my points screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */


import React, { useEffect, useState, Fragment } from "react";
import { Text, View, ScrollView, FlatList, ImageBackground, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Service } from "../../../Service";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation, ActivityIndicators } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";
import { EmptyList } from "../../Components/Cards";

// point earn data
const POINT_EARN = [
    {
        id: 1,
        name: 'Birthday',
        percentage: 15,
        color: '#718AD1'
    },
    {
        id: 2,
        name: 'Painter visit',
        percentage: 15,
        color: '#4A6AC5'
    },
    {
        id: 3,
        name: 'Quiz',
        percentage: 15,
        color: '#718AD1'
    },
    {
        id: 4,
        name: 'Course',
        percentage: 15,
        color: '#4A6AC5'
    },
    {
        id: 5,
        name: 'Sale',
        percentage: 15,
        color: '#718AD1'
    },
    {
        id: 6,
        name: 'Video',
        percentage: 15,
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

    // useSate variable
    const [screenLoading, setScreenLoading] = useState(true);
    const [earnPointData, setEarnPointData] = useState([]);
    const [breakPointData, setBreakPointData] = useState([]);

    useEffect(() => {
        _getMyPoints();
    }, []);

    // Function - handle redeem
    function _handleRedeem() {
        navigation.navigate('coupons-redemptions');
    }

    // API - handling favourite
    async function _getMyPoints() {
        let get = true;
        let api = "profile/reward-tracking";
        let params = null;
        try {
            let response = await Service(get, api, params);
            console.log('api response ::=>', response);
            if (response.status_code == 200) {
                setEarnPointData(response.data.data);
                // setBreakPointData(response.data.data.points_breakdown);
                const break_points = response.data.data.points_breakdown;
                // Convert the object values to an array
                const break_points_array = Object.values(break_points);
                setBreakPointData(break_points_array);
                setScreenLoading(false);

            } else {
                console.log('reward-tracking ::=>', error);
            };

        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <CustomNavigation title={'My points'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height32, Styles.backgroundColorPrimary]} />


                {/* my points  data  */}
                < View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, { marginTop: -32 }]}>
                    {
                        (screenLoading) ?
                            // page loader
                            <ActivityIndicators />
                            :
                            <Fragment>
                                {
                                    (earnPointData.total_points == 0) ?
                                        <EmptyList type={6} />
                                        :
                                        <View>
                                            <ImageBackground source={require('../../../Assets/images/profile-bg.png')}
                                                // resizeMode="contain"
                                                style={[Styles.width328, Styles.paddingHorizontal24, Styles.paddingVertical16]}
                                                imageStyle={[Styles.borderRadius16]} >

                                                <View style={[Styles.center, Styles.marginTop24]}>
                                                    <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                        Total earned points
                                                    </Text>
                                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4]}>
                                                        <Image source={require('../../../Assets/images/lit.png')}
                                                            resizeMode="contain"
                                                            style={[Styles.heightWidth24]} />
                                                        <Text style={[Styles.notoSansSemiBold, Styles.fontSize24, Styles.colorCarminePink]}>
                                                            {earnPointData.total_points}
                                                        </Text>
                                                    </View>

                                                    <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.marginTop14]}>
                                                        Achievements
                                                    </Text>

                                                </View>

                                                {/* achievements  */}
                                                <View style={[Styles.flexOne, Styles.row, Styles.spaceBetween, Styles.paddingHorizontal14, Styles.paddingTop13, Styles.paddingBottom8]}>

                                                    <View style={[Styles.center]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} />
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.completed_course}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.Width54]}>
                                                            Completed courses
                                                        </Text>
                                                    </View>

                                                    <View style={[Styles.center]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} />
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.video_watched}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.Width54]}>
                                                            Videos watched
                                                        </Text>
                                                    </View>

                                                    <View style={[Styles.center]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} />
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.completed_quiz}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.Width54]}>
                                                            Completed quiz
                                                        </Text>
                                                    </View>
                                                </View>

                                                <View style={[Styles.flexOne, Styles.row, Styles.spaceBetween, Styles.paddingHorizontal14, Styles.paddingBottom16]}>

                                                    <View style={[Styles.center]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} />
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.birthday}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.Width54]}>
                                                            Milestone Birthday
                                                        </Text>
                                                    </View>

                                                    <View style={[Styles.center]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} />
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.sales}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.Width54]}>
                                                            Milestone Sales
                                                        </Text>
                                                    </View>

                                                    <View style={[Styles.center]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} />
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.painter_visit}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.Width64]}>
                                                            Milestone Painter visit
                                                        </Text>
                                                    </View>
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

                                            {
                                                (earnPointData.total_points != 0) &&

                                                //  point break down 
                                                <View style={[Styles.borderWidth2, Styles.borderColorMercury, Styles.borderRadius16, Styles.padding16, Styles.marginTop16]}>
                                                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize16, Styles.lineHeight16, Styles.colorBlack]}>
                                                        Points earned breakdown
                                                    </Text>

                                                    {/* points earned bar */}
                                                    <View style={[Styles.row, Styles.fullWidth, Styles.height24, Styles.marginTop16, Styles.borderRadius16]}>
                                                        {
                                                            POINT_EARN.map((item, index) => {
                                                                return (
                                                                    (breakPointData[index] != 0) && (
                                                                        <View key={index} style={[Styles.fullHeight, Styles.borderRadius4, { backgroundColor: item.color, zIndex: -index, marginLeft: (index != 0) && -6, width: (index == 0) ? breakPointData[index] + '%' : 2 + breakPointData[index] + '%' }]} />
                                                                    )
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
                                                                            {breakPointData[index]}%
                                                                        </Text>
                                                                    </View>
                                                                );
                                                            }} />
                                                    </View>
                                                </View>
                                            }
                                        </View>
                                }
                            </Fragment>

                    }
                </View>
            </ScrollView >
        </SafeAreaView >
    )
}