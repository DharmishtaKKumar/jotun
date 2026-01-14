
/**
 * File : find-dealer.js
 * Description: find dealer screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version:1.1
 */

import React, { Fragment, useEffect, useRef, useState } from "react";
import { View, ScrollView, Image, Text, TouchableOpacity, FlatList, PermissionsAndroid, Platform, Linking } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Geolocation from 'react-native-geolocation-service';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { ActivityIndicators, CustomNavigation } from "../../Components/Other";
import { SearchInput } from "../../Components/FormElements";
import { EmptyList } from "../../Components/Cards";

const DEALER_LIST = [
    {
        id: 1,
        title: 'Johns Hardware & Paints',
        address: 'C.K.Building,Ix/391,Calicut Road,Valluvambram,Malappuram,Kerala-673642',
        phone_number: '91 887654321',
        email: 'qwerty@gmail.com'
    },
    {
        id: 2,
        title: 'Fenomastic Wonderwall Lux',
        address: 'B.K.Building,Ix/391,Calicut Road,Valluvambram,Malappuram,Kerala-673642',
        phone_number: '91 887654321',
        email: 'qwerty@gmail.com'
    },
    {
        id: 3,
        title: 'Jotashield ColourXtreme Matt',
        address: 'T.K.Building,Ix/391,Calicut Road,Valluvambram,Malappuram,Kerala-673642',
        phone_number: '91 787654321',
        email: 'qwerty@gmail.com'
    },
    {
        id: 4,
        title: 'Jotashield ColourXtreme Matt',
        address: 'P.K.Building,Ix/391,Calicut Road,Valluvambram,Malappuram,Kerala-673642',
        phone_number: '91 687654321',
        email: 'qwerty@gmail.com'
    },
    {
        id: 5,
        title: 'Fenomastic Wonderwall Lux',
        address: 'K.K.Building,Ix/391,Calicut Road,Valluvambram,Malappuram,Kerala-673642',
        phone_number: '91 887654321',
        email: 'qwerty@gmail.com'
    },
    {
        id: 6,
        title: 'Jotashield ColourXtreme Matt',
        address: 'M.K.Building,Ix/391,Calicut Road,Valluvambram,Malappuram,Kerala-673642',
        phone_number: '91 787654321',
        email: 'qwerty@gmail.com'
    },
    {
        id: 7,
        title: 'Johns Hardware & Paints',
        address: 'T.K.Building,Ix/391,Calicut Road,Valluvambram,Malappuram,Kerala-673642',
        phone_number: '91 987654321',
        email: 'qwerty@gmail.com'
    },

]
export default function FindDealer(props) {

    // reference variables
    const searchCityRef = useRef();
    const locationRef = useRef();

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useState variable
    const [screenLoading, setScreenLoading] = useState(true);
    const [searchCity, setSearchCity] = useState('');
    const [location, setLocation] = useState('');
    const [focusId, setFocusId] = useState('');
    const [searchActive, setSearchActive] = useState(false);
    const [footerLoader, setFooterLoader] = useState(false);
    const [endReached, setEndReached] = useState(false);
    const [filteredList, setFilteredList] = useState(DEALER_LIST);
    const [pageNum, setPageNum] = useState(1);

    // initial set data
    useEffect(() => {
        setTimeout(() => {
            setScreenLoading(false);
        }, 500);
    }, []);



    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // function handle search city
    function _handleSearch() {
        searchCityRef.current.blur();
        setSearchActive(true);
        setFilteredList(
            DEALER_LIST.filter(item =>
                item.title.toLowerCase().includes(searchCity.toLowerCase())
            )
        );
    }

    // function handle search location
    function _handleLocationSearch() {
        locationRef.current.blur();
        setSearchActive(true);
        setFilteredList(
            DEALER_LIST.filter(item =>
                item.address.toLowerCase().includes(location.toLowerCase())
            )
        );
    }

    // Function - handling the pagination
    const _handlePagination = () => {
        if (searchCity.trim() !== '' || location.trim() !== '') return;

        if (!endReached && !footerLoader) {
            setPageNum(prev => prev + 1);
            setFooterLoader(true);
        }
    };

    //Function to handle the filter
    const FilterDealers = (cityValue, locationValue) => {
        const city = cityValue.trim().toLowerCase();
        const location = locationValue.trim().toLowerCase();

        // If both empty → show full list
        if (!city && !location) {
            setFilteredList(DEALER_LIST);
            return;
        }

        const filtered = DEALER_LIST.filter(item => {
            const itemTitle = item.title.toLowerCase();
            const itemAddress = item.address.toLowerCase();

            // City filter (if not empty)
            const matchCity = city ? itemTitle.includes(city) : true;

            // Location filter (if not empty)
            const matchLocation = location ? itemAddress.includes(location) : true;

            // Result applies both filters (only if provided)
            return matchCity && matchLocation;
        });

        setFilteredList(filtered);
    };

    //Function to handle the google map
    const _handleOpenMap = async () => {
        if (Platform.OS === "android") {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
            );

            if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
                alert("Permission denied");
                return;
            }
        }

        Geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude } = pos.coords;
                Linking.openURL(`https://www.google.com/maps?q=${latitude},${longitude}`);
            },
            (err) => console.log(err),
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
    };

    //Function to handle the permission 
    const requestLocationPermission = async () => {
        if (Platform.OS === "android") {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                {
                    title: "Location Permission",
                    message: "Allow app to access your location for directions",
                    buttonPositive: "Allow",
                }
            );

            return granted === PermissionsAndroid.RESULTS.GRANTED;
        }
        return true; // iOS auto handles request with Geolocation prompt
    };

    //Function to handle the direction
    const _handleDirection = async (address) => {

        const permission = await requestLocationPermission();
        if (!permission) {
            alert("Location permission is required.");
            return;
        }

        Geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;

                const url = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${encodeURIComponent(address)}`;

                Linking.canOpenURL(url).then((supported) => {
                    if (supported) {
                        Linking.openURL(url);
                    } else {
                        alert("Google Maps not available");
                    }
                });
            },
            (error) => {
                console.log("Location Error:", error);
                alert("Unable to fetch location. Enable GPS.");
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
    };



return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        forceInset={CONSTANTS.forceInset}>

        {/* status bar */}
        <Statusbar barStyle={'light-content'}
            backgroundColor={'transparent'} />

        {/* header tab */}
        <CustomNavigation title={'Find Dealer'} back_navigation={true} />

        <View style={[Styles.flexOne]}>
            <View style={[Styles.backgroundColorNavyBlue]}>

                {/* search input */}
                <View style={[Styles.marginHorizontal16]}>
                    <SearchInput type={2}
                        id={'search'}
                        placeholder={'Enter City Or Post Code'}
                        value={searchCity}
                        focusId={focusId}
                        active={searchActive}
                        inputRef={searchCityRef}
                        onFocus={() => _onFocusAnimation('search')}
                        onEndEditing={() => _onBlurAnimation()}
                        onSubmitEditing={_handleSearch}
                        onChangeText={(value) => {
                            setSearchCity(value);
                            FilterDealers(value, location);
                        }} />
                </View>
                {/* <View style={[Styles.marginHorizontal16, Styles.marginTop16]}>
                        <SearchInput type={2}
                            id={'search'}
                            placeholder={'Use My Location'}
                            value={location}
                            focusId={focusId}
                            active={searchActive}
                            inputRef={locationRef}
                            onFocus={() => _onFocusAnimation('search')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={_handleLocationSearch}
                            onChangeText={(value) => {
                                setLocation(value);
                                FilterDealers(searchCity, value);
                            }} />
                    </View> */}

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={_handleOpenMap}
                    style={[Styles.row, Styles.marginTop16, Styles.marginBottom16, Styles.alignItemsCenter, Styles.marginTop16, Styles.marginHorizontal16, Styles.borderWidth3, Styles.borderColorMercury, Styles.overFlow, Styles.borderRadius4]} >

                    <Icon name={'search-normal'}
                        size={CONSTANTS.Width16}
                        style={[Styles.paddingLeft16]}
                        color={COLORS.WHITE} />

                    <View style={[Styles.paddingVertical12, Styles.paddingLeft16]}>
                        <Text style={[Styles.colorGreyGoose, Styles.fontSize12, Styles.notoSansRegular]}>
                            Use My Location
                        </Text>
                    </View>

                </TouchableOpacity>
            </View>
            <View style={[Styles.height48]} />

            <View style={[Styles.flexOne, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop8, Styles.marginTopMinus32, { backgroundColor: '#F7F7F7' }]}>
                {
                    (screenLoading) ? <ActivityIndicators /> : (
                        <View style={[Styles.flexOne, Styles.padding16]}>
                            <ScrollView showsVerticalScrollIndicator={false}
                                bounces={false}
                                keyboardShouldPersistTaps={'always'}
                                style={[Styles.fullHeight]}
                                contentContainerStyle={[Styles.flexGrowOne]}
                                overScrollMode={'never'}>

                                <FlatList data={filteredList}
                                    vertical={true}
                                    keyboardShouldPersistTaps={"always"}
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    contentContainerStyle={[Styles.marginTop8]}
                                    onEndReached={() => _handlePagination()}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <View style={[Styles.backgroundColorWhite, Styles.borderRadius16, Styles.padding16, Styles.marginBottom16]}>
                                                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorRaisinBlack, Styles.playfairDisplayRegular]}>
                                                    {item.title}
                                                </Text>
                                                <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.colorDarkGrey, Styles.notoSansRegular, Styles.marginTop4]}>
                                                    {item.address}
                                                </Text>

                                                <View style={[Styles.marginTop16]}>
                                                    <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.colorRaisinBlack, Styles.notoSansMedium, Styles.underLine]}>
                                                        {item.phone_number}
                                                    </Text>
                                                </View>

                                                <View style={[Styles.marginTop16]}>
                                                    <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.colorRaisinBlack, Styles.notoSansMedium, Styles.underLine]}>
                                                        {item.email}
                                                    </Text>
                                                </View>

                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => _handleDirection(item.address)}
                                                    style={[Styles.borderWidth1, Styles.borderColorLightGrey, Styles.marginTop16, Styles.padding16, Styles.borderRadius4]}>
                                                    <Text style={[Styles.fontSize16, Styles.lineHeight16, Styles.colorRaisinBlack, Styles.notoSansMedium, Styles.textAlignCenter]}>
                                                        Directions
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>
                                        )
                                    }}
                                    ListEmptyComponent={() => {
                                        return (
                                            <Fragment>
                                                {
                                                    (searchActive) ?
                                                        <EmptyList description={'No data found'} />
                                                        :
                                                        <EmptyList type={8} />
                                                }
                                            </Fragment>
                                        )
                                    }}
                                    ListFooterComponent={() => (
                                        footerLoader && searchCity.trim().length === 0 && location.trim().length === 0 ? (
                                            <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                                                <ActivityIndicators />
                                            </View>
                                        ) : null
                                    )}
                                />
                            </ScrollView>
                        </View>
                    )
                }
            </View>
        </View>
    </SafeAreaView>
)
}