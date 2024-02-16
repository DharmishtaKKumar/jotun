/**
 * File :Home.js
 * Description:home screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-orientation-locker
 * Version:1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, ScrollView, ImageBackground, StatusBar, Image, TouchableOpacity, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Orientation from 'react-native-orientation-locker';
import EncryptedStorage from 'react-native-encrypted-storage';

// manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import Statusbar from "../../Components/StatusBar/status-bar";
import { PendingCourseCard, SalesPerformanceCard } from "../../Components/Cards";
import { QuizModal } from "../../Components/Modal";
import { ProgressBar, SectionTitle } from "../../Components/Other";
import { MarketingBanner } from "../../Components/Banners";
import { Store } from "../../../Store";


// marketing banners data
const MARKETING_BANNERS = [
    {
        id: 1,
        image: require('../../../Assets/images/banner-bg1.png'),
        type: 1,
    },
    {
        id: 2,
        image: require('../../../Assets/images/banner-bg2.png'),
        type: 1,
    },
    {
        id: 3,
        image: require('../../../Assets/images/banner-bg1.png'),
        type: 2,
    },
];

export default function Home() {

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [quizModalVisible, setQuizModalVisible] = useState(false);
    const [bannerIndex, setBannerIndex] = useState(0);

    // initial show quiz modal
    useEffect(() => {
        _getQuizModalStatus();
    }, [])

    useEffect(() => {
        let user_data = Store.getState().Reducer.USER_DATA;
        // console.log('user_data |', user_data);
        Orientation.lockToPortrait();
    }, []);

    const _openDrawer = () => {
        navigation.openDrawer();
    }

    // Function - handling banner press
    const _handleBannerPress = (id) => {
        //
    }

    // Function - handling see all of up skill
    const _handleSeeAllUpSkill = (id) => {
        navigation.navigate('learn');
    }

    // handling quiz modal visibility
    const _handleQuizModal = (status) => {
        setQuizModalVisible(status);
    }

    // handle notification 
    function _handleNotification() {
        navigation.navigate('notification');
    }

    // Function - get quiz modal status
    async function _getQuizModalStatus() {
        var today_date = new Date().toLocaleDateString();
        var modal_status = await EncryptedStorage.getItem('@QUIZ_MODAL_STATUS');
        var modal_date = await EncryptedStorage.getItem('@QUIZ_MODAL_DATE');
        if (modal_status == null || today_date != modal_date) {
            setQuizModalVisible(true);
        } else {
            setQuizModalVisible(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'}
                translucent={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
                overScrollMode={'never'}>

                {/* background image */}
                <ImageBackground source={require('../../../Assets/images/home-bg.png')}
                    style={[Styles.fullWidth]}
                    imageStyle={[Styles.borderBottomRadius32, Styles.padding16]}>

                    <View style={{ height: StatusBar.currentHeight }} />

                    {/* menu, logo and notifications */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.marginVertical16]}>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _openDrawer()}>
                            <Icon name={'menu'}
                                size={CONSTANTS.Width20}
                                color={COLORS.WHITE} />
                        </TouchableOpacity>

                        <Image source={require('../../../Assets/images/logo.png')}
                            style={[Styles.width100, Styles.height30]}
                            resizeMode={'contain'} />

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _handleNotification()}>
                            <Icon name={'notifications'}
                                size={CONSTANTS.Width20}
                                color={COLORS.WHITE} />
                        </TouchableOpacity>
                    </View>

                    {/* user info */}
                    <View style={[Styles.center, Styles.marginVertical8]}>

                        {/* user image */}
                        <View style={[Styles.heightWidth56, Styles.borderRadius16, Styles.backgroundColorBlueChalk, Styles.overFlow, Styles.marginBottom8]}>
                            <Image source={require('../../../Assets/images/user-profile.png')}
                                style={[Styles.heightWidth56]}
                                resizeMode={'contain'} />
                        </View>

                        {/* user name */}
                        <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight21, Styles.colorWhite, { letterSpacing: 0.2 }]}>
                            John Felix Anthony
                        </Text>
                    </View>

                    <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom12]}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorWhite]}>
                                Your <Text style={[Styles.notoSansBold]}>Points</Text>
                            </Text>
                            <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorWhite]}>
                                {' '}750
                            </Text>
                        </View>

                        {/* progress bar */}
                        <ProgressBar progress={50}
                            selectedColor={COLORS.LOGO_YELLOW}
                            unSelectedColor={COLORS.MID_NIGHT} />

                        <View style={[Styles.marginTop8, Styles.paddingHorizontal14, Styles.paddingVertical6, Styles.borderRadius8, Styles.backgroundColorBlueZodiac, Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>

                            {/* quiz completed */}
                            <View style={[Styles.row, Styles.alignItemsCenter]}>
                                <Icon name={'cup'}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.LOGO_YELLOW} />

                                <View style={[Styles.marginLeft4]}>
                                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.colorLogoYellow]}>
                                            30
                                        </Text>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.colorWhite]}>
                                            {' '}Quiz
                                        </Text>
                                    </View>
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight18, Styles.colorWhite]}>
                                        completed
                                    </Text>
                                </View>
                            </View>

                            {/* courses completed */}
                            <View style={[Styles.row, Styles.alignItemsCenter]}>
                                <Icon name={'book'}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.LOGO_YELLOW} />

                                <View style={[Styles.marginLeft4]}>
                                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.colorLogoYellow]}>
                                            10
                                        </Text>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.colorWhite]}>
                                            {' '}Courses
                                        </Text>
                                    </View>
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight18, Styles.colorWhite]}>
                                        completed
                                    </Text>
                                </View>
                            </View>

                            {/* videos watched */}
                            <View style={[Styles.row, Styles.alignItemsCenter]}>
                                <Icon name={'video-play'}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.LOGO_YELLOW} />

                                <View style={[Styles.marginLeft4]}>
                                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.colorLogoYellow]}>
                                            05
                                        </Text>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.colorWhite]}>
                                            {' '}Videos
                                        </Text>
                                    </View>
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight18, Styles.colorWhite]}>
                                        watched
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    <View style={[Styles.marginBottom32]} />
                </ImageBackground>

                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32]}>

                    <FlatList data={MARKETING_BANNERS}
                        bounces={false}
                        horizontal={true}
                        overScrollMode={'never'}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={[Styles.padding16, Styles.paddingBottom8]}
                        pagingEnabled={true}
                        keyExtractor={(item, index) => `key-${index}`}
                        ItemSeparatorComponent={() => <View style={[Styles.Width32]} />}
                        key={'-'}
                        onViewableItemsChanged={({ changed, viewableItems }) => {
                            let viewable_index = viewableItems[viewableItems.length - 1].index;
                            setBannerIndex(viewable_index);
                        }}
                        renderItem={({ item, index }) => {
                            return (
                                <View style={[Styles.width328]}>
                                    <MarketingBanner data={item}
                                        onPress={_handleBannerPress} />
                                </View>
                            )
                        }} />

                    {/* banners dot indicators */}
                    <View style={[Styles.row, Styles.center, Styles.marginBottom8]}>
                        {
                            MARKETING_BANNERS.map((item, index) => <View key={index} style={[Styles.heightWidth4, Styles.borderRadius8, Styles.backgroundColorHawkesBlue, Styles.marginRight3, index == bannerIndex && [Styles.width12, Styles.backgroundColorDeepSaphire]]} />)
                        }
                    </View>

                    {/* sales performance */}
                    <View style={[Styles.padding16, Styles.marginBottom8]}>
                        <SalesPerformanceCard label={'My sales performance'}
                            type={1} />
                    </View>

                    <SectionTitle leftLabel={'Upskill yourself'}
                        rightLabel={'See all'}
                        sectionStyle={[Styles.paddingHorizontal16]}
                        onPressRightLabel={_handleSeeAllUpSkill} />

                    <FlatList data={[1, 2, 3, 4, 5]}
                        bounces={false}
                        horizontal={true}
                        overScrollMode={'never'}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={[Styles.paddingHorizontal16]}
                        keyExtractor={(item, index) => `key_${index}`}
                        key={'_'}
                        ItemSeparatorComponent={() => <View style={[Styles.Width16]} />}
                        renderItem={({ item, index }) => {
                            return (
                                <PendingCourseCard data={item}
                                    onPress={() => (setQuizModalVisible(true))} />
                            )
                        }} />

                    <View style={[Styles.height32]} />
                </View>
            </ScrollView>

            {
                quizModalVisible == true && (
                    <QuizModal show={quizModalVisible}
                        onClose={_handleQuizModal} />
                )
            }
        </SafeAreaView>
    )
}