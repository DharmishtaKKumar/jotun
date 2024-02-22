/**
 * File :learn.js
 * Description: learn screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, StatusBar, ScrollView, FlatList, TouchableOpacity } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { QuizCard, ResourcesCard, VideoCard } from "../../Components/Cards";
import { CustomNavigation, Tab } from "../../Components/Other";
import { Dropdown } from "../../Components/DropDown";
import { LearnFilterModal } from "../../Components/Modal";
import { SearchInput } from "../../Components/FormElements";

const UP_SKILL_TYPES = [
    'Resources',
    'Quiz',
    'Videos'
];

const RESOURCES_SUB_TYPES = [
    'Jotun products',
    'New skills',
];

const RESOURCES_DATA = [
    {
        id: 1,
        title: 'Sales training: Practical sales techniques.',
        section: 14,
        hours: 4,
        image: require('../../../Assets/images/resources-1.png'),
        is_favorite: true,
    },
    {
        id: 2,
        title: 'Successful negotiation : Essential strategies & skills',
        section: 10,
        hours: 2,
        image: require('../../../Assets/images/resources-2.png'),
        is_favorite: false,
    },
    {
        id: 3,
        title: 'Sales training for high performing teams.',
        section: 14,
        hours: 4,
        image: require('../../../Assets/images/resources-3.png'),
        is_favorite: false,
    },
    {
        id: 4,
        title: 'professional selling: 3 steps to high-performance.',
        section: 14,
        hours: 4,
        image: require('../../../Assets/images/resources-1.png'),
        is_favorite: true,
    },
    {
        id: 5,
        title: 'professional selling: 3 steps to high-performance.',
        section: 14,
        hours: 4,
        image: require('../../../Assets/images/resources-1.png'),
        is_favorite: false,
    },
];

const VIDEOS_DATA = [
    {
        is_favorite: true,
    },
    {
        is_favorite: false,
    },
    {
        is_favorite: false,
    },
    {
        is_favorite: false,
    },
    {
        is_favorite: true,
    },
    {
        is_favorite: false,
    },
];

export default function Learn(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variables
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useState variables
    const [resourceTypeVisible, setResourceTypeVisible] = useState(false);
    const [selectedTypeIndex, setSelectedTypeIndex] = useState(0);
    const [selectedResourceSubTypeIndex, setSelectedResourceSubTypeIndex] = useState(0);
    const [resourceData, setResourceData] = useState(RESOURCES_DATA);
    const [videosData, setVideosData] = useState(VIDEOS_DATA);
    const [filterModalVisible, setFilterModalVisible] = useState(false);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            let nav_params = props.route?.params;
            console.log('nav_params |', nav_params);
            if (nav_params != undefined) {
                if (nav_params.tab != null) {
                    setSelectedTypeIndex(nav_params.tab);
                }
                navigation.setParams({ tab: null });    // removing the params
            }
        });
        return unsubscribe;
    }, [isFocused]);

    // Function - handling dropdown
    const _handleDropdown = (status) => {
        setResourceTypeVisible(status);
    }

    // Function - handling dropdown
    const _selectUpSkillType = (type) => {
        let index = UP_SKILL_TYPES.findIndex(item => item == type);
        if (index != -1) {
            setSelectedTypeIndex(index);
        }
        _handleDropdown(false);
    }

    // Function - handling filter modal visibility
    const _handleFilterModal = (status) => {
        setFilterModalVisible(status);
    }

    // handling resource sub type selection
    const _handleResourceSubType = (index) => {
        setSelectedResourceSubTypeIndex(index);
    }

    // Function - handling resource card
    const _handleResourceCard = () => {
        navigation.navigate('course-details');
    }

    // Function - handling favorite toggle
    const _toggleFavorite = (type, status, index) => {
        if (type == 1) {            // TYPE-1 :- resource
            let arr = [...resourceData];
            arr[index].is_favorite = status;
            setResourceData(arr);
        } else {                    // TYPE-2 :- videos
            let arr = [...videosData];
            arr[index].is_favorite = status;
            setVideosData(arr);
        }
    }

    // Function - handling video card
    const _handleVideoCard = () => {
        navigation.navigate('flash-video');
    }

    // Function - handling play now
    const _handlePlay = () => {
        // navigation.navigate('quiz');
        navigation.navigate('quiz-summary');
    }

    // Function - handle search
    function _handleSearch() {
        navigation.navigate('search');
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorLogoBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}

            <CustomNavigation title={'Upskill yourself'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.backgroundColorPrimary, Styles.paddingTop2, Styles.paddingBottom2]}>
                    <View style={[Styles.width280]}>
                        <SearchInput type={2}
                            placeholder={'Search for resources, mcq quiz'}
                            value={''}
                            editable={false}
                            onPress={_handleSearch} />
                    </View>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleFilterModal(true)}
                        style={[Styles.marginLeft8, Styles.padding8, Styles.borderRadius32, Styles.backgroundColorGulfBlue]}>
                        <Icon name={'filter'}
                            size={CONSTANTS.Width24}
                            color={COLORS.WHITE} />
                    </TouchableOpacity>
                </View>

                <View style={[Styles.height62, Styles.backgroundColorPrimary]} />

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, Styles.marginTopMinus32]}>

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
                                            <Tab key={index}
                                                type={3}
                                                item={item}
                                                isActive={index == selectedResourceSubTypeIndex}
                                                chipStyle={index == selectedResourceSubTypeIndex == false && [{ paddingHorizontal: 0 }]}
                                                onPress={() => _handleResourceSubType(index)} />
                                        )
                                    })
                                }
                            </View>
                        ) : <View style={[Styles.marginBottom8]} />
                    }

                    {
                        selectedTypeIndex == 0 ? (
                            <FlatList data={resourceData}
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
                                            <ResourcesCard data={item}
                                                onPressFavorite={() => _toggleFavorite(1, !item.is_favorite, index)}
                                                onPress={_handleResourceCard} />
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
                            <FlatList data={videosData}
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
                                            <VideoCard data={item}
                                                onPressFavorite={() => _toggleFavorite(2, !item.is_favorite, index)}
                                                onPress={_handleVideoCard} />
                                        </View>
                                    )
                                }} />
                        )
                    }

                </View>
            </ScrollView>

            {
                filterModalVisible == true && (
                    <LearnFilterModal show={filterModalVisible}
                        onClose={_handleFilterModal} />
                )
            }
        </SafeAreaView>
    )
}