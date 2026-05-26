/* 
    File: attachment-picker.js
    Description: attachment picker component
    Author URI : https://evoqins.com
    Integration: react-native-document-picker, react-native-permissions, react-native-image-picker
    Version: V1.1
*/

import React, { useEffect, useRef, useState } from "react";
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, ActivityIndicator, Image } from "react-native";
import { pick as documentPickerPick, types as DocumentPickerTypes } from '@react-native-documents/picker';
import { launchImageLibrary } from 'react-native-image-picker';
import { check, PERMISSIONS, request } from 'react-native-permissions';
import Toast from 'react-native-toast-message';

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { AwsService, Service } from "../../../Service";
import { _getDocType, _getThumbnail } from "../../../Helper";
import { I18n } from "../../../Navigator/router";

const IMAGE_LIBRARY_OPTIONS = {
    mediaType: 'mixed',
    title: 'select image/video',
    includeBase64: false,
    storageOptions: {
        skipBackup: true,
    },
};

const DOC_TYPES = [DocumentPickerTypes.doc, DocumentPickerTypes.docx, DocumentPickerTypes.pdf, DocumentPickerTypes.ppt, DocumentPickerTypes.pptx, DocumentPickerTypes.xls, DocumentPickerTypes.xlsx];

export default function AttachmentPicker(props) {

    // useState variables
    const [isLoading, setIsLoading] = useState(false);

    // Function - closing modal
    const _onClose = () => {
        props.onClose();
    }

    // Function - checking image picking permission
    const _checkPermission = async () => {
        let permission_check = await check(PERMISSIONS.IOS.PHOTO_LIBRARY);
        if (permission_check == 'granted' || permission_check == 'unavailable') {
            return true;
        } else if (permission_check == 'denied' || permission_check == 'blocked' || permission_check == 'limited') {
            return _requestPermission();
        }
    }

    // Function - request permission
    const _requestPermission = async () => {
        let permission_request = await request(PERMISSIONS.IOS.PHOTO_LIBRARY);
        if (permission_request == 'granted' || permission_request == 'unavailable') {
            return true;
        } else {
            _onClose();
            Toast.show({ type: 'failure', text1: I18n.t('please_allow_photo_gallery_permission') });
            return false;
        }
    }

    // Function - picking image
    const _pickImage = async () => {
        let is_permitted = true;
        if (Platform.OS == 'ios') {
            is_permitted = _checkPermission();
        }

        if (is_permitted) {
            launchImageLibrary(IMAGE_LIBRARY_OPTIONS, response => {
                if (response.didCancel) {
                    console.log('cancelled');
                } else if (response.errorCode) {
                    console.log('error');
                } else {
                    console.log(' response |', response);

                    let document = response.assets[0];
                    if (document.fileSize > 5000000) {
                        Toast.show({ type: 'failure', text1: `${document.type?.startsWith('video/') ? 'Video' : 'Image'} should not be greater than 5mb.` });
                    } else {
                        let file = {
                            name: document.originalPath != null ? document.originalPath.split('/').pop() : document.fileName.split('/').pop(),       // extracting the name from the path or name
                            uri: document.uri,
                            type: document.type,
                        }
                        _fileUpload(file.type?.startsWith('video/') ? 'VIDEO' : 'IMAGE', file);
                    }
                }
            });
        }
    }

    // Function - picking document
    const _pickDocument = async () => {
        try {
            const doc = await documentPickerPick({ type: DOC_TYPES, allowMultiSelection: false });
            console.log('doc |', doc);

            if (doc[0].size > 5000000) {
                Toast.show({ type: 'failure', text1: I18n.t('document_size_exceeds_5mb') });
            } else {
                let file = {
                    name: doc[0].name,
                    uri: doc[0].uri,
                    type: doc[0].type,
                }
                let file_type = await _getDocType(doc[0].type);
                _fileUpload(file_type, file);
            }
        } catch (error) {
            console.log('doc picker error |', error)
        }
    }

    // API - api to upload the file to server
    const _fileUpload = async (message_type, file) => {
        let is_get = false;
        let api = 'general/file-upload';
        let params = {
            file: file.name,
            is_public: true
        }
        try {
            setIsLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                let aws_fields = response.data.upload_info.fields;
                let aws_url = response.data.upload_info.url;
                try {
                    let awsResponse = await AwsService(aws_fields, file, aws_url);
                    if (awsResponse.status == 'ok') {
                        let data = { url: response.data.view_info };
                        if (message_type == 'VIDEO') {
                            data.thumbnail = await _getThumbnail(response.data.view_info, file.name);
                        }
                        setIsLoading(false);
                        if (message_type == 'VIDEO' && !data.thumbnail) return;    // abort the message, if thumbnail is not created
                        props.onSelect && props.onSelect(message_type, data);
                    } else {
                        Toast.show({ type: 'failure', text1: awsResponse.message });
                        setIsLoading(false);
                    }
                } catch (error) {
                    Toast.show({ type: 'failure', text1: error });
                    setIsLoading(false);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setIsLoading(false);
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
            setIsLoading(false);
        }
    }

    return (
        <Modal animationType={'fade'}
            transparent={true}
            statusBarTranslucent={true}
            visible={props.show}
            style={[Styles.backgroundColorBlur]}
            onRequestClose={() => _onClose()}>

            <TouchableWithoutFeedback onPress={() => _onClose()}
                style={[Styles.flexOne]}>
                <View style={[Styles.flexGrowOne, isLoading ? [Styles.center, Styles.backgroundColorBlur] : [Styles.justifyFlexEnd]]}>

                    {
                        (isLoading == true) ? (
                            <View style={[Styles.heightWidth102, Styles.borderRadius24, Styles.backgroundColorWhite, Styles.center]}>
                                <ActivityIndicator size={'large'}
                                    color={COLORS.PRIMARY_COLOR} />
                            </View>
                        ) : (
                            <View style={[Styles.marginLeft16, Styles.marginBottom66]}>
                                <View style={[Styles.Width250, Styles.backgroundColorWhite, Styles.borderRadius10, Styles.borderWidth2, Styles.borderColorPlatinum, Styles.activeZIndex99, Styles.cardShadow]}>

                                    {/* document pick */}
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _pickDocument()}
                                        style={[Styles.rowCenter, Styles.paddingLeft20, Styles.paddingVertical14, Styles.overFlow]}>
                                        <Icon name={'document'}
                                            size={CONSTANTS.Width24}
                                            color={'#667085'}
                                            style={[Styles.marginRight16]} />
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight22, { color: '#667085' }]}>
                                       {I18n.t('send_document')}
                                        </Text>
                                    </TouchableOpacity>

                                    {/* image or video */}
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _pickImage()}
                                        style={[Styles.rowCenter, Styles.paddingLeft20, Styles.paddingVertical14, Styles.overFlow]}>
                                        <Icon name={'gallery-export'}
                                            size={CONSTANTS.Width24}
                                            color={'#667085'}
                                            style={[Styles.marginRight16]} />
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight22, { color: '#667085' }]}>
                                           {I18n.t('attach_from_gallery')}
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                <Image source={require('../../../Assets/images/picker-tale.png')}
                                    style={[Styles.Width40, Styles.height28, Styles.marginLeft10, Styles.marginTopMinus8, Styles.cardShadow]}
                                    resizeMode={'contain'} />
                            </View>
                        )
                    }
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    )
}