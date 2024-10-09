/* 
    File: app-language.js
    Description: app language modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message, react-native-restart, react-native-encrypted-storage
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, Image, TouchableWithoutFeedback, TouchableOpacity, FlatList, I18nManager, ActivityIndicator } from "react-native";
import RNRestart from 'react-native-restart';
import EncryptedStorage from 'react-native-encrypted-storage';
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Store } from "../../../Store";
import { I18n } from "../../../Navigator/router";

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

export default function AppLanguageModal(props) {

    //useSelector variable
    const APP_LANGUAGE = useSelector((state) => state.Reducer.APP_LANGUAGE);

    // navigation variable
    const navigation = useNavigation();

    //manual imports
    const [modalVisible, setModalVisible] = useState(props.show);
    const [selectedLanguage, setSelectedLanguage] = useState(APP_LANGUAGE);
    const [languageLoader, setLanguageLoader] = useState(false);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _appLanguage()
        });
        return subscribe;
    }, [navigation]);

    //Function to get the selected language
    const _appLanguage = async () => {
        setSelectedLanguage(APP_LANGUAGE);
    }

    //close modal
    const _onClose = () => {
        props.onClose();
    }

    //Function to select the language 
    const _handleSelectLang = (item) => {
        if (item.locale_name != I18n.locale) {
            setLanguageLoader(true);
            _storeData(item.locale_name);
            setTimeout(() => {
                RNRestart.Restart();
            }, 100);
        } else {
            _onClose();
        }
    }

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

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            style={[Styles.backgroundColorBlur]}
            onRequestClose={() => _onClose()}>

            <TouchableWithoutFeedback onPress={() => _onClose()}>
                <View style={[Styles.flexOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            {/* name of the  dropdown and list*/}
            <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.alignItemlsCenter, Styles.backgroundColorBlur]}>
                <View style={[Styles.borderTopRightRadius16, Styles.paddingBottom24, Styles.paddingHorizontal24, Styles.borderTopLeftRadius16, Styles.heigkht304, Styles.paddilng16, Styles.borderRadius4, Styles.backgroundColorWhite]}>

                    <View style={[Styles.paddingTop28, Styles.rowCenter, Styles.spaceBetween]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight16, Styles.notoSansBold, Styles.colorOnyx]}>
                            {I18n.t('app_language')}
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.center, Styles.borderRadius24, Styles.backgroundColorDawnPink]}
                            onPress={() => _onClose()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BALTIC_SEA} />
                        </TouchableOpacity>
                    </View>

                    <FlatList data={LANGUAGE}
                        vertical={true}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps={'always'}
                        keyExtractor={(item, i) => `key-${i}`}
                        renderItem={({ item, index }) => {
                            return (
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    disabled={languageLoader}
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
                        }}
                    />
                </View>
            </View>
        </Modal>
    )
}