/**
 * File :learn.js
 * Description: learn screen
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

import React, { useState } from "react";
import { View, Text, SafeAreaView, StatusBar, ScrollView, FlatList, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { QuizCard, ResourcesCard, VideoCard } from "../../Components/Cards";
import { CustomNavigation } from "../../Components/Other";
import { Dropdown } from "../../Components/DropDown";
import { LearnFilterModal } from "../../Components/Modal";

const UP_SKILL_TYPES = [
    'Resources',
    'Quiz',
    'Videos'
];

const RESOURCES_SUB_TYPES = [
    'Jotun products',
    'New skills',
];

export default function Learn() {

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [resourceTypeVisible, setResourceTypeVisible] = useState(false);
    const [selectedTypeIndex, setSelectedTypeIndex] = useState(0);
    const [selectedResourceSubTypeIndex, setSelectedResourceSubTypeIndex] = useState(0);
    const [filterModalVisble, setFilterModalVisble] = useState(false);

    const _handleDropdown = (status) => {
        setResourceTypeVisible(status);
    }

    const _selectUpSkillType = (type) => {
        let index = UP_SKILL_TYPES.findIndex(item => item == type);
        if (index != -1) {
            setSelectedTypeIndex(index);
        }
        _handleDropdown(false);
    }
    
    // Function - handling filter modal visibility
    const _handleFilterModal = (status) => {
        setFilterModalVisble(status);
    }

    // handling resource sub type selection
    const _handleResourceSubType = (index) => {
        setSelectedResourceSubTypeIndex(index);
    }

    // Function - handling resource card
    const _handleResourceCard = () => {
        navigation.navigate('course-details');
    }

    // Function - handling video card
    const _handleVideoCard = () => {
        navigation.navigate('course-details');
    }

    // Function - handling play now
    const _handlePlay = () => {
        navigation.navigate('quiz');
    }

    // Function - handle search
    function _handleSearch() {
        navigation.navigate('search');
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} />
            <CustomNavigation title={'Upskill yourself'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.backgroundColorPrimary]}>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleSearch()}
                        style={[Styles.flexOne, Styles.row, Styles.alignItemsCenter, Styles.height40, Styles.paddingHorizontal12, Styles.borderRadius32, Styles.borderWidth3, Styles.borderColorPlatinum]}>
                        <Icon name={'search-normal'}
                            size={CONSTANTS.Width16}
                            color={COLORS.WHITE}
                            style={[Styles.marginRight8]} />

                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorGreyGoose]}>
                            Search for resources, mcq quiz
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleFilterModal(true)}
                        style={[Styles.marginLeft8, Styles.padding8, Styles.borderRadius32, Styles.backgroundColorGulfBlue]}>
                        <Icon name={'filter'}
                            size={CONSTANTS.Width24}
                            color={COLORS.WHITE} />
                    </TouchableOpacity>
                </View>

                <View style={[Styles.height64, Styles.backgroundColorPrimary]} />

                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, Styles.marginTopMinus32]}>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleDropdown(true)}
                        style={[Styles.row, Styles.alignItemsCenter, Styles.height32, Styles.paddingHorizontal16, Styles.backgroundColorDune, Styles.borderRadius24, Styles.alignSelfFlexStart, Styles.marginTop8, Styles.marginBottom16]}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorPorcelain]}>
                            {UP_SKILL_TYPES[selectedTypeIndex]}
                        </Text>
                        <Icon name={'drop-down-arrow'}
                            size={CONSTANTS.Width6}
                            color={COLORS.WHITE}
                            style={[Styles.marginLeft8]} />
                    </TouchableOpacity>

                    <Dropdown visible={resourceTypeVisible}
                        options={UP_SKILL_TYPES}
                        defaultIndex={selectedTypeIndex}
                        dropdownTextStyle={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight20, Styles.colorBlackCow]}
                        dropdownTextHighlightStyle={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight20, Styles.colorMidNight]}
                        onSelect={_selectUpSkillType} />

                    {
                        selectedTypeIndex == 0 ? (
                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom24, Styles.flexWrap]}>
                                {
                                    RESOURCES_SUB_TYPES.map((item, index) => {
                                        return (
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                key={index}
                                                onPress={() => _handleResourceSubType(index)}
                                                style={[Styles.paddingHorizontal8, Styles.height26, Styles.center, Styles.borderRadius32, Styles.marginRight8, index == selectedResourceSubTypeIndex && Styles.backgroundColorPalePeach]}>
                                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                                                    {item}
                                                </Text>
                                            </TouchableOpacity>
                                        )
                                    })
                                }
                            </View>
                        ) : <View style={[Styles.marginBottom8]} />
                    }

                    {
                        selectedTypeIndex == 0 ? (
                            <FlatList data={[1, 2, 3, 4, 5]}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                numColumns={2}
                                showsVerticalScrollIndicator={false}
                                key={'_'}
                                keyExtractor={(item, index) => `key_${index}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.marginBottom18, index % 2 == 0 ? Styles.marginRight16 : null]}>
                                            <ResourcesCard onPress={_handleResourceCard} />
                                        </View>
                                    )
                                }} />
                        ) : selectedTypeIndex == 1 ? (
                            <FlatList data={[1, 2, 3, 4, 5]}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                numColumns={1}
                                showsVerticalScrollIndicator={false}
                                key={'-'}
                                keyExtractor={(item, i) => `key-${i}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.marginBottom12]}>
                                            <QuizCard onPlay={_handlePlay} />
                                        </View>
                                    )
                                }} />
                        ) : (
                            <FlatList data={[1, 2, 3, 4, 5]}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                numColumns={1}
                                showsVerticalScrollIndicator={false}
                                key={'_-'}
                                keyExtractor={(item, index) => `key_-${index}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.marginBottom8]}>
                                            <VideoCard onPress={_handleVideoCard} />
                                        </View>
                                    )
                                }} />
                        )
                    }
                    
                </View>
            </ScrollView>
            
            {
                filterModalVisble == true && (
                    <LearnFilterModal show={filterModalVisble}
                        onClose={_handleFilterModal} />
                )
            }
        </SafeAreaView>
    )
}