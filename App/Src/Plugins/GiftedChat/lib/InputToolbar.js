import PropTypes from 'prop-types';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Keyboard, Text } from 'react-native';
import { Composer } from './Composer';
import { Send } from './Send';
import { Actions } from './Actions';
import Color from './Color';
import { StylePropType } from './utils';
const styles = StyleSheet.create({
    container: {
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderColor: '#F0F0F0',
        justifyContent: 'center',
        paddingVertical:20
    },
    primary: {
        flexDirection: 'row',
        alignItems:'center',
        paddingRight:16 // add on padding left for send button
        // alignItems: 'flex-end',
    },
    accessory: {
        height: 40,
    },
});
export function InputToolbar(props) {
    const [position, setPosition] = useState('absolute');
    useEffect(() => {
        const keyboardWillShowListener = Keyboard.addListener('keyboardWillShow', () => setPosition('relative'));
        const keyboardWillHideListener = Keyboard.addListener('keyboardWillHide', () => setPosition('absolute'));
        return () => {
            keyboardWillShowListener === null || keyboardWillShowListener === void 0 ? void 0 : keyboardWillShowListener.remove();
            keyboardWillHideListener === null || keyboardWillHideListener === void 0 ? void 0 : keyboardWillHideListener.remove();
        };
    }, []);
    const { containerStyle, ...rest } = props;
    const { renderActions, onPressActionButton, renderComposer, renderSend, renderAccessory, } = rest;
    return (
        <View style={[styles.container, { position }]}>
            {/* add this view according to design */}
            <View style={[containerStyle, ]}>
                <View style={[styles.primary, props.primaryStyle,]}>
                    {(renderActions === null || renderActions === void 0 ? void 0 : renderActions(rest)) ||
                        (onPressActionButton && <Actions {...rest} />)}
                    {(renderComposer === null || renderComposer === void 0 ? void 0 : renderComposer(props)) || <Composer {...props} />}
                    {(renderSend === null || renderSend === void 0 ? void 0 : renderSend(props)) || <Send {...props} />}
                </View>
                {renderAccessory && (<View style={[styles.accessory, props.accessoryStyle]}>
                    {renderAccessory(props)}
                </View>)}
            </View>
        </View>

    );
}
InputToolbar.propTypes = {
    renderAccessory: PropTypes.func,
    renderActions: PropTypes.func,
    renderSend: PropTypes.func,
    renderComposer: PropTypes.func,
    onPressActionButton: PropTypes.func,
    containerStyle: StylePropType,
    primaryStyle: StylePropType,
    accessoryStyle: StylePropType,
};
//# sourceMappingURL=InputToolbar.js.map