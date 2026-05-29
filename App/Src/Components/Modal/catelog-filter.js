/*
 *   File : filter.js
 *   Author URI : https://evoqins.com
 *   Description : filter modal in Learn tab
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, Modal, Image, TouchableOpacity, TouchableWithoutFeedback, FlatList, ScrollView } from 'react-native'

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { I18n } from "../../../Navigator/router";
import { SecondaryButton } from "../Button";

export default function CatelogFilterModal(props) {

    // Common variable to store all selected filter data (each item has only one value)
    const [selectedFilters, setSelectedFilters] = useState({
        finish: null,
        surface: null,
        product_type: null,
        category: null,
        brand: null
    });

    // Map type numbers to filter keys
    const getFilterKey = (type) => {
        const typeMap = {
            1: 'finish',
            2: 'surface',
            3: 'product_type',
            4: 'category',
            5: 'brand'
        };
        return typeMap[type] || null;
    };

    useEffect(() => {
        setSelectedFilters({
            finish: props.selectedFilters.finish ?? null,
            surface: props.selectedFilters.surface ?? null,
            product_type: props.selectedFilters.product_type ?? null,
            category: props.selectedFilters.category ?? null,
            brand: props.selectedFilters.brand ?? null
        });
    }, [props.selectedFilters]);

    // Function - handling on close
    const _onClose = () => {
        props.onClose && props.onClose(false);
    }

    // Function - handling filter selections
    const _handleSelections = (type, item_data) => {
        const filterKey = getFilterKey(type);
        if (!filterKey) return;

        // Update selected filter - each filter type can have only one value
        setSelectedFilters(prevFilters => {
            const updatedFilters = {
                finish: prevFilters.finish || null,
                surface: prevFilters.surface || null,
                product_type: prevFilters.product_type || null,
                category: prevFilters.category || null,
                brand: prevFilters.brand || null,
                [filterKey]: prevFilters[filterKey] === item_data.value ? null : item_data.value
            };
            
            return updatedFilters;
        });
    }

    // Function to clear all filters
    const _clearFilters = () => {
        setSelectedFilters({
            finish: null,
            surface: null,
            product_type: null,
            category: null,
            brand: null
        });
    }

    function _applyFilters() {
        // Ensure all unselected filters are null, not undefined
        const cleanedFilters = {
            finish: selectedFilters.finish ?? null,
            surface: selectedFilters.surface ?? null,
            product_type: selectedFilters.product_type ?? null,
            category: selectedFilters.category ?? null,
            brand: selectedFilters.brand ?? null
        };
        props.onSelect(cleanedFilters);
    }

    // Inline component - FilterItem
    function FilterItem({ type, item_data }) {
        const filterKey = getFilterKey(type);
        const is_selected = filterKey && selectedFilters[filterKey] === item_data.value;

        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.rowCenter]}
                onPress={() => _handleSelections(type, item_data)}>
                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight24, (is_selected) ? Styles.colorLogoRed : Styles.colorDavyGrey]}>
                    {item_data.label}
                </Text>
            </TouchableOpacity>
        )
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={props.show}
            onRequestClose={() => _onClose()}>

            <TouchableWithoutFeedback onPress={() => _onClose()}>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            {/* name of the  dropdown and list*/}
            <View style={[Styles.justifyFlexEnd,Styles.backgroundColorWhite, Styles.backgrkoundColorBlur, Styles.maxHeightFull70]}>
                <View style={[Styles.flexGrowOne, Styles.padding24, Styles.borderTopRightRadius16, Styles.borderTopLeftRadius16, Styles.backgroundColorAliceBlue]}>
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom12]}>
                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight26, Styles.colorOnyx]}>
                            {I18n.t('filter')}
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.center, Styles.borderRadius24, Styles.backgroundColorDawnPink]}
                            onPress={() => _onClose()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}
                        bounces={false}>

                        {/* all resources */}
                        <FlatList data={props.data?.finish ?? []}
                            bounces={false}
                            scrollEnabled={false}
                            overScrollMode={'never'}
                            showsVerticalScrollIndicator={false}
                            keyExtractor={(item, index) => `key-${index}`}
                            key={'-'}
                            ItemSeparatorComponent={() => <View style={[Styles.height8]} />}
                             ListHeaderComponent={() => (
                                <View style={[Styles.rowCenter, Styles.marginBottom16]}>
                                    <Text style={[Styles.notoSansSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorDarkJungleGreen]}>
                                        {I18n.t('finish')}
                                    </Text>
                                </View>
                            )}
                            renderItem={({ item, index }) => <FilterItem type={1} item_data={item} />} />

                        {/* line separator */}
                        <View style={[Styles.marginVertical16, Styles.fullWidth, Styles.height1, Styles.backgroundColorGhost]} />

                        {/* product categories */}
                        <FlatList data={props.data?.surface ?? []}
                            bounces={false}
                            scrollEnabled={false}
                            overScrollMode={'never'}
                            showsVerticalScrollIndicator={false}
                            keyExtractor={(item, index) => `key_${index}`}
                            key={'_'}
                            ItemSeparatorComponent={() => <View style={[Styles.height8]} />}
                            ListHeaderComponent={() => (
                                <View style={[Styles.rowCenter, Styles.marginBottom16]}>
                                    <Text style={[Styles.notoSansSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorDarkJungleGreen]}>
                                        {I18n.t('surface')}
                                    </Text>
                                </View>
                            )}
                            renderItem={({ item, index }) => <FilterItem type={2} item_data={item} />} />

                            {/* line separator */}
                            <View style={[Styles.marginVertical16, Styles.fullWidth, Styles.height1, Styles.backgroundColorGhost]} />

                            <FlatList data={props.data?.product_type ?? []}
                                bounces={false}
                                scrollEnabled={false}
                                overScrollMode={'never'}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={(item, index) => `key_${index}`}
                                key={'_'}
                                ItemSeparatorComponent={() => <View style={[Styles.height8]} />}
                                ListHeaderComponent={() => (
                                    <View style={[Styles.rowCenter, Styles.marginBottom16]}>
                                        <Text style={[Styles.notoSansSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorDarkJungleGreen]}>
                                            {I18n.t('product_type')}
                                        </Text>
                                    </View>
                                )}
                                renderItem={({ item, index }) => <FilterItem type={3} item_data={item} />} />

                            {/* line separator */}
                            <View style={[Styles.marginVertical16, Styles.fullWidth, Styles.height1, Styles.backgroundColorGhost]} />

                            <FlatList data={props.data?.brand ?? []}
                                bounces={false}
                                scrollEnabled={false}
                                overScrollMode={'never'}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={(item, index) => `key_${index}`}
                                key={'_'}
                                ItemSeparatorComponent={() => <View style={[Styles.height8]} />}
                                ListHeaderComponent={() => (
                                    <View style={[Styles.rowCenter, Styles.marginBottom16]}>
                                        <Text style={[Styles.notoSansSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorDarkJungleGreen]}>
                                           {I18n.t('brand')}
                                        </Text>
                                    </View>
                                )}
                                renderItem={({ item, index }) => <FilterItem type={5} item_data={item} />} />
                    </ScrollView>

                    <View style= {[Styles.row, Styles.marginTop10]}>
                        <View style={[Styles.marginRight8, Styles.flexOne]}>
                            <SecondaryButton label={I18n.t('clear')}
                                buttonStyle={[Styles.borderRadius4, Styles.backgroundColorWhite]}
                                buttonTextStyle={[Styles.colorPrimary]}
                                loading={false}
                                onPress={()=> _clearFilters()} />
                        </View>
                        <View style={[Styles.flexOne]}>
                            <SecondaryButton label={I18n.t('apply')}
                                buttonStyle={[Styles.borderRadius4, Styles.backgroundColorLogoYellow]}
                                buttonTextStyle={[Styles.colorPrimary]}
                                loading={false}
                                onPress={()=> _applyFilters()} />
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    )
}