/**
 * File : html-parser.js
 * Description: html view screen
 * Author URI : https://evoqins.com
 * Integrations: 
 * Version: 1.1
 */

import React, { useRef } from "react";
import { View, ScrollView } from "react-native";
import RenderHtml from 'react-native-render-html';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";



export default function HtmlParsers(props) {

    // useRef variable
    const scrollRef = useRef();

    console.log('props data ::=>', props.data);


    const source = {
        html: `
            <html>
                <body>
                   ${props.data.content}
                </body>
            </html>
        `
    };


    //     <h5 style="color: ${COLORS.LOGO_RED}; margin: 10px 0px;">
    //     ${props.data.name}
    // </h5>
    // <div>
    // <img src= ${props.data.product_image} alt="product image" width: 100% height="100">
    // <div>
    // <p style="margin: 0px">
    //     ${props.data.description}  
    // </p>
    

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
        span:{
            fontFamily: 'NotoSans-Regular',
            fontSize: CONSTANTS.Width14,
            lineHeight: CONSTANTS.Width22,
            color: COLORS.DARK_JUNGLE_GREEN,
        },
        strong:{
            fontFamily: 'PlayfairDisplay-Bold',
            fontSize: CONSTANTS.Width14,
            fontWeight: 'normal',
        },
        em:{
            fontFamily: 'NotoSans-Regular',
            fontSize: CONSTANTS.Width14,
            lineHeight: CONSTANTS.Width22,
            color: COLORS.DARK_JUNGLE_GREEN,
           
        }
    };

    return (
        <View style={[Styles.flexOne]}>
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