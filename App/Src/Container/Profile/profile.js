/**
 * File :profile.js
 * Description: profile screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context,react-native-image-picker,react-native-toast-message
 * Version:1.1
 */

import React, { useState, useMemo, useContext, useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity, Image, FlatList } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { launchImageLibrary } from 'react-native-image-picker';
import Toast from 'react-native-toast-message';

// manual import 
import { CONSTANTS, Styles, COLORS } from "../../../Theme";
import { CustomNavigation, Tab, ActivityIndicators } from "../../Components/Other";
import { Statusbar } from "../../Components/StatusBar";
import { Store } from '../../../Store';
import { Service, AwsService } from "../../../Service";
import { AuthContext, I18n } from "../../../Navigator/router";

export default function Profile(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [profileData, setProfileData] = useState(Store.getState().Reducer.USER_DATA);
    const [fileLoading, setFileLoading] = useState(false);

    // Function - handle navigation
    function _handleNavigation(data) {
        navigation.navigate(data);
    }

    // Function - navigating to DOB edit screen
    function _navigateToEditDOB() {
        if (profileData?.dob != undefined && profileData?.dob != null) {
            navigation.navigate('edit-dob', { dob: profileData?.dob, dob_text: profileData?.dob_text });
        }
    }

    // Function - training tracking use memo 
    const TrainingTracking = (tt_props) = useMemo(() => {
        return MemoizedTrainingTracking;
    }, []);

    // handle file selection
    async function _handleFileSelection() {
        // prevent double taps while the picker is opening / loader is visible
        if (fileLoading) {
            return;
        }

        const options = {
            saveToPhotos: true,
            mediaType: 'photo',
            includeBase64: false,
        };

        // show the loader immediately until the picker modal appears / closes
        setFileLoading(true);

        // image upload
        try {
            let document = await launchImageLibrary(options);

            // user closed the picker without choosing an image
            if (document.didCancel) {
                setFileLoading(false);
                return;
            }

            let file = {
                name: document.assets[0].fileName,
                uri: document.assets[0].uri,
                type: document.assets[0].type,
            }
            if (document.assets[0].fileSize > 5000000) {
                Toast.show({ type: 'failure', text1: I18n.t('image_should_not_greater_than_5mb') });
                setFileLoading(false);
            } else {
                // keep the loader on; upload functions reset it when done
                _fileUpload(file);
            }
        } catch (error) {
            console.log('error filePicker || catch ||', error);
            setFileLoading(false);
        }

    }

    // API - api to upload the file to server
    const _fileUpload = async (file) => {
        let is_get = false;
        let api = 'general/file-upload';
        let params = {
            file: file.uri,
            is_public: true
        }
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                let aws_fields = response.data.upload_info.fields;
                let aws_url = response.data.upload_info.url;
                try {
                    let awsResponse = await await AwsService(aws_fields, file, aws_url);
                    if (awsResponse.status == 'ok') {
                        _uploadFile(response.data.view_info);
                    } else {
                        Toast.show({ type: 'failure', text1: awsResponse.message });
                        setFileLoading(false);
                    }
                } catch (error) {
                    Toast.show({ type: 'failure', text1: error });
                    setFileLoading(false);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setFileLoading(false);
            }
        } catch (error) {
            console.log(api + ' error |', error);
            setFileLoading(false);
        }
    }

    // API - api to upload the file to server
    const _uploadFile = async (file) => {
        let api = 'profile/image';
        let isGet = false;
        let params = {
            file_path: file
        }
        try {
            let response = await Service(isGet, api, params);
            if (response.status_code == 200) {
                _profile();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setFileLoading(false);
        } catch (error) {
            console.log(api + ' error |', error);
            setFileLoading(false);
        }
    }

    // API Function - get profile data
    async function _profile() {
        let get = true;
        let api = "profile/get";
        let params = null;
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response));
            if (response.status_code == 200) {
                setProfileData(response.data);
                Store.dispatch({ type: 'PROFILE', payload: response.data });
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setFileLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setFileLoading(false);
        }
    }

    // INLINE COMPONENT - TRAINING TRACKING
    function MemoizedTrainingTracking(tt_props) {
        return (
            <FlatList data={tt_props.data}
                bounces={false}
                horizontal={false}
                overScrollMode={'never'}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, index) => `key_${index}`}
                renderItem={({ item, index }) => {
                    return (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => { _handleNavigation(item.navigation) }}
                            style={[Styles.row, Styles.alignItemsCenter, Styles.borderRadius16, Styles.backgroundColorSpringWood, Styles.paddingLeft8, Styles.paddingTop12, Styles.paddingBottom9, Styles.paddingRight16, Styles.marginBottom8]}>
                            <Icon name={item.icon}
                                size={CONSTANTS.Width24}
                                color={COLORS.DARK_JUNGLE_GREEN} />

                            <View style={[Styles.flexOne, Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginLeft16]}>
                                <View >
                                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorPurplyBlue]}>
                                        {item.title}
                                    </Text>
                                    <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorLogoRed, Styles.paddingTop4]}>
                                        {item.count}{' '}
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDavyGrey]}>
                                            {item.status}
                                        </Text>
                                    </Text>
                                </View>
                                <Icon name={'arrow'}
                                    size={CONSTANTS.Width16}
                                    color={COLORS.DARK_JUNGLE_GREEN}
                                    style={[Styles.transForm180]} />
                            </View>
                        </TouchableOpacity>
                    );
                }
                } />
        )
    }

    return (
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
                    edges={['top']}
                    forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}

            <CustomNavigation title={I18n.t('profile')} back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
    style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                {/* profile detail */}
                <View style={[Styles.backgroundColorWhite, Styles.borderRadius16, Styles.marginHorizontal16, Styles.center, Styles.paddingVertical24, Styles.marginTop8]}>
                    {/* profile image container */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => { _handleFileSelection() }}>
                        <View style={[Styles.heightWidth108]}>
                            <View>
                                <View style={[Styles.heightWidth104, Styles.marginBottom8]}>
                                    {/* user profile image */}
                                    <Image source={{ uri: profileData.profile_pic }}
                                        resizeMode="cover"
                                        style={[Styles.fullHeight, Styles.fullWidth, Styles.borderRadius100, Styles.backgroundColorWhiteRock]} />
                                </View>
                                {/* profile edit button */}
                                <View style={[Styles.heightWidth32, Styles.borderRadius100, Styles.backgroundColorWhite, Styles.position, Styles.bottom0, Styles.right0, Styles.center]}>
                                    <View style={[Styles.backgroundColorWhiteSmoke, Styles.heightWidth24, Styles.borderRadius100, Styles.center]}>
                                        {
                                            (fileLoading) ?
                                                <ActivityIndicators />
                                                :
                                                <Icon name={'edit'}
                                                    size={CONSTANTS.Width16}
                                                    color={COLORS.BLACK} />
                                        }
                                    </View>
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>


                    {/* user name */}
                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize22, Styles.lineHeight30, Styles.colorDarkJungleGreen, Styles.marginTop8]}>
                        {profileData.name}
                    </Text>

                    {/* user email and phone number */}
                    <View style={[Styles.marginTop32, Styles.center, Styles.marginBottom8]}>
                        {
                            profileData.email != null && (
                                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                    {profileData.email}
                                </Text>
                            )
                        }
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop2]}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                                {profileData.mobile}
                            </Text>
                        </View>
                    </View>

                    {/* date of birth */}
                    <View style={[Styles.rowCenter, Styles.marginBottom24]}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorDavyGrey]}>
                            {I18n.t('dob')}:{' '}<Text style={[Styles.colorDarkJungleGreen]}>{(profileData?.dob_text != undefined && profileData?.dob_text != null) ? profileData?.dob_text : ''}</Text>
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.marginLeft4]}
                            onPress={() => _navigateToEditDOB()}>
                            <Icon name={'edit'}
                                size={CONSTANTS.Width16}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    {/* store name */}
                    <View style={[Styles.row, Styles.width224, Styles.justifyCenter]}>
                        <Icon name={'trading'}
                            size={CONSTANTS.Width16}
                            color={COLORS.DARK_JUNGLE_GREEN} />
                        <Text style={[Styles.notoSansMedium, Styles.textAlignCenter, Styles.fontSize12, Styles.lineHeight17, Styles.colorRaisinBlack, Styles.marginLeft4]}>
                            {profileData.store}
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView >
    )
}