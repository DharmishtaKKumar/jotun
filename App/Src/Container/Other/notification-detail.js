
/**
 * File : notification-detail.js
 * Description: notification-detail screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version:1.1
 */

import React from "react";
import { View, StatusBar, ScrollView, Image, Text } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation } from "../../Components/Other";

export default function NotificationDetail() {
    
    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Notification detail'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}

                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height36, Styles.backgroundColorPrimary]} />


                {/* notification data */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop8, { marginTop: -32 }]}>

                    {/* notification card  */}
                    <View style={[Styles.flexOne, Styles.padding16]}>
                        <Image source={require('../../../Assets/images/notification-detail.png')}
                            style={[Styles.width328, Styles.height151, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32]}
                            resizeMode={'cover'} />


                        <Text style={[Styles.playfairDisplayRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.paddingTop16]}>
                            Exclusive Limited-Time Offers!
                        </Text>
                        <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.paddingTop16, Styles.width263]}>
                            Keep an eye out for special deals available only during this campaign. Act fast to grab these before they're gone!
                        </Text>

                    </View>


                </View>
            </ScrollView>
        </SafeAreaView>
    )
}