/**
 * File : rewards-redeem.js
 * Description: reward redeem screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context,react-native-toast-message
 * Version: 1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation, Tab } from "../../Components/Other";
import { EmptyList, RedeemRewardCard } from "../../Components/Cards";
import COLOUR from "../../../Theme/colors";
import { Service } from "../../../Service";
import { I18n } from "../../../Navigator/router";

AVAILABLE_COUPON = [
    {
        id: 1,
        title: 'Redeem an AED 25 Amazon Gift Card for your next purchase on Amazon.ae.',
        image: require('../../../Assets/images/amazon.png'),
        logo: require('../../../Assets/images/amazon_log.png'),
        points: '150'
    },
    {
        id: 2,
        title: 'Enjoy a free Tall beverage of your choice on your next visit to Starbucks.',
        image: require('../../../Assets/images/shake.png'),
        logo: require('../../../Assets/images/amazon_log.png'),
        points: '10'
    },
    {
        id: 3,
        title: 'Redeem an AED 25 Amazon Gift Card for your next purchase on Amazon.ae.',
        image: require('../../../Assets/images/amazon.png'),
        logo: require('../../../Assets/images/amazon_log.png'),
        points: '50'
    },
    {
        id: 4,
        title: 'Enjoy a free Tall beverage of your choice on your next visit to Starbucks.',
        image: require('../../../Assets/images/shake.png'),
        logo: require('../../../Assets/images/amazon_log.png'),
        points: '15'
    },
]

REDEEM_COUPON = [
    {
        id: 1,
        title: 'Redeem an AED 25 Amazon Gift Card for your next purchase on Amazon.ae.',
        image: require('../../../Assets/images/amazon.png'),
        logo: require('../../../Assets/images/amazon_log.png'),
        points: '150'
    },
    {
        id: 2,
        title: 'Enjoy a free Tall beverage of your choice on your next visit to Starbucks.',
        image: require('../../../Assets/images/shake.png'),
        logo: require('../../../Assets/images/amazon_log.png'),
        points: '10'
    },
    {
        id: 3,
        title: 'Redeem an AED 25 Amazon Gift Card for your next purchase on Amazon.ae.',
        image: require('../../../Assets/images/amazon.png'),
        logo: require('../../../Assets/images/amazon_log.png'),
        points: '50'
    },
    {
        id: 4,
        title: 'Enjoy a free Tall beverage of your choice on your next visit to Starbucks.',
        image: require('../../../Assets/images/shake.png'),
        logo: require('../../../Assets/images/amazon_log.png'),
        points: '15'
    },
]

export default function RewardRedeemList() {

    const REWARD_REDEEM_TAB = [{
        id: 1,
        title: I18n.t('available_coupons'),
    },
    {
        id: 2,
        title: I18n.t('redeemed_coupons')
    }];

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [selectedType, setSelectedType] = useState(1);

    useEffect(() => {
        _getRewardRedeemList();
    }, []);

    // handling resource sub type selection
    const _handleRewardSubType = (id) => {
        setSelectedType(id);
    }

    //Function to handle the gift detail 
    const _handleRedeemDetail = (id) => {
        navigation.navigate('reward-redeem-detail');
        // navigation.navigate('gift-detail', { data_id: 1, data: AVAILABLE_COUPON })
    }

    //Function to handle the redeem info
    const _handleRedeemInfo = () => {
        navigation.navigate('redeem-detail-info')
    }

    //API - to get the redeem list 
    async function _getRewardRedeemList(id) {
        let get = true;
        let api = "reward/ygg/purchased_coupons";

        try {
            let response = await Service(get, api);
            console.log(api,'response:', response);

        } catch (error) {
            console.log(api, 'catch error |', error);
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
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={I18n.t('redeem_rewards')} back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
                </View>

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>


                    <View style={[Styles.rowCenter, Styles.alignSelfCenter]}>
                        <Text style={[Styles.fontSize16, Styles.notoSansMedium, Styles.lineHeight17, Styles.colorBlack]}>
                            {I18n.t('you_have')}
                        </Text>
                        <Text style={[Styles.fontSize16, Styles.notoSansMedium, Styles.lineHeight17, Styles.colorBlack]}>
                            {' '}120{' '}
                        </Text>
                        <Text style={[Styles.fontSize16, Styles.notoSansMedium, Styles.lineHeight17, Styles.colorBlack]}>
                            {I18n.t('redeemable_points')}
                        </Text>
                    </View>
                    <View style={[Styles.marginVertical16]}>
                        <FlatList data={REWARD_REDEEM_TAB}
                            bounces={false}
                            overScrollMode={'never'}
                            horizontal={true}
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item, index) => `key_${index}`}
                            renderItem={({ item, index }) => {
                                return (
                                    <Tab
                                        type={1}
                                        background_color={COLOUR.MAXIMUM_YELLOW_RED}
                                        item={item.title}
                                        isActive={item.id == selectedType}
                                        onPress={() => _handleRewardSubType(item.id)} />
                                )
                            }} />
                    </View>

                    {selectedType == 1 ?
                        <FlatList data={AVAILABLE_COUPON}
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
                                    <View>
                                        <RedeemRewardCard data={item}
                                            onPress={(id) => _handleRedeemDetail(id)}
                                            type={1} />
                                    </View>
                                )
                            }} />
                        :
                        <FlatList data={REDEEM_COUPON}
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
                                    <View>
                                        <RedeemRewardCard data={item}
                                            onPress={(id) => _handleRedeemInfo(id)}
                                            type={2} />
                                    </View>
                                )
                            }} />
                    }
                </View>
            </ScrollView>
        </SafeAreaView >
    )
}