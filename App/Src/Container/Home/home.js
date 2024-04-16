/**
 * File :Home.js
 * Description:home screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-orientation-locker,react-native-encrypted-storage,
 *               react-native-splash-screen,react-native-safe-area-context,@react-native-community/netinfo
 * Version:1.1
 */

import React, { useState, useEffect, useContext, useRef } from "react";
import { View, Text, ScrollView, ImageBackground, Image, TouchableOpacity, FlatList, Platform, ActivityIndicator } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import Orientation from 'react-native-orientation-locker';
import EncryptedStorage from 'react-native-encrypted-storage';
import SplashScreen from 'react-native-splash-screen';
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import NetInfo from '@react-native-community/netinfo';
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import { useSelector } from 'react-redux';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import Statusbar from "../../Components/StatusBar/status-bar";
import { EmptyList, PendingCourseCard, SalesPerformanceCard } from "../../Components/Cards";
import { QuizModal, JotunAlert } from "../../Components/Modal";
import { ProgressBar, SectionTitle, ActivityIndicators } from "../../Components/Other";
import { HomeBanner } from "../../Components/Banners";
import { Service } from "../../../Service";
import { AuthContext } from "../../../Navigator/router";
import { OneSignal } from "react-native-onesignal";
import { Store } from "../../../Store";
import { MarketingBanner } from "../../Components/Banners";

