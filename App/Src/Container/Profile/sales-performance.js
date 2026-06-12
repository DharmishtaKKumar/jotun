/**
 * File : sales-performance.js
 * Description: sales performance screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version: 1.1
 */

import React, {useEffect, useState, useContext, Fragment} from 'react';
import {View, Text, ScrollView, FlatList} from 'react-native';
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';

// manual imports
import {COLORS, CONSTANTS, Styles} from '../../../Theme';
import {Statusbar} from '../../Components/StatusBar';
import {
  ActivityIndicators,
  CustomNavigation,
  Tab,
} from '../../Components/Other';
import {EmptyList, SalesPerformanceCard} from '../../Components/Cards';
import {Service} from '../../../Service';
import {AuthContext, I18n} from '../../../Navigator/router';
import {Store} from '../../../Store';
import {useSelector} from 'react-redux';
import {isOcrEnabled} from '../../../Helper/country';
import {TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {PreviewInvoiceModal} from '../../Components/Modal';
import COLOUR from '../../../Theme/colors';

export default function SalesPerformance(props) {
  const TAB_DATA = [
    {
      id: 1,
      title: 'Sales activity',
    },
    {
      id: 2,
      title: I18n.t('pending_invoices'),
    },
    {
      id: 3,
      title: 'Failed invoices',
    },
  ];

  // useSafeAreaInsets variable
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  // useContext variable
  const {signOut} = useContext(AuthContext);

  // re-render when the OCR capability list loads (drives the scan button)
  useSelector(state => state.Reducer.OCR_COUNTRIES);

  // useState variable
  const [salesData, setSalesData] = useState([]);
  const [pageLoading, setPageLoading] = useState(true);
  const [userData, setUserData] = useState(Store.getState().Reducer.USER_DATA);
  const [invoiceUrl, setInvoiceUrl] = useState('');
  const [showScannedDoc, setShowScannedDoc] = useState(false);
  const [salesPendingData, setSalesPendingData] = useState([]);
  const [selectedType, setSelectedType] = useState(1);
  const [pageNum, setPageNum] = useState(1);
  const [historyEndReached, setHistoryEndReached] = useState(false);
  const [footerLoader, setFooterLoader] = useState(false);
  const [salesFailedData, setSalesFailedData] = useState([]);

  // initial get data
  useEffect(() => {
    setPageLoading(true);
    if (selectedType == 2) {
      _getSalesPending();
    } else if (selectedType == 3) {
      _getSalesFailed();
    } else {
      _getSalesDetail();
    }
  }, [selectedType, pageNum]);

  // handle scan
  function _handleScan() {
    navigation.navigate('scan-invoice');
  }

  // Function - invoice details
  function _invoiceDetails(id) {
    {
      userData?.country_id != 3 &&
        navigation.navigate('scanned-invoice-details', {id: id});
    }
  }

  //Gunction to show invoice 
  function _showInvoice(data) {
    console.log('DATA :: ', data);
    setInvoiceUrl(data?.invoice_url ?? '');
    setShowScannedDoc(true);
  }

  //Function to handle the type
  const _handleType = type => {
    setPageNum(1);
    setHistoryEndReached(false);
    setSelectedType(type);
  };

  // Function - handling page numbers for history listing
  const _handlePagination = () => {
    if (!historyEndReached && !setPageLoading) {
      setPageLoading(true);
      setPageNum(pageNum + 1);

      setFooterLoader(true);
    }
  };

  // API Function - get sales detail data
  async function _getSalesDetail() {
    let get = true;
    let api = 'sales/get';
    let params = {
      page_num: pageNum,
      limit: 20,
    };
    try {
      let response = await Service(get, api, params);
      console.log(api, 'response |', JSON.stringify(response), params);

      if (response.status_code == 200) {
        setSalesData(response.data);
      } else if (response.status_code == 401) {
        signOut();
        setHistoryEndReached(false);
      } else {
        Toast.show({type: 'failure', text1: response.message});
        setHistoryEndReached(false);
      }
      setPageLoading(false);
      setFooterLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setPageLoading(false);
      setFooterLoader(false);
    }
  }

  // API Function - get sales detail data
  async function _getSalesPending() {
    let get = true;
    let api = 'sales/pending-invoices';
    let params = {
      page_num: pageNum,
      limit: 20,
    };
    try {
      let response = await Service(get, api, params);

      if (response.status_code == 200) {
        console.log(
          api,
          'response | ===========?',
          JSON.stringify(response.data),
        );
        setSalesPendingData(response.data.sale_activity);
      } else if (response.status_code == 401) {
        signOut();
        setHistoryEndReached(false);
      } else {
        Toast.show({type: 'failure', text1: response.message});
        setHistoryEndReached(false);
      }
      setPageLoading(false);

      setFooterLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setPageLoading(false);
      setFooterLoader(false);
    }
  }

  // API Function - get sales detail data
  async function _getSalesFailed() {
    let get = true;
    let api = 'sales/failed-invoices';
    let params = {
      page_num: pageNum,
      limit: 20,
    };
    try {
      let response = await Service(get, api, params);

      if (response.status_code == 200) {
        console.log(
          api,
          'response | ===========?',
          JSON.stringify(response),
          params,
        );
        setSalesFailedData(response.data);
      } else if (response.status_code == 401) {
        signOut();
        setHistoryEndReached(false);
      } else {
        Toast.show({type: 'failure', text1: response.message});
        setHistoryEndReached(false);
      }
      setPageLoading(false);

      setFooterLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setPageLoading(false);
      setFooterLoader(false);
    }
  }
  return (
    <SafeAreaView
      style={[
        Styles.flexOne,
        Styles.backgroundColorNavyBlue,
        {paddingBottom: -insets.bottom},
      ]}
      forceInset={CONSTANTS.forceInset}>
      {/* status bar */}
      <Statusbar barStyle={'light-content'} backgroundColor={'transparent'} />

      {/* header tab */}
      {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
      <CustomNavigation
        title={I18n.t('sales_performance')}
        back_navigation={true}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        keyboardShouldPersistTaps={'always'}
        // style={[Styles.fullHeight]}
        // contentContainerStyle={[Styles.flexGrowOne]}
                 style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
                        contentContainerStyle={[Styles.flexGrowOne]}
        overScrollMode={'never'}>
        <View
          style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
          <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
        </View>

        <View
          style={[
            Styles.flexOne,
            Styles.backgroundColorWhite,
            Styles.borderTopLeftRadius32,
            Styles.borderTopRightRadius32,
            Styles.marginTopMinus32,
            Styles.paddingHorizontal16,
            Styles.paddingVertical24,
          ]}>
          {/* {userData?.country_id != 3 && ( */}
            <View style={[Styles.rowCenter, Styles.marginBottom24]}>
              {TAB_DATA.map((item, index) => {
                let is_selected = item.id == selectedType;
                return (
                  <TouchableOpacity
                    key={index}
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleType(item.id)}
                    style={[
                      Styles.padding8,
                      Styles.borderRadius4,
                      Styles.marginRight8,
                      is_selected
                        ? [{backgroundColor: '#EDBE46'}]
                        : {
                            borderColor: 'rgba(134, 150, 187, 1)',
                            borderRadius: 8,
                            borderWidth: 1,
                          },
                    ]}>
                    <Text
                      style={[
                        Styles.notoSansSemiBold,
                        Styles.fontSize10,
                        Styles.lineHeight14,
                        Styles.colorDarkJungleGreen,
                      ]}>
                      {item.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          {/* )} */}

          {pageLoading ? (
            <ActivityIndicators />
          ) : selectedType == 1 ? (
            <Fragment>
              {/* sales performance */}
              <View style={[Styles.marginBottom24]}>
                <SalesPerformanceCard
                  data={salesData?.sale_summary}
                  label={I18n.t('sales_summary')}
                  label_size_difference={true}
                  type={2}
                />
              </View>

              <FlatList
                data={salesData?.sale_activity}
                bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item, index) => `key_${index}`}
                ItemSeparatorComponent={() => (
                  <View style={[Styles.marginBottom8]} />
                )}
                onEndReached={_handlePagination}
                ListHeaderComponent={() => (
                  <View style={[Styles.marginBottom16]}>
                    <Text
                      style={[
                        Styles.playfairDisplaySemiBold,
                        Styles.fontSize16,
                        Styles.lineHeight16,
                        Styles.colorDarkJungleGreen,
                      ]}>
                      {I18n.t('sales_activity')}
                    </Text>
                  </View>
                )}
                ListEmptyComponent={() => <EmptyList type={5} />}
                renderItem={({item, index}) => {
                  return (
                    <TouchableOpacity
                      activeOpacity={
                        userData?.country_id != 3
                          ? Styles.opacity0
                          : CONSTANTS.activeOpacity
                      }
                      onPress={() => _invoiceDetails(item?.ocr_id)}
                      style={[
                        Styles.borderWidth2,
                        Styles.borderColorMercury,
                        Styles.borderRadius16,
                        Styles.paddingVertical8,
                        Styles.paddingHorizontal14,
                      ]}>
                      <View style={[Styles.rowCenter]}>
                        <Text
                          style={[
                            Styles.notoSansRegular,
                            Styles.fontSize10,
                            Styles.lineHeight14,
                            Styles.colorDarkJungleGreen,
                          ]}>
                          {I18n.t('invoice_uploaded_on')}{' '}
                        </Text>
                        <Text
                          style={[
                            Styles.notoSansRegular,
                            Styles.fontSize10,
                            Styles.lineHeight14,
                            Styles.colorDarkJungleGreen,
                          ]}>
                          {item.date}
                        </Text>
                      </View>

                      <View style={[Styles.rowCenter, Styles.marginTop4]}>
                        {/* Painters visited */}
                        {userData?.country_id == 3 && (
                          <View style={[Styles.flexOne]}>
                            <Text
                              style={[
                                Styles.notoSansRegular,
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.colorDarkJungleGreen,
                              ]}>
                              {I18n.t('painters_visited')}
                            </Text>
                            <View style={[Styles.marginTop4]}>
                              <Text
                                style={[
                                  Styles.notoSansMedium,
                                  Styles.fontSize16,
                                  Styles.lineHeight22,
                                  Styles.colorDarkJungleGreen,
                                ]}>
                                {item.painters_visited}
                              </Text>
                            </View>
                          </View>
                        )}

                        {/* Sales done */}
                        <View style={[Styles.flexOne]}>
                          <Text
                            style={[
                              Styles.notoSansRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorDarkJungleGreen,
                            ]}>
                            {I18n.t('sales_done')}
                          </Text>
                          <View
                            style={[
                              Styles.marginTop4,
                              Styles.row,
                              Styles.alignItemsCenter,
                            ]}>
                            <Text
                              style={[
                                Styles.notoSansMedium,
                                Styles.fontSize16,
                                Styles.lineHeight22,
                                Styles.colorDarkJungleGreen,
                              ]}>
                              {item.sales_done}{' '}
                            </Text>
                            {/* <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                                ({userData?.country_id == 3 ? 'Units' : 'Ltrs'})
                                                            </Text> */}
                          </View>
                        </View>

                        {/* Premium sales */}
                        <View style={[Styles.flexOne]}>
                          <Text
                            style={[
                              Styles.notoSansRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorDarkJungleGreen,
                            ]}>
                            {I18n.t('premium_sales')}
                          </Text>
                          <View style={[Styles.marginTop4]}>
                            <Text
                              style={[
                                Styles.notoSansMedium,
                                Styles.fontSize16,
                                Styles.lineHeight22,
                                Styles.colorDarkJungleGreen,
                              ]}>
                              {item.premium_sale}
                            </Text>
                          </View>
                        </View>
                      </View>
                      {/* {userData?.country_id != 3 && ( */}
                        <TouchableOpacity
                          activeOpacity={CONSTANTS.activeOpacity}
                          key={index}
                          style={[Styles.paddingTop12]}
                          onPress={() => _showInvoice(item)}>
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.notoSansRegular,
                              Styles.colorPrimary,
                            ]}>
                            {I18n.t('view_scanned_invoice')}
                          </Text>
                        </TouchableOpacity>
                      {/* )} */}
                    </TouchableOpacity>
                  );
                }}
                ListFooterComponent={() => {
                  return (
                    <Fragment>
                      {footerLoader && (
                        <View
                          style={[Styles.marginTop16, Styles.marginBottom16]}>
                          <ActivityIndicators />
                        </View>
                      )}
                    </Fragment>
                  );
                }}
              />
            </Fragment>
          ) : selectedType == 2 ? (
            <>
              <FlatList
                data={salesPendingData}
                bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item, index) => `key_${index}`}
                ItemSeparatorComponent={() => (
                  <View style={[Styles.marginBottom8]} />
                )}
                onEndReached={_handlePagination}
                ListHeaderComponent={() => (
                  <View style={[Styles.marginBottom16]}>
                    <Text
                      style={[
                        Styles.playfairDisplaySemiBold,
                        Styles.fontSize16,
                        Styles.lineHeight16,
                        Styles.colorDarkJungleGreen,
                      ]}>
                      {I18n.t('pending_invoices')}
                    </Text>
                  </View>
                )}
                ListEmptyComponent={() => <EmptyList type={5} />}
                renderItem={({item, index}) => {
                  return (
                    <TouchableOpacity
                      disabled={true}
                      // onPress={() => _invoiceDetails(item?.ocr_id)}
                      style={[
                        Styles.borderWidth2,
                        Styles.borderColorMercury,
                        Styles.borderRadius16,
                        Styles.paddingVertical8,
                        Styles.paddingHorizontal14,
                      ]}>
                      <View style={[Styles.rowCenter]}>
                        <Text
                          style={[
                            Styles.notoSansRegular,
                            Styles.fontSize10,
                            Styles.lineHeight14,
                            Styles.colorDarkJungleGreen,
                          ]}>
                          {I18n.t('invoice_uploaded_on')}{' '}
                        </Text>
                        <Text
                          style={[
                            Styles.notoSansRegular,
                            Styles.fontSize10,
                            Styles.lineHeight14,
                            Styles.colorDarkJungleGreen,
                          ]}>
                          {item.date}
                        </Text>
                      </View>

                      <View style={[Styles.rowCenter, Styles.marginTop4]}>
                        {/* Painters visited */}
                        {userData?.country_id == 3 && (
                          <View style={[Styles.flexOne]}>
                            <Text
                              style={[
                                Styles.notoSansRegular,
                                Styles.fontSize12,
                                Styles.lineHeight16,
                                Styles.colorDarkJungleGreen,
                              ]}>
                              {I18n.t('painters_visited')}
                            </Text>
                            <View style={[Styles.marginTop4]}>
                              <Text
                                style={[
                                  Styles.notoSansMedium,
                                  Styles.fontSize16,
                                  Styles.lineHeight22,
                                  Styles.colorDarkJungleGreen,
                                ]}>
                                {item.painters_visited}
                              </Text>
                            </View>
                          </View>
                        )}

                        {/* Sales done */}
                        <View style={[Styles.flexOne]}>
                          <Text
                            style={[
                              Styles.notoSansRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorDarkJungleGreen,
                            ]}>
                            {I18n.t('sales_done')}
                          </Text>
                          <View
                            style={[
                              Styles.marginTop4,
                              Styles.row,
                              Styles.alignItemsCenter,
                            ]}>
                            <Text
                              style={[
                                Styles.notoSansMedium,
                                Styles.fontSize16,
                                Styles.lineHeight22,
                                Styles.colorDarkJungleGreen,
                              ]}>
                              {item.sales_done}{' '}
                            </Text>
                            {/* <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                                ({userData?.country_id == 3 ? 'Units' : 'Ltrs'})
                                                            </Text> */}
                          </View>
                        </View>

                        {/* Premium sales */}
                        <View style={[Styles.flexOne]}>
                          <Text
                            style={[
                              Styles.notoSansRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorDarkJungleGreen,
                            ]}>
                            {I18n.t('premium_sales')}
                          </Text>
                          <View style={[Styles.marginTop4]}>
                            <Text
                              style={[
                                Styles.notoSansMedium,
                                Styles.fontSize16,
                                Styles.lineHeight22,
                                Styles.colorDarkJungleGreen,
                              ]}>
                              {item.premium_sale}
                            </Text>
                          </View>
                        </View>
                      </View>
                      {/* {userData?.country_id != 3 && ( */}
                        <TouchableOpacity
                          activeOpacity={CONSTANTS.activeOpacity}
                          key={index}
                          style={[Styles.paddingTop12]}
                          onPress={() => _showInvoice(item)}>
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.notoSansRegular,
                              Styles.colorPrimary,
                            ]}>
                            {I18n.t('view_scanned_invoice')}
                          </Text>
                        </TouchableOpacity>
                      {/* )} */}
                    </TouchableOpacity>
                  );
                }}
                ListFooterComponent={() => {
                  return (
                    <Fragment>
                      {footerLoader && (
                        <View
                          style={[Styles.marginTop16, Styles.marginBottom16]}>
                          <ActivityIndicators />
                        </View>
                      )}
                    </Fragment>
                  );
                }}
              />
            </>
          ) : (
            <>
              <FlatList
                data={salesFailedData}
                bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item, index) => `key_${index}`}
                ItemSeparatorComponent={() => (
                  <View style={[Styles.marginBottom8]} />
                )}
                ListHeaderComponent={() => (
                  <View style={[Styles.marginBottom16]}>
                    <Text
                      style={[
                        Styles.playfairDisplaySemiBold,
                        Styles.fontSize16,
                        Styles.lineHeight16,
                        Styles.colorDarkJungleGreen,
                      ]}>
                      Sales Activity
                    </Text>
                  </View>
                )}
                ListEmptyComponent={() => <EmptyList type={5} />}
                renderItem={({item, index}) => {
                  return (
                    <TouchableOpacity
                      disabled={true}
                      style={[
                        Styles.borderWidth2,
                        Styles.borderColorMercury,
                        Styles.borderRadius16,
                        Styles.paddingVertical12,
                        Styles.paddingHorizontal14,
                      ]}>
                      <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                        <View style={[Styles.rowCenter]}>
                          <Text
                            style={[
                              Styles.notoSansRegular,
                              Styles.fontSize10,
                              Styles.lineHeight14,
                              Styles.colorDarkJungleGreen,
                            ]}>
                            Added on:{' '}
                          </Text>
                          <Text
                            style={[
                              Styles.notoSansRegular,
                              Styles.fontSize10,
                              Styles.lineHeight14,
                              Styles.colorDarkJungleGreen,
                            ]}>
                            {item?.upload_date}
                          </Text>
                        </View>

                        <View
                          style={[
                            Styles.backgroundColorLightLogoRed,
                            Styles.borderRadius24,
                            Styles.paddingVertical4,
                            Styles.paddingHorizontal8,
                          ]}>
                          <Text
                            style={[
                              Styles.notoSansRegular,
                              Styles.fontSize10,
                              Styles.lineHeight14,
                              Styles.colorCarminePink,
                            ]}>
                            Failed
                          </Text>
                        </View>
                      </View>

                      <View style={[Styles.marginTop8]}>
                        <Text
                          style={[
                            Styles.notoSansRegular,
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorDarkJungleGreen,
                          ]}>
                          Remarks
                        </Text>
                      </View>

                      <View style={[Styles.marginTop4]}>
                        <Text
                          style={[
                            Styles.notoSansMedium,
                            Styles.fontSize16,
                            Styles.lineHeight22,
                            Styles.colorDarkJungleGreen,
                          ]}>
                          {item.remarks}
                        </Text>
                      </View>

                      {/* {userData?.country_id != 3 && ( */}
                        <TouchableOpacity
                          activeOpacity={CONSTANTS.activeOpacity}
                          key={index}
                          style={[Styles.paddingTop12]}
                          onPress={() => _showInvoice(item)}>
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.notoSansRegular,
                              Styles.colorPrimary,
                              Styles.underLine,
                            ]}>
                            {I18n.t('view_scanned_invoice')}
                          </Text>
                        </TouchableOpacity>
                      {/* )} */}
                    </TouchableOpacity>
                  );
                }}
                onEndReached={_handlePagination}
                ListFooterComponent={() => {
                  return (
                    <Fragment>
                      {footerLoader && (
                        <View
                          style={[Styles.marginTop16, Styles.marginBottom16]}>
                          <ActivityIndicators />
                        </View>
                      )}
                    </Fragment>
                  );
                }}
              />
            </>
          )}
        </View>
      </ScrollView>
      <View style={[Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingVertical16]}>
        {isOcrEnabled(userData?.country_id) && (
          <TouchableOpacity
            activeOpacity={CONSTANTS.activeOpacity}
            style={[
              Styles.height48,
              Styles.borderRadius4,
              Styles.alignItemsCenter,
              Styles.row,
              Styles.backgroundColorLogoYellow,
              Styles.center,
            ]}
            onPress={() => _handleScan()}>
            <Icon
              name={'scan'}
              size={CONSTANTS.Width16}
              color={COLORS.PRIMARY_COLOR}
            />
            <View style={[Styles.marginLeft6]}>
              <Text
                style={[
                  Styles.colorPrimary,
                  Styles.notoSansMedium,
                  Styles.fontSize16,
                ]}>
                {I18n.t('scan_invoice')}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      </View>
      {showScannedDoc && (
        <PreviewInvoiceModal
          show={showScannedDoc}
          url={invoiceUrl}
          onClose={() => setShowScannedDoc(false)}
        />
      )}
    </SafeAreaView>
  );
}
