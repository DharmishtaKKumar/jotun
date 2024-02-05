/**
 * File : quiz.js
 * Description: MCQ Quiz screen
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
 */

import React from "react";
import { View, SafeAreaView, StatusBar, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";
import QuizQuestionary from "../../Components/Cards/quiz-questionary";

export default function Quiz() {
    
    // navigation variable
    const navigation = useNavigation();
    
    // Function - handling back to home
    const _handleBack = () => {
        navigation.popToTop();
    }
    
    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} />
            <CustomNavigation title={'Quiz'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height48, Styles.backgroundColorPrimary]} />

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>
                    
                    <QuizQuestionary type={2}
                        onClose={_handleBack} />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}