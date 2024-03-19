/**
 * File :learn.js
 * Description: learn screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useState, useEffect, Fragment, useMemo } from "react";
import { View, Text, StatusBar, ScrollView, FlatList, TouchableOpacity } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CouponCard, QuizCard, ResourcesCard, VideoCard } from "../../Components/Cards";
import { CustomNavigation, Tab, ActivityIndicators } from "../../Components/Other";
import { Dropdown } from "../../Components/DropDown";
import { LearnFilterModal } from "../../Components/Modal";
import { SearchInput } from "../../Components/FormElements";
import { Service } from "../../../Service";

const UP_SKILL_TYPES = [
    'Courses',
    'Quiz',
    'Videos'
];

const RESOURCES_SUB_TYPES = [
    'Products',
    'Skills & Services',
    'Tracking'
];

const RESOURCES_DATA = [
    {
        id: 1,
        title: 'Sales training: Practical sales techniques.',
        section: 14,
        hours: 4,
        image: require('../../../Assets/images/resources-1.png'),
        is_favourite: true,
    },
    {
        id: 2,
        title: 'Successful negotiation : Essential strategies & skills',
        section: 10,
        hours: 2,
        image: require('../../../Assets/images/resources-2.png'),
        is_favourite: false,
    },
    {
        id: 3,
        title: 'Sales training for high performing teams.',
        section: 14,
        hours: 4,
        image: require('../../../Assets/images/resources-3.png'),
        is_favourite: false,
    },
    {
        id: 4,
        title: 'professional selling: 3 steps to high-performance.',
        section: 14,
        hours: 4,
        image: require('../../../Assets/images/resources-1.png'),
        is_favourite: true,
    },
    {
        id: 5,
        title: 'professional selling: 3 steps to high-performance.',
        section: 14,
        hours: 4,
        image: require('../../../Assets/images/resources-1.png'),
        is_favourite: false,
    },
];

const VIDEOS_DATA = [
    {
        is_favourite: true,
    },
    {
        is_favourite: false,
    },
    {
        is_favourite: false,
    },
    {
        is_favourite: false,
    },
    {
        is_favourite: true,
    },
    {
        is_favourite: false,
    },
];

// training data
const TRAINING_DATA = [
    {
        id: 1,
        icon: 'book',
        title: 'No of course complete',
        count: 0,
        status: 'courses completed',
        navigation: 'course_status'
    },
    {
        id: 2,
        icon: 'up-skill',
        title: 'On going courses',
        count: 0,
        status: 'course in progress ',
        navigation: 'on_going_course_status'
    },
    {
        id: 3,
        icon: 'cup',
        title: 'Quiz completed',
        count: 0,
        status: 'quizzes played',
        navigation: 'quiz_status'
    },
    {
        id: 4,
        icon: 'video-watch',
        title: 'Videos watched',
        count: 0,
        status: 'Videos watched',
        navigation: 'video_watched_status'
    },
    {
        id: 5,
        icon: 'flash',
        title: 'Flash quiz taken',
        count: 0,
        status: 'flash quizzes played',
        navigation: 'flash_quiz_status'
    },
];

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
    const [selectedResourceSubType, setSelectedResourceSubType] = useState(0);
    const [resourceData, setResourceData] = useState(RESOURCES_DATA);
    const [quizData, setQuizData] = useState([]);
    const [videosData, setVideosData] = useState([]);
    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [trainingData, setTrainingData] = useState([]);
    const [filterData, setFilterData] = useState([]);
    const [courseData, setCourseData] = useState([]);
    const [courseType, setCourseType] = useState(1);
    const [selectedFilterData, setSelectedFilterData] = useState([1]);
    const [selectedCategoryData, setSelectedCategoryData] = useState([1]);

    // initial get data
    useEffect(() => {
        if (isFocused) {
            _getFilterData();
            let nav_params = props.route?.params;
            if (nav_params != undefined) {
                if (nav_params.tab != null) {
                    setSelectedTypeIndex(nav_params.tab);
                }
                navigation.setParams({ tab: null });    // removing the params
            }

            console.log('selectedTypeIndex |', selectedTypeIndex);
            if (selectedTypeIndex == 0) {
                _trainingTracking();
                _getCourseData(1);
            } else if (selectedTypeIndex == 1) {
                _getQuizData();
            } else if (selectedTypeIndex == 2) {
                _getVideosData();
            }
        }
    }, [isFocused, selectedTypeIndex]);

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

    // Function - handle filter selection 
    const _handleFilterSelection = (type, id, status) => {
        setFilterModalVisible(false);
        if (type == 1) {
            let filter_array = selectedFilterData;
            console.log('filter array data ::=>', filter_array);
            //selection of All 
            if (id == 1) {
                setSelectedFilterData([1]);
            }
            if (status == true) {
                filter_array.splice(filter_array.findIndex(item => item === id), 1);
                setSelectedFilterData(filter_array);
            } else {
                filter_array.push(id);
                filter_array.length == 3 ? setSelectedFilterData([1]) : setSelectedFilterData(filter_array);
            }


        } else {
            let category_array = selectedCategoryData;
            if (status == true) {
                category_array.splice(category_array.findIndex(item => item === id), 1)
            } else {
                category_array.push(id);
            }
            setSelectedCategoryData(category_array);
        }
    }

    // handling resource sub type selection
    const _handleResourceSubType = (index) => {
        console.log('type ::=>', index);
        setSelectedResourceSubType(index);
        if (index == 0 || index == 1) {
            setScreenLoading(true)
            _getCourseData(index + 1);
        }
    }

    // Function - handling resource card
    const _handleResourceCard = (id) => {
        navigation.navigate('course-details', { course_id: id });
    }

    // Function - handling video card
    const _handleVideoCard = (id) => {
        navigation.navigate('flash-video', { id: id });
    }

    // Function - handling play now
    const _handlePlay = (id) => {
        console.log('id |', id);
        // navigation.navigate('quiz');
        navigation.navigate('quiz-summary', {
            id: id
        });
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
            if (response.status_code == 200) {
                setFilterData(response.data);
                console.log('filter data response ::=>', response.data);
            } else {
                console.log('api error');
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    // API Function - get course data
    async function _getCourseData(course_type) {
        let get = false;
        let api = "training/course";
        let params = {
            type: course_type
        };
        console.log('course data ::=>', params);
        try {

            let response = await Service(get, api, params);
            console.log('course data ::=>', response.data);
            if (response.status_code == 200) {
                setCourseData(response.data);
            } else {
                console.log('api error');
            };
            setScreenLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setScreenLoading(false);
        }
    }

    // API Function - get training tracking data
    async function _trainingTracking() {
        let get = true;
        let api = "training/tracking";
        let token = null;
        let params = null;
        try {
            let response = await Service(get, api, params, token);
            if (response.status_code == 200) {
                setTrainingData(response.data);
            } else {
                console.log('api error');
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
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
            console.log('favorite resource response ::=>', response);
            if (response.status_code == 200) {
                let arr = [...courseData];
                arr[index].is_favourite = status;
                setCourseData(arr);
            } else {
                console.log('api error');
            };
            setScreenLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setScreenLoading(false);
        }
    }

    // API - get quiz data
    async function _getQuizData() {
        let get = true;
        let api = "training/quiz";
        let params = null;

        try {
            setScreenLoading(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                setQuizData(response.data);
            }
            setScreenLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setScreenLoading(false);
        }
    }

    // API - get videos data
    async function _getVideosData() {
        let get = true;
        let api = "training/videos/get";
        let params = null;

        try {
            setScreenLoading(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                setVideosData(response.data);
            }
            setScreenLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setScreenLoading(false);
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
                onPress={() => { _handleNavigation(tt_props.navigation) }}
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
                                                    isActive={index == selectedResourceSubType}
                                                    // chipStyle={index == selectedResourceSubType == false && [{ paddingHorizontal: 0 }]}
                                                    onPress={() => _handleResourceSubType(index)} />
                                            )
                                        })
                                    }
                                </View>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={_handleMyPoints}>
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

                            (selectedTypeIndex == 0) ?
                                <Fragment>
                                    {
                                        (selectedResourceSubType == 0 || selectedResourceSubType == 1) ?
                                            <Fragment>
                                                <FlatList data={courseData}
                                                    bounces={false}
                                                    overScrollMode={'never'}
                                                    keyboardShouldPersistTaps={'always'}
                                                    numColumns={2}
                                                    showsVerticalScrollIndicator={false}
                                                    key={'_'}
                                                    keyExtractor={(item, index) => `key_${index}`}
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
                                            </Fragment>
                                            :
                                            // training tracking component 
                                            <Fragment>
                                                {/* complete course */}
                                                {
                                                    (trainingData.completed_course != 0) && (
                                                        <TrainingTracking
                                                            icon={'book'}
                                                            title={'No of course complete'}
                                                            count={trainingData.completed_course}
                                                            status={'courses completed'}
                                                            navigation={'course_status'} />

                                                    )
                                                }

                                                {/* on going course */}
                                                {
                                                    (trainingData.ongoing_course != 0) && (
                                                        <TrainingTracking
                                                            icon={'up-skill'}
                                                            title={'On going courses'}
                                                            count={trainingData.ongoing_course}
                                                            status={'course in progress '}
                                                            navigation={'on_going_course_status'} />
                                                    )
                                                }

                                                {/* quiz complete */}
                                                {
                                                    (trainingData.completed_quiz != 0) && (
                                                        <TrainingTracking
                                                            icon={'cup'}
                                                            title={'Quiz completed'}
                                                            count={trainingData.completed_quiz}
                                                            status={'quizzes played'}
                                                            navigation={'quiz_status'} />
                                                    )

                                                }

                                                {/* video watched */}
                                                {
                                                    (trainingData.video_watched != 0) && (
                                                        <TrainingTracking
                                                            icon={'video-watch'}
                                                            title={'Videos watched'}
                                                            count={trainingData.video_watched}
                                                            status={'Videos watched'}
                                                            navigation={'video_watched_status'} />
                                                    )

                                                }

                                                {/* flash quiz */}
                                                {
                                                    (trainingData.flash_quiz != 0) && (
                                                        <TrainingTracking
                                                            icon={'flash'}
                                                            title={'Flash quiz taken'}
                                                            count={trainingData.flash_quiz}
                                                            status={'flash quizzes played'}
                                                            navigation={'flash_quiz_status'} />
                                                    )
                                                }
                                            </Fragment>
                                    }
                                </Fragment>
                                : (selectedTypeIndex == 1) ? (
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
                                        renderItem={({ item, index }) => {
                                            return (
                                                <View style={[Styles.marginBottom8]}>
                                                    <VideoCard data={item}
                                                        type={1}
                                                        onPressFavorite={() => _toggleFavorite(2, !item.is_favourite, index)}
                                                        onPress={_handleVideoCard} />
                                                </View>
                                            )
                                        }} />
                                )
                        )
                    }

                </View>
            </ScrollView>

            {
                (filterModalVisible == true) && (
                    <LearnFilterModal
                        data={filterData}
                        show={filterModalVisible}
                        selectFilterItem={selectedFilterData}
                        selectCategoryItem={selectedCategoryData}
                        onSelect={_handleFilterSelection}
                        onClose={_handleFilterModal} />
                )
            }
        </SafeAreaView>
    )
}