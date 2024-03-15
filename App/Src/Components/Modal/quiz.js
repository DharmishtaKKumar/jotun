/**
 * File :quiz.js
 * Description: Quiz modal component
 * Author URI : https://evoqins.com
 * Integrations: react-native-circular-progress
 * Version:1.1
*/

import React from 'react';
import { View, Modal, TouchableWithoutFeedback, StatusBar } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import QuizQuestionary from '../Cards/quiz-questionary';

export default function QuizModal(props) {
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

                <QuizQuestionary type={1}
                    data={[]}
                    onClose={props.onClose} />
            </View>
        </Modal>
    )
}