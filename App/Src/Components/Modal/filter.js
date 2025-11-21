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

export default function LearnFilterModal(props) {

    // useState variables
    const [filters, setFilters] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedFilterId, setSelectedFilterId] = useState(props.selectedFilterId);
    const [selectedCategoryId, setSelectedCategoryId] = useState(props.selectedCategoryId);

    useEffect(() => {
        setFilters(props.data.filter_by);
        setCategories(props.data.product_category);
    }, [props.data]);

    useEffect(() => {
        setSelectedFilterId(props.selectedFilterId);
    }, [props.selectedFilterId]);

    useEffect(() => {
        setSelectedCategoryId(props.selectedCategoryId);
    }, [props.selectedCategoryId]);

    // Function - handling on close
    const _onClose = () => {
        props.onClose && props.onClose(false);
    }

    // Function - handling filter selections
    const _handleSelections = (type, id, is_selected) => {
        props.onSelect(type, id);
        // let new_selections;
        // if (type == 1) {
        //     if (id == null) {
        //         new_selections = [null];
        //     } else {
        //         if (is_selected == true) {
        //             let item_index = selectedFilterId.indexOf(id);
        //             let selections = [...selectedFilterId];
        //             selections.splice(item_index, 1);

        //             //  if user un-selects the only selected item then selecting the all
        //             selections.length == 0 ? new_selections = [null] : new_selections = selections;
        //         } else {
        //             let selections = [...selectedFilterId];
        //             let is_all = selections.includes(null);
        //             if (is_all) {
        //                 selections.splice(0, 1);
        //             }
        //             selections.push(id);

        //             //  if user selects all the filters then selecting all or else selections only
        //             selections.length == filters.length - 1 ? new_selections = [null] : new_selections = selections;
        //         }
        //     }
        //     props.onSelect(type, new_selections);
        // } else {
        //     if (id == null) {
        //         new_selections = [null];
        //     } else {
        //         if (is_selected == true) {
        //             let item_index = selectedCategoryId.indexOf(id);
        //             let selections = [...selectedCategoryId];
        //             selections.splice(item_index, 1);

        //             //  if user un-selects the only selected item then selecting the all
        //             selections.length == 0 ? new_selections = [null] : new_selections = selections;
        //         } else {
        //             let selections = [...selectedCategoryId];
        //             let is_all = selections.includes(null);
        //             if (is_all) {
        //                 selections.splice(0, 1);
        //             }
        //             selections.push(id);

        //             //  if user selects all the filters then selecting all or else selections only
        //             selections.length == categories.length - 1 ? new_selections = [null] : new_selections = selections;
        //         }
        //     }
        //     props.onSelect(type, new_selections);
        // }
    }

    // Inline component - FilterItem
    function FilterItem({ type, item_data }) {
        let is_selected;
        if (type == 1) {
            // is_selected = selectedFilterId.includes(item_data.id);
            is_selected = item_data.id == selectedFilterId;
        } else {
            // is_selected = selectedCategoryId.includes(item_data.id);
            is_selected = item_data.id == selectedCategoryId;
        }
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.rowCenter]}
                onPress={() => _handleSelections(type, item_data.id, is_selected)}>
                {/* {
                    (item_data.active_icon != undefined && item_data.inactive_icon != undefined) && (
                        <Image tintColor={is_selected ? COLORS.LOGO_RED : COLORS.DARK_GREY}
                            source={{ uri: is_selected ? item_data.active_icon : item_data.inactive_icon }}
                            style={[Styles.heightWidth16, Styles.marginRight4]} />
                    )
                } */}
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
            onRequestClose={() => _onClose()}>

            <TouchableWithoutFeedback onPress={() => _onClose()}>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            {/* name of the  dropdown and list*/}
            <View style={[Styles.justifyFlexEnd, Styles.backgroundColorBlur, Styles.maxHeightFull70]}>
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
                        <FlatList data={filters}
                            bounces={false}
                            scrollEnabled={false}
                            overScrollMode={'never'}
                            showsVerticalScrollIndicator={false}
                            keyExtractor={(item, index) => `key-${index}`}
                            key={'-'}
                            ItemSeparatorComponent={() => <View style={[Styles.height8]} />}
                            renderItem={({ item, index }) => <FilterItem type={1} item_data={item} />} />

                        {/* line separator */}
                        <View style={[Styles.marginVertical16, Styles.fullWidth, Styles.height1, Styles.backgroundColorGhost]} />

                        {/* product categories */}
                        <FlatList data={categories}
                            bounces={false}
                            scrollEnabled={false}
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
                                        {I18n.t('category')}
                                    </Text>
                                </View>
                            )}
                            renderItem={({ item, index }) => <FilterItem type={2} item_data={item} />} />
                    </ScrollView>
                </View>
            </View>
        </Modal>
    )
}