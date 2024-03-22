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
// 1 => quiz section
// 2 => videos section

// course section contains 3 sub-types which depends on selectedCourseSubType value
// 0 => products section  (default)
// 1 => skills & services section
// 2 => tracking section

import React, { useState, useEffect, Fragment, useMemo } from "react";
import { View, Text, StatusBar, ScrollView, FlatList, TouchableOpacity } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { QuizCard, ResourcesCard, VideoCard } from "../../Components/Cards";
import { CustomNavigation, Tab, ActivityIndicators } from "../../Components/Other";
import { Dropdown } from "../../Components/DropDown";
import { LearnFilterModal } from "../../Components/Modal";
import { SearchInput } from "../../Components/FormElements";
import { Service } from "../../../Service";

const UP_SKILL_TYPES = ['Courses', 'Quiz', 'Videos'];
const RESOURCES_SUB_TYPES = ['Products', 'Skills & Services', 'Tracking'];

export default function Learn(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variables
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [resourceTypeVisible, setResourceTypeVisible] = useState(false);
    const [selectedTypeIndex, setSelectedTypeIndex] = useState(0);
    const [selectedCourseSubType, setSelectedCourseSubType] = useState(0);
    const [quizData, setQuizData] = useState([]);
    const [videosData, setVideosData] = useState([]);
    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [trainingData, setTrainingData] = useState([]);
    const [courseData, setCourseData] = useState([]);
    
    // filters
    const [filterData, setFilterData] = useState({});
    const [isFilterApplied, setIsFilterApplied] = useState(false);

    // course filters and categories
    const [selectedCourseFilterId, setSelectedCourseFilterId] = useState(null);
    const [selectedCourseCategoryId, setSelectedCourseCategoryId] = useState(null);

    // quiz filter and categories
    const [selectedQuizFilterId, setSelectedQuizFilterId] = useState(null);
    const [selectedQuizCategoryId, setSelectedQuizCategoryId] = useState(null);

    // videos filter and categories
    const [selectedVideoFilterId, setSelectedVideoFilterId] = useState(null);
    const [selectedVideoCategoryId, setSelectedVideoCategoryId] = useState(null);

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

            if (selectedTypeIndex == 0) {               // course api's
                if (selectedCourseSubType == 2) {
                    _trainingTracking();
                } else {
                    _getCourseData();
                }
            } else if (selectedTypeIndex == 1) {        // quiz api's
                _getQuizData();
            } else if (selectedTypeIndex == 2) {        // videos api's
                _getVideosData();
            }

            // checking filter status on every selection
            _checkFilterStatus();
        }
    }, [isFocused, selectedTypeIndex, selectedCourseSubType, selectedCourseFilterId, selectedCourseCategoryId, selectedQuizFilterId, selectedQuizCategoryId, selectedVideoFilterId, selectedVideoCategoryId]);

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
        // 1 => update quiz related values
        // 2 => update videos related values

        if (type == 1) {        // type 1 is filter_by
            selectedTypeIndex == 0 ? setSelectedCourseFilterId(id) : selectedTypeIndex == 1 ? setSelectedQuizFilterId(id) : setSelectedVideoFilterId(id);
        } else {                // type 2 is product_category
            selectedTypeIndex == 0 ? setSelectedCourseCategoryId(id) : selectedTypeIndex == 1 ? setSelectedQuizCategoryId(id) : setSelectedVideoCategoryId(id);
        }
        setFilterModalVisible(false);
    }

    // handling resource sub type selection
    const _handleResourceSubType = (index) => {
        setSelectedCourseSubType(index);
    }

    // Function - handling resource card
    const _handleResourceCard = (id) => {
        navigation.navigate('course-details', { id: id });
    }

    // Function - handling video card
    const _handleVideoCard = (id) => {
        navigation.navigate('flash-video', { id: id });
    }

    // Function - handling play now
    const _handlePlay = (id) => {
        console.log('id |', id);
        navigation.navigate('quiz-summary', { id: id });
    }

    // Function - handle search
    function _handleSearch() {
        navigation.navigate('search');
    }

    // Function - handle navigation
    function _handleNavigation(data) {
        navigation.navigate(data);
    }

    // Function - handle 
    function _handleMyPoints() {
        navigation.navigate('my-points')
    }

    // API Function - get filter data
    async function _getFilterData() {
        let get = true;
        let api = "training/filter-data";
        let params = null;

        try {
            let response = await Service(get, api, params);
            // console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                setFilterData(response.data);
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
            console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                setTrainingData(response.data);
            }
            setScreenLoading(false);
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    // API Function - toggle favorite courses 
    async function _toggleFavorite(type, status, index, id) {
        let get = false;
        let api = "favourite/resource";
        let params = {
            id: id,
            type: (type == 1) ? "COURSE" : "VIDEO"
        };

        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                if (type == 1) {
                    let arr = [...courseData];
                    arr[index].is_favourite = status;
                    setCourseData(arr);
                } else {
                    let arr = [...videosData];
                    arr[index].is_favourite = status;
                    setVideosData(arr);
                }
            }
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
            }
            setScreenLoading(false);
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    // API - get quiz data
    async function _getQuizData() {
        let get = false;
        let api = "training/quiz";
        let params = {
            type: null,
            filter_type: selectedQuizFilterId,
            category_id: selectedQuizCategoryId
        };

        try {
            setScreenLoading(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                setQuizData(response.data);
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
            type: null,
            filter_type: selectedVideoFilterId,
            category_id: selectedVideoCategoryId
        };

        try {
            setScreenLoading(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                setVideosData(response.data);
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
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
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
                        style={[Styles.transForm180]} />
                </View>
            </TouchableOpacity>
        );
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorLogoBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}

            <CustomNavigation title={'Train yourself'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.backgroundColorPrimary, Styles.paddingTop2, Styles.paddingBottom2]}>
                    <View style={[Styles.width280]}>
                        <SearchInput type={2}
                            placeholder={'Search for courses, mcq quiz'}
                            value={''}
                            editable={false}
                            onPress={_handleSearch} />
                    </View>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleFilterModal(true)}
                        style={[Styles.marginLeft8, Styles.padding8, Styles.borderRadius32, Styles.backgroundColorGulfBlue]}>
                        <Icon name={'filter'}
                            size={CONSTANTS.Width24}
                            color={COLORS.WHITE} />

                        {
                            isFilterApplied == true && (<View style={[Styles.heightWidth12, Styles.borderRadius12, Styles.backgroundColorLogoRed, Styles.position, Styles.right0]} />)
                        }
                    </TouchableOpacity>
                </View>

                <View style={[Styles.height62, Styles.backgroundColorPrimary]} />

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, Styles.marginTopMinus32]}>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleDropdown(true)}
                        style={[Styles.row, Styles.alignItemsCenter, Styles.height32, Styles.paddingHorizontal16, Styles.backgroundColorDune, Styles.borderRadius24, Styles.alignSelfFlexStart, Styles.marginTop8, Styles.marginBottom16]}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorPorcelain]}>
                            {UP_SKILL_TYPES[selectedTypeIndex]}
                        </Text>
                        <Icon name={'drop-down-arrow'}
                            size={CONSTANTS.Width6}
                            color={COLORS.WHITE}
                            style={[Styles.marginLeft8]} />
                    </TouchableOpacity>

                    <Dropdown visible={resourceTypeVisible}
                        options={UP_SKILL_TYPES}
                        defaultIndex={selectedTypeIndex}
                        dropdownTextStyle={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight21, Styles.colorBoulder]}
                        dropdownTextHighlightStyle={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight21, Styles.colorDune]}
                        onSelect={_selectUpSkillType} />

                    {/* tabs only for course section */}
                    {
                        (selectedTypeIndex == 0) ? (
                            <View style={[Styles.row, Styles.alignContentCenter, Styles.spaceBetween, Styles.marginBottom24,]}>
                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.flexWrap]}>
                                    {
                                        RESOURCES_SUB_TYPES.map((item, index) => {
                                            return (
                                                <Tab key={index}
                                                    type={3}
                                                    item={item}
                                                    isActive={index == selectedCourseSubType}
                                                    onPress={() => _handleResourceSubType(index)} />
                                            )
                                        })
                                    }
                                </View>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _handleMyPoints()}>
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLogoRed, Styles.paddingTop8]}>
                                        My points
                                    </Text>
                                </TouchableOpacity>

                            </View>

                        ) : <View style={[Styles.marginBottom8]} />
                    }

                    {
                        screenLoading == true ? (
                            <ActivityIndicators />
                        ) : (
                            (selectedTypeIndex == 0) ? (
                                (selectedCourseSubType == 0 || selectedCourseSubType == 1) ? (
                                    <FlatList data={courseData}
                                        bounces={false}
                                        overScrollMode={'never'}
                                        keyboardShouldPersistTaps={'always'}
                                        numColumns={2}
                                        showsVerticalScrollIndicator={false}
                                        key={'_'}
                                        keyExtractor={(item, index) => `key_${index}`}
                                        ListEmptyComponent={() => (
                                            <Text style={[Styles.colorBlack, Styles.textAlignCenter]}>
                                                No data found...
                                            </Text>
                                        )}
                                        renderItem={({ item, index }) => {
                                            return (
                                                <View style={[Styles.marginBottom18, index % 2 == 0 ? Styles.marginRight16 : null]}>
                                                    <ResourcesCard data={item}
                                                        type={1}
                                                        onPressFavorite={() => _toggleFavorite(1, !item.is_favourite, index, item.course_id)}
                                                        onPress={_handleResourceCard} />
                                                </View>
                                            )
                                        }} />
                                ) : (
                                    <Fragment>
                                        {/* complete course */}
                                        {
                                            (trainingData.completed_course != 0) && (
                                                <TrainingTracking icon={'book'}
                                                    title={'No of course complete'}
                                                    count={trainingData.completed_course}
                                                    status={'courses completed'}
                                                    navigation={'course-status'} />
                                            )
                                        }

                                        {/* on going course */}
                                        {
                                            (trainingData.ongoing_course != 0) && (
                                                <TrainingTracking icon={'up-skill'}
                                                    title={'On going courses'}
                                                    count={trainingData.ongoing_course}
                                                    status={'course in progress '}
                                                    navigation={'on-going-course-status'} />
                                            )
                                        }

                                        {/* quiz complete */}
                                        {
                                            (trainingData.completed_quiz != 0) && (
                                                <TrainingTracking icon={'cup'}
                                                    title={'Quiz completed'}
                                                    count={trainingData.completed_quiz}
                                                    status={'quizzes played'}
                                                    navigation={'quiz-status'} />
                                            )
                                        }

                                        {/* videos watched */}
                                        {
                                            (trainingData.video_watched != 0) && (
                                                <TrainingTracking icon={'video-watch'}
                                                    title={'Videos watched'}
                                                    count={trainingData.video_watched}
                                                    status={'Videos watched'}
                                                    navigation={'video-watched-status'} />
                                            )
                                        }

                                        {/* flash quiz */}
                                        {
                                            (trainingData.flash_quiz != 0) && (
                                                <TrainingTracking icon={'flash'}
                                                    title={'Flash quiz taken'}
                                                    count={trainingData.flash_quiz}
                                                    status={'flash quizzes played'}
                                                    navigation={'flash-quiz-status'} />
                                            )
                                        }
                                    </Fragment>
                                )
                            ) : (selectedTypeIndex == 1) ? (
                                <FlatList data={quizData}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    keyboardShouldPersistTaps={'always'}
                                    numColumns={1}
                                    showsVerticalScrollIndicator={false}
                                    key={'-'}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    ListEmptyComponent={() => (
                                        <Text style={[Styles.colorBlack, Styles.textAlignCenter]}>
                                            No data found...
                                        </Text>
                                    )}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <View style={[Styles.marginBottom12]}>
                                                <QuizCard data={item}
                                                    onPlay={_handlePlay} />
                                            </View>
                                        )
                                    }} />
                            ) : (
                                <FlatList data={videosData}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    keyboardShouldPersistTaps={'always'}
                                    numColumns={1}
                                    showsVerticalScrollIndicator={false}
                                    key={'_-'}
                                    keyExtractor={(item, index) => `key_-${index}`}
                                    ListEmptyComponent={() => (
                                        <Text style={[Styles.colorBlack, Styles.textAlignCenter]}>
                                            No data found...
                                        </Text>
                                    )}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <View style={[Styles.marginBottom8]}>
                                                <VideoCard data={item}
                                                    type={1}
                                                    onPressFavorite={() => _toggleFavorite(2, !item.is_favourite, index, item.snippet_video_id)}
                                                    onPress={_handleVideoCard} />
                                            </View>
                                        )
                                    }} />
                            )
                        )
                    }
                </View>
            </ScrollView>

            {/* filter modal */}
            {/* for filter modal all props varies based on the selectedTypeIndex value */}
            {/* for selectedTypeIndex = 0 we need to send course related filter data, filter id and category id */}
            {/* for selectedTypeIndex = 1 we need to send quiz related filter data, filter id and category id */}
            {/* for selectedTypeIndex = 2 we need to send video related filter data, filter id and category id */}
            {
                (filterModalVisible == true) && (
                    <LearnFilterModal show={filterModalVisible}
                        data={selectedTypeIndex == 0 ? filterData['1'] : selectedTypeIndex == 1 ? filterData['2'] : filterData['3']}
                        selectedFilterId={selectedTypeIndex == 0 ? selectedCourseFilterId : selectedTypeIndex == 1 ? selectedQuizFilterId : selectedVideoFilterId}
                        selectedCategoryId={selectedTypeIndex == 0 ? selectedCourseCategoryId : selectedTypeIndex == 1 ? selectedQuizCategoryId : selectedVideoCategoryId}
                        onSelect={_handleFilterSelection}
                        onClose={_handleFilterModal} />
                )
            }
        </SafeAreaView>
    )
}