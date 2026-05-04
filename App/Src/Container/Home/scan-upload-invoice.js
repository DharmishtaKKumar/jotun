/* File : scan-invoice.js
 * Description : invoice scaning page
 *  Author URI : https://evoqins.com
 * Integrations : @react-native-documents/picker, react-native-vision-camera, react-native-permissions
 * Version : v1.1
*/

import React, { useState, useRef, useEffect } from "react";
import { View, Text, Image, Linking, Platform, AppState, StatusBar, Modal } from "react-native";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';
import { check, PERMISSIONS, request } from 'react-native-permissions';
import Toast from 'react-native-toast-message';
import { types, pick, keepLocalCopy } from 'react-native-document-picker';

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { I18n } from "../../../Navigator/router";
import { ActivityIndicators, CustomNavigation } from "../../Components/Other";
import { TouchableOpacity } from "react-native";
import { _formatFileSize } from "../../../Helper";
import { FileSelector } from "../../Components/Modal";
import { launchImageLibrary } from 'react-native-image-picker';
import { act } from "react";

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

    // useState variables
    const [activeTab, setActiveTab] = useState(props.route.params.type);
    const [screenLoading, setScreenLoading] = useState(true);
    const [fileSelector, setFileSelector] = useState(false);
    const [cameraActive, setCameraActive] = useState(true);

    useEffect(() => {
        if (activeTab == 2) {
            setFileSelector(true);
        } else {
            _checkPermission();
        }
    }, [activeTab]);

     const _handleFileSelectorClose =() => {
        setScreenLoading(false);
        setFileSelector(false);
    }
    
    const _handleFile = async (status, data) => {
        setCameraActive(false);      // hides camera
        setFileSelector(false);

        if (!status) {
            navigation.goBack();
            return;
        }

        setTimeout(() => {
            if (data == 1) {
                _handleImagePicker();
            } else if (data == 2) {
                _pickFile();
            }
        }, 300);
    };

    const _handleGoBack = () => {
        navigation.goBack();
    }

    // checking for camera permission
    const _checkPermission = async () => {
        let permission_check = await check(Platform.OS == 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA);
        console.log('permission_check |', permission_check);

        if (permission_check == 'granted') {
            setScreenLoading(false);
            return true;
        } else {
            return _requestPermission();
        }
    }

    // requesting for camera permission
    const _requestPermission = async () => {
        let permission_request = await request(Platform.OS == 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA);
        setScreenLoading(false);
        if (permission_request == 'granted') {
            return true;
        } else {
            Toast.show({ type: 'failure', text1: I18n.t('please_allow_camera_permission') });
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
                    let file_name = imageUri.split('/').pop();

                    navigation.replace('invoice-sales-quantity', { file_type: 'image/jpg', file_name: file_name, file_uri: imageUri, upload_type: 'camera_platform' });
                } catch (error) {
                    console.error('Error cropping image:', error);
                }
            }
        }
    }

    // const _handleImagePicker = async () => {
    //     console.log('_handleImagePicker::');
    //     setScreenLoading(false);

    //     const options = {
    //         saveToPhotos: true,
    //         mediaType: 'photo',
    //         includeBase64: false,
    //     };
    //     if (props.docType == 'image') {
    //         try {
    //             let document = await launchImageLibrary(options);
    //             let file = {
    //                 name: document.assets[0].fileName,
    //                 uri: document.assets[0].uri,
    //                 type: document.assets[0].type,
    //                 size: document.assets[0].fileSize
    //             }

    //             const [copyResult] = await keepLocalCopy({
    //                 files: [{ uri: file.uri, fileName: file.name ?? 'invoice' }],
    //                 destination: 'documentDirectory',
    //             });
    //             let file_size = _formatFileSize(file.size);
    //             navigation.replace('invoice-sales-quantity', { file_type: file.type, file_name: file.name, file_uri: copyResult.localUri, file_size: file_size });
    //         } catch (error) {
    //             //navigation.goBack();
    //             console.log('error filePicker || catch ||', error);
    //         }
    //     } 
    // }

    // Function - picking files
    // const _pickFile = async (type) => {
    //     try {
    //         setScreenLoading(true);
    //         const results = await pick({
    //             allowMultiSelection: false,
    //             type: [types.images, types.pdf],
    //         });

    //         const [copyResult] = await keepLocalCopy({
    //             files: [{ uri: results[0].uri, fileName: results[0].name ?? 'invoice' }],
    //             destination: 'documentDirectory',
    //         });
    //         setScreenLoading(false);

    //         if (copyResult.status === 'success') {
    //             let file_size = _formatFileSize(results[0].size);
    //             navigation.replace('invoice-sales-quantity', { file_type: results[0].type, file_name: results[0].name, file_uri: copyResult.localUri, file_size: file_size });
    //         } else {
    //             navigation.goBack();
    //         }
    //     } catch (err) {
    //         setScreenLoading(false);
    //         navigation.goBack();
    //         console.error('picker catch error |', err);
    //     }
    // }

    const _handleImagePicker = async () => {
        setScreenLoading(false);

        const options = {
            mediaType: 'photo',
            selectionLimit: 1,
            includeBase64: false,
        };

        try {
            let document = await launchImageLibrary(options);

            if (document.didCancel) {
                setCameraActive(true);
                return;
            }

            const asset = document.assets?.[0];

            let file = {
                name: asset.fileName,
                uri: asset.uri,
                type: asset.type,
                size: asset.fileSize
            };

            const [copyResult] = await keepLocalCopy({
                files: [{ uri: file.uri, fileName: file.name ?? 'invoice' }],
                destination: 'documentDirectory',
            });

            let file_size = _formatFileSize(file.size);

            navigation.replace('invoice-sales-quantity', {
                file_type: file.type,
                file_name: file.name,
                file_uri: copyResult.localUri,
                file_size,
                upload_type: 'gallery_platform',
            });

        } catch (error) {
            setCameraActive(true);
            console.log('image picker error', error);
        }
    };

    const _pickFile = async () => {
        try {
            setScreenLoading(true);

            const results = await pick({
                allowMultiSelection: false,
                type: [types.pdf],   // ONLY pdf
            });

            const [copyResult] = await keepLocalCopy({
                files: [{ uri: results[0].uri, fileName: results[0].name ?? 'invoice' }],
                destination: 'documentDirectory',
            });

            setScreenLoading(false);

            if (copyResult.status === 'success') {
                navigation.replace('invoice-sales-quantity', {
                    file_type: results[0].type,
                    file_name: results[0].name,
                    file_uri: copyResult.localUri,
                    file_size: _formatFileSize(results[0].size),
                    upload_type: 'document_platform',
                });
            } else {
                navigation.goBack();
            }

        } catch (err) {
            setScreenLoading(false);
            navigation.goBack();
            console.error('picker error:', err);
        }
    };


    return (
        <SafeAreaView style={[Styles.flexGrowOne, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <StatusBar barStyle={'light-content'}
                backgroundColor={'#000000B8'} />

            {
                (screenLoading) ? (<ActivityIndicators />) : (
                    <View style={[Styles.flexOne, { backgroundColor: '#000000B8' }]}>
                        {cameraActive == true &&
                            <>
                                <View style={[Styles.marginTop28, Styles.marginLeft20, Styles.marginRight21]}>
                                    <Text style={[Styles.notoSansBold, Styles.fontSize30, Styles.lineHeight38, Styles.colorWhite]}>
                                        {I18n.t('scan_invoice')}
                                    </Text>
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.marginTop8, { color: '#DBDBDB' }]}>
                                        Point your camera at invoice and capture it.
                                    </Text>
                                </View>

                                <View style={[Styles.position, { top: 16, right: 16 }]}>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.borderRadius100, Styles.borderWidth2, { borderColor: COLORS.WHITE }]}
                                        onPress={() => _handleGoBack()}>
                                        <Icon name={'close'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.WHITE} />
                                    </TouchableOpacity>
                                </View>
                                <View style={[Styles.marginTop56, Styles.height336, Styles.borderWidth2, { marginHorizontal: CONSTANTS.Width38, borderColor: COLORS.CHROME_YELLOW }]}>
                                    {(isFocused && device) && (
                                        <Camera
                                            device={device}
                                            ref={cameraRef}
                                            isActive={cameraActive}
                                            style={[Styles.flexOne]}
                                            video={false}
                                            audio={false}
                                        />
                                    )}
                                </View>
                                <View style={[Styles.position, Styles.bottom0, Styles.center, Styles.fullWidth, Styles.paddingVertical16, Styles.paddingHorizontal32, Styles.rowCenter, Styles.spaceBetween, { backgroundColor: COLORS.CHROME_YELLOW }]}>

                                    {/* commented as per figma comment and design team feedback */}
                                    {/* <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.paddingVertical8, Styles.paddingHorizontal21, Styles.borderRadius16, { backgroundColor: '#EDBE46' }]}>
                                <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorNavy]}>
                                    Scan
                                </Text>
                            </TouchableOpacity> */}
                                    <View />

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _capturePhoto()}
                                        style={[Styles.padding1, Styles.backgroundColorWhite, Styles.heightWidth64, Styles.borderRadius100]}>
                                        <View style={[Styles.flexOne, Styles.padding4, Styles.borderRadius100, { backgroundColor: COLORS.CHROME_YELLOW }]}>
                                            <View style={[Styles.flexOne, Styles.borderRadius100, Styles.backgroundColorWhite]} />
                                        </View>
                                    </TouchableOpacity>

                                    {/* commented as per figma comment and design team feedback */}
                                    {/* <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _pickFile()}>
                                <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorNavy]}>
                                    Upload
                                </Text>
                            </TouchableOpacity> */}
                                    <View />
                                </View>
                            </>
                        }
                    </View>
                )
            }
            {
                (fileSelector) &&
                <FileSelector show={fileSelector}
                onClose={() => _handleFileSelectorClose()}
                    onPress={(status, data) => _handleFile(status, data)} />
            }
        </SafeAreaView>
    )
}
