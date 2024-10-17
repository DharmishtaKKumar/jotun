/**
 * File : webview.js
 * Description: webview screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context,react-native-webview
 * Version: 1.1
 */

import React, { useState, createRef, useEffect } from "react";
import { View, ScrollView, ActivityIndicator, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { WebView } from 'react-native-webview';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";


const htmlContent = `
 <!DOCTYPE html>
<html>
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title></title>
</head>
<body>
<iframe src="https://view.officeapps.live.com/op/embed.aspx?src=https://jotun-dev.s3.ap-south-1.amazonaws.com/public/admin/master/JW_2.0_DURABILITY_DEFINED_-_Kanva.ppt" width="800" height="600" frameborder="0"></iframe>
</body>
</html>
  `;

export default function WebViews(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useState variable
    const [showLoader, setLoaderStatus] = useState(true);
    const [resourceType, setResourceType] = useState(props.route.params.resourceType);

    // create ref variable
    const webViewRef = createRef();

    useEffect(() => {
        setResourceType(props.route.params.resourceType);
    }, [props.route.params.resourceType]);

    // INLINE-COMPONENT - web loader
    const WebLoader = () => {
        return (
            <View style={[Styles.fullHeight, Styles.fullWidth, Styles.center, Styles.zeroZindex1]}>
                <ActivityIndicator color={COLORS.PRIMARY_COLOR}
                    size={'small'} />
            </View>
        )
    }

    const PPTWebView = (props) => {
        return (
            <WebView
                ref={webViewRef}
                onLoadEnd={(syntheticEvent) => {
                    const { nativeEvent } = syntheticEvent;
                    if (nativeEvent.loading == false) {
                        setLoaderStatus(nativeEvent.loading);
                    }
                    console.log('loading status :: ', nativeEvent);
                }}
                ignoreSslError={true}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                incognito={true}
                originWhitelist={['*']}
                source={{ html: htmlContent }}
                // source= {{ uri : 'https://warm-kashata-06dc55.netlify.app'}}
                // source={{ uri: `https://docs.google.com/gview?embedded=true&url=${props.route.params.url}` }}
                style={[Styles.flexOne, Styles.backgroundColorWhite]} />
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
                   
                    {
                        (resourceType == 'PPT') ?
                            <PPTWebView />
                            :
                            <>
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
                                        console.log('loading status :: ', nativeEvent);
                                    }}
                                    ignoreSslError={true}
                                    javaScriptEnabled={true}
                                    domStorageEnabled={true}
                                    incognito={true}
                                    // source={{ uri: `https://view.officeapps.live.com/op/embed.aspx?src=${props.route.params.url}` }}
                                    source={{ uri: `https://docs.google.com/gview?embedded=true&url=${props.route.params.url}` }}
                                    style={[Styles.flexOne, Styles.backgroundColorWhite]} />
                            </>
                    }
                   
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}