/**
 * File : product-catalogue-listing.js
 * Description: listing screen of product catalogues
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState, useContext, Fragment, useLayoutEffect, useRef } from "react";
import { View, ScrollView, FlatList, Image, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { EmptyList, ProductCatalogueCard } from "../../Components/Cards";
import { SearchInput } from "../../Components/FormElements";
import { CustomNavigation, ActivityIndicators, Tab } from "../../Components/Other";
import { Service } from "../../../Service";
import { AuthContext, I18n } from "../../../Navigator/router";
import { TouchableOpacity } from "react-native";

const TABS = [
    {
        id: 1,
        label: 'Interior',
    },
    {
        id: 2,
        label: 'Exterior',
    },
];

const SELECT_COLOR = [
    {

        id: 1,
        color: '#F0EFE9',
        name: 'white'
    },
    {
        id: 2,
        color: '#71706D',
        name: 'green'
    },
    {
        id: 3,
        color: '#CAC0AF',
        name: 'off-white'
    },
    {
        id: 4,
        color: '#C0A78D',
        name: 'cream'
    },
    {
        id: 5,
        color: '#A06E60',
        name: 'peach'
    },
    {
        id: 6,
        color: '#9D9BA2',
        name: 'yellow'
    },
    {
        id: 7,
        color: '#9D9BA2',
        name: 'red'
    },
    {
        id: 8,
        color: 'C0A78D',
        name: 'green'
    },
];

const PAINT_LIST = [
    {

        id: 1,
        name: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
    },
    {
        id: 2,
        name: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
    },
    {
        id: 3,
        name: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
    },
    {
        id: 4,
        name: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
    },
    {
        id: 5,
        name: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
    },
    {
        id: 6,
        name: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
    },
    {
        id: 7,
        name: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
    },
    {
        id: 8,
        name: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
    },
];
export default function FindColor() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // reference variables
    const searchRef = useRef();

    // navigation declaration
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [searchValue, setSearchValue] = useState('');
    const [selectedColor, setSelectedColor] = useState(0);
    const [selectedColorName, setSelectedColorName] = useState('');
    const [focusId, setFocusId] = useState('');
    const [productsData, setProductsData] = useState([]);
    const [pageNum, setPageNum] = useState(1);
    const [endReached, setEndReached] = useState(false);
    const [searchActive, setSearchActive] = useState(false);
    const [footerLoader, setFooterLoader] = useState(false);

    useEffect(() => {
        setScreenLoading(true);
        _catalougeList(1, true);
    }, []);

    useEffect(() => {
        setSearchActive(false);
    }, [searchValue])

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    //Function to handle the selected color 
    const _handleSelectedColor = (data) => {
        setSelectedColor(data.id)
        setSelectedColorName(data.name)
    }

    // function handle search
    function _handleSearch(is_search) {
        searchRef.current.blur();
        if (searchValue.length > 0) {
            setProductsData([]);
            setScreenLoading(true);
            setPageNum(1);
            setEndReached(false);
            setSearchActive(true);
            _catalougeList(1, true);
        } else {
            setSearchActive(false);
        }
    }

    // Function to handle end reached for pagination
    const _handleEndReached = () => {
        if (!footerLoader && !endReached && !screenLoading) {
            const nextPage = pageNum + 1;
            setPageNum(nextPage);
            _catalougeList(nextPage, false);
        }
    }

    // API to call catalouge list
    async function _catalougeList(page = 1, reset = false) {
        let get = false;
        let api = "catalogue/list";
        let params = {
            category: null,
            product_type: null,
            surface: null,
            finish: null,
            brand: null,
            search_query: searchValue && searchValue.trim() ? searchValue.trim() : null,
            page_num: page,
            limit: 10
        };

        try {
            if (!reset) {
                setFooterLoader(true);
            }
            let response = await Service(get, api, params, null, false);
            console.log(api, 'response', response?.data?.length, params);

            if (response.status_code == 200) {
                console.log('success');
                if (reset) {
                    setProductsData(response.data || []);
                } else {
                    setProductsData(prevData => [...prevData, ...(response.data || [])]);
                }

                // Check if we've reached the end (no more data or data length is less than limit)
                if (!response.data || response.data.length < 10) {
                    setEndReached(true);
                }
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setScreenLoading(false);
            setFooterLoader(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setScreenLoading(false);
            setFooterLoader(false);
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
            <CustomNavigation title={I18n.t('interior_colors')} back_navigation={true} />

            <View style={[Styles.flexOne]}>
                <View style={[Styles.backgroundColorNavyBlue]}>


                    {/* search input */}
                    <View style={[Styles.marginHorizontal16]}>
                        <SearchInput type={2}
                            id={'search'}
                            placeholder={I18n.t('search_for_colour')}
                            value={searchValue}
                            focusId={focusId}
                            active={searchActive}
                            inputRef={searchRef}
                            onFocus={() => _onFocusAnimation('search')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={_handleSearch}
                            onChangeText={(value) => {
                                setSearchValue(value);
                            }} />
                    </View>
                    <View style={[Styles.height48]} />
                </View>

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={[Styles.marginBottom24]}
                    style={[
                        Styles.flexOne,
                        Styles.borderTopLeftRadius32,
                        Styles.marginTop16,
                        Styles.borderTopRightRadius32,
                        Styles.marginTopMinus32,
                        Styles.backgroundColorCultured,
                    ]}
                >
                    <View style={[Styles.rowCenter, Styles.marginTop8, Styles.marginBottom16, Styles.paddingHorizontal16]}>
                        <FlatList data={SELECT_COLOR}
                            bounces={false}
                            overScrollMode={'never'}
                            horizontal={true}
                            keyboardShouldPersistTaps={true}
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item, index) => `key_${index}`}
                            renderItem={({ item, index }) => {

                                return (
                                    <View style={[Styles.alignItemsCenter, Styles.marginRight16]}>
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => _handleSelectedColor(item)}
                                            style={[Styles.Width40, Styles.height40, Styles.borderRadius40, item.id == selectedColor && [Styles.borderWidth1, Styles.borderChromeYellow], { backgroundColor: item.color },]} />
                                        <View style={[Styles.marginTop8]}>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize8, Styles.lineHeight12, Styles.colorRaisinBlack]}>
                                                {item.name}
                                            </Text>
                                        </View>
                                    </View>
                                )
                            }} />
                    </View>
                    {
                        (screenLoading) ?
                            <View style={[Styles.paddingVertical16, Styles.center, Styles.flexOne]}>
                                <ActivityIndicators size={'small'} color={COLORS.PRIMARY_COLOR} />
                            </View>

                            :
                            <View style={[Styles.paddingHorizontal16]}>
                                {
                                    selectedColor == 0 ?
                                        <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight14, Styles.colorRaisinBlack]}>
                                            {I18n.t('youve_selected')}
                                        </Text>
                                        :
                                        <View style={[Styles.rowCenter, Styles.backgroundColorDune, Styles.borderRadius4, Styles.paddingHorizontal8, Styles.paddingVertical4, Styles.alignSelfFlexStart]}>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight14, Styles.colorPorcelain]}>
                                                {selectedColorName}
                                            </Text>
                                            <Icon name={'arrow'}
                                                size={CONSTANTS.Width16}
                                                color={COLORS.WHITE}
                                                style={[Styles.transForm270, Styles.marginLeft4]} />
                                        </View>
                                }

                                <View style={[Styles.borderRadius8, Styles.marginTop16, Styles.overFlow, Styles.backgroundColorWhite, Styles.marginBottom16, Styles.cardlShadow]}>
                                    <View>
                                        <Image source={require('../../../Assets/images/news-image1.png')}
                                            style={[Styles.height151, Styles.fullWidth]} />
                                    </View>
                                    <View style={[Styles.paddingHorizontal8, Styles.paddingTop16, Styles.backgroundColorWhite]}>
                                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorDarkGrey]}>
                                            {I18n.t('topcoat')}
                                        </Text>

                                        <Text style={[Styles.playfairDisplayMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorRaisinBlack, Styles.marginBottom12]}>
                                            Fenomastic Wonderwall Lux
                                        </Text>
                                    </View>
                                </View>

                                <FlatList data={PAINT_LIST}
                                    bounces={false}
                                    overScrollMode='never'
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    keyboardShouldPersistTaps={true}
                                    onEndReachedThreshold={0.1}
                                    onEndReached={_handleEndReached}
                                    numColumns={2}
                                    ListFooterComponent={() => {
                                        if (footerLoader) {
                                            return (
                                                <View style={[Styles.paddingVertical16, Styles.center]}>
                                                    <ActivityIndicators size={'small'} color={COLORS.PRIMARY_COLOR} />
                                                </View>
                                            );
                                        }
                                        return null;
                                    }}
                                    ListEmptyComponent={<View style={[Styles.paddingVertical16, Styles.center, Styles.flexOne]}>
                                        <Text>{I18n.t('no_products_found')}</Text>
                                    </View>}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <View style={[(index % 2) == 0 && [Styles.marginRight16], Styles.width156, Styles.borderRadius8, Styles.overFlow, Styles.backgroundColorWhite, Styles.marginBottom16, Styles.cardShadow]}>
                                                <View style={[Styles.fullWidth, Styles.height88, Styles.marginBottom16, { backgroundColor: '#E1DACA' }]}>
                                                </View>
                                                <View style={[Styles.paddingHorizontal8]}>
                                                    <Text style={[Styles.notoSansRegular, Styles.fontSize8, Styles.lineHeight12, Styles.colorRaisinBlack]}>
                                                        12123
                                                    </Text>

                                                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorRaisinBlack, Styles.marginBottom12]}>
                                                        {item.name}
                                                    </Text>
                                                </View>
                                            </View>
                                        )
                                    }}
                                />
                            </View>
                    }
                </ScrollView>
            </View>
        </SafeAreaView>
    )
}