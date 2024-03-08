/**
 * File : on-going-course-status.js
 * Description: on going course status screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version:1.1
 */

import React, { useState, useEffect, Fragment } from "react";
import { View, ScrollView, Image, Text, FlatList } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";
import { Service } from "../../../Service";

export default function OnGoingCourseStatus(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useState variable
    const [courseData, setCourseData] = useState([]);

      // initial get data 
      useEffect(() => {
        _getOnGoingCourse();
    }, []);

    // Function - handle continue learning
    function _handleContinueLearning() {
        console.log('continue learning');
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
            } else {
                console.log('api error');
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    // INLINE - COMPONENT learning status card
    function LearningStatusCard(props) {
        return (
            <Fragment>
                {/* course status card */}
                < View style={[Styles.borderRadius16, Styles.padding8, Styles.marginBottom8, Styles.backgroundColorEarlyDawn]} >
                    <View >
                        {/* course title */}
                        <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                            {props.data.course_name}
                        </Text>
                        {/* course start date */}
                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4]}>
                            Course started on: {props.data.started_on}
                        </Text>

                    </View>
                    {/* course status */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                        <Image source={require('../../../Assets/images/lit.png')}
                            style={[Styles.heightWidth16]} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen, Styles.paddingHorizontal4]}>
                            {props.data.points}
                        </Text>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                            points will credit after completing course
                        </Text>
                    </View>

                    <View style={[Styles.marginTop16, Styles.Width136]}>
                        <PrimaryButton
                            type={2}
                            label={'Continue learning'}
                            loading={false}
                            buttonStyle={[Styles.height36, Styles.borderRadius16]}
                            onPress={_handleContinueLearning} />
                    </View>

                </View >
            </Fragment>

        )

    }


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorLogoBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'On going courses'} />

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
                            {courseData.ongoing_course} course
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
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}