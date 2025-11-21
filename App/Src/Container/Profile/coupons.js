/**
 * File : coupons.js
 * Description: coupons and redemptions listing screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context,react-native-toast-message
 * Version: 1.1
 */

import React, { Fragment, useEffect, useState, useContext } from "react";
import { View, Text, ScrollView, FlatList, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { ActivityIndicators, CustomNavigation, Tab } from "../../Components/Other";
import { CouponCard, EmptyList, GiftCard, RedemptionHistoryCard } from "../../Components/Cards";
import { Service } from "../../../Service";
import { AuthContext, I18n } from "../../../Navigator/router";
import { TouchableOpacity } from "react-native";

export default function CouponsRedemptionsListing() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState(1);
    const [pageNum, setPageNum] = useState(1);
    const [historyEndReached, setHistoryEndReached] = useState(false);
    const [rewardData, setRewardData] = useState([]);
    const [historyData, setHistoryData] = useState([]);

    // initial get data
    useEffect(() => {
        _getRewardsData();
    }, []);



    //Function to handle the gift detail 
    const _handleGiftDetail = (id) => {
        let filter_detail = rewardData.offers.filter((item) => item.brand_id == id);
        navigation.navigate('gift-detail', { data_id: id, data: filter_detail })
    }


    async function _getRewardsData() {
        let get = true;
        let api = "reward/get";
        let params = null;

        try {
            let response = await Service(get, api, params, null, true);
            console.log(api, 'reward data  ::>', JSON.stringify(response), params);

            if (response.status_code == 200) {
                setRewardData(response.data);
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
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Redeem rewards'} back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
                </View>

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>


                    {
                        screenLoading == true ? (
                            <ActivityIndicators />
                        ) :
                            (
                                <>
                                    <View style={[Styles.rowCenter, Styles.alignSelfCenter]}>
                                        <Text style={[Styles.fontSize16, Styles.notoSansMedium, Styles.lineHeight17, Styles.colorBlack]}>
                                            You have
                                        </Text>
                                        {/* <Image source={require('../../../Assets/images/lit.png')}
                                            resizeMode="contain"
                                            style={[Styles.heightWidth16, Styles.marginTopMinus2]} /> */}
                                        <Text style={[Styles.fontSize16, Styles.notoSansMedium, Styles.lineHeight17, Styles.colorBlack]}>
                                            {' '}{rewardData.total_points}{' '}
                                        </Text>
                                        <Text style={[Styles.fontSize16, Styles.notoSansMedium, Styles.lineHeight17, Styles.colorBlack]}>
                                            points to redeem
                                        </Text>
                                    </View>

                                    <FlatList data={rewardData.offers}
                                        bounces={false}
                                        overScrollMode={'never'}
                                        keyboardShouldPersistTaps={'always'}
                                        showsVerticalScrollIndicator={false}
                                        key={'-'}
                                        keyExtractor={(item, index) => `key_${index}`}
                                        ItemSeparatorComponent={() => <View style={[Styles.marginBottom18]} />}
                                        ListEmptyComponent={() => <EmptyList type={1} />}
                                        renderItem={({ item, index }) => {
                                            return (
                                                <View style={[Styles.paddingTop16]}>
                                                    <GiftCard data={item} onPress={(id) => _handleGiftDetail(id)} />
                                                </View>
                                            )
                                        }} />
                                </>
                            )
                    }
                </View>
            </ScrollView>
        </SafeAreaView >
    )
}