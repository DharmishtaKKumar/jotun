/**
 * File : product-catalogue-listing.js
 * Description: listing screen of product catalogues
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState, useContext, Fragment, useLayoutEffect, useRef } from "react";
import { View, ScrollView, FlatList, Text } from "react-native";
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
    const [reloads, setReloads] = useState(0);

    useEffect(() => {
        setScreenLoading(true);
        _catalougeList();
    }, []);

    // function handle search
    function _handleSearch(is_search) {
        searchRef.current.blur();
        if ((is_search && searchActive) || searchValue.length == 0) {
            setSearchValue('');
            setProductsData([]);
            setScreenLoading(true);
            setPageNum(1);
            setSearchActive(false);
            setReloads(reloads + 1);
        } else {
            setScreenLoading(true);
            // _searchNotification();
        }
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
        setTimeout(() => {
            setScreenLoading(false);
        }, 1000);
    }


    // API to call catalouge list
    async function _catalougeList() {
        let get = false;
        let api = "catalogue/list";
        let params = {
            category: null,
            product_type: null,
            surface: null,
            finish: null,
            brand: null,
            search_query: null,
            page_num: 1,
            limit: 10
        };

        try {
            let response = await Service(get, api, params, null, false);
            console.log(api, 'response', response, params);

            if (response.status_code == 200) {
                console.log('success');
                setProductsData(response.data);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setScreenLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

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
                            style={[Styles.heightWidth24, Styles.borderRadius4, Styles.backgroundColorLogoYellow, Styles.center]}>
                            <Icon name={'filter'}
                                size={CONSTANTS.Width16}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.flexOne, Styles.paddingHorizontal16]}>
                        <FlatList data={productsData}
                            bounces={false}
                            overScrollMode='never'
                            showsVerticalScrollIndicator={false}
                            keyExtractor={(item, i) => `key-${i}`}
                            keyboardShouldPersistTaps={true}
                            onEndReachedThreshold={0.1}
                            numColumns={2}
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
                </View>
            </View>
        </SafeAreaView>
    )
}