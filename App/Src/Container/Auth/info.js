/**
 * File :info.js
 * Description: information screen
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

import React, { useState, useRef } from "react";
import { View, KeyboardAvoidingView, ScrollView, SafeAreaView } from "react-native";
import { useNavigation } from "@react-navigation/native";

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton } from "../../Components/Button";
import { SearchStore } from "../../Components/Modal";
import { CustomTextInput } from "../../Components/FormElements";



// Store data
const STORE_DATA = [
    {
        id: 0,
        name: 'Jotun auth dealer (Marvel paints)'
    },
    {
        id: 1,
        name: 'Alpha paints'
    },
    {
        id: 2,
        name: 'Janat alalwan paints'
    },
    {
        id: 3,
        name: 'Dolvien al-dahabi est. 1'
    },
    {
        id: 4,
        name: 'Dar atlas est. 2'
    }
]

export default function Information() {

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const nameRef = useRef();

    // useState variables
    const [showStoreModal, setShowStoreModal] = useState(false);
    const [selectedStore, setSelectedStore] = useState(1);
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [focusId, setFocusId] = useState('');

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // handle continue button
    function _handleContinue() {
        // setShowStoreModal(true);
        navigation.navigate('setPassword', { flow_type: 'signup' });
    }

    // handle close modal
    function _handleCloseModal() {
        setShowStoreModal(false);

    }

    // handle on select item
    function _handleOnSelection(id, status, name) {
        setSelectedStore(id);
    }



    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'}
                translucent={true} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                style={[Styles.flexOne]}>

                <ScrollView
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    style={[Styles.flexGrowOne]}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>

                    {/* auth banner */}
                    <AuthBanner bannerTitle={`Enter the gateway ${"\n"}to possibilities`} />
                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop40, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.marginTopMinus24]}>

                        {/* name input */}
                        <CustomTextInput id={'name'}
                            label={'Name'}
                            placeholder={'Aiden Declan'}
                            value={name}
                            autoCapitalize='words'
                            focusId={focusId}
                            editable={true}
                            inputRef={nameRef}
                            returnKeyType={'next'}
                            keyboardType={'default'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            error={nameError}
                            maxLength={null}
                            onFocus={() => _onFocusAnimation('name')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => { null }}
                            onChangeText={value => {
                                setName(value);
                            }} />

                        {/* continue button */}
                        <PrimaryButton
                            label={'Continue'}
                            loading={false}
                            isDisabled={false}
                            onPress={_handleContinue} />
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>

            {/* store modal */}
            {
                (showStoreModal) &&
                <SearchStore
                    show={showStoreModal}
                    data={STORE_DATA}
                    selectedId={selectedStore}
                    onClose={_handleCloseModal}
                    onSelect={_handleOnSelection} />
            }
        </SafeAreaView >
    )
}