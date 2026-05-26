/**
 * File :Home.js
 * Description:home screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-orientation-locker,react-native-encrypted-storage,
 *               react-native-splash-screen,react-native-safe-area-context,@react-native-community/netinfo,
 *               react-native-onesignal
 * Version:1.1
 */

import React, { useState, useEffect, useContext, useRef } from "react";
import { View, Text, ScrollView, ImageBackground, Image, TouchableOpacity, FlatList, Linking, AppState } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import Orientation from 'react-native-orientation-locker';
import SplashScreen from 'react-native-splash-screen';
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import NetInfo from '@react-native-community/netinfo';
import SwiperFlatList from '../../Plugins/SwiperFlatlist';
import { useSelector } from 'react-redux';
import { OneSignal } from "react-native-onesignal";
import EncryptedStorage from 'react-native-encrypted-storage';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import Statusbar from "../../Components/StatusBar/status-bar";
import { EmptyList, PendingCourseCard, ProductCatalogueCard, SalesPerformanceCard } from "../../Components/Cards";
import { QuizModal, JotunAlert } from "../../Components/Modal";
import { ProgressBar, SectionTitle, ActivityIndicators } from "../../Components/Other";
import { Service } from "../../../Service";
import { AuthContext, I18n } from "../../../Navigator/router";
import { Store } from "../../../Store";
import { MarketingBanner } from "../../Components/Banners";
import { navigationRef } from "../../../Helper/converter";
import { _unreadMessages } from "../../../Helper/api";

const LANGUAGE = [
    {
        id: 1,
        name: 'arabic',
        locale_name: 'ar'
    },
    {
        id: 2,
        name: 'english',
        locale_name: 'en'
    }
];

