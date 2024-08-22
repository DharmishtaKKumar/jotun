/**
 * File : chat.js
 * Description: chat screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-gifted-chat
 * Version:1.1
 */

import React, { useState, useEffect, useCallback } from "react";
import { View, Text, TouchableOpacity, StatusBar } from "react-native";
import { GiftedChat, InputToolbar, Send, Composer, Bubble } from '../../Plugins/GiftedChat';
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";


// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation } from "../../Components/Other";
import { I18n } from "../../../Navigator/router";


export default function Chat() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useState variable
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [textMessage, setTextMessage] = useState('');

    // initial set chat data
    useEffect(() => {
        setMessages([
            {
                _id: '12u33088090909',
                text: 'How are you',
                user: {
                    _id: 2,
                    name: 'Admin',
                    avatar: require('../../../Assets/images/uk.png'),
                },
            },
        ])
    }, []);



    // Function - handle message
    const _handleMessage = useCallback((messages = []) => {
        setMessages((previousMessages) => GiftedChat.append(previousMessages, messages));
    }, []);


    // INLINE COMPONENT - Custom input toolbar of chat
    const CustomInputToolbar = (props) => {
        return (
            <InputToolbar
                {...props}
                containerStyle={[Styles.backgroundColorWhite, Styles.borderWidth2, Styles.borderColorPlatinum, Styles.borderRadius32, Styles.marginHorizontal16]}
            />
        );
    };

    // INLINE COMPONENT - Custom send button of chat
    const CustomSendButton = useCallback((props) => {
        return (
            <Send {...props}
                containerStyle={{ borderWidth: 0 }}>
                {/* remove default button border */}

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.fullHeight, Styles.Width40, Styles.center]}
                    onPress={() => {
                        if (textMessage.length != 0) {
                            setTextMessage('');
                            _handleMessage(props.messages);
                        }
                    }} >
                    <Icon name={'send'}
                        size={CONSTANTS.Width16}
                        color={COLORS.DARK_JUNGLE_GREEN} />
                </TouchableOpacity>

            </Send>
        );

    },)

    // INLINE COMPONENT - Custom text input text 
    const CustomText = (props) => {
        return (
            <Composer{...props} textInputStyle={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]} />
        )
    };


    // INLINE COMPONENT - Custom message box
    const CustomMessageBox = (props) => {
        return (
            <Bubble
                {...props}
                containerStyle={{ marginBottom: 8, }}
                textStyle={{
                    right: { fontFamily: 'NotoSans-Medium', fontSize: 12, lineHeight: 16, color: '#FFFFFF', paddingHorizontal: 16, paddingVertical: 6 },
                    left: { fontFamily: 'NotoSans-Regular', fontSize: 12, lineHeight: 16, color: '#212121', paddingHorizontal: 16, paddingVertical: 6 }
                }}
                wrapperStyle={{
                    right: { backgroundColor: '#213366', borderTopLeftRadius: 24, borderTopRightRadius: 24, borderBottomLeftRadius: 24, borderBottomRightRadius: 0, },
                    left: { backgroundColor: '#F5F5F5', borderTopLeftRadius: 24, borderTopRightRadius: 24, borderBottomLeftRadius: 0, borderBottomRightRadius: 24, borderColor: '#E02126', borderWidth: 0.25 },
                }}
            />
        )
    }


    // Function - on send button
    const onSend = useCallback((messages = []) => {

        console.log('messages ::=>', messages);

        setMessages(previousMessages =>
            GiftedChat.append(previousMessages, messages)
        )

        setTimeout(() => {
            for (let i = 0; i < 5; i++) {
                var time = new Date();
                setMessages((previousMessages) => GiftedChat.append(previousMessages, [{ "_id": getRandomInt(12345), "createdAt": time, "text": 'Okay' + i, "user": { "_id": 2, "avatar": 16, "name": "Admin" } }]));
            }
        }, 1500);

        setTimeout(() => {
            for (let i = 0; i < 5; i++) {
                var time = new Date();
                setMessages((previousMessages) => GiftedChat.append(previousMessages, [{ "_id": getRandomInt(12345), "createdAt": time, "text": 'Thank you' + i, "user": { "_id": 1, "avatar": 17, "name": "You" } }]));
            }
        }, 2500);
    }, [])

    function getRandomInt(max) {
        return Math.floor(Math.random() * max);
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />


            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            {/* header tab */}
            <CustomNavigation title={I18n.t('chat')} />

            <View style={[Styles.height40, Styles.backgroundColorPrimary]} />


            {/* chat container */}
            <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, { marginTop: -32 }]}>
                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.padding16,]}>
                    {I18n.t('chat_with_admin')}
                </Text>

                <GiftedChat
                    text={textMessage}
                    messages={messages}
                    placeholder={I18n.t('write_a_message')}
                    user={{
                        _id: 1,
                        name: 'You',
                        avatar: require('../../../Assets/images/user-profile.png'),
                    }}
                    // alwaysShowSend  // this is allow the show send button always
                    renderAvatarOnTop={false}
                    autoCorrect={true}
                    showAvatarForEveryMessage={false}
                    onSend={messages => onSend(messages)}
                    showUserAvatar={true}
                    renderInputToolbar={(props) => CustomInputToolbar(props)} // custom text input 
                    renderComposer={(props) => CustomText(props)} // custom text input text style
                    renderBubble={(props) => CustomMessageBox(props)} // custom message box
                    onInputTextChanged={(value) => {
                        setTextMessage(value);
                    }}                          // handle on change text input value
                    messagesContainerStyle={{ paddingHorizontal: 8, paddingBottom: 32 }}
                    textInputProps={{
                        selectionColor: '#E6E6E6',
                        placeholderTextColor: '#797979',
                        cursorColor: COLORS.BLUE_BELL,
                        multiline: true,
                        maxHeight: 100  // max height for text input
                    }} // text input style
                    // isTyping={textMessage.length > 0}
                    loadEarlier={loading}
                    listViewProps={
                        {
                            onEndReached: (() => {
                                console.log('reach on end the list');
                            }),
                            onEndReachedThreshold: 2,
                        }
                    }
                />
            </View>
        </SafeAreaView >
    )
}