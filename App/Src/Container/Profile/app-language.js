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

//manual imports 
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import { TouchableOpacity } from "react-native";
import { I18n } from "../../../Navigator/router";

const LANGUAGE = [
    {
        id: 1,
        name: 'english',
        locale_name: 'en'
    },
    {
        id: 2,
        name: 'arabic',
        locale_name: 'ar'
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
        if (item.locale_name != I18n.locale) {
            setLanguageLoader(true);
            _storeData(item.locale_name);
            setTimeout(() => {
                RNRestart.Restart();
            }, 100);
        }
    }

    const _storeData = async (locale) => {
        try {
            await EncryptedStorage.setItem('@SELECTED_LANGUAGE', locale);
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

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <CustomNavigation title={I18n.t('app_language')} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.flexGrowOne]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorPrimary]} />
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