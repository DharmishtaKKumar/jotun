/**
 * File : faq-detail.js
 * Description: faq details
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version: 1.1
 */

import React, { useState } from "react";
import { View, Text, StatusBar, ScrollView, TouchableOpacity, ImageBackground, Linking } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import { I18n } from "../../../Navigator/router";

export default function FAQDetail(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useState variables
    const [data, setData] = useState(props.route.params.data);

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={I18n.t('faq')} back_navigation={true}/>

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorPrimary]} />
                </View>
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>

                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                        {data.question}
                    </Text>

                    <View style={[Styles.marginTop16, Styles.marginBottom32]}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                            {data.answer}
                        </Text>
                    </View>


                    <ImageBackground source={require('../../../Assets/images/quiz-bg.png')}
                        style={[Styles.fullWidth]}
                        imageStyle={[Styles.borderRadius16, Styles.backgroundColorSoftPeach, { tintColor: COLORS.GEYSER, opacity: 0.66 }]}>
                        <View style={[Styles.padding16]}>
                            <View style={[Styles.rowCenter, Styles.backgroundColorPeriwinkleGrey, Styles.paddingHorizontal10, Styles.paddingVertical5, Styles.borderRadius42, Styles.alignSelfFlexStart, Styles.marginBottom16]}>
                                <Icon name={'message-question'}
                                    size={CONSTANTS.Width16}
                                    color={COLORS.BALTIC_SEA}
                                    style={[Styles.marginRight4]} />
                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize14, Styles.colorDarkJungleGreen]}>
                                    {I18n.t('need_more_help')}?
                                </Text>
                            </View>

                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                                {I18n.t('cannot_find_answer_to_question')}
                            </Text>

                            <View style={[Styles.rowCenter, Styles.marginTop16]}>
                                <View style={[Styles.heightWidth24, Styles.center, Styles.borderRadius5, Styles.backgroundColorFog, Styles.marginRight8]}>
                                    <Icon name={'sms'}
                                        size={CONSTANTS.Width18}
                                        color={COLORS.BALTIC_SEA} />
                                </View>

                                {/* support  email */}
                                <TouchableOpacity
                                    activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => Linking.openURL('mailto:support@jotun.com')}>
                                    <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.colorDarkJungleGreen]}>
                                        support@jotun.com
                                    </Text>
                                </TouchableOpacity>

                            </View>

                            <View style={[Styles.rowCenter, Styles.marginTop4]}>
                                <View style={[Styles.heightWidth24, Styles.center, Styles.borderRadius5, Styles.backgroundColorFog, Styles.marginRight8]}>
                                    <Icon name={'call-calling'}
                                        size={CONSTANTS.Width18}
                                        color={COLORS.BALTIC_SEA} />
                                </View>

                                <TouchableOpacity
                                    activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => Linking.openURL('tel:1800-123-456')}>
                                    <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.colorDarkJungleGreen]}>
                                        1800-123-456
                                    </Text>
                                </TouchableOpacity>

                            </View>
                        </View>
                    </ImageBackground>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}