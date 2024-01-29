/**
 * File :progress-bar.js
 * Description: progress bar component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React, { useState } from 'react';
import { View } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';

export default function ProgressBar(props) {
    return (
        <View style={[Styles.height4, Styles.borderRadius8, { backgroundColor: props.unSelectedColor }]}>
            <View style={[Styles.height4, Styles.borderRadius8, { width: `${props.progress}%`, backgroundColor: props.selectedColor }]} />
        </View>
    )
}