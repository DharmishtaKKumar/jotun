
/**
 * File :quiz-summary.js
 * Description: quiz summary screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { Fragment, useEffect, useState, useContext } from "react";
import { View, Text, ScrollView, FlatList, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";
import ActivityIndicators from "../../Components/Other/activity-indicator";
import { Service } from "../../../Service";
import { AuthContext, I18n } from "../../../Navigator/router";

// quiz hint data
const QUIZ_HINT_DATA = ['quiz_hint_2', 'quiz_hint_1'];

export default function QuizSummary(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [quizId, setQuizId] = useState(props.route.params.id != undefined ? props.route.params.id : null);
    const [data, setData] = useState({});
    const [quizHints, setQuizHints] = useState([]);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _getQuizSummary();
        });
        return subscribe;
    }, [navigation]);

    // Function - handle continue
    function _handleContinue() {
        navigation.replace('quiz', {
            id: quizId,
            total_points: data.points
        });
    }

    // API - get the quiz summary data
    async function _getQuizSummary() {
        let get = false;
        let api = "training/quiz/summary";
        let params = {
            quiz_id: quizId
        };

        try {
            setScreenLoading(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', { params }, JSON.stringify(response));

            if (response.status_code == 200) {
                setData(response.data);
                let hints = response.data.hints;
                if (hints != undefined && hints.length != 0) {
                    let hints_arr = hints.split(',').map((item) => item.trim());
                    setQuizHints(hints_arr);
                }
                setScreenLoading(false)
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
        } catch (error) {
            console.log(api, 'error |', error);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, , { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={I18n.t('quiz')}back_navigation={true}/>

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>
                <View style={[Styles.height48, Styles.backgroundColorNavyBlue]} />

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, Styles.marginTopMinus32]}>

                    {
                        screenLoading == true ? (
                            <ActivityIndicators />
                        ) : (
                            <Fragment>
                                {/* summary title */}
                                <View style={[Styles.rowCenter]}>
                                    <Text style={[Styles.playfairDisplayBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                        {data.title}:{' '}
                                    </Text>
                                    <Text style={[Styles.playfairDisplayRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                        {data.subtitle}
                                    </Text>
                                </View>

                                {/* description */}
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkGrey, Styles.marginTop4, Styles.width258, Styles.textAlignLeft]}>
                                    {data.description}
                                </Text>

                                {/* score card */}
                                <View style={[Styles.padding16, Styles.borderRadius16, Styles.backgroundColorEggSour, Styles.marginTop24]}>
                                    <View style={[Styles.rowCenter]}>
                                        <View style={[Styles.rowCenter]}>
                                            {/* <Image source={require('../../../Assets/images/lit.png')}
                                                resizeMode="contain"
                                                style={[Styles.heightWidth16]} /> */}
                                            <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen]}>
                                                {data.points}
                                            </Text>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen, Styles.marginLeft4]}>
                                                {I18n.t('sc_points')}
                                            </Text>
                                        </View>

                                        <View style={[Styles.rowCenter, Styles.marginLeft22]}>
                                            <Image source={require('../../../Assets/images/clock.png')}
                                                resizeMode="contain"
                                                style={[Styles.heightWidth12, Styles.marginRight3]} />
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                                                {data.duration_text}
                                            </Text>
                                        </View>
                                    </View>
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkGrey, Styles.marginTop8]}>
                                        *{data.points_per_answer} {I18n.t('points_for_each_correct_answers')}
                                    </Text>
                                </View>


                                <Fragment>
                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop24]}>
                                        {/* hint icon */}
                                        <Icon name={'shield-tick'}
                                            size={CONSTANTS.Width16}
                                            color={COLORS.DARK_JUNGLE_GREEN} />

                                        {/* hint title */}
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.colorDarkJungleGreen, Styles.marginLeft4]}>
                                            {I18n.t('quiz_hints')}
                                        </Text>
                                    </View>

                                    {/* hints list */}
                                    <FlatList data={QUIZ_HINT_DATA}
                                        vertical={true}
                                        showsVerticalScrollIndicator={false}
                                        keyExtractor={(item, i) => `key-${i}`}
                                        contentContainerStyle={[Styles.paddingBottom16]}
                                        renderItem={({ item, index }) => {
                                            return (
                                                <View style={[Styles.row, Styles.marginTop8]}>
                                                    <View style={[Styles.heightWidth4, Styles.borderRadius100, Styles.backgroundColorDavyGrey, Styles.marginLeft4, Styles.marginTop4]} />

                                                    <Text style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorThunder, Styles.marginLeft10]}>
                                                        {I18n.t(item)}
                                                    </Text>
                                                </View>
                                            )
                                        }} />
                                </Fragment>

                                {/* continue button */}
                                <View style={[Styles.marginTop80]}>
                                    {/* <PrimaryButton type={1}
                                        label={I18n.t('continue')}
                                        loading={false}
                                        onPress={() => _handleContinue()} /> */}
                                        <PrimaryButton type={1}
                                                                      label={I18n.t('continue')}
                                                                          loading={false}
                                                                    buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                                                    buttonTextStyle={[Styles.colorNavy]}
                                                                    onPress={() => _handleContinue()} />
                                </View>
                            </Fragment>
                        )
                    }

                </View>
            </ScrollView>
        </SafeAreaView>
    )
}