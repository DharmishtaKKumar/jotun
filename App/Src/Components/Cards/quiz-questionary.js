/**
 * File :quiz-questionary.js
 * Description: Quiz questionary component for QuizModal and Quiz container
 * Author URI : https://evoqins.com
 * Integrations: react-native-circular-progress,react-native-encrypted-storage
 * Version:1.1
*/

import React, { useState, useEffect, Fragment, useRef } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { useNavigation } from '@react-navigation/native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { PrimaryButton, SecondaryButton } from '../Button';
import { Easing } from 'react-native-reanimated';
import { Service } from '../../../Service';
import { I18n } from '../../../Navigator/router';

export default function QuizQuestionary(props) {

    // reference variables
    const circularProgressBarAnimationRef = useRef();

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [quizStatus, setQuizStatus] = useState(1);
    const [questionary, setQuestionary] = useState(props.data);
    const [totalPoints, setTotalPoints] = useState(props.totalPoints);
    const [questionIndex, setQuestionIndex] = useState(props.questionIndex);
    const [answers, setAnswers] = useState([]);
    const [timer, setTimer] = useState(30);
    const [clearTimer, setClearTimer] = useState(false);
    const [answerLoading, setAnswerLoading] = useState(false);
    const [nextQuizId, setNextQuizId] = useState(null);
    const [resultStatus, setResultStatus] = useState(false);

    const [quizResult, setQuizResult] = useState({
        points_earned: 0,
        correct_answers: 0
    });
 
    // type-2 variables
    const [isAnswered, setIsAnswered] = useState(false);

    useEffect(() => {
        setQuestionary(props.data);
    }, [props.data]);

    useEffect(() => {
        if (props.data.length > 0 && props.data[questionIndex].is_completed && props.type == 2) {
            setIsAnswered(true);
        }
    }, [questionIndex]);

    useEffect(() => {
        // countdown for picking answer
        var tick = setTimeout(() => {
            // console.log('tick');
            if (quizStatus == 1 && timer > 0) {
                setTimer(timer - 1);
            }
        }, 1000);

        // if customer has not attempted the answer within time calling the
        // submit answer api with null to tell the backend that it is not answered
        if (quizStatus == 1 && timer == 0) {
            _handleAnswer(null);
        }

        if (clearTimer == true) {
            clearTimeout(tick);
        }

        // clearing countdown
        return () => clearTimeout(tick);
    }, [timer, quizStatus, clearTimer]);

    useEffect(() => {
        if (quizStatus == 1) {
            setTimer(30);
        }
    }, [questionIndex]);

    const _onClose = () => {
        if (props.type == 1) {
            props.onClose(false);
        } else {
            props.onClose();
        }
    }

    // Function -  navigating to my points screen
    const _handleViewPoints = () => {
        props.onClose(false);
        navigation.navigate('my-points');
    }

    // Function - handling take new quiz
    const _handleTakeNewQuiz = () => {
        setQuestionIndex(0);
        setQuizStatus(1);
        setClearTimer(false);
        navigation.pop(2);
        if (nextQuizId != null) {
            navigation.navigate('quiz-summary', {
                id: nextQuizId
            });
        }
    }

    // Function - handling primary button of type-2
    const handlePrimaryButton = (is_last) => {
        if (is_last == true) {
            setQuizStatus(2);
        } else {
            setClearTimer(false);
            setQuestionIndex(questionIndex + 1);
            setTimer(30);
        }
        setIsAnswered(false);
    }

    // API - submitting answer
    const _handleAnswer = async (id) => {
        // if (id == null) {           // flash quiz(type-1) with no answer selected with in time
        if (false) {
            if (questionIndex == questionary.length - 1) {
                setQuizStatus(2);
            } else {
                setQuestionIndex(questionIndex + 1);
            }
        } else {
            let get = false;
            let api = "training/quiz/submit-answer";
            let params = {
                quiz_id: questionary[questionIndex].quiz_id,
                question_id: questionary[questionIndex].question_id,
                answer_id: id
            };

            try {
                setAnswerLoading(true);
                let response = await Service(get, api, params);
                console.log(api, 'response |', { params }, JSON.stringify(response));

                if (response.status_code == 200) {
                    if (response.data.is_quiz_completed == true) {
                        let arr = response.data.questionnaire.filter((item) => item.result.entered_answer == item.result.correct_answer);
                        console.log('arr |', arr);
                        console.log('result status ::=>', response.data.questionnaire);
                        let result = arr.length / response.data.questionnaire.length * 100;
                        if (result > 35) {
                            setResultStatus(true);
                        } else {
                            setResultStatus(false);
                        }
                        setQuizResult({
                            points_earned: response.data.points != null ? response.data.points : 0,
                            correct_answers: arr.length
                        });

                    }

                    if (props.type == 1) {
                        if (response.data.is_quiz_completed == true) {
                            setQuizStatus(2);
                        } else {
                            setQuestionIndex(questionIndex + 1);
                        }
                    } else {
                        setQuestionary(response.data.questionnaire);
                        setNextQuizId(response.data.next_quiz_id);
                        setIsAnswered(true);
                    }
                }
                setAnswerLoading(false);
            } catch (error) {
                console.log(api, 'error |', error);
            }
        }
    }

    // INLINE COMPONENT - quiz outro card
    function QuizOutro() {
        return (
            <Fragment>
                {
                    props.type == 1 && (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.position, Styles.right16, Styles.top16]}
                            onPress={() => _onClose()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BALTIC_SEA} />
                        </TouchableOpacity>
                    )
                }

                {
                    (props.data[questionIndex].is_completed) ?
                        <View style={[Styles.flexOne, Styles.center]}>
                            <Text style={[Styles.notoSansSemiMedium, Styles.fontSize20, Styles.colorDarkJungleGreen, Styles.paddingVertical16]}>{I18n.t('quiz_completed')}</Text>
                        </View>
                        :
                        <View>
                            <Image source={(resultStatus) ? require('../../../Assets/images/win.gif') : require('../../../Assets/images/trophy.png')}
                                style={[Styles.alignSelfCenter, (resultStatus) ? [Styles.width182, Styles.height137] : [Styles.heightWidth94, Styles.marginTop32]]}
                                resizeMode={'contain'} />

                            <View style={[Styles.row, Styles.center, props.type == 1 ? [Styles.marginTop24, Styles.marginBottom8] : [Styles.marginTop40, Styles.marginBottom12]]}>
                                <Text style={[Styles.colorDarkJungleGreen, props.type == 1 ? [Styles.playfairDisplayRegular, Styles.fontSize20] : [Styles.playfairDisplayMedium, Styles.fontSize24]]}>
                                    {(resultStatus) ? I18n.t('cong_celeb') : I18n.t('better_luck_next_time_with_emoji')}
                                </Text>
                            </View>

                            <View style={[Styles.row, Styles.center]}>
                                {/* {
                                    (props.type == 2 && resultStatus) && (
                                        <Image source={require('../../../Assets/images/lit.png')}
                                            style={[Styles.heightWidth40]}
                                            resizeMode={'contain'} />
                                    )
                                } */}
                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize40, Styles.lineHeight56, Styles.textAlignCenter, props.type == 1 ? [Styles.colorLogoYellow] : [Styles.colorCarminePink]]}>
                                    {quizResult.points_earned}
                                </Text>
                            </View>

                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                {I18n.t('points_earned')}
                            </Text>

                            <View style={[Styles.marginTop16, Styles.paddingHorizontal24, props.type == 1 ? [Styles.marginBottom24] : [Styles.marginBottom70]]}>
                                <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                    {(resultStatus) && I18n.t('thats_so_great')} {I18n.t('you_have_answered_correctly')} {props.type == 1 ? <Text style={[Styles.notoSansSemiBold, Styles.colorLogoYellow]}>{quizResult.correct_answers}/{questionary.length}</Text> : `${quizResult.correct_answers} ${I18n.t('out_of')} ${questionary.length}`} {I18n.t('questoins_dot')}
                                </Text>
                            </View>
                        </View>
                }


                <View style={[Styles.marginHorizontal8, Styles.marginBottom16]}>
                    {/* <PrimaryButton type={1}
                        label={I18n.t('view_points')}
                        loading={false}
                        onPress={_handleViewPoints} /> */}
                                                                     <PrimaryButton type={1}
                                                            label={I18n.t('view_points')}
                                                                        loading={false}
                                                                        buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                                                        buttonTextStyle={[Styles.colorNavy]}
                                                                    onPress={_handleViewPoints} />
                </View>

                <View style={[Styles.marginHorizontal8]}>
                    <SecondaryButton label={(props.type == 1) ? I18n.t('back_to_home') : I18n.t('back_to_course')}
                        loading={false}
                        onPress={_onClose} />
                </View>
            </Fragment>
        )
    }

    return (
        <View style={[Styles.fullWidth, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorWhite, props.type == 2 && [Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32], props.type == 1 && [Styles.maxHeightFull95]]}>
            {
                quizStatus == 2 ? (
                    <QuizOutro />
                ) : (
                    <ScrollView showsVerticalScrollIndicator={false}
                        bounces={false}
                        keyboardShouldPersistTaps={'always'}
                        scrollEnabled={props.type == 1}     // enabled only in modal and not required in type-2 as it is already nested in the container file
                        overScrollMode={'never'}>
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                            <View style={[Styles.row, Styles.alignItemsCenter]}>
                                <Image source={require('../../../Assets/images/question-circle.png')}
                                    style={[Styles.heightWidth16, Styles.marginRight4]}
                                    resizeMode={'contain'} />

                                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight22, Styles.colorDavyGrey]}>
                                    {`${questionIndex + 1}/${questionary.length}`}
                                </Text>
                            </View>

                            <View style={[Styles.paddingVertical4, Styles.paddingHorizontal8, Styles.borderRadius16, Styles.backgroundColorLogoYellow, Styles.row, Styles.alignItemsCenter]}>
                                {/* <Image source={require('../../../Assets/images/lit.png')}
                                    style={[Styles.heightWidth16]}
                                    resizeMode={'contain'} /> */}
                                <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>
                                    {totalPoints} <Text style={[Styles.notoSansRegular, Styles.fontSize12]}>{I18n.t('sc_points')}</Text>
                                </Text>
                            </View>

                            {
                                props.type == 1 && (
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _onClose()}>
                                        <Icon name={'close'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.BALTIC_SEA} />
                                    </TouchableOpacity>
                                )
                            }
                        </View>

                        <View style={[props.type == 2 && [Styles.position, Styles.top0, Styles.left0, Styles.right0]]}>
                            {
                                (!props.data[questionIndex].is_completed) &&
                                <AnimatedCircularProgress ref={circularProgressBarAnimationRef}
                                    rotation={0}
                                    size={60}
                                    width={1}
                                    easing={Easing.linear}
                                    prefill={100}
                                    fill={(timer / 30) * 100}
                                    tintColor={COLORS.LOGO_RED}
                                    duration={timer == 30 ? 0 : 1000}
                                    backgroundColor={COLORS.GREEN_WHITE}
                                    style={Styles.alignSelfCenter}
                                    children={() => <Text style={[Styles.notoSansSemiBold, Styles.fontSize24, Styles.lineHeight33, Styles.colorDarkJungleGreen]}>{timer}</Text>} />
                            }
                        </View>

                        <View style={[props.type == 1 ? [Styles.marginTop24] : [Styles.marginTop40, Styles.borderRadius16, Styles.paddingHorizontal8, Styles.paddingBottom16, Styles.paddingTop24, Styles.backgroundColorCatskillWhite]]}>
                            <View style={[Styles.marginBottom24]}>
                                <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                    {questionary[questionIndex].question}
                                </Text>
                            </View>

                            {
                                questionary[questionIndex].answers.map((item, index) => {
                                    let is_right_answer = false;
                                    let is_wrong_answer = false;

                                    // if user completes the question only we have to show the answers(correct or wrong)
                                    // if entered answer and result answer are same in result object, user selected correct answer and we can show only correct answer
                                    // if entered answer and result answer are not same in result object, user selected wrong answer and we have to show both correct and wrong answers
                                    if (questionary[questionIndex].is_completed == true) {
                                        if (questionary[questionIndex].result.entered_answer == questionary[questionIndex].result.correct_answer && item.id == questionary[questionIndex].result.entered_answer) {
                                            is_right_answer = true;         // correct answer selected
                                        }
                                        if (questionary[questionIndex].result.entered_answer != questionary[questionIndex].result.correct_answer) {
                                            if (questionary[questionIndex].result.correct_answer == item.id) {
                                                is_right_answer = true;     // wrong answer selected and showing this is the correct answer
                                            }
                                            if (questionary[questionIndex].result.entered_answer == item.id) {
                                                is_wrong_answer = true;     // wrong answer selected and showing this is the entered answer
                                            }
                                        }
                                    }

                                    return (
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            key={index}
                                            disabled={timer == 0 || isAnswered || answerLoading}
                                            onPress={() => _handleAnswer(item.id)}
                                            style={[Styles.row, Styles.spaceBetween, Styles.center, Styles.paddingVertical8, Styles.paddingHorizontal16, Styles.marginHorizontal24, Styles.borderRadius38, Styles.borderWidth3, index != 4 && Styles.marginBottom8, Styles.borderColorMercury,
                                            is_wrong_answer && [Styles.borderColorLogoRed, { backgroundColor: '#F9D4D5' }],
                                            is_right_answer && [Styles.borderColorLogoYellow, Styles.backgroundColorEggSour]
                                            ]}>
                                            <View>
                                                {
                                                    (is_wrong_answer || is_right_answer) && (
                                                        <Icon name={is_wrong_answer ? 'close' : 'tick'}
                                                            size={CONSTANTS.Width24}
                                                            color={is_wrong_answer ? COLORS.LOGO_RED : COLORS.LOGO_YELLOW} />
                                                    )
                                                }
                                            </View>

                                            <Text
                                                style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter,
                                                isAnswered && (
                                                    (!is_wrong_answer && !is_right_answer) && [Styles.colorDavyGrey]
                                                )]}>
                                                {item.answers}
                                            </Text>
                                        </TouchableOpacity>
                                    )
                                })
                            }

                            <View style={[Styles.padding8, Styles.row, Styles.backgroundColorLavenderMist, Styles.borderRadius16, Styles.marginTop16]}>
                                <Icon name={'info-circle'}
                                    size={CONSTANTS.Width16}
                                    color={COLORS.BALTIC_SEA_DARK} />

                                <View style={[Styles.marginLeft4]}>
                                    <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                                        {I18n.t('hint')}
                                    </Text>
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                                        {questionary[questionIndex].hint}
                                    </Text>
                                </View>
                            </View>
                        </View>

                        {
                            (props.type == 2) && (
                                questionIndex != questionary.length - 1 ? (
                                    <View style={[Styles.marginTop16]}>
                                        <PrimaryButton type={1}
                                            label={I18n.t('next')}
                                            loading={false}
                                            isDisabled={isAnswered == false}
                                            onPress={() => handlePrimaryButton(false)} />
                                        {
                                            (props.data[questionIndex].is_completed == false) &&
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                onPress={() => _onClose()}
                                                style={[Styles.alignSelfCenter, Styles.padding16]}>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight17, Styles.colorPrimary, { borderBottomWidth: 1, borderBottomColor: COLORS.PRIMARY_COLOR }]}>
                                                    {I18n.t('quit_quiz')}
                                                </Text>
                                            </TouchableOpacity>
                                        }

                                    </View>
                                ) : (
                                    <View style={[Styles.marginTop16]}>
                                        {/* <PrimaryButton type={1}
                                            label={I18n.t('submit_and_view_score')}
                                            loading={false}
                                            onPress={() => handlePrimaryButton(true)} /> */}
                                              <PrimaryButton type={1}
                                                           label={I18n.t('submit_and_view_score')}
                                                                        loading={false}
                                                                        buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                                                        buttonTextStyle={[Styles.colorNavy]}
                                                                  onPress={() => handlePrimaryButton(true)} />
                                    </View>
                                )
                            )
                        }
                    </ScrollView>
                )
            }
        </View>
    )
}