export default function Home() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useRef variables
    const initialLoadRef = useRef(true);
    const flashQuizRef = useRef(true);

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // useState variables
    const [pageLoading, setPageLoading] = useState(true);
    const [flashQuizLoader, setFlashQuizLoader] = useState(false);
    const [quizModalVisible, setQuizModalVisible] = useState(false);
    const [flashQuizSummary, setFlashQuizSummary] = useState({});
    const [homeData, setHomeData] = useState([]);
    const [pointsProgress, setPointsProgress] = useState(0);
    const [alarmData, setAlarmData] = useState([]);
    const [showAlarm, setShowAlarm] = useState(false);

    const ALARM_STATUS = useSelector((state) => state.Reducer.ALARM_STATUS);
    const FLASH_QUIZ_STATUS = useSelector((state) => state.Reducer.FLASH_QUIZ_STATUS);


    const [refreshCounter, setRefreshCounter] = useState(0);

    // initial show quiz modal
    useEffect(() => {
        if (isFocused) {
            _getHomeData();
            _getNotificationId();
            SplashScreen.hide();
        }
    }, [isFocused, refreshCounter]);

    // Callback  - check_network_status
    useEffect(() => {
        Orientation.lockToPortrait();   // lock App orientation to portrait mode 
        const unsubscribe = NetInfo.addEventListener(state => {
            if (!state.isInternetReachable) {
                navigation.navigate('connectivity-error');
            }
        });
        return unsubscribe;
    }, []);


    // Function - handle open drawer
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
    const _navigateToCourseDetails = (id) => {
        navigation.navigate('course-details', { id: id });
    }

    // handling quiz modal visibility
    const _handleQuizModal = (status) => {
        setQuizModalVisible(status);
        setRefreshCounter(refreshCounter + 1);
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
        setShowAlarm(false);
        Store.dispatch({ type: 'ALARM', payload: true });
        if (status == true) {
            navigation.navigate('course-details', { id: alarmData.resource_id });
        }
    }

    // Function - handle banner navigation
    const _handleBannerNavigation = async (data) => {
        if (data.type == "GENERAL") {
            // Checking if the link is supported for links with custom URL scheme.
            const supported = await Linking.canOpenURL(data.redirection_url);
            console.log(supported);
            if (supported) {
                // Opening the link with some app, if the URL scheme is "http" the web link should be opened
                // by some browser in the mobile
                await Linking.openURL(data.redirection_url);
            } else {
                console.log(`Don't know how to open this URL: ${data.redirection_url}`);
            }

        } else {
            navigation.navigate('course-details', { id: data.navigation_id });
        }
    }

    // API - skip the flash quiz
    const _handleSkipQuiz = async () => {
        setQuizModalVisible(false);
        let get = false;
        let api = "home/skip-flash-quiz";
        let params = {
            quiz_id: flashQuizSummary.id
        };

        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response));
            Store.dispatch({ type: 'FLASH_STATUS', payload: true });
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // API Function - get home data
    async function _getHomeData() {
        let get = true;
        let api = "home/get";
        let params = null;

        try {
            if (initialLoadRef.current == true) {       // showing the loader only on initial load and later just silently calling the api without loader
                setPageLoading(true);
            }
            let response = await Service(get, api, params);
            initialLoadRef.current = false;             // updating the initial loader to false in order to not to show the loader on second time and onwards
            if (response.status_code == 200) {
                if (response.data.approval_status == "PENDING") {
                    navigation.replace("account-verification", { type: 1 });
                } else if (response.data.approval_status == "REJECTED") {
                    navigation.replace("account-verification", { type: 2 });
                } else {
                    setHomeData(response.data);
                    let progress = response.data.progress;
                    if (progress.max_point != 0) {
                        let progress_percentage = (progress.achieved / progress.max_point);
                        setPointsProgress(progress_percentage);
                    }
                    //  showing  flash quiz or alarm
                    if (response.data.is_flash_quiz == true && flashQuizRef.current == true && FLASH_QUIZ_STATUS == false) {
                        _getFlashQuizData();
                    } else {
                        // console.log('alarm status ::=>', ALARM_STATUS);
                        if (response.data.alarm_available && ALARM_STATUS == false) {
                            setAlarmData(response.data.alarm_data);
                            setShowAlarm(true);
                        }
                    }
                    setPageLoading(false);
                }
            }
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    // API - get flash quiz data
    const _getFlashQuizData = async () => {
        let get = true;
        let api = "home/flash-quiz";
        let params = null;

        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response));
            if (response.status_code == 200) {
                flashQuizRef.current = false;
                setFlashQuizSummary(response.data);
                setQuizModalVisible(true);
            }
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    // API - get flash quiz data
    const _saveNotificationId = async (id) => {
        let get = false;
        let api = "notification/save-id";
        let params = {
            player_id: id
        };
        try {
            let response = await Service(get, api, params);
            // console.log(api, 'response |', JSON.stringify(response));
            if (response.status_code == 200) {
                // console.log(api, 'response ::=>', response);
            }
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    const _handleAccountVerification = () => {
        navigation.navigate('account-verification');
    }

    // Player Id from One signal
    const _getNotificationId = async () => {
        let permission = OneSignal.Notifications.hasPermission();
        let device_id = await OneSignal.User.pushSubscription.getPushSubscriptionId();
        if (permission === true) {
            _saveNotificationId(device_id);
        };
    };

    return (
        <SafeAreaView style={[Styles.flexOne, { paddingTop: -insets.top, paddingBottom: -insets.bottom }]}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {
                (pageLoading) ?
                    // page loader
                    <ActivityIndicators />
                    :
                    <View style={[Styles.flexOne]}>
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
                                        <Image source={{ uri: homeData.customer_image }}
                                            style={[Styles.heightWidth56]}
                                            resizeMode={'cover'} />
                                    </View>

                                    {/* user name */}
                                    <Text
                                        style={[Styles.fullWidth, Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight21, Styles.colorWhite, Styles.textAlignCenter, { letterSpacing: 0.2 }]}>
                                        {homeData.customer_name}
                                    </Text>
                                    {/* <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => ()}>
                                        <Text
                                            style={[Styles.fullWidth, Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight21, Styles.colorWhite, Styles.textAlignCenter, { letterSpacing: 0.2 }]}>
                                            click
                                        </Text>
                                    </TouchableOpacity> */}
                                </View>

                                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom12]}>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorWhite]}>
                                            Your <Text style={[Styles.notoSansBold]}>Points</Text>
                                        </Text>
                                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorWhite]}>
                                            {' '}{homeData.progress.achieved}
                                        </Text>
                                    </View>
                                    {/* progress bar */}
                                    <ProgressBar progress={pointsProgress}
                                        selectedColor={COLORS.LOGO_YELLOW}
                                        unSelectedColor={COLORS.MID_NIGHT} />

                                    <View style={[Styles.marginTop8, Styles.paddingHorizontal14, Styles.paddingVertical6, Styles.borderRadius8, Styles.backgroundColorBlueZodiac, Styles.row, Styles.alignItemsCenter, Styles.spaceAround]}>

                                        {/* quiz completed */}
                                        {/* <View style={[Styles.row, Styles.alignItemsCenter]}>
                                            <Icon name={'cup'}
                                                size={CONSTANTS.Width24}
                                                color={COLORS.LOGO_YELLOW} />

                                            <View style={[Styles.marginLeft4]}>
                                                <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                    <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.colorLogoYellow]}>
                                                        {homeData.total_completion?.quiz}
                                                    </Text>
                                                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.colorWhite]}>
                                                        {' '}Quiz
                                                    </Text>
                                                </View>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight18, Styles.colorWhite]}>
                                                    completed
                                                </Text>
                                            </View>
                                        </View> */}

                                        {/* courses completed */}
                                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                                            <Icon name={'book'}
                                                size={CONSTANTS.Width24}
                                                color={COLORS.LOGO_YELLOW} />

                                            <View style={[Styles.marginLeft4]}>
                                                <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                    <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.colorLogoYellow]}>
                                                        {homeData.total_completion?.course}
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
                                                        {homeData.total_completion?.videos}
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

                                {/* home banner data */}
                                {/* <HomeBanner
                                    onSelect={_handleBannerNavigation} />
 */}
                                <View>
                                    <SwiperFlatList
                                        index={2}
                                        showPagination={true}
                                        autoplay={true}
                                        autoplayDelay={2}
                                        autoplayLoop={true}
                                        autoplayLoopKeepAnimation={true}
                                        contentContainerStyle={[Styles.paddingVertical16, Styles.paddingBottom16]}
                                        paginationStyle={[Styles.paddingTop32]}
                                        paginationStyleItem={[Styles.heightWidth4, Styles.backgroundColorLogoYellow]}
                                        paginationStyleItemActive={[Styles.width12, Styles.backgroundColorDeepSaphire]}
                                        data={homeData.banner}
                                        renderItem={({ item }) => (
                                            <View style={[Styles.width, Styles.paddingHorizontal16]}>
                                                <MarketingBanner data={item}
                                                    onPress={(data) => { _handleBannerNavigation(data) }} />
                                            </View>
                                        )}
                                    />
                                </View>

                                {/* sales performance */}
                                <View style={[Styles.padding16, Styles.marginBottom8, Styles.marginTop8]}>
                                    <SalesPerformanceCard data={homeData.sales}
                                        label={'My sales performance'}
                                        type={1} />
                                </View>


                                <SectionTitle leftLabel={'Training'}
                                    rightLabel={(homeData.upskill.length != 0) ? 'See all' : null}
                                    sectionStyle={[Styles.paddingHorizontal16]}
                                    onPressRightLabel={_handleSeeAllUpSkill} />

                                <FlatList data={homeData.upskill}
                                    bounces={false}
                                    horizontal={true}
                                    overScrollMode={'never'}
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={[Styles.paddingHorizontal16]}
                                    keyExtractor={(item, index) => `key_${index}`}
                                    key={'_'}
                                    ItemSeparatorComponent={() => <View style={[Styles.Width16]} />}
                                    ListEmptyComponent={() => <EmptyList description={'No course in progress'} />}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <PendingCourseCard data={item}
                                                cardStyle={homeData.upskill.length == 1 && [Styles.width328]}
                                                onPress={_navigateToCourseDetails} />
                                        )
                                    }} />

                                <View style={[Styles.height32]} />
                            </View>
                        </ScrollView>

                        {
                            (quizModalVisible) && (
                                <QuizModal show={quizModalVisible}
                                    summary={flashQuizSummary}
                                    onSkip={_handleSkipQuiz}
                                    onClose={_handleQuizModal} />
                            )
                        }

                        {/* jotun alert modal */}
                        {
                            (showAlarm) && (
                                <JotunAlert
                                    data={alarmData}
                                    show={showAlarm}
                                    loading={false}
                                    onClose={_handleAlertModal} />
                            )
                        }
                    </View>
            }
        </SafeAreaView>
    )
}