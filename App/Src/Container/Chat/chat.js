/**
 * File : chat.js
 * Description: chat screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-gifted-chat
 * Version:1.1
 */


import React, { useState, useEffect, useCallback } from "react";
import { View, Text, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from "react-native";
import { GiftedChat, InputToolbar, Send, Composer, Bubble, UserAvatar, Avatar, Actions } from 'react-native-gifted-chat'


// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation } from "../../Components/Other";
import { Image } from "react-native-svg";


export default function Chat() {

    // useState variable
    const [messages, setMessages] = useState('');
    const [textMessage, setTextMessage] = useState('');


    // initial set chat data
    useEffect(() => {
        setMessages([
            {
                _id: 1,
                text: 'How are you',
                user: {
                    _id: 2,
                    name: 'React Native',
                    avatar: require('../../../Assets/images/uk.png'),
                },
            },
        ])
    }, []);


    // Function - handle message
    const _handleMessage = useCallback((messages = []) => {
        setMessages((previousMessages) => GiftedChat.append(previousMessages, messages))
    }, [])


    // INLINE COMPONENT - Custom input toolbar of chat
    const CustomInputToolbar = props => {
        return (
            <InputToolbar
                {...props}
                containerStyle={[Styles.backgroundColorWhite, Styles.borderWidth1, Styles.borderColorPlatinum, Styles.borderRadius32]}
            />

        );
    };
    // INLINE COMPONENT - Custom send button of chat
    const CustomSendButton = (props) => {
        return (
            <Send {...props}
                containerStyle={{ borderWidth: 0 }}>
                {/* remove default button border */}

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.fullHeight, Styles.Width40, Styles.center]}
                    onPress={() => {
                        setTextMessage('');
                        _handleMessage(props);
                    }} >
                    <Icon name={'send'}
                        size={CONSTANTS.Width16}
                        color={COLORS.DARK_JUNGLE_GREEN} />
                </TouchableOpacity>

            </Send>
        );
    };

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
                // containerStyle={{
                //     right: {
                //         flex:1,
                //         flexDirection:'column',
                //         borderWidth: 1, position: 'absolute',
                //         left:0
                //     }
                // }}
                textStyle={{
                    right: { fontFamily: 'NotoSans-Medium', fontSize: 12, lineHeight: 16, color: '#FFFFFF', paddingHorizontal: 16, paddingVertical: 6 },
                    left: { fontFamily: 'NotoSans-Regular', fontSize: 12, lineHeight: 16, color: '#212121', paddingHorizontal: 16, paddingVertical: 6 }
                }}
                wrapperStyle={{
                    right: { backgroundColor: '#213366', borderTopLeftRadius: 24, borderTopRightRadius: 24, borderBottomLeftRadius: 24, borderBottomRightRadius: 0 },
                    left: { backgroundColor: '#F5F5F5', borderTopLeftRadius: 24, borderTopRightRadius: 24, borderBottomLeftRadius: 0, borderBottomRightRadius: 24, borderColor: '#E02126', borderWidth: 0.25 },
                }}
            />
        )

    }

    const CustomAvatar = (props) => {
        console.log('custom avatar ::=>', props)
        return (
            <Avatar
                {...props}
            />
        )
    }


    const renderAvatar = (props, avatarUrl) => {
        console.log('avatarUrl ::=>', avatarUrl);
        if (avatarUrl) {
            return (
                <Image
                    source={require('../../../Assets/images/uk.png')}
                    style={{
                        width: 40,  // Set the desired width
                        height: 40, // Set the desired height
                        borderRadius: 7, // Adjust border radius as needed
                        marginRight: 0,  // Add any additional styling here
                    }}
                />
            );
        }
        return null;
    };

    // Function - image picker
    function renderActions(props) {
        return (
            <Actions
                {...props}
                // options={{
                //     ['Send Image']: handlePickImage,
                // }}
                icon={() => (
                    <Icon name={'home'} size={28} color={COLORS.RED} />
                )}
                onSend={args => console.log(args)}
            />
        )
    }


    return (
        <SafeAreaView Style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} />
            <CustomNavigation title={'Chat'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}

                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height40, Styles.backgroundColorPrimary]} />


                {/* chat container */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, Styles.marginBottom86, { marginTop: -32 }]}>

                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                        Chat with admin
                    </Text>

                    <GiftedChat
                        text={textMessage}

                        messages={messages}
                        placeholder='Write a message'
                        user={{
                            _id: 1,
                            name: 'Yeshu',
                            avatar: require('../../../Assets/images/user-profile.png'),
                        }}
                        alwaysShowSend
                        renderAvatarOnTop={true}
                        autoCorrect={true}
                        showUserAvatar={true}
                        showAvatarForEveryMessage={true}
                        imageStyle={(props) => { CustomAvatar(props) }}
                        renderInputToolbar={(props) => CustomInputToolbar(props)} // custom text input 
                        renderSend={(props) => CustomSendButton(props)} // custom send message button
                        renderComposer={(props) => CustomText(props)} // custom text input text style
                        renderBubble={(props) => CustomMessageBox(props)} // custom message box
                        onInputTextChanged={(value) => {
                            setTextMessage(value);
                        }}                          // handle on change text input value
                    // renderAvatar={(props) => renderAvatar(props, messages[0].user.avatar)}
                    // renderActions={renderActions} for image send

                    // keyboardShouldPersistTaps={'never'}

                    // renderAvatar={(props) => { CustomAvatar(props) }}

                    />


                </View>
            </ScrollView>
        </SafeAreaView>
    )
}