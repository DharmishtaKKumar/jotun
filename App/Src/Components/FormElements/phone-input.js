/* 
    File: phone-input.js
    Description: Phone input component
    Author URI : https://evoqins.com
    Integration:NA
    Version:V1.1
*/

import React, { useState } from 'react';
import { View, TextInput, Text, Image, TouchableOpacity } from 'react-native';

// manual import
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { CountryModal } from '../Modal';


// country data

const COUNTRY_DATA = [
    {
        id: 1,
        country_name: 'Canada',
        flag_image: require('../../../Assets/images/canada.png')
    },
    {
        id: 2,
        country_name: 'Brazil',
        flag_image: require('../../../Assets/images/brazil.png')
    },
    {
        id: 3,
        country_name: 'United Kingdom',
        flag_image: require('../../../Assets/images/uk.png')
    },
    {
        id: 4,
        country_name: 'Germany',
        flag_image: require('../../../Assets/images/germany.png')
    },
    {
        id: 5,
        country_name: 'United Kingdom',
        flag_image: require('../../../Assets/images/uk.png')
    },
    {
        id: 6,
        country_name: 'United Kingdom',
        flag_image: require('../../../Assets/images/uk.png')
    },
]



export default function PhoneInput(props) {

    // useState variables
    const [showModal, setShowModal] = useState(false);

    // common props for text input
    let { id, label, value, placeholder, onChangeText, onSubmitEditing, editable, returnKeyType, keyboardType, onFocus = () => { }, onBlur = () => { }, selectionColor, error, focusId, inputRef } = { ...props };

    // handle close modal

    function _handleCloseModal() {
        setShowModal(false);
    }

    // handle show modal
    function _handleShowModal() {
        setShowModal(true);
    }

    return (
        <View>
            {/* text input label */}
            {(label) &&
                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.paddingBottom8]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {label}
                </Text>
            }

            {/* phone text input */}
            <View style={[Styles.row, Styles.alignItemsCenter, Styles.borderWidth2, Styles.borderRadius8, Styles.borderColorMercury, Styles.paddingHorizontal16]}>

                <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter, Styles.paddingRight16]}
                    onPress={_handleShowModal}>
                    {/* country flag */}
                    <View style={[Styles.width20, Styles.height15, Styles.paddingRight4]}>
                        <Image source={require('../../../Assets/images/canada.png')}
                            resizeMode={'contain'}
                            style={[Styles.fullHeight, Styles.fullWidth, Styles.borderColorBlue]} />
                    </View>
                    {/* country code */}
                    <Text style={[Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkBlack, Styles.paddingRight4]}>
                        +1
                    </Text>
                    <Icon name={'arrow'}
                        size={CONSTANTS.Width16}
                        color={COLORS.DARK_JUNGLE_GREEN}
                        style={Styles.transForm270} />
                </TouchableOpacity>

                <TextInput style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize16, Styles.colorDarkJungleGreen, Styles.paddingLeft8, Styles.alignItemsCenter, Styles.height52]}
                    placeholder={placeholder}
                    autoCorrect={false}
                    spellCheck={false}
                    value={value}
                    allowFontScaling={false}
                    editable={editable != undefined ? editable : true}
                    ref={inputRef}
                    returnKeyType={returnKeyType != undefined ? returnKeyType : 'done'}
                    keyboardType={keyboardType != undefined ? keyboardType : 'default'}
                    autoComplete='off'
                    autoCompleteType='off'
                    autoFocus={false}
                    maxLength={10}
                    selectionColor={COLORS.DARK_JUNGLE_GREEN}
                    placeholderTextColor={COLORS.DARK_JUNGLE_GREEN}
                    cursorColor={COLORS.DARK_JUNGLE_GREEN}
                    onFocus={() => onFocus(id)}
                    onBlur={onBlur()}
                    onChangeText={onChangeText}
                    onSubmitEditing={onSubmitEditing}
                />
            </View>

            {/* error */}
            {props.hideError ?
                null :
                <View style={[Styles.height24, Styles.marginTop4]}>
                    {
                        (error != undefined && error.length != 0) &&
                        <View>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight24, Styles.colorRed]}
                                numberOfLines={1}>
                                {'* '}{error}
                            </Text>
                        </View>
                    }
                </View>
            }

            {/* country modal */}
            {
                (showModal) &&
                <CountryModal
                    show={showModal}
                    data={COUNTRY_DATA}
                    selectedId={1}
                    onClose={_handleCloseModal} />
            }

        </View>
    )
}
