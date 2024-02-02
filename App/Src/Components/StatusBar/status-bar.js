

/**
 * File : status-bar.js
 * Description: status bar component for project
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

import React from "react";
import { StatusBar } from "react-native";

// manual import 
import { COLORS } from "../../../Theme";

export default function Statusbar(props) {
    return (
        <StatusBar barStyle={props.barStyle}
            backgroundColor={props.backgroundColor}
            translucent={true}
            hidden={props.hidden && props.hidden} />
    )
}