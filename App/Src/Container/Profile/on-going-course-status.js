/**
 * File : on-going-course-status.js
 * Description: on going course status screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version:1.1
 */

import React, { useState, useEffect, useContext, Fragment } from "react";
import { View, ScrollView, Image, Text, FlatList } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation, ActivityIndicators } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";
import { Service } from "../../../Service";
import { EmptyList } from "../../Components/Cards";
import { AuthContext, I18n } from "../../../Navigator/router";

export default function OnGoingCourseStatus(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // useState variable
    const [screenLoading, setScreenLoading] = useState(true);
    const [courseData, setCourseData] = useState([]);

    // initial get data 
    useEffect(() => {
        _getOnGoingCourse();
    }, []);

    // Function - handle continue learning
    function _handleContinueLearning(id) {
        console.log('continue learning');
        navigation.navigate('course-details', { id: id });
    }

    // API Function - get on going course data
    async function _getOnGoingCourse() {
        let get = true;
        let api = "training/tracking/ongoing-course";
        let params = null;
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setCourseData(response.data);
                setScreenLoading(false);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setScreenLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    // INLINE - COMPONENT learning status card
    function LearningStatusCard(props) {
        return (
            <Fragment>
                {/* course status card */}
                <View style={[Styles.borderRadius16, Styles.padding8, Styles.marginBottom8, Styles.backgroundColorEarlyDawn]} >
                    <View>
                        {/* course title */}
                        <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.textAlignLeft]}>
                            {props.data.course_name}
                        </Text>
                        {/* course start date */}
                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop6]}>
                            {I18n.t('course_started_on')}: {props.data.started_on}
                        </Text>

                    </View>
                    {/* course status */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                        {/* <Image source={require('../../../Assets/images/lit.png')}
                            style={[Styles.heightWidth16]} /> */}
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.paddingHorizontal4]}>
                            {props.data.points}
                        </Text>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                            {(props.data.points == 1) ? I18n.t('point') : I18n.t('sc_points')} {I18n.t('points_credit_on_course')}
                        </Text>
                    </View>

                    <View style={[Styles.marginTop16]}>
                        <PrimaryButton
                            type={2}
                            label={I18n.t('continue_learning')}
                            loading={false}
                            buttonStyle={[Styles.height36, Styles.borderRadius16]}
                            onPress={() => { _handleContinueLearning(props.data.course_id) }} />
                    </View>

                </View >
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
            <CustomNavigation title={I18n.t('on_going_courses')} back_navigation={true}/>

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
 style={[Styles.fullHeight, Styles.backgroundColorWhite]}

                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height40, Styles.backgroundColorNavyBlue]} />

                {/* courses data */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>

                    {
                        (screenLoading) ?
                            <View style={[Styles.flexOne, Styles.center]}>
                                <ActivityIndicators />
                            </View>
                            :
                            (courseData.data.length > 0) ?
                                <Fragment>

                                    {/* course status */}
                                    <View style={[Styles.flexOne, Styles.padding16]}>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.paddingBottom16]}>
                                            {courseData.ongoing_course} {(courseData.ongoing_course == 1) ? I18n.t('course') : I18n.t('courses')}
                                        </Text>

                                        {/* learning status list */}
                                        <View style={[Styles.flexOne]}>
                                            <FlatList data={courseData.data}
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
                                </Fragment>
                                :
                                <View style={[Styles.flexOne, Styles.center]}>
                                    < EmptyList />
                                </View>
                    }
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}