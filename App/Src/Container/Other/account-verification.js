/* File : account-verification.js
 * Description : internet connection file
 *  Author URI : https://evoqins.com
 * Integrations : react-native-safe-area-context
 * Version : v1.1
*/


import React, { useEffect, useState } from "react";
import { View, Text, ImageBackground, Image, Linking, TouchableOpacity, ScrollView } from "react-native";

import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import SplashScreen from 'react-native-splash-screen';


import { Styles, CONSTANTS } from "../../../Theme";
import Statusbar from "../../Components/StatusBar/status-bar";

export default function AccountVerification(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useState variables
    const [image, setImage] = useState('');
    const [title, setTitle] = useState('');
    const [subTitle, setSubTitle] = useState('');

  


    // initial hide splash screen
    useEffect(() => {
        SplashScreen.hide();
    }, [])

    // initial set data
    useEffect(() => {
        switch (1) {
            case 1:
                setImage(require('../../../Assets/images/sand-timer.png'));
                setTitle('Pending approval');
                setSubTitle('Your approval is pending from admin usually it will take upto 2 days.')
                break;
            default:
                setImage(require('../../../Assets/images/calender.png'));
                setTitle('Account on hold');
                setSubTitle('Your account is on hold from admin')
                break;
        }

    }, [props.type]);

    // Function - handle connection
    function _handleConnect() {
        Linking.openURL('mailto:jotunconnects@gmail.com');
    }


    return (
        <SafeAreaView style={[Styles.flexOne, { paddingTop: -insets.top, paddingBottom: -insets.bottom }]}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <View style={[Styles.flexOne]}>
                <ScrollView showsVerticalScrollIndicator={false}
                    bounces={false}
                    keyboardShouldPersistTaps={'always'}
                    style={[Styles.fullHeight]}
                    contentContainerStyle={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
                    overScrollMode={'never'}>

                    {/* background image */}
                    <ImageBackground source={require('../../../Assets/images/home-bg.png')}
                        style={[Styles.fullWidth]}
                        imageStyle={[Styles.padding16]}>

                        <View style={[Styles.paddingTop48]}>
                            <Image source={require('../../../Assets/images/logo.png')}
                                style={[Styles.width100, Styles.height30, Styles.alignSelfCenter]}
                                resizeMode={'contain'} />
                        </View>

                        <View style={[Styles.alignSelfCenter, Styles.paddingTop40, Styles.paddingBottom12]}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight28, Styles.playfairDisplaySemiBold, Styles.colorWhite]}>
                                {title}
                            </Text>
                        </View>

                        <View style={[Styles.marginBottom32]} />

                    </ImageBackground>

                    <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.justifyCenter, Styles.paddingTop24]}>

                        <Image source={image}
                            style={[Styles.heightWidth72, Styles.alignSelfCenter]}
                            resizeMode="contain" />

                        <View style={[Styles.paddingTop16, Styles.paddingHorizontal50, Styles.alignSelfCenter,]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight18, Styles.playfairDisplaySemiBold, Styles.colorBlack, Styles.textAlignCenter]}>
                                {subTitle}
                            </Text>

                            <View style={[Styles.paddingTop32]}>
                                <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorDavyGrey, Styles.textAlignCenter]}>
                                    For more information contact to
                                </Text>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={_handleConnect}>
                                    <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorDavyGrey, Styles.textAlignCenter]}>
                                        jotunconnects@gmail.com
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    )
}