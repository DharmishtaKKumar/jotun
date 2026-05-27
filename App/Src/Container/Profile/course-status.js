/**
 * File :course-status.js
 * Description: course status screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version:1.1
 */

import React, { Fragment, useEffect, useState, useContext } from "react";
import { View, ScrollView, Image, Text, FlatList } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation, ActivityIndicators } from "../../Components/Other";
import { Service } from "../../../Service";
import { EmptyList } from "../../Components/Cards";
import { AuthContext, I18n } from "../../../Navigator/router";

export default function CourseStatus() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // useState variable
    const [screenLoading, setScreenLoading] = useState(true);
    const [courseData, setCourseData] = useState([]);

    // initial get data 
    useEffect(() => {
        _getCourseComplete();
    }, []);

    // API Function - get course complete data
    async function _getCourseComplete() {
        let get = true;
        let api = "training/tracking/course-complete";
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

    // INLINE - COMPONENT learning s card
    function CoursesComplete(props) {
        return (
            <Fragment>
                {/* course status card */}
                <View style={[Styles.borderRadius16, Styles.padding8, Styles.marginBottom8, Styles.backgroundColorIsabelline]} >
                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <View style={[Styles.Width164]}>

                            {/* course title */}
                            <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                                {props.data.course_name}
                            </Text>

                            {/* course start date */}
                            <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4]}>
                                {I18n.t('course_started_on')}: {props.data.completed_at}
                            </Text>
                        </View>

                        <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.padding4]}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4]}>
                                {props.data.modules} {(props.data.modules == 1) ? I18n.t('module') : I18n.t('modules')}
                            </Text>
                            <View style={[Styles.heightWidth4, Styles.borderRadius4, Styles.backgroundColorSilver, Styles.marginTop8, Styles.marginHorizontal2]} />
                            <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4]}>
                                {props.data.duration}
                            </Text>
                        </View>
                    </View>

                    {/* course status */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8, Styles.backgroundColor]}>
                        {/* <Image source={require('../../../Assets/images/lit.png')}
                            style={[Styles.heightWidth16]} /> */}
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen, Styles.paddingHorizontal4]}>
                            {props.data.points}
                        </Text>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                            {(props.data.points == 1) ? I18n.t('earned_point') : I18n.t('earned_points')}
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
            <CustomNavigation title={I18n.t('noof_courses_completed')}  back_navigation={true}/>
            {/*<CustomNavigation title={I18n.t('no_course_completed')} />*/}

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
 style={[Styles.fullHeight, Styles.backgroundColorWhite]}

                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height40, Styles.noof_courses_completed]} />


                {/* courses data */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>

                    {
                        (screenLoading) ?
                            <View style={[Styles.flexOne, Styles.center]}>
                                <ActivityIndicators />
                            </View>
                            :
                            (courseData?.data.length > 0) ?
                                <Fragment>
                                    {/* course status */}
                                    <View style={[Styles.flexOne, Styles.padding16]}>
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.paddingBottom16]}>
                                            {courseData.completed_course} {I18n.t(courseData.completed_course == 1 ? 'course_completed' : 'courses_completed')}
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
                                                        <CoursesComplete data={item} />
                                                    );
                                                }} />
                                        </View>
                                    </View>
                                </Fragment>
                                :
                                <View style={[Styles.flexOne, Styles.center]}>
                                    <EmptyList />
                                </View>
                    }
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}