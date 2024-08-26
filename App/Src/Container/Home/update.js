/* File : Update.js
 * Description : update file
 *  Author URI : https://evoqins.com
 * Integrations : react-native-splash-screen
 * Version : v1.1
*/

import React, { useState, } from "react";
import { View, Text, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import SplashScreen from 'react-native-splash-screen';

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { Statusbar } from "../../Components/StatusBar";
<<<<<<< HEAD
import SplashScreen from 'react-native-splash-screen';
import { I18n } from "../../../Navigator/router";
=======
>>>>>>> origin/sampath-dev

export default function Update(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    useState(() => {
        SplashScreen.hide();
    }, []);

    // API Function - handle update
    const _update = () => {
        // TODO:- stores linking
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
                        {I18n.t('update_required')}
                    </Text>

                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorDavyGrey, Styles.marginTop24, Styles.textAlignCenter, Styles.paddingHorizontal16]}>
                        {I18n.t('update_required_desc')}
                    </Text>
                </View>

                {/* update button  */}
                <View style={[Styles.paddingHorizontal16, Styles.paddingTop35]}>
                    <PrimaryButton type={1}
                        label={I18n.t('update_app')}
                        disabled={false}
                        onPress={_update} />
                </View>
            </View>
        </SafeAreaView>
    )
}
