/**
 * File : news-listing.js
 * Description: news listing screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version: 1.1
 */

import React, { useState } from "react";
import { View, Text, StatusBar, ScrollView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation, Tab } from "../../Components/Other";
import { SearchInput } from "../../Components/FormElements";
import { NewsCard, EmptyList } from "../../Components/Cards";

const NEWS_TYPES = [
    {
        id: null,
        icon: 'document',
        title: 'All'
    },
    {
        id: 1,
        icon: 'flash-circle',
        title: 'Product launch'
    },
    {
        id: 2,
        icon: 'notifications',
        title: 'Company updates'
    },
    {
        id: 3,
        icon: 'jotun-news',
        title: 'Industry insights'
    },
];

const NEWS = [
    {
        image: require('../../../Assets/images/news-image1.png'),
        type_id: 1,
        type: 'Product launch',
        title: 'Jotun leads the industry with innovative products and sustainable solutions.'
    },
    {
        image: require('../../../Assets/images/news-image2.png'),
        type_id: 2,
        type: 'Company updates',
        title: 'Revolutionizing colors: New paint line sparks creativity in home design.'
    },
    {
        image: require('../../../Assets/images/news-image2.png'),
        type_id: 1,
        type: 'Product launch',
        title: 'Jotun"s recent product launch features a new eco-friendly paint technology.'
    },
    {
        image: require('../../../Assets/images/news-image1.png'),
        type_id: 3,
        type: 'Product launch',
        title: 'New paint formula hits market, redefining colors and durability.'
    },
    {
        image: require('../../../Assets/images/news-image2.png'),
        type_id: 2,
        type: 'Company updates',
        title: 'Revolutionizing colors: New paint line sparks creativity in home design.'
    },
    {
        image: require('../../../Assets/images/news-image2.png'),
        type_id: 1,
        type: 'Product launch',
        title: 'Jotun"s recent product launch features a new eco-friendly paint technology.'
    },
    {
        image: require('../../../Assets/images/news-image1.png'),
        type_id: 3,
        type: 'Product launch',
        title: 'New paint formula hits market, redefining colors and durability.'
    },
];

export default function NewsListing() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [searchValue, setSearchValue] = useState('');
    const [searchActive, setSearchActive] = useState(false);
    const [focusId, setFocusId] = useState('');
    const [selectedType, setSelectedType] = useState(null);
    const [newsData, setNewsData] = useState(NEWS);

    // Function - handling textInput focus
    const _onFocusAnimation = (id) => {
        setFocusId(id);
    }

    // Function - handle search
    async function _handleSearch() {
        if (searchActive) {
            setSearchValue('');
        } else {
            console.log('call api');
        }
        setSearchActive(!searchActive);
    }

    // Function - handling news type change
    const _handleNewsTypeChange = (id) => {
        setSelectedType(id);
        if (id == null) {
            setNewsData(NEWS);
        } else {
            setNewsData(NEWS.filter((item) => item.type_id == id));
        }
    }

    // Function - handling news detail
    const _handleNewsDetail = (id) => {
        navigation.push('news-detail', { id });
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Jotun news'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>

                    {/* search input */}
                    <SearchInput type={2}
                        id={'search'}
                        placeholder={'Search by news category'}
                        value={searchValue}
                        focusId={focusId}
                        active={searchActive}
                        onFocus={() => _onFocusAnimation('search')}
                        onEndEditing={() => _onFocusAnimation('')}
                        onSubmitEditing={_handleSearch}
                        onChangeText={value => setSearchValue(value)} />

                    <View style={[Styles.height56]} />
                </View>
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>

                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorBlack]}>
                        News for you
                    </Text>

                    <View style={[Styles.marginVertical16]}>
                        <FlatList data={NEWS_TYPES}
                            bounces={false}
                            overScrollMode={'never'}
                            horizontal={true}
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item, index) => `key_${index}`}
                            renderItem={({ item, index }) => {
                                return (
                                    <Tab type={2}
                                        icon={item.icon}
                                        item={item.title}
                                        isActive={item.id == selectedType}
                                        onPress={() => _handleNewsTypeChange(item.id)} />
                                )
                            }} />
                    </View>

                    <FlatList data={newsData}
                        bounces={false}
                        overScrollMode={'never'}
                        keyboardShouldPersistTaps={'always'}
                        numColumns={2}
                        showsVerticalScrollIndicator={false}
                        key={'_'}
                        keyExtractor={(item, index) => `key_${index}`}
                        ListEmptyComponent={() => (<EmptyList type={7} />)}
                        renderItem={({ item, index }) => {
                            return (
                                <View style={[Styles.width156, Styles.marginBottom16, index % 2 == 0 ? Styles.marginRight16 : null]}>
                                    <NewsCard data={item}
                                        onPress={_handleNewsDetail} />
                                </View>
                            )
                        }} />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}