/**
 * File : sales-performance.js
 * Description: sales performance screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version: 1.1
 */

import React from "react";
import { View, Text, StatusBar, ScrollView, FlatList } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation } from "../../Components/Other";
import { SalesPerformanceCard } from "../../Components/Cards";

const SALES_ACTIVITIES = [
    {
        date: '19 Dec 2023',
        painters_visited: 10,
        sales_done: '10K',
        premium_sales: '2K',
    },
    {
        date: '18 Dec 2023',
        painters_visited: 10,
        sales_done: '10K',
        premium_sales: '2K',
    },
    {
        date: '17 Dec 2023',
        painters_visited: 10,
        sales_done: '10K',
        premium_sales: '2K',
    },
    {
        date: '15 Dec 2023',
        painters_visited: 10,
        sales_done: '10K',
        premium_sales: '2K',
    },
    {
        date: '10 Dec 2023',
        painters_visited: 10,
        sales_done: '10K',
        premium_sales: '2K',
    },
    {
        date: '06 Dec 2023',
        painters_visited: 10,
        sales_done: '10K',
        premium_sales: '2K',
    },
];

export default function SalesPerformance(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();
    
    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorLogoBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Master Painter Performance'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorPrimary]} />
                </View>

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>

                    {/* sales performance */}
                    <View style={[Styles.marginBottom24]}>
                        <SalesPerformanceCard label={'Sales summary'}
                            type={2} />
                    </View>

                    <FlatList data={SALES_ACTIVITIES}
                        bounces={false}
                        overScrollMode={'never'}
                        keyboardShouldPersistTaps={'always'}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, index) => `key_${index}`}
                        ItemSeparatorComponent={() => <View style={[Styles.marginBottom8]} />}
                        ListHeaderComponent={() => (
                            <View style={[Styles.marginBottom16]}>
                                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                    Sales activity
                                </Text>
                            </View>
                        )}
                        renderItem={({ item, index }) => {
                            return (
                                <View style={[Styles.borderWidth2, Styles.borderColorMercury, Styles.borderRadius16, Styles.paddingVertical8, Styles.paddingHorizontal14]}>

                                    {/* date */}
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                                        {item.date}
                                    </Text>

                                    <View style={[Styles.rowCenter, Styles.marginTop4]}>

                                        {/* Painters visited */}
                                        <View style={[Styles.flexOne]}>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                Painters visited
                                            </Text>
                                            <View style={[Styles.marginTop4]}>
                                                <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                    {item.painters_visited}
                                                </Text>
                                            </View>
                                        </View>

                                        {/* Sales done */}
                                        <View style={[Styles.flexOne]}>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                Sales done
                                            </Text>
                                            <View style={[Styles.marginTop4]}>
                                                <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                    {item.sales_done}
                                                </Text>
                                            </View>
                                        </View>

                                        {/* Premium sales */}
                                        <View style={[Styles.flexOne]}>
                                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                Premium sales
                                            </Text>
                                            <View style={[Styles.marginTop4]}>
                                                <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                    {item.premium_sales}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            )
                        }} />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}