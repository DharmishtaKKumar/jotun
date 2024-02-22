
/**
 * File :quiz-summary.js
 * Description: quiz summary screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React from "react";
import { View, Text, StatusBar, ScrollView, FlatList, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";


// quiz hint data
const QUIZ_HINT_DATA = [
    'There is a time limit on questions to give answers a sense of urgency', 'Each correct answers scores you points which will add up to your redeemable points.',
];

export default function QuizSummary(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // Function - handle continue
    function _handleContinue() {
        navigation.replace('quiz');
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorLogoBlue, , { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Quiz'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>
                <View style={[Styles.height48, Styles.backgroundColorPrimary]} />

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, Styles.marginTopMinus32]}>

                    {/* summary title */}
                    <View style={[Styles.rowCenter]}>
                        <Text style={[Styles.playfairDisplayBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                            Shades of Genius:{' '}
                        </Text>
                        <Text style={[Styles.playfairDisplayRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                            The ultimate paint quiz
                        </Text>
                    </View>

                    {/* description */}
                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkGrey, Styles.marginTop4, Styles.width258]}>
                        Discover the colors of creativity test your wall paint knowledge
                    </Text>

                    {/* score card */}
                    <View style={[Styles.padding16, Styles.borderRadius16, Styles.backgroundColorEggSour, Styles.marginTop24]}>
                        <View style={[Styles.rowCenter]}>
                            <View style={[Styles.rowCenter]}>
                                <Image source={require('../../../Assets/images/lit.png')}
                                    resizeMode="contain"
                                    style={[Styles.heightWidth16]} />
                                <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen]}>
                                    50
                                </Text>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen, Styles.marginLeft4]}>
                                    points
                                </Text>
                            </View>

                            <View style={[Styles.rowCenter, Styles.marginLeft22]}>
                                <Image source={require('../../../Assets/images/clock.png')}
                                    resizeMode="contain"
                                    style={[Styles.heightWidth12, Styles.marginRight3]} />
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                                    5 mins
                                </Text>
                            </View>
                        </View>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkGrey, Styles.marginTop8]}>
                            *10 points for each correct answers
                        </Text>
                    </View>

                    {/* quiz hints */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop24]}>
                        {/* hint icon */}
                        <Icon name={'shield-tick'}
                            size={CONSTANTS.Width16}
                            color={COLORS.DARK_JUNGLE_GREEN} />

                        {/* hint title */}
                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.colorDarkJungleGreen, Styles.marginLeft4]}>
                            Quiz hints
                        </Text>
                    </View>

                    {/* hint list */}
                    <View>
                        <FlatList data={QUIZ_HINT_DATA}
                            vertical={true}
                            showsVerticalScrollIndicator={false}
                            keyExtractor={(item, i) => `key-${i}`}
                            contentContainerStyle={[Styles.paddingBottom16]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.row, Styles.marginTop8]}>
                                        <View style={[Styles.heightWidth4, Styles.borderRadius100, Styles.backgroundColorDavyGrey, Styles.marginLeft4, Styles.marginTop4]} />

                                        <Text style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorThunder, Styles.marginLeft10]}>
                                            {item}
                                        </Text>
                                    </View>
                                )
                            }} />
                    </View>


                    {/* continue button */}
                    <View style={[Styles.marginTop80]}>
                        <PrimaryButton type={1}
                            label={'Continue'}
                            loading={false}
                            onPress={() => _handleContinue()} />
                    </View>

                </View>
            </ScrollView>
        </SafeAreaView>
    )
}