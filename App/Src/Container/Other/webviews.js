/**
 * File : webview.js
 * Description: webview screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context,react-native-webview
 * Version: 1.1
 */

import React, { useState, useRef, createRef, useEffect } from "react";
import { View, ScrollView, ActivityIndicator, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { WebView } from 'react-native-webview';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";

export default function WebViews(props) {

    let htmlContent = `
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
       
        src="https://view.officeapps.live.com/op/embed.aspx?src=`+ props.route.params.url + `"
          frameborder="0" 
          allowfullscreen
        ></iframe>
      </body>
    </html>
  `;

    //   let General_Content = `
    //   <!DOCTYPE html>
    //   <html>
    //     <head>
    //       <meta name="viewport" content="width=device-width, initial-scale=1.0">
    //       <style>
    //         body, html {
    //           margin: 0;
    //           padding: 0;
    //           height: 100%;
    //           overflow: hidden;
    //         }
    //         iframe {
    //           width: 100%;
    //           height: 100%;
    //           border: none;
    //         }
    //       </style>
    //     </head>
    //     <body>
    //       <iframe 

    //       src=" https://docs.google.com/gview?embedded=true&url=`+ props.route.params.url + `"
    //         frameborder="0" 
    //         allowfullscreen
    //       ></iframe>
    //     </body>
    //   </html>
    // `;


    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useState variable
    const [showLoader, setLoaderStatus] = useState(true);
    const [resourceType, setResourceType] = useState(props.route.params.resourceType);
    const [isTimeoutTriggered, setIsTimeoutTriggered] = useState(true);
    const [date, setDate] = useState(new Date());
    // const [reloadKey, setReloadKey] = useState(0);
    const [webViewSource, setWebViewSource] = useState({
        uri: `https://docs.google.com/gview?embedded=true&url=${props.route.params.url}`
    });

    // create ref variable
    const webViewRef = createRef();
    const webviewStatusRef = useRef(true);

    useEffect(() => {
        setResourceType(props.route.params.resourceType);
    }, [props.route.params.resourceType]);

    useEffect(() => {
        setTimeout(() => {
            setIsTimeoutTriggered(false);
            // setLoaderStatus(false);
        }, 2000);
    }, []);

    // useEffect(() => {
    //     // Force reload on some condition, e.g., failed loading after multiple attempts
    //     if (attempts > 3) {
    //       setReloadKey(prevKey => prevKey + 1);
    //     }
    //   }, [attempts]);

    // INLINE-COMPONENT - web loader
    const WebLoader = () => {
        return (
            <View style={[Styles.fullHeight, Styles.fullWidth, Styles.center, Styles.zeroZindex1]}>
                <ActivityIndicator color={COLORS.PRIMARY_COLOR}
                    size={'small'} />
            </View>
        )
    }

    // Auto-dismisses the cookie consent modal, then clicks the "Paint Calculator" button
    const paintCalculatorInjectedJS = `
        (function() {
            try {
                localStorage.setItem('OptanonAlertBoxClosed', new Date().toISOString());
                localStorage.setItem('CookieConsent', 'true');
                document.cookie = 'OptanonAlertBoxClosed=' + new Date().toISOString() + '; path=/';
            } catch (e) {}

            var clickedConsent = false;
            var attempts = 0;
            var maxAttempts = 60;

            function clickByText(texts) {
                var nodes = document.querySelectorAll('button, a, [role="button"]');
                for (var i = 0; i < nodes.length; i++) {
                    var el = nodes[i];
                    var t = (el.innerText || el.textContent || '').trim().toLowerCase();
                    for (var j = 0; j < texts.length; j++) {
                        if (t === texts[j]) { el.click(); return true; }
                    }
                }
                return false;
            }

            var timer = setInterval(function() {
                attempts++;

                if (!clickedConsent) {
                    if (clickByText(['accept all cookies', 'accept all', 'reject all'])) {
                        clickedConsent = true;
                    }
                }

                if (clickedConsent || attempts > 6) {
                    if (clickByText(['paint calculator'])) {
                        clearInterval(timer);
                        return;
                    }
                }

                if (attempts >= maxAttempts) {
                    clearInterval(timer);
                }
            }, 500);
        })();
        true;
    `;

    const PaintCalculatorWebView = () => {
        return (
            <WebView ref={webViewRef}
                onLoadProgress={({ nativeEvent }) => {
                    if (nativeEvent.progress == 1) {
                        setLoaderStatus(false);
                    }
                }}
                ignoreSslError={true}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                startInLoadingState={true}
                originWhitelist={['*']}
                injectedJavaScript={paintCalculatorInjectedJS}
                source={{ uri: props.route.params.url }}
                style={[Styles.flexOne, Styles.backgroundColorWhite]} />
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
                setBuiltInZoomControls={false}
                source={{ html: htmlContent }}
                style={[Styles.flexOne, Styles.backgroundColorWhite]} />
        )
    }

    return (
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
<SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorNavyBlue]}
            edges={['top']}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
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
                            : (resourceType == 'PAINT_CALCULATOR') ?
                            <PaintCalculatorWebView />
                            :
                            <>
                                {
                                    (showLoader == true) &&
                                    < WebLoader />
                                }
                                <WebView
                                    //  key={reloadKey}
                                    ref={webViewRef}
                                    onLoad={(syntheticEvent) => {
                                        const { nativeEvent } = syntheticEvent;

                                        console.log('onLoad:: ', nativeEvent.title, props.route.params.url);
                                        if (nativeEvent.title == '') {
                                            console.log('native events True :::', nativeEvent);
                                            setLoaderStatus(true);
                                            // setDate(new Date());
                                            webViewRef.current.reload();
                                            setWebViewSource({
                                                uri: `https://docs.google.com/gview?embedded=true&url=${props.route.params.url}`
                                            });
                                        }
                                        if (nativeEvent.title == 'fenomastic-wonderwall-life') {
                                            console.log('native events', nativeEvent);
                                            setLoaderStatus(true);
                                            setWebViewSource({
                                                uri: props.route.params.url
                                            });
                                            webViewRef.current.reload();
                                        }

                                        if (nativeEvent.title == `docs.google.com/gview?embedded=true&url=${props.route.params.url}`) {
                                            console.log('props.route.params.url  ::', props.route.params.url);
                                            console.log('native events False :::', nativeEvent);
                                            setLoaderStatus(true);
                                            webViewRef.current.reload();
                                            // setDate(new Date());
                                            setWebViewSource({
                                                uri: `https://docs.google.com/gview?embedded=true&url=${props.route.params.url}`
                                            });
                                        }

                                    }}

                                    onLoadProgress={({ nativeEvent }) => {
                                        if (nativeEvent.progress == 1) {
                                            console.log('Stop loader:::', nativeEvent);
                                            setLoaderStatus(false);
                                        }
                                    }}

                                    ignoreSslError={true}
                                    javaScriptEnabled={true}
                                    domStorageEnabled={false}
                                    incognito={false}
                                    startInLoadingState={true}
                                    // source={{ html: General_Content }} 
                                    // source={{ uri: `https://view.officeapps.live.com/op/embed.aspx?src=${props.route.params.url}` }}
                                    // source={{ uri: `https://docs.google.com/gview?embedded=true&url=${props.route.params.url}`}}
                                    // source={{ uri: props.route.params.url }}
                                    source={webViewSource}
                                    style={[Styles.flexOne, Styles.backgroundColorWhite]} />
                            </>
                    }

                </View>
            </ScrollView>
        </SafeAreaView>
    )
}