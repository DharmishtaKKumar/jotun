/* File : connectivity-error.js
 * Description : internet connection file
 *  Author URI : https://evoqins.com
 * Integrations :react-native-community/netinfo
 * Version : v1.1
*/

import React, { useState, useEffect, useContext } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, Image, BackHandler } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual import
import { AuthContext } from "../../../Navigator/router";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { Statusbar } from "../../Components/StatusBar";

export default function ConnectivityError(props) {

    // navigation variable
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    // context variable
    const { unlock, signOut } = useContext(AuthContext);

    // useState variable
    const [loading, setLoading] = useState(false);
    const [isNetwork, setIsNetwork] = useState(null);
    const [isAvailable, setIsAvailable] = useState(false);
    // const [type, setType] = useState(props.route.params.type);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            if (state.isInternetReachable) {
                console.log('state connected ::=>', state.isConnected);
                setIsNetwork(state.isConnected);
            }
        });
        return () => unsubscribe();

    }, [isAvailable]);

    useEffect(() => {
        if (isNetwork == true) {
            _handleNavigation();
        }
    }, [isNetwork]);

    useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            return true;
        });
        return () => backHandler.remove();
    }, []);

    // handle try again
    function _tryAgain() {
        setLoading(true);
        setIsAvailable(!isAvailable);
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

    // handle try again navigation 
    function _handleNavigation() {
        navigation.popToTop();
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>
            <View style={[Styles.flexOne, Styles.center]}>

                <Statusbar barStyle={'light-content'}
                    backgroundColor={COLORS.PRIMARY_COLOR} />

                <Text style={[Styles.fontSize18, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack, Styles.textAlignCenter]}
                    numberOfLines={1}>
                    No Internet connection !
                </Text>

                <View style={[Styles.marginTop16, Styles.fullWidth, Styles.paddingHorizontal32]}>
                    {
                        (loading) ?
                            <ActivityIndicator color={COLORS.PRIMARY_COLOR} size={'small'} />
                            :

                            <PrimaryButton type={1}
                                label={"Try again"}
                                disabled={loading}
                                onPress={_tryAgain} />
                    }

                </View>


            </View>
        </SafeAreaView >
    )
}
