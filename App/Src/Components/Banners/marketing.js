/*
 *   File : marketing.js
 *   Author URI : https://evoqins.com
 *   Description : marketing banner component
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useEffect, useState, memo } from "react";
import { TouchableOpacity, Image } from 'react-native'

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";

export default memo(MarketingBanner);
function MarketingBanner(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    // initial set data
    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    // handle banner onPress
    function _handleOnPress(data) {
        props.onPress(data);
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.width328, Styles.height138]}
            disabled={data.type == "GENERAL" && data.redirection_url == null}
            onPress={() => { _handleOnPress(data) }}>
            <Image source={{ uri: data.banner_img }}
                resizeMode={'contain'}
                style={[Styles.width328, Styles.fullHeight]} />
        </TouchableOpacity>
    )
}