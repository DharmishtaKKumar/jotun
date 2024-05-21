/**
 * File : webview.js
 * Description: webview screen
 * Author URI : https://evoqins.com
 * Integrations: 
 * Version: 1.1
 */

import React, { useState, useEffect, createRef } from "react";
import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { WebView } from 'react-native-webview';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation, ActivityIndicators } from "../../Components/Other";


export default function WebViews(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useState variable
    const [showLoader, setLoaderStatus] = useState(true);

    // create ref variable
    const webViewRef = createRef();

    // navigation variable
    const navigation = useNavigation();

    // INLINE-COMPONENT - web loader
    const WebLoader = () => {
        return (
            <View style={[Styles.fullHeight,Styles.fullWidth, Styles.center,Styles.zeroZindex1]}>
                <ActivityIndicator color={COLORS.PRIMARY_COLOR}
                    size={'small'} />
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height56]} />
                </View>
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>
                    {/* <WebView source={{ uri: props.route.params.url}} style={{ flex: 1 }} /> */}
                    {
                        (showLoader == true) &&
                        < WebLoader />
                    }
                    <WebView
                        ref={webViewRef}
                        onLoadEnd={(syntheticEvent) => {
                            const { nativeEvent } = syntheticEvent;
                            if (nativeEvent.loading == false) {
                                setLoaderStatus(nativeEvent.loading);
                            }
                        }}
                        ignoreSslError={true}
                        javaScriptEnabled={true}
                        domStorageEnabled={true}
                        incognito={true}
                        source={{ uri: `https://docs.google.com/gview?embedded=true&url=${props.route.params.url}` }}
                        style={[Styles.flexOne, Styles.backgroundColorWhite]} />

                    {/* for ppt check url ::=>  "https://docs.google.com/presentation/d/14HOC-3x97Jj2C7KSAVXnG_tCC3lOMz_j/edit?usp=drive_link&ouid=112631978530473603592&rtpof=true&sd=true" */}
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}