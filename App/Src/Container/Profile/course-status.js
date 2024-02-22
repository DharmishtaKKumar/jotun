/**
 * File :course-status.js
 * Description: course status screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version:1.1
 */

import React, { Fragment } from "react";
import { View, StatusBar, ScrollView, Image, Text, FlatList } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation } from "../../Components/Other";

// course completed data
const COURSE_COMPLETED = [
    {
        id: 1,
        title: 'Sales training: practical sales techniques.',
        section: '14 sections',
        hours: '4',
        completed_date: '12 Nov 2023',
        earned_point: 50
    },
    {
        id: 2,
        title: 'Sales training: practical sales techniques.',
        section: '14 sections',
        hours: '4',
        completed_date: '12 Nov 2023',
        earned_point: 50
    },
    {
        id: 3,
        title: 'Sales training: practical sales techniques.',
        section: '14 sections',
        hours: '4',
        completed_date: '12 Nov 2023',
        earned_point: 50
    },
];







export default function CourseStatus() {

     // useSafeAreaInsets variable
     const insets = useSafeAreaInsets();

    // INLINE - COMPONENT learning status card
    function LearningStatusCard(props) {
        return (
            <Fragment>
                {/* course status card */}
                < View style={[Styles.borderRadius16, Styles.padding8, Styles.marginBottom8, Styles.backgroundColorEarlyDawn]} >
                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <View style={[Styles.Width164]}>
                            {/* course title */}
                            <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                                {props.data.title}
                            </Text>
                            {/* course start date */}
                            <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4]}>
                                Course started on: 12 Nov 2023
                            </Text>
                        </View>

                        <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.padding4]}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4]}>
                                14 sections
                            </Text>
                            <View style={[Styles.heightWidth4, Styles.borderRadius4, Styles.backgroundColorSilver, Styles.marginTop8, Styles.marginHorizontal2]} />
                            <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4]}>
                                4 hours
                            </Text>
                        </View>


                    </View>
                    {/* course status */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8]}>
                        <Image source={require('../../../Assets/images/lit.png')}
                            style={[Styles.heightWidth16]} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen, Styles.paddingHorizontal4]}>
                            {props.data.earned_point}
                        </Text>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                            earned points
                        </Text>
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
            <CustomNavigation title={'No of course completed'} />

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
                            3 course completed
                        </Text>

                        {/* learning status list */}
                        <View style={[Styles.flexOne]}>
                            <FlatList data={COURSE_COMPLETED}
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