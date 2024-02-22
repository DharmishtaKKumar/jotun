/**
 * File : flash-video.js
 * Description: flash video screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-orientation-locker, react-native-video-cache,react-native-safe-area-context,
 * Version:1.1
 */

import React, { useState, useRef, useEffect } from "react";
import { View, Text, StatusBar, ScrollView, TouchableOpacity, StyleSheet, Image, FlatList, ImageBackground, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import convertToProxyURL from 'react-native-video-cache';
import Orientation from 'react-native-orientation-locker';
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import VideoPlayer from '../../Plugins/VideoPlayer';
import { Chip } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";

const SNIPPET_VIDEOS = [
    {
        id: 1,
        image: require('../../../Assets/images/snippet-1.png'),
        title: 'What is mixer?',
        description: 'Lorem ipsum'
    },
    {
        id: 2,
        image: require('../../../Assets/images/snippet-2.png'),
        title: 'What is sales?',
        description: 'Lorem ipsum'
    },
    {
        id: 3,
        image: require('../../../Assets/images/snippet-1.png'),
        title: 'What is mixer?',
        description: 'Lorem ipsum'
    },
    {
        id: 4,
        image: require('../../../Assets/images/snippet-2.png'),
        title: 'What is sales?',
        description: 'Lorem ipsum'
    },
];

export default function FlashVideo() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variables
    const navigation = useNavigation();

    // reference variables
    const videoPlayerRef = useRef();

    // useState variables
    const [isPaused, setIsPaused] = useState(false);
    const [isVideoCompleted, setIsVideoCompleted] = useState(false);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => Orientation.lockToPortrait());
        console.log('paltform type :;=>', Platform.OS);
        return unsubscribe;
    }, [navigation]);

    // Function - handling back button
    const _handleBack = () => {
        navigation.goBack();
    }

    // Function - playing new video
    const _handlePlayNewVideo = () => {
        setIsVideoCompleted(false);         // TODO: needs to update the new video when implementing the api's
        setIsPaused(false);
    }

    // Function - going back to the upSkill tab
    const _handleMoreVideos = () => {
        navigation.navigate('learn', { tab: 2 });
    }

    // Inline component - video content
    function VideoContent() {
        return (
            <View style={[Styles.padding16]}>
                <View style={[Styles.rowCenter, Styles.flexWrap, Styles.marginBottom8]}>
                    {
                        ['Sales', 'Technology', 'Skill develop'].map((item, index) => (
                            <Chip key={index}
                                type={1}
                                item={item}
                                isDisabled={true}
                                chipStyle={[Styles.backgroundColorWhite]} />
                        ))
                    }
                </View>

                <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorWhite]}
                    ellipsizeMode={'tail'}
                    numberOfLines={2}>
                    Learn about Jotun interior paints Learn about Jotun interior paints
                </Text>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne,{ paddingTop: -insets.top }]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={isVideoCompleted ? 'dark-content' : 'light-content'}
                backgroundColor={'transparent'} />

            <TouchableOpacity style={[Styles.position, Styles.top16, Styles.left16, Styles.activeZIndex, (Platform.OS == 'ios') ? Styles.marginTop32 : Styles.marginTop16]}
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleBack()}>
                <Icon name={'arrow-left'}
                    size={CONSTANTS.Width24}
                    color={isVideoCompleted ? COLORS.BALTIC_SEA_DARK : COLORS.WHITE} />
            </TouchableOpacity>

            {
                isVideoCompleted == false ? (
                    <View style={[Styles.flexOne]}>
                        <VideoPlayer source={{ uri: convertToProxyURL('https://player.vimeo.com/external/473881588.sd.mp4?s=f6f68af86fd0dd0bd645c489c926dc2ca01f5193&profile_id=165&oauth2_token_id=57447761') }}
                            ref={videoPlayerRef}
                            disableBack={true}
                            disableVolume={true}
                            fullscreenAutorotate={false}
                            showSeekBar={false}
                            fullScreen={false}
                            resizeMode={'cover'}
                            paused={isPaused}
                            showOnStart={false}
                            style={[{ ...StyleSheet.absoluteFill, }]}
                            videoStyle={[Styles.fullWidth, Styles.fullHeight]}
                            videoContent={() => <VideoContent />}
                            onEnd={() => setIsVideoCompleted(true)}
                            tapAnywhereToPause={false} />
                    </View>
                ) : (
                    <ScrollView showsVerticalScrollIndicator={false}
                        bounces={false}
                        keyboardShouldPersistTaps={'always'}
                        style={[Styles.fullHeight]}
                        contentContainerStyle={[Styles.flexGrowOne]}
                        overScrollMode={'never'}>
                        <View style={[{ height: StatusBar.currentHeight }]} />

                        <Image source={require('../../../Assets/images/video-reward.png')}
                            style={[Styles.alignSelfCenter, Styles.width218, Styles.height141, Styles.marginTop56]}
                            resizeMode={'contain'} />

                        <View style={[Styles.marginTop14, Styles.marginBottom8, Styles.row, Styles.center]}>
                            <Image source={require('../../../Assets/images/lit.png')}
                                style={[Styles.heightWidth40]}
                                resizeMode={'contain'} />
                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize40, Styles.colorCarminePink]}>
                                35
                            </Text>
                        </View>

                        <Text style={[Styles.playfairDisplayRegular, Styles.fontSize16, Styles.lineHeight21, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                            Watch points rewards added to your profile
                        </Text>

                        <View style={[Styles.marginTop4]}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDavyGrey, Styles.textAlignCenter]}>
                                Watch more videos to earn more rewards.
                            </Text>
                        </View>

                        <View style={[Styles.fullWidth, Styles.backgroundColorSnowDrift, Styles.borderRadius8, Styles.paddingVertical14, Styles.paddingHorizontal12, Styles.marginTop18]}>
                            <View style={[Styles.rowCenter, Styles.marginBottom14]}>
                                <Icon name={'video-octagon'}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.LOGO_RED}
                                    style={[Styles.marginRight8]} />
                                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                    Other snippet videos
                                </Text>
                            </View>

                            <FlatList data={SNIPPET_VIDEOS}
                                bounces={false}
                                overScrollMode={'never'}
                                horizontal={true}
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={(item, index) => `key-${index}`}
                                ItemSeparatorComponent={() => <View style={[Styles.width20]} />}
                                renderItem={({ item, index }) => {
                                    return (
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => _handlePlayNewVideo()}>
                                            <ImageBackground source={item.image}
                                                resizeMode={'contain'}
                                                style={[Styles.Width138, Styles.height78, Styles.justifyFlexEnd]}
                                                imageStyle={[Styles.borderRadius8]}>

                                                <View style={[Styles.borderRadius8, Styles.overFlow]}>

                                                    {/* time */}
                                                    <View style={[Styles.marginBottom3, Styles.marginRight6, Styles.center, Styles.borderRadius4, Styles.height20, Styles.alignSelfFlexEnd, Styles.paddingHorizontal6, { backgroundColor: '#0F0F0FCC' }]}>
                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorWhite]}>
                                                            2:40
                                                        </Text>
                                                    </View>

                                                    {/* see bar */}
                                                    <View style={[Styles.fullWidth, Styles.height3, Styles.backgroundColorWhite40]}>
                                                        <View style={[Styles.width20, Styles.height3, Styles.backgroundColorLogoRed]} />
                                                    </View>
                                                </View>
                                            </ImageBackground>

                                            <View style={[Styles.marginTop6, Styles.marginBottom2]}>
                                                <Text numberOfLines={1}
                                                    ellipsizeMode={'tail'}
                                                    style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                                    {item.title}
                                                </Text>
                                            </View>
                                            <Text numberOfLines={1}
                                                ellipsizeMode={'tail'}
                                                style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDavyGrey]}>
                                                {item.description}
                                            </Text>
                                        </TouchableOpacity>
                                    )
                                }} />
                        </View>

                        <View style={[Styles.margin24]}>
                            <PrimaryButton type={1}
                                label={'Browse more videos'}
                                loading={false}
                                onPress={_handleMoreVideos} />
                        </View>
                    </ScrollView>
                )
            }
        </SafeAreaView >
    )
}