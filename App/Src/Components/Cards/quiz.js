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
import { I18n } from '../../../Navigator/router';

export default memo(QuizCard);
function QuizCard(props) {
    // useState variables
    const [data, setData] = useState(props.data);
    const [quizStatus, setQuizStatus] = useState(props.progressStatus);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    useEffect(() => {
        setQuizStatus(props.progressStatus);
    }, [props.progressStatus]);

    return (
        <View style={[Styles.backgroundColorIsabelline, Styles.borderRadius16,]}>
            {
                (quizStatus == false) &&
                <View style={[Styles.backgroundColorTransparent, Styles.center, Styles.position, Styles.zeroZindex1, Styles.fullWidth, Styles.fullHeight, Styles.borderRadius16]}>
                    <Image source={require('../../../Assets/images/single_lock.png')}
                        resizeMode={'contain'}
                        style={[Styles.height16, Styles.Width16]} />

                    <Text style={[Styles.notoSansSemiBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorBlack, Styles.marginTop4]}>
                      {I18n.t('unlock_quiz_complete_course')}
                    </Text>

                </View>
            }
            <View style={[Styles.padding16]}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom20]}>
                    <View style={[Styles.padding8, Styles.borderRadius4, Styles.backgroundColorWhite]}>
                        <Text style={[Styles.fontSize10, Styles.lineHeight12, Styles.notoSansSemiBold, Styles.colorRaisinBlack]}>
                            {I18n.t('daily_quiz')}
                        </Text>
                    </View>

                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                        {/* <Image source={require('../../../Assets/images/lit.png')}
                            style={[Styles.heightWidth16]}
                            resizeMode={'contain'} /> */}
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                            {data?.points}{' '}
                        </Text>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                            {(data?.points == 1) ? I18n.t('point') : I18n.t('sc_points')}{' '}
                        </Text>
                        <Image source={require('../../../Assets/images/timer.png')}
                            resizeMode={'contain'}
                            style={[Styles.height12, Styles.width12]} />

                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                            {' '}{data?.duration_text}
                        </Text>
                    </View>

                </View>

                {/* heading */}
                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignLeft]}>
                    {data?.title}: <Text style={[Styles.playfairDisplayRegular]}>{data?.subtitle}</Text>
                </Text>

                <View style={[Styles.marginTop4, Styles.marginBottom12, Styles.height34]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDavyGrey, Styles.textAlignLeft]}
                        numberOfLines={2}>
                        {data?.description}
                    </Text>
                </View>

                <PrimaryButton type={2}
                    label={(data?.is_completed != true) ? I18n.t('play_now') : I18n.t('view_quiz')}
                    loading={false}
                    buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                    buttonTextStyle={[Styles.colorWhite]}
                    onPress={() => props.onPlay(data?.id)} />
            </View>
            {/* </ImageBackground> */}
        </View>
    )
}