
/**
 * File : competition-list.js
 * Description: competition list screen
 * Author URI : https://evoqins.com
 * Integrations:react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState, Fragment } from "react";
import { View, ScrollView, FlatList } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CompetitionCard, EmptyList } from "../../Components/Cards";
import { CustomNavigation, ActivityIndicators } from "../../Components/Other";
import { Service } from "../../../Service";
import { CompetitionConfirmation } from "../../Components/Modal";

export default function CompetitionList() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useState variables
    const [apiLoading, setApiLoading] = useState(true);
    const [competitionData, setCompetitionData] = useState([]);
    const [confirmModalVisible, setConfirmModalVisible] = useState(false);
    const [confirmationStatus, setConfirmationStatus] = useState(false);

    // initial get data
    useEffect(() => {
        _getCompetitionsData();
    }, []);


    // function handle enroll
    function _handleEnroll() {
        setConfirmModalVisible(true);
    }

    // function handle confirm
    function _handleConfirm() {
        setConfirmationStatus(true);
        setTimeout(() => {
            setConfirmModalVisible(true);
        }, 1500);
    }

    // function handle back
    function _handleBack() {
        setConfirmModalVisible(false);
        setConfirmationStatus(false);
    }

    // API Function- get notification list data
    const _getCompetitionsData = async () => {
        let get = true;
        let api = "competition/list";
        let params = null;
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response), params);
            if (response.status_code == 200) {
                setCompetitionData(response.data);
                setApiLoading(false);
            } else {
                console.log('api response error');
            }
            setApiLoading(false);
        } catch (err) {
            console.log(api, 'catch error |', err);
            setApiLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorPrimary, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Competitions'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorPrimary]}>
                    <View style={[Styles.height40]} />
                </View>

                {/* notification data */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop16, Styles.marginTopMinus32]}>

                    {
                        (apiLoading) ?
                            // page loader
                            <ActivityIndicators />
                            :
                            <Fragment>
                                <View style={[Styles.flexOne]}>
                                    {
                                        (competitionData.length != 0) ?
                                            <FlatList data={competitionData}
                                                vertical={true}
                                                showsVerticalScrollIndicator={false}
                                                keyExtractor={(item, i) => `key-${i}`}
                                                renderItem={({ item, index }) => {
                                                    return (
                                                        <CompetitionCard data={item}
                                                            onSelect={_handleEnroll} />
                                                    )
                                                }} />
                                            :
                                            <EmptyList description={`no data found`} />
                                    }
                                </View>
                            </Fragment>
                    }
                </View>
            </ScrollView>

            {/* confirmation modal */}
            {
                confirmModalVisible == true && (
                    <CompetitionConfirmation show={confirmModalVisible}
                        type={(!confirmationStatus ? 1 : 2)}
                        onConfirm={_handleConfirm}
                        onBack={_handleBack} />
                )
            }
        </SafeAreaView>
    )
}