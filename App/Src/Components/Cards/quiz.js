/**
 * File :quiz.js
 * Description: Quiz card component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React, { memo, useState, useEffect } from 'react';
import { View, Text, ImageBackground, Image } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../Button';
import { Chip } from '../Other';

export default memo(QuizCard);
function QuizCard(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    return (
        <ImageBackground source={require('../../../Assets/images/quiz-bg.png')}
            style={[Styles.fullWidth]}      // TODO: remove the background-color and tint-color once we get the background image properly from the api
            imageStyle={[Styles.borderRadius16, { backgroundColor: COLORS.FLORAL_WHITE, tintColor: COLORS.BLEACH_WHITE }]}>
            <View style={[Styles.padding16]}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom20]}>
                    <Chip type={5}
                        item={data.quiz_type}
                        isDisabled={true} />

                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <Image source={require('../../../Assets/images/lit.png')}
                            style={[Styles.heightWidth16]}
                            resizeMode={'contain'} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen]}>
                            {data.points}{' '}
                        </Text>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                            points
                        </Text>

                        <Icon name={'timer'}
                            size={CONSTANTS.Width16}
                            color={COLORS.DARK_JUNGLE_GREEN}
                            style={[Styles.marginLeft8]} />
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                            {' '}{data.duration_in_text}
                        </Text>
                    </View>
                </View>

                {/* heading */}
                <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                    {data.title}: <Text style={[Styles.notoSansRegular]}>{data.subtitle}</Text>
                </Text>

                <View style={[Styles.marginTop4, Styles.marginBottom12, Styles.height34]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDavyGrey]}
                        numberOfLines={2}>
                        {data.quiz_description}
                    </Text>
                </View>

                <PrimaryButton type={2}
                    label={'Play now'}
                    loading={false}
                    onPress={() => props.onPlay(data.quiz_id)} />
            </View>
        </ImageBackground>
    )
}