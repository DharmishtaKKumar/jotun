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
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default memo(MarketingBanner);
function MarketingBanner(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.fullWidth, Styles.height138]}
            disabled={data.type == 2}>
            <Image source={data.image}
                resizeMode={'contain'}
                style={[Styles.fullWidth, Styles.fullHeight]} />
        </TouchableOpacity>
    )
}