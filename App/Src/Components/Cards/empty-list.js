/**
 * File : empty-list.js
 * Description: empty list component
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';

export default function EmptyList(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    return (
        <View>
            <Text style={[Styles.colorBlack, Styles.textAlignCenter]}>
                No data found
            </Text>
        </View>
    )
}