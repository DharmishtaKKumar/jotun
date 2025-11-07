/*
 *   File : datepicker.js
 *   Author URI : https://evoqins.com
 *   Description : custom datepicker component
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, I18nManager } from "react-native";


// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomCalender } from "../Modal";

export default function DatePicker(props) {

    // useState variables
    const [calendarVisible, setCalendarVisible] = useState(false);
    const [maxDate, setMaxDate] = useState(props.maxDate);
    const [minDate, setMinDate] = useState(props.minDate);
    const [selectedDate, setSelectedDate] = useState(null);

    useEffect(() => {
        if (props.maxDate) {
            setMaxDate(props.maxDate);
        } else {
            let today = new Date();
            let year = today.getFullYear();
            let month = today.getMonth();
            let day = today.getDate() - 1;
            let max_date = new Date(year, month, day);
            setMaxDate(max_date);
        }
        if (props.minDate) {
            setMinDate(props.minDate);
        }

    }, [props.maxDate, props.minDate]);

    useEffect(() => {
        setSelectedDate(props.value);
    }, [props.value]);

    const _openCalendar = () => {
        setCalendarVisible(true);
    }

    const _closeCalendar = () => {
        setCalendarVisible(false);
    }

    const _confirmDate = (data) => {
        props.onConfirm(data);
        setCalendarVisible(false);
    }

    let { label, error } = { ...props };

    return (
        <View>
            {/* label */}
            {
                (label != undefined) &&
                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.paddingBottom8]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {label}
                </Text>
            }
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _openCalendar(true)}>
                <View style={[I18nManager.isRTL ? [Styles.rowReverse] : [Styles.row], Styles.height48, Styles.spaceBetween, Styles.alignItemsCenter, Styles.borderWidth3, Styles.borderRadius8, Styles.borderColorDarkGray, Styles.paddingHorizontal16]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen, selectedDate ? Styles.colorDarkJungleGreen : Styles.colorBoulder]}>
                        {selectedDate ? selectedDate : 'DD - MM - YYYY'}
                    </Text>
                    <Icon name={'calendar'}
                        size={CONSTANTS.Width16}
                        color={COLORS.BALTIC_SEA} />
                </View>
            </TouchableOpacity>

            {/* error */}
            {props.hideError ?
                null :
                <View style={[Styles.height20, Styles.marginTop4,Styles.marginBottom16]}>
                    {
                        (error != undefined && error.length != 0) &&
                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                         {/* danger icon */}
                            <Icon name={'danger'}
                                size={CONSTANTS.Width16}
                                color={COLORS.LOGO_RED} />
                                
                            {/* error message */}
                            <Text style={[Styles.flexOne,Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorLogoRed,Styles.marginTop4,Styles.marginLeft4]}
                                numberOfLines={1}>
                                {error}
                            </Text>
                        </View>
                    }
                </View>
            }
            {/* calendar modal */}
            {
                calendarVisible == true &&
                <CustomCalender show={calendarVisible}
                    dateSelected={selectedDate}
                    selectedType={props.type}
                    initialDate={(props.switchInitialDate === true) ? minDate : maxDate}   // to show 18 years ago
                    maxDate={maxDate}   // to avoid selecting under 18 years
                    minDate={minDate}
                    onClose={_closeCalendar}
                    onConfirm={_confirmDate} />
            }
        </View>
    )
}