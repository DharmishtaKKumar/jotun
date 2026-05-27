/**
 * File : quiz-status.js
 * Description: quiz status screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState, useContext, Fragment } from "react";
import { View, ScrollView, Image, Text, FlatList, I18nManager } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";


// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation } from "../../Components/Other";
import { Service } from "../../../Service";
import { AuthContext, I18n } from "../../../Navigator/router";


export default function QuizStatus() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // useState variable
    const [completedQuiz, setCompletedQuiz] = useState([]);

    // initial get data 
    useEffect(() => {
        _getCompletedQuiz();
    }, []);

    // API Function - get quiz completed data
    async function _getCompletedQuiz() {
        let get = true;
        let api = "training/tracking/quiz";
        let params = null;
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setCompletedQuiz(response.data);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    // INLINE - COMPONENT learning status card
    function LearningStatusCard(props) {
        return (
            <Fragment>
                {/* course status card */}
                <View style={[Styles.borderRadius16, Styles.padding8, Styles.marginBottom8, Styles.backgroundColorLilyWhite]}>
                    <View>
                        {/* course title */}
                        <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.textAlignLeft]}>
                            {props.data.quiz_name}
                        </Text>
                        {/* course start date */}
                        {
                           I18nManager.isRTL ?
                                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4, Styles.textAlignLeft]}>
                                    {/* {I18n.t('answered')} {props.data.answered_questions} {I18n.t('out_of')}  {props.data.total_questions} {I18n.t('questions')} */}
                                    {props.data.answered_questions} {I18n.t('question_out')} {props.data.total_questions} {I18n.t('it_has_been_answered')}
                                </Text>
                                :
                                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4, Styles.textAlignLeft]}>
                                    Answered {props.data.answered_questions} out of {props.data.total_questions} question 
                                </Text>
                        }
                    </View>
                    {/* course status */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                        {/* <Image source={require('../../../Assets/images/lit.png')}
                            style={[Styles.heightWidth16]} /> */}
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen, Styles.paddingHorizontal4]}>
                            {props.data.points}
                        </Text>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                            {I18n.t('points_earned_quiz_file')}
                        </Text>
                    </View>
                </View>
            </Fragment>
        )
    }

    return (
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
                    edges={['top']}
                    forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={I18n.t('quiz_completed')} back_navigation={true}/>

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
              style={[Styles.fullHeight, Styles.backgroundColorWhite]}

                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height40, Styles.backgroundColorNavyBlue]} />


                {/* courses data */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>

                    {/* course status */}
                    <View style={[Styles.flexOne, Styles.padding16]}>
                        <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.paddingBottom16]}>
                            {completedQuiz.completed_quiz} {(completedQuiz.completed_quiz == 1) ? I18n.t('test_completed_status_file') : I18n.t('quizes_completed')}
                        </Text>

                        {/* learning status list */}
                        <View style={[Styles.flexOne]}>
                            <FlatList data={completedQuiz.data}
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