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
    const [selectedTab, setSelectedTab] = useState(1);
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
    

    useEffect(()=> {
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
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />


            {/* header tab */}
            <CustomNavigation title={'Interior Colors'} back_navigation={true} />

            <View style={[Styles.flexOne]}>
                <View style={[Styles.backgroundColorNavyBlue]}>


                    {/* search input */}
                    <View style={[Styles.marginHorizontal16]}>
                        <SearchInput type={2}
                            id={'search'}
                            placeholder={'Search colors here'}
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
                        <FlatList data={['#71706D', '#CAC0AF',  '#C0A78D',  '#A06E60']}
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
                                            onPress={() => null}
                                            style={[{width: 40, height: 40,backgroundColor: item, borderRadius: 40}]}/>
                                        <View style={[Styles.marginTop8]}>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize8, Styles.lineHeight12, Styles.colorRaisinBlack]}>
                                            White
                                            </Text>
                                        </View>
                                    </View>
                                )
                            }} />
                        {/* <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth24, Styles.borderRadius4, Styles.backgroundColorLogoYellow, Styles.center]}>
                            <Icon name={'filter'}
                                size={CONSTANTS.Width16}
                                color={COLORS.BLACK} />
                        </TouchableOpacity> */}
                    </View>
                    {
                        (screenLoading) ?
                        <View style={[Styles.paddingVertical16, Styles.center, Styles.flexOne]}>
                            <ActivityIndicators size= {'small'} color={COLORS.PRIMARY_COLOR} />
                        </View>

                        :
                        <View style={[ Styles.paddingHorizontal16]}>
                            <FlatList data={[1,2,3,4,5]}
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
                                        <View style={[(index % 2) == 0 && [Styles.marginRight16], Styles.width156, Styles.borderRadius8, Styles.overFlow, Styles.backgroundColorWhite, Styles.marginBottom16, Styles.cardShadow]}>
                                           <View style= {[Styles.fullWidth, Styles.height88,  Styles.marginBottom16, {backgroundColor: '#E1DACA'}]}>
                                            </View>
                                            <View style= {[Styles.paddingHorizontal8]}>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize8, Styles.lineHeight12, Styles.colorRaisinBlack]}>
                                                    12123
                                                </Text>

                                                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorRaisinBlack, Styles.marginBottom12]}>
                                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                                                </Text>
                                            </View>
                                        </View>
                                    )
                                }}
                            />
                        </View>
                    }
                </View>
            </View>
        </SafeAreaView>
    )
}