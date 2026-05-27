/**
 * File : quiz.js
 * Description: MCQ Quiz screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState, useContext } from "react";
import { View, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import QuizQuestionary from "../../Components/Cards/quiz-questionary";
import ActivityIndicators from "../../Components/Other/activity-indicator";
import { Service } from "../../../Service";
import Toast from 'react-native-toast-message';
import { AuthContext, I18n } from "../../../Navigator/router";

export default function Quiz(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [quizId, setQuizId] = useState(props.route.params.id != undefined ? props.route.params.id : null);
    const [totalPoints, setTotalPoints] = useState(props.route.params.total_points && props.route.params.total_points);
    const [questionaryData, setQuestionaryData] = useState([]);
    const [questionIndex, setQuestionIndex] = useState(0);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _getQuestionaryData();
        });
        return subscribe;
    }, []);

    // Function - handling back to home
    const _handleBack = () => {
        navigation.goBack();
    }

    // API - get the quiz questionary data
    async function _getQuestionaryData() {
        let get = false;
        let api = "training/quiz/list-questionnaire";
        let params = {
            quiz_id: quizId
        };

        try {
            setScreenLoading(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));

            if (response.status_code == 200) {
                let data = response.data.questionnaire;
                setQuestionaryData(data);

                let non_attempted_index = data.findIndex((item) => item.is_completed == false);
                if (non_attempted_index != -1) {
                    setQuestionIndex(non_attempted_index);
                }
                setScreenLoading(false);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                // setScreenLoading(false);
            }
        } catch (error) {
            console.log(api, 'error |', error);
        }
    }

    return (
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
                    edges={['top']}
                    forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={I18n.t('quiz')}back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
        style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height48, Styles.backgroundColorNavyBlue]} />

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>

                    {
                        screenLoading == true ? (
                            <ActivityIndicators />
                        ) : (
                            <QuizQuestionary type={2}
                                data={questionaryData}
                                questionIndex={questionIndex}
                                totalPoints={totalPoints != undefined ? totalPoints : 0}
                                onClose={_handleBack} />
                        )
                    }
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}