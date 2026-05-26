/**
 * File :course-detail.js
 * Description: Course details screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-collapsible, react-native-orientation-locker, react-native-circular-progress, 
 *               rn-fetch-blob, react-native-circular-progress,react-native-toast-message
 * Version:1.1
 */

import React, { useState, useEffect, useRef, useContext, Fragment } from "react";
import { View, Text, ScrollView, FlatList, TouchableOpacity, Platform, BackHandler, Share, ActivityIndicator, TextInput, KeyboardAvoidingView, Keyboard, Image, I18nManager } from "react-native";
import Accordion from 'react-native-collapsible/Accordion';
import Orientation from 'react-native-orientation-locker';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { check, PERMISSIONS, request } from 'react-native-permissions';
import RNFetchBlob from 'react-native-blob-util';
import SystemNavigationBar from 'react-native-system-navigation-bar';
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Service } from "../../../Service";
import Toast from 'react-native-toast-message';
import { useIsFocused, useNavigation } from '@react-navigation/native';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation, Tab, Chip } from "../../Components/Other";
import { ProgressBar, ActivityIndicators } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";
import { CustomVideoPlayer } from "../../Components/Video";
import { EmptyList, ProductCard, QuizCard } from "../../Components/Cards";
import { _favorite } from "../../../Helper";
import { HtmlParsers } from "../Other";
import { AuthContext, I18n } from "../../../Navigator/router";
import COLOUR from "../../../Theme/colors";

// section data
const SECTION_DATA = [
    {
        icon: 'jotun-news',
        title: 'notes'
    },
    {
        icon: 'notifications',
        title: 'announcements'
    }
];

// course info sub type data
const COURSE_INFO_SUB_TYPES = ['Resources', 'Products', 'Downloads', 'More'];

