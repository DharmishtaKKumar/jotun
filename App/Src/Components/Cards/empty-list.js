/**
 * File : empty-list.js
 * Description: empty list component
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useState, useEffect } from 'react';
import { View, Text, Image } from 'react-native';

// manual imports
import { Styles } from '../../../Theme';
import { I18n } from '../../../Navigator/router';

export default function EmptyList(props) {

    // useState variables
    const [image, setImage] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');


    useEffect(() => {
        switch (props.type) {
            case 1:
                setImage(require('../../../Assets/images/no-rewards.png'));
                setTitle(I18n.t('no_reward_found'));
                setDescription(I18n.t('stay_tuned_for_quizes_courses'));
                break;
            case 2:
                setImage(require('../../../Assets/images/no-history.png'));
                setTitle(I18n.t('no_history'));
                setDescription(I18n.t('history_appear_on_redeem'));
                break;
            case 3:
                setImage(require('../../../Assets/images/no-favorite.png'));
                setTitle(I18n.t('no_favorites'));
                setDescription(I18n.t('add_item_to_fav'));
                break;
            case 4:
                setImage(require('../../../Assets/images/no-data.png'));
                setTitle(I18n.t('no_data_found'));
                setDescription(I18n.t('no_data_available_desc'));
                break;
            case 5:
                setImage(require('../../../Assets/images/no-sales.png'));
                setTitle(I18n.t('no_data_found'));
                setDescription(I18n.t('no_points_desc'));
                break;
            case 6:
                setImage(require('../../../Assets/images/no-point.png'));
                setTitle(I18n.t('get_you_on_path_to_rewards'));
                setDescription(I18n.t('no_points_desc'));
                break;
            case 7:
                setImage(require('../../../Assets/images/no-news.png'));
                setTitle(I18n.t('there_are_no_news'));
                setDescription(I18n.t('update_preference'));
                break;
            case 8:
                setImage(require('../../../Assets/images/no-notification.png'));
                setTitle(I18n.t('no_notifications'));
                setDescription(I18n.t('no_notifications_desc'));
                break;
            default:
                setImage(require('../../../Assets/images/no-sales.png'));
                setTitle(I18n.t('no_data_found'));
                setDescription((props.description) ? props.description : null);
                break;
        }

    }, [props.data, props.type]);


    return (
        <View style={[Styles.center, Styles.marginTop32]}>
            <Image source={image}
                style={[Styles.heightWidth72]}
                resizeMode={'contain'} />

            <Text style={[Styles.playfairDisplayMedium, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.paddingTop16, Styles.textAlignCenter]}>
                {title}
            </Text>

            <Text style={[Styles.width296, Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorDavyGrey, Styles.marginTop32, Styles.textAlignCenter]}>
                {description} 
                <Text style={[Styles.width296, Styles.notoSansBold, Styles.fontSize12, Styles.lineHeight18, Styles.colorDavyGrey, Styles.marginTop32, Styles.textAlignCenter]}>
                {' '}{props?.searchValue}
                 </Text>
            </Text>
        </View>
    )
}