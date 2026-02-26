/**
 * File : ocr-scan-failed.js
 * Description: OCR scan failed screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version: 1.1
 */

import { View, Text, ScrollView, Image } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";

// static data for scan failure reasons
const SCAN_FAIL_REASONS = [
    'The text looks blurry',
    'Edges of the document are missing',
    'Low light detected',
];

export default function OcrScanFailed(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    const _handleBackToHome = () => {
        navigation.popToTop();
        navigation.goBack();
    };

    const _handleRetryScan = () => {
         if (props.route?.params?.upload_type == 'camera_platform') {
            navigation.goBack();
            navigation.replace('scan-upload-invoice', { type: 1 });
        } else {
            console.log('Retry scan');
            navigation.popToTop(2);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header */}
            <CustomNavigation title={''} back_navigation={false} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
                </View>

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>

                    {/* image */}
                    <View style={[Styles.alignItemsCenter, Styles.marginTop24]}>
                        <Image
                            source={require('../../../Assets/images/ocr-failed.png')}
                            style={[Styles.Width44, Styles.height56]}
                            resizeMode={'contain'} />
                    </View>

                    {/* title */}
                    <Text style={[
                        Styles.notoSansMedium,
                        Styles.fontSize24,
                        Styles.lineHeight32,
                        Styles.textAlignCenter,
                        Styles.colorCarminePink,
                        Styles.marginTop24,
                    ]}>
                        Scan failed
                    </Text>

                    {/* description */}
                    <Text style={[
                        Styles.notoSansRegular,
                        Styles.fontSize16,
                        Styles.lineHeight22,
                        Styles.textAlignCenter,
                        Styles.colorBlack,
                        Styles.marginTop8,
                        Styles.paddingHorizontal16,
                    ]}>
                        We couldn't read the document. Make sure it's clear, well-lit, and text is visible, then try again.
                    </Text>

                    {/* failure reasons card */}
                    <View style={[Styles.marginTop24, Styles.borderRadius8, Styles.padding16, { backgroundColor: '#F3F4ED'}]}>
                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                            <Icon name= {'information3'} size={16} color={COLORS.BLACK} />
                            <View style={[Styles.marginLeft4]}>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight22, Styles.colorBlack]}>
                                    Know why scan failed
                                </Text>
                            </View>
                        </View>

                        {SCAN_FAIL_REASONS.map((reason, index) => (
                            <View key={index} style={[Styles.row, Styles.marginBottom4, Styles.marginLeft4]}>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorBlack]}>
                                    {`${index + 1}. ${reason}`}
                                </Text>
                            </View>
                        ))}
                    </View>

                    <View style={[Styles.flexOne]} />

                    {/* action buttons */}
                    <View style={[Styles.row, { gap: 12, marginTop: 24 }]}>
                        <View style={[Styles.flexOne]}>
                            <SecondaryButton
                                type={2}
                                label={'Back to home'}
                                onPress={_handleBackToHome}
                                buttonTextStyle={[Styles.colorNavy]}
                            />
                        </View>
                        <View style={[Styles.flexOne]}>
                            <PrimaryButton
                                type={1}
                                label={'Retry Scan'}
                                buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                buttonTextStyle={[Styles.colorNavy]}
                                onPress={_handleRetryScan}
                            />
                        </View>
                    </View>

                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
