/* File : scan-invoice.js
 * Description : invoice scaning page
 *  Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Linking,
  Platform,
  AppState,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import SplashScreen from 'react-native-splash-screen';
import NetInfo from '@react-native-community/netinfo';
import { launchImageLibrary } from 'react-native-image-picker';
import { types, pick } from '@react-native-documents/picker';
import { Camera } from 'react-native-vision-camera';
import Toast from 'react-native-toast-message';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { PrimaryButton } from '../../Components/Button';
import { Statusbar } from '../../Components/StatusBar';
import { I18n } from '../../../Navigator/router';
import { ActivityIndicators, CustomNavigation } from '../../Components/Other';
import { TouchableOpacity } from 'react-native';
import { FileSelector } from '../../Components/Modal';
import { _formatFileSize } from '../../../Helper';

export default function ScanInvoice(props) {
  // useSafeAreaInsets variable
  const insets = useSafeAreaInsets();

  // navigation declaration
  const navigation = useNavigation();

  const [fileSelector, setFileSelector] = useState(false);
  const [screenLoading, setScreenLoading] = useState(false);

  // Function - requesting camera permission (shows a single native popup)
  const _requestCameraPermission = async () => {
    try {
      const previousStatus = Camera.getCameraPermissionStatus();

      if (previousStatus === 'granted') {
        return true;
      }

      // Always attempt the request so the native popup shows whenever the OS
      // still allows it (first run or a soft-denied state).
      const status = await Camera.requestCameraPermission();

      if (status === 'granted') {
        return true;
      }

      // The OS won't show the popup again (permanently denied / restricted) —
      // guide the user to settings instead.
      Toast.show({
        type: 'failure',
        text1: I18n.t('please_allow_camera_permission'),
      });
      Linking.openSettings();
      return false;
    } catch (e) {
      console.log('Camera permission error:', e);
      return false;
    }
  };

  // Function - handling scan and upload
  const _handleScanUpload = async type => {
    if (type == 1) {
      const granted = await _requestCameraPermission();
      if (granted) {
        navigation.navigate('scan-upload-invoice', { type });
      }
    } else {
      setFileSelector(true);
    }
  };

  //Function to handle the file selector close
  const _handleFileSelectorClose = () => {
    setScreenLoading(false);
    setFileSelector(false);
  };

  //Function to handle the type
  const _handleFile = async (status, data) => {
    setScreenLoading(true);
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

  const _handleImagePicker = async () => {
    console.log('joiji');
    const options = {
      mediaType: 'photo',
      selectionLimit: 1,
      includeBase64: false,
    };

    try {
      let document = await launchImageLibrary(options);

      if (document.didCancel) {
        setScreenLoading(false);
        return;
      }

      const asset = document.assets?.[0];

      let file = {
        name: asset.fileName,
        uri: asset.uri,
        type: asset.type,
        size: asset.fileSize,
      };
      // const [copyResult] = await keepLocalCopy({
      //     files: [{ uri: file.uri, fileName: file.name ?? 'invoice' }],
      //     destination: 'documentDirectory',
      // });

      let file_size = _formatFileSize(file.size);

      navigation.navigate('invoice-sales-quantity', {
        file_type: file.type,
        file_name: file.name,
        file_uri: file.uri,
        file_size,
        upload_type: 'gallery_platform',
      });

      setScreenLoading(false);
    } catch (error) {
      console.log('image picker error', error);

      setScreenLoading(false);
    }
  };

  // const _pickFile = async () => {

  //     try {
  //         setScreenLoading(true);

  //         const results = await pick({
  //             allowMultiSelection: false,
  //             type: [types.pdf],   // ONLY pdf
  //         });

  //         const [copyResult] = await keepLocalCopy({
  //             files: [{ uri: results[0].uri, fileName: results[0].name ?? 'invoice' }],
  //             destination: 'documentDirectory',
  //         });

  //         setScreenLoading(false);

  //         if (copyResult.status === 'success') {
  //             navigation.navigate('invoice-sales-quantity', {
  //                 file_type: results[0].type,
  //                 file_name: results[0].name,
  //                 file_uri: copyResult.localUri,
  //                 file_size: _formatFileSize(results[0].size),
  //                 upload_type: 'document_platform',
  //             });
  //         } else {
  //             navigation.goBack();
  //         }
  //         setScreenLoading(false);
  //     } catch (err) {
  //         setScreenLoading(false);
  //         navigation.goBack();
  //         console.error('picker error:', err);
  //     }
  // };
  const _pickFile = async () => {
    try {
      setScreenLoading(true);

      const results = await pick({
        allowMultiSelection: false,
        type: [types.pdf],
      });

      const file = results[0];
      navigation.navigate('invoice-sales-quantity', {
        file_type: file.type,
        file_name: file.name,
        file_uri: file.uri, // ✅ direct uri
        file_size: _formatFileSize(file.size),
        upload_type: 'document_platform',
      });

      setScreenLoading(false);
    } catch (err) {
      setScreenLoading(false);
      navigation.goBack();
      console.error('picker error:', err);
    }
  };

  return (
    // <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorNavyBlue,]}
    //     edges={['top']}
    //     forceInset={CONSTANTS.forceInset}>

    <SafeAreaView
      style={[Styles.flexkOne, Styles.backgroundColorNavyBlue]}
      edges={['top']}
      forceInset={CONSTANTS.forceInset}
    >
      {/* status bar */}
      <Statusbar barStyle={'light-content'} backgroundColor={'transparent'} />

      {/* header tab */}
      <CustomNavigation title={I18n.t('scan_invoice')} back_navigation={true} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        keyboardShouldPersistTaps={'always'}
        style={[Styles.fullHeight, Styles.backgroundColorWhite]}
        contentContainerStyle={[Styles.flexGrowOkne]}
        overScrollMode={'never'}
      >
        <View style={[Styles.height40, Styles.backgroundColorNavyBlue]} />

        <View
          style={[
            Styles.flexOne,
            Styles.spaceBetween,
            Styles.padding16,
            Styles.backgroundColorWhite,
            Styles.borderTopLeftRadius32,
            Styles.borderTopRightRadius32,
            { marginTop: -32 },
          ]}
        >
          {screenLoading == true ? (
            <ActivityIndicators />
          ) : (
            <>
              <View>
                <View
                  style={[
                    Styles.marginBottom24,
                    Styles.padding16,
                    Styles.borderRadius8,
                    Styles.borderWidth2,
                    Styles.row,
                    Styles.alignItemsFlexStart,
                    { backgroundColor: '#F3F4ED', borderColor: '#FBE6B3' },
                  ]}
                >
                  <Icon
                    name={'award-start'}
                    color={COLORS.CHROME_YELLOW}
                    size={CONSTANTS.Width16}
                    style={[Styles.marginRight8]}
                  />

                  <Text
                    style={[
                      Styles.notoSansMedium,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      { color: '#202020' },
                    ]}
                  >
                    {I18n.t('scan_invoices_earn_points')}
                  </Text>
                </View>

                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  onPress={() => _handleScanUpload(1)}
                  style={[
                    Styles.center,
                    Styles.fullWidth,
                    Styles.height210,
                    Styles.borderRadius8,
                    Styles.borderWidth2,
                    Styles.borderDash,
                    Styles.marginBottom16,
                    { borderColor: COLORS.CHROME_YELLOW },
                  ]}
                >
                  <Icon
                    name={'doc-scan'}
                    size={CONSTANTS.Width40}
                    color={COLORS.CHROME_YELLOW}
                    styl={[Styles.marginBottom8]}
                  />

                  <Text
                    style={[
                      Styles.notoSansMedium,
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      { color: COLORS.CHROME_YELLOW },
                    ]}
                  >
                    {I18n.t('tap_to_scan_invoices')}
                  </Text>
                </TouchableOpacity>

                <View style={[Styles.rowCenter, Styles.marginBottom12]}>
                  <View
                    style={[
                      Styles.flexOne,
                      Styles.height1,
                      { backgroundColor: COLORS.PLATINUM },
                    ]}
                  />
                  <Text
                    style={[
                      Styles.marginHorizontal16,
                      Styles.notoSansMedium,
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      { color: '#B3B3B3' },
                    ]}
                  >
                    {I18n.t('or_separator')}
                  </Text>
                  <View
                    style={[
                      Styles.flexOne,
                      Styles.height1,
                      { backgroundColor: COLORS.PLATINUM },
                    ]}
                  />
                </View>

                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  onPress={() => _handleScanUpload(2)}
                  style={[
                    Styles.rowCenter,
                    Styles.alignSelfCenter,
                    Styles.paddingHorizontal24,
                    Styles.paddingVertical10,
                    Styles.borderRadius4,
                    Styles.borderWidth2,
                    Styles.borderDash,
                    { borderColor: '#CCCCCC' },
                  ]}
                >
                  <Icon
                    name={'upload'}
                    size={CONSTANTS.Width16}
                    color={COLORS.NAVY}
                    style={[Styles.marginRight6]}
                  />

                  <Text
                    style={[
                      Styles.notoSansRegular,
                      Styles.fontSize10,
                      Styles.lineHeight16,
                      Styles.colorNavy,
                    ]}
                  >
                    {I18n.t('upload_invoice_from_files')}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={[]}>
                <View
                  style={[
                    Styles.rowCenter,
                    Styles.alignSelfCenter,
                    Styles.marginBottom8,
                    Styles.marginTop111
                  ]}
                >
                  <Icon
                    name={'circle-question'}
                    size={CONSTANTS.Width16}
                    s
                    color={'#202020'}
                    style={[Styles.marginRight4]}
                  />

                  <Text
                    style={[
                      Styles.notoSansRegular,
                      Styles.fontSize10,
                      Styles.lineHeight16,
                      Styles.colorNavy,
                    ]}
                  >
                    {I18n.t('how_it_works')}
                  </Text>
                </View>
                <Text
                  style={[
                    Styles.notoSansRegular,
                    Styles.fontSize10,
                    Styles.lineHeight16,
                    Styles.marginHorizontal30,
                    Styles.textAlignCenter,
                    Styles.colorBlack,
                  ]}
                >
                  {I18n.t('scan_invoice_instructions')}
                </Text>
              </View>
              
            </>
          )}
        </View>
        {fileSelector && (
          <FileSelector
            show={fileSelector}
            onClose={() => _handleFileSelectorClose()}
            onPress={(status, data) => _handleFile(status, data)}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
