/**
 * File :quiz.js
 * Description: Quiz card component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ImageBackground, Image } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';

export default function QuizCard(props) {
    return (
        <ImageBackground source={require('../../../Assets/images/quiz-bg.png')}
            style={[Styles.fullWidth]}
            imageStyle={[Styles.borderRadius16, { backgroundColor: COLORS.FLORAL_WHITE, tintColor: COLORS.BLEACH_WHITE }]}>
            <View style={[Styles.padding16]}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom20]}>
                    <View style={[Styles.padding8, Styles.height26, Styles.center, Styles.borderRadius42, Styles.backgroundColorPalePeach]}>
                        <Text style={[Styles.notoSansSemiBold, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                            Daily Quiz
                        </Text>
                    </View>
                    <View style={[Styles.row, Styles.alignItemsFlexEnd]}>
                        <Image source={require('../../../Assets/images/lit.png')}
                            style={[Styles.heightWidth16]}
                            resizeMode={'contain'} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                            50 <Text style={[Styles.notoSansRegular, Styles.fontSize12]}>points</Text>
                        </Text>

                        <Icon name={'timer'}
                            size={CONSTANTS.Width16}
                            color={COLORS.DARK_JUNGLE_GREEN}
                            style={[Styles.marginLeft8]} />
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                            {' '}5 mins
                        </Text>
                    </View>
                </View>

                {/* heading */}
                <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                    Shades of Genius: <Text style={[Styles.notoSansRegular]}>The ultimate paint quiz</Text>
                </Text>

                <View style={[Styles.marginTop4, Styles.marginBottom12]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDavyGrey]}>
                        Discover the colors of creativity test your wall paint knowledge
                    </Text>
                </View>

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => props.onPlay()}
                    style={[Styles.backgroundColorPrimary, Styles.height36, Styles.center, Styles.paddingHorizontal16, Styles.borderRadius16, Styles.alignSelfFlexStart]}>
                    <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight17, Styles.colorWhite]}>
                        Play now
                    </Text>
                </TouchableOpacity>
            </View>
        </ImageBackground>
    )
}