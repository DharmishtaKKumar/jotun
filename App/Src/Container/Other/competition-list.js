
/**
 * File : competition-list.js
 * Description: competition list screen
 * Author URI : https://evoqins.com
 * Integrations:react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState, useContext } from "react";
import { View, ScrollView, FlatList } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CompetitionCard, EmptyList } from "../../Components/Cards";
import { CustomNavigation, ActivityIndicators } from "../../Components/Other";
import { Service } from "../../../Service";
import { CompetitionConfirmation } from "../../Components/Modal";
import { AuthContext, I18n } from "../../../Navigator/router";

export default function CompetitionList() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // useState variables
    const [apiLoading, setApiLoading] = useState(true);
    const [competitionData, setCompetitionData] = useState([]);
    const [confirmModalVisible, setConfirmModalVisible] = useState(false);
    const [confirmationStatus, setConfirmationStatus] = useState(false);
    const [enrollId, setEnrollId] = useState(null);

    // initial get data
    useEffect(() => {
        _getCompetitionsData();
    }, []);

    // function handle confirmation modal
    function _handleModal(data) {
        setEnrollId(data.competition_id);
        setConfirmModalVisible(true);
    }

    // function handle confirm
    function _handleConfirm() {
        _handleEnroll();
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
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            };
            setApiLoading(false);
        } catch (err) {
            console.log(api, 'catch error |', err);
            setApiLoading(false);
        }
    }


    // API Function- get notification list data
    const _handleEnroll = async () => {
        let get = false;
        let api = "competition/enroll";
        let params = {
            competition_id: enrollId
        };
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response), params);
            if (response.status_code == 200) {
                setConfirmationStatus(true);
                setConfirmModalVisible(true);
                _getCompetitionsData();
                setApiLoading(true);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            };
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
            edges={['top']}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={I18n.t('competitions')} back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue]}>
                    <View style={[Styles.height40]} />
                </View>

                {/* notification data */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop16, Styles.marginTopMinus32]}>
                    {
                        (apiLoading) ?
                            // page loader
                            <ActivityIndicators />
                            :
                            <View style={[Styles.flexOne]}>
                                <FlatList data={competitionData}
                                    vertical={true}
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    ListEmptyComponent={() => (<EmptyList description={I18n.t('no_competition_data_found')} />)}
                                    renderItem={({ item, index }) => { 
                                        return (
                                            <CompetitionCard data={item}
                                                onSelect={() => { _handleModal(item) }} />
                                        )
                                    }} />
                            </View>
                    }
                </View>
            </ScrollView>

            {/* confirmation modal */}
            {
                (confirmModalVisible == true) && (
                    <CompetitionConfirmation show={confirmModalVisible}
                        type={(!confirmationStatus ? 1 : 2)}
                        onConfirm={_handleConfirm}
                        onBack={_handleBack} />
                )
            }
        </SafeAreaView>
    )
}