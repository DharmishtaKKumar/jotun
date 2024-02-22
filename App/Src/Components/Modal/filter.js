/*
 *   File : filter.js
 *   Author URI : https://evoqins.com
 *   Description : filter modal in Learn tab
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, FlatList } from 'react-native'

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

const ALL_RESOURCES = [
    {
        id: 1,
        icon: 'bookmark',
        label: 'Currently pursuing'
    },
    {
        id: 2,
        icon: 'video-play',
        label: 'Completed or watched'
    },
];

const PRODUCT_CATEGORIES = [
    {
        id: 1,
        label: 'Building - exterior'
    },
    {
        id: 2,
        label: 'Building - interior'
    },
    {
        id: 3,
        label: 'Floor coating'
    },
    {
        id: 4,
        label: 'Tank linings'
    },
    {
        id: 5,
        label: 'Mechanically resistant coatings'
    }
];

export default function LearnFilterModal(props) {

    // useState variables
    const [allResourcesSelections, setAllResourcesSelections] = useState([]);
    const [productCategoriesSelections, setProductCategoriesSelections] = useState([]);

    // Function - handling on close
    const _onClose = () => {
        props.onClose && props.onClose(false);
    }

    // Function - handling filter selections
    const _handleSelections = (type, id, is_selected) => {
        if (type == 1) {
            let arr = allResourcesSelections;
            if (is_selected) {
                arr = arr.filter(item => item != id);
                setAllResourcesSelections(arr);
            } else {
                arr = arr.concat(id);
                setAllResourcesSelections(arr);
            }
        } else {
            let arr = productCategoriesSelections;
            if (is_selected) {
                arr = arr.filter(item => item != id);
                setProductCategoriesSelections(arr);
            } else {
                arr = arr.concat(id);
                setProductCategoriesSelections(arr);
            }
        }
    }

    // Inline component - FilterItem
    function FilterItem({ type, item_data }) {
        let is_selected;
        if (type == 1) {
            is_selected = allResourcesSelections.includes(item_data.id);
        } else {
            is_selected = productCategoriesSelections.includes(item_data.id);
        }
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.rowCenter]}
                onPress={() => _handleSelections(type, item_data.id, is_selected)}>
                {
                    item_data.icon != undefined && (
                        <Icon name={item_data.icon}
                            size={CONSTANTS.Width16}
                            color={is_selected ? COLORS.LOGO_RED : COLORS.DARK_JUNGLE_GREEN}
                            style={[Styles.marginRight8]} />
                    )
                }

                <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.lineHeight24, Styles.colorDavyGrey, is_selected && [Styles.notoSansMedium, Styles.colorLogoRed]]}>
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
                    <FlatList data={ALL_RESOURCES}
                        bounces={false}
                        overScrollMode={'never'}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, index) => `key-${index}`}
                        key={'-'}
                        ItemSeparatorComponent={() => <View style={[Styles.height8]} />}
                        ListHeaderComponent={() => (
                            <View style={[Styles.rowCenter, Styles.marginBottom16]}>
                                <Icon name={'notes-pair'}
                                    size={CONSTANTS.Width16}
                                    color={COLORS.DARK_JUNGLE_GREEN}
                                    style={[Styles.marginRight8]} />

                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorDarkJungleGreen]}>
                                    All resources
                                </Text>
                            </View>
                        )}
                        renderItem={({ item, index }) => <FilterItem type={1} item_data={item} />} />

                    {/* line separator */}
                    <View style={[Styles.marginVertical16, Styles.fullWidth, Styles.height1, { backgroundColor: '#C7C9D9' }]} />

                    {/* product categories */}
                    <FlatList data={PRODUCT_CATEGORIES}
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
                                    Products Category
                                </Text>
                            </View>
                        )}
                        renderItem={({ item, index }) => <FilterItem type={2} item_data={item} />} />
                </View>
            </View>
        </Modal>
    )
}