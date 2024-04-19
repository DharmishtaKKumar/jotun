/**
 * File :quiz.js
 * Description: Quiz modal component
 * Author URI : https://evoqins.com
 * Integrations: react-native-encrypted-storage
 * Version:1.1
*/

import React, { useState, Fragment } from 'react';
import { View, Modal, TouchableWithoutFeedback, StatusBar, Image, TouchableOpacity, Text } from 'react-native';
import EncryptedStorage from 'react-native-encrypted-storage';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import QuizQuestionary from '../Cards/quiz-questionary';
import { PrimaryButton } from '../Button';
import { Service } from '../../../Service';

export default function QuizModal(props) {

    // useState variables
    const [isSummary, setIsSummary] = useState(true);
    const [quizSummary, setQuizSummary] = useState(props.summary && props.summary);
    const [apiLoading, setApiLoading] = useState(false);
    const [questionaryData, setQuestionaryData] = useState([]);
    const [questionIndex, setQuestionIndex] = useState(0);

    // handling play now
    const _handlePlayNow = async () => {
        // var today_data = new Date().toLocaleDateString();
        // await EncryptedStorage.setItem('@QUIZ_MODAL_STATUS', 'true');
        // await EncryptedStorage.setItem('@QUIZ_MODAL_DATE', today_data);
        console.log('props.summary ::=>',props.summary);

  
        let get = false;
        let api = "training/quiz/list-questionnaire";
        let params = {
            quiz_id: quizSummary.id
        };

        try {
            setApiLoading(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response));
            if (response.status_code == 200) {
                let data = response.data.questionnaire;
                setQuestionaryData(data);
                
                let non_attempted_index = data.findIndex((item) => item.is_completed == false);
                if (non_attempted_index != -1) {
                    setQuestionIndex(non_attempted_index);
                }
                
                setIsSummary(false);
                setApiLoading(false);
            }
        } catch (err) {
            console.log(api, 'catch error |', err);
            setApiLoading(false);
        }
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

                {
                    (isSummary == true) ? (
                        <View style={[Styles.fullWidth, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorWhite, Styles.maxHeightFull95]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.position, Styles.right16, Styles.top16]}
                                onPress={() => props.onClose(false)}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.BALTIC_SEA} />
                            </TouchableOpacity>

                            <Image source={require('../../../Assets/images/quiz-gift.png')}
                                style={[Styles.width184, Styles.height123, Styles.alignSelfCenter, Styles.marginTop16]}
                                resizeMode={'contain'} />

                            <View style={[Styles.marginVertical8]}>
                                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize24, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                    {quizSummary.title}
                                </Text>
                            </View>

                            <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight22, Styles.colorDavyGrey, Styles.textAlignCenter]}>
                                {quizSummary.subtitle}
                            </Text>

                            <View style={[Styles.row, Styles.center, Styles.marginTop16, Styles.marginBottom8]}>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                                    play and earn
                                </Text>

                                <Image source={require('../../../Assets/images/lit.png')}
                                    style={[Styles.heightWidth16, Styles.marginLeft4]}
                                    resizeMode={'contain'} />
                                <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                    {quizSummary.points} <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17]}>points</Text>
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
                                    {quizSummary.duration_text}
                                </Text>
                            </View>

                            <View style={[Styles.marginHorizontal8, Styles.marginBottom8]}>
                                <PrimaryButton type={1}
                                    label={'Play now'}
                                    loading={apiLoading}
                                    onPress={_handlePlayNow} />
                            </View>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.padding16, Styles.alignSelfCenter]}
                                onPress={() => props.onSkip()}>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                    Skip for now
                                </Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <QuizQuestionary type={1}
                            data={questionaryData}
                            questionIndex={questionIndex}
                            totalPoints={quizSummary.points != undefined ? quizSummary.points : 0}
                            onClose={() => props.onClose(false)} />
                    )
                }
            </View>
        </Modal>
    )
}