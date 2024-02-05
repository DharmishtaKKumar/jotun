/**
 * File :quiz.js
 * Description: Quiz modal component
 * Author URI : https://evoqins.com
 * Integrations: react-native-circular-progress
 * Version:1.1
*/

import React from 'react';
import { View, Modal, TouchableWithoutFeedback, StatusBar } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import QuizQuestionary from '../Cards/quiz-questionary';

export default function QuizModal(props) {

    // reference variables
    const circularProgressBarAnimationRef = useRef();

    // useState variables
    const [quizStatus, setQuizStatus] = useState(props.type == 1 ? 1 : 2);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [timer, setTimer] = useState(30);

    // type-2 variables
    const [answeredIndex, setAnsweredIndex] = useState(null);

    useEffect(() => {
        // countdown for picking answer
        const tick = setTimeout(() => {
            if (quizStatus == 2 && timer > 0) {
                setTimer(timer - 1);
            }
        }, 1000);

        // handling next step
        // if (quizStatus == 2 && timer == 0){
        //     _handleAnswer(null);
        // }

        // clearing countdown
        return () => clearTimeout(tick);
    }, [timer, quizStatus]);

    useEffect(() => {
        if (quizStatus == 2) {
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

    // handling play now
    const _handlePlayNow = () => {
        setQuizStatus(2);
    }

    // Function - handling take new quiz
    const _handleTakeNewQuiz = () => {
        setQuestionIndex(0);
        setAnswers([]);
        setQuizStatus(props.type == 1 ? 1 : 2);
    }

    // Function - handling answer
    const _handleAnswer = (index) => {
        if (props.type == 1) {
            let arr = answers;
            arr = arr.concat(index);
            setAnswers(arr);
            if (questionIndex == QUESTIONARY.length - 1) {
                setQuizStatus(3);
            } else {
                setQuestionIndex(questionIndex + 1);
            }
        } else {
            setAnsweredIndex(index);
        }
    }

    // Function - handling primary button of type-2
    const handlePrimaryButton = (is_last) => {
        let arr = answers;
        arr = arr.concat(answeredIndex);
        setAnswers(arr);
        if (is_last == true) {
            setQuizStatus(3);
        } else {
            setQuestionIndex(questionIndex + 1);
        }
        setAnsweredIndex(null);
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
                    <PrimaryButton
                        type={1}
                        label={'Play now'}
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
                        That's so great. You have answered correctly <Text style={[Styles.notoSansSemiBold, Styles.colorLogoYellow]}>2/3</Text> questions.
                    </Text>
                </View>

                <View style={[Styles.marginHorizontal8, Styles.marginBottom16]}>
                    <PrimaryButton
                        type={1}
                        label={'Take new quiz'}
                        loading={false}
                        onPress={_handleTakeNewQuiz} />
                </View>

                <View style={[Styles.marginHorizontal8]}>
                    <SecondaryButton label={'Back to home'}
                        loading={false}
                        onPress={_onClose} />
                </View>
            </Fragment>
        )
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={props.show}
            style={[Styles.backgroundColorBlur]}
            onRequestClose={() => null}>

            <TouchableWithoutFeedback onPress={() => props.onClose(false)}>
                <View style={[Styles.flexOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            {/* name of the  dropdown and list*/}
            <View style={[Styles.flexGrowOne, Styles.justifyFlexCenter, Styles.alignItemsCenter, Styles.backgroundColorBlur, Styles.padding16]}>
                <View style={[{ height: StatusBar.currentHeight }]} />

                <QuizQuestionary type={1}
                    onClose={props.onClose} />
            </View>
        </Modal>
    )
}