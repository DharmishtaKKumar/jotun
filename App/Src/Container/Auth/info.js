/**
 * File :info.js
 * Description: information screen
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

import React, { useState} from "react";
import { ViewKeyboardAvoidingView, ScrollView, Keyboard } from "react-native";

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { Statusbar } from "../../Components/StatusBar";
import { AuthBanner } from "../../Components/Banners";
import { PrimaryButton } from "../../Components/Button";
import { SearchStore } from "../../Components/Modal";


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

    // useState variables
    const [showStoreModal, setShowStoreModal] = useState(false);
    const [selectedStore, setSelectedStore] = useState(1);

    // handle continue button
    function _handleContinue() {
        setShowStoreModal(true);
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
        <SafeAreaView style={[Styles.flexGrowOne]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                style={[Styles.flexOne]}>

                <ScrollView style={[Styles.flexOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>

                    {/* auth banner */}
                    <AuthBanner bannerTitle={`Enter the gateway ${"\n"}to possibilities`} />
                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop40, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.marginTopMinus24]}>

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