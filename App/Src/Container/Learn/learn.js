/**
 * File :learn.js
 * Description: learn screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

// README:-
// resources are having 3 sections which depends on selectedTypeIndex value
// 0 => course section  (default)
// 1 => videos section

// course section contains 3 sub-types which depends on selectedCourseSubType value
// 0 => products section  (default)
// 1 => skills & services section
// 2 => tracking section

import React, { useState, useEffect, Fragment, useMemo, useContext } from "react";
import { View, Text, ScrollView, FlatList, TouchableOpacity, I18nManager } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { ResourcesCard, VideoCard, EmptyList } from "../../Components/Cards";
import { CustomNavigation, Tab, ActivityIndicators } from "../../Components/Other";
import { Dropdown } from "../../Components/DropDown";
import { LearnFilterModal } from "../../Components/Modal";
import { SearchInput } from "../../Components/FormElements";
import { Service } from "../../../Service";
import { _favorite } from "../../../Helper";
import { AuthContext, I18n } from "../../../Navigator/router";
import Toast from 'react-native-toast-message';
import COLOUR from "../../../Theme/colors";

// upskill type data
const UP_SKILL_TYPES = ['courses', 'videos'];

// resources sub type data
const RESOURCES_SUB_TYPES = ['products', 'skills_services', 'tracking'];

export default function Learn(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation variables
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [resourceTypeVisible, setResourceTypeVisible] = useState(false);
    const [selectedTypeIndex, setSelectedTypeIndex] = useState(0);
    const [videosData, setVideosData] = useState([]);
    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [trainingData, setTrainingData] = useState([]);
    const [courseData, setCourseData] = useState([]);
    const [favoriteLoading, setFavoriteLoading] = useState(false);


    // filters
    const [filterData, setFilterData] = useState({});
    const [isFilterApplied, setIsFilterApplied] = useState(false);

    // course sub-types, filters and categories
    const [selectedCourseFilterId, setSelectedCourseFilterId] = useState(null);
    const [selectedCourseCategoryId, setSelectedCourseCategoryId] = useState(null);
    const [selectedCourseSubType, setSelectedCourseSubType] = useState(0);

    // quiz sub-types, filter and categories
    const [selectedQuizFilterId, setSelectedQuizFilterId] = useState(null);
    const [selectedQuizCategoryId, setSelectedQuizCategoryId] = useState(null);

    // videos sub-types, filter and categories
    const [selectedVideoFilterId, setSelectedVideoFilterId] = useState(null);
    const [selectedVideoCategoryId, setSelectedVideoCategoryId] = useState(null);
    const [selectedVideoSubType, setSelectedVideoSubType] = useState(0);

    useEffect(() => {
        if (isFocused) {
            if (Object.keys(filterData).length == 0) {
                _getFilterData();
            }

            let nav_params = props.route?.params;
            if (nav_params != undefined) {
                if (nav_params.tab != null) {
                    setSelectedTypeIndex(nav_params.tab);
                }
                navigation.setParams({ tab: null });    // removing the params
            }

            // tracking data
            if ((selectedTypeIndex == 0 && selectedCourseSubType == 2) || (selectedTypeIndex == 1 && selectedVideoSubType == 2)) {
                _trainingTracking();
            }

            if (selectedTypeIndex == 0 && selectedCourseSubType != 2) {               // course api's
                _getCourseData();
            } else if (selectedTypeIndex == 1 && selectedVideoSubType != 2) {        // videos api's
                _getVideosData();
            }

            // checking filter status on every selection
            _checkFilterStatus();
        }
    }, [isFocused, selectedTypeIndex, selectedCourseSubType, selectedVideoSubType, selectedCourseFilterId, selectedCourseCategoryId, selectedVideoFilterId, selectedVideoCategoryId]);

    // Function - handling dropdown
    const _handleDropdown = (status) => {
        setResourceTypeVisible(status);
    }

    // Function - handling dropdown
    const _selectUpSkillType = (type) => {
        if (type != null) {
            setSelectedTypeIndex(type);
        }
        _handleDropdown(false);
    }

    // Function - handling filter modal visibility
    const _handleFilterModal = (status) => {
        setFilterModalVisible(status);
    }

    // Function - checking for any filter applied in all 3 sections
    const _checkFilterStatus = () => {
        let status = false;
        if (selectedTypeIndex == 0) {
            if (selectedCourseFilterId != null || selectedCourseCategoryId != null) status = true;
        } else if (selectedTypeIndex == 1) {
            if (selectedQuizFilterId != null || selectedQuizCategoryId != null) status = true;
        } else {
            if (selectedVideoFilterId != null || selectedVideoCategoryId != null) status = true;
        }
        setIsFilterApplied(status);
    }

    // Function - handle filter selection 
    const _handleFilterSelection = (type, id) => {
        // based on selectedTypeIndex we need to update the filter_by and product_category
        // 0 => update course related values
        // 1 => update videos related values

        if (type == 1) {        // type 1 is filter_by
            selectedTypeIndex == 0 ? setSelectedCourseFilterId(id) : setSelectedVideoFilterId(id);
        } else {                // type 2 is product_category
            selectedTypeIndex == 0 ? setSelectedCourseCategoryId(id) : setSelectedVideoCategoryId(id);
        }
        setFilterModalVisible(false);
    }

    // handling resource sub type selection
    const _handleResourceSubType = (index) => {
        if (selectedTypeIndex == 0) {
            setSelectedCourseSubType(index);
        } else {
            setSelectedVideoSubType(index);
        }
    }

    // Function - handling resource card
    const _handleResourceCard = (id) => {
        navigation.navigate('course-details', { id: id });
    }

    // Function - handling video card
    const _handleVideoCard = (id) => {
        navigation.navigate('flash-video', { id: id });
    }

    // Function - handle search
    function _handleSearch() {
        navigation.navigate('search')
    }

    // Function - handle navigation
    function _handleNavigation(data) {
        navigation.navigate(data);
    }

    // Function - handle 
    function _handleMyPoints() {
        navigation.navigate('my-points');
    }

    // API Function - toggle favorite courses 
    async function _toggleFavorite(type, data, index) {
        setFavoriteLoading(true);
        let favourite_data = await _favorite((type == 1) ? data.course_id : data.snippet_video_id, (type == 1) ? "COURSE" : "VIDEO");
        if (favourite_data.status_code == 200) {
            if (type == 1) {
                let arr = [...courseData];
                arr[index].is_favourite = !data.is_favourite;
                setCourseData(arr);
                if (!data.is_favourite) {
                    Toast.show({ type: 'success', text1: I18n.t('course_removed_from_favorites') });
                } else {
                    Toast.show({ type: 'success', text1: I18n.t('course_added_to_favorites') });
                }
                setFavoriteLoading(false);
            } else {
                let arr = [...videosData];
                arr[index].is_favourite = !data.is_favourite;
                setVideosData(arr);
                if (!data.is_favourite) {
                    Toast.show({ type: 'success', text1: I18n.t('video_removed_from_favourites') });
                } else {
                    Toast.show({ type: 'success', text1: I18n.t('video_added_to_favourites') });
                }
                setFavoriteLoading(false);
            }
        } else {
            Toast.show({ type: 'failure', text1: favourite_data.message });
            setFavoriteLoading(false);
        }
    }

    // API Function - get filter data
    async function _getFilterData() {
        let get = true;
        let api = "training/filter-data";
        let params = null;

        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setFilterData(response.data);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    // API Function - get training tracking data
    async function _trainingTracking() {
        let get = true;
        let api = "training/tracking";
        let params = null;

        try {
            setScreenLoading(true);
            let response = await Service(get, api, params);

            if (response.status_code == 200) {
                setTrainingData(response.data);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setScreenLoading(false);
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    // API Function - get course data
    async function _getCourseData() {
        let get = false;
        let api = "training/course";
        let params = {
            type: selectedCourseSubType == 0 ? 1 : 2,      // type == 1 for products and 2 for skills
            filter_type: selectedCourseFilterId,
            category_id: selectedCourseCategoryId
        };

        try {
            setScreenLoading(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                setCourseData(response.data);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setScreenLoading(false);
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    // API - get videos data
    async function _getVideosData() {
        let get = false;
        let api = "training/videos";
        let params = {
            type: selectedVideoSubType == 0 ? 1 : 2,      // type == 1 for products and 2 for skills,
            filter_type: selectedVideoFilterId,
            category_id: selectedVideoCategoryId
        };

        try {
            setScreenLoading(true);
            let response = await Service(get, api, params);
            console.log(api, 'response training videos |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                setVideosData(response.data);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setScreenLoading(false);
        } catch (err) {
            console.log(api, 'catch error ', err);
        }
    }

    // Function - training tracking use memo 
    const TrainingTracking = (tt_props) = useMemo(() => {
        return MemoizedTrainingTracking;
    }, []);


    // INLINE COMPONENT - TRAINING TRACKING
    function MemoizedTrainingTracking(tt_props) {
        return (
            (tt_props.count != 0) && (
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    // disabled={tt_props.count <= 0}
                    onPress={() => _handleNavigation(tt_props.navigation)}
                    style={[Styles.row, Styles.alignItemsCenter, Styles.borderRadius16, Styles.backgroundColorSpringWood, Styles.paddingLeft8, Styles.paddingTop12, Styles.paddingBottom9, Styles.paddingRight16, Styles.marginBottom8]}>
                    <Icon name={tt_props.icon}
                        size={CONSTANTS.Width24}
                        color={COLORS.DARK_JUNGLE_GREEN} />

                    <View style={[Styles.flexOne, Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginLeft16]}>
                        <View >
                            <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorPurplyBlue]}>
                                {tt_props.title}
                            </Text>
                            <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorLogoRed, Styles.paddingTop4]}>
                                {tt_props.count}{' '}
                                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDavyGrey]}>
                                    {tt_props.status}
                                </Text>
                            </Text>
                        </View>
                        <Icon name={'arrow'}
                            size={CONSTANTS.Width16}
                            color={COLORS.DARK_JUNGLE_GREEN}
                            style={[!I18nManager.isRTL && [Styles.transForm180]]} />
                    </View>
                </TouchableOpacity>
            )
        );
    }

    // INLINE COMPONENT - common data for training tab in all sections
    function TrainingData() {
        return (
            <View>
                {
                    (trainingData.completed_course != 0 || trainingData.ongoing_course != 0 || trainingData.video_watched != 0 || trainingData.flash_quiz != 0) ?
                        <Fragment>
                            {/* complete course */}
                            <TrainingTracking icon={'book'}
                                title={I18n.t('noof_courses_completed')}
                                count={trainingData.completed_course}
                                status={I18n.t((trainingData.completed_course <= 1) ? 'course_completed' : 'courses_completed')}
                                navigation={'course-status'} />

                            {/* on going course */}
                            <TrainingTracking icon={'up-skill'}
                                title={I18n.t('on_going_courses')}
                                count={trainingData.ongoing_course}
                                status={I18n.t((trainingData.ongoing_course <= 1) ? 'course_in_progress' : 'courses_in_progress')}
                                navigation={'on-going-course-status'} />

                            {/* quiz complete */}
                            <TrainingTracking icon={'cup'}
                                title={I18n.t('quiz_completed')}
                                count={trainingData.completed_quiz}
                                status={I18n.t((trainingData.completed_quiz <= 1) ? 'quiz_played' : 'quizzes_played')}
                                navigation={'quiz-status'} />

                            {/* videos watched */}
                            <TrainingTracking icon={'video-watch'}
                                title={I18n.t('videos_watched_learn_card')}
                                count={trainingData.video_watched}
                                status={I18n.t((trainingData.video_watched <= 1) ? 'videos_watched' : 'videos_sc_watched')}
                                navigation={'video-watched-status'} />

                            {/* flash quiz */}
                            <TrainingTracking icon={'flash'}
                                title={I18n.t('flash_quiz_taken')}
                                count={trainingData.flash_quiz}
                                status={I18n.t((trainingData.flash_quiz <= 1) ? 'flash_quiz_played' : 'flash_quizzes_played')}
                                navigation={'flash-quiz-status'} />
                        </Fragment>
                        :
                        <EmptyList description={I18n.t('not_completed_course_videos')} />
                }
            </View>
        )
    }

    return (
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
                    edges={['top']}
                    forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}

            <CustomNavigation title={I18n.t('training')}
                back_navigation={false} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
         style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.backgroundColorNavyBlue, Styles.paddingTop2, Styles.paddingBottom2]}>
                    <View style={[Styles.width280]}>
                        <SearchInput type={2}
                            placeholder={'Search for resources'}
                            value={''}
                            editable={false}
                            onPress={_handleSearch} />
                    </View>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleFilterModal(true)}
                        style={[Styles.marginLeft8, Styles.padding8, Styles.borderRadius4, Styles.backgroundColorCromeYellow]}>
                        <Icon name={'filter'}
                            size={CONSTANTS.Width24}
                            color={COLORS.WHITE} />

                        {
                            isFilterApplied == true && (<View style={[Styles.heightWidth12, Styles.borderRadius12, Styles.backgroundColorLogoRed, Styles.position, Styles.right0]} />)
                        }
                    </TouchableOpacity>
                </View>

                <View style={[Styles.height62, Styles.backgroundColorNavyBlue]} />

                <View style={[Styles.flexOne, Styles.backgroundColorCultured, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, Styles.marginTopMinus32]}>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleDropdown(true)}
                        style={[Styles.row, Styles.alignItemsCenter, Styles.height32, Styles.paddingHorizontal16, Styles.backgroundColorDune, Styles.borderRadius4, Styles.alignSelfFlexStart, Styles.marginTop8, Styles.marginBottom16]}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorPorcelain]}>
                            {I18n.t(UP_SKILL_TYPES[selectedTypeIndex])}
                        </Text>
                        <Icon name={'arrow'}
                            size={CONSTANTS.Width14}
                            color={COLORS.WHITE}
                            style={[Styles.marginLeft8, Styles.transForm270]} />
                    </TouchableOpacity>

                    <Dropdown visible={resourceTypeVisible}
                        options={UP_SKILL_TYPES}
                        defaultIndex={selectedTypeIndex}
                        dropdownTextStyle={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight21, Styles.colorBoulder]}
                        dropdownTextHighlightStyle={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight21, Styles.colorDune]}
                        onSelect={_selectUpSkillType} />

                    {/* tabs only for course section */}
                    <View style={[Styles.row, Styles.alignContentCenter, Styles.spaceBetween, Styles.marginBottom24,]}>
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.flexWrap]}>
                            {
                                RESOURCES_SUB_TYPES.map((item, index) => {

                                    // checking active sub-tab for particular section
                                    let is_active = false;
                                    if (selectedTypeIndex == 0) {
                                        is_active = index == selectedCourseSubType;
                                    } else {
                                        is_active = index == selectedVideoSubType;
                                    }
                                    return (
                                        <Tab key={index}
                                            type={3}
                                            background_color={COLOUR.MAXIMUM_YELLOW_RED}
                                            item={I18n.t(item)}
                                            isActive={is_active}
                                            onPress={() => _handleResourceSubType(index)} />
                                    )
                                })
                            }
                        </View>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _handleMyPoints()}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLogoRed, Styles.paddingTop8]}>
                                {I18n.t('my_points')}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {
                        screenLoading == true ? (
                            <ActivityIndicators />
                        ) : (
                            (selectedTypeIndex == 0) ? (

                                // course section
                                (selectedCourseSubType == 2) ? <TrainingData /> : (
                                    <FlatList data={courseData}
                                        bounces={false}
                                        overScrollMode={'never'}
                                        keyboardShouldPersistTaps={'always'}
                                        numColumns={2}
                                        showsVerticalScrollIndicator={false}
                                        key={'_'}
                                        keyExtractor={(item, index) => `key_${index}`}
                                        ListEmptyComponent={() => (
                                            <EmptyList type={4} />
                                        )}
                                        renderItem={({ item, index }) => {
                                            return (
                                                <View style={[Styles.marginBottom18, index % 2 == 0 ? Styles.marginRight16 : null]}>
                                                    <ResourcesCard data={item}
                                                        id={index}
                                                        type={1}
                                                        favoriteDisable={favoriteLoading}
                                                        onPressFavorite={_toggleFavorite}
                                                        onPress={_handleResourceCard} />
                                                </View>
                                            )
                                        }} />
                                )
                            ) : (

                                // videos section
                                (selectedVideoSubType == 2) ? <TrainingData /> : (
                                    <FlatList data={videosData}
                                        bounces={false}
                                        overScrollMode={'never'}
                                        keyboardShouldPersistTaps={'always'}
                                        numColumns={1}
                                        showsVerticalScrollIndicator={false}
                                        key={'_-'}
                                        keyExtractor={(item, index) => `key_-${index}`}
                                        ListEmptyComponent={() => (
                                            <EmptyList type={4} />
                                        )}
                                        renderItem={({ item, index }) => {
                                            return (
                                                <View style={[Styles.marginBottom8]}>
                                                    <VideoCard data={item}
                                                        id={index}
                                                        type={1}
                                                        favoriteDisable={favoriteLoading}
                                                        onPressFavorite={_toggleFavorite}
                                                        onPress={_handleVideoCard} />
                                                </View>
                                            )
                                        }} />
                                )
                            )
                        )
                    }
                </View>
            </ScrollView>

            {/* filter modal */}
            {/* for filter modal all props varies based on the selectedTypeIndex value */}
            {/* for selectedTypeIndex = 0 we need to send course related filter data, filter id and category id */}
            {/* for selectedTypeIndex = 1 we need to send video related filter data, filter id and category id */}
            {
                (filterModalVisible == true) && (
                    <LearnFilterModal show={filterModalVisible}
                        data={selectedTypeIndex == 0 ? filterData['1'] : filterData['3']}
                        selectedFilterId={selectedTypeIndex == 0 ? selectedCourseFilterId : selectedVideoFilterId}
                        selectedCategoryId={selectedTypeIndex == 0 ? selectedCourseCategoryId : selectedVideoCategoryId}
                        onSelect={_handleFilterSelection}
                        onClose={_handleFilterModal} />
                )
            }
        </SafeAreaView>
    )
}