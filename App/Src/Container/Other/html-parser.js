/**
 * File : html-parser.js
 * Description: html view screen
 * Author URI : https://evoqins.com
 * Integrations: 
 * Version: 1.1
 */

import React from "react";
import { ScrollView } from "react-native";
import RenderHtml from 'react-native-render-html';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";



export default function HtmlParsers(props) {


    const source = {
        html: `
            <html>
                <body>
                    <h5 style="color: ${COLORS.LOGO_RED}; margin: 10px 0px;">
                        General news
                    </h5>
                    <p style="margin: 0px">
                        In a vibrant stride towards industry leadership, Jotun, a renowned player in the paint industry, has emerged as a trailblazer, setting new standards with its innovative products and unwavering commitment to sustainability. Jotun's latest offerings showcase a spectrum of colors that not only inspire creativity but also redefine the painting experience for consumers. From cutting-edge formulations to trendsetting hues, Jotun's commitment to quality and aesthetics positions it at the forefront of the competitive paint market.
                        What truly distinguishes Jotun is its commitment to sustainability, as proven by a line of environmentally friendly products. Jotun not only contributes to a greener globe by incorporating sustainable practices into its manufacturing processes and product compositions, but it also resonates with environmentally aware consumers. While Jotun's vivid success story continues to lead the paint industry, the company's innovative approach and commitment to sustainability serve as a beacon for the entire sector, ushering in a new era of responsible and aesthetically beautiful home design.
                    </p>
                    
                    <a href="https://evoqins.com" style="margin: 10px 0px">A link!</a>
                </body>
            </html>
        `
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
            color: COLORS.DARK_JUNGLE_GREEN,
            textDecorationLine: 'none'
        }
    };

    const renderersProps = {
        a: {
            onPress(event, url, htmlAttribs, target) {
                console.log('url |', url);
            }
        }
    }


    return (
        <ScrollView showsVerticalScrollIndicator={false}
            bounces={false}
            keyboardShouldPersistTaps={'always'}
            style={[Styles.fullHeight]}
            contentContainerStyle={[Styles.flexGrowOne]}
            overScrollMode={'never'}>

            {/* html render view */}
            <RenderHtml contentWidth={CONSTANTS.Width}
                defaultTextProps={{
                    extBreakStrategy: 'simple'
                }}
                renderersProps={renderersProps}
                systemFonts={systemFonts}
                source={source}
                tagsStyles={tagsStyles} />

        </ScrollView>
    )
}