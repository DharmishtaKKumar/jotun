
/**
 * File : notification-detail.js
 * Description: notification-detail screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState } from "react";
import { View, ScrollView, Image, Text } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation } from "../../Components/Other";
import { I18n } from "../../../Navigator/router";

export default function NotificationDetail(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useState variable
    const [data, setData] = useState(props.route.params.data);

    // initial set data
    useEffect(() => {
        setData(props.route.params.data);
    }, [props.route.params.data]);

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
            <CustomNavigation title={I18n.t('notification_detail')} back_navigation={true}/>

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
               style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height36, Styles.backgroundColorNavyBlue]} />

                {/* notification data */}
                <View style={[Styles.flexOne, Styles.backgroundColorCultured, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop8, { marginTop: -32 }]}>

                    {/* notification card  */}
                    <View style={[Styles.flexOne, Styles.padding16]}>
                        {
                            (data.image) &&
                            <Image source={{ uri: data.image }}
                                style={[Styles.width328, Styles.height151, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32]}
                                resizeMode={'cover'} />
                        }
                        <Text style={[Styles.playfairDisplayRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.paddingTop16]}>
                            {data.title}
                        </Text>
                        <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.paddingTop16, Styles.width263]}>
                            {data.description}
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}