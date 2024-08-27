/* File : Update.js
 * Description : update file
 *  Author URI : https://evoqins.com
 * Integrations : react-native-splash-screen
 * Version : v1.1
*/

import React, { useState, } from "react";
import { View, Text, Image, Linking, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import SplashScreen from 'react-native-splash-screen';

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { Statusbar } from "../../Components/StatusBar";

export default function Update(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    useState(() => {
        SplashScreen.hide();
    }, []);

    // API Function - handle update
    const _update = async() => {
        let android_url= 'https://play.google.com/store/apps/details?id=com.thejotunway';
        let ios_url= 'https://apps.apple.com/app/the-jotun-way/id6667111817';
        let url= Platform.OS == 'ios' ? ios_url : android_url;

		const supported = await Linking.canOpenURL(url);
		await Linking.openURL(url);
		if (supported) {
			await Linking.openURL(url);
		}
    }

    return (

        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <View style={[Styles.height100, Styles.backgroundColorPrimary]} />

            {/* chat container */}
            <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>
                <View style={[Styles.center, Styles.marginTop8]}>
                    <Image source={require('../../../Assets/images/update.gif')}
                        style={[Styles.heightWidth204]}
                        resizeMode={'contain'} />

                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize16, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.marginTopMinus16]}>
                        Update required
                    </Text>

                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorDavyGrey, Styles.marginTop24, Styles.textAlignCenter, Styles.paddingHorizontal16]}>
                        Please update our application for an improved experience! We have added new features to improve your experience and ensure a smoother process.
                    </Text>
                </View>

                {/* update button  */}
                <View style={[Styles.paddingHorizontal16, Styles.paddingTop35]}>
                    <PrimaryButton type={1}
                        label={"Update app"}
                        disabled={false}
                        onPress={_update} />
                </View>
            </View>
        </SafeAreaView>
    )
}
