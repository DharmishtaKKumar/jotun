/**
 * File : faq.js
 * Description: faq's screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version: 1.1
 */

import React, { useState } from "react";
import { View, Text, StatusBar, ScrollView, TouchableOpacity, FlatList, I18nManager, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation, Tab } from "../../Components/Other";
import { SearchInput } from "../../Components/FormElements";
import { I18n } from "../../../Navigator/router";
import COLOUR from "../../../Theme/colors";

const FAQS = [
    {
        question: 'What does Lorem mean?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisici elit is dummy text that is not meant to mean anything. It is used as a placeholder in magazine layouts, for example, in order to give an impression of the finished document. The text is intentionally unintelligible so that the viewer is not.',
        id: 1
    },
    {
        question: 'How do I provide feedback or help?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisici elit is dummy text that is not meant to mean anything. It is used as a placeholder in magazine layouts, for example, in order to give an impression of the finished document. The text is intentionally unintelligible so that the viewer is not.',
        id: 1
    },
    {
        question: 'What does Lorem mean?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisici elit is dummy text that is not meant to mean anything. It is used as a placeholder in magazine layouts, for example, in order to give an impression of the finished document. The text is intentionally unintelligible so that the viewer is not.',
        id: 4
    },
    {
        question: 'How do I provide feedback or help?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisici elit is dummy text that is not meant to mean anything. It is used as a placeholder in magazine layouts, for example, in order to give an impression of the finished document. The text is intentionally unintelligible so that the viewer is not.',
        id: 1
    },
    {
        question: 'What does Lorem mean?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisici elit is dummy text that is not meant to mean anything. It is used as a placeholder in magazine layouts, for example, in order to give an impression of the finished document. The text is intentionally unintelligible so that the viewer is not.',
        id: 2
    },
    {
        question: 'How do I provide feedback or help?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisici elit is dummy text that is not meant to mean anything. It is used as a placeholder in magazine layouts, for example, in order to give an impression of the finished document. The text is intentionally unintelligible so that the viewer is not.',
        id: 2
    },
    {
        question: 'What does Lorem mean?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisici elit is dummy text that is not meant to mean anything. It is used as a placeholder in magazine layouts, for example, in order to give an impression of the finished document. The text is intentionally unintelligible so that the viewer is not.',
        id: 3
    },
    {
        question: 'How do I provide feedback or help?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipisici elit is dummy text that is not meant to mean anything. It is used as a placeholder in magazine layouts, for example, in order to give an impression of the finished document. The text is intentionally unintelligible so that the viewer is not.',
        id: 3
    },
];

const FAQ_TYPES = [
    {
        id: null,
        title: 'all'
    },
    {
        id: 1,
        title: 'getting_started'
    },
    {
        id: 2,
        title: 'features_modules'
    },
    {
        id: 3,
        title: 'progress_tracking'
    },
    {
        id: 4,
        title: 'greetings'
    },
];

export default function FAQ(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [searchValue, setSearchValue] = useState('');
    const [searchActive, setSearchActive] = useState(false);
    const [focusId, setFocusId] = useState('');
    const [faqsData, setFaqsData] = useState(FAQS);
    const [selectedType, setSelectedType] = useState(null);

    // Function - text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // Function - text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // Function - handle search
    // async function _handleSearch() {
    //     if (searchActive) {
    //         setSearchValue('');
    //     } else {
    //         console.log('call api');
    //     }
    //     setSearchActive(!searchActive);
    // }
    const _handleSearch = () => {
        const text = searchValue.trim().toLowerCase();

        if (text === "") {
            // If search empty → show full list
            setFaqsData(FAQS);
            return;
        }

        const filtered = FAQS.filter(item =>
            item.question.toLowerCase().includes(text) ||
            item.answer.toLowerCase().includes(text)
        );

        setFaqsData(filtered);
    };

    // Function - handling faq detail navigation
    const _handleFaqDetail = (index) => {
        navigation.navigate('faq-detail', { data: faqsData[index] });
    }

    // Function - handling faq type change
    const _handleFAQTypeChange = (id) => {
        setSelectedType(id);
        if (id == null) {
            setFaqsData(FAQS);
        } else {
            setFaqsData(FAQS.filter((item) => item.id == id));
        }
    }

    return (
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
                    edges={['top']}
                    forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={I18n.t('faq')} back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
           style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>

                    {/* search input */}
                    <SearchInput type={2}
                        id={'search'}
                        placeholder={I18n.t('search_by_your_queries')}
                        value={searchValue}
                        focusId={focusId}
                        active={searchActive}
                        onFocus={() => _onFocusAnimation('search')}
                        onEndEditing={() => _onBlurAnimation()}
                        onSubmitEditing={_handleSearch}
                        // onChangeText={value => setSearchValue(value)} 
                        onChangeText={(value) => {
                            setSearchValue(value);
                            _handleSearch();
                        }}
                    />

                    <View style={[Styles.height56]} />
                </View>
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingVertical24]}>

                    <View style={[Styles.marginBottom24]}>
                        <FlatList data={FAQ_TYPES}
                            bounces={false}
                            overScrollMode={'never'}
                            horizontal={true}
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item, index) => `key_${index}`}
                            renderItem={({ item, index }) => {
                                return (
                                    <Tab type={5}
                                        background_color={COLOUR.PALE_PEACH}
                                        is_border={true}
                                        item={I18n.t(item.title)}
                                        isActive={item.id == selectedType}
                                        chipStyle={[(index == 0) && Styles.marginLeft16, (index == FAQ_TYPES.length - 1) && Styles.marginRight16]}
                                        onPress={() => _handleFAQTypeChange(item.id)} />
                                )
                            }} />
                    </View>
                    {
                        faqsData.length === 0 ? (

                            <View style={[Styles.center, Styles.marginTop32]}>
                           <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.colorDarkJungleGreen]}>
                                  {I18n.t('no_result_found')}
                                </Text>
                            </View>
                        ) : (
                            <FlatList data={faqsData}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={(item, index) => `key_${index}`}
                                contentContainerStyle={[Styles.paddingHorizontal16]}
                                ItemSeparatorComponent={() => <View style={[Styles.marginBottom8]} />}
                                renderItem={({ item, index }) => {
                                    return (
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => _handleFaqDetail(index)}
                                            style={[Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorLightGrey, Styles.padding10, Styles.rowCenter, Styles.spaceBetween]}>
                                            <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight17, Styles.colorDarkJungleGreen]}>
                                                {item.question}
                                            </Text>

                                            <Icon name={'arrow'}
                                                size={CONSTANTS.Width16}
                                                color={COLORS.BALTIC_SEA}
                                                style={[!I18nManager.isRTL && Styles.transForm180]} />
                                        </TouchableOpacity>
                                    )
                                }} />
                        )}
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}