export default function Home() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useRef variables
    const appStateRef = useRef(AppState.currentState);
    const initialLoadRef = useRef(true);
    const flashQuizRef = useRef(true);

    // useState variables
    const [appState, setAppState] = useState(AppState.currentState);
    const [pageLoading, setPageLoading] = useState(true);
    const [quizModalVisible, setQuizModalVisible] = useState(false);
    const [flashQuizSummary, setFlashQuizSummary] = useState({});
    const [homeData, setHomeData] = useState([]);
    const [pointsProgress, setPointsProgress] = useState(0);
    const [alarmData, setAlarmData] = useState([]);
    const [showAlarm, setShowAlarm] = useState(false);
    const [refreshCounter, setRefreshCounter] = useState(0);
    const [defaultLang, setDefaultLang] = useState(null);
    const [userData, setUserData] = useState(Store.getState().Reducer.USER_DATA);

    // useSelector variable
    const ALARM_STATUS = useSelector((state) => state.Reducer.ALARM_STATUS);
    const FLASH_QUIZ_STATUS = useSelector((state) => state.Reducer.FLASH_QUIZ_STATUS);
    const APP_LANGUAGE = useSelector((state) => state.Reducer.LANG_SELECTED);


    // app state listener
    useEffect(() => {
        const subscription = AppState.addEventListener('change', (nextAppState) => {
            appStateRef.current = nextAppState;
            setAppState(appStateRef.current);
        });
        return () => {
            subscription.remove();
        };
    }, []);

    useEffect(() => {
        if (isFocused) {
            if (defaultLang != null) {
                _setLanguage();
            }
            _getHomeData();
        }
    }, [isFocused]);

    // initial show quiz modal
    useEffect(() => {
        _getNotificationId();
        SplashScreen.hide();
    }, [refreshCounter]);

    useEffect(() => {
        let filtered_default_lang = LANGUAGE.find((item) => item.id == APP_LANGUAGE);
        setDefaultLang(filtered_default_lang);
    }, [APP_LANGUAGE]);

    useEffect(() => {
        if (defaultLang != null) {
            _setLanguage();
        }
    }, [defaultLang]);

    // Callback  - check_network_status
    useEffect(() => {
        Orientation.lockToPortrait();   // lock App orientation to portrait mode 
        const unsubscribe = NetInfo.addEventListener(state => {
            if (state.isInternetReachable == false) {
                navigation.navigate('connectivity-error');
            }
        });
        return unsubscribe;
    }, [appState]);

      useEffect(() => {
        OneSignal.Notifications.addEventListener('foregroundWillDisplay', (event) => {
            let focused_screen = navigationRef?.getCurrentRoute()?.name;
            if (focused_screen != 'chat') {
                _unreadMessages(null);
            }
        });
    }, []);

    // Function - handle open drawer
    const _openDrawer = () => {
        navigation.openDrawer();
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

    // handle scan 
    // function _handleScan() {
    //     navigation.navigate('scan-invoice');
    // }

    // Function - handle alert modal
    function _handleAlertModal(status) {
        setShowAlarm(false);
        Store.dispatch({ type: 'ALARM', payload: true });
        if (status == true) {
            navigation.navigate('course-details', { id: alarmData.resource_id });
        }
    }

    // Player Id from One signal
    const _getNotificationId = async () => {
        let permission = await OneSignal.Notifications.hasPermission();
        let device_id = await OneSignal.User.pushSubscription.getIdAsync();
        if (permission === true) {
            _saveNotificationId(device_id);
        };
    };

    // Function - handling see all of catelog
    const _handleSeeAllCatelogue = (id) => {
        navigation.navigate('product-catalogue-listing');
    }

    const _navigateToCatalogueDetails = (data) => {
        navigation.navigate('product-catalogue-detail', {
            id: data.id
        });
    }

    // Function - handle banner navigation
    const _handleBannerNavigation = async (data) => {
        console.log('data:::', data);

        // console.log('data banner :;=>', data);
        if (data.type == "EXTERNAL") {
            // Checking if the link is supported for links with custom URL scheme.
            const supported = await Linking.canOpenURL(data.redirection_url);
            // console.log('supported |', supported);
            if (supported) {
                // Opening the link with some app, if the URL scheme is "http" the web link should be opened
                // by some browser in the mobile
                await Linking.openURL(data.redirection_url);
            } else {
                console.log(`Don't know how to open this URL: ${data.redirection_url}`);
            }
        } else {
            if (data.resource_type == 1) {
                navigation.navigate('competition-list');
            } else if (data.resource_type == 2) {
                navigation.navigate('course-details', { id: data.navigation_id });
            } else if (data.resource_type == 3) {
                navigation.navigate('flash-video', { id: data.navigation_id });
            } else if (data.resource_type == 4) {
                navigation.navigate('quiz-summary', { id: data.navigation_id });
            } else if (data.resource_type == 5) {
                navigation.navigate('news-detail', { id: data.navigation_id });
            }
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
            if (response.status_code == 200) {
                Store.dispatch({ type: 'FLASH_STATUS', payload: true });
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // API Function - get home data
    async function _getHomeData() {
        if (initialLoadRef.current == true) {       // showing the loader only on initial load and later just silently calling the api without loader
            setPageLoading(true);
        }
        let get = true;
        let api = "home/get";
        let params = null;

        try {

            let response = await Service(get, api, params);
            console.log(api, 'response ', JSON.stringify(response));

            initialLoadRef.current = false;             // updating the initial loader to false in order to not to show the loader on second time and onwards
            if (response.status_code == 200) {
                setHomeData(response.data);
                let progress = response.data.progress;
                if (progress.max_point != 0) {
                    let progress_percentage = (progress.achieved / progress.max_point);
                    console.log('progress_percentage:', progress_percentage);
                    const safeProgress = Math.min(Math.max(progress_percentage, 0), 1);
                    setPointsProgress(safeProgress);
                    // setPointsProgress(progress_percentage);
                }
                //  showing  flash quiz or alarm
                if (response.data.is_flash_quiz == true && flashQuizRef.current == true && FLASH_QUIZ_STATUS == false) {
                    _getFlashQuizData();
                } else {
                    if (response.data.alarm_available && ALARM_STATUS == false) {
                        setAlarmData(response.data.alarm_data);
                        setShowAlarm(true);
                    }
                }
                setPageLoading(false);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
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

            if (response.status_code == 200) {
                flashQuizRef.current = false;
                setFlashQuizSummary(response.data);
                setQuizModalVisible(true);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    // API - save notification id
    const _saveNotificationId = async (id) => {
        let get = false;
        let api = "notification/save-id";
        let params = {
            player_id: id
        };
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                // console.log(api, 'response ::=>', response);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    // API - set the language
    async function _setLanguage() {
        let get = false;
        let api = "profile/set-language";
        let params = {
            language_id: defaultLang.id
        };

        try {
            let response = await Service(get, api, params);
            console.log('home language response  ===>', response, params);
            if (response.status_code == 200) {
                // await EncryptedStorage.setItem('@SELECTED_LANG_ID', defaultLang.id);
                await Store.dispatch({ type: 'SELECTED_LANG_ID', payload: defaultLang.id });
            } else if (response.status_code == 400) {
                // Toast.show({ type: 'failure', text1: response.message });
            }

        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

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
                            {/* <ImageBackground source={require('../../../Assets/images/home-bg.png')}
                                style={[Styles.fullWidth]}
                                imageStyle={[Styles.borderBottomRadius32, Styles.padding16]}> */}
                            <View style={[Styles.backgroundColorNavyBlue, Styles.borderBottomRadius32, Styles.padding16]}>

                                <View style={{ height: insets.top }} />

                                {/* menu, logo and notifications */}
                                <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.marginVertical16]}>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _openDrawer()}>
                                        <Icon name={'menu'}
                                            size={CONSTANTS.Width20}
                                            color={COLORS.WHITE} />
                                    </TouchableOpacity>

                                    {
                                        userData?.country_id == 3  || true &&
                                        <View style={[Styles.flexThree, Styles.center]}>
                                            <Image source={require('../../../Assets/images/logo.png')}
                                                style={[Styles.width100, Styles.height30]}
                                                resizeMode={'contain'} />
                                        </View>
                                    }

                                    <View style={[userData?.country_id != 3 && false && Styles.flexThree, Styles.row, Styles.alignItemsCenter, Styles.justifyFlexEnd]}>
                                        {
                                            userData?.country_id != 3 && false &&
                                            <View style={[Styles.marginRight24]}>
                                                <Image source={require('../../../Assets/images/logo.png')}
                                                    style={[Styles.width100, Styles.height30]}
                                                    resizeMode={'contain'} />
                                            </View>
                                        }
                                        {/* {
                                            userData?.country_id != 3 && false &&
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                style={[Styles.heightWidth44, Styles.borderRadius8, Styles.center, Styles.backgroundColorWhite, Styles.marginRight12]}
                                                onPress={() => _handleScan()}>
                                                <Icon name={'scan'}
                                                    size={CONSTANTS.Width20}
                                                    color={COLORS.NAVY} />
                                            </TouchableOpacity>
                                        } */}

                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => _handleNotification()}>
                                            <Icon name={'notifications'}
                                                size={CONSTANTS.Width20}
                                                color={COLORS.WHITE} />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                {/* user info */}
                                <View style={[Styles.center, Styles.marginVertical8]}>

                                    {/* user image */}
                                    <View style={[Styles.heightWidth80, Styles.borderRadius64, Styles.backgroundColorBlueChalk, Styles.overFlow, Styles.marginBottom8]}>
                                        <Image source={{ uri: homeData.customer_image }}
                                            style={[Styles.heightWidth56]}
                                            resizeMode={'cover'} />
                                    </View>

                                    {/* user name */}
                                    <Text
                                        style={[Styles.fullWidth, Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight21, Styles.colorWhite, Styles.textAlignCenter, { letterSpacing: 0.2 }]}>
                                        {homeData.customer_name}
                                    </Text>
                                </View>

                                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom12]}>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorWhite]}>
                                            {/* {I18n.t('your_points')}:{' '} */}
                                         {I18n.t('total_points_label')}
                                        </Text>

                                        <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorWhite]}>
                                            {homeData.progress.achieved}
                                        </Text>
                                    </View>
                                    {/* progress bar */}
                                    <ProgressBar progress={pointsProgress}
                                        selectedColor={COLORS.LOGO_YELLOW}
                                        unSelectedColor={COLORS.MID_NIGHT} />

                                    <View style={[Styles.marginTop8, Styles.paddingVertical6, Styles.borderRadius8, Styles.row, Styles.flexThree]}>
                                        <View style={[Styles.flexOne]}>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorWhite]}>
                                                {I18n.t('sales_points')}
                                            </Text>
                                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize24, Styles.lineHeight32, Styles.colorLogoYellow]}>
                                                {homeData.progress?.sales_points} 
                                            </Text>

                                        </View>

                                        {/* courses completed */}

                                        <View style={[Styles.flexOne]}>
                                            <View style={[Styles.alignItemsCenter]}>

                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorWhite]}>
                                                    {I18n.t('training_points')}
                                                </Text>
                                                <Text style={[Styles.playfairDisplayRegular, Styles.fontSize24, Styles.lineHeight32, Styles.colorLogoYellow]}>
                                                    {homeData.progress?.training_points}
                                                </Text>
                                            </View>

                                        </View>


                                        <View style={[Styles.flexOne, Styles.alignItemsFlexEnd]}>
                                            <View style={[Styles.alignItemsCenter]}>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorWhite]}>
                                                    {I18n.t('bonus_points')}
                                                </Text>
                                                <Text style={[Styles.playfairDisplayRegular, Styles.fontSize24, Styles.lineHeight32, Styles.colorLogoYellow]}>
                                                    {homeData.progress?.bonus_points}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>

                                <View style={[Styles.marginBottom16]} />
                                {/* </ImageBackground> */}
                            </View>

                            <View style={[Styles.backgroundColorCultured, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32]}>

                                <View>
                                    <SwiperFlatList index={2}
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
                                        )} />
                                </View>

                                {/* sales performance */}
                                <View style={[Styles.padding16, Styles.marginBottom8, Styles.marginTop8]}>
                                    <SalesPerformanceCard data={homeData.sales}
                                        label={I18n.t('sales_performance')}
                                        type={1} />
                                </View>
                                
                                {
                                    (homeData?.product_catalogue?.length > 0) &&
                                    <View>
                                        <SectionTitle leftLabel={I18n.t('product_catalogue')}
                                            rightLabel={(homeData.upskill.length != 0) ? I18n.t('see_all') : null}
                                            sectionStyle={[Styles.paddingHorizontal16]}
                                            onPressRightLabel={_handleSeeAllCatelogue} />

                                        <FlatList data={homeData?.product_catalogue ?? []}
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
                                                    <ProductCatalogueCard data={item}
                                                        cardStyle={homeData.upskill.length == 1 && [Styles.width328]}
                                                        onSelect={_navigateToCatalogueDetails} />
                                                )
                                            }} />
                                    </View>
                                }
                                

                                <SectionTitle leftLabel={I18n.t('training')}
                                    rightLabel={(homeData.upskill.length != 0) ? I18n.t('see_all') : null}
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
                                    ListEmptyComponent={() => <EmptyList description={I18n.t('no_course_in_progress')} />}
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
                                <JotunAlert data={alarmData}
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