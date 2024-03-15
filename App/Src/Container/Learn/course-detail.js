/**
 * File :course-detail.js
 * Description: Course details screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-collapsible, react-native-orientation-locker, react-native-circular-progress, 
 *               rn-fetch-blob, react-native-circular-progress,react-native-toast-message
 * Version:1.1
 */

/**
README
in the accordion 
index == 0 => Course Information section
index == 1 => Notes section
index == 2 => announcements section
*/

import React, { useState, useEffect, useRef, Fragment } from "react";
import { View, Text, Image, StatusBar, ScrollView, FlatList, TouchableOpacity, Platform, BackHandler, Share, ActivityIndicator, Dimensions, TextInput, KeyboardAvoidingView, Keyboard } from "react-native";
import Accordion from 'react-native-collapsible/Accordion';
import Orientation from 'react-native-orientation-locker';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { check, PERMISSIONS, request } from 'react-native-permissions';
import RNFetchBlob from 'rn-fetch-blob';
import SystemNavigationBar from 'react-native-system-navigation-bar';
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Service } from "../../../Service";
import Toast from 'react-native-toast-message';


// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation, Tab } from "../../Components/Other";
import { ProgressBar, ActivityIndicators } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";
import { CustomVideoPlayer } from "../../Components/Video";
import { ProductCard } from "../../Components/Cards";
import { CustomTextInput } from "../../Components/FormElements";



// section data
const SECTION_DATA = [
    {
        icon: 'jotun-news',
        title: 'Notes'
    },
    {
        icon: 'notifications',
        title: 'Announcements'
    }
];

// course info sub type data
const COURSE_INFO_SUB_TYPES = ['Modules', 'Products', 'Downloads', 'More'];

// video: 'https://player.vimeo.com/external/473881588.sd.mp4?s=f6f68af86fd0dd0bd645c489c926dc2ca01f5193&profile_id=165&oauth2_token_id=57447761',
const RESOURCE_VIDEOS = [
    {
        watched: true,
        video: 'https://player.vimeo.com/external/473881588.sd.mp4?s=f6f68af86fd0dd0bd645c489c926dc2ca01f5193&profile_id=165&oauth2_token_id=57447761',
        title: 'Introduction to Products',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 1,
        time: '2 min',
        has_docs: true,
        doc_url: 'http://codeskulptor-assets.commondatastorage.googleapis.com/assets_clock_hour_arrow.png',
        is_downloading: false,
    },
    {
        watched: false,
        video: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4',
        title: 'Products information',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 1,
        time: '2 min',
        has_docs: true,
        doc_url: 'http://codeskulptor-assets.commondatastorage.googleapis.com/assets_clock_hour_arrow.png',
        is_downloading: false,
    },
    {
        watched: false,
        video: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4',
        title: 'Lorem sit amet',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 2,
        time: '2 min',
        has_docs: true,
        doc_url: 'http://codeskulptor-assets.commondatastorage.googleapis.com/assets_clock_hour_arrow.png',
        is_downloading: false,
    },
    {
        watched: false,
        video: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4',
        title: 'Lorem sit amet',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 2,
        time: '2 min',
        has_docs: true,
        doc_url: 'http://codeskulptor-assets.commondatastorage.googleapis.com/assets_clock_hour_arrow.png',
        is_downloading: false,
    },
    {
        watched: false,
        video: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4',
        title: 'Lorem sit amet',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 2,
        time: '2 min',
        has_docs: true,
        doc_url: 'http://codeskulptor-assets.commondatastorage.googleapis.com/assets_clock_hour_arrow.png',
        is_downloading: false,
    },
    {
        watched: false,
        video: 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-720p.mp4',
        title: 'Lorem sit amet',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 2,
        time: '2 min',
        has_docs: true,
        doc_url: 'http://codeskulptor-assets.commondatastorage.googleapis.com/assets_clock_hour_arrow.png',
        is_downloading: false,
    },
];

