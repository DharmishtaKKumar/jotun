/**
 * File :upskill.js
 * Description:upskill screen
 * Author URI : https://evoquins.com
 * Integrations:NA
 * Version:1.1
 */

import React from "react";
import { View, Text, SafeAreaView, StatusBar, ScrollView } from "react-native";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { QuizCard, ResourcesCard } from "../../Components/Cards";

export default function UpSkill() {
    
    // Function - handling play now
    const _handlePlay = () => {
        //
    }
    return (
        <SafeAreaView Style={[Styles.flexOne]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={{ height: StatusBar.currentHeight }} />
                
                <View style={[Styles.padding16]}>
                    <QuizCard onPlay={_handlePlay} />
                </View>
                
                <View style={[Styles.padding16]}>
                    <ResourcesCard />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}