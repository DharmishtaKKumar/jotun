/* File : connectivity-error.js
 * Description : internet connection file
 *  Author URI : https://evoqins.com
 * Integrations :react-native-community/netinfo
 * Version : v1.1
*/

import React, { useState, useEffect, useContext } from "react";
import { View, Text, SafeAreaView, TouchableOpacity, ActivityIndicator, Image, BackHandler } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation, StackActions } from "@react-navigation/native";

// manual import
import { AuthContext } from "../../../Navigator/router";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Store } from "../../../Store";
import { PrimaryButton } from "../../Components/Button";

export default function ConnectivityError(props) {

    // navigation variable
    const navigation = useNavigation();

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

    // function _navigateToLogin() {
    //     navigation.popToTop();
    //     navigation.push('login');
    // }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            <View style={[Styles.flexOne, Styles.center]}>


                <Text style={[Styles.fontSize18, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack, Styles.textAlignCenter]}
                    numberOfLines={1}>
                    No Internet connection !
                </Text>



                <View style={[Styles.marginTop16, Styles.fullWidth, Styles.paddingHorizontal32]}>
                    {
                        (loading) ?
                            <ActivityIndicator color={COLORS.LOGO_BLUE} size={'small'} />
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