const DOWNLOADS = [
    {
        is_downloaded: true,
        title: 'Introduction to Products',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        time: '2 min',
        doc_url: 'http://codeskulptor-assets.commondatastorage.googleapis.com/assets_clock_hour_arrow.png',
        is_downloading: false,
    },
    {
        is_downloaded: false,
        title: 'Products information',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        time: '2 min',
        doc_url: 'http://codeskulptor-assets.commondatastorage.googleapis.com/assets_clock_hour_arrow.png',
        is_downloading: false,
    },
];

// product data
const PRODUCT_DATA = [
    {
        id: 0,
        title: 'Jotashield',
        description: 'Jotashield ColourXtreme Matt is a premium quality exterior paint that has a superior binder technology offering maximum color performance.',
        image: require('../../../Assets/images/point-box1.png')
    },
    {
        id: 1,
        title: 'Fenomastic wonderwall life',
        description: 'Discover luxurious silky walls with absolutely no smell or harmful emissions.',
        image: require('../../../Assets/images/point-box2.png')
    }
]

export default function CourseDetails(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // reference declarations
    const videoPlayerRef = useRef();
    const isAndroid = useRef(Platform.OS == 'android');
    const circularProgressBarAnimationRef = useRef();
    const scrollRef = useRef();
    const notesRef = useRef();
    const videoTimerRef = useRef(0);
    const videoIdRef = useRef(0);


    // useState variables
    const [pageLoading, setPageLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [isFavourite, setIsFavourite] = useState(false);
    const [fullScreenEnabled, setFullScreenEnabled] = useState(false);
    const [isPaused, setIsPaused] = useState(true);
    const [activeSection, setActiveSection] = useState([]);
    const [showCourseInfo, setShowCourseInfo] = useState([]);
    const [videoUrl, setVideoUrl] = useState();
    const [posterUrl, setPosterUrl] = useState('');
    const [courseDetailData, setCourseDetailData] = useState([]);
    const [courseId, setCourseId] = useState(props.route.params.course_id);
    const [videoTimer, setVideoTimer] = useState(0);


    // course info variables
    const [courseInfoSubTypeIndex, setCourseInfoSubTypeIndex] = useState(0);
    // const [videoIndex, setVideoIndex] = useState(0);
    const [resourceVideos, setResourceVideos] = useState(RESOURCE_VIDEOS);
    const [downloads, setDownloads] = useState(DOWNLOADS);
    const [update, setUpdate] = useState(new Date());

    // notes section useState variables
    const [notesValue, setNotesValue] = useState('');
    const [noteError, setNoteError] = useState('');
    const [isNotesFocused, setIsNotesFocused] = useState(false);

    // initial get data
    useEffect(() => {
        _getCourseDetail(props.route.params.course_id, true);
        setCourseId(props.route.params.course_id);
    }, []);

    useEffect(() => {
        if (isAndroid.current) {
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
    const _handleVideo = (index) => {
        // setVideoIndex(index);
        videoIdRef.current = index;
        setVideoUrl(courseDetailData.modules[index].resource_url);
        setPosterUrl(courseDetailData.modules[index].thumbnail_url);
        // videoPlayerRef.current.seekTo(0);
        _scrollToVideoPlayer();
        setIsPaused(false);

        console.log('video push status ::=>');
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
        console.log('loader data  ::=>', type, index, status);
        if (type == 1) {
            let arr = courseDetailData.modules;
            arr[index].is_downloading = status;
            setResourceVideos(arr);
        } else {
            let arr = courseDetailData.downloads;
            arr[index].is_downloading = status;
            if (status == false) {
                arr[index].is_downloaded = true;
            }
            setDownloads(arr);
        }
        setUpdate(new Date());
    }

    // Function - saving the notes
    const _handleSaveNote = () => {
        let valid = _validate();
        if (valid == true) {
            Keyboard.dismiss();
            setApiLoading(true);
            notesRef.current.blur();
            _saveNotes();
        };

    }

    //  Function - validate input field
    function _validate() {
        if (notesValue.length == 0) {
            notesRef.current.focus();
            setNoteError('Note can not be empty');
            return false;
        }
        return true;
    };

    // Function -
    const _handleTabSelection = (id) => {
        scrollRef.current.scrollTo({ x: 0, y: 550, animated: true });
        setCourseInfoSubTypeIndex(id);
    }

    // Function - downloading docs
    const _downloadDocs = async (index, type) => {
        console.log('index and type ::=>', index, type);
        // type = 1 :- for downloads of resource tab
        // type = 2 :- for downloads of downloads tab
        const { config, fs } = RNFetchBlob;
        if (Platform.OS == 'android') {
            let is_permission_enabled = await _checkPermission();
            console.log('permission ::=>', is_permission_enabled);
            if (is_permission_enabled == false) {
                return;
            }
        }
        _updateLoader(type, index, true);
        let file_url = type == 1 ? courseDetailData.modules[index].resource_url : courseDetailData.downloads[index].download_url;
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
                    setTimeout(() => {
                        _handleDownloadResource(type, index);
                        _updateLoader(type, index, false);
                    }, 1000);
                } else {
                    setTimeout(() => {
                        _handleDownloadResource(type, index);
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

    // API Function - get course detail data
    async function _getCourseDetail(course_id, status) {
        let get = false;
        let api = "training/course-detail";
        let params = {
            id: course_id
        };
        try {
            let response = await Service(get, api, params);
            console.log('course detail ::>', JSON.stringify(response.data));
            if (response.status_code == 200) {
                let data = response.data;
                setCourseDetailData(data);
                if (status) {
                    setVideoUrl(data.modules[0].resource_url);
                    setPosterUrl(data.modules[0].thumbnail_url);
                }

                if (response.data.is_favorite == true) {
                    setIsFavourite(true);
                } else {
                    setIsFavourite(false);
                }
            } else {
                console.log('api error');
            };
            setPageLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setPageLoading(false);
        }
    }

    // Function - handling favourite
    async function _handleFavourite() {
        setIsFavourite(!isFavourite);
        let get = false;
        let api = "favourite/resource";
        let params = {
            id: courseId,
            type: "COURSE"
        };
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                console.log('api response ::=>', response.data);
            } else {
                setIsFavourite(!isFavourite);
                Toast.show({ type: 'failure', text1: response.message });
            };

        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    // Function - handling favourite
    async function _handleVideoProgress(status, video_id) {
        let get = false;
        let api = "training/course/update-progress";
        let params = {
            course_id: courseDetailData.course_id,
            enrolled_id: courseDetailData.enrolled_id,
            video_id: video_id,
            progress: Math.round(videoTimerRef.current),
            is_completed: status
        };
        console.log('params data ::=>', params);
        try {
            let response = await Service(get, api, params);
            console.log('update_progress ::=>', response);
            if (response.status_code == 200) {
                _getCourseDetail(courseId, false);
                console.log('video progress status ::=>', response.data);
            } else {
                console.log('api error');
            };

        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }


    // Function - handle download resource
    async function _handleDownloadResource(type, index) {
        let get = false;
        let api = "training/course/download-resource";
        let params = {
            enrolled_id: courseDetailData.enrolled_id,
            resource_id: courseDetailData.downloads[index].download_id,
            is_general: (type == 1) ? false : true               //is general ->  False for resource  , True for general items(downloads)
        };
        console.log('params data ::=>', params);
        try {
            let response = await Service(get, api, params);
            console.log('download progress ::=>', response);
            if (response.status_code == 200) {

            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };

        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }


    // Function - handle download resource
    async function _saveNotes() {
        let get = false;
        let api = "training/course/save-notes";
        let params = {
            enrolled_id: courseDetailData.enrolled_id,
            note: notesValue
        }
        console.log('save note params data ::=>', params);
        try {
            let response = await Service(get, api, params);
            console.log('save note progress data ::=>', response);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: `you'r note save successfully` });
                setNotesValue('');
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }




    // INLINE COMPONENT - accordion header
    const RenderHeader = React.useCallback((section, index, is_active, type) => {
        return (
            <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, (type == 1) ? [Styles.padding16, Styles.backgroundColorRoseWhite, (is_active) ? [Styles.borderTopRightRadius8, Styles.borderTopLeftRadius8] : Styles.borderRadius8] : (type == 1 && is_active == false) ? [Styles.borderRadius8] : [Styles.paddingVertical8]]}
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
                        {(type == 1) ? section : section.title}
                    </Text>
                </View>
                <Icon name={'arrow'}
                    size={(type == 1) ? CONSTANTS.Width24 : CONSTANTS.Width16}
                    color={COLORS.BALTIC_SEA_DARK}
                    style={[is_active ? Styles.transForm90 : Styles.transForm270]} />
            </TouchableOpacity>
        )
    }, []);

    // INLINE COMPONENT - Course information section in accordion
    function CourseSection() {
        console.log('corse section re-render ')
        return (
            <View style={[Styles.paddingVertical16]}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom16, Styles.flexWrap]}>
                    {
                        COURSE_INFO_SUB_TYPES.map((item, index) => {
                            return (
                                <Tab key={index}
                                    type={3}
                                    item={item}
                                    isActive={index == courseInfoSubTypeIndex}
                                    onPress={() => _handleTabSelection(index)} />
                            )
                        })
                    }
                </View>

                {
                    (courseInfoSubTypeIndex == 0) ? (
                        <Fragment>
                            <View style={[Styles.marginBottom16]}>
                                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorMirage]}>
                                    Your module
                                </Text>
                            </View>

                            <FlatList data={courseDetailData.modules}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                numColumns={1}
                                showsVerticalScrollIndicator={false}
                                key={'_'}
                                keyExtractor={(item, index) => `key_${index}`}
                                ListFooterComponent={() => (
                                    <PrimaryButton type={1}
                                        label={'Resume course'}
                                        loading={false}
                                        onPress={() => {
                                            setIsPaused(false);
                                            _scrollToVideoPlayer();
                                        }} />
                                )}
                                renderItem={({ item, index }) => {
                                    let is_watching = index == videoIdRef.current;
                                    return (
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => _handleVideo(index)}
                                            style={[Styles.marginBottom16, Styles.paddingVertical4, Styles.flexOne]}>
                                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                                                <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                    <Icon name={item.progress_in_seconds == 0 ? 'play-circle' : (item.is_watched == true ? 'tick-circle' : 'pause-circle')}
                                                        size={CONSTANTS.Width24}
                                                        color={item.progress_in_seconds == 0 ? COLORS.LOGO_RED : (item.is_watched == true ? COLORS.CARIBBEAN_GREEN : 'orange')}
                                                        style={[Styles.marginRight8]} />

                                                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                                                            {item.name}
                                                        </Text>

                                                        <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.backgroundColorSilver, Styles.borderRadius4]} />

                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium]}>
                                                            {item.resource_type && 'Video '}{item.duration_in_text}{item.type && ' read'}
                                                        </Text>
                                                    </View>
                                                </View>

                                                {/* download button */}
                                                {
                                                    // TODO::=>  need to add type
                                                    (true) ? (
                                                        item.is_downloading == true ? (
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
                                                }
                                            </View>

                                            <View style={[Styles.paddingRight24, Styles.paddingLeft32]}>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium, Styles.flexOne]}
                                                    numberOfLines={2}
                                                    ellipsizeMode={'tail'}>
                                                    {item.description} {item.description}
                                                </Text>
                                            </View>
                                        </TouchableOpacity>
                                    )
                                }} />
                        </Fragment>
                    ) : (courseInfoSubTypeIndex == 1) ? (
                        <Fragment>
                            <FlatList data={courseDetailData.products}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                numColumns={1}
                                showsVerticalScrollIndicator={false}
                                key={'-'}
                                keyExtractor={(item, index) => `key_${index}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        <ProductCard data={item} />
                                    )
                                }} />

                        </Fragment>
                    ) : (courseInfoSubTypeIndex == 2) ? (
                        <Fragment>
                            <FlatList data={courseDetailData.downloads}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                numColumns={1}
                                showsVerticalScrollIndicator={false}
                                key={'-'}
                                keyExtractor={(item, index) => `key_${index}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.marginBottom12, Styles.paddingVertical4, Styles.flexOne]}>
                                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                                                <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                    <Icon name={item.is_downloaded ? 'tick-circle' : 'radio-unchecked'}
                                                        size={CONSTANTS.Width24}
                                                        color={item.is_downloaded ? COLORS.CARIBBEAN_GREEN : COLORS.BALTIC_SEA}
                                                        style={[Styles.marginRight8]} />

                                                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                                                            {item.name}
                                                        </Text>

                                                        <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.backgroundColorSilver, Styles.borderRadius4]} />

                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium]}>
                                                            {item.duration_in_text}{' read'}
                                                        </Text>
                                                    </View>
                                                </View>

                                                {/* download button */}
                                                {
                                                    item.is_downloading == true ? (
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
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium, Styles.flexOne]}
                                                    numberOfLines={2}
                                                    ellipsizeMode={'tail'}>
                                                    {item.description}
                                                </Text>
                                            </View>
                                        </View>
                                    )
                                }} />
                        </Fragment>
                    ) : (
                        <View>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _shareCourse()}
                                style={[Styles.row, Styles.alignItemsCenter, Styles.paddingBottom8]}>
                                <Icon name={'share'}
                                    size={CONSTANTS.Width16}
                                    color={COLORS.BALTIC_SEA_DARK}
                                    style={[Styles.marginRight8]} />

                                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                    Share this course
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
                                    <NotesSection />
                                ) : (
                                    <AnnouncementsSection />
                                )} />
                        </View>
                    )
                }
            </View>
        )
    }

    // INLINE COMPONENT - Notes section in accordion
    function NotesSection() {
        return (
            <View style={[Styles.paddingVertical16]}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.borderWidth3, Styles.borderRadius8, Styles.borderColorMercury, Styles.height48, Styles.paddingHorizontal16]}>
                    <TextInput style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen, Styles.alignItemsCenter, Styles.textAlignVerticalCenter]}
                        placeholder={'Description of what is done here'}
                        value={notesValue}
                        ref={notesRef}
                        returnKeyType={'done'}
                        // multiline={true}
                        // numberOfLines={4}
                        selectionColor={COLORS.PLATINUM}
                        placeholderTextColor={COLORS.BOULDER}
                        cursorColor={COLORS.DARK_JUNGLE_GREEN}
                        // onFocus={() => setIsNotesFocused(true)}
                        // onBlur={() => setIsNotesFocused(false)}
                        onSubmitEditing={() => notesRef.current.blur()}
                        onChangeText={(val) => setNotesValue(val)} />

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleSaveNote()}>
                        {
                            (apiLoading) ?
                                <ActivityIndicators />
                                :
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLogoBlue]}>
                                    Save
                                </Text>
                        }

                    </TouchableOpacity>
                </View>
                {/* input error */}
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
        )
    }

    // INLINE COMPONENT - announcements section in accordion
    function AnnouncementsSection() {
        return (
            <View style={[Styles.paddingVertical16]}>
                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                    {courseDetailData.announcement}
                </Text>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, (pageLoading) ? Styles.backgroundColorWhite : Styles.backgroundColorLogoBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'}
                hidden={fullScreenEnabled} />

            {
                (pageLoading) ?
                    // page loader
                    <ActivityIndicators />
                    :
                    <View style={[Styles.flexOne]}>
                        {   // hide the ui above the video player when full screen is enabled
                            isAndroid.current ? !fullScreenEnabled &&
                                <>
                                    {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
                                    <CustomNavigation title={'Course details'} />
                                </>
                                :
                                <>
                                    {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
                                    <CustomNavigation title={'Course details'} />
                                </>
                        }

                        <KeyboardAvoidingView behavior={Platform.OS == 'ios' ? 'padding' : null}
                            style={[Styles.flexOne]}>
                            <ScrollView showsVerticalScrollIndicator={false}
                                bounces={false}
                                ref={scrollRef}
                                scrollEnabled={!fullScreenEnabled}
                                keyboardShouldPersistTaps={'always'}
                                style={[Styles.fullHeight]}
                                contentContainerStyle={[Styles.flexGrowOne]}
                                overScrollMode={'never'}>

                                {
                                    !fullScreenEnabled && (
                                        <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>
                                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginTop14, Styles.marginBottom4]}>
                                                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorWhite]}>
                                                    {courseDetailData.name}
                                                </Text>

                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => _handleFavourite()}>
                                                    <Icon name={isFavourite == true ? 'favorites-fill' : 'favorites'}
                                                        size={CONSTANTS.Width16}
                                                        color={isFavourite == true ? COLORS.LOGO_YELLOW : COLORS.WHITE} />
                                                </TouchableOpacity>
                                            </View>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorWhite]}>
                                                {courseDetailData.description}
                                            </Text>

                                            <View style={[Styles.padding12, Styles.borderRadius22, Styles.backgroundColorCloudBurst, Styles.marginTop16]}>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorWhite]}>
                                                    Course progress
                                                </Text>

                                                <View style={[Styles.marginTop20, Styles.marginBottom5]}>
                                                    <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>
                                                        {courseDetailData.progress.percentage}<Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17]}> completed</Text>
                                                    </Text>
                                                </View>

                                                {/* progress bar */}
                                                <ProgressBar progress={(courseDetailData.progress.total_modules - courseDetailData.progress.remaining_modules) / courseDetailData.progress.total_modules}
                                                    selectedColor={COLORS.LOGO_RED}
                                                    unSelectedColor={COLORS.PASTEL_PINK} />

                                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                                                    <AnimatedCircularProgress ref={circularProgressBarAnimationRef}
                                                        rotation={0}
                                                        size={12}
                                                        width={3}
                                                        fill={((courseDetailData.progress.total_modules - courseDetailData.progress.remaining_modules) / courseDetailData.progress.total_modules) * 100}
                                                        tintColor={COLORS.WHITE}
                                                        duration={1000}
                                                        backgroundColor={COLORS.RHINO}
                                                        style={Styles.marginRight8} />
                                                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorWhite]}>
                                                        {courseDetailData.progress.remaining_modules} {(courseDetailData.progress.remaining_modules == 1) ? 'module' : 'modules'} remaining
                                                    </Text>
                                                </View>
                                            </View>
                                        </View>
                                    )
                                }

                                {!fullScreenEnabled && <View style={[Styles.height56, Styles.backgroundColorPrimary]} />}

                                <View style={[fullScreenEnabled ? [Styles.flexOne] : [Styles.flexOne, Styles.padding16, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32]]}>
                                    {
                                        !fullScreenEnabled && (
                                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                                                Introduction to Products
                                            </Text>
                                        )
                                    }

                                    <CustomVideoPlayer video={courseDetailData.modules[0].resource_url}
                                        videoPlayerRef={videoPlayerRef}
                                        isPaused={isPaused}
                                        fullScreenEnabled={fullScreenEnabled}
                                        onPause={() => { _handleVideoProgress(false, courseDetailData.modules[0].resource_id) }}
                                        onProgress={(timer) => { videoTimerRef.current = timer.currentTime }}
                                        onEnd={() => {
                                            videoPlayerRef.current.seekTo(0);
                                            _handleVideoProgress(true, courseDetailData.modules[0].resource_id)
                                            setIsPaused(true);
                                        }}
                                        onFullScreen={(status) => {
                                            setFullScreenEnabled(status);
                                            setIsPaused(false);
                                        }} />

                                    {
                                        !fullScreenEnabled && (
                                            <Accordion
                                                activeSections={showCourseInfo}
                                                sections={[`Course information's`]}
                                                touchableComponent={View}
                                                renderHeader={(section, index, is_active) =>
                                                    RenderHeader(section, index, is_active, 1)
                                                }
                                                onChange={_handleCourseInfo}
                                                renderContent={(section, index, is_active) => (
                                                    <View style={[Styles.backgroundColorRoseWhite, Styles.borderBottomRightRadius8, Styles.borderBottomLeftRadius8, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize8, Styles.lineHeight9, Styles.colorIridium]}>
                                                            Created by {''}
                                                            <Text style={[Styles.notoSansMedium, Styles.fontSize8, Styles.lineHeight9, Styles.colorLogoBlue]}>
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
                                                                    Last updated on {courseDetailData.course_information.last_updated}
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
                                    <View style={[Styles.paddingVertical16]}>
                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom16, Styles.flexWrap]}>
                                            {
                                                COURSE_INFO_SUB_TYPES.map((item, index) => {
                                                    return (
                                                        <Tab key={index}
                                                            type={3}
                                                            item={item}
                                                            isActive={index == courseInfoSubTypeIndex}
                                                            onPress={() => _handleTabSelection(index)} />
                                                    )
                                                })
                                            }
                                        </View>

                                        {
                                            (courseInfoSubTypeIndex == 0) ? (
                                                <Fragment>
                                                    <View style={[Styles.marginBottom16]}>
                                                        <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorMirage]}>
                                                            Your module
                                                        </Text>
                                                    </View>

                                                    <FlatList data={courseDetailData.modules}
                                                        bounces={false}
                                                        overScrollMode={'never'}
                                                        keyboardShouldPersistTaps={'always'}
                                                        numColumns={1}
                                                        showsVerticalScrollIndicator={false}
                                                        key={'_'}
                                                        keyExtractor={(item, index) => `key_${index}`}
                                                        ListFooterComponent={() => (
                                                            <PrimaryButton type={1}
                                                                label={'Resume course'}
                                                                loading={false}
                                                                onPress={() => {
                                                                    setIsPaused(false);
                                                                    _scrollToVideoPlayer();
                                                                }} />
                                                        )}
                                                        renderItem={({ item, index }) => {
                                                            let is_watching = index == videoIdRef.current;
                                                            return (
                                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                    onPress={() => _handleVideo(index)}
                                                                    style={[Styles.marginBottom16, Styles.paddingVertical4, Styles.flexOne]}>
                                                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                                                                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                                            <Icon name={item.progress_in_seconds == 0 ? 'play-circle' : (item.is_watched == true ? 'tick-circle' : 'pause-circle')}
                                                                                size={CONSTANTS.Width24}
                                                                                color={item.progress_in_seconds == 0 ? COLORS.LOGO_RED : (item.is_watched == true ? COLORS.CARIBBEAN_GREEN : 'orange')}
                                                                                style={[Styles.marginRight8]} />

                                                                            <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                                                                                    {item.name}
                                                                                </Text>

                                                                                <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.backgroundColorSilver, Styles.borderRadius4]} />

                                                                                <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium]}>
                                                                                    {item.resource_type && 'Video '}{item.duration_in_text}{item.type && ' read'}
                                                                                </Text>
                                                                            </View>
                                                                        </View>

                                                                        {/* download button */}
                                                                        {
                                                                            // TODO::=>  need to add type
                                                                            (true) ? (
                                                                                item.is_downloading == true ? (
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
                                                                        }
                                                                    </View>

                                                                    <View style={[Styles.paddingRight24, Styles.paddingLeft32]}>
                                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium, Styles.flexOne]}
                                                                            numberOfLines={2}
                                                                            ellipsizeMode={'tail'}>
                                                                            {item.description} {item.description}
                                                                        </Text>
                                                                    </View>
                                                                </TouchableOpacity>
                                                            )
                                                        }} />
                                                </Fragment>
                                            ) : (courseInfoSubTypeIndex == 1) ? (
                                                <Fragment>
                                                    <FlatList data={courseDetailData.products}
                                                        bounces={false}
                                                        overScrollMode={'never'}
                                                        keyboardShouldPersistTaps={'always'}
                                                        numColumns={1}
                                                        showsVerticalScrollIndicator={false}
                                                        key={'-'}
                                                        keyExtractor={(item, index) => `key_${index}`}
                                                        renderItem={({ item, index }) => {
                                                            return (
                                                                <ProductCard data={item} />
                                                            )
                                                        }} />

                                                </Fragment>
                                            ) : (courseInfoSubTypeIndex == 2) ? (
                                                <Fragment>
                                                    <FlatList data={courseDetailData.downloads}
                                                        bounces={false}
                                                        overScrollMode={'never'}
                                                        keyboardShouldPersistTaps={'always'}
                                                        numColumns={1}
                                                        showsVerticalScrollIndicator={false}
                                                        key={'-'}
                                                        keyExtractor={(item, index) => `key_${index}`}
                                                        renderItem={({ item, index }) => {
                                                            return (
                                                                <View style={[Styles.marginBottom12, Styles.paddingVertical4, Styles.flexOne]}>
                                                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                                                                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                                            <Icon name={item.is_downloaded ? 'tick-circle' : 'radio-unchecked'}
                                                                                size={CONSTANTS.Width24}
                                                                                color={item.is_downloaded ? COLORS.CARIBBEAN_GREEN : COLORS.BALTIC_SEA}
                                                                                style={[Styles.marginRight8]} />

                                                                            <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                                                                                    {item.name}
                                                                                </Text>

                                                                                <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.backgroundColorSilver, Styles.borderRadius4]} />

                                                                                <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium]}>
                                                                                    {item.duration_in_text}{' read'}
                                                                                </Text>
                                                                            </View>
                                                                        </View>

                                                                        {/* download button */}
                                                                        {
                                                                            item.is_downloading == true ? (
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
                                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium, Styles.flexOne]}
                                                                            numberOfLines={2}
                                                                            ellipsizeMode={'tail'}>
                                                                            {item.description}
                                                                        </Text>
                                                                    </View>
                                                                </View>
                                                            )
                                                        }} />
                                                </Fragment>
                                            ) : (
                                                <View>
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        onPress={() => _shareCourse()}
                                                        style={[Styles.row, Styles.alignItemsCenter, Styles.paddingBottom8]}>
                                                        <Icon name={'share'}
                                                            size={CONSTANTS.Width16}
                                                            color={COLORS.BALTIC_SEA_DARK}
                                                            style={[Styles.marginRight8]} />

                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                                            Share this course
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
                                                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.borderWidth3, Styles.borderRadius8, Styles.borderColorMercury, Styles.height48, Styles.paddingHorizontal16]}>
                                                                    <TextInput style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen, Styles.alignItemsCenter, Styles.textAlignVerticalCenter]}
                                                                        placeholder={'Description of what is done here'}
                                                                        value={notesValue}
                                                                        ref={notesRef}
                                                                        returnKeyType={'done'}
                                                                        // multiline={true}
                                                                        // numberOfLines={4}
                                                                        selectionColor={COLORS.PLATINUM}
                                                                        placeholderTextColor={COLORS.BOULDER}
                                                                        cursorColor={COLORS.DARK_JUNGLE_GREEN}
                                                                        // onFocus={() => setIsNotesFocused(true)}
                                                                        // onBlur={() => setIsNotesFocused(false)}
                                                                        onSubmitEditing={() => notesRef.current.blur()}
                                                                        onChangeText={(val) => setNotesValue(val)} />

                                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                        onPress={() => _handleSaveNote()}>
                                                                        {
                                                                            (apiLoading) ?
                                                                                <ActivityIndicators />
                                                                                :
                                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLogoBlue]}>
                                                                                    Save
                                                                                </Text>
                                                                        }

                                                                    </TouchableOpacity>
                                                                </View>
                                                                {/* input error */}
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
                                                        ) : (
                                                            <AnnouncementsSection />
                                                        )} />
                                                </View>
                                            )
                                        }
                                    </View>
                                </View>
                            </ScrollView>
                        </KeyboardAvoidingView>
                    </View>
            }
        </SafeAreaView>
    )
}