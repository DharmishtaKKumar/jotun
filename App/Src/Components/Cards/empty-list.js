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
import { CONSTANTS, COLORS, Styles } from '../../../Theme';

export default function EmptyList(props) {

    // useState variables
    const [image, setImage] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');


    useEffect(() => {
        switch (props.type) {
            case 1:
                setImage(require('../../../Assets/images/no-rewards.png'));
                setTitle('No rewards found');
                setDescription('Stay tuned for upcoming quizzes and new courses where new rewards might be waiting.');
                break;
            case 2:
                setImage(require('../../../Assets/images/no-history.png'));
                setTitle('There are no history to show');
                setDescription('History will appear only when you redeem your rewards');
                break;
            case 3:
                setImage(require('../../../Assets/images/no-favorite.png'));
                setTitle('No favorites');
                setDescription('You can add an item to your favorites by clicking star icon');
                break;
            case 4:
                setImage(require('../../../Assets/images/no-data.png'));
                setTitle('No data found');
                setDescription('It seems there is no data available for this section at the moment. Please try again later or check back after some time.');
                break;
            case 5:
                setImage(require('../../../Assets/images/no-sales.png'));
                setTitle('No data found');
                setDescription(`We're sorry, but it seems like you haven't earned any points yet. Keep exploring and engaging with our platform to start earning rewards!`);
                break;
            case 6:
                setImage(require('../../../Assets/images/no-point.png'));
                setTitle(`Let's get you on the path to rewards.`);
                setDescription(`We're sorry, but it seems like you haven't earned any points yet. Keep exploring and engaging with our platform to start earning rewards!`);
                break;
            case 7:
                setImage(require('../../../Assets/images/no-news.png'));
                setTitle(`There are no news`);
                setDescription(`Update your preferences to receive news tailored to your interests.`);
                break;
            case 8:
                setImage(require('../../../Assets/images/no-notification.png'));
                setTitle(`There are no notifications`);
                setDescription(`Notifications will pop up here when there's something you need to know.`);
                break;
            default:
                setImage(require('../../../Assets/images/no-sales.png'));
                setTitle('No data found');
                setDescription((props.description) ? props.description : 'No store found.');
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
            </Text>
        </View>
    )
}