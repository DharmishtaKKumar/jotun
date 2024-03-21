/*
 *   File : filter.js
 *   Author URI : https://evoqins.com
 *   Description : filter modal in Learn tab
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, Modal, Image, TouchableOpacity, TouchableWithoutFeedback, FlatList } from 'react-native'

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default function LearnFilterModal(props) {

    // useState variables
    const [filters, setFilters] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedFilterData, setSelectedFilterData] = useState([]);
    const [selectedCategoryData, setSelectedCategoryData] = useState([]);

    useEffect(() => {
        // let filter_by = [{ id: null, name: 'All' }];
        // filter_by = filter_by.concat(props.data.filter_by);
        setFilters(props.data.filter_by);

        let product_category = [{ id: null, name: 'All' }];
        product_category = product_category.concat(props.data.product_category);
        setCategories(product_category);
    }, [props.data]);
    
    useEffect(() => {
        setSelectedFilterData(props.selectedFilterData);
    }, [props.selectedFilterData]);
    
    useEffect(() => {
        setSelectedCategoryData(props.selectedCategoryData);
    }, [props.selectedCategoryData]);

    // Function - handling on close
    const _onClose = () => {
        props.onClose && props.onClose(false);
    }

    // Function - handling filter selections
    const _handleSelections = (type, id, is_selected) => {
        props.onSelect(type, id, is_selected);
    }

    // Inline component - FilterItem
    function FilterItem({ type, item_data }) {
        let is_selected;
        if (type == 1) {
            is_selected = selectedFilterData.includes(item_data.id);
        } else {
            is_selected = selectedCategoryData.includes(item_data.id);
        }
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.rowCenter]}
                onPress={() => _handleSelections(type, item_data.id, is_selected)}>
                {
                    (item_data.active_icon != undefined && item_data.inactive_icon != undefined) && (
                        <Image
                            tintColor={is_selected ? COLORS.LOGO_RED : COLORS.DARK_GREY}
                            source={{ uri: is_selected ? item_data.active_icon : item_data.inactive_icon }}
                            style={[Styles.heightWidth16, Styles.marginRight4]} />
                    )
                }
                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight24, (is_selected) ? Styles.colorLogoRed : Styles.colorDavyGrey]}>
                    {item_data.name}
                </Text>
            </TouchableOpacity>
        )
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={props.show}
            style={[Styles.backgroundColorBlur]}
            onRequestClose={() => _onClose()}>

            <TouchableWithoutFeedback onPress={() => _onClose()}>
                <View style={[Styles.flexOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            {/* name of the  dropdown and list*/}
            <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.padding24, Styles.borderTopRightRadius16, Styles.borderTopLeftRadius16, Styles.backgroundColorAliceBlue]}>
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom12]}>
                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight26, Styles.colorOnyx]}>
                            Filter
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.center, Styles.borderRadius24, Styles.backgroundColorDawnPink]}
                            onPress={() => _onClose()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    {/* all resources */}
                    <FlatList data={filters}
                        bounces={false}
                        overScrollMode={'never'}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, index) => `key-${index}`}
                        key={'-'}
                        ItemSeparatorComponent={() => <View style={[Styles.height8]} />}
                        renderItem={({ item, index }) => <FilterItem type={1} item_data={item} />} />

                    {/* line separator */}
                    <View style={[Styles.marginVertical16, Styles.fullWidth, Styles.height1, { backgroundColor: '#C7C9D9' }]} />

                    {/* product categories */}
                    <FlatList data={categories}
                        bounces={false}
                        overScrollMode={'never'}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, index) => `key_${index}`}
                        key={'_'}
                        ItemSeparatorComponent={() => <View style={[Styles.height8]} />}
                        ListHeaderComponent={() => (
                            <View style={[Styles.rowCenter, Styles.marginBottom16]}>
                                <Icon name={'product-category'}
                                    size={CONSTANTS.Width16}
                                    color={COLORS.DARK_JUNGLE_GREEN}
                                    style={[Styles.marginRight8]} />

                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorDarkJungleGreen]}>
                                    Category
                                </Text>
                            </View>
                        )}
                        renderItem={({ item, index }) => <FilterItem type={2} item_data={item} />} />
                </View>
            </View>
        </Modal>
    )
}