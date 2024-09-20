/**
 * File : html-parser.js
 * Description: html view screen
 * Author URI : https://evoqins.com
 * Integrations: 
 * Version: 1.1
 */

import React, { useEffect, useRef } from "react";
import { View, ScrollView } from "react-native";
import RenderHtml from 'react-native-render-html';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";



export default function HtmlParsers(props) {

    // useRef variable
    const scrollRef = useRef();

    useEffect(() => {

    }, [props.type])


    const source = {
        html: `
            <html>
                <body>
                   ${(props.type == 1) ? props.data.content : props.data}
                </body>
            </html>`
    };


    const systemFonts = ['NotoSans-Regular', 'NotoSans-Bold', 'NotoSans-SemiBold', 'NotoSans-Bold', 'PlayfairDisplay-Bold', 'PlayfairDisplay-SemiBold', 'PlayfairDisplay-Medium', 'PlayfairDisplay-Regular'];

    const tagsStyles = {
        body: {
            whiteSpace: 'normal',
        },
        h1: {
            fontFamily: 'PlayfairDisplay-Bold',
            fontSize: CONSTANTS.Width20,
            fontWeight: 'normal',
        },
        h2: {
            fontFamily: 'PlayfairDisplay-Bold',
            fontSize: CONSTANTS.Width18,
            fontWeight: 'normal',
        },
        h3: {
            fontFamily: 'PlayfairDisplay-SemiBold',
            fontSize: CONSTANTS.Width16,
            fontWeight: 'normal',
        },
        h4: {
            fontFamily: 'PlayfairDisplay-SemiBold',
            fontSize: CONSTANTS.Width14,
            fontWeight: 'normal',
        },
        h5: {
            fontFamily: 'PlayfairDisplay-SemiBold',
            fontSize: CONSTANTS.Width12,
            lineHeight: CONSTANTS.Width16,
            fontWeight: 'normal',
        },
        p: {
            fontFamily: 'NotoSans-Regular',
            fontSize: CONSTANTS.Width14,
            lineHeight: CONSTANTS.Width22,
            color: COLORS.DARK_JUNGLE_GREEN,
        },
        a: {
            fontFamily: 'NotoSans-Regular',
            fontSize: CONSTANTS.Width14,
            lineHeight: CONSTANTS.Width22,

        },
        span: {
            fontFamily: 'NotoSans-Regular',
            fontSize: CONSTANTS.Width14,
            lineHeight: CONSTANTS.Width22,
            color: COLORS.DARK_JUNGLE_GREEN,
        },
        strong: {
            fontFamily: 'PlayfairDisplay-Bold',
            fontSize: CONSTANTS.Width14,
            fontWeight: 'normal',
        },
        em: {
            fontFamily: 'NotoSans-Regular',
            fontSize: CONSTANTS.Width14,
            lineHeight: CONSTANTS.Width22,
            color: COLORS.DARK_JUNGLE_GREEN,

        }
    };

    return (
        <View style={[Styles.flexOne, Styles.row]}>
            {/* html render view */}
            <RenderHtml contentWidth={CONSTANTS.Width}
                defaultTextProps={{
                    extBreakStrategy: 'simple'
                }}
                systemFonts={systemFonts}
                source={source}
                tagsStyles={tagsStyles} />
        </View>
    )
}