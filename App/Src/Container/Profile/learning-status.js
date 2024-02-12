/**
 * File :learning-status.js
 * Description: learning status screen
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

import React, { useState, useEffect, Fragment } from "react";
import { View, SafeAreaView, StatusBar, ScrollView, Image, Text, FlatList } from "react-native";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";

// course completed data
const COURSE_COMPLETED = [
    {
        id: 1,
        title: 'Sales training: practical sales techniques.',
        section: '14 sections',
        hours: '4',
        completed_date: '12 Nov 2023',
        earned_point: 50
    },
    {
        id: 2,
        title: 'Sales training: practical sales techniques.',
        section: '14 sections',
        hours: '4',
        completed_date: '12 Nov 2023',
        earned_point: 50
    },
    {
        id: 3,
        title: 'Sales training: practical sales techniques.',
        section: '14 sections',
        hours: '4',
        completed_date: '12 Nov 2023',
        earned_point: 50
    },
];

// on going course data
const ON_GOING_COURSE = [
    {
        id: 1,
        title: 'Sales training: practical sales techniques.',
        start_date: '12 Nov 2023',
        earned_point: 50
    },
    {
        id: 2,
        title: 'Sales training: practical sales techniques.',
        start_date: '12 Nov 2023',
        earned_point: 50
    },
    {
        id: 3,
        title: 'Sales training: practical sales techniques.',
        start_date: '12 Nov 2023',
        earned_point: 50
    },
];

// quiz completed data
const QUIZ_COMPLETED = [
    {
        id: 1,
        title: 'Sales training: practical sales techniques.',
        answer: 3,
        question: 5,
        earned_point: 50
    },
    {
        id: 2,
        title: 'Sales training: practical sales techniques.',
        answer: 3,
        question: 5,
        earned_point: 50
    },
    {
        id: 3,
        title: 'Sales training: practical sales techniques.',
        answer: 3,
        question: 5,
        earned_point: 50
    },
];

// video watch data
const VIDEO_WATCH_DATA = [
    {
        id: 1,
        title: 'Sales training: practical sales techniques.',
        time: '4',
        watch_date: '12 Nov 2023',
        earned_point: 50
    },
    {
        id: 2,
        title: 'Sales training: practical sales techniques.',
        time: '4',
        watch_date: '12 Nov 2023',
        earned_point: 50
    },
    {
        id: 3,
        title: 'Sales training: practical sales techniques.',
        time: '4',
        watch_date: '12 Nov 2023',
        earned_point: 50
    },
];

// flash quiz data
const FLASH_QUIZ_DATA = [
    {
        id: 1,
        title: 'Sales training: practical sales techniques.',
        answer: 3,
        question: 5,
        earned_point: 50
    },
    {
        id: 2,
        title: 'Sales training: practical sales techniques.',
        answer: 3,
        question: 5,
        earned_point: 50
    },
    {
        id: 3,
        title: 'Sales training: practical sales techniques.',
        answer: 3,
        question: 5,
        earned_point: 50
    },
];




export default function LearningStatus(props) {
    // useState variable 
    const [data, setData] = useState('');
    const [type, setType] = useState(1);
    const [tabTitle, setTabTitle] = useState('');
    const [cardTitle, setCardTitle] = useState('');
    const [pointTitle, setPointTitle] = useState('');

    // initial call function 
    useEffect(() => {
        _setInitialData(props.route.params.type);
    }, [props.route.params.type]);

    // Function - set initial data 
    function _setInitialData(type) {
        switch (type) {
            case 1: {
                setType(1);
                setTabTitle('No of course completed');
                setCardTitle('3 course completed');
                setPointTitle('earned points');
                setData(COURSE_COMPLETED);
                return;
            }
            case 2: {
                setType(2);
                setTabTitle('On going courses');
                setCardTitle('1 course');
                setPointTitle('points will credit after completing course');
                setData(ON_GOING_COURSE);
                return;
            }
            case 3: {
                setType(3);
                setTabTitle('Quiz completed');
                setCardTitle('3 quizzes completed');
                setPointTitle('points earned');
                setData(QUIZ_COMPLETED);
                return;
            }
            case 4: {
                setType(4);
                setTabTitle('Videos watched');
                setCardTitle('2 videos watched');
                setPointTitle('earned points');
                setData(VIDEO_WATCH_DATA);
                return;
            }
            default: {
                setType(5);
                setTabTitle('Flash quiz');
                setCardTitle('3 quizzes completed');
                setPointTitle('points earned');
                setData(FLASH_QUIZ_DATA);
                return;
            }
        }

    }

    // Function - handle continue learning
    function _handleContinueLearning() {
        console.log('continue learning');
    }

    // INLINE - COMPONENT learning status card
    function LearningStatusCard(props) {
        return (
            <Fragment>
                {/* course status card */}
                < View style={[Styles.borderRadius16, Styles.padding8, Styles.marginBottom8, (type == 1 || type == 2 || type == 4) ? Styles.backgroundColorEarlyDawn : Styles.backgroundColorLilyWhite]} >
                    <View style={[(type == 1 || type == 4) && Styles.row, Styles.spaceBetween]}>
                        <View style={[(type == 1) && Styles.Width164]}>
                            {/* course title */}
                            <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                                {props.data.title}
                            </Text>
                            {/* course start date */}
                            <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4]}>
                                Course started on: 12 Nov 2023
                            </Text>
                        </View>
                        {
                            (type == 1) &&
                            <View style={[Styles.row,Styles.alignItemsFlexStart, Styles.padding4]}>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4]}>
                                    14 sections
                                </Text>
                                <View style={[Styles.heightWidth4, Styles.borderRadius4, Styles.backgroundColorSilver,Styles.marginTop8,Styles.marginHorizontal2]} />
                                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4]}>
                                    4 hours
                                </Text>
                            </View>
                        }

                    </View>
                    {/* course status */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                        <Image source={require('../../../Assets/images/lit.png')}
                            style={[Styles.heightWidth16]} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen, Styles.paddingHorizontal4]}>
                            {props.data.earned_point}
                        </Text>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                            {pointTitle}
                        </Text>
                    </View>
                    {
                        (type == 2) &&
                        <View style={[Styles.marginTop16, Styles.Width136]}>
                            <PrimaryButton
                                type={2}
                                label={'Continue learning'}
                                loading={false}
                                buttonStyle={[Styles.height36, Styles.borderRadius16]}
                                onPress={_handleContinueLearning} />
                        </View>
                    }
                </View >
            </Fragment>

        )

    }


    return (
        <SafeAreaView Style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} />
            <CustomNavigation title={tabTitle} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}

                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height40, Styles.backgroundColorPrimary]} />


                {/* courses data */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>

                    {/* course status */}
                    <View style={[Styles.flexOne, Styles.padding16]}>
                        <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.paddingBottom16]}>
                            {cardTitle}
                        </Text>

                        {/* learning status list */}
                        <View style={[Styles.flexOne]}>
                            <FlatList data={data}
                                bounces={false}
                                horizontal={false}
                                overScrollMode={'never'}
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={(item, index) => `key_${index}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        // learning status card
                                        <LearningStatusCard data={item} />
                                    );
                                }} />

                        </View>

                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}