/**
 * File :course-detail.js
 * Description: Course details screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-collapsible, react-native-orientation-locker, react-native-circular-progress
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
import { View, Text, SafeAreaView, StatusBar, ScrollView, FlatList, TouchableOpacity, Platform, BackHandler, Dimensions, StyleSheet, Share } from "react-native";
import Accordion from 'react-native-collapsible/Accordion';
import Orientation from 'react-native-orientation-locker';
import { AnimatedCircularProgress } from 'react-native-circular-progress';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation, VideoPlayerIos } from "../../Components/Other";
import { ProgressBar } from "../../Components/Other";
import VideoPlayer from '../../Components/VideoPlayer';
import { PrimaryButton } from "../../Components/Button";

// window dimensions
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const SECTION_DATA = [
    {
        icon: null,
        title: "Course information's"
    },
    {
        icon: 'jotun-news',
        title: 'Notes'
    },
    {
        icon: 'notifications',
        title: 'Announcements'
    }
];

const COURSE_INFO_SUB_TYPES = ['Resources', 'Downloads', 'More'];

const RESOURCE_VIDEOS = [
    {
        watched: true,
        title: 'Introduction to Jotun products',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 1,
        time: '2 min',
        can_download: true
    },
    {
        watched: false,
        title: 'Products information',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 1,
        time: '2 min',
        can_download: false
    },
    {
        watched: false,
        title: 'Lorem sit amet',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 2,
        time: '2 min',
        can_download: false
    },
    {
        watched: false,
        title: 'Lorem sit amet',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 2,
        time: '2 min',
        can_download: true
    },
    {
        watched: false,
        title: 'Lorem sit amet',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 2,
        time: '2 min',
        can_download: true
    },
    {
        watched: false,
        title: 'Lorem sit amet',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 2,
        time: '2 min',
        can_download: false
    },
];
const DOWNLOAD_VIDEOS = [
    {
        watched: true,
        title: 'Introduction to Jotun products',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 1,
        time: '2 min'
    },
    {
        watched: false,
        title: 'Products information',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        type: 1,
        time: '2 min'
    },
];

export default function CourseDetails() {

    // reference declarations
    const videoPlayerRef = useRef();
    const isAndroid = useRef(Platform.OS == 'android');
    const circularProgressBarAnimationRef = useRef();

    // useState variables
    const [isFavorite, setIsFavorite] = useState(false);
    const [fullScreenEnabled, setFullScreenEnabled] = useState(false);
    const [isPaused, setIsPaused] = useState(true);
    const [activeSection, setActiveSection] = useState([0]);

    // course info variables
    const [courseInfoSubTypeIndex, setCourseInfoSubTypeIndex] = useState(0);
    const [videoIndex, setVideoIndex] = useState(0);

    // Function - handling favorite
    const _handleFavourite = () => {
        setIsFavorite(!isFavorite);
    }

    useEffect(() => {
        if (isAndroid.current) {
            if (fullScreenEnabled == true) {
                Orientation.lockToLandscape();
            } else {
                Orientation.lockToPortrait();
            }
        }
    }, [fullScreenEnabled]);

    useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            videoPlayerRef.current.state.isFullscreen = false;
            setFullScreenEnabled(false);
            return fullScreenEnabled;
        });
        return () => backHandler.remove();
    }, [fullScreenEnabled]);

    // Function - handling course share
    const _shareCourse = async () => {
        await Share.share({
            message: 'course name will be here'
        });
    }

    // handling accordion header
    const _handleAccordionHeader = (index, is_active) => {
        if (is_active == true) {
            setActiveSection([]);
        } else {
            setActiveSection([index]);
        }
    }

    // handling accordion
    const _updateAccordion = (section) => {
        setActiveSection(section);
    }

    // Function - handling video
    const _handleVideo = (index) => {
        setVideoIndex(index);
    }

    // INLINE COMPONENT - accordion header
    const RenderHeader = (section, index, is_active) => {
        return (
            <TouchableOpacity style={[Styles.row, Styles.alignItemCenter, Styles.spaceBetween, is_active ? [Styles.padding16, Styles.backgroundRoseWhite, Styles.borderRadius8] : [Styles.paddingVertical8]]}
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleAccordionHeader(index, is_active)}>
                <View style={[Styles.row, Styles.alignItemCenter]}>
                    {
                        section.icon != null && (
                            <Icon name={section.icon}
                                size={CONSTANTS.Width16}
                                color={COLORS.BALTIC_SEA_DARK}
                                style={[Styles.marginRight8]} />
                        )
                    }
                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                        {section.title}
                    </Text>
                </View>
                <Icon name={'arrow'}
                    size={CONSTANTS.Width16}
                    color={COLORS.BALTIC_SEA_DARK}
                    style={[is_active ? Styles.transForm90 : Styles.transForm270]} />
            </TouchableOpacity>
        )
    }

    // INLINE COMPONENT - Course information section in accordion
    function CourseSection() {
        return (
            <View style={[Styles.paddingVertical16]}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom16, Styles.flexWrap]}>
                    {
                        COURSE_INFO_SUB_TYPES.map((item, index) => {
                            return (
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    key={index}
                                    onPress={() => setCourseInfoSubTypeIndex(index)}
                                    style={[Styles.padding8, Styles.borderRadius32, Styles.marginRight8, index == courseInfoSubTypeIndex && Styles.backgroundColorPalePeach]}>
                                    <Text style={[Styles.notoSansSemiBold, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            )
                        })
                    }
                </View>

                {
                    courseInfoSubTypeIndex == 0 ? (
                        <Fragment>
                            <View style={[Styles.marginBottom16]}>
                                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorMirage]}>
                                    Your resource
                                </Text>
                            </View>

                            <FlatList data={RESOURCE_VIDEOS}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                numColumns={1}
                                showsVerticalScrollIndicator={false}
                                key={'_'}
                                keyExtractor={(item, index) => `key_${index}`}
                                ListFooterComponent={() => (
                                    <PrimaryButton
                                        type={1}
                                        label={'Resume course'}
                                        loading={false}
                                        
                                        onPress={() => setIsPaused(false)} />
                                )}
                                renderItem={({ item, index }) => {
                                    let is_watching = index == videoIndex;
                                    return (
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => _handleVideo(index)}
                                            style={[Styles.marginBottom12, Styles.paddingVertical4, Styles.flexOne]}>
                                            <View style={[Styles.row, Styles.spaceBetween]}>
                                                <View style={[Styles.row, Styles.flexOne]}>
                                                    <Icon name={is_watching ? 'pause-circle' : 'play-circle'}
                                                        size={CONSTANTS.Width24}
                                                        color={is_watching ? 'orange' : COLORS.LOGO_RED}
                                                        style={[Styles.marginRight8]} />

                                                    <View style={[Styles.column, Styles.flexOne]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom6]}>
                                                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                                                                {item.title}
                                                            </Text>

                                                            <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.backgroundColorSilver, Styles.borderRadius4]} />

                                                            <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium]}>
                                                                {item.type == 2 && 'Video '}{item.time}{item.type == 1 && ' read'}
                                                            </Text>
                                                        </View>

                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium, Styles.flexOne]}
                                                            numberOfLines={2}
                                                            ellipsizeMode={'tail'}>
                                                            {item.description} {item.description}
                                                        </Text>
                                                    </View>
                                                </View>

                                                {/* download button */}
                                                {
                                                    item.can_download == true ? (
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            style={[Styles.marginLeft4]}>
                                                            <Icon name={'download'}
                                                                size={CONSTANTS.Width16}
                                                                color={COLORS.BALTIC_SEA} />
                                                        </TouchableOpacity>
                                                    ) : (
                                                        <View style={[Styles.width20]} />
                                                    )
                                                }
                                            </View>
                                        </TouchableOpacity>
                                    )
                                }} />
                        </Fragment>
                    ) : courseInfoSubTypeIndex == 1 ? (
                        <Fragment>
                            <FlatList data={DOWNLOAD_VIDEOS}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                numColumns={1}
                                showsVerticalScrollIndicator={false}
                                key={'-'}
                                keyExtractor={(item, index) => `key_${index}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            style={[Styles.marginBottom12, Styles.paddingVertical4, Styles.flexOne]}>
                                            <View style={[Styles.row, Styles.spaceBetween]}>
                                                <View style={[Styles.row, Styles.flexOne]}>
                                                    <Icon name={'tick-circle'}
                                                        size={CONSTANTS.Width24}
                                                        color={COLORS.CARIBBEAN_GREEN}
                                                        style={[Styles.marginRight8]} />

                                                    <View style={[Styles.column, Styles.flexOne]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom6]}>
                                                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                                                                {item.title}
                                                            </Text>

                                                            <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.backgroundColorSilver, Styles.borderRadius4]} />

                                                            <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium]}>
                                                                {item.type == 2 && 'Video '}{item.time}{item.type == 1 && ' read'}
                                                            </Text>
                                                        </View>

                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorIridium, Styles.flexOne]}
                                                            numberOfLines={2}
                                                            ellipsizeMode={'tail'}>
                                                            {item.description} {item.description}
                                                        </Text>
                                                    </View>
                                                </View>

                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    style={[Styles.marginLeft4]}>
                                                    <Icon name={'download'}
                                                        size={CONSTANTS.Width16}
                                                        color={COLORS.BALTIC_SEA} />
                                                </TouchableOpacity>
                                            </View>
                                        </TouchableOpacity>
                                    )
                                }} />
                        </Fragment>
                    ) : (
                        <Fragment>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _shareCourse()}
                                style={[Styles.row, Styles.alignItemsCenter]}>
                                <Icon name={'share'}
                                    size={CONSTANTS.Width16}
                                    color={COLORS.BALTIC_SEA_DARK}
                                    style={[Styles.marginRight8]} />

                                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                    Share this course
                                </Text>
                            </TouchableOpacity>
                        </Fragment>
                    )
                }
            </View>
        )
    }

    // INLINE COMPONENT - Notes section in accordion
    function NotesSection() {
        return (
            <View style={[Styles.paddingVertical16]}>
                <Text>notes</Text>
            </View>
        )
    }

    // INLINE COMPONENT - announcements section in accordion
    function AnnouncementsSection() {
        return (
            <View style={[Styles.paddingVertical16]}>
                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                    This course will make offline from next week. Consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
                </Text>
            </View>
        )
    }

    return (
        <SafeAreaView Style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'}
                hidden={fullScreenEnabled} />

            {   // hide the ui above the video player when full screen is enabled
                isAndroid.current ? !fullScreenEnabled &&
                    <>
                        <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} />
                        <CustomNavigation title={'Course details'} />
                    </>
                    :
                    <>
                        <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} />
                        <CustomNavigation title={'Course details'} />
                    </>
            }

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                scrollEnabled={!fullScreenEnabled}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                {
                    !fullScreenEnabled && (
                        <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>
                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom4]}>
                                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorWhite]}>
                                    Learn about Jotun interior paints
                                </Text>

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _handleFavourite()}>
                                    <Icon name={'favorites'}        // TODO -  needs to change the icon also
                                        size={CONSTANTS.Width16}
                                        color={isFavorite == true ? COLORS.LOGO_RED : COLORS.WHITE} />
                                </TouchableOpacity>
                            </View>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorWhite]}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
                            </Text>

                            <View style={[Styles.padding12, Styles.borderRadius22, Styles.backgroundColorCloudBurst, Styles.marginTop16]}>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorWhite]}>
                                    Course progress
                                </Text>

                                <View style={[Styles.marginTop20, Styles.marginBottom5]}>
                                    <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>
                                        10% <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17]}>completed</Text>
                                    </Text>
                                </View>

                                {/* progress bar */}
                                <ProgressBar progress={10}
                                    selectedColor={COLORS.LOGO_RED}
                                    unSelectedColor={COLORS.PASTEL_PINK} />

                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                                    <AnimatedCircularProgress ref={circularProgressBarAnimationRef}
                                        rotation={0}
                                        size={12}
                                        width={3}
                                        fill={70}
                                        tintColor={COLORS.WHITE}
                                        duration={1000}
                                        backgroundColor={COLORS.RHINO}
                                        style={[Styles.marginRight8]} />
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorWhite]}>
                                        5 resources remining
                                    </Text>
                                </View>
                            </View>
                        </View>
                    )
                }

                {!fullScreenEnabled && <View style={[Styles.height48, Styles.backgroundColorPrimary]} />}

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, { marginTop: -32 }]}>
                    {
                        !fullScreenEnabled && (
                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                                Introduction to Jotun products
                            </Text>
                        )
                    }

                    <View style={[Styles.marginVertical16, isAndroid.current ?
                        fullScreenEnabled ? [Styles.center, { width: windowHeight, height: windowWidth, }] : [Styles.height220, Styles.fullWidth, Styles.borderRadius16, Styles.backgroundTransparent, Styles.overFlow] :
                        [Styles.height220, Styles.fullWidth, Styles.borderRadius16, Styles.backgroundTransparent, Styles.overFlow]
                    ]}>
                        {
                            isAndroid.current ? (
                                <VideoPlayer source={require('../../../Assets/images/video.mp4')}
                                    ref={videoPlayerRef}
                                    disableBack={true}
                                    disableVolume={true}
                                    fullscreenAutorotate={true}
                                    fullscreenOrientation="landscape"
                                    fullScreen={fullScreenEnabled}
                                    // thumbnail={require('../../../Assets/images/mira-media-thumbnail.png')}
                                    // endWithThumbnail={true}
                                    paused={isPaused}
                                    style={{ ...StyleSheet.absoluteFill, }}
                                    videoStyle={(fullScreenEnabled && [{
                                        backgroundColor: '#000', alignSelf: 'center', height: '90%',
                                        width: '85%',
                                    }])}
                                    onEnd={() => {
                                        videoPlayerRef.current.seekTo(0);
                                        setIsPaused(true);
                                    }}
                                    onEnterFullscreen={() => setFullScreenEnabled(true)}
                                    onExitFullscreen={() => setFullScreenEnabled(false)} />
                            ) : (
                                <VideoPlayerIos video={require('../../../Assets/images/video.mp4')} />
                            )
                        }
                    </View>

                    <Accordion activeSections={activeSection}
                        sections={SECTION_DATA}
                        touchableComponent={View}
                        renderHeader={RenderHeader}
                        renderContent={(section, index, is_active) => index == 0 ? <CourseSection /> : index == 1 ? <NotesSection /> : <AnnouncementsSection />}
                        onChange={_updateAccordion} />

                    <View style={[Styles.height84]} />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}