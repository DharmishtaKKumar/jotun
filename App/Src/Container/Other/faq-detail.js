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
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
                    edges={['top']}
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
           style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
                </View>
                <View style={[Styles.flexOne, Styles.backgroundColorCultured, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>

                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                        {data.question}
                    </Text>

                    <View style={[Styles.marginTop16, Styles.marginBottom32]}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                            {data.answer}
                        </Text>
                    </View>


                    <View style= {[Styles.borderRadius16, Styles.backgroundColorWhite]}>
                        <View style={[Styles.padding16]}>
                            <View style={[Styles.rowCenter, Styles.backgroundColorPearl, Styles.paddingHorizontal10, Styles.paddingVertical5, Styles.borderRadius42, Styles.alignSelfFlexStart, Styles.marginBottom16]}>
                                <Icon name={'left-question-mark'}
                                    size={CONSTANTS.Width8}
                                    color={COLORS.BALTIC_SEA}
                                    style={[Styles.marginRight4]} />
                                <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                                    {I18n.t('need_more_help')}?
                                </Text>
                            </View>

                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                                {I18n.t('cannot_find_answer_to_question')}
                            </Text>

                            <View style={[Styles.rowCenter, Styles.marginTop16]}>
                                <View style={[Styles.heightWidth24, Styles.center, Styles.borderRadius5, Styles.backgroundColorIsabelline, Styles.marginRight8]}>
                                    <Icon name={'square-mail'}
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
                                <View style={[Styles.heightWidth24, Styles.center, Styles.borderRadius5, Styles.backgroundColorIsabelline, Styles.marginRight8]}>
                                    <Icon name={'support'}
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
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}