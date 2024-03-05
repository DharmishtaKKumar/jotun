/**
 * File :Home.js
 * Description:home screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-orientation-locker,react-native-encrypted-storage,react-native-splash-screen,react-native-safe-area-context
 * Version:1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, ImageBackground, StatusBar, Image, TouchableOpacity, FlatList, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Orientation from 'react-native-orientation-locker';
import EncryptedStorage from 'react-native-encrypted-storage';
import SplashScreen from 'react-native-splash-screen';
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { HeaderBackground } from "@react-navigation/elements";

// manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import Statusbar from "../../Components/StatusBar/status-bar";
import { PendingCourseCard, SalesPerformanceCard } from "../../Components/Cards";
import { QuizModal, JotunAlert } from "../../Components/Modal";
import { ProgressBar, SectionTitle } from "../../Components/Other";
import { HomeBanner, MarketingBanner } from "../../Components/Banners";
import { Store } from "../../../Store";
import { Service } from "../../../Service";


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

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [quizModalVisible, setQuizModalVisible] = useState(false);
    const [bannerIndex, setBannerIndex] = useState(0);
    const [showAlert, setShowAlert] = useState(true);

    // initial show quiz modal
    useEffect(() => {
        SplashScreen.hide(); // hide splashscreen
        _getQuizModalStatus();
        _profile();
        _trainingTracking();
        _getCourseComplete();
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
        navigation.navigate('learn', { tab: 0 });
    }

    // Function - handling course resume
    const _navigateToCourseDetails = () => {
        navigation.navigate('course-details');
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

    // Function - handle alert modal
    function _handleAlertModal(status) {
        setShowAlert(false);
        if (status == true) {
            navigation.navigate('quiz');
        }
    }

    // API Function - get profile data
    async function _profile() {
        let get = true;
        let api = "profile/";
        let token = null;
        let params = null;
        try {
            let response = await Service(get, api, params, token);
            if (response.status_code == 200) {
                console.log('profile data ::=>', response);
                Store.dispatch({ type: 'PROFILE', payload: response.data });
            } else {
                console.log('this is error');
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }


    // API Function - get training tracking data
    async function _trainingTracking() {
        let get = true;
        let api = "profile/training-tracking";
        let token = null;
        let params = null;
        try {
            let response = await Service(get, api, params, token);
            console.log('training data ::>', response);
            if (response.status_code == 200) {

            } else {
                console.log('this is error');
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    // API Function - get course complete data
    async function _getCourseComplete() {
        let get = true;
        let api = "profile/training-tracking/course-complete";
        let token = null;
        let params = null;
        try {
            let response = await Service(get, api, params, token);
            console.log('completed course ::>', response);
            if (response.status_code == 200) {

            } else {
                console.log('this is error');
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }
    return (
        <SafeAreaView style={[Styles.flexOne, { paddingTop: -insets.top, paddingBottom: -insets.bottom }]}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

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

                    <View style={{ height: insets.top }} />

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

                    <HomeBanner />

                    {/* sales performance */}
                    <View style={[Styles.padding16, Styles.marginBottom8, Styles.marginTop8]}>
                        <SalesPerformanceCard label={'My sales performance'}
                            type={1} />
                    </View>

                    <SectionTitle leftLabel={'Training yourself'}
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
                                    onPress={() => _navigateToCourseDetails()} />
                            )
                        }} />

                    <View style={[Styles.height32]} />
                </View>
            </ScrollView>

            {
                (false) && (
                    <QuizModal show={quizModalVisible}
                        onClose={_handleQuizModal} />
                )
            }

            {/* jotun alert modal */}
            {
                (showAlert == true) && (
                    <JotunAlert show={showAlert}
                        type={1}
                        onClose={_handleAlertModal} />
                )
            }
        </SafeAreaView>
    )
}