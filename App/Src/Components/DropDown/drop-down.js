/*
 *   File : drop-down.js
 *   Author URI : https://evoqueinnovativelab.com
 *   Description : drop down component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { Component } from "react";
import { StyleSheet, Dimensions, View, Text, TouchableWithoutFeedback, TouchableNativeFeedback, TouchableOpacity, TouchableHighlight, Modal, ActivityIndicator, FlatList } from "react-native";
import PropTypes from "prop-types";

import styles from "./theme.js";
import { I18n } from "../../../Navigator/router.js";

export default class ModalDropdown extends Component {
    static propTypes = {
        disabled: PropTypes.bool,
        scrollEnabled: PropTypes.bool,
        defaultIndex: PropTypes.number,
        defaultValue: PropTypes.string,
        options: PropTypes.array.isRequired,
        accessible: PropTypes.bool,
        animated: PropTypes.bool,
        showsVerticalScrollIndicator: PropTypes.bool,
        keyboardShouldPersistTaps: PropTypes.string,
        style: PropTypes.oneOfType([PropTypes.number, PropTypes.object, PropTypes.array]),
        textStyle: PropTypes.oneOfType([PropTypes.number, PropTypes.object, PropTypes.array]),
        dropdownStyle: PropTypes.oneOfType([PropTypes.number, PropTypes.object, PropTypes.array]),
        dropdownTextStyle: PropTypes.oneOfType([PropTypes.number, PropTypes.object, PropTypes.array]),
        dropdownTextHighlightStyle: PropTypes.oneOfType([PropTypes.number, PropTypes.object, PropTypes.array]),
        adjustFrame: PropTypes.func,
        renderRow: PropTypes.func,
        renderSeparator: PropTypes.func,
        renderButtonText: PropTypes.func,
        onDropdownWillShow: PropTypes.func,
        onDropdownWillHide: PropTypes.func,
        onSelect: PropTypes.func
    };

    static defaultProps = {
        disabled: false,
        scrollEnabled: true,
        defaultIndex: -1,
        defaultValue: "Please select...",
        options: null,
        animated: true,
        showsVerticalScrollIndicator: true,
        keyboardShouldPersistTaps: "never"
    };

    constructor(props) {
        super(props);
        this._button = null;
        this._buttonFrame = null;
        this._nextValue = null;
        this._nextIndex = null;
        this.state = {
            accessible: !!props.accessible,
            loading: !props.options,
            showDropdown: false,
            buttonText: props.defaultValue,
            selectedIndex: props.defaultIndex
        };
    }

    UNSAFE_componentWillReceiveProps(nextProps) {
        let { buttonText, selectedIndex } = this.state;
        const { defaultIndex, defaultValue, options } = nextProps;
        buttonText = this._nextValue == null ? buttonText : this._nextValue;
        selectedIndex = this._nextIndex == null ? selectedIndex : this._nextIndex;
        if (selectedIndex < 0) {
            selectedIndex = defaultIndex;
            if (selectedIndex < 0) {
                buttonText = defaultValue;
            }
        }
        this._nextValue = null;
        this._nextIndex = null;
        if (nextProps.visible) {
            this.show();
        }
        this.setState({
            loading: !options,
            buttonText,
            selectedIndex
        });
    }

    _updatePosition(callback) {
        if (this._button && this._button.measure) {
            this._button.measure((fx, fy, width, height, px, py) => {
                this._buttonFrame = { x: px, y: py, w: width, h: height };
                callback && callback();
            });
        }
    }

    show() {
        this._updatePosition(() => {
            this.setState({
                showDropdown: true
            });
        });
    }

    hide() {
        this.setState({
            showDropdown: false
        });
        this.select(this.props.defaultIndex);
        this.props.onSelect(null, null, false);
    }

    select(idx) {
        const { defaultValue, options, defaultIndex, renderButtonText } = this.props;
        let value = defaultValue;
        if (idx == null || !options || idx >= options.length) {
            idx = defaultIndex;
        }
        if (idx >= 0) {
            value = renderButtonText ? renderButtonText(options[idx]) : options[idx].toString();
        }
        this._nextValue = value;
        this._nextIndex = idx;
        this.setState({
            buttonText: value,
            selectedIndex: idx
        });
    }

    _renderButton() {
        const { disabled, accessible, children, textStyle } = this.props;
        const { buttonText } = this.state;
        return (
            <TouchableOpacity ref={button => (this._button = button)}
                disabled={disabled}
                accessible={accessible}
                onPress={this._onButtonPress}>
                {children || (<View style={styles.button} />)}
            </TouchableOpacity>
        );
    }

    _onButtonPress = () => {
        const { onDropdownWillShow } = this.props;
        if (!onDropdownWillShow || onDropdownWillShow() !== false) {
            this.show();
        }
    };

    _renderModal() {
        const { animated, accessible, dropdownStyle, type } = this.props;
        const { showDropdown, loading } = this.state;
        if (showDropdown && this._buttonFrame) {
            const frameStyle = this._calcPosition();
            const animationType = animated ? "fade" : "none";
            return (
                <Modal animationType={animationType}
                    transparent
                    onRequestClose={this._onRequestClose}
                    supportedOrientations={["portrait", "portrait-upside-down", "landscape", "landscape-left", "landscape-right"]}>

                    <TouchableWithoutFeedback accessible={accessible}
                        underlayColor='none'
                        disabled={!showDropdown}
                        onPress={this._onModalPress}>

                        <View style={[styles.modal]}>
                            <View style={[styles.dropdown, dropdownStyle, frameStyle, type == 2 && { height: '34%' }]}>
                                {loading ? this._renderLoading() : this._renderDropdown()}
                            </View>
                        </View>
                    </TouchableWithoutFeedback>
                </Modal>
            );
        }
    }

    _calcPosition() {
        const { dropdownStyle, style, adjustFrame } = this.props;
        const dimensions = Dimensions.get("window");
        const windowWidth = dimensions.width;
        const windowHeight = dimensions.height;
        const dropdownHeight = (dropdownStyle && StyleSheet.flatten(dropdownStyle).height) || StyleSheet.flatten(styles.dropdown).height;
        const bottomSpace = windowHeight - this._buttonFrame.y - this._buttonFrame.h;
        const rightSpace = windowWidth - this._buttonFrame.x;
        const showInBottom = bottomSpace >= dropdownHeight || bottomSpace >= this._buttonFrame.y;
        const showInLeft = rightSpace >= this._buttonFrame.x;
        const less_bottom_space = bottomSpace <= windowHeight * 0.35;
        const positionStyle = {
            height: dropdownHeight,
            top: less_bottom_space ? this._buttonFrame.y - windowHeight * 0.35 - windowHeight * (60 / 640) : this._buttonFrame.y - windowWidth * (40 / 320)
        };

        if (showInLeft) {
            positionStyle.left = this._buttonFrame.x;
        } else {
            const dropdownWidth = (dropdownStyle && StyleSheet.flatten(dropdownStyle).width) || (style && StyleSheet.flatten(style).width) || -1;
            if (dropdownWidth !== -1) {
                positionStyle.width = dropdownWidth;
            }
            positionStyle.right = rightSpace - this._buttonFrame.w;
        }
        return adjustFrame ? adjustFrame(positionStyle) : positionStyle;
    }

    _onRequestClose = () => {
        const { onDropdownWillHide } = this.props;
        if (!onDropdownWillHide || onDropdownWillHide() !== false) {
            this.hide();
        }
    };

    _onModalPress = () => {
        const { onDropdownWillHide } = this.props;
        if (!onDropdownWillHide || onDropdownWillHide() !== false) {
            this.hide();
        }
    };

    _renderLoading = () => {
        return <ActivityIndicator size="small" />;
    };

    _renderDropdown() {
        const { scrollEnabled, renderSeparator, showsVerticalScrollIndicator, keyboardShouldPersistTaps, options } = this.props;
        return (
            <View>
                <FlatList data={options}
                    bounces={false}
                    scrollEnabled={scrollEnabled}
                    style={styles.list}
                    contentContainerStyle={{ alignItems: 'flex-start' }}
                    keyExtractor={(item, i) => `key-${i}`}
                    renderItem={this._renderItem}
                    // ItemSeparatorComponent={renderSeparator || this._renderSeparator}
                    automaticallyAdjustContentInsets={false}
                    showsVerticalScrollIndicator={showsVerticalScrollIndicator}
                    keyboardShouldPersistTaps={keyboardShouldPersistTaps} />

                <TouchableOpacity onPress={this._handleApply}
                    style={{ alignSelf: 'flex-end' }}>
                    <Text style={{ color: 'red', padding: 16 }}>
                        {I18n.t('apply')}
                    </Text>
                </TouchableOpacity>
            </View>
        );
    }

    _handleApply = () => {
        const { selectedIndex, onDropdownWillHide } = this.state;
        if (!onDropdownWillHide || onDropdownWillHide() !== false) {
            this.setState({
                showDropdown: false
            });
        }
        this.setState({
            showDropdown: false
        }, () => {
            // console.log('send data to container')
            this.props.onSelect(selectedIndex, null, false);
        });
    }

    _renderItem = ({ item, index, separators }) => {
        if (typeof (item) === 'object') {
            item = item.name
        }
        const { renderRow, dropdownTextStyle, dropdownTextHighlightStyle, accessible } = this.props;
        const { selectedIndex } = this.state;
        const key = `row_${index}`;
        const highlighted = index === selectedIndex;

        const row = !renderRow ? (
            <Text style={[styles.rowText, dropdownTextStyle, highlighted && styles.highlightedRowText, highlighted && dropdownTextHighlightStyle]}>
                {I18n.t(item)}
            </Text>
        ) : (
            renderRow(item, index, highlighted)
        );
        const preservedProps = {
            key, accessible,
            onPress: () => this._onRowPress(item, index, separators)
        };

        return <TouchableHighlight {...preservedProps} underlayColor='none' style={[highlighted == true && styles.selectedRow]}>{row}</TouchableHighlight>;
    };

    _onRowPress(rowData, rowID, highlightRow) {
        const { onSelect, renderButtonText, onDropdownWillHide } = this.props;

        // if (!onSelect || onSelect(rowID, rowData) !== false) {
        highlightRow.highlight(rowID);
        const value = (renderButtonText && renderButtonText(rowData)) || rowData.toString();
        this._nextValue = value;
        this._nextIndex = rowID;
        this.setState({
            buttonText: value,
            selectedIndex: rowID
        });
        // }

        // if (!onDropdownWillHide || onDropdownWillHide() !== false) {
        //     this.setState({
        //         showDropdown: false
        //     });
        // }
        // this.setState({
        //     showDropdown: false
        // }, () => {
        //     // console.log('send data to container')
        //     this.props.onSelect(rowData, rowID, false);
        // });
    }

    _renderSeparator = ({ leadingItem = "" }) => {
        const key = `spr_${leadingItem}`;
        return <View style={styles.separator} key={key} />;
    };

    render() {
        return (
            <View {...this.props}>
                {this._renderButton()}
                {this._renderModal()}
            </View>
        );
    }
}
