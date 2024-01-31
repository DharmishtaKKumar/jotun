/**
 * File :quiz.js
 * Description: Quiz modal component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React, { useState, useEffect, Fragment } from 'react';
import { View, Text, TouchableOpacity, Image, Modal, TouchableWithoutFeedback } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../Button';

const QUESTIONARY = [
    {
        question: 'What is the primary purpose of primer in painting?',
        answers: [
            'Adds shine',
            'Promotes adhesion',
            'Dries quick',
            'Changes color',
        ],
        correct_answer_index: 0,
        hint: 'Enhances paints grip for a smooth and durablefinish.'
    },
    {
        question: 'Which base color can be added to create various shades?',
        answers: [
            'White',
            'Black',
            'Yellow',
            'Red',
        ],
        correct_answer_index: 3,
        hint: 'Lightens and adjusts tones without changing the hue.'
    },
    {
        question: 'How does humidity affect paint drying?',
        answers: [
            'Speeds up drying',
            'Has no effect',
            'Slows down drying',
            'Changes paint color',
        ],
        correct_answer_index: 2,
        hint: 'Moisture can extend drying time, affecting the finish quality.'
    },
];

export default function QuizModal(props) {

    // useState variables
    const [modalVisible, setModalVisible] = useState(props.show);
    const [quizStatus, setQuizStatus] = useState(1);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState([]);

    useEffect(() => {
        setModalVisible(props.show);
    }, [props.show]);

    const _onClose = () => {
        props.onClose(false);
    }

    // handling play now
    const _handlePlayNow = () => {
        setQuizStatus(2);
    }

    // Function - handling take new quiz
    const _handleTakeNewQuiz = () => {
        setQuestionIndex(0);
        setAnswers([]);
        setQuizStatus(1);
    }

    // Function - handling answer
    const _handleAnswer = (index) => {
        let arr = answers;
        arr = arr.concat(index);
        console.log('arr |', arr);
        setAnswers(arr);
        if (questionIndex == QUESTIONARY.length - 1) {
            setQuizStatus(3);
        } else {
            setQuestionIndex(questionIndex + 1);
        }
    }

    // INLINE COMPONENT - quiz intro card
    function QuizIntro() {
        return (
            <Fragment>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.position, Styles.right16, Styles.top16]}
                    onPress={() => _onClose()}>
                    <Icon name={'close'}
                        size={CONSTANTS.Width24}
                        color={COLORS.BALTIC_SEA} />
                </TouchableOpacity>

                <Image source={require('../../../Assets/images/quiz-gift.png')}
                    style={[Styles.width184, Styles.height123, Styles.alignSelfCenter, Styles.marginTop16]}
                    resizeMode={'contain'} />

                <View style={[Styles.marginVertical8]}>
                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize24, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                        Colorful creations quiz challenge!
                    </Text>
                </View>

                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight22, Styles.colorDavyGrey, Styles.textAlignCenter]}>
                    Dive into the world of paint and pigments.
                </Text>

                <View style={[Styles.row, Styles.center, Styles.marginTop16, Styles.marginBottom8]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                        Paly and earn
                    </Text>

                    <Image source={require('../../../Assets/images/lit.png')}
                        style={[Styles.heightWidth16, Styles.marginLeft4]}
                        resizeMode={'contain'} />
                    <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                        50 <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17]}>points</Text>
                    </Text>
                </View>

                <View style={[Styles.row, Styles.center, Styles.marginBottom26]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                        Average playing time
                    </Text>

                    <Image source={require('../../../Assets/images/clock.png')}
                        style={[Styles.heightWidth16, Styles.marginHorizontal4]}
                        resizeMode={'contain'} />
                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                        1 mins
                    </Text>
                </View>

                <View style={[Styles.marginHorizontal8, Styles.marginBottom8]}>
                    <PrimaryButton label={'Play now'}
                        loading={false}
                        onPress={_handlePlayNow} />
                </View>

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.padding16, Styles.alignSelfCenter]}
                    onPress={() => _onClose()}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                        Skip for now
                    </Text>
                </TouchableOpacity>
            </Fragment>
        )
    }

    // INLINE COMPONENT - quiz outro card
    function QuizOutro() {
        return (
            <Fragment>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.position, Styles.right16, Styles.top16]}
                    onPress={() => _onClose()}>
                    <Icon name={'close'}
                        size={CONSTANTS.Width24}
                        color={COLORS.BALTIC_SEA} />
                </TouchableOpacity>

                <Image source={require('../../../Assets/images/trophy.png')}
                    style={[Styles.width182, Styles.height137, Styles.alignSelfCenter]}
                    resizeMode={'contain'} />

                <View style={[Styles.row, Styles.center, Styles.marginTop24, Styles.marginBottom12]}>
                    <Text style={[Styles.playfairDisplayRegular, Styles.fontSize20, Styles.colorDarkJungleGreen]}>
                        Congratulations
                    </Text>
                </View>

                <Text style={[Styles.notoSansSemiBold, Styles.fontSize40, Styles.lineHeight56, Styles.colorLogoYellow, Styles.textAlignCenter]}>
                    35
                </Text>

                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                    Points earned
                </Text>

                <View style={[Styles.marginTop16, Styles.marginBottom24]}>
                    <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                        That's so great. You have completed <Text style={[Styles.notoSansSemiBold, Styles.colorLogoYellow]}>2/3</Text> questions.
                    </Text>
                </View>

                <View style={[Styles.marginHorizontal8, Styles.marginBottom16]}>
                    <PrimaryButton label={'Take new quiz'}
                        loading={false}
                        onPress={_handleTakeNewQuiz} />
                </View>

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.marginHorizontal8, Styles.padding16, Styles.borderRadius48, Styles.borderWidth1, Styles.borderColorMercury]}
                    onPress={() => _onClose()}>
                    <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDavyGrey, Styles.textAlignCenter]}>
                        Back to home
                    </Text>
                </TouchableOpacity>
            </Fragment>
        )
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            style={[Styles.backgroundColorBlur]}
            onRequestClose={() => null}>

            <TouchableWithoutFeedback onPress={() => _onClose()}>
                <View style={[Styles.flexOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            {/* name of the  dropdown and list*/}
            <View style={[Styles.flexGrowOne, Styles.justifyFlexCenter, Styles.alignItemsCenter, Styles.backgroundColorBlur, Styles.padding16]}>
                <View style={[Styles.fullWidth, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorWhite]}>
                    {
                        quizStatus == 1 ? (
                            <QuizIntro />
                        ) : quizStatus == 3 ? (
                            <QuizOutro />
                        ) : (
                            <Fragment>
                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                                        <Image source={require('../../../Assets/images/question-circle.png')}
                                            style={[Styles.heightWidth16, Styles.marginRight4]}
                                            resizeMode={'contain'} />

                                        <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight22, Styles.colorDavyGrey]}>
                                            {`${questionIndex + 1}/${QUESTIONARY.length}`}
                                        </Text>
                                    </View>

                                    <View style={[Styles.paddingVertical4, Styles.paddingHorizontal8, Styles.borderRadius16, Styles.backgroundColorLogoYellow, Styles.row, Styles.alignItemsCenter]}>
                                        <Image source={require('../../../Assets/images/lit.png')}
                                            style={[Styles.heightWidth16]}
                                            resizeMode={'contain'} />
                                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>
                                            50 <Text style={[Styles.notoSansRegular, Styles.fontSize12]}>points</Text>
                                        </Text>
                                    </View>

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _onClose()}>
                                        <Icon name={'close'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.BALTIC_SEA} />
                                    </TouchableOpacity>
                                </View>

                                <View style={[Styles.marginBottom28]}>
                                    <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                        {QUESTIONARY[questionIndex].question}
                                    </Text>
                                </View>

                                {
                                    QUESTIONARY[questionIndex].answers.map((item, index) => {
                                        return (
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                key={index}
                                                onPress={() => _handleAnswer(index)}
                                                style={[Styles.paddingVertical8, Styles.marginHorizontal24, Styles.borderRadius38, Styles.borderWidth1, Styles.borderColorMercury, index != 4 && Styles.marginBottom8]}>
                                                <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                    {item}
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
                                            Hint
                                        </Text>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                                            {QUESTIONARY[questionIndex].hint}
                                        </Text>
                                    </View>
                                </View>
                            </Fragment>
                        )
                    }
                </View>
            </View>
        </Modal>
    )
}