export default function CourseDetails(props) {

    // navigation variable
    const navigation = useNavigation();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();
    const isFocused = useIsFocused();

    // reference declarations
    const module_ref = useRef(0);
    const videoPlayerRef = useRef(null);
    const circularProgressBarAnimationRef = useRef();
    const scrollRef = useRef();
    const notesRef = useRef();
    const videoTimerRef = useRef(0);
    const enrollIdRef = useRef(0);
    const lastVideoRef = useRef(true);
    const endRef = useRef(false);

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [noteSaveLoader, setNoteSaveLoader] = useState(false);
    const [noteDeleteLoader, setNoteDeleteLoader] = useState(false);
    const [isFavourite, setIsFavourite] = useState(false);
    const [fullScreenEnabled, setFullScreenEnabled] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [activeSection, setActiveSection] = useState([]);
    const [showCourseInfo, setShowCourseInfo] = useState([]);
    const [courseDetailData, setCourseDetailData] = useState({});
    const [noteData, setNoteData] = useState([]);
    const [modules, setModules] = useState([]);
    const [courseId, setCourseId] = useState(props.route.params.id);
    const [courseInfoSubTypeIndex, setCourseInfoSubTypeIndex] = useState(0);
    const [moduleIndex, setModuleIndex] = useState(0);
    const [modulesLoaders, setModulesLoaders] = useState([]);
    const [downloadsLoaders, setDownloadsLoaders] = useState([]);
    const [update, setUpdate] = useState(new Date());
    const [viewSeconds, setViewSeconds] = useState(0);
    // const [quizData, setQuizData] = useState([]);
    const [favoriteLoading, setFavoriteLoading] = useState(false);


    // notes section useState variables
    const [notesValue, setNotesValue] = useState('');
    const [noteError, setNoteError] = useState('');

    useEffect(() => {
        if (isFocused) {
            _enrollCourse();
        }
    }, [isFocused]);

    // initial get course data
    useEffect(() => {
        if (!isFocused && modules.length != 0 && modules[module_ref.current].resource_type == 'VIDEO') {
            _handleVideoProgress(false);
        } else {
            _getCourseDetail(props.route.params.id);
            setCourseId(props.route.params.id);
        }
        // console.log("isFocused :;=>", isFocused);
    }, [isFocused]);

    useEffect(() => {
        SystemNavigationBar.navigationShow();
        if (fullScreenEnabled == true) {
            Orientation.lockToLandscape();
            SystemNavigationBar.navigationHide();
        } else {
            if (videoPlayerRef.current != null && videoPlayerRef.current != undefined) {
                videoPlayerRef.current.state.isFullscreen = false;

            }
            Orientation.lockToPortrait();
            SystemNavigationBar.navigationShow();
        }

    }, [fullScreenEnabled]);

    useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            if (videoPlayerRef.current != null && videoPlayerRef.current != undefined) {
                videoPlayerRef.current.state.isFullscreen = false;
            }
            setFullScreenEnabled(false);
            return fullScreenEnabled;
        });
        return () => backHandler.remove();
    }, [fullScreenEnabled]);


    // clear note error
    useEffect(() => {
        setNoteError('');
    }, [notesValue]);


    // Function - handling course share
    const _shareCourse = async () => {
        await Share.share({
            message: 'course name will be here'
        });
    }

    // handling accordion header
    const _handleAccordionHeader = (index, is_active, type) => {
        if (type == 1) {
            if (is_active == true) {
                setShowCourseInfo([]);
            } else {
                setShowCourseInfo([index]);
            }
        } else {
            if (is_active == true) {
                setActiveSection([]);
            } else {
                setActiveSection([index]);
            }
        }
    }

    // handling accordion
    const _updateAccordion = (section) => {
        setActiveSection(section);
    }

    // handle course info
    const _handleCourseInfo = (section) => {
        setShowCourseInfo(section)
    }

    // Function - scrolling to video player
    const _scrollToVideoPlayer = () => {
        scrollRef.current.scrollTo({ x: 0, y: 190, animated: true });
    }

    // Function - handling video
    // const _handleVideo = (index) => {
    //     setModuleIndex(index);
    //     module_ref.current = index;
    //     // videoPlayerRef.current.seekTo(0);
    //     _scrollToVideoPlayer();
    //     setIsPaused(false);
    // }

    const _handleVideo = (index) => {
        if (!CanAccessModule(index)) return;

        setModuleIndex(index);
        module_ref.current = index;
        _scrollToVideoPlayer();
        setIsPaused(false);
    };

    // Function - handle doc
    const _handleDoc = (data, index) => {

        if (!CanAccessModule(index)) return;

        if (enrollIdRef.current == 0) {
            _enrollCourse(data);
        } else {
            _viewResource(data.resource_id);
        }

        navigation.navigate('webviews', {
            url: data.resource_url,
            resourceType: data.resource_type
        });
    }

    // Function - permission check
    const _checkPermission = async () => {
        let permission_check = await check(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);
        if (permission_check == 'granted' || permission_check == 'unavailable') {
            return true;
        } else if (permission_check == 'denied' || permission_check == 'blocked' || permission_check == 'limited') {
            return _requestPermission();
        }
    }

    // Function - request permission
    const _requestPermission = async () => {
        let permission_request = await request(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);
        if (permission_request == 'granted' || permission_request == 'unavailable') {
            return true;
        } else {
            return false;
        }
    }

    // Function - handling loaders of downloads and resources
    const _updateLoader = (type, index, status) => {
        if (type == 1) {
            let arr = modulesLoaders;
            arr[index] = status;
            setModulesLoaders(arr);
        } else {
            let arr = downloadsLoaders;
            arr[index] = status;
            setDownloadsLoaders(arr);
        }
        setUpdate(new Date());
    }

    // Function - saving the notes
    const _handleSaveNote = () => {
        let valid = _validate();
        if (valid == true) {
            Keyboard.dismiss();
            setNoteSaveLoader(true);
            notesRef.current.blur();
            _saveNotes();
        };
    }

    //  Function - validate input field
    function _validate() {
        if (notesValue.length == 0) {
            notesRef.current.focus();
            setNoteError(I18n.t('note_empty_error'));
            return false;
        }
        return true;
    };

    // Function -
    const _handleTabSelection = (id) => {
        scrollRef.current.scrollTo({ x: 0, y: 550, animated: true });
        setCourseInfoSubTypeIndex(id);
    }

    // Function - handling play now
    // const _handlePlay = (id) => {
    //     // navigation.navigate('quiz-summary', { id: id });
    //     if (quizData?.is_completed == true) {
    //         navigation.navigate('quiz', {
    //             id: id,
    //             total_points: quizData.points
    //         });
    //     } else {
    //         navigation.navigate('quiz-summary', { id: id });
    //     }
    // }


    const _handlePlay = (moduleIndex) => {
        console.log('moduleIndex::', moduleIndex);

        const module = modules[moduleIndex];

        if (!module?.quiz) return;

        if (!module.is_quiz_unlocked) {
            Toast.show({
                type: 'info',
                text1: `Complete "${module.name}" to unlock this quiz`
            });
            return;
        }

        if (module.is_completed == true) {
            navigation.navigate('quiz', {
                id: module.quiz.id,
                total_points: module.quiz.points
            });
        } else {
            navigation.navigate('quiz-summary', {
                id: module.quiz.id
            });
        }
    };


    // Function - downloading docs
    const _downloadDocs = async (index, type) => {
        // type = 1 :- for downloads of resource tab
        // type = 2 :- for downloads of downloads tab

        if (Platform.OS == 'android') {
            let os_version = Platform.constants['Release'];
            if (os_version < 13) {
                let is_permission_enabled = await _checkPermission();
                if (is_permission_enabled == false) {
                    return;
                }
            }
        }
        _updateLoader(type, index, true);
        const { config, fs } = RNFetchBlob;
        let file_url = type == 1 ? modules[index].resource_url : courseDetailData.downloads[index].download_url;
        let fileName = file_url.substring(file_url.lastIndexOf('/') + 1, file_url.length).split('?')[0].trim();     //get file name from link
        let RootDir = fs.dirs.DownloadDir;  //assigns rootdir to downloads folder
        let options = {
            fileCache: true,
            addAndroidDownloads: {
                path: RootDir + '/' + fileName,     //sets file name into downloads folder
                description: 'Downloading file',
                notification: true,
                useDownloadManager: true,
            },
            path: RNFetchBlob.fs.dirs.DocumentDir + '/' + fileName,
        };
        config(options)
            .fetch('GET', file_url)
            .then((res) => {
                if (Platform.OS === 'ios') {
                    RNFetchBlob.ios.openDocument(res.data);
                    _updateDownloadStatus(index, type);
                    setTimeout(() => {
                        _updateLoader(type, index, false);
                    }, 1000);
                } else {
                    _updateDownloadStatus(index, type);
                    setTimeout(() => {
                        _updateLoader(type, index, false);
                    }, 1000);
                }
            })
            .catch((err) => {
                setTimeout(() => {
                    _updateLoader(type, index, false);
                }, 1000);
            });
    }

    // Function - to seek to the progress
    const _handleSeek = (progress) => {
        if (progress != undefined && modules[module_ref.current]?.resource_type != 'DOC' && modules[module_ref.current]?.resource_type != undefined) {
            videoPlayerRef.current.seekTo(progress);
        }
    }

    // Function - handle video back
    const _handleVideoBack = () => {
        setFullScreenEnabled(false);
        setIsPaused(false);
    }

    const GetPlayableModuleIndex = (modules) => {
        console.log(':modules:==>', modules);

        for (let i = 0; i < modules.length; i++) {
            const current = modules[i];
            console.log('current:', current);

            // First module is always playable
            if (i === 0) return 0;

            const prev = modules[i - 1];

            // If previous module has quiz and it's NOT completed → STOP
            if (prev.quiz && prev.is_quiz_completed === false) {
                return i - 1;
            }
        }

        // All quizzes completed → last module
        return modules.length - 1;
    };

    //Function to access each module 
    const CanAccessModule = (index) => {
        // First module is always accessible
        if (index === 0) return true;

        const prevModule = modules[index - 1];

        // If previous module has quiz and quiz not completed → block
        if (prevModule?.quiz && prevModule.is_quiz_completed === false) {

            const moduleName =
                prevModule?.title ||
                prevModule?.module_name ||
                `Module ${index}`;

            Toast.show({
                type: 'info',
                text1: `Please complete the quiz for "${moduleName}" to continue`
            });

            return false;
        }

        return true;
    };

    // API - update the download status of a resource
    const _updateDownloadStatus = async (index, type) => {
        let resource_id = type == 1 ? modules[index].resource_id : courseDetailData.downloads[index].download_id
        let get = false;
        let api = "training/course/download-resource";
        let params = {
            enrolled_id: enrollIdRef.current,
            resource_id: resource_id,
            is_general: type == 1 ? false : true,
        };

        try {
            let response = await Service(get, api, params);
            // console.log(api, ' response|', { params }, JSON.stringify(response));
            if (response.status_code == 200) {

                let temp_data = courseDetailData;

                if (type == 1) {        // updating the download status in the modules tab
                    temp_data.modules[index].is_downloaded = true;
                } else {                // updating the download status in the downloads tab
                    temp_data.downloads[index].is_downloaded = true;
                }

                setCourseDetailData(temp_data);

            } else {
                Toast.show({ type: 'error', text1: response.message });
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // API Function - get course detail data
    async function _getCourseDetail(id) {
        let get = false;
        let api = "training/course-detail";
        let params = {
            id: id
        };
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response.data));
            if (response.status_code == 200) {
                let data = response.data;
                console.log('data::==>>', data);

                setCourseDetailData(data);
                setNoteData(data.notes);
                // setQuizData(data.quiz);
                enrollIdRef.current = data.enrolled_id;
                if (data.course_type_id == 2) {
                    setCourseInfoSubTypeIndex(1);
                    if (data.is_completed == false) {
                        _enrollCourse(data);
                        module_ref.current = 0;
                    }
                }

                if (data.modules.length > 0) {
                    let modules_list = data.modules;
                    setModules(modules_list);

                    // let module_index = 0;

                    // if (data.progress.remaining_modules != 0) {
                    // module_index = modules_list.findIndex((item) => item.is_watched == false);
                    const module_index = GetPlayableModuleIndex(modules_list);

                    setModuleIndex(module_index);
                    module_ref.current = module_index;
                    // }
                    if (module_index != -1) {
                        setModuleIndex(module_index);
                        module_ref.current = module_index;
                        // if (item.resource_type == 'DOC') {
                        if (modules_list[module_index].resource_type == 'VIDEO') {
                            setTimeout(() => {
                                if (modules_list[module_index].is_watched == false) {
                                    _handleSeek(modules_list[module_index].progress_in_seconds);
                                    videoPlayerRef?.current?.seekTo(modules_list[module_index].progress_in_seconds);
                                    setViewSeconds(modules_list[module_index].progress_in_seconds);
                                } else {
                                    _handleSeek(0);
                                    videoPlayerRef?.current?.seekTo(0);
                                    setViewSeconds(0);
                                }
                                // videoPlayerRef?.current?.updateSeek(modules_list[module_index].progress_in_seconds);
                            }, 100);
                        }
                    }
                    setModulesLoaders(modules_list.map((item) => false));       // individual loaders for downloading functionality of modules tab
                }

                setDownloadsLoaders(data.downloads.map((item) => false));   // individual loaders for downloading functionality of downloads tab

                if (response.data.is_favorite == true) {
                    setIsFavourite(true);
                } else {
                    setIsFavourite(false);
                }
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
                Toast.show({ type: 'failure', text1: response.message });
            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    function _getNextItem(updated_data) {
        let modules_list = updated_data.modules;
        setViewSeconds(0); // make next video timer 0
        // let modules_list = response.data.modules.filter((item) => item.resource_type == 'VIDEO');
        if (modules_list.length - 1 != module_ref.current) {
            lastVideoRef.current = false;
            let next_index = module_ref.current;
            next_index = next_index + 1;

            setModuleIndex(next_index);
            module_ref.current = next_index;

            console.log('modules_list[next_index].resource_type ', modules_list[next_index].resource_type);

            if (modules_list[next_index].resource_type == 'VIDEO') {
                setTimeout(() => {
                    _handleSeek(0);
                    setIsPaused(false);
                    console.log('this is  setIsPaused  2');
                }, 10);
            } else {
                setFullScreenEnabled(false);
            }
        } else {
            // for pause last video
            module_ref.current = 0;
            if (modules_list[0].resource_type == 'VIDEO') {
                lastVideoRef.current = true;
                _handleSeek(0);
                setIsPaused(true);
            }
        }
        setModules(modules_list);
        let selected_course_data = { ...courseDetailData };
        selected_course_data.progress = updated_data.progress;
        setCourseDetailData({ ...selected_course_data });
    }

    // API - Update video progress
    async function _handleVideoProgress(status) {
        let get = false;
        let api = "training/course/update-progress";
        let params = {
            course_id: courseDetailData.course_id,
            enrolled_id: enrollIdRef.current,
            video_id: modules[module_ref.current].resource_id,
            progress: Math.round(videoTimerRef.current),
            is_completed: status
        };

        try {
            let response = await Service(get, api, params);
            console.log(api, 'response', JSON.stringify(response), params);
            if (response.status_code == 200) {
                setIsPaused(true);
                if (status == true) {
                    _getNextItem(response.data);
                } else {
                    setIsPaused(true);
                }
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // API - handling favourite
    async function _handleFavorite() {
        setFavoriteLoading(true);
        let favourite_data = await _favorite(courseId, "COURSE");
        if (favourite_data.status_code == 200) {
            if (isFavourite) {
                Toast.show({ type: 'success', text1: I18n.t('course_removed_from_favorites') });
            } else {
                Toast.show({ type: 'success', text1: I18n.t('course_added_to_favorites') });
            }
            setIsFavourite(!isFavourite);
            setFavoriteLoading(false);
        } else {
            Toast.show({ type: 'failure', text1: favourite_data.message });
            setFavoriteLoading(false);
        }

    }

    // API - handle download resource
    async function _saveNotes() {
        let get = false;
        let api = "training/course/save-notes";
        let params = {
            enrolled_id: enrollIdRef.current,
            note: notesValue
        }

        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                _getCourseDetail(props.route.params.id); // for getting course note data
                Toast.show({ type: 'success', text1: I18n.t('note_saved_success') });
                setNotesValue('');
            } else if (response.status_code == 401) {
                signOut();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
            setNoteSaveLoader(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
            setNoteSaveLoader(false);
        }
    }

    // API - remove save note
    async function _removeSaveNote(index, id) {
        let get = false;
        let api = "training/course/remove-notes";
        let params = {
            enrolled_id: enrollIdRef.current,
            note_id: id
        }
        try {
            setNoteDeleteLoader(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', params, response);
            if (response.status_code == 200) {
                let arr = [...noteData];
                arr.splice(index, 1);
                setNoteData(arr);
                Toast.show({ type: 'success', text1: I18n.t('note_remove_success') });
            } else if (response.status_code == 401) {
                signOut();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
            setNoteDeleteLoader(false);
        } catch (error) {
            setNoteDeleteLoader(false);
            console.log(api, 'catch error |', error);
        }
    }

    // API - update progress of a resource (PPT or DOC)
    async function _viewResource(resource_id) {
        let get = false;
        let api = "training/course/view-resource";
        let params = {
            enrollment_id: enrollIdRef.current,
            resource_id: resource_id
        };

        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', params, response.status_code);
            if (response.status_code == 200) {
                _getCourseDetail(props.route.params.id);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // API - update progress of a resource (PPT or DOC)
    async function _enrollCourse(course_data = null) {
        let get = false;
        let api = "training/course/enroll";
        let params = {
            course_id: courseId
        };
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response =>', response, params);

            if (response.status_code == 200) {
                enrollIdRef.current = response.data.enroll_id;
                if (course_data != null && course_data.course_type_id == 2) {
                    _viewResource(course_data.modules.resource_id);
                } else if (course_data != null) {
                    _viewResource(course_data.resource_id);
                }
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // INLINE COMPONENT - accordion header
    const RenderHeader = React.useCallback((section, index, is_active, type) => {
        return (
            <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, (type == 1) ? [Styles.padding16, Styles.backgroundColorCultured, (is_active) ? [Styles.borderTopRightRadius8, Styles.borderTopLeftRadius8] : Styles.borderRadius8] : (type == 1 && is_active == false) ? [Styles.borderRadius8] : [Styles.paddingVertical8]]}
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleAccordionHeader(index, is_active, type)}>
                <View style={[Styles.row, Styles.alignItemsCenter]}>
                    {
                        (type != 1) && (
                            <Icon name={section.icon}
                                size={CONSTANTS.Width16}
                                color={COLORS.BALTIC_SEA_DARK}
                                style={[Styles.marginRight8]} />
                        )
                    }
                    <Text style={[Styles.notoSansRegular, Styles.colorDarkJungleGreen, Styles.lineHeight16, (type == 1) ? [Styles.fontSize12] : Styles.fontSize14]}>
                        {(type == 1) ? 'Course Information' : I18n.t(section.title)}
                    </Text>
                </View>
                <Icon name={'arrow'}
                    size={(type == 1) ? CONSTANTS.Width24 : CONSTANTS.Width16}
                    color={COLORS.BALTIC_SEA_DARK}
                    style={[is_active ? Styles.transForm90 : Styles.transForm270]} />
            </TouchableOpacity>
        )
    }, []);


    // INLINE COMPONENT - announcements section in accordion
    function AnnouncementsSection() {
        return (
            <View style={[Styles.paddingVertical16, Styles.paddingLeft20]}>
                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignLeft]}>
                    {courseDetailData.announcement != null ? courseDetailData.announcement : I18n.t('no_announcements')}
                </Text>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, (screenLoading) ? Styles.backgroundColorWhite : (fullScreenEnabled) ? Styles.backgroundColorBlack : Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'}
                hidden={fullScreenEnabled} />

            {
                (screenLoading) ?
                    // page loader
                    <ActivityIndicators />
                    :
                    <View style={[Styles.flexOne]}>
                        {   // hide the ui above the video player when full screen is enabled
                            !fullScreenEnabled &&
                            <CustomNavigation title={I18n.t('course_details')} back_navigation={true} />
                        }

                        <KeyboardAvoidingView behavior={Platform.OS == 'ios' ? 'padding' : null}
                            style={[Styles.flexOne]}>
                            <ScrollView showsVerticalScrollIndicator={false}
                                bounces={false}
                                ref={scrollRef}
                                scrollEnabled={!fullScreenEnabled}
                                keyboardShouldPersistTaps={'always'}
                                style={[Styles.flexOne]}
                                contentContainerStyle={[Styles.flexGrowOne]}
                                overScrollMode={'never'}>

                                {

                                    // ------------------------------------ course info and progress section ------------------------------------
                                    !fullScreenEnabled && (
                                        <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginTop14, Styles.marginBottom4]}>
                                                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorWhite]}>
                                                    {courseDetailData.name}
                                                </Text>

                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    disabled={favoriteLoading}
                                                    onPress={() => _handleFavorite()}>
                                                    <Icon name={isFavourite == true ? 'favorites-fill' : 'favorites'}
                                                        size={CONSTANTS.Width16}
                                                        color={isFavourite == true ? COLORS.LOGO_YELLOW : COLORS.WHITE} />
                                                </TouchableOpacity>
                                            </View>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorWhite, Styles.textAlignLeft]}>
                                                {courseDetailData.description}
                                            </Text>

                                            <View style={[Styles.padding12, Styles.borderRadius22, Styles.backgroundColorMaastrichtBlue, Styles.marginTop16, { marginBottom: 16 }]}>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorWhite]}>
                                                    {I18n.t('course_progress')}
                                                </Text>

                                                <View style={[Styles.marginTop20, Styles.alignItemsCenter, Styles.row, Styles.marginBottom8]}>
                                                    <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>
                                                        {I18nManager.isRTL ? courseDetailData?.progress?.percentage.split('').reverse().join('') : courseDetailData?.progress?.percentage}
                                                    </Text>
                                                    <View style={[Styles.marginLeft4]}>
                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorWhite]}>
                                                            {I18n.t('percentage_completed')}
                                                        </Text>
                                                    </View>
                                                </View>

                                                {/* progress bar */}
                                                <ProgressBar progress={(courseDetailData.progress.total_modules - courseDetailData.progress.remaining_modules) / courseDetailData.progress.total_modules}
                                                    selectedColor={COLORS.CHROME_YELLOW}
                                                    unSelectedColor={COLORS.BANANA_MAINA} />

                                                {/* show remaining module count  */}
                                                {
                                                    courseDetailData.progress.remaining_modules != 0 &&
                                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                                                        <AnimatedCircularProgress ref={circularProgressBarAnimationRef}
                                                            rotation={0}
                                                            size={12}
                                                            width={3}
                                                            fill={((courseDetailData.progress.total_modules - courseDetailData.progress.remaining_modules) / courseDetailData.progress.total_modules) * 100}
                                                            tintColor={COLORS.BANANA_MAINA}
                                                            duration={1000}
                                                            backgroundColor={COLORS.CHROME_YELLOW}
                                                            style={Styles.marginRight8} />
                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorWhite]}>
                                                            {courseDetailData.progress.remaining_modules} {(courseDetailData.progress.remaining_modules == 1) ? 'resource remaining':'resources remaining'}
                                                        </Text>
                                                    </View>
                                                }
                                            </View>
                                            <View style={[Styles.height56, Styles.backgroundColorNavyBlue]} />
                                        </View>
                                    )
                                }


                                <View style={[fullScreenEnabled ? [Styles.flexOne, Styles.backgroundColorBlack] : [Styles.flexOne, Styles.padding16, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32]]}>
                                    {

                                        (courseDetailData.course_type_id == 2) ?


                                            // ------------------------------------ doc section ------------------------------------
                                            <View style={[Styles.marginBottom16]}>
                                                <HtmlParsers
                                                    type={1}
                                                    data={courseDetailData.modules} />
                                            </View>
                                            :
                                            (modules[module_ref.current].resource_type == 'DOC' || modules[module_ref.current].resource_type == 'PDF' || modules[module_ref.current].resource_type == 'PPT') ?
                                                <View>
                                                    <Image source={{ uri: courseDetailData.thumbnail_url }}
                                                        resizeMode={'cover'}
                                                        style={[Styles.width328, Styles.height210, Styles.backgroundColorBlack, Styles.borderRadius8, Styles.marginBottom8]} />
                                                </View>
                                                :


                                                // ------------------------------------ video player section ------------------------------------
                                                <Fragment>
                                                    {
                                                        !fullScreenEnabled && (
                                                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.textAlignLeft]}>
                                                                {modules[module_ref.current].name}
                                                            </Text>
                                                        )
                                                    }

                                                    <View style={[Styles.flexOne]}>
                                                        {
                                                            (fullScreenEnabled) &&
                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                style={[Styles.heightWidth32, Styles.center, Styles.borderRadius24, Styles.position, Styles.zeroZindex1, Styles.margin16, Styles.backgroundColorWhite]}
                                                                onPress={() => _handleVideoBack()}>
                                                                <Icon name={'arrow-left'}
                                                                    size={CONSTANTS.Width20}
                                                                    color={COLORS.BLACK}
                                                                    style={[I18nManager.isRTL && Styles.transForm180]} />
                                                            </TouchableOpacity>
                                                        }

                                                        <CustomVideoPlayer video={modules?.[module_ref.current].resource_url}
                                                            type={1}
                                                            poster={modules?.[module_ref.current]?.thumbnail_url}
                                                            videoPlayerRef={videoPlayerRef}
                                                            lastVideo={lastVideoRef.current}
                                                            isPaused={isPaused}
                                                            fullScreenEnabled={fullScreenEnabled}
                                                            onPause={() => { _handleVideoProgress(false) }}
                                                            onPlay={() => {
                                                                setIsPaused(false);
                                                            }}
                                                            fillWidth={viewSeconds}
                                                            onProgress={(timer) => {
                                                                videoTimerRef.current = timer.currentTime;
                                                                setIsPaused(false);
                                                                lastVideoRef.current = false;
                                                                if (enrollIdRef.current == 0) {
                                                                    _enrollCourse();
                                                                }
                                                            }}
                                                            onEnd={() => {

                                                                // here onEnd callback is triggering twice from package itself
                                                                // so, using endRef to avoid calling the api twice.
                                                                // call api only endRef is false and make it true after one second
                                                                if (endRef.current == false) {
                                                                    endRef.current = true;
                                                                    _handleVideoProgress(true);

                                                                    setTimeout(() => {
                                                                        endRef.current = false;
                                                                    }, 1000);
                                                                }
                                                            }}
                                                            onBuffer={(e) => {
                                                                console.log('this is buffering ::=>', e);
                                                            }}

                                                            onFullScreen={(status) => {
                                                                setFullScreenEnabled(status);
                                                                setIsPaused(false);
                                                            }} />
                                                    </View>
                                                </Fragment>
                                    }


                                    {

                                        // ------------------------------------ quiz card ------------------------------------
                                        !fullScreenEnabled && (
                                            <Accordion activeSections={showCourseInfo}
                                                sections={['Course Information']}
                                                touchableComponent={View}
                                                renderHeader={(section, index, is_active) => RenderHeader(section, index, is_active, 1)}
                                                onChange={_handleCourseInfo}
                                                renderContent={(section, index, is_active) => (
                                                    <View style={[Styles.backgroundColorCultured, Styles.borderBottomRightRadius8, Styles.borderBottomLeftRadius8, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize8, Styles.lineHeight9, Styles.colorIridium]}>
                                                            {I18n.t('created_by')} {''}
                                                            <Text style={[Styles.notoSansMedium, Styles.fontSize8, Styles.lineHeight9, Styles.colorPrimary]}>
                                                                {courseDetailData.course_information.created_by}
                                                            </Text>
                                                        </Text>

                                                        <View style={[Styles.marginTop12]}>

                                                            {/* updated date */}
                                                            <View style={[Styles.row]}>
                                                                <Icon name={'clock-thin'}
                                                                    size={CONSTANTS.Width12}
                                                                    color={COLORS.BALTIC_SEA} />
                                                                <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDavyGrey, Styles.marginLeft8]}>
                                                                    {I18n.t('last_updated_on')} {courseDetailData.course_information.last_updated}
                                                                </Text>
                                                            </View>

                                                            {/* language */}
                                                            <View style={[Styles.row, Styles.marginTop12]}>
                                                                <Icon name={'globe'}
                                                                    size={CONSTANTS.Width12}
                                                                    color={COLORS.BALTIC_SEA} />
                                                                <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDavyGrey, Styles.marginLeft8]}>
                                                                    {courseDetailData.course_information.language}
                                                                </Text>
                                                            </View>
                                                        </View>
                                                    </View>
                                                )} />
                                        )
                                    }

                                    {/* course section */}
                                    {
                                        !fullScreenEnabled && (
                                            <View style={[Styles.paddingVertical16]}>
                                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom16, Styles.flexWrap]}>
                                                    {
                                                        COURSE_INFO_SUB_TYPES.map((item, index) => {
                                                            if (index === 0 && courseDetailData.course_type_id === 2) return null;
                                                            // if (index === 3 && !quizData) return null;
                                                            return (
                                                                <Tab key={index}
                                                                    type={3}
                                                                    background_color={COLOUR.MAXIMUM_YELLOW_RED}
                                                                    // item={I18n.t(item)}
                                                                    item={item}
                                                                    isActive={index == courseInfoSubTypeIndex}
                                                                    onPress={() => _handleTabSelection(index)} />
                                                            )
                                                        })
                                                    }
                                                </View>

                                                {
                                                    (courseInfoSubTypeIndex == 0 && courseDetailData.course_type_id != 2) ? (

                                                        // ------------------------------------------------ Modules Tab ------------------------------------------------
                                                        <Fragment>
                                                            <View style={[Styles.marginBottom16]}>
                                                                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorMirage]}>
                                                         {I18n.t('your_resource')}
                                                                </Text>
                                                            </View>

                                                            <FlatList data={modules}
                                                                bounces={false}
                                                                overScrollMode={'never'}
                                                                keyboardShouldPersistTaps={'always'}
                                                                numColumns={1}
                                                                showsVerticalScrollIndicator={false}
                                                                key={'_'}
                                                                keyExtractor={(item, index) => `key_${index}`}
                                                                // ListFooterComponent={() => (

                                                                //     courseDetailData.progress.remaining_modules != 0 && (

                                                                //         <PrimaryButton type={1}
                                                                //             label={I18n.t('resume_course')}
                                                                //             loading={false}
                                                                //             buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                                                //             buttonTextStyle={[Styles.colorNavy]}
                                                                //             // onPress={() => {
                                                                //             //     setIsPaused(false);
                                                                //             //     modules.resource_type === 'VIDEO' ? _scrollToVideoPlayer() : _handleDoc(modules)

                                                                //             // }}
                                                                //             onPress={() => {
                                                                //                 setIsPaused(false);

                                                                //                 // find first module with is_watched == false
                                                                //                 const nextIndex = modules.findIndex(m => m.is_watched === false);

                                                                //                 if (nextIndex === -1) return; // all completed

                                                                //                 const nextModule = modules[nextIndex];

                                                                //                 if (nextModule.resource_type === 'VIDEO') {
                                                                //                     _scrollToVideoPlayer();
                                                                //                 } else {
                                                                //                     _handleDoc(nextModule);
                                                                //                 }
                                                                //             }}
                                                                //         />
                                                                //     )
                                                                // )}
                                                                renderItem={({ item, index }) => {
                                                                    return (
                                                                        <View>
                                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                                style={[Styles.marginBottom16, Styles.paddingVertical4, Styles.flexOne]}
                                                                                // onPress={() => item.resource_type == 'VIDEO' ? _handleVideo(index) : _handleDoc(item)}>
                                                                                onPress={() => item.resource_type === 'VIDEO' ? _handleVideo(index) : _handleDoc(item, index)}>
                                                                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                                                                                    <View style={[Styles.row, Styles.alignItemsCenter]}>

                                                                                        {/* TODO:- icons for docs is pending */}
                                                                                        <Icon name={(item.is_watched == true) ? 'circle-tick' : (item.resource_type == 'DOC') ? 'doc' : (item.resource_type == 'PDF') ? 'pdf' : (item.resource_type == 'PPT') ? 'ppt' : (index == moduleIndex && !isPaused) ? 'sharp-play' : 'sharp-play'}
                                                                                            size={CONSTANTS.Width24}
                                                                                            // color={(item.is_watched == true) ? COLORS.BLACK : (index == moduleIndex && courseDetailData.progress.remaining_modules != 0 ? COLORS.LOGO_YELLOW : COLORS.LOGO_RED)} // define orange in colours 
                                                                                            color={COLORS.BLACK}
                                                                                            style={[Styles.marginRight8]} />

                                                                                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                                                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                                                                                                {item.name}
                                                                                            </Text>

                                                                                            <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.backgroundColorSilver, Styles.borderRadius4]} />

                                                                                            <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium]}>
                                                                                                {item.resource_type == 'VIDEO' && `${I18n.t('video')} `}{item.duration_in_text}{item.resource_type == 'DOC' && ` ${I18n.t('read')}`}
                                                                                            </Text>
                                                                                        </View>
                                                                                    </View>


                                                                                    {/* download button */}
                                                                                    {/* {
                                                                                    (item.resource_type == 'DOC') ? (
                                                                                        modulesLoaders[index] == true ? (
                                                                                            <View style={[Styles.marginLeft4]}>
                                                                                                <ActivityIndicator size={CONSTANTS.Width16}
                                                                                                    color={COLORS.PRIMARY_COLOR} />
                                                                                            </View>
                                                                                        ) : (
                                                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                                                style={[Styles.marginLeft4]}
                                                                                                onPress={() => _downloadDocs(index, 1)}>
                                                                                                <Icon name={'download'}
                                                                                                    size={CONSTANTS.Width16}
                                                                                                    color={COLORS.BALTIC_SEA} />
                                                                                            </TouchableOpacity>
                                                                                        )
                                                                                    ) : (
                                                                                        <View style={[Styles.width20]} />
                                                                                    )
                                                                                } */}
                                                                                </View>

                                                                                {/* show completed status over here */}
                                                                                {/* Completed chip */}
                                                                                {/* {
                                                                                (item.is_watched == true) &&
                                                                                <Chip type={3}
                                                                                    item={I18n.t('completed')}
                                                                                    chipStyle={[Styles.marginLeft32, Styles.width96, Styles.backgroundColorCaribbeanGreen]}
                                                                                    isDisabled={true} />
                                                                            } */}


                                                                                <View style={[Styles.paddingRight24, Styles.paddingLeft32, (item.is_watched == true) && Styles.paddingTop4]}>
                                                                                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium, Styles.flexOne, Styles.textAlignLeft]}
                                                                                        numberOfLines={2}
                                                                                        ellipsizeMode={'tail'}>
                                                                                        {item.description}
                                                                                    </Text>
                                                                                    {
                                                                                        (item.resource_type == 'DOC' || item.resource_type == 'PPT') && (
                                                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                                                // style={[Styles.marginLeft4]}
                                                                                                onPress={() => _handleDoc(item)}>
                                                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLogoRed, Styles.flexOne, Styles.paddingTop8]}>
                                                                                                    {I18n.t('click_to_open')}
                                                                                                </Text>
                                                                                            </TouchableOpacity>
                                                                                        )
                                                                                    }
                                                                                </View>
                                                                            </TouchableOpacity>

                                                                            {
                                                                                (item.is_quiz_available == true) &&
                                                                                <View style={[Styles.marginBottom12, (item.description == null) && Styles.marginTopMinus16]}>
                                                                                    <QuizCard data={item.quiz}
                                                                                        progressStatus={item.is_quiz_unlocked}
                                                                                        onPlay={() => _handlePlay(index)} />
                                                                                </View>
                                                                            }

                                                                        </View>
                                                                    )
                                                                }} />
                                                        </Fragment>
                                                    ) : (courseInfoSubTypeIndex == 1) ? (


                                                        // ------------------------------------------------ Products Tab ------------------------------------------------
                                                        <Fragment>
                                                            <FlatList data={courseDetailData.products}
                                                                bounces={false}
                                                                overScrollMode={'never'}
                                                                keyboardShouldPersistTaps={'always'}
                                                                numColumns={1}
                                                                showsVerticalScrollIndicator={false}
                                                                key={'-'}
                                                                keyExtractor={(item, index) => `key_${index}`}
                                                                ListEmptyComponent={() => <EmptyList />}
                                                                renderItem={({ item, index }) => {
                                                                    return (
                                                                        <ProductCard data={item} />
                                                                    )
                                                                }} />

                                                        </Fragment>
                                                    ) : (courseInfoSubTypeIndex == 2) ? (


                                                        // ------------------------------------------------ Downloads Tab ------------------------------------------------
                                                        <Fragment>
                                                            {
                                                                (enrollIdRef.current == 0) ?
                                                                    <Text style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                                        {I18n.t('not_enrolled_desc')}
                                                                    </Text>
                                                                    :
                                                                    <FlatList data={courseDetailData.downloads}
                                                                        bounces={false}
                                                                        overScrollMode={'never'}
                                                                        keyboardShouldPersistTaps={'always'}
                                                                        numColumns={1}
                                                                        showsVerticalScrollIndicator={false}
                                                                        key={'-'}
                                                                        keyExtractor={(item, index) => `key_${index}`}
                                                                        ListEmptyComponent={() => <EmptyList description={I18n.t('no_downloads_available')} />}
                                                                        renderItem={({ item, index }) => {
                                                                            return (
                                                                                <View style={[Styles.marginBottom12, Styles.paddingVertical4, Styles.flexOne]}>
                                                                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                                                                                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                                                            <Icon name={item.is_downloaded ? 'tick-circle' : 'radio-unchecked'}
                                                                                                size={CONSTANTS.Width24}
                                                                                                color={COLORS.BALTIC_SEA}
                                                                                                style={[Styles.marginRight8]} />

                                                                                            <View style={[Styles.row, Styles.width216, Styles.alignItemsCenter]}>
                                                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                                                                                                    {item.name}
                                                                                                </Text>

                                                                                                <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.backgroundColorSilver, Styles.borderRadius4]} />

                                                                                                <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium]}>
                                                                                                    {item.duration_in_text}{` ${I18n.t('read')}`}
                                                                                                </Text>
                                                                                            </View>
                                                                                        </View>

                                                                                        {/* download button */}
                                                                                        {
                                                                                            downloadsLoaders[index] == true ? (
                                                                                                <View style={[Styles.marginLeft4]}>
                                                                                                    <ActivityIndicator size={CONSTANTS.Width16}
                                                                                                        color={COLORS.PRIMARY_COLOR} />
                                                                                                </View>
                                                                                            ) : (
                                                                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                                                    style={[Styles.marginLeft4]}
                                                                                                    onPress={() => _downloadDocs(index, 2)}>
                                                                                                    <Icon name={'download'}
                                                                                                        size={CONSTANTS.Width16}
                                                                                                        color={COLORS.BALTIC_SEA} />
                                                                                                </TouchableOpacity>
                                                                                            )
                                                                                        }
                                                                                    </View>

                                                                                    <View style={[Styles.paddingRight24, Styles.paddingLeft32]}>
                                                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium, Styles.flexOne, Styles.textAlignLeft]}
                                                                                            numberOfLines={2}
                                                                                            ellipsizeMode={'tail'}>
                                                                                            {item.description}
                                                                                        </Text>
                                                                                    </View>
                                                                                </View>
                                                                            )
                                                                        }} />
                                                            }
                                                        </Fragment>
                                                    ) :
                                                        (


                                                            // ------------------------------------------------ More Tab ------------------------------------------------
                                                            <View>
                                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                    onPress={() => _shareCourse()}
                                                                    style={[Styles.row, Styles.alignItemsCenter, Styles.paddingBottom8]}>
                                                                    <Icon name={'share'}
                                                                        size={CONSTANTS.Width16}
                                                                        color={COLORS.BALTIC_SEA_DARK}
                                                                        style={[Styles.marginRight8]} />

                                                                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                                                        {I18n.t('share_this_course')}
                                                                    </Text>
                                                                </TouchableOpacity>
                                                                <Accordion activeSections={activeSection}
                                                                    sections={SECTION_DATA}
                                                                    touchableComponent={View}
                                                                    renderHeader={(section, index, is_active) =>
                                                                        // console.log('header render')
                                                                        RenderHeader(section, index, is_active, 2)
                                                                    }
                                                                    onChange={_updateAccordion}
                                                                    renderContent={(section, index, is_active) => index == 0 ? (
                                                                        <View style={[Styles.paddingVertical16]}>
                                                                            {
                                                                                (enrollIdRef.current == 0) ?
                                                                                    <Text style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                                                        {I18n.t('not_enrolled_desc')}
                                                                                    </Text>
                                                                                    :
                                                                                    <View>
                                                                                        <View style={[Styles.row, Styles.marginTopMinus14, Styles.marginBottomMinus16, Styles.alignItemsCenter, Styles.borderWidth3, Styles.borderRadius8, Styles.borderColorMercury, Styles.height48, Styles.paddingHorizontal16]}>
                                                                                            <TextInput style={[Styles.flexOne, notesValue === ""
                                                                                                ? { fontSize: 14 }
                                                                                                : { fontSize: 16 }, Styles.notoSansRegular, Styles.colorDarkJungleGreen, Styles.alignItemsCenter, Styles.textAlignVerticalCenter, Styles.textAlignRTL]}
                                                                                                placeholder={I18n.t('notes_placeholder')}
                                                                                                value={notesValue}
                                                                                                ref={notesRef}
                                                                                                returnKeyType={'done'}
                                                                                                // multiline={true}
                                                                                                // numberOfLines={4}
                                                                                                selectionColor={COLORS.PLATINUM}
                                                                                                placeholderTextColor={COLORS.BOULDER}
                                                                                                cursorColor={COLORS.BLUE_BELL}
                                                                                                // onFocus={() => setIsNotesFocused(true)}
                                                                                                // onBlur={() => setIsNotesFocused(false)}
                                                                                                onSubmitEditing={() => notesRef.current.blur()}
                                                                                                onChangeText={(val) => setNotesValue(val)} />

                                                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                                                onPress={() => _handleSaveNote()}>
                                                                                                {
                                                                                                    (noteSaveLoader) ?
                                                                                                        <ActivityIndicators />
                                                                                                        :
                                                                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorPrimary]}>
                                                                                                            {I18n.t('save')}
                                                                                                        </Text>
                                                                                                }

                                                                                            </TouchableOpacity>
                                                                                        </View>
                                                                                        {/* input error */}
                                                                                        <View style={[Styles.height16, Styles.marginTop4, (noteData.length != 0) && Styles.marginBottom4]}>
                                                                                            {
                                                                                                (noteError) &&
                                                                                                <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                                                                    {/* danger icon */}
                                                                                                    <Icon name={'danger'}
                                                                                                        size={CONSTANTS.Width16}
                                                                                                        color={COLORS.LOGO_RED} />

                                                                                                    {/* error message */}
                                                                                                    <Text style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorLogoRed, Styles.marginTop4, Styles.marginLeft4]}
                                                                                                        numberOfLines={1}>
                                                                                                        {noteError}
                                                                                                    </Text>
                                                                                                </View>
                                                                                            }
                                                                                        </View>
                                                                                    </View>
                                                                            }


                                                                            {
                                                                                (noteData.length != 0) &&
                                                                                <Fragment>
                                                                                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                                                                        {I18n.t('saved_notes')}
                                                                                    </Text>
                                                                                    {/* notes list */}
                                                                                    <FlatList data={noteData}
                                                                                        bounces={false}
                                                                                        overScrollMode={'never'}
                                                                                        keyboardShouldPersistTaps={'always'}
                                                                                        showsVerticalScrollIndicator={false}
                                                                                        key={'-'}
                                                                                        keyExtractor={(item, index) => `key_${index}`}
                                                                                        ListEmptyComponent={() => <EmptyList />}
                                                                                        renderItem={({ item, index }) => {
                                                                                            return (
                                                                                                <View style={[Styles.backgroundColorRoseWhite, Styles.borderRadius8, Styles.padding16, Styles.marginTop16]}>
                                                                                                    <Text style={[Styles.notoSansRegular, Styles.colorDarkJungleGreen, Styles.lineHeight16, Styles.fontSize12, Styles.textAlignLeft]}>
                                                                                                        {item.note}
                                                                                                    </Text>

                                                                                                    {/* delete button  */}
                                                                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                                                        style={[Styles.paddingTop16]}
                                                                                                        disabled={noteDeleteLoader}
                                                                                                        onPress={() => _removeSaveNote(index, item.note_id)}>
                                                                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorPrimary]}>
                                                                                                            {I18n.t('delete')}
                                                                                                        </Text>
                                                                                                    </TouchableOpacity>
                                                                                                </View>
                                                                                            )
                                                                                        }} />
                                                                                </Fragment>
                                                                            }
                                                                        </View>
                                                                    ) : (
                                                                        <AnnouncementsSection />
                                                                    )} />
                                                            </View>
                                                        )
                                                }
                                            </View>
                                        )
                                    }
                                </View>
                            </ScrollView>
                        </KeyboardAvoidingView>
                    </View>
            }
        </SafeAreaView>
    )
}