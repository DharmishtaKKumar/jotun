/**
 * File : auth-banner.js
 * Description: auth banner component for login flow
 * Author URI : https://evoqins.com
 * Integrations: react-native-gesture-handler,@react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import Reacts, { useState } from 'react';
import { View, Text, Image, ImageBackground, StatusBar, I18nManager } from 'react-native';

// manual import
import { CONSTANTS, Styles, COLORS } from '../../../Theme';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppLanguageModal } from '../Modal';

export default function AuthBanner(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    //manual imports
    const [appLangModal, setAppLangModal] = useState(false);

    // function handle goback
    function _handleGoBack() {
        navigation.goBack();
    }

    //Function to handle the languageModal
    const _handleOpenLangModal = () => {
        setAppLangModal(true);
    }

    //Function - to close the language modal
    const _handleCloseModal = () => {
        setAppLangModal(false);
    }

    return (
        <View>
            <ImageBackground
                source={require('../../../Assets/images/home-bg.png')}
                style={[Styles.fullWidth]} >

                <View style={{ height: insets.top }} />

                <View style={[Styles.padding16, Styles.marginBottom40]}>
                    <View style={[Styles.alignItemsCenter]}>

                        {/* back button */}
                        {
                            props.canGoBack != false && (
                                <View style={[Styles.position, Styles.top8, I18nManager.isRTL ? Styles.right0 : Styles.left0]}>
                                    <TouchableOpacity
                                        onPress={() => _handleGoBack()}>
                                        <Icon name={'arrow'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.WHITE}
                                            style={[I18nManager.isRTL && Styles.transForm180]} />
                                    </TouchableOpacity>
                                </View>
                            )
                        }

                        {/* logo */}
                        <View style={[Styles.justifyCenter, Styles.width127, Styles.height37]}>
                            <Image source={require('../../../Assets/images/logo.png')}
                                resizeMode={'contain'}
                                style={[Styles.fullHeight, Styles.fullWidth]} />
                        </View>

                        {
                            (props.appLang == true) &&
                            <View style={[Styles.position, Styles.borderRadius32, Styles.row, Styles.padding6, Styles.backgroundColorUCLAblueSolid, I18nManager.isRTL ? Styles.left0 : Styles.right0]}>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _handleOpenLangModal()}
                                    style={[Styles.rowCenter]}>
                                    <Icon name={'global'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.WHITE} />
                                    <Icon name={'arrow'}
                                        size={CONSTANTS.Width16}
                                        color={COLORS.WHITE}
                                        style={[Styles.transForm270, Styles.marginLeft6]} />
                                </TouchableOpacity>
                            </View>
                        }

                    </View>

                    {/* auth banner title */}
                    <Text style={[Styles.playfairDisplayBold, Styles.fontSize24, Styles.lineHeight36, Styles.colorWhite, Styles.paddingVertical12, Styles.marginTop86]}>
                        {props.bannerTitle}
                    </Text>
                </View>
            </ImageBackground>

            {
                (appLangModal) &&
                <AppLanguageModal show={appLangModal}
                    onClose={_handleCloseModal} />
            }
        </View>

    )
}
