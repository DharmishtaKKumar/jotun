/**
 * File : chat.js
 * Description: chat screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-gifted-chat
 * Version:1.1
 */


import React, { useState, useEffect, useCallback, useRef, memo } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, Linking, Image, Keyboard, KeyboardAvoidingView, Platform, ImageBackground } from "react-native";
import { GiftedChat, InputToolbar, Send, Composer, Bubble, Time } from '../../Plugins/GiftedChat';
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useFocusEffect, useIsFocused } from "@react-navigation/native";
import Config from "react-native-config";
import Toast from "react-native-toast-message";
import Clipboard from '@react-native-clipboard/clipboard';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';


// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation } from "../../Components/Other";
import { I18n } from "../../../Navigator/router";
import { PrimaryButton } from "../../Components/Button";
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { _downloadFile, _unreadMessages } from "../../../Helper/api";
import { _getFileIcon } from "../../../Helper";
import { AttachmentPicker, MessageOptions, MessageVideoPlayer, MessageImagePreview } from "../../Components/Modal";

// custom extends
dayjs.extend(customParseFormat);

export default function Chat() {
    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variables
    const isFocused = useIsFocused();

    // reference variables
    const SOCKET = useRef(null);

    // useState variable
    const [screenLoading, setScreenLoading] = useState(true);
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [textMessage, setTextMessage] = useState('');
    const [userData, setUserData] = useState(Store.getState().Reducer.USER_DATA);
    const [showVideoPlayer, setShowVideoPlayer] = useState(false);
    const [showImagePreview, setShowImagePreview] = useState(false);
    const [showMessageOptions, setShowMessageOptions] = useState(false);
    const [showAttachments, setShowAttachments] = useState(false);
    const [highlightedMessage, setHighlightedMessage] = useState(null);

    // use callback for closing websockets
    useFocusEffect(
        useCallback(() => {
            return () => {
                if (SOCKET.current != null) {
                    SOCKET.current?.close();
                    SOCKET.current = null;
                }
            }
        }, [])
    );

    useEffect(() => {
        if (isFocused) {
            if (SOCKET.current == null) {
                SOCKET.current = new WebSocket(Config.WEB_SOCKET_URL);
                _chatListener();
            }
        } else {
            SOCKET.current?.close();
            SOCKET.current = null;
        }
    }, [isFocused]);

    // initial set chat data
    useEffect(() => {
        if (isFocused) {
            _getInitialChat();
        }
        return () => _getInitialChat();
    }, [isFocused]);

    // Function - listening web-socket
    const _chatListener = async () => {
        SOCKET.current.onopen = () => {
            let message = { type: 'token', data: Store.getState().Reducer.USER_TOKEN, recipient_id: userData.country_admin_id }
            SOCKET.current.send(JSON.stringify(message));
        };
        SOCKET.current.onclose = (e) => {
            console.log("Connection closed |", e);
        };
        SOCKET.current.onerror = (e) => {
            console.log('Error occurred ', e.message);
            setTimeout(_chatListener, 5000)
        }

        SOCKET.current.onmessage = (event) => {
            let incoming_data;
            try {
                incoming_data = JSON.parse(event.data);
                _handleNewMessage(incoming_data);
            } catch (error) {
                console.error("Failed to parse WebSocket data:", error);
            }
        }
    }

    // Function - copying text message
    const _copyMessage = () => {
        Clipboard.setString(highlightedMessage?.text);
        _toggleOptionsModal(false, null);
    }

    // Function - opening video player
    const _toggleVideoPlayer = (status, currentMessage) => {
        setHighlightedMessage(currentMessage);
        setShowVideoPlayer(status);
    }

    // Function - toggling image preview
    const _toggleImagePreview = (status, currentMessage) => {
        setHighlightedMessage(currentMessage);
        setShowImagePreview(status);
    }

    // Function - toggling options modal
    const _toggleOptionsModal = (status, current_message) => {
        setHighlightedMessage(current_message);
        setShowMessageOptions(status);
    }

    // Function - toggling attachments
    const _toggleAttachments = (status) => {
        setShowAttachments(status);
    }

    // Function - toggling attachments
    const _handleDocument = async (type, data) => {
        SOCKET.current.send(JSON.stringify({ type: 'file', data: data.url, video_thumbnail: type == 'VIDEO' ? data.thumbnail : null }));
        setShowAttachments(false);
        // let new_message = {
        //     id: Math.floor(Math.random() * 99999),
        //     is_text: false,
        //     text: null,
        //     is_file: true,
        //     file_type: type,
        //     file: data.url,
        //     video_thumbnail: type == 'VIDEO' ? data.thumbnail : null,
        //     user: {
        //         name: 'Customer'
        //     },
        // };
        // _handleNewMessage(new_message);
    }

    // Function - on send button
    const _onSend = useCallback((new_messages) => {
        SOCKET.current.send(JSON.stringify({ type: 'message', data: new_messages[0].text }));
        // let new_message = {
        //     id: new_messages[0]._id,
        //     is_text: true,
        //     text: new_messages[0].text,
        //     is_file: false,
        //     file_type: null,
        //     file: null,
        //     video_thumbnail: null,
        //     user: {
        //         name: 'Customer'
        //     },
        // };
        // _handleNewMessage(new_message);
    }, []);

    // Function - handling new message
    const _handleNewMessage = async (new_message) => {
        setMessages((prev) => {
            const message = {
                _id: new_message.id ? new_message.id : new_message._id,
                is_text: new_message.is_text,
                text: new_message.text,
                is_file: new_message.is_file,
                file_type: new_message.file_type,
                file: new_message.file,
                image: (new_message.is_file && new_message.file_type == 'IMAGE') ? new_message.file : null,
                video: (new_message.is_file && new_message.file_type == 'VIDEO') ? new_message.file : null,
                video_thumbnail: (new_message.is_file && new_message.file_type == 'VIDEO') ? new_message.video_thumbnail : null,
                user: {
                    _id: new_message.user?.name == 'Customer' ? 2 : 1,
                    name: new_message.user?.name,
                    avatar: new_message.user?.name == 'Customer' ? userData.profile_pic : require('../../../Assets/images/user.png'),
                },
                messaged_at: new_message.messaged_at,
                createdAt: new Date(),
            };

            let arr = [...prev];
            let is_same = arr[0]?.user?.name == message.user.name;
            if (arr.length > 0 && is_same) {
                arr[0] = { ...arr[0], user: { ...arr[0].user, avatar: null } };
            }
            return GiftedChat.append(arr, [message]);
        });
    }

    // API - getting initial chat
    const _getInitialChat = async () => {
        let api = 'chat/list-chat';
        let is_get = true;
        let params = null;

        try {
            setScreenLoading(true);
            Keyboard.dismiss();
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                let initial_data = response.data.data;
                let data = initial_data.map((message, index, array) => {
                    let is_last = !array[index - 1] || array[index - 1].user.id !== message.user.id;

                    return {
                        _id: message.id.toString(),
                        is_text: message.is_text,
                        text: message.text,
                        is_file: message.is_file,
                        file_type: message.file_type,
                        file: message.file,
                        image: (message.is_file && message.file_type == 'IMAGE') ? message.file : null,
                        video: (message.is_file && message.file_type == 'VIDEO') ? message.file : null,
                        video_thumbnail: (message.is_file && message.file_type == 'VIDEO') ? message.video_thumbnail : null,
                        user: {
                            _id: message.user.name == 'Customer' ? 2 : 1,
                            name: message.user.name,
                            avatar: is_last ? message.user.name === 'Customer' ? userData.profile_pic : require('../../../Assets/images/user.png') : null,
                        },
                        messaged_at: message.messaged_at,
                        createdAt: dayjs(message.messaged_at, "DD MMMM hh:mm A").toDate(),
                    };
                });

                setMessages(data);
            }
            setScreenLoading(false);
            _unreadMessages(null);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // Inline component - custom avatar component
    const CustomAvatar = (props) => {
        let is_customer = props?.currentMessage?.user?.name == 'Customer';
        return (
            <View style={[Styles.marginTop4]}>
                {
                    is_customer ? (
                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                            <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight16, Styles.colorDavyGrey]}>
                                {I18n.t('customer')}
                            </Text>

                            <Image source={{ uri: userData.profile_pic }}
                                resizeMode={'cover'}
                                style={[Styles.heightWidth24, Styles.borderRadius20, Styles.marginLeft4]} />
                        </View>
                    ) : (
                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                            <View style={[Styles.heightWidth24, Styles.center, Styles.borderRadius100, Styles.marginRight4, Styles.backgroundColorPrimary]}>
                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize12, Styles.colorWhite]}>
                                    {userData?.country_admin_short_name}
                                </Text>
                            </View>

                            <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight16, Styles.colorDavyGrey]}>
                                {I18n.t('admin')}
                            </Text>
                        </View>
                    )
                }
            </View>
        )
    }

    // Inline component - Custom input toolbar of chat
    const CustomInputToolbar = (props) => {
        return (
            <InputToolbar
                {...props}
                containerStyle={[Styles.backgroundColorWhite, Styles.borderWidth2, Styles.borderColorPlatinum, Styles.borderRadius32, Styles.marginHorizontal16]}
                renderActions={() => {
                    return (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _toggleAttachments(true)}
                            style={[Styles.paddingLeft16]}>
                            <Icon name={'attachment'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    )
                }} />
        );
    };

    // Inline component - Custom text input text 
    const CustomText = (props) => {
        return (
            <Composer{...props} textInputStyle={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]} />
        )
    };

    // Inline component - Custom message box
    const CustomMessageBox = memo((props) => {
        let { currentMessage } = props;
        let is_file = (currentMessage.is_file && currentMessage.file_type != 'IMAGE' && currentMessage.file_type != 'VIDEO');
        console.log('currentMessage', currentMessage);

        // -------------------------- custom rendering for other than text, image and video --------------------------
        if (is_file) {
            let is_customer = currentMessage.user.name == 'Customer';
            let file_name = currentMessage.file.split('/').pop();
            console.log('currentMessage.file', currentMessage.file);

            // useState variables of message box
            const [isDownloading, setIsDownloading] = useState(false);

            return (
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onLongPress={() => _toggleOptionsModal(true, currentMessage)}
                    style={[Styles.rowCenter, Styles.padding16, Styles.marginBottom20, Styles.borderRadius16, !is_customer ? [Styles.backgroundColorWhiteSmoke] : [Styles.backgroundColorPrimary], { maxWidth: 285 }]}>
                    <Image source={_getFileIcon(currentMessage.file_type)}
                        style={[Styles.height36, Styles.Width32, Styles.marginRight12]}
                        resizeMode={'cover'} />

                    <View style={[Styles.flexOne, Styles.marginRight10]}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, !is_customer ? [Styles.colorDarkJungleGreen] : [Styles.colorWhite]]}
                            ellipsizeMode={'middle'}
                            numberOfLines={2}>
                            {file_name}
                        </Text>
                    </View>
                    {
                        (currentMessage.file != 'None') &&


                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            hitSlop={CONSTANTS.normalHitSlop}
                            onPress={() => _downloadFile(currentMessage.file, setIsDownloading)}>
                            {
                                isDownloading ? <ActivityIndicator size={CONSTANTS.Width16} color={!is_customer ? COLORS.DARK_JUNGLE_GREEN : COLORS.WHITE} /> : (
                                    <Icon name={'arrow-left'}
                                        size={CONSTANTS.Width16}
                                        color={!is_customer ? COLORS.DARK_JUNGLE_GREEN : COLORS.WHITE}
                                        style={[Styles.transForm270]} />
                                )
                            }
                        </TouchableOpacity>
                    }



                </TouchableOpacity>
            )
        } else {

            // -------------------------- in-built rendering for text, image and video --------------------------
            let is_text = currentMessage.text != null;
            return (
                <Bubble
                    {...props}
                    onLongPress={() => _toggleOptionsModal(true, currentMessage)}
                    textStyle={{
                        right: [Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorWhite, Styles.paddingHorizontal16, Styles.paddingTop6,],
                        left: [Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.paddingHorizontal16, Styles.paddingTop6],
                    }}
                    wrapperStyle={{
                        right: [is_text ? [Styles.paddingVertical2, Styles.backgroundColorPrimary, Styles.marginBottom22, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.borderBottomLeftRadius24, { borderRadius: 0, }] : [Styles.backgroundColorPrimary, Styles.borderRakdius8]],
                        left: [is_text ? [Styles.backgroundColorWhiteSmoke, Styles.marginBottom22, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.borderBottomLeftRadius0, Styles.borderBottomRightRadius24, { borderRadius: 0, }] : [Styles.backgroundColorWhiteSmoke, Styles.borderRadius8]],
                    }} />
            )
        }
    })

    // Inline component - custom video message
    const CustomMessageVideo = (props) => {
        let { currentMessage } = props;

        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.height231, Styles.width242, Styles.borderRadius8, Styles.padding2]}
                onPress={() => _toggleVideoPlayer(true, currentMessage)}
                onLongPress={() => _toggleOptionsModal(true, currentMessage)}>
                <ImageBackground source={{ uri: props.currentMessage.video_thumbnail }}
                    style={[Styles.center, Styles.fullWidth, Styles.fullHeight]}
                    imageStyle={[Styles.borderRadius8]}
                    resizeMode={'cover'}>
                    <View style={[Styles.heightWidth32, Styles.borderRadius100, Styles.backgroundColorPrimary, Styles.center]}>
                        <Icon name={'play'}
                            size={CONSTANTS.Width12}
                            color={COLORS.WHITE} />
                    </View>
                </ImageBackground>
            </TouchableOpacity>
        )
    }

    // Inline component - custom image message
    const CustomMessageImage = (props) => {
        let { currentMessage } = props;
        let is_customer = currentMessage.user.name == 'Customer';

        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.height231, Styles.width242, Styles.borderRadius8, Styles.padding2, is_customer ? [Styles.backgroundColorPrimary] : [Styles.backgroundColorWhiteSmoke]]}
                onPress={() => _toggleImagePreview(true, currentMessage)}>
                <Image source={{ uri: currentMessage.file }}
                    style={[Styles.fullWidth, Styles.fullHeight, Styles.borderRadius8]}
                    resizeMode={'cover'} />
            </TouchableOpacity>
        )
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

            {/* chat container */}
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne]}>
                <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32]}>
                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.paddingTop16, Styles.paddingHorizontal16]}>
                        {I18n.t('chat_with_admin')}
                    </Text>

                    {
                        (screenLoading == true) ? (
                            <View style={[Styles.flexOne, Styles.center]}>
                                <ActivityIndicator size={'small'}
                                    color={COLORS.PRIMARY_COLOR} />
                            </View>
                        ) : (
                            <GiftedChat text={textMessage}
                                messages={messages}
                                placeholder={'message'}
                                user={{
                                    _id: 2,
                                    name: 'Customer',
                                    avatar: userData.profile_pic,
                                }}
                                renderAvatarOnTop={false}
                                autoCorrect={true}
                                onSend={new_messages => _onSend(new_messages)}
                                showUserAvatar={true}
                                renderAvatar={(props) => CustomAvatar(props)}
                                renderInputToolbar={(props) => CustomInputToolbar(props)}
                                renderComposer={(props) => CustomText(props)}
                                renderBubble={(props) => <CustomMessageBox {...props} />}
                                renderMessageVideo={(props) => CustomMessageVideo(props)}
                                renderMessageImage={(props) => CustomMessageImage(props)}
                                onInputTextChanged={(value) => setTextMessage(value)}
                                messagesContainerStyle={[Styles.paddingTop10, Styles.paddingBottom48]}
                                textInputProps={{
                                    selectionColor: '#E6E6E6',
                                    placeholderTextColor: '#797979',
                                    cursorColor: COLORS.BLUE_BELL,
                                    multiline: false,
                                    maxHeight: 200
                                }}
                                loadEarlier={loading}
                                listViewProps={{ onEndReachedThreshold: 2 }} />
                        )
                    }
                </View>
            </KeyboardAvoidingView>

            {/* message video player modal */}
            {
                (showVideoPlayer == true) && (
                    <MessageVideoPlayer show={showVideoPlayer}
                        video={highlightedMessage?.video}
                        thumbnail={highlightedMessage?.video_thumbnail}
                        onClose={() => _toggleVideoPlayer(false, null)} />
                )
            }

            {/* message image preview */}
            {
                (showImagePreview == true) && (
                    <MessageImagePreview show={showImagePreview}
                        image={highlightedMessage?.image}
                        onClose={() => _toggleImagePreview(false, null)} />
                )
            }

            {/* message options modal */}
            {
                (showMessageOptions == true) && (
                    <MessageOptions show={showMessageOptions}
                        showCopy={highlightedMessage?.is_text}
                        onCopy={_copyMessage}
                        onClose={() => _toggleOptionsModal(false, null)} />
                )
            }

            {/* attachment picker modal */}
            {
                (showAttachments == true) && (
                    <AttachmentPicker show={showAttachments}
                        onClose={() => _toggleAttachments(false)}
                        onSelect={_handleDocument} />
                )
            }
        </SafeAreaView>
    )
}