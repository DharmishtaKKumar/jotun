/* File : scan-invoice.js
 * Description : invoice scaning page
 *  Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
*/

import React, { useState, useRef, useEffect } from "react";
import { View, Text, Image, Linking, Platform, AppState, StatusBar, Modal } from "react-native";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';
import { check, PERMISSIONS, request } from 'react-native-permissions';
import Toast from 'react-native-toast-message';

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { toastConfig } from "../../../Navigator/router";
import { CustomNavigation } from "../../Components/Other";
import { TouchableOpacity } from "react-native";

export default function ScanUploadInvoice(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // reference variables
    const cameraRef = useRef();
    const device = useCameraDevice('back');
    const { hasPermission } = useCameraPermission();

    const [activeTab, setActiveTab] = useState(props.route.params.type);
    const [showLoader, setShowLoader] = useState(false);

    useEffect(() => {
        if (activeTab == 2) {
            //
        } else {
            _checkPermission();
        }
    }, [activeTab]);

    const _handleGoBack = () => {
        navigation.goBack();
    }

    // checking for camera permission
    const _checkPermission = async () => {
        let permission_check = await check(Platform.OS == 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA);
        console.log('permission_check |', permission_check);

        if (permission_check == 'granted') {
            return true;
        } else {
            return _requestPermission();
        }
    }

    // requesting for camera permission
    const _requestPermission = async () => {
        let permission_request = await request(Platform.OS == 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA);
        if (permission_request == 'granted') {
            return true;
        } else {
            Toast.show({ type: 'failure', text1: 'please allow camera permission' });
            return false;
        }
    }

    const _capturePhoto = async () => {
        let have_permission = await _checkPermission();
        if (have_permission) {
            if (cameraRef.current) {
                try {
                    // const data = await cameraRef.current.takePictureAsync({ quality: 0.8, orientation: 'portrait', fixOrientation: true, forceUpOrientation: true, pauseAfterCapture: true });
                    const data = await cameraRef.current?.takeSnapshot();
                    console.log('photo |', data);

                    const imageUri = data?.path.startsWith('file://') ? data.path : `file://${data.path}`;
                    setShowLoader(true);
                    setTimeout(() => {
                        setShowLoader(false);
                        navigation.goBack();
                    }, 2000);
                } catch (error) {
                    console.error('Error cropping image:', error);
                }
            }
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={activeTab == 1 ? 'light-content' : 'dark-content'}
                backgroundColor={activeTab == 1 ? '#000000B8' : 'transparent'} />

            {
                (activeTab == 1) ? (
                    <View style={[Styles.flexOne, { backgroundColor: '#000000B8' }]}>
                        <View style={[Styles.marginTop28, Styles.marginLeft20, Styles.marginRight21]}>
                            <Text style={[Styles.notoSansBold, Styles.fontSize30, Styles.lineHeight38, Styles.colorWhite]}>
                                Scan invoice
                            </Text>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.marginTop8, { color: '#DBDBDB' }]}>
                                Point your camera at invoice and capture it.
                            </Text>
                        </View>

                        <View style={[Styles.marginTop56, Styles.height336, Styles.borderWidth2, { marginHorizontal: CONSTANTS.Width38, borderColor: COLORS.CHROME_YELLOW }]}>
                            {
                                (isFocused && device) && (
                                    <Camera device={device}
                                        ref={cameraRef}
                                        isActive={true}
                                        style={[Styles.flexOne]}
                                        video={false}
                                        audio={false}
                                        onError={(err) => console.log('camera error |', err)} />
                                )
                            }
                        </View>

                        <View style={[Styles.position, Styles.bottom0, Styles.fullWidth, Styles.paddingVertical16, Styles.paddingHorizontal32, Styles.rowCenter, Styles.spaceBetween, { backgroundColor: COLORS.CHROME_YELLOW }]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.paddingVertical8, Styles.paddingHorizontal21, Styles.borderRadius16, { backgroundColor: '#EDBE46' }]}>
                                <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorNavy]}>
                                    Scan
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _capturePhoto()}
                                style={[Styles.padding1, Styles.backgroundColorWhite, Styles.heightWidth64, Styles.borderRadius100]}>
                                <View style={[Styles.flexOne, Styles.padding4, Styles.borderRadius100, { backgroundColor: COLORS.CHROME_YELLOW }]}>
                                    <View style={[Styles.flexOne, Styles.borderRadius100, Styles.backgroundColorWhite]} />
                                </View>
                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => setActiveTab(2)}>
                                <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorNavy]}>
                                    Upload
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ) : (
                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop24]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handleGoBack()}>
                                <Icon name={'arrow-left'}
                                    size={CONSTANTS.Width20}
                                    color={'#202020'} />
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.marginBottom32, Styles.height48, Styles.center, Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }, false && Styles.opacity50]}>
                            <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.colorNavy]}>
                                Upload Invoice
                            </Text>
                        </TouchableOpacity>
                    </View>
                )
            }

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                swipeable={false}
                onPress={() => Toast.hide()} />

            {
                (showLoader) && (
                    <Modal animationType={'fade'}
                        transparent
                        visible={showLoader}
                        onRequestClose={() => null}>

                        <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorBlur]}>
                            <View style={[Styles.width242, Styles.height123, Styles.center, Styles.borderRadius16, Styles.paddingHorizontal32, Styles.backgroundColorWhite]}>
                                <Image source={require('../../../Assets/images/loader.gif')}
                                    resizeMode={'contain'}
                                    style={[Styles.heightWidth32]} />

                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight18, Styles.textAlignCenter, { color: '#4D4D4D' }]}>
                                    We are adding your invoice Please hang in there.
                                </Text>
                            </View>
                        </View>
                    </Modal>
                )
            }
        </SafeAreaView>
    )
}
