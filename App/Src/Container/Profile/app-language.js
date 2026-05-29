/**
 * File : app-language.js
 * Description: app language screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-restart,react-native-safe-area-context,react-native-toast-message, @react-navigation/native
 * Version: 1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, I18nManager, ActivityIndicator } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import RNRestart from 'react-native-restart';
import EncryptedStorage from 'react-native-encrypted-storage';
import { useSelector } from 'react-redux';
import { Service } from "../../../Service";

//manual imports 
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import { TouchableOpacity } from "react-native";
import { I18n } from "../../../Navigator/router";
import Toast from "react-native-toast-message";
import { Store } from "../../../Store";

const LANGUAGE = [
    {
        id: 1,
        name: 'arabic',
        locale_name: 'ar'
    },
    {
        id: 2,
        name: 'english',
        locale_name: 'en'
    }
];

export default function AppLanguage() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    //useSelector variable
    const APP_LANGUAGE = useSelector((state) => state.Reducer.APP_LANGUAGE);

    // navigation variable
    const navigation = useNavigation();

    //manual imports
    const [selectedLanguage, setSelectedLanguage] = useState(APP_LANGUAGE);
    const [languageLoader, setLanguageLoader] = useState(false);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _appLanguage()
        });
        return subscribe;
    }, [navigation]);

    //Function to get the selected lang
    const _appLanguage = async () => {
        setSelectedLanguage(APP_LANGUAGE);
    }

    //Function to handle the selection of language 
    const _handleSelectLang = (item) => {
        _setLanguage(item);
    }

    //Function to store the language 
    const _storeData = async (locale) => {
        try {
            await EncryptedStorage.setItem('@SELECTED_LANGUAGE', locale);
            await Store.dispatch({ type: 'SELECTED_LANG_ID', payload: locale === 'ar'? 1 :2 });
            if (locale === 'ar') {
                I18nManager.forceRTL(true);
                I18nManager.allowRTL(true);
            } else {
                I18nManager.forceRTL(false);
                I18nManager.allowRTL(false);
            }
        } catch (e) {
            console.log('Error :: ', e);
        }
    };

    // API - set the language
    const _setLanguage = async (languageDetails) => {
        let get = false;
        let api = "profile/set-language";
        let params = {
            language_id: languageDetails.id
        };

        try {
            let response = await Service(get, api, params);
            // console.log(api, 'response ', response);
            // console.log('I18n.local -==>', I18n.locale);
            // console.log('languageDetails.locale_name  ', languageDetails.locale_name );
          
            if (response.status_code == 200) {
                if (languageDetails.locale_name != I18n.locale) {
                    setLanguageLoader(true);
                    _storeData(languageDetails.locale_name);
                    setTimeout(() => {
                        RNRestart.Restart();
                    }, 100);
                }
            } else if (response.status_code == 400) {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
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

            <CustomNavigation title={I18n.t('app_language')} back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
                </View>

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16]}>
                    <View style={[Styles.marginTop24]}>
                        {
                            LANGUAGE.map((item, index) => {
                                return (
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        disabled={languageLoader}
                                        key={index}
                                        onPress={() => _handleSelectLang(item)}>
                                        <View style={[Styles.row, Styles.paddingTop16, Styles.alignItemsCenter, Styles.spaceBetween]}>
                                            <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                <Icon name={(item.locale_name == selectedLanguage) ? 'clred-radio-button' : 'plane-radio-button'}
                                                    size={CONSTANTS.Width20}
                                                    color={item.locale_name == selectedLanguage ? COLORS.PRIMARY_COLOR : COLORS.SILVER_FOIL_SOLID}
                                                    style={[Styles.marginRight8]} />

                                                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight21, Styles.colorDarkJungleGreen]}>
                                                    {I18n.t(item.name)}
                                                </Text>
                                            </View>


                                            {
                                                (languageLoader == true && (item.locale_name != selectedLanguage)) && (
                                                    <ActivityIndicator size={'small'}
                                                        color={COLORS.PRIMARY_COLOR} />
                                                )
                                            }
                                        </View>
                                    </TouchableOpacity>
                                )
                            })
                        }
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    )
}