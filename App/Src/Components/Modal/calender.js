/*
 *   File : calendar.js
 *   Author URI : https://evoqins.com
 *   Description : Component for picking the date
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, memo } from "react";
import { View, Text, Modal, TouchableOpacity, I18nManager } from 'react-native'
import moment from "moment";

import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import CalendarPicker from '../../Plugins/CalendarPicker';
import { I18n } from "../../../Navigator/router";

export default memo(CustomCalender);
function CustomCalender(props) {

    // useRef variable
    const calendarRef = useRef();
    const firstRun = useRef(true);

    //useState variables
    const [dateSelected, setDateSelected] = useState('');
    const [maxDate, setMaxDate] = useState(props.maxDate);
    const [minDate, setMinDate] = useState(props.minDate);

    useEffect(() => {
        setMaxDate(props.maxDate);
        console.log('max date new ::=>',props.maxDate);
    }, [props.maxDate]);


    useEffect(() => {
        setMinDate(props.minDate);
        console.log('min data new ::=>',props.minDate);
    }, [props.minDate]);

    // programmatically selecting the date if the selected date is available
    useEffect(() => {
        var date = props.dateSelected;
        console.log(dateSelected)
        if (date != null && date?.length != 0) {
            console.log('date', date)
            var parts = date.split('-');
            var hours = new Date().getHours();
            var min = new Date().getMinutes();
            var sec = new Date().getSeconds();
            var calendarDate = new Date(parts[2], parts[1] - 1, parts[0], hours - 6, min - 30, sec);
            setDateSelected(calendarDate);
            calendarRef.current.handleOnPressDay(calendarDate);
        } else {
            firstRun.current = false;
        }
    }, [props.dateSelected]);

    // handling close
    const _onClose = () => {
        props.onClose();
    }

    // handling confirming the date
    const _onConfirm = () => {
        let data = {
            date: dateSelected,
            string: _getJsDate(dateSelected)
        }
        props.onConfirm(data);
    }

    // Function to convert date return in (y/m/d) format
    function _getJsDate(dt) {
        let formatDate = new Date(dt);
        let responseDate = moment(formatDate).format("DD-MM-YYYY");
        return responseDate;
    }

    // INLINE COMPONENT - previous and next button components
    const NavButtons = ({ type }) => {
        return (
            <View style={[Styles.padding8]}>
                <Icon name={'arrow'}
                    size={CONSTANTS.Width12}
                    color={COLORS.PRIMARY_COLOR}
                    style={[I18nManager.isRTL ? ([type == 2 && Styles.transForm180]) : (type == 1 && Styles.transForm180)]} />
            </View>
        )
    }

    // custom style for calendar dates
    const customDatesStyles = (date) => {
        return {
            textStyle: {
                fontFamily: 'NotoSans-Medium',
                color: COLORS.DARK_JUNGLE_GREEN,
                fontSize: CONSTANTS.Width12,
            }
        }
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={true}
            onRequestClose={() => _onClose()}>

            <View style={[Styles.flexOne, Styles.justifyCenter, Styles.paddingHorizontal10, Styles.backgroundColorBlur]}>
                <View style={[Styles.borderRadius16, Styles.padding16, Styles.backgroundColorWhite]}>

                    <CalendarPicker selectedStartDate={dateSelected}
                        maxDate={maxDate}
                        minDate={minDate}
                        initialDate={(dateSelected.length == 0) ? props.initialDate : dateSelected}
                        ref={calendarRef}
                        todayBackgroundColor='transparent'
                        weekdays={I18n.locale == 'ar' ? ['الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'] : undefined}
                        months={I18n.locale == 'ar' ? ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] : undefined}
                        fontScaling={false}
                        selectMonthTitle={I18n.locale == 'ar' ? 'Select Month in ' : undefined}
                        selectYearTitle={I18n.locale == 'ar' ? 'Select Year ' : undefined}
                        restrictMonthNavigation={false}
                        nextComponent={<NavButtons type={1} />}       // type 1 for next button
                        previousComponent={<NavButtons type={2} />}   // type 2 for previous button
                        width={CONSTANTS.Width328}
                        dayLabelsWrapper={{ borderColor: 'transparent' }}
                        textStyle={[Styles.notoSansRegular, Styles.fontSize14, Styles.colorDarkJungleGreen]}
                        todayTextStyle={[Styles.notoSansSemiBold, Styles.fontSize22, Styles.colorLogoRed]}
                        customDatesStyles={customDatesStyles}
                        dayShape={'square'}
                        selectedDayStyle={[Styles.backgroundColorPrimary, Styles.borderRadius8]}
                        selectedDayTextStyle={[Styles.poppinsMedium, Styles.colorWhite, Styles.fontSize12]}
                        onDateChange={(day) => {
                            if (firstRun.current == false) {
                                setDateSelected(new Date(day));
                            } else {
                                firstRun.current = false;
                            }
                        }} />

                    <View style={[Styles.alignItemsFlexEnd, Styles.marginTop16]}>
                        <View style={[Styles.rowCenter]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _onClose()}
                                disabled={false}
                                style={[Styles.paddingVertical8, Styles.paddingHorizontal16, Styles.borderRadius8, Styles.borderColorMercury, Styles.borderWidth2, Styles.marginRight16]}>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20,Styles.colorDarkJungleGreen]}>
                                    {I18n.t('cancel')}
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _onConfirm()}
                                disabled={dateSelected.length == 0}
                                style={[Styles.backgroundColorPrimary, Styles.paddingVertical8, Styles.paddingHorizontal16, Styles.borderRadius8]}>
                                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20,Styles.colorWhite]}>
                                    {I18n.t('confirm')}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    )
}