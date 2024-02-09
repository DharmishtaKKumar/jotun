import * as React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, Text, TouchableOpacity, View, } from 'react-native';
import { useCallbackOne, useMemoOne } from 'use-memo-one';
import Color from './Color';
import { StylePropType } from './utils';
import { TEST_ID } from './Constant';
const styles = StyleSheet.create({
    container: {
        height: 16,
        borderWidth: 0 ,
        borderColor:'red',
        marginRight:16
    },
    text: {
        color: Color.defaultBlue,
        fontWeight: '600',
        fontSize: 17,
        backgroundColor: Color.backgroundTransparent,
        marginBottom: 12,
        marginLeft: 10,
        marginRight: 10,
    },
});
export const Send = ({ text = '', containerStyle, children, textStyle, label = 'Send', alwaysShowSend = false, disabled = false, sendButtonProps, onSend = () => { }, }) => {
    const handleOnPress = useCallbackOne(() => {
        if (text && onSend) {
            onSend({ text: text.trim() }, true);
        }
    }, [text, onSend]);
    const showSend = useMemoOne(() => alwaysShowSend || (text && text.trim().length > 0), [alwaysShowSend, text]);
    if (!showSend) {
        return null;
    }
    return (<TouchableOpacity testID={TEST_ID.SEND_TOUCHABLE} accessible accessibilityLabel='send' onPress={handleOnPress} accessibilityRole='button' disabled={disabled} {...sendButtonProps} hitSlop={{top: 20, bottom: 20, left: 50, right: 50}}>
        <View>
            {children || <Icon name={'send'} // custom button
                size={16}
                color={'#212121'} />}
        </View>
    </TouchableOpacity>);
};
Send.propTypes = {
    text: PropTypes.string,
    onSend: PropTypes.func,
    label: PropTypes.string,
    containerStyle: StylePropType,
    textStyle: StylePropType,
    children: PropTypes.element,
    alwaysShowSend: PropTypes.bool,
    disabled: PropTypes.bool,
    sendButtonProps: PropTypes.object,
};
//# sourceMappingURL=Send.js.map