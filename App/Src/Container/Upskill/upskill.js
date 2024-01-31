/**
 * File :upskill.js
 * Description:upskill screen
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

import React, { useState } from "react";
import { View, Text, SafeAreaView, StatusBar, ScrollView, FlatList, TouchableOpacity } from "react-native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { QuizCard, ResourcesCard, VideoCard } from "../../Components/Cards";

const UP_SKILL_TYPES = [
    'Resources',
    'Quiz',
    'Videos'
];

const RESOURCES_SUB_TYPES = [
    'Jotun products',
    'New skills'
];

export default function UpSkill() {

    // useState variables
    const [selectedTypeIndex, setSelectedTypeIndex] = useState(0);
    const [selectedResourceSubTypeIndex, setSelectedResourceSubTypeIndex] = useState(0);

    const _handleDropdown = () => {
        // setSelectedTypeIndex(1);
    }

    // handling resource sub type selection
    const _handleResourceSubType = (index) => {
        setSelectedResourceSubTypeIndex(index);
    }

    // Function - handling play now
    const _handlePlay = () => {
        //
    }

    return (
        <SafeAreaView Style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>
                <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} />

                <View style={[Styles.row, Styles.alignItemsCenter, Styles.padding16, Styles.backgroundColorPrimary]}>
                    <Icon name={'arrow-left'}
                        size={CONSTANTS.Width24}
                        color={COLORS.WHITE}
                        style={[Styles.marginRight4]} />

                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize14, Styles.colorWhite]}>
                        Upskill yourself
                    </Text>
                </View>

                <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.backgroundColorPrimary]}>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.flexOne, Styles.row, Styles.alignItemsCenter, Styles.padding12, Styles.borderRadius32, Styles.borderWidth1, Styles.borderColorPlatinum]}>
                        <Icon name={'search-normal'}
                            size={CONSTANTS.Width16}
                            color={COLORS.WHITE}
                            style={[Styles.marginRight4]} />

                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorGreyGoose]}>
                            Search for resources, mcq quiz
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.marginLeft8, Styles.padding8, Styles.borderRadius32, Styles.backgroundColorGulfBlue]}>
                        <Icon name={'video-play'}       // change it to filter
                            size={CONSTANTS.Width24}
                            color={COLORS.WHITE} />
                    </TouchableOpacity>
                </View>

                <View style={[Styles.height64, Styles.backgroundColorPrimary]} />

                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, { marginTop: -32 }]}>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleDropdown()}
                        style={[Styles.row, Styles.alignItemsCenter, Styles.paddingVertical12, Styles.paddingHorizontal16, Styles.backgroundColorDune, Styles.borderRadius24, Styles.alignSelfFlexStart, Styles.marginTop8, Styles.marginBottom16]}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorPorcelain]}>
                            {UP_SKILL_TYPES[selectedTypeIndex]}
                        </Text>
                        <Icon name={'drop-down-arrow'}       // change it to filter
                            size={CONSTANTS.Width14}
                            color={COLORS.WHITE}
                            style={[Styles.marginLeft4]} />
                    </TouchableOpacity>

                    {
                        selectedTypeIndex == 0 ? (
                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom24, Styles.flexWrap]}>
                                {
                                    RESOURCES_SUB_TYPES.map((item, index) => {
                                        return (
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                key={index}
                                                onPress={() => _handleResourceSubType(index)}
                                                style={[Styles.padding8, Styles.borderRadius32, Styles.marginRight8, index == selectedResourceSubTypeIndex && Styles.backgroundColorPalePeach]}>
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
                                        <View style={[Styles.flexOne, index % 2 == 0 ? Styles.marginRight16 : null]}>
                                            <ResourcesCard />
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
                                        <View style={[Styles.marginBottom16]}>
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
                                        <View style={[Styles.marginBottom16]}>
                                            <VideoCard onPlay={_handlePlay} />
                                        </View>
                                    )
                                }} />
                        )
                    }
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}