
import { StyleSheet } from 'react-native';


import CONSTANTS from './constants';
import BASE from './base';

export default StyleSheet.create({
	container: {
		...BASE.flexOne,
		...BASE.backgroundColorWhite
	},
	flexOne: {
		...BASE.flexOne,
	},
	flexTwo: {
		...BASE.flexTwo,
	},
	flexThree: {
		...BASE.flexThree,
	},
	flexFive: {
		...BASE.flexFive,
	},
	flexSix: {
		...BASE.flexSix,
	},
	flexSeven: {
		...BASE.flexSeven,
	},
	flex30: {
		...BASE.flex30
	},
	flex40: {
		...BASE.flex40
	},
	flex45: {
		...BASE.flex45
	},
	flex48: {
		...BASE.flex48
	},
	flex50: {
		...BASE.flex50
	},
	flexGrowOne: {
		...BASE.flexGrowOne
	},
	zIndexTwo: {
		...BASE.zIndexTwo
	},
	row: {
		...BASE.row
	},
	rowReverse: {
		...BASE.rowReverse
	},
	rowCenter: {
		...BASE.row,
		...BASE.alignItemsCenter
	},
	column: {
		...BASE.column
	},
	flexWrap: {
		...BASE.flexWrap
	},
	alignItemsFlexEnd: {
		...BASE.alignItemsFlexEnd
	},

	positionAbsoluteBottom: {
		...BASE.positionAbsoluteBottom
	},

	fullWidth: {
		...BASE.fullWidth
	},
	fullWidth70: {
		...BASE.fullWidth70
	},
	fullWidth85: {
		...BASE.fullWidth85
	},
	fullHeight: {
		...BASE.fullHeight
	},
	fullHeight90: {
		...BASE.fullHeight90
	},

	spaceBetween: {
		...BASE.spaceBetween
	},
	width: {
		...BASE.width
	},
	justifyCenter: {
		...BASE.justifyCenter
	},
	spaceAround: {
		...BASE.spaceAround
	},
	alignItemsCenter: {
		...BASE.alignItemsCenter
	},
	alignItemsFlexStart: {
		...BASE.alignItemsFlexStart
	},
	alignContentStart: {
		...BASE.alignContentStart
	},
	alignContentCenter: {
		...BASE.alignContentCenter
	},
	textAlignCenter: {
		...BASE.textAlignCenter
	},
	textAlignRTL: {
		...BASE.textAlignRTL
	},
	textAlignFlexEnd: {
		...BASE.textAlignFlexEnd
	},
	textAlignRight: {
		...BASE.textAlignRight
	},
	textAlignLeft: {
		...BASE.textAlignLeft
	},
	textAlignVerticalCenter: {
		...BASE.textAlignVerticalCenter
	},
	alignSelfCenter: {
		...BASE.alignSelfCenter
	},
	alignSelfFlexStart: {
		...BASE.alignSelfFlexStart
	},
	alignSelfFlexEnd: {
		...BASE.alignSelfFlexEnd
	},
	justifyFlexEnd: {
		...BASE.justifyFlexEnd,
	},
	justifyFlexStart: {
		...BASE.justifyFlexStart
	},
	center: {
		...BASE.center
	},
	overFlow: {
		...BASE.overFlow
	},
	negativeZindex: {
		...BASE.negativeZindex
	},
	activeZIndex: {
		...BASE.activeZIndex
	},
	activeZIndex99: {
		...BASE.activeZIndex99
	},
	zeroZindex: {
		...BASE.zeroZindex
	},
	zeroZindex1: {
		...BASE.zeroZindex1
	},
	underLine: {
		...BASE.underLine
	},
	textUppercase: {
		...BASE.textUppercase
	},
	borderDash: {
		...BASE.borderDash
	},
	dottedBorder: {
		...BASE.dottedBorder
	},

	transForm180: {
		transform: [{ rotate: '180deg' }]
	},
	transForm90: {
		transform: [{ rotate: '90deg' }]
	},
	transForm270: {
		transform: [{ rotate: '270deg' }]
	},



	// position 
	position: {
		...BASE.position
	},

	// fonts
	// noto sans font family
	notoSansRegular: {
		...BASE.notoSansRegular
	},
	notoSansMedium: {
		...BASE.notoSansMedium
	},
	notoSansSemiBold: {
		...BASE.notoSansSemiBold
	},
	notoSansBold: {
		...BASE.notoSansBold
	},

	// play fair display font family
	playfairDisplayBold: {
		...BASE.playfairDisplayBold
	},
	playfairDisplaySemiBold: {
		...BASE.playfairDisplaySemiBold
	},
	playfairDisplayMedium: {
		...BASE.playfairDisplayMedium
	},
	playfairDisplayRegular: {
		...BASE.playfairDisplayRegular
	},


	// font weights
	fontWeight500: {
		...BASE.fontWeight500
	},

	// font size
	fontSize8: {
		...BASE.fontSize8
	},
	fontSize9: {
		...BASE.fontSize9
	},
	fontSize10: {
		...BASE.fontSize10
	},
	fontSize12: {
		...BASE.fontSize12
	},
	fontSize14: {
		...BASE.fontSize14
	},
	fontSize16: {
		...BASE.fontSize16
	},
	fontSize18: {
		...BASE.fontSize18
	},
	fontSize20: {
		...BASE.fontSize20
	},
	fontSize22: {
		...BASE.fontSize22
	},
	fontSize24: {
		...BASE.fontSize24
	},
	fontSize30: {
		...BASE.fontSize30
	},
	fontSize32: {
		...BASE.fontSize32
	},
	fontSize34: {
		...BASE.fontSize34
	},
	fontSize35: {
		...BASE.fontSize35
	},
	fontSize36: {
		...BASE.fontSize36
	},
	fontSize40: {
		...BASE.fontSize40
	},


	// line height
	lineHeight9: {
		...BASE.lineHeight9
	},
	lineHeight12: {
		...BASE.lineHeight12
	},
	lineHeight14: {
		...BASE.lineHeight14
	},
	lineHeight15: {
		...BASE.lineHeight15
	},
	lineHeight16: {
		...BASE.lineHeight16
	},
	lineHeight18: {
		...BASE.lineHeight18
	},
	lineHeight17: {
		...BASE.lineHeight17
	},
	lineHeight19: {
		...BASE.lineHeight19
	},
	lineHeight20: {
		...BASE.lineHeight20
	},
	lineHeight21: {
		...BASE.lineHeight21
	},
	lineHeight22: {
		...BASE.lineHeight22
	},
	lineHeight24: {
		...BASE.lineHeight24
	},
	lineHeight25: {
		...BASE.lineHeight25
	},
	lineHeight26: {
		...BASE.lineHeight26
	},
	lineHeight28: {
		...BASE.lineHeight28
	},
	lineHeight29: {
		...BASE.lineHeight29
	},
	lineHeight30: {
		...BASE.lineHeight30
	},
	lineHeight32: {
		...BASE.lineHeight32
	},
	lineHeight33: {
		...BASE.lineHeight33
	},
	lineHeight36: {
		...BASE.lineHeight36
	},
	lineHeight38: {
		...BASE.lineHeight38
	},
	lineHeight40: {
		...BASE.lineHeight40
	},
	lineHeight48: {
		...BASE.lineHeight48
	},
	lineHeight52: {
		...BASE.lineHeight52
	},
	lineHeight56: {
		...BASE.lineHeight56
	},

	// border width
	borderWidth2: {
		...BASE.borderWidth2
	},
	borderWidth3: {
		...BASE.borderWidth3
	},
	borderWidth4: {
		...BASE.borderWidth4
	},
	borderWidth1: {
		...BASE.borderWidth1
	},



	// border bottom width
	borderBottomWidth1: {
		...BASE.borderBottomWidth1
	},
	borderBottomWidth2: {
		...BASE.borderBottomWidth2
	},
	borderRightWidth1: {
		...BASE.borderRightWidth1
	},
	borderLeft1: {
		...BASE.borderLeft1
	},
	borderLeft2: {
		...BASE.borderLeft2
	},
	borderLeft4: {
		...BASE.borderLeft4
	},
	borderRight1: {
		...BASE.borderRight1
	},
	borderRight2: {
		...BASE.borderRight2
	},
	borderRightColorTopaz: {
		...BASE.borderRightColorTopaz
	},
	borderTopWidth2: {
		...BASE.borderTopWidth2
	},
	borderTopWidth1: {
		...BASE.borderTopWidth1
	},

	// border Color
	borderLeftColorGreen: {
		...BASE.borderLeftColorGreen,
	},
	borderLeftColorRed: {
		...BASE.borderLeftColorRed,
	},
	borderRightColorRed: {
		...BASE.borderRightColorRed,
	},
	borderColorGrey: {
		...BASE.borderColorGrey
	},
	borderColorWhite: {
		...BASE.borderColorWhite
	},
	borderColorLightGrey: {
		...BASE.borderColorLightGrey
	},
	borderColorLiteLightGrey: {
		...BASE.borderColorLiteLightGrey
	},
	borderColorLightViolet: {
		...BASE.borderColorLightViolet
	},
	borderColorElectricViolet: {
		...BASE.borderColorElectricViolet
	},
	borderColorHaiti: {
		...BASE.borderColorHaiti
	},
	borderColorDarkGreen: {
		...BASE.borderColorDarkGreen
	},
	borderColorBlur: {
		...BASE.borderColorBlur
	},
	borderColorIsabelline: {
		...BASE.borderColorIsabelline
	},
	bordercolorShinySilver:{
		...BASE.bordercolorShinySilver
	},
	borderBottomColorTopaz: {
		...BASE.borderBottomColorTopaz
	},
	borderBottomColorLiteGrey: {
		...BASE.borderBottomColorLiteGrey
	},
	borderBottomColorGrey: {
		...BASE.borderBottomColorGrey
	},
	borderTopColorTopaz: {
		...BASE.borderTopColorTopaz
	},
	borderColorSpringGreen: {
		...BASE.borderColorSpringGreen
	},
	borderColorBlueViolet: {
		...BASE.borderColorBlueViolet
	},
	borderColorPrimary: {
		...BASE.borderColorPrimary
	},
	borderColorBlue: {
		...BASE.borderColorBlue
	},
	borderColorStockholm: {
		...BASE.borderColorStockholm
	},
	borderChromeYellow: {
		...BASE.borderChromeYellow
	},
	borderColorCultured: {
		...BASE.borderColorCultured
	},
	borderColorGainsBoro: {
		...BASE.borderColorGainsBoro
	},
	borderColorDarkPastelBlue: {
		...BASE.borderColorDarkPastelBlue
	},
	borderColorPalePeach: {
		...BASE.borderColorPalePeach
	},
	borderColorTealishBlue: {
		...BASE.borderColorTealishBlue
	},
	borderColorLogoYellow: {
		...BASE.borderColorLogoYellow
	},
	borderColorLogoRed: {
		...BASE.borderColorLogoRed
	},

	// letter spacing
	letterSpacingNormal: {
		...BASE.letterSpacing
	},
	letterSpacing: {
		...BASE.letterSpacing
	},
	letterSpacingMinus2: {
		...BASE.letterSpacingMinus2
	},

	// color

	colorWhite: {
		...BASE.colorWhite
	},
	colorTealishBlue: {
		...BASE.colorTealishBlue
	},
	colorGreyNickel: {
		...BASE.colorGreyNickel
	},
	colorLogoRed: {
		...BASE.colorLogoRed
	},
	colorLogoYellow: {
		...BASE.colorLogoYellow
	},
	colorDarkGrey: {
		...BASE.colorDarkGrey
	},
	colorDarkJungleGreen: {
		...BASE.colorDarkJungleGreen
	},
	colorDarkLiverLight: {
		...BASE.colorDarkLiverLight
	},
	colorDarkBlack: {
		...BASE.colorDarkBlack
	},
		colorSilverCoin: {
		...BASE.colorSilverCoin
	},
	colorDavyGrey: {
		...BASE.colorDavyGrey
	},
	colorDavyGrey: {
		...BASE.colorDavyGrey
	},
	colorGrey: {
		...BASE.colorGrey
	},
	colorPlatinum: {
		...BASE.colorPlatinum
	},
	colorPrimary: {
		...BASE.colorPrimary
	},
	colorGreyGoose: {
		...BASE.colorGreyGoose
	},
	colorPorcelain: {
		...BASE.colorPorcelain
	},
	colorChromeYellow: {
		...BASE.colorChromeYellow
	},
	colorBoulder: {
		...BASE.colorBoulder
	},
	colorBlackCow: {
		...BASE.colorBlackCow
	},
	colorRaisinBlack: {
		...BASE.colorRaisinBlack
	},
	colorSpanishYellow: {
		...BASE.spanishYellow
	},
	colorMirage: {
		...BASE.colorMirage
	},
	colorIridium: {
		...BASE.colorIridium
	},
	colorPurplyBlue: {
		...BASE.colorPurplyBlue
	},
	colorNavy: {
		...BASE.colorNavy
	},
	colorCarminePink: {
		...BASE.colorCarminePink
	},
	colorBlack: {
		...BASE.colorBlack
	},
	colorOnyx: {
		...BASE.colorOnyx
	},
	colorThunder: {
		...BASE.colorThunder
	},
	colorDarkLiver: {
		...BASE.colorDarkLiver
	},
	colorDune: {
		...BASE.colorDune
	},
	colorMirage: {
		...BASE.colorMirage
	},

	// background Color
	backgroundColorPrimary: {
		...BASE.backgroundColorPrimary
	},
	backgroundColorSpanishYellow: {
		...BASE.backgroundColorSpanishYellow
	},
	backgroundColorCromeYellow: {
		...BASE.backgroundColorCromeYellow
	}, backgroundColorMaximumYellowreD: {
		...BASE.backgroundColorMaximumYellowRed
	},
	backgroundColorBlack: {
		...BASE.backgroundColorBlack
	},
	backgroundColorPorcelain: {
		...BASE.backgroundColorPorcelain
	},
	backgroundColorIsabelline: {
		...BASE.backgroundColorIsabelline
	},
	backgroundColorWhite: {
		...BASE.backgroundColorWhite
	},
	backgroundColorMaastrichtBlue: {
		...BASE.backgroundColorMaastrichtBlue
	},
	backgroundColorCultured: {
		...BASE.backgroundColorCultured
	},
	backgroundColorUCLAblueSolid: {
		...BASE.backgroundColorUCLAblueSolid
	},
	backgroundColorWhite40: {
		...BASE.backgroundColorWhite40
	},
	backgroundColorLightLogoRed: {
		...BASE.backgroundColorLightLogoRed
	},
	backgroundColorLogoRed: {
		...BASE.backgroundColorLogoRed
	},
	backgroundColorCyanBlue: {
		...BASE.backgroundColorCyanBlue
	},
	backgroundColorBlur: {
		...BASE.backgroundColorBlur
	},
	backgroundColorMercury: {
		...BASE.backgroundColorMercury
	},
	backgroundColorBlueChalk: {
		...BASE.backgroundColorBlueChalk
	},
	backgroundColorDavyGrey: {
		...BASE.backgroundColorDavyGrey
	},
	backgroundColorSilverCoin: {
		...BASE.backgroundColorSilverCoin
	},
	backgroundColorNavyBlue: {
		...BASE.backgroundColorNavyBlue
	},
	backgroundColorSensationalWhite:{
		...BASE.backgroundColorSensationalWhite
	},
	backgroundColorNavy: {
		...BASE.backgroundColorNavy
	},
	backgroundColorGhost: {
		...BASE.backgroundColorGhost
	},
	backgroundColorGrey: {
		...BASE.backgroundColorGrey
	},
	backgroundColorPeriwinkleGrey: {
		...BASE.backgroundColorPeriwinkleGrey
	},
	backgroundColorSoftPeach: {
		...BASE.backgroundColorSoftPeach
	},
	backgroundColorPearl: {
		...BASE.backgroundColorPearl
	},
	backgroundColorPalePeach: {
		...BASE.backgroundColorPalePeach
	},
	backgroundColorDustStorm: {
		...BASE.backgroundColorDustStorm
	},
	backgroundColorLogoYellow: {
		...BASE.backgroundColorLogoYellow
	},
	backgroundColorBananaMania: {
		...BASE.backgroundColorBananaMania
	},
	backgroundColorLightCream: {
		...BASE.backgroundColorLightCream
	},
	backgroundColorEggSour: {
		...BASE.backgroundColorEggSour
	},
	backgroundColorBlueZodiac: {
		...BASE.backgroundColorBlueZodiac
	},
	backgroundColorLavenderMist: {
		...BASE.backgroundColorLavenderMist
	},
	backgroundColorTitanWhite: {
		...BASE.backgroundColorTitanWhite
	},
	backgroundColorGulfBlue: {
		...BASE.backgroundColorGulfBlue
	},
	backgroundColorDune: {
		...BASE.backgroundColorDune
	},
	backgroundColorLinkWater: {
		...BASE.backgroundColorLinkWater
	},
	backgroundColorCloudBurst: {
		...BASE.backgroundColorCloudBurst
	},
	backgroundTransparent: {
		...BASE.backgroundTransparent
	},
	backgroundColorRoseWhite: {
		...BASE.backgroundColorRoseWhite
	},
	backgroundColorSilver: {
		...BASE.backgroundColorSilver
	},
	backgroundColorSpringWood: {
		...BASE.backgroundColorSpringWood
	},
	backgroundColorWhiteSmoke: {
		...BASE.backgroundColorWhiteSmoke
	},
	backgroundColorEarlyDawn: {
		...BASE.backgroundColorEarlyDawn
	},
	backgroundColorFog: {
		...BASE.backgroundColorFog
	},
	backgroundColorOasis: {
		...BASE.backgroundColorOasis
	},
	backgroundColorWater: {
		...BASE.backgroundColorWater
	},
	backgroundColorHawkesBlue: {
		...BASE.backgroundColorHawkesBlue
	},
	backgroundColorDeepSaphire: {
		...BASE.backgroundColorDeepSaphire
	},
	backgroundColorAliceBlue: {
		...BASE.backgroundColorAliceBlue
	},
	backgroundColorDawnPink: {
		...BASE.backgroundColorDawnPink
	},
	backgroundColorCatskillWhite: {
		...BASE.backgroundColorCatskillWhite
	},
	backgroundColorLilyWhite: {
		...BASE.backgroundColorLilyWhite
	},
	backgroundColorSnowDrift: {
		...BASE.backgroundColorSnowDrift
	},
	backgroundColorVistaWhite: {
		...BASE.backgroundColorVistaWhite
	},
	backgroundColorWhiteRock: {
		...BASE.backgroundColorWhiteRock
	},
	backgroundColorToastGreen: {
		...BASE.backgroundColorToastGreen
	},
	backgroundColorToastRed: {
		...BASE.backgroundColorToastRed
	},
	backgroundColorCaribbeanGreen: {
		...BASE.backgroundColorCaribbeanGreen
	},
	backgroundColorTransparent: {
		...BASE.backgroundColorTransparent
	},
	backgroundColorNeonBlue: {
		...BASE.backgroundColorNeonBlue
	},
	backgroundColorFloralWhite: {
		...BASE.backgroundColorFloralWhite
	},
	backgroundColorDairyGreen: {
		...BASE.backgroundColorDairyGreen
	},
	backgroundColorEggShell: {
		...BASE.backgroundColorEggShell
	},
	backgroundColorVeryLightPink: {
		...BASE.backgroundColorVeryLightPink
	},
	backgroundColorCarminePink: {
		...BASE.backgroundColorCarminePink
	},

	//margin
	margin2: {
		...BASE.margin2
	},
	margin16: {
		...BASE.margin16
	},
	margin24: {
		...BASE.margin24
	},

	//marginVertical
	marginVertical8: {
		...BASE.marginVertical8
	},
	marginVertical16: {
		...BASE.marginVertical16
	},
	marginVertical24: {
		...BASE.marginVertical24
	},
	marginVertical32: {
		...BASE.marginVertical32
	},

	// margin horizontal

	marginHorizontal0: {
		...BASE.marginHorizontal0
	},
	marginHorizontal2: {
		...BASE.marginHorizontal2
	},
	marginHorizontal4: {
		...BASE.marginHorizontal4
	},
	marginHorizontal8: {
		...BASE.marginHorizontal8
	},
	marginHorizontal16: {
		...BASE.marginHorizontal16
	},
	marginHorizontal24: {
		...BASE.marginHorizontal24
	},
	marginHorizontal28: {
		...BASE.marginHorizontal28
	},
	marginHorizontal30: {
		...BASE.marginHorizontal30
	},
	marginHorizontal62: {
		...BASE.marginHorizontal62
	},

	// margin top
	marginTop2: {
		...BASE.marginTop2
	},
	marginTop4: {
		...BASE.marginTop4
	},
	marginTop5: {
		...BASE.marginTop5
	},
	marginTop6: {
		...BASE.marginTop6
	},
	marginTop7: {
		...BASE.marginTop7
	},
	marginTop8: {
		...BASE.marginTop8
	},
	paddingTop6: {
		...BASE.marginTop6
	},
	paddingTop8: {
		...BASE.paddingTop8
	},
	marginTop10: {
		...BASE.marginTop10
	},
	marginTop11: {
		...BASE.marginTop11
	},
	marginTop12: {
		...BASE.marginTop12
	},
	marginTop13: {
		...BASE.marginTop13
	},
	marginTop14: {
		...BASE.marginTop14
	},
	marginTop16: {
		...BASE.marginTop16
	},
	marginTop18: {
		...BASE.marginTop18
	},
	marginTop19: {
		...BASE.marginTop19
	},
	marginTop20: {
		...BASE.marginTop20
	},
	marginTop22: {
		...BASE.marginTop22
	},
	marginTop24: {
		...BASE.marginTop24
	},
	marginTop27: {
		...BASE.marginTop27
	},
	marginTop28: {
		...BASE.marginTop28
	},
	marginTop29: {
		...BASE.marginTop29
	},
	marginTop30: {
		...BASE.marginTop30
	},
	marginTop32: {
		...BASE.marginTop32
	},
	marginTop35: {
		...BASE.marginTop35
	},
	marginTop39: {
		...BASE.marginTop39
	},
	marginTop40: {
		...BASE.marginTop40
	},
	marginTop46: {
		...BASE.marginTop46
	},
	marginTop48: {
		...BASE.marginTop48
	},
	marginTop54: {
		...BASE.marginTop54
	},
	marginTop56: {
		...BASE.marginTop56
	},
	marginTop57: {
		...BASE.marginTop57
	},
	marginTop58: {
		...BASE.marginTop58
	},
	marginTop59: {
		...BASE.marginTop59
	},
	marginTop62: {
		...BASE.marginTop62
	},
	marginTop64: {
		...BASE.marginTop64
	},
	marginTop70: {
		...BASE.marginTop70
	},
	marginTop71: {
		...BASE.marginTop71
	},
	marginTop80: {
		...BASE.marginTop80
	},
	marginTop86: {
		...BASE.marginTop86
	},
	marginTop88: {
		...BASE.marginTop88
	},
	marginTop98: {
		...BASE.marginTop98
	},
	marginTop111: {
		...BASE.marginTop111
	},
	marginTop135: {
		...BASE.marginTop135
	},
	marginTop136: {
		...BASE.marginTop136
	},

	marginTop478: {
		...BASE.marginTop478
	},
	marginTop502: {
		...BASE.marginTop502
	},
	marginTopMinus2: {
		...BASE.marginTopMinus2
	},
	marginTopMinus4: {
		...BASE.marginTopMinus4
	},
	marginTopMinus8: {
		...BASE.marginTopMinus8
	},
	marginTopMinus14: {
		...BASE.marginTopMinus14
	},
	marginTopMinus16: {
		...BASE.marginTopMinus16
	},
	marginTopMinus24: {
		...BASE.marginTopMinus24
	},
	marginTopMinus32: {
		...BASE.marginTopMinus32
	},
	marginTopMinus60: {
		...BASE.marginTopMinus60
	},

	//margin horizondal minus 
	marginHorizondalMinus16: {
		...BASE.marginHorizondalMinus16
	},

	paddingBottom4: {
		...BASE.paddingBottom4
	},
	paddingBottom20: {
		...BASE.paddingBottom20
	},
	paddingBottom24: {
		...BASE.paddingBottom24
	},
	paddingBottom80: {
		...BASE.paddingBottom80
	},
	paddingBottom96: {
		...BASE.paddingBottom96
	},
	paddingBottom120: {
		...BASE.paddingBottom120
	},
	paddingBottom162: {
		...BASE.paddingBottom162
	},

	// marginBottom
	marginBottomMinus4: {
		...BASE.marginBottomMinus4
	},
	marginBottomMinus16: {
		...BASE.marginBottomMinus16
	},
	marginBottom2: {
		...BASE.marginBottom2
	},
	marginBottom3: {
		...BASE.marginBottom3
	},
	marginBottom4: {
		...BASE.marginBottom4
	},
	marginBottom5: {
		...BASE.marginBottom5
	},
	marginBottom6: {
		...BASE.marginBottom6
	},
	marginBottom8: {
		...BASE.marginBottom8
	},
	marginBottom10: {
		...BASE.marginBottom10
	},
	marginBottom12: {
		...BASE.marginBottom12
	},
	marginBottom14: {
		...BASE.marginBottom14
	},
	marginBottom16: {
		...BASE.marginBottom16
	},
	marginBottom18: {
		...BASE.marginBottom18
	},
	marginBottom19: {
		...BASE.marginBottom19
	},
	marginBottom20: {
		...BASE.marginBottom20
	},
	marginBottom22: {
		...BASE.marginBottom22
	},
	marginBottom24: {
		...BASE.marginBottom24
	},
	marginBottom26: {
		...BASE.marginBottom26
	},
	marginBottom28: {
		...BASE.marginBottom28
	},
	marginBottom32: {
		...BASE.marginBottom32
	},
	marginBottom38: {
		...BASE.marginBottom38
	},
	marginBottom48: {
		...BASE.marginBottom48
	},
	marginBottom40: {
		...BASE.marginBottom40
	},
	marginBottom50: {
		...BASE.marginBottom50
	},
	marginBottom57: {
		...BASE.marginBottom57
	},
	marginBottom59: {
		...BASE.marginBottom59
	},

	marginBottom66: {
		...BASE.marginBottom66
	},
	bottom24: {
		...BASE.bottom24
	},
	bottom29: {
		...BASE.bottom29
	},
	marginBottom60: {
		...BASE.marginBottom60
	},
	marginBottom62: {
		...BASE.marginBottom62
	},
	marginBottom70: {
		...BASE.marginBottom70
	},
	marginBottom72: {
		...BASE.marginBottom72
	},
	marginBottom86: {
		...BASE.marginBottom86
	},
	marginBottom150: {
		...BASE.marginBottom150
	},

	// margin left
	marginLeftMinus8: {
		...BASE.marginLeftMinus8
	},
	marginLeft2: {
		...BASE.marginLeft2
	},
	marginLeft4: {
		...BASE.marginLeft4
	},
	marginLeft6: {
		...BASE.marginLeft6
	},
	marginLeft8: {
		...BASE.marginLeft8
	},
	marginLeft10: {
		...BASE.marginLeft10
	},
	marginLeft11: {
		...BASE.marginLeft11
	},
	marginLeft12: {
		...BASE.marginLeft12
	},
	marginLeft16: {
		...BASE.marginLeft16
	},
	marginLeft20: {
		...BASE.marginLeft20
	},
	marginLeft22: {
		...BASE.marginLeft22
	},
	marginLeft24: {
		...BASE.marginLeft24
	},
	marginLeft26: {
		...BASE.marginLeft26
	},
	marginLeft27: {
		...BASE.marginLeft27
	},
	marginLeft32: {
		...BASE.marginLeft32
	},
	marginLeft40: {
		...BASE.marginLeft40
	},
	marginLeft44: {
		...BASE.marginLeft44
	},
	marginLeft73: {
		...BASE.marginLeft73
	},
	marginLeft75: {
		...BASE.marginLeft75
	},
	marginLeft77: {
		...BASE.marginLeft77
	},
	marginLeft210: {
		...BASE.marginLeft210
	},

	// margin right
	marginRight3: {
		...BASE.marginRight3
	},
	marginRight4: {
		...BASE.marginRight4
	},
	marginRight8: {
		...BASE.marginRight8
	},
	marginRight6: {
		...BASE.marginRight6
	},
	marginRight10: {
		...BASE.marginRight10
	},
	marginRight11: {
		...BASE.marginRight11
	},
	marginRight12: {
		...BASE.marginRight12
	},
	marginRight16: {
		...BASE.marginRight16
	},
	marginRight21: {
		...BASE.marginRight21
	},
	marginRight24: {
		...BASE.marginRight24
	},
	marginRight32: {
		...BASE.marginRight32
	},
	marginRight44: {
		...BASE.marginRight44
	},
	marginRight64: {
		...BASE.marginRight64
	},
	marginRight84: {
		...BASE.marginRight84
	},
	marginRight88: {
		...BASE.marginRight88
	},
	marginRight134: {
		...BASE.marginRight134
	},


	// minus margins
	marginRightMinus12: {
		...BASE.marginRightMinus12
	},



	// padding right
	paddingRight20: {
		...BASE.paddingRight20
	},
	paddingRight24: {
		...BASE.paddingRight24
	},
	paddingRight38: {
		...BASE.paddingRight38
	},
	paddingRight40: {
		...BASE.paddingRight40
	},
	paddingRight62: {
		...BASE.paddingRight62
	},

	// padding bottom
	paddingBottom4: {
		...BASE.paddingBottom4
	},
	paddingBottom8: {
		...BASE.paddingBottom8
	},
	paddingBottom9: {
		...BASE.paddingBottom9
	},
	paddingBottom12: {
		...BASE.paddingBottom12
	},
	paddingBottom14: {
		...BASE.paddingBottom14
	},
	paddingBottom16: {
		...BASE.paddingBottom16
	},
	paddingBottom32: {
		...BASE.paddingBottom32
	},
	paddingBottom38: {
		...BASE.paddingBottom38
	},
	paddingBottom48: {
		...BASE.paddingBottom48
	},
	paddingBottom56: {
		...BASE.paddingBottom56
	},
	paddingBottom64: {
		...BASE.paddingBottom64
	},
	paddingBottom74: {
		...BASE.paddingBottom74
	},
	paddingBottom86: {
		...BASE.paddingBottom86
	},
	paddingBottom153: {
		...BASE.paddingBottom153
	},
	paddingBottom180: {
		...BASE.paddingBottom180
	},
	paddingBottom184: {
		...BASE.paddingBottom184
	},

	// padding top
	paddingTop2: {
		...BASE.paddingTop2
	},
	paddingTop4: {
		...BASE.paddingTop4
	},
	paddingTop10: {
		...BASE.paddingTop10
	},
	paddingTop12: {
		...BASE.paddingTop12
	},
	paddingTop13: {
		...BASE.paddingTop13
	},
	paddingTop16: {
		...BASE.paddingTop16
	},
	paddingTop18: {
		...BASE.paddingTop18
	},
	paddingTop20: {
		...BASE.paddingTop20
	},
	paddingTop22: {
		...BASE.paddingTop22
	},
	paddingTop24: {
		...BASE.paddingTop24
	},
	paddingTop28: {
		...BASE.paddingTop28
	},
	paddingTop26: {
		...BASE.paddingTop26
	},
	paddingTop32: {
		...BASE.paddingTop32
	},
	paddingTop35: {
		...BASE.paddingTop35
	},
	paddingTop36: {
		...BASE.paddingTop36
	},
	paddingTop40: {
		...BASE.paddingTop40
	},
	paddingTop44: {
		...BASE.paddingTop44
	},
	paddingTop46: {
		...BASE.paddingTop46
	},
	paddingTop48: {
		...BASE.paddingTop48
	},
	paddingTop52: {
		...BASE.paddingTop52
	},
	paddingTop56: {
		...BASE.paddingTop56
	},
	paddingTop64: {
		...BASE.paddingTop64
	},
	paddingTop66: {
		...BASE.paddingTop66
	},
	paddingTop76: {
		...BASE.paddingTop76
	},
	paddingTop86: {
		...BASE.paddingTop86
	},
	paddingTop100: {
		...BASE.paddingTop100
	},
	paddingTop156: {
		...BASE.paddingTop156
	},
	paddingTop207: {
		...BASE.paddingTop207
	},

	// padding left
	paddingLeft2: {
		...BASE.paddingLeft2
	},
	paddingLeft7: {
		...BASE.paddingLeft7
	},
	paddingLeft10: {
		...BASE.paddingLeft10
	},
	paddingLeft19: {
		...BASE.paddingLeft19
	},
	paddingLeft20: {
		...BASE.paddingLeft20
	},
	paddingLeft31: {
		...BASE.paddingLeft31
	},
	paddingLeft32: {
		...BASE.paddingLeft32
	},
	paddingLeft40: {
		...BASE.paddingLeft40
	},
	paddingLeft48: {
		...BASE.paddingLeft48
	},
	paddingLeft52: {
		...BASE.paddingLeft52
	},
	paddingLeft82: {
		...BASE.paddingLeft82
	},

	// height width
	heightWidth2: {
		...BASE.heightWidth2
	},
	heightWidth4: {
		...BASE.heightWidth4
	},
	heightWeight8: {
		...BASE.heightWidth8
	},
	heightWidth10: {
		...BASE.heightWidth10
	},
	heightWidth12: {
		...BASE.heightWidth12
	},
	heightWeight14: {
		...BASE.heightWidth14
	},
	heightWidth16: {
		...BASE.heightWidth16
	},
	heightWidth18: {
		...BASE.heightWidth18
	},
	heightWidth20: {
		...BASE.heightWidth20
	},
	heightWidth24: {
		...BASE.heightWidth24
	},
	heightWidth28: {
		...BASE.heightWidth28
	},
	heightWidth31: {
		...BASE.heightWidth31
	},
	heightWidth32: {
		...BASE.heightWidth32
	},
	heightWidth34: {
		...BASE.heightWidth34
	},
	heightWidth36: {
		...BASE.heightWidth36
	},
	heightWidth38: {
		...BASE.heightWidth38
	},
	heightWidth40: {
		...BASE.heightWidth40
	},
	heightWidth42: {
		...BASE.heightWidth42
	},
	heightWidth43: {
		...BASE.heightWidth43
	},
	heightWidth44: {
		...BASE.heightWidth44
	},
	heightWidth48: {
		...BASE.heightWidth48
	},
	heightWidth56: {
		...BASE.heightWidth56
	},
	heightWidth64: {
		...BASE.heightWidth64
	},
	heightWidth72: {
		...BASE.heightWidth72
	},
	heightWidth80: {
		...BASE.heightWidth80
	},
	heightWidth85: {
		...BASE.heightWidth85
	},
	heightWidth88: {
		...BASE.heightWidth88
	},
	heightWidth94: {
		...BASE.heightWidth94
	},
	heightWidth102: {
		...BASE.heightWidth102
	},
	heightWidth104: {
		...BASE.heightWidth104
	},
	heightWidth108: {
		...BASE.heightWidth108
	},
	heightWidth116: {
		...BASE.heightWidth116
	},
	heightWidth192: {
		...BASE.heightWidth192
	},
	heightWidth204: {
		...BASE.heightWidth204
	},
	heightWidth290: {
		...BASE.heightWidth290
	},


	// width
	width1: {
		...BASE.width1
	},
	width3: {
		...BASE.width3
	},
	width6: {
		...BASE.width6
	},
	Width16: {
		...BASE.Width16
	},
	width12: {
		...BASE.width12
	},
	width18: {
		...BASE.width18
	},
	width20: {
		...BASE.width20
	},
	width24: {
		...BASE.width24
	},
	width25: {
		...BASE.width25
	},
	width55: {
		...BASE.width55
	},
	width70: {
		...BASE.width70
	},
	width71: {
		...BASE.width71
	},
	Width75: {
		...BASE.Width75
	},
	Width82: {
		...BASE.Width82
	},
	width93: {
		...BASE.Width93
	},
	Width113: {
		...BASE.Width113
	},
	width115: {
		...BASE.width115
	},
	width120: {
		...BASE.width120
	},
	width127: {
		...BASE.width127
	},
	width140: {
		...BASE.width140
	},
	Width153: {
		...BASE.Width153
	},
	width155: {
		...BASE.Width155
	},
	Width164: {
		...BASE.Width164
	},
	Width191: {
		...BASE.Width191
	},
	Width28: {
		...BASE.Width28
	},
	Width32: {
		...BASE.Width32
	},
	Width34: {
		...BASE.Width34
	},
	Width35: {
		...BASE.Width35
	},
	Width36: {
		...BASE.Width36
	},
	Width38: {
		...BASE.Width38
	},
	Width40: {
		...BASE.Width40
	},
	Width44: {
		...BASE.Width44
	},
	Width48: {
		...BASE.Width48
	},
	Width52: {
		...BASE.Width52
	},
	Width54: {
		...BASE.Width54
	},
	Width56: {
		...BASE.Width56
	},
	Width58: {
		...BASE.Width58
	},
	Width59: {
		...BASE.Width59
	},
	Width64: {
		...BASE.Width64
	},
	Width65: {
		...BASE.Width65
	},
	Width72: {
		...BASE.Width72
	},
	Width78: {
		...BASE.Width78
	},
	width80: {
		...BASE.Width80
	},
	width84: {
		...BASE.Width84
	},
	width89: {
		...BASE.Width89
	},
	Width90: {
		...BASE.Width90
	},
	Width93: {
		...BASE.Width93
	},
	width94: {
		...BASE.width94
	},
	width96: {
		...BASE.width96
	},
	width97: {
		...BASE.width97
	},
	width98: {
		...BASE.Width98
	},
	width99: {
		...BASE.Width99
	},
	width100: {
		...BASE.Width100
	},
	width104: {
		...BASE.Width104
	},
	width106: {
		...BASE.Width106
	},
	width107: {
		...BASE.width107
	},
	width110: {
		...BASE.Width110
	},
	width118: {
		...BASE.Width118
	},
	Width126: {
		...BASE.Width126
	},
	Width140: {
		...BASE.Width140
	},
	Width142: {
		...BASE.Width142
	},
	Width130: {
		...BASE.Width130
	},
	Width132: {
		...BASE.Width132
	},
	Width134: {
		...BASE.Width134
	},
	Width136: {
		...BASE.Width136
	},
	Width138: {
		...BASE.Width138
	},
	Width148: {
		...BASE.Width148
	},
	width156: {
		...BASE.Width156
	},
	width160: {
		...BASE.Width160
	},
	Width162: {
		...BASE.Width162
	},
	width170: {
		...BASE.width170
	},
	width173: {
		...BASE.width173
	},
	width177: {
		...BASE.width177
	},
	width180: {
		...BASE.width180
	},
	width182: {
		...BASE.width182
	},
	width184: {
		...BASE.width184
	},
	width188: {
		...BASE.width188
	},
	width192: {
		...BASE.width192
	},
	width193: {
		...BASE.width193
	},
	Width194: {
		...BASE.width194
	},
	Width196: {
		...BASE.width196
	},
	width197: {
		...BASE.width197
	},
	width200: {
		...BASE.width200
	},
	width203: {
		...BASE.width203
	},
	width206: {
		...BASE.width206
	},
	width207: {
		...BASE.width207
	},
	width210: {
		...BASE.width210
	},
	width216: {
		...BASE.width216
	},
	width218: {
		...BASE.width218
	},
	width224: {
		...BASE.width224
	},
	width231: {
		...BASE.width231
	},
	width236: {
		...BASE.width236
	},
	width242: {
		...BASE.width242
	},
	width244: {
		...BASE.width244
	},
	Width246: {
		...BASE.Width246
	},
	Width250: {
		...BASE.width250
	},
	width258: {
		...BASE.width258
	},
	width267: {
		...BASE.width267
	},
	width268: {
		...BASE.width268
	},
	width263: {
		...BASE.width263
	},
	width264: {
		...BASE.width264
	},
	width277: {
		...BASE.width277
	},
	width280: {
		...BASE.width280
	},
	width281: {
		...BASE.width281
	},
	width283: {
		...BASE.width283
	},
	width286: {
		...BASE.width286
	},
	width291: {
		...BASE.width291
	},
	width290: {
		...BASE.width290
	},
	width295: {
		...BASE.width295
	},
	width296: {
		...BASE.width296
	},
	width298: {
		...BASE.width298
	},
	width304: {
		...BASE.width304
	},
	width310: {
		...BASE.width310
	},
	width312: {
		...BASE.width312
	},
	width326: {
		...BASE.width326
	},
	width327: {
		...BASE.Width327
	},
	width328: {
		...BASE.Width328
	},
	width360: {
		...BASE.Width360
	},

	// height
	height1: {
		...BASE.height1
	},
	height2: {
		...BASE.height2
	},
	height3: {
		...BASE.height3
	},
	height4: {
		...BASE.height4
	},
	height5: {
		...BASE.height5
	},
	height6: {
		...BASE.height6
	},
	height8: {
		...BASE.height8
	},
	height10: {
		...BASE.height10
	},
	height11: {
		...BASE.height11
	},
	height12: {
		...BASE.height12
	},
	height15: {
		...BASE.height15
	},
	height16: {
		...BASE.height16
	},
	height17: {
		...BASE.height17
	},
	height18: {

		...BASE.height18
	},
	height20: {
		...BASE.height20
	},
	height22: {
		...BASE.height22
	},
	height24: {
		...BASE.height24
	},
	height25: {
		...BASE.height25
	},
	height26: {
		...BASE.height26
	},
	height28: {
		...BASE.height28
	},
	height31: {
		...BASE.height31
	},
	height32: {
		...BASE.height32
	},
	height30: {
		...BASE.height30
	},
	height34: {
		...BASE.height34
	},
	height35: {
		...BASE.height35
	},
	height36: {
		...BASE.height36
	},
	height37: {
		...BASE.height37
	},
	height38: {
		...BASE.height38
	},
	height40: {
		...BASE.height40
	},
	height43: {
		...BASE.height43
	},
	height44: {
		...BASE.height44
	},
	height48: {
		...BASE.height48
	},
	height49: {
		...BASE.height49
	},
	height52: {
		...BASE.height52
	},
	height56: {
		...BASE.height56
	},
	height62: {
		...BASE.height62
	},
	height64: {
		...BASE.height64
	},
	height65: {
		...BASE.height65
	},
	height70: {
		...BASE.height70
	},
	height72: {
		...BASE.height72
	},
	height74: {
		...BASE.height74
	},
	height75: {
		...BASE.height75
	},
	height78: {
		...BASE.height78
	},
	height80: {
		...BASE.height80
	},
	height84: {
		...BASE.height84
	},
	height88: {
		...BASE.height88
	},
	height90: {
		...BASE.height90
	},
	height93: {
		...BASE.height93
	},
	height95: {
		...BASE.height95
	},
	height98: {
		...BASE.height98
	},
	height100: {
		...BASE.height100
	},
	height104: {
		...BASE.height104
	},
	height107: {
		...BASE.height107
	},
	height109: {
		...BASE.height109
	},
	height116: {
		...BASE.height116
	},
	height110: {
		...BASE.height110
	},
	height120: {
		...BASE.height120
	},
	height123: {
		...BASE.height123
	},
	height130: {
		...BASE.height130
	},
	height137: {
		...BASE.height137
	},
	height138: {
		...BASE.height138
	},
	height164: {
		...BASE.height164
	},
	height148: {
		...BASE.height148
	},
	height149: {
		...BASE.height149
	},
	height140: {
		...BASE.height140
	},
	height141: {
		...BASE.height141
	},
	height150: {
		...BASE.height150
	},
	height151: {
		...BASE.height151
	},
	height153: {
		...BASE.height153
	},
	height156: {
		...BASE.height156
	},
	height158: {
		...BASE.height158
	},
	height159: {
		...BASE.height159
	},
	height171: {
		...BASE.height171
	},
	height172: {
		...BASE.height172
	},
	height175: {
		...BASE.height175
	},
	height177: {
		...BASE.height177
	},
	height178: {
		...BASE.height178
	},
	height180: {
		...BASE.height180
	},
	height186: {
		...BASE.height186
	},
	height194: {
		...BASE.height194
	},
	height208: {
		...BASE.height208
	},
	height210: {
		...BASE.height210
	},
	height220: {
		...BASE.height220
	},
	height226: {
		...BASE.height226
	},
	height231: {
		...BASE.height231
	},
	height254: {
		...BASE.height254
	},
	height258: {
		...BASE.height258
	},
	height238: {
		...BASE.height238
	},
	height240: {
		...BASE.height240
	},
	height248: {
		...BASE.height248
	},
	height290: {
		...BASE.height290
	},
	height288: {
		...BASE.height288
	},
	height304: {
		...BASE.height304
	},
	height316: {
		...BASE.height316
	},
	height336: {
		...BASE.height336
	},
	height349: {
		...BASE.height349
	},
	height393: {
		...BASE.height393
	},
	height493: {
		...BASE.height493
	},
	height502: {
		...BASE.height502
	},

	// max height
	maxHeightFull95: {
		...BASE.maxHeightFull95,
	},
	maxHeightFull70: {
		...BASE.maxHeightFull70,
	},
	maxHeightFull80: {
		...BASE.maxHeightFull80,
	},
	maxHeightFull75: {
		...BASE.maxHeightFull75,
	},

	// opacity
	opacity0: {
		...BASE.opacity0
	},
	opacity12: {
		...BASE.opacity12
	},
	opacity40: {
		...BASE.opacity40
	},
	opacity48: {
		...BASE.opacity48
	},
	opacity50: {
		...BASE.opacity50
	},
	opacity64: {
		...BASE.opacity64
	},
	opacity75: {
		...BASE.opacity75
	},
	opacity80: {
		...BASE.opacity80
	},
	opacity90: {
		...BASE.opacity90
	},
	opacity100: {
		...BASE.opacity100
	},

	// padding horizontal
	paddingHorizontal4: {
		...BASE.paddingHorizontal4
	},
	paddingVertical5: {
		...BASE.paddingVertical5
	},
	paddingHorizontal6: {
		...BASE.paddingHorizontal6
	},
	paddingHorizontal8: {
		...BASE.paddingHorizontal8
	},
	paddingHorizontal10: {
		...BASE.paddingHorizontal10
	},
	paddingHorizontal12: {
		...BASE.paddingHorizontal12
	},
	paddingHorizontal14: {
		...BASE.paddingHorizontal14
	},
	paddingHorizontal16: {
		...BASE.paddingHorizontal16
	},
	paddingHorizontal18: {
		...BASE.paddingHorizontal18
	},
	paddingHorizontal20: {
		...BASE.paddingHorizontal20
	},
	paddingHorizontal21: {
		...BASE.paddingHorizontal21
	},
	paddingHorizontal24: {
		...BASE.paddingHorizontal24
	},
	paddingHorizontal32: {
		...BASE.paddingHorizontal32
	},
	paddingHorizontal38: {
		...BASE.paddingHorizontal38
	},
	paddingHorizontal50: {
		...BASE.paddingHorizontal50
	},
	paddingHorizontal62: {
		...BASE.paddingHorizontal62
	},
	paddingHorizontal118: {
		...BASE.paddingHorizontal118
	},

	// padding left
	paddingLeft4: {
		...BASE.paddingLeft4
	},
	paddingLeft8: {
		...BASE.paddingLeft8
	},
	paddingLeft12: {
		...BASE.paddingLeft12
	},
	paddingLeft14: {
		...BASE.paddingLeft14
	},
	paddingLeft16: {
		...BASE.paddingLeft16
	},
	paddingLeft24: {
		...BASE.paddingLeft24
	},
	paddingLeft62: {
		...BASE.paddingLeft62
	},
	paddingLeft70: {
		...BASE.paddingLeft70
	},

	// padding right
	paddingRight4: {
		...BASE.paddingRight4
	},
	paddingRight8: {
		...BASE.paddingRight8
	},
	paddingRight11: {
		...BASE.paddingRight11
	},
	paddingRight10: {
		...BASE.paddingRight10
	},
	paddingRight16: {
		...BASE.paddingRight16
	},

	// padding vertical
	paddingVertical2: {
		...BASE.paddingVertical2
	},
	paddingVertical4: {
		...BASE.paddingVertical4
	},
	paddingVertical5: {
		...BASE.paddingVertical5
	},
	paddingVertical6: {
		...BASE.paddingVertical6
	},
	paddingVertical7: {
		...BASE.paddingVertical7
	},
	paddingVertical8: {
		...BASE.paddingVertical8
	},
	paddingVertical10: {
		...BASE.paddingVertical10
	},
	paddingVertical12: {
		...BASE.paddingVertical12
	},
	paddingVertical14: {
		...BASE.paddingVertical14
	},
	paddingVertical16: {
		...BASE.paddingVertical16
	},
	paddingVertical18: {
		...BASE.paddingVertical18
	},
	paddingVertical21: {
		...BASE.paddingVertical21
	},
	paddingVertical24: {
		...BASE.paddingVertical24
	},

	// padding
	padding0: {
		...BASE.padding0
	},
	padding1: {
		...BASE.padding1,
	},
	padding2: {
		...BASE.padding2,
	},
	padding4: {
		...BASE.padding4,
	},
	padding6: {
		...BASE.padding6,
	},
	padding8: {
		...BASE.padding8,
	},
	padding9: {
		...BASE.padding9,
	},
	padding10: {
		...BASE.padding10,
	},
	padding12: {
		...BASE.padding12,
	},
	padding14: {
		...BASE.padding14,
	},
	padding16: {
		...BASE.padding16,
	},
	padding32: {
		...BASE.padding32,
	},
	padding24: {
		...BASE.padding24,
	},

	// paddingBottom
	paddingBottom2: {
		...BASE.paddingBottom2,
	},

	// border radius
	borderRadius4: {
		...BASE.borderRadius4
	},
	borderRadius5: {
		...BASE.borderRadius5
	},
	borderRadius6: {
		...BASE.borderRadius6
	},
	borderRadius8: {
		...BASE.borderRadius8
	},
	borderRadius10: {
		...BASE.borderRadius10
	},
	borderRadius12: {
		...BASE.borderRadius12
	},
	borderRadius15: {
		...BASE.borderRadius15
	},
	borderRadius16: {
		...BASE.borderRadius16
	},
	borderRadius20: {
		...BASE.borderRadius20
	},
	borderRadius22: {
		...BASE.borderRadius22
	},
	borderRadius24: {
		...BASE.borderRadius24
	},
	borderRadius32: {
		...BASE.borderRadius32
	},
	borderRadius38: {
		...BASE.borderRadius38
	},
	borderRadius40: {
		...BASE.borderRadius40
	},
	borderRadius42: {
		...BASE.borderRadius42
	},
	borderRadius48: {
		...BASE.borderRadius48
	},
	borderRadius64: {
		...BASE.borderRadius64
	},
		borderRadius72: {
		...BASE.borderRadius72
	},
	borderRadius100: {
		...BASE.borderRadius100
	},
	borderTopLeftRadius16: {
		...BASE.borderTopLeftRadius16
	},
	borderTopLeftRadius32: {
		...BASE.borderTopLeftRadius32
	},
	borderTopLeftRadius12: {
		...BASE.borderTopLeftRadius12
	},
	borderTopRightRadius12: {
		...BASE.borderTopRightRadius12
	},
	borderTopRightRadius16: {
		...BASE.borderTopRightRadius16
	},
	borderTopRightRadius32: {
		...BASE.borderTopRightRadius32
	},
	borderTopRightRadius8: {
		...BASE.borderTopRightRadius8
	},
	borderTopRightRadius4: {
		...BASE.borderTopRightRadius4
	},
	borderTopRightRadius6: {
		...BASE.borderTopRightRadius6
	},
	borderTopLeftRadius4: {
		...BASE.borderTopLeftRadius4
	},
	borderTopLeftRadius6: {
		...BASE.borderTopLeftRadius6
	},
	borderTopLeftRadius8: {
		...BASE.borderTopLeftRadius8
	},
	borderBottomLeftRadius4: {
		...BASE.borderBottomLeftRadius4
	},
	borderBottomLeftRadius8: {
		...BASE.borderBottomLeftRadius8
	},
	borderBottomLeftRadius12: {
		...BASE.borderBottomLeftRadius12
	},
	borderBottomLeftRadius16: {
		...BASE.borderBottomLeftRadius16
	},
	borderBottomLeftRadius24: {
		...BASE.borderBottomLeftRadius24
	},
	borderBottomRightRadius8: {
		...BASE.borderBottomRightRadius8
	},
	borderBottomRightRadius4: {
		...BASE.borderBottomRightRadius4
	},
	borderBottomRightRadius12: {
		...BASE.borderBottomRightRadius12
	},
	borderBottomRightRadius16: {
		...BASE.borderBottomRightRadius16
	},
	borderBottomRightRadius24: {
		...BASE.borderBottomRightRadius24
	},
	borderTopRightRadius24: {
		...BASE.borderTopRightRadius24
	},
	borderTopLeftRadius24: {
		...BASE.borderTopLeftRadius24
	},
	borderBottomRightRadiu6: {
		...BASE.borderBottomRightRadius6
	},

	// maxWidth
	maxWidth65: {
		...BASE.maxWidth65
	},
	maxWidth114: {
		...BASE.maxWidth114
	},
	width272: {
		...BASE.width272
	},
	width270: {
		...BASE.width270
	},
	width273: {
		...BASE.width273
	},
	width360: {
		...BASE.width360
	},

	// right
	right16: {
		...BASE.right16
	},

	// bottom
	bottom6: {
		...BASE.bottom6
	},
	bottom7: {
		...BASE.bottom7
	},
	bottom10: {
		...BASE.bottom10
	},
	bottom15: {
		...BASE.bottom15
	},
	bottom30: {
		...BASE.bottom30
	},

	// border color
	borderColorMercury: {
		...BASE.borderColorMercury
	},
	borderColorDarkGray: {
		...BASE.borderColorDarkGray
	},
	borderColorLightishGrey: {
		...BASE.borderColorLightishGrey
	},
	borderColorSilverSand: {
		...BASE.borderColorSilverSand
	},
	borderColorPlatinum: {
		...BASE.borderColorPlatinum
	},
	borderColorTealishBlue: {
		...BASE.borderColorTealishBlue
	},

	absoluteFill: {
		...StyleSheet.absoluteFill
	},

	// height dimension styles
	heightOnDeviceHeight256: {
		...BASE.heightOnDeviceHeight256
	},
	marginTopOnHeight110: {
		...BASE.marginTopOnHeight110
	},
	top16: {
		...BASE.top16
	},
	top110: {
		...BASE.top110
	},
	customModal: {
		height: CONSTANTS.Height,
		width: CONSTANTS.Width,
		left: 0,
		right: 0,
		top: 0,
		bottom: 0
	},
	top8: {
		...BASE.top8
	},
	top10: {
		...BASE.top10
	},
	top6: {
		...BASE.top6
	},
	top0: {
		...BASE.top0
	},
	top14: {
		...BASE.top14
	},
	topMinus4: {
		...BASE.topMinus4
	},
	topMinus5: {
		...BASE.topMinus5
	},
	topMinus6: {
		...BASE.topMinus6
	},
	topMinus10: {
		...BASE.topMinus10
	},
	bottomMinus8: {
		...BASE.bottomMinus8
	},
	bottomMinus10: {
		...BASE.bottomMinus10
	},
	bottomMinus12: {
		...BASE.bottomMinus12
	},
	bottomMinus13: {
		...BASE.bottomMinus13
	},
	bottomMinus14: {
		...BASE.bottomMinus14
	},
	bottomMinus16: {
		...BASE.bottomMinus16
	},
	bottomMinus20: {
		...BASE.bottomMinus20
	},
	bottomMinus24: {
		...BASE.bottomMinus24
	},
	bottom0: {
		bottom: 0
	},
	rightMinus6: {
		...BASE.rightMinus6
	},
	rightMinus4: {
		...BASE.rightMinus4
	},
	right0: {
		right: 0
	},
	right2: {
		...BASE.right2
	},
	right4: {
		...BASE.right4
	},
	right5: {
		...BASE.right5
	},
	right6: {
		...BASE.right6
	},
	right8: {
		...BASE.right8
	},
	right10: {
		...BASE.right10
	},
	right12: {
		...BASE.right12
	},
	right14: {
		...BASE.right14
	},
	right16: {
		...BASE.right16
	},
	right_10: {
		...BASE.right_10
	},
	left0: {
		...BASE.left0
	},
	left10: {
		...BASE.left10
	},
	left16: {
		...BASE.left16
	},

	// minimum widths
	minWidth20: {
		...BASE.minWidth20
	},
	minWidth48: {
		...BASE.minWidth48
	},
	minWidth64: {
		...BASE.minWidth64
	},
	minWidth94: {
		...BASE.minWidth94
	},
	minWidth102: {
		...BASE.minWidth102
	},

	// minimum heights
	minHeight178: {
		...BASE.minHeight178
	},

	cardShadow: {
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.3,
		shadowRadius: 4,
		elevation: 2,
	},

})