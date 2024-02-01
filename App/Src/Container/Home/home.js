/**
 * File :Home.js
 * Description:home screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-orientation-locker
 * Version:1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, ScrollView, ImageBackground, StatusBar, Image, TouchableOpacity, FlatList, Modal, TouchableWithoutFeedback } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Orientation from 'react-native-orientation-locker';

// manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import Statusbar from "../../Components/StatusBar/status-bar";
import { PendingCourseCard, SalesPerformanceCard } from "../../Components/Cards";
import { QuizModal } from "../../Components/Modal";
import { ProgressBar } from "../../Components/Other";

export default function Home() {

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [quizModalVisible, setQuizModalVisible] = useState(false);

    useEffect(() => {
        Orientation.lockToPortrait();
    }, []);

    const _openDrawer = () => {
        navigation.openDrawer();
    }

    // handling quiz modal visibility
    const _handleQuizModal = (status) => {
        setQuizModalVisible(status);
    }

    // handle notification 
    function _handleNotification() {
        navigation.navigate('notification');
    }

    return (
        <SafeAreaView Style={[Styles.flexOne]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'}
                translucent={true} />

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

                    <View style={{ height: StatusBar.currentHeight }} />

                    {/* menu, logo and notifications */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginHorizontal28, Styles.marginVertical16]}>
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
                    <View style={[Styles.center, Styles.marginBottom8]}>

                        {/* user image */}
                        <View style={[Styles.heightWidth56, Styles.borderRadius16, Styles.backgroundColorBlueChalk, Styles.overFlow, Styles.marginBottom8]}>
                            <Image source={require('../../../Assets/images/user-profile.png')}
                                style={[Styles.heightWidth56]}
                                resizeMode={'contain'} />
                        </View>

                        {/* user name */}
                        <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight21, Styles.colorWhite]}>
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
                                    <View style={[Styles.row, Styles.alignItemsFlexEnd]}>
                                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorLogoYellow]}>
                                            30
                                        </Text>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight18, Styles.colorWhite]}>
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
                                    <View style={[Styles.row, Styles.alignItemsFlexEnd]}>
                                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorLogoYellow]}>
                                            10
                                        </Text>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight18, Styles.colorWhite]}>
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
                                    <View style={[Styles.row, Styles.alignItemsFlexEnd]}>
                                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorLogoYellow]}>
                                            05
                                        </Text>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight18, Styles.colorWhite]}>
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

                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>

                    {/* sales performance */}
                    <SalesPerformanceCard />

                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginBottom16, Styles.marginTop8, Styles.paddingHorizontal16]}>
                        <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                            Upskill yourself
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLogoRed]}>
                                See all
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <FlatList data={[1, 2, 3, 4, 5]}
                        bounces={false}
                        horizontal={true}
                        overScrollMode={'never'}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={[Styles.paddingHorizontal16]}
                        keyExtractor={(item, index) => `key_${index}`}
                        ItemSeparatorComponent={() => <View style={[Styles.Width16]} />}
                        renderItem={({ item, index }) => {
                            return (
                                <PendingCourseCard data={item}
                                    onPress={() => (setQuizModalVisible(true))} />
                            )
                        }} />

                    <View style={[Styles.height32]} />
                </View>
            </ScrollView>

            {/* {
                quizModalVisible == true && (
                    <QuizModal show={quizModalVisible}
                        onClose={_handleQuizModal} />
                )
            } */}

            {
                quizModalVisible == true && (
                    <Modal statusBarTranslucent
                        animationType={"fade"}
                        transparent={true}
                        visible={quizModalVisible}
                        style={[Styles.backgroundColorBlur]}
                        onRequestClose={() => null}>

                        <TouchableWithoutFeedback onPress={() => _handleQuizModal(false)}>
                            <View style={[Styles.flexOne, Styles.backgroundColorBlur]} />
                        </TouchableWithoutFeedback>

                        {/* name of the  dropdown and list*/}
                        <View style={[Styles.flexGrowOne, Styles.justifyFlexCenter, Styles.alignItemsCenter, Styles.backgroundColorBlur, Styles.padding16]}>
                            <QuizModal type={1}
                                onClose={_handleQuizModal} />
                        </View>
                    </Modal>
                )
            }
        </SafeAreaView>
    )
}