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

export default function WebViews(props) {

    let  htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body, html {
            margin: 0;
            padding: 0;
            height: 100%;
            overflow: hidden;
          }
          iframe {
            width: 100%;
            height: 100%;
            border: none;
          }
        </style>
      </head>
      <body>
        <iframe 
       
        src="https://view.officeapps.live.com/op/embed.aspx?src=`+props.route.params.url+`"
          frameborder="0" 
          allowfullscreen
        ></iframe>
      </body>
    </html>
  `;
    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useState variable
    const [showLoader, setLoaderStatus] = useState(true);
    const [resourceType, setResourceType] = useState(props.route.params.resourceType);
    const [isTimeoutTriggered, setIsTimeoutTriggered] = useState(true);

    console.log('isTimeoutTriggered  ::', isTimeoutTriggered, props.route.params.url);

    // create ref variable
    const webViewRef = createRef();

    useEffect(() => {
        setResourceType(props.route.params.resourceType);
    }, [props.route.params.resourceType]);

    useEffect(() => {
            setTimeout(() => {
                setIsTimeoutTriggered(false);
                setLoaderStatus(false);
            }, 2000);
    }, []);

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
            <WebView ref={webViewRef}
                onLoadEnd={(syntheticEvent) => {
                    const { nativeEvent } = syntheticEvent;
                    if (nativeEvent.loading == false) {
                        setIsTimeoutTriggered(nativeEvent.loading);
                    }
                    console.log('loading status :: ', nativeEvent);
                }}
                // onLoadStart={() => setIsTimeoutTriggered(true)}
                ignoreSslError={true}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                incognito={true}
                originWhitelist={['*']}
                setBuiltInZoomControls= {false}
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
                            <>
                                {
                                    isTimeoutTriggered == true &&
                                        <WebLoader />
                                }
                                <PPTWebView />
                            </>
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
                                        if (nativeEvent.loading == true) {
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