/**
 * File :learning-status.js
 * Description: learning status screen
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

import React from "react";
import { View, SafeAreaView, StatusBar, ScrollView, Image, Text } from "react-native";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";

export default function LearningStatus() {

    // function handle continue learning
    function _handleContinueLearning() {
        console.log('continue learning');
    }


    return (
        <SafeAreaView Style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} />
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
                        <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen,Styles.paddingBottom16]}>
                            1 course
                        </Text>

                        {/* course status card */}
                        <View style={[Styles.backgroundColorEarlyDawn, Styles.borderRadius16, Styles.padding8]}>
                            {/* course title */}
                            <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                                Strategic customer relationship management & sales technique
                            </Text>
                            {/* course start date */}
                            <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey, Styles.paddingTop4]}>
                                Course started on: 12 Nov 2023
                            </Text>
                            {/* course status */}
                            <View style={[Styles.row, Styles.alignContentStart, Styles.marginTop8]}>
                                <Image source={require('../../../Assets/images/lit.png')}
                                    style={[Styles.heightWidth16]} />
                                <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.paddingHorizontal4]}>
                                    50
                                </Text>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                    points will credit after completing course
                                </Text>
                            </View>

                            <View style={[Styles.marginTop16,Styles.Width136]}>
                                <PrimaryButton
                                    type={2}
                                    label={'Continue learning'}
                                    loading={false}
                                    buttonStyle={[Styles.height36, Styles.borderRadius16]}
                                    onPress={_handleContinueLearning} />
                            </View>

                        </View>


                    </View>


                </View>
            </ScrollView>
        </SafeAreaView>
    )
}