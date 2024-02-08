import React, { useState, useCallback, useEffect } from 'react';
import { View, Text,SafeAreaView} from "react-native";
import { GiftedChat } from 'react-native-gifted-chat';
import { Styles } from '../../../Theme';


export default function Example() {

    const [messages, setMessages] = useState([])

    useEffect(() => {
        setMessages([
            {
                _id: 1,
                text: 'Hello developer',
                createdAt: new Date(),
                user: {
                    _id: 2,
                    name: 'React Native',
                    avatar: require('../../../Assets/images/uk.png'),
                },
            },
        ])
    }, [])

    const onSend = useCallback((messages = []) => {
        setMessages(previousMessages =>
            GiftedChat.append(previousMessages, messages),
        )
    }, [])

    return (
        <SafeAreaView style={[Styles.flexGrowOne]}>
            <View style={[Styles.flexOne]}>
                <Text style={[Styles.notoSansBold, Styles.fontSize25]} >
                    this is chat Example
                </Text>
                <GiftedChat
                    messages={messages}
                    onSend={messages => onSend(messages)}
                    showAvatarForEveryMessage={false}
                    showUserAvatar={true}
                    user={{
                        _id: 1,
                        name: 'Yeshu',
                        avatar: require('../../../Assets/images/user-profile.png'),
                    }}
                />
            </View>
        </SafeAreaView>
    )
}