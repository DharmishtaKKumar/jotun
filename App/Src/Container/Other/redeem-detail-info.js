/**
 * File : redeem-detail-info.js
 * Description: redeem detail info screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context,react-native-toast-message
 * Version: 1.1
 */

import React, {useEffect, useState, useContext} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  Linking,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import RenderHTML from 'react-native-render-html';

// manual imports
import {COLORS, CONSTANTS, Styles} from '../../../Theme';
import {Statusbar} from '../../Components/StatusBar';
import {CustomNavigation} from '../../Components/Other';
import {RedeemSuccessModal} from '../../Components/Modal';
import {Service} from '../../../Service';
import {AuthContext, I18n} from '../../../Navigator/router';
import {PrimaryButton} from '../../Components/Button';
import {Clipboard} from 'react-native';

export default function RedeemDetailInfo(props) {
  // useSafeAreaInsets variable
  const insets = useSafeAreaInsets();

  // useContext variable
  const {signOut} = useContext(AuthContext);

  // navigation variable
  const navigation = useNavigation();

  // useState variables
  const [screenLoading, setScreenLoading] = useState(true);
  const [apiLoading, setApiLoading] = useState(false);
  const [redeemSuccessModalVisible, setRedeemSuccessModalVisible] =
    useState(false);
  const [giftDetail, setDetail] = useState({});

  useEffect(() => {
    _giftDetail();
  }, []);

  //Function to handle the primary button
  const _handleRedeemButton = () => {
    setRedeemSuccessModalVisible(true);
  };

  // Function - close redeem modal
  function _closeRedeemModal() {
    setRedeemSuccessModalVisible(false);
    navigation.popToTop();
  }

  const system_fonts = [
    'PlayfairDisplay-Regular',
    'PlayfairDisplay-Medium',
    'PlayfairDisplay-SemiBold',
    'PlayfairDisplay-Bold',
    'NotoSans-Regular',
    'NotoSans-Medium',
  ];

  const tagsStyles = {
    body: {
      color: COLORS.RAISIN_BLACK,
      fontFamily: 'NotoSans-Regular',
      fontSize: CONSTANTS.Width12,
      lineHeight: CONSTANTS.Width18,
    },
    p: {
      fontFamily: 'NotoSans-Regular',
      fontSize: CONSTANTS.Width12,
      lineHeight: CONSTANTS.Width18,
      color: COLORS.RAISIN_BLACK,
      margin: 0,
      padding: 0,
      marginBottom: 6,
    },
    a: {
      fontFamily: 'NotoSans-Regular',
      color: COLORS.PRIMARY_COLOR,
      textDecorationLine: 'underline',
    },
    li: {
      fontFamily: 'NotoSans-Regular',
      fontSize: CONSTANTS.Width12,
      lineHeight: CONSTANTS.Width18,
      color: COLORS.RAISIN_BLACK,
      marginLeft: CONSTANTS.Width4,
      marginBottom: 6,
    },
    ul: {
      paddingLeft: CONSTANTS.Width16,
      marginTop: 0,
      marginBottom: 0,
    },
    ol: {
      paddingLeft: CONSTANTS.Width16,
      marginTop: 0,
      marginBottom: 0,
    },
  };

  // API Function - handle redeem
  async function _giftDetail() {
    console.log('props?.route?.params?.data_id:', props?.route?.params?.data_id)
    let get = false;
    let api = 'reward/ygg/purchased_coupons_detail';
            let token = null;
    let params = {
      id: Number(props?.route?.params?.data_id),
    };
    try {
      let response = await Service(get, api, params, token, true);
      console.log(api, 'response |', params, JSON.stringify(response));
      if (response.status_code == 200) {
        setDetail(response.data);
        setScreenLoading(false);
      } else if (response.status_code == 401) {
        signOut();
      } else {
        Toast.show({type: 'failure', text1: response.message});
        setTimeout(() => {
          navigation.goBack();
        }, 3000);
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setScreenLoading(false);
    }
  }

  const _copyCode = () => {
    Clipboard.setString(giftDetail?.code);
    Toast.show({type: 'success', text1: I18n.t('code_copied_to_clipboard')});
  };

  const _formatExpiry = value => {
    if (!value) return '';
    const d = new Date(value);
    if (isNaN(d.getTime())) return value;
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    return `${months[d.getMonth()]} ${d.getDate()},${d.getFullYear()}`;
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorNavyBlue]}
                       edges={['top']}
                       forceInset={CONSTANTS.forceInset}>
      {/* status bar */}
      <Statusbar barStyle={'light-content'} backgroundColor={'transparent'} />

      <CustomNavigation back_navigation={true} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        keyboardShouldPersistTaps={'always'}
        style={[Styles.fullHeight]}
        contentContainerStyle={[Styles.flexGrowOne]}
        overScrollMode={'never'}>
        <View
          style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
          <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
        </View>

        {screenLoading == true ? (
          <View
            style={[
              Styles.flexOne,
              Styles.center,
              Styles.backgroundColorWhite,
              Styles.borderTopLeftRadius32,
              Styles.borderTopRightRadius32,
            ]}>
            <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
          </View>
        ) : (
          <View
            style={[
              Styles.flexOne,
              Styles.backgroundColorWhite,
              Styles.borderTopLeftRadius32,
              Styles.borderTopRightRadius32,
              Styles.marginTopMinus32,
              Styles.padding16,
            ]}>
            {/* YOU GotaGift logo */}
            <View style={[Styles.marginBottom24]}>
              <Image
                source={require('../../../Assets/images/you_got_gift.png')}
                resizeMode="contain"
                style={[Styles.height34, Styles.Width48]}
              />
            </View>

            {/* Greeting */}
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight18,
                Styles.notoSansSemiBold,
                Styles.colorBlack,
                Styles.textAlignCenter,
                Styles.marginBottom6,
              ]}>
              {I18n.t('hey')} {giftDetail?.to_name}
            </Text>

            <Text
              style={[
                Styles.fontSize18,
                Styles.lineHeight24,
                Styles.playfairDisplayMedium,
                Styles.colorBlack,
                Styles.textAlignCenter,
                Styles.marginBottom20,
              ]}>
              You have received an eGift card from{' '}
              <Text style={[Styles.playfairDisplayBold]}>
                {giftDetail?.from_name}
              </Text>
            </Text>

            {/* Inner bordered card */}
            <View
              style={[
                Styles.borderRadius16,
                Styles.borderWidth1,
                Styles.backgroundColorSensationalWhite,
                Styles.bordercolorShinySilver,
                Styles.paddingHorizontal16,
                Styles.paddingVertical16,
              ]}>
              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.playfairDisplayRegular,
                  Styles.colorRaisinBlack,
                  Styles.textAlignCenter,
                ]}>
                {I18n.t('its_an_egift_card')}
              </Text>

              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.playfairDisplayBold,
                  Styles.colorBlack,
                  Styles.textAlignCenter,
                  Styles.marginBottom12,
                ]}>
                {giftDetail?.brand_name}
              </Text>
              <View
                style={[
                  Styles.backgroundColorWhite,
                  Styles.paddingVertical6,
                  Styles.borderRadius24,
                  Styles.marginBottom12,
                ]}>
                <Image
                  source={{uri: giftDetail?.logo}}
                  resizeMode="contain"
                  style={[Styles.heightWidth72, Styles.alignSelfCenter]}
                />
              </View>

              {giftDetail?.amount && (
                <Text
                  style={[
                    Styles.fontSize22,
                    Styles.lineHeight28,
                    Styles.playfairDisplayBold,
                    Styles.colorBlack,
                    Styles.textAlignCenter,
                  ]}>
                  {giftDetail?.currency ? `${giftDetail?.currency} ` : ''}
                  <Text style={[Styles.playfairDisplayBold]}>
                    {giftDetail?.amount}
                  </Text>
                </Text>
              )}
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight18,
                  Styles.notosansRegular,
                  Styles.colorBlack,
                  Styles.textAlignCenter,
                ]}>
                {I18n.t('valid_until')} {_formatExpiry(giftDetail?.expiry_date)}
              </Text>

              {!!giftDetail?.barcode_url && (
                <Image
                  source={{uri: giftDetail?.barcode_url}}
                  resizeMode="contain"
                  style={[
                    Styles.height56,
                    Styles.alignSelfCenter,
                    {width: '100%'},
                    Styles.marginBottom8,
                  ]}
                />
              )}

              <View
                style={[
                  Styles.row,
                  Styles.alignItemsCenter,
                  Styles.justifyCenter,
                  Styles.marginBottom16,
                  {position: 'relative'},
                ]}>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight18,
                    Styles.notoSansMedium,
                    Styles.colorBlack,
                    Styles.textAlignCenter,
                  ]}>
                  {giftDetail?.reference_id}
                </Text>
                <TouchableOpacity
                  activeOpacity={CONSTANTS.activeOpacity}
                  onPress={_copyCode}
                  style={{marginLeft: CONSTANTS.Width8}}>
                  <Icon
                    name={'copy'}
                    size={CONSTANTS.Width16}
                    color={COLORS.PRIMARY_COLOR}
                  />
                </TouchableOpacity>
              </View>

              {giftDetail?.redemption_url && (
                <View style={[Styles.alignItemsCenter, Styles.marginBottom12]}>
                  <>
                    <Image
                      source={{uri: giftDetail?.redemption_url}}
                      resizeMode="contain"
                      style={[
                        Styles.height16,
                        Styles.width16,
                        Styles.marginBottom4,
                      ]}
                    />

                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight18,
                        Styles.notoSansRegular,
                        Styles.colorRaisinBlack,
                        Styles.textAlignCenter,
                      ]}>
                        {I18n.t('redemption_url')}
                    </Text>
                  </>

                  <Text
                  onPress={() => Linking.openURL(giftDetail?.redemption_url)}
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight18,
                      Styles.notoSansRegular,
                      Styles.colorPrimary,
                      Styles.textAlignCenter,
                    ]}>
                    {giftDetail?.redemption_url}
                  </Text>
                </View>
              )}

              {!!giftDetail?.pin && (
                <View style={[Styles.alignItemsCenter]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight18,
                      Styles.notoSansRegular,
                      Styles.colorRaisinBlack,
                      Styles.textAlignCenter,
                    ]}>
                    PIN Code
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize16,
                      Styles.lineHeight20,
                      Styles.notoSansSemiBold,
                      Styles.colorBlack,
                      Styles.textAlignCenter,
                    ]}>
                    {giftDetail?.pin}
                  </Text>
                </View>
              )}
            </View>

            {/* Terms of use */}
            <View style={[Styles.marginTop24, Styles.marginBottom8]}>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.notoSansMedium,
                  Styles.colorBlack,
                ]}>
                {I18n.t('terms_of_use')}
              </Text>
            </View>

            {!!giftDetail?.redemption_instructions && (
              <View style={[Styles.marginBottom66]}>
              <RenderHTML
                contentWidth={CONSTANTS.Width328}
                source={{
                  html: `<html>${
                    giftDetail?.redemption_instructions || ''
                  }</html>`,
                }}
                tagsStyles={tagsStyles}
                systemFonts={system_fonts}
              />
              </View>
            )}
          </View>
        )}
      </ScrollView>
      {screenLoading == false && false && (
        <View
          style={[
            screenLoading == true
              ? Styles.backgroundColorPrimary
              : Styles.backgroundColorWhite,
            Styles.marginHorizolntal16,
            Styles.marginlBottom24,
          ]}>
          <View style={[Styles.marginHorizontal16, Styles.marginBottom24]}>
            <PrimaryButton
              type={1}
              label={I18n.t('redeem_now')}
              isDisabled={apiLoading}
              buttonStyle={[
                Styles.borderRadius4,
                {backgroundColor: COLORS.CHROME_YELLOW},
              ]}
              buttonTextStyle={[Styles.colorNavy]}
              onPress={_handleRedeemButton}
            />
          </View>
        </View>
      )}

      {redeemSuccessModalVisible == true && (
        <RedeemSuccessModal
          show={redeemSuccessModalVisible}
          loading={apiLoading}
          onClose={_closeRedeemModal}
        />
      )}
    </SafeAreaView>
  );
}
