/**
 * File : product-catalogue-listing.js
 * Description: listing screen of product catalogues
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState, useContext, Fragment, useLayoutEffect, useRef } from "react";
import { View, ScrollView, FlatList, Text, Alert } from "react-native";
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
import { CatelogFilterModal } from "../../Components/Modal";

const TABS = [
    {
        id: 1,
        label: 'Indoor',
    },
    {
        id: 2,
        label: 'Outdoor',
    },
];

const PRODUCTS = [
    {
        category: 'Indoor',
        image: require('../../../Assets/images/point-box1.png'),
        name: 'Fenomastic Wonderwall Lux',
    },
    {
        category: 'Outdoor',
        image: require('../../../Assets/images/point-box2.png'),
        name: 'Jotashield ColourXtreme Matt',
    },
    {
        category: 'Outdoor',
        image: require('../../../Assets/images/point-box2.png'),
        name: 'Jotashield ColourXtreme Matt',
    },
    {
        category: 'Indoor',
        image: require('../../../Assets/images/point-box1.png'),
        name: 'Fenomastic Wonderwall Lux',
    },
    {
        category: 'Outdoor',
        image: require('../../../Assets/images/point-box2.png'),
        name: 'Jotashield ColourXtreme Matt',
    },
    {
        category: 'Outdoor',
        image: require('../../../Assets/images/point-box2.png'),
        name: 'Jotashield ColourXtreme Matt',
    },
    {
        category: 'Indoor',
        image: require('../../../Assets/images/point-box1.png'),
        name: 'Fenomastic Wonderwall Lux',
    },
    {
        category: 'Outdoor',
        image: require('../../../Assets/images/point-box2.png'),
        name: 'Jotashield ColourXtreme Matt',
    },
];

export default function ProductCatalogueListing() {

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
    const [selectedTab, setSelectedTab] = useState(1);
    const [focusId, setFocusId] = useState('');
    const [productsData, setProductsData] = useState([]);
    const [pageNum, setPageNum] = useState(1);
    const [endReached, setEndReached] = useState(false);
    const [searchActive, setSearchActive] = useState(false);
    const [footerLoader, setFooterLoader] = useState(false);
    const [showFilter, setShowFilter] = useState(false);
    const [filterData, setFilterData] = useState([]);
    const [selectedFilters, setSelectedFilters] = useState({
        finish: null,
        surface: null,
        product_type: null,
        category: null,
        brand: null
    });

    useEffect(()=> {
        _getFilterData();
    }, [])

    useEffect(() => {
        setScreenLoading(true);
        setProductsData([]);
        setPageNum(1);
        setEndReached(false);
        _catalougeList(1, true);
    }, [selectedFilters, searchValue]);

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // function handle search
    function _handleSearch() {
        setSearchValue('');
        searchRef.current.blur();
    }

    const _handleSelectFilter = (data) => {
        setShowFilter(false);
        setPageNum(1);
        setEndReached(false);
        setSelectedFilters(data);
    }


    function _handleSelect(data) {
        navigation.navigate('product-catalogue-detail', {
            id: data.id
        });
    }

    //Function to handle the tab 
    const _handleTab = (id) => {
        setScreenLoading(true);
        setSelectedTab(id);
        setProductsData([]);
        setPageNum(1);
        setEndReached(false);
        _catalougeList(1, true);
    }

    // Function to handle end reached for pagination
    const _handleEndReached = () => {
        if (!footerLoader && !endReached && !screenLoading) {
            const nextPage = pageNum + 1;
            setPageNum(nextPage);
            _catalougeList(nextPage, false);
        }
    }

    // API to call filter data
    async function _getFilterData() {
        let get = true;
        let api = 'catalogue/filter-data';
        try {
            let response = await Service(get, api);
            if (response.status_code == 200) {
                console.log('Filter data fetched successfully', JSON.stringify(response.data));
                setFilterData(response.data);
            }
        } catch (error) {
            console.log('Error fetching filter data', error);
        }
    }   

    // API to call catalouge list
    async function _catalougeList(page = 1, reset = false) {
        const is_search = searchValue && searchValue.trim() ? true : false;
        let get = false;
        let api = "catalogue/list";
        let params = {
            category: selectedTab ?? null,
            product_type: selectedFilters.product_type ?? null,
            surface: selectedFilters.surface ?? null,
            finish: selectedFilters.finish ?? null,
            brand: selectedFilters.brand ?? null,
            search_query: null,
            page_num: page,
            limit: 10
        };
        if (is_search) {
            params = {
                category: null,
                product_type: null,
                surface: null,
                finish: null,
                brand: null,
                search_query: searchValue,
                page_num: page,
                limit: 10
            }
        }

        try {
            if (!reset) {
                setFooterLoader(true);
            }
            let response = await Service(get, api, params, null, false);
            console.log(api, 'response ============ == == = ==', response, params);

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
                setEndReached(true);
            }
            setScreenLoading(false);
            setFooterLoader(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setScreenLoading(false);
            setFooterLoader(false);
        }
    }

    const hasActiveFilters = Object.values(selectedFilters).some(
        value => value !== null
    );

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />


            {/* header tab */}
            <CustomNavigation title={'Products Catalogue'} back_navigation={true} />

            <View style={[Styles.flexOne]}>
                <View style={[Styles.backgroundColorNavyBlue]}>


                    {/* search input */}
                    <View style={[Styles.marginHorizontal16]}>
                        <SearchInput type={2}
                            id={'search'}
                            placeholder={'Search products here'}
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

                <View style={[Styles.flexOne, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop16, Styles.marginTopMinus32, { backgroundColor: '#F7F7F7' }]}>
                    {     
                        (searchValue.length === 0) && 
                            <View style={[Styles.rowCenter, Styles.marginTop8, Styles.marginBottom16, Styles.paddingHorizontal16]}>
                                <FlatList data={TABS}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    horizontal={true}
                                    keyboardShouldPersistTaps={true}
                                    showsHorizontalScrollIndicator={false}
                                    keyExtractor={(item, index) => `key_${index}`}
                                    renderItem={({ item, index }) => {



                                        let is_selected = item.id == selectedTab;
                                        return (
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                disabled={is_selected || screenLoading}
                                                onPress={() => _handleTab(item.id)}
                                                style={[Styles.paddingVertical5, Styles.paddingHorizontal8, Styles.marginRight12, Styles.borderRadius4, is_selected && [{ backgroundColor: '#E7DFCD' }]]}>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                    {item.label}
                                                </Text>
                                            </TouchableOpacity>
                                        )
                                    }} />
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => setShowFilter(true)}
                                    style={[Styles.heightWidth24, Styles.borderRadius4, Styles.backgroundColorLogoYellow, Styles.center]}>
                                    <Icon name={'filter'}
                                        size={CONSTANTS.Width16}
                                        color={COLORS.BLACK} />
                                    {
                                        (hasActiveFilters) &&
                                        <View style= {[{width: 10, height: 10, borderRadius: 20, backgroundColor: 'red', top: -3, right: -3}, Styles.position]} />
                                    }
                                </TouchableOpacity>
                            </View>
                    }
                    {
                        (screenLoading) ?
                        <View style={[Styles.paddingVertical16, Styles.center, Styles.flexOne]}>
                            <ActivityIndicators size= {'small'} color={COLORS.PRIMARY_COLOR} />
                        </View>

                        :
                        <View style={[ Styles.paddingHorizontal16]}>
                            <FlatList data={productsData}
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
                                                <ActivityIndicators size= {'small'} color={COLORS.PRIMARY_COLOR} />
                                            </View>
                                        );
                                    }
                                    return null;
                                }}
                                ListEmptyComponent={<View style={[Styles.paddingVertical16, Styles.center, Styles.flexOne]}>
                                        <Text>No products found</Text>
                                    </View>}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[(index % 2) == 0 && [Styles.marginRight16]]}>
                                            <ProductCatalogueCard data={item}
                                                onSelect={_handleSelect} />
                                        </View>
                                    )
                                }}
                            />
                        </View>
                    }
                </View>
            </View>
            {
                (showFilter) &&
                    <CatelogFilterModal
                        show={showFilter}
                        data={filterData}
                        onSelect={_handleSelectFilter}
                        selectedFilters={selectedFilters}
                        onClose={() => setShowFilter(false)}
                    />
            }
        </SafeAreaView>
    )
}