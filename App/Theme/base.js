
import { I18nManager, StyleSheet } from 'react-native';



import COLOURS from './colors';
import CONSTANTS from './constants';
import COLOUR from './colors';
import { COLORS } from '.';

export default StyleSheet.create({
	flexOne: {
		flex: 1
	},
	flexTwo: {
		flex: 2
	},
	flexThree: {
		flex: 3
	},
	flexFive: {
		flex: 5
	},
	flexSix: {
		flex: 6
	},
	flexSeven: {
		flex: 7
	},
	flex30: {
		flex: 0.3
	},
	flex40: {
		flex: 0.4
	},
	flex45: {
		flex: 0.45
	},
	flex48: {
		flex: 0.48
	},
	flex50: {
		flex: 0.50
	},
	flexGrowOne: {
		flexGrow: 1
	},
	zIndexTwo: {
		zIndex: 2
	},
	justifyCenter: {
		justifyContent: 'center'
	},
	justifyFlexStart: {
		justifyContent: 'flex-start'
	},
	justifyFlexEnd: {
		justifyContent: 'flex-end'
	},
	alignItemsCenter: {
		alignItems: 'center'
	},
	spaceAround: {
		justifyContent: 'space-around'
	},
	textAlignRight: {
		textAlign: 'right'
	},
	textAlignLeft: {
		textAlign: 'left'
	},
	textAlignVerticalCenter: {
		textAlignVertical: 'center'
	},
	alignItemsFlexEnd: {
		alignItems: 'flex-end'
	},
	alignItemsFlexStart: {
		alignItems: 'flex-start'
	},
	alignContentStart: {
		alignContent: 'flex-start'
	},
	alignContentCenter: {
		alignContent: 'center'
	},
	textAlignCenter: {
		textAlign: 'center'
	},
	row: {
		flexDirection: 'row'
	},
	rowReverse: {
		flexDirection: 'row-reverse'
	},
	column: {
		flexDirection: 'column'
	},
	positionAbsoluteBottom: {
		position: 'absolute',
		bottom: 0
	},
	spaceBetween: {
		justifyContent: 'space-between'
	},
	overFlow: {
		overflow: 'hidden'
	},
	alignSelfFlexStart: {
		alignSelf: 'flex-start'
	},
	alignSelfFlexEnd: {
		alignSelf: 'flex-end'
	},
	alignSelfCenter: {
		alignSelf: 'center'
	},
	alignItemsFlexEnd: {
		alignItems: 'flex-end'
	},
	center: {
		alignItems: 'center',
		justifyContent: 'center'
	},
	right: {
		right: 0
	},
	textAlign: {
		textAlign: 'center'
	},
	textAlignCenter: {
		textAlign: 'center'
	},
	textAlignRTL: {
		textAlign: I18nManager.isRTL ? 'right' : 'left',
	},
	underLine: {
		textDecorationLine: 'underline'
	},
	lineThrough: {
		textDecorationLine: 'line-through'
	},
	textUppercase: {
		textTransform: 'uppercase'
	},
	activeZIndex: {
		zIndex: 1
	},
	activeZIndex99: {
		zIndex: 99
	},
	zeroZindex: {
		zIndex: 0
	},
	negativeZindex: {
		zIndex: -1
	},
	zeroZindex1: {
		zIndex: 1
	},
	opacityDisable: {
		opacity: 0.4
	},
	flexWrap: {
		flexWrap: 'wrap'
	},
	disabled: {
		opacity: 0.5
	},
	position: {
		position: 'absolute'
	},

	fullWidth: {
		width: CONSTANTS.FullWidth
	},
	fullWidth70: {
		width: '70%'
	},
	fullWidth85: {
		width: '85%'
	},
	fullHeight: {
		height: '100%'
	},
	fullHeight90: {
		height: '90%'
	},

	// fonts
	// noto sans font family
	notoSansRegular: {
		fontFamily: 'NotoSans-Regular'
	},
	notoSansMedium: {
		fontFamily: 'NotoSans-Medium'
	},
	notoSansSemiBold: {
		fontFamily: 'NotoSans-SemiBold'
	},
	notoSansBold: {
		fontFamily: 'NotoSans-Bold'
	},

	// play fair display font family
	playfairDisplayBold: {
		fontFamily: 'PlayfairDisplay-Bold'
	},
	playfairDisplaySemiBold: {
		fontFamily: 'PlayfairDisplay-SemiBold'
	},
	playfairDisplayMedium: {
		fontFamily: 'PlayfairDisplay-Medium'
	},
	playfairDisplayRegular: {
		fontFamily: 'PlayfairDisplay-Regular'
	},

	// font weights
	fontWeight500: {
		fontWeight: '500'
	},

	// font size
	fontSize8: {
		fontSize: CONSTANTS.Width8
	},
	fontSize9: {
		fontSize: CONSTANTS.Width9
	},
	fontSize10: {
		fontSize: CONSTANTS.Width10
	},
	fontSize12: {
		fontSize: CONSTANTS.Width12
	},
	fontSize14: {
		fontSize: CONSTANTS.Width14
	},
	fontSize16: {
		fontSize: CONSTANTS.Width16
	},
	fontSize18: {
		fontSize: CONSTANTS.Width18
	},
	fontSize20: {
		fontSize: CONSTANTS.Width20
	},
	fontSize22: {
		fontSize: CONSTANTS.Width22
	},
	fontSize24: {
		fontSize: CONSTANTS.Width24
	},
	fontSize30: {
		fontSize: CONSTANTS.Width30
	},
	fontSize32: {
		fontSize: CONSTANTS.Width32
	},
	fontSize34: {
		fontSize: CONSTANTS.Width34
	},
	fontSize35: {
		fontSize: CONSTANTS.Width35
	},
	fontSize36: {
		fontSize: CONSTANTS.Width36
	},
	fontSize40: {
		fontSize: CONSTANTS.Width40
	},

	// line height
	lineHeight9: {
		lineHeight: CONSTANTS.Width9
	},
	lineHeight12: {
		lineHeight: CONSTANTS.Width12
	},
	lineHeight14: {
		lineHeight: CONSTANTS.Width14
	},
	lineHeight15: {
		lineHeight: CONSTANTS.Width15
	},
	lineHeight16: {
		lineHeight: CONSTANTS.Width16
	},
	lineHeight17: {
		lineHeight: CONSTANTS.Width17
	},
	lineHeight18: {
		lineHeight: CONSTANTS.Width18
	},
	lineHeight19: {
		lineHeight: CONSTANTS.Width19
	},
	lineHeight20: {
		lineHeight: CONSTANTS.Width20
	},
	lineHeight21: {
		lineHeight: CONSTANTS.Width21
	},
	lineHeight22: {
		lineHeight: CONSTANTS.Width22
	},
	lineHeight24: {
		lineHeight: CONSTANTS.Width24
	},
	lineHeight25: {
		lineHeight: CONSTANTS.Width25
	},
	lineHeight26: {
		lineHeight: CONSTANTS.Width26
	},
	lineHeight28: {
		lineHeight: CONSTANTS.Width28
	},
	lineHeight29: {
		lineHeight: CONSTANTS.Width29
	},
	lineHeight30: {
		lineHeight: CONSTANTS.Width30
	},
	lineHeight32: {
		lineHeight: CONSTANTS.Width32
	},
	lineHeight33: {
		lineHeight: CONSTANTS.Width33
	},
	lineHeight36: {
		lineHeight: CONSTANTS.Width36
	},
	lineHeight38: {
		lineHeight: CONSTANTS.Width38
	},
	lineHeight40: {
		lineHeight: CONSTANTS.Width40
	},
	lineHeight48: {
		lineHeight: CONSTANTS.Width48
	},
	lineHeight52: {
		lineHeight: CONSTANTS.Width52
	},
	lineHeight56: {
		lineHeight: CONSTANTS.Width56
	},

	// border width
	borderWidth2: {
		borderWidth: StyleSheet.hairlineWidth * 2
	},
	borderWidth3: {
		borderWidth: StyleSheet.hairlineWidth * 3
	},
	borderWidth4: {
		borderWidth: StyleSheet.hairlineWidth * 4
	},
	borderWidth1: {
		borderWidth: StyleSheet.hairlineWidth * 1
	},
	borderLeft1: {
		borderLeftWidth: StyleSheet.hairlineWidth * 1
	},
	borderLeft2: {
		borderLeftWidth: StyleSheet.hairlineWidth * 2
	},
	borderLeft4: {
		borderLeftWidth: StyleSheet.hairlineWidth * 4
	},
	borderRight1: {
		borderRightWidth: StyleSheet.hairlineWidth * 1
	},
	borderRight2: {
		borderRightWidth: StyleSheet.hairlineWidth * 2
	},

	borderDash: {
		borderStyle: 'dotted',
		borderRadius: 4,
	},

	dottedBorder: {
		borderStyle: 'dashed',
	},

	// border bottom width
	borderBottomWidth1: {
		borderBottomWidth: CONSTANTS.Width1
	},
	borderBottomWidth2: {
		borderBottomWidth: CONSTANTS.Width2
	},
	borderRightWidth1: {
		borderRightWidth: CONSTANTS.Width1
	},
	borderRightColorTopaz: {
		borderRightColor: COLOURS.TOPAZ
	},
	borderTopWidth1: {
		borderTopWidth: StyleSheet.hairlineWidth * 1
	},
	borderTopWidth2: {
		borderTopWidth: CONSTANTS.Width2
	},


	// border color
	borderColorMercury: {
		borderColor: COLOURS.MERCURY
	},
	borderColorDarkGray: {
		borderColor: COLOURS.DARK_GRAY
	},
	borderColorLightishGrey: {
		borderColor: COLOURS.LIGHTISH_GREY
	},
	borderColorSilverSand: {
		borderColor: COLOURS.SILVER_SAND
	},
	borderColorPlatinum: {
		borderColor: COLOURS.PLATINUM
	},
	borderColorGrey: {
		borderColor: COLOURS.GREY
	},
	borderColorTealishBlue: {
		borderColor: COLOURS.TEALISH_BLUE
	},
	borderColorLightGrey: {
		borderColor: COLOURS.LIGHT_GREY
	},
	borderColorLiteLightGrey: {
		borderColor: COLOURS.LITE_LIGHT_GREY
	},
	borderColorLightViolet: {
		borderColor: COLOURS.LIGHT_VIOLET
	},
	borderColorBlue: {
		borderColor: COLOURS.BLUE
	},
	borderColorStockholm:{
		borderColor: COLOURS.STOCKHOLM
	},
	borderChromeYellow: {
		borderColor: COLOURS.CHROME_YELLOW
	},
	borderColorCultured: {
		borderColor: COLOURS.CULTURED
	},
	borderColorGainsBoro: {
		borderColor: COLOURS.GAINSBORO
	},
	borderColorDarkPastelBlue: {
		borderColor: COLOURS.DARK_PASTEL_BLUE
	},
	borderColorPalePeach: {
		borderColor: COLOURS.PALE_PEACH
	},
	borderColorWhite: {
		borderColor: COLOURS.WHITE
	},
	borderColorTealishBlue: {
		borderColor: COLOURS.TEALISH_BLUE
	},
	borderColorDarkGreen: {
		borderColor: COLOURS.DARK_GREEN
	},
	borderColorIsabelline: {
		borderColor: COLOURS.ISABELLINE
	},
	bordercolorShinySilver:{
		borderColor: COLOURS.SHINY_SILVER
	},
	borderColorLogoYellow: {
		borderColor: COLOURS.LOGO_YELLOW,
	},
	borderColorLogoRed: {
		borderColor: COLOURS.LOGO_RED,
	},
	borderLeftColorGreen: {
		borderLeftColor: COLOURS.TOAST_GREEN,
	},
	borderLeftColorRed: {
		borderLeftColor: COLOURS.TOAST_RED,
	},
	borderRightColorRed: {
		borderRightColor: COLOURS.TOAST_RED,
	},


	borderColorElectricViolet: {
		borderColor: COLOURS.ELECTRIC_VIOLET
	},
	borderBottomColorTopaz: {
		borderBottomColor: COLOURS.TOPAZ
	},
	borderBottomColorLiteGrey: {
		borderBottomColor: COLOURS.LITE_GREY
	},
	borderBottomColorGrey: {
		borderBottomColor: COLOURS.GREY
	},
	borderTopColorTopaz: {
		borderTopColor: COLOURS.TOPAZ
	},

	borderColorHaiti: {
		borderColor: COLOURS.HAITI
	},
	borderColorSpringGreen: {
		borderColor: COLOURS.SPRING_GREEN
	},
	borderColorBlueViolet: {
		borderColor: COLOURS.BLUE_VIOLET
	},
	borderColorPrimary:{
		borderColor: COLOURS.PRIMARY_COLOR
	},

	// letter spacing
	letterSpacingNormal: {
		// letterSpacing: 0.2
	},
	letterSpacingMinus2: {
		letterSpacing: -0.2
	},
	letterSpacing: {
		letterSpacing: 1
	},

	// color
	colorWhite: {
		color: COLOURS.WHITE
	},

	colorTealishBlue: {
		color: COLOURS.TEALISH_BLUE
	},
	colorGreyNickel: {
		color: COLOURS.GREY_NICKEL
	},
	colorLogoRed: {
		color: COLOURS.LOGO_RED
	},
	colorLogoYellow: {
		color: COLOURS.LOGO_YELLOW
	},
	colorDarkGrey: {
		color: COLOURS.DARK_GREY
	},
	colorDarkJungleGreen: {
		color: COLOURS.DARK_JUNGLE_GREEN
	},
	colorDarkLiverLight: {
		color: COLOURS.DARK_LIVER_LIGHT
	},

	colorDarkBlack: {
		color: COLOURS.DARK_BLACK
	},
	colorSilverCoin: {
		color: COLOURS.SILVER_COIN
	},
	colorDavyGrey: {
		color: COLOURS.DAVY_GREY
	},
	colorGrey: {
		color: COLOURS.GREY
	},
	colorPlatinum: {
		color: COLOURS.PLATINUM
	},
	colorPrimary: {
		color: COLOURS.PRIMARY_COLOR
	},
	colorGreyGoose: {
		color: COLOURS.GREY_GOOSE
	},
	colorPorcelain: {
		color: COLOURS.PORCELAIN
	},
	colorChromeYellow:{
		color: COLOURS.CHROME_YELLOW
	},
	colorBoulder: {
		color: COLOURS.BOULDER
	},

	colorBlackCow: {
		color: COLOURS.BLACK_COW
	},
	colorMirage: {
		color: COLOURS.MIRAGE
	},
	colorIridium: {
		color: COLOURS.IRIDIUM
	},
	colorPurplyBlue: {
		color: COLOURS.PURPLY_BLUE
	},
	colorNavy: {
		color: COLOURS.NAVY
	},
	colorSpanishYellow: {
		color: COLOURS.SPANISH_YELLOW
	},
	colorRaisinBlack: {
		color: COLOURS.RAISIN_BLACK
	},
	colorCarminePink: {
		color: COLOURS.CARMINE_PINK
	},
	colorBlack: {
		color: COLOURS.BLACK
	},
	colorOnyx: {
		color: COLOURS.ONYX
	},
	colorThunder: {
		color: COLOURS.THUNDER
	},
	colorDarkLiver: {
		color: COLOURS.DARK_LIVER
	},
	colorDune: {
		color: COLOURS.DUNE
	},
	colorMirage: {
		color: COLOURS.MIRAGE
	},



	// background Color
	backgroundColorWhite: {
		backgroundColor: COLOURS.WHITE
	},
	backgroundColorMaastrichtBlue: {
		backgroundColor: COLOURS.MAASTRICHT_BLUE
	},
	backgroundColorUCLAblueSolid: {
		backgroundColor: COLOURS.UCLA_BLUE_SOLD
	},
	backgroundColorWhite40: {
		backgroundColor: COLOURS.WHITE40
	},
	backgroundColorBlack: {
		backgroundColor: COLOURS.BLACK
	},
	backgroundColorPorcelain: {
		backgroundColor: COLOURS.PORCELAIN
	},
	backgroundColorCultured: {
		backgroundColor: COLOURS.CULTURED
	},
	backgroundColorIsabelline: {
		backgroundColor: COLOURS.ISABELLINE
	},
	backgroundColorPrimary: {
		backgroundColor: COLOURS.PRIMARY_COLOR
	},
	backgroundColorSpanishYellow: {
		backgroundColor: COLOURS.SPANISH_YELLOW
	},
	backgroundColorCromeYellow: {
		backgroundColor: COLOURS.CHROME_YELLOW
	},
	backgroundColorMaximumYellowRed: {
		backgroundColor: COLOURS.MAXIMUM_YELLOW_RED
	},
	backgroundColorLogoRed: {
		backgroundColor: COLOURS.LOGO_RED
	},
	backgroundColorLightLogoRed: {
		backgroundColor: COLOURS.LIGHT_LOGO_RED
	},
	backgroundColorCyanBlue: {
		backgroundColor: COLOURS.CYAN_BLUE
	},
	backgroundColorBlur: {
		backgroundColor: COLOURS.BLUR
	},
	backgroundColorMercury: {
		backgroundColor: COLOURS.MERCURY
	},
	backgroundColorBlueChalk: {
		backgroundColor: COLOURS.BLUE_CHALK
	},
	backgroundColorDavyGrey: {
		backgroundColor: COLOURS.DAVY_GREY
	},
	backgroundColorSilverCoin:{
		backgroundColor:COLOURS.SILVER_COIN
	},
	backgroundColorNavyBlue: {
		backgroundColor: COLOURS.NAVY
	},
	backgroundColorSensationalWhite:{
		backgroundColor: COLOURS.SENSATIONAL_WHITE
	},
	backgroundColorNavy:{
		backgroundColor: COLOURS.NAVY
	},
	backgroundColorGhost: {
		backgroundColor: COLOURS.GHOST
	},
	backgroundColorGrey: {
		backgroundColor: COLOURS.GREY
	},
	backgroundColorPeriwinkleGrey: {
		backgroundColor: COLOURS.PERIWINKLE_GREY
	},
	backgroundColorSoftPeach: {
		backgroundColor: COLOURS.SOFT_PEACH
	},
	backgroundColorPearl: {
		backgroundColor: COLOURS.PEARL
	},
	backgroundColorPalePeach: {
		backgroundColor: COLOURS.PALE_PEACH
	},
	backgroundColorDustStorm: {
		backgroundColor: COLOURS.DUST_STORM
	},
	backgroundColorLogoYellow: {
		backgroundColor: COLOURS.LOGO_YELLOW
	},
	backgroundColorBananaMania: {
		backgroundColor: COLOURS.BANANA_MANIA
	},
	backgroundColorLightCream: {
		backgroundColor: COLOURS.LIGHT_CREAM
	},
	backgroundColorEggSour: {
		backgroundColor: COLOURS.EGG_SOUR
	},
	backgroundColorBlueZodiac: {
		backgroundColor: COLOURS.BLUE_ZODIAC
	},
	backgroundColorLavenderMist: {
		backgroundColor: COLOURS.LAVENDER_MIST
	},
	backgroundColorTitanWhite: {
		backgroundColor: COLOURS.TITAN_WHITE
	},
	backgroundColorGulfBlue: {
		backgroundColor: COLOURS.GULF_BLUE
	},
	backgroundColorDune: {
		backgroundColor: COLOURS.DUNE
	},
	backgroundColorLinkWater: {
		backgroundColor: COLOURS.LINK_WATER
	},
	backgroundColorCloudBurst: {
		backgroundColor: COLOURS.CLOUD_BURST
	},
	backgroundTransparent: {
		backgroundColor: 'transparent'
	},
	backgroundColorRoseWhite: {
		backgroundColor: COLOURS.ROSE_WHITE
	},
	backgroundColorSilver: {
		backgroundColor: COLOURS.SILVER
	},
	backgroundColorSpringWood: {
		backgroundColor: COLOURS.SPRING_WOOD
	},
	backgroundColorWhiteSmoke: {
		backgroundColor: COLOURS.WHITE_SMOKE
	},
	backgroundColorEarlyDawn: {
		backgroundColor: COLOURS.EARLY_DAWN
	},
	backgroundColorFog: {
		backgroundColor: COLOURS.FOG
	},
	backgroundColorOasis: {
		backgroundColor: COLOURS.OASIS
	},
	backgroundColorWater: {
		backgroundColor: COLOURS.WATER
	},
	backgroundColorHawkesBlue: {
		backgroundColor: COLOURS.HAWKES_BLUE
	},
	backgroundColorDeepSaphire: {
		backgroundColor: COLOURS.DEEP_SAPHIRE
	},
	backgroundColorAliceBlue: {
		backgroundColor: COLOURS.ALICE_BLUE
	},
	backgroundColorDawnPink: {
		backgroundColor: COLOURS.DAWN_PINK
	},
	backgroundColorCatskillWhite: {
		backgroundColor: COLOURS.CATSKILL_WHITE
	},
	backgroundColorLilyWhite: {
		backgroundColor: COLOURS.LILY_WHITE
	},
	backgroundColorSnowDrift: {
		backgroundColor: COLOURS.SNOW_DRIFT
	},
	backgroundColorVistaWhite: {
		backgroundColor: COLOURS.VISTA_WHITE
	},
	backgroundColorWhiteRock: {
		backgroundColor: COLOURS.WHITE_ROCK
	},
	backgroundColorToastGreen: {
		backgroundColor: COLOURS.TOAST_GREEN
	},
	backgroundColorToastRed: {
		backgroundColor: COLOURS.TOAST_RED
	},
	backgroundColorCaribbeanGreen: {
		backgroundColor: COLOURS.CARIBBEAN_GREEN
	},
	backgroundColorTransparent: {
		backgroundColor: COLOURS.TRANSPARENT
	},
	backgroundColorNeonBlue: {
		backgroundColor: COLOURS.NEON_BLUE
	},
	backgroundColorFloralWhite: {
		backgroundColor: COLOURS.FLORAL_WHITE
	},
	backgroundColorDairyGreen: {
		backgroundColor: COLOURS.DAIRY_GREEN
	},
	backgroundColorEggShell: {
		backgroundColor: COLOURS.EGG_SHELL
	},
	backgroundColorVeryLightPink: {
		backgroundColor: COLOURS.VERY_LIGHT_PINK
	},
	backgroundColorCarminePink: {
		backgroundColor: COLOURS.CARMINE_PINK
	},

	//margin 
	margin2: {
		margin: CONSTANTS.Width2
	},
	margin16: {
		margin: CONSTANTS.Width16
	},
	margin24: {
		margin: CONSTANTS.Width24
	},

	//marginVertical
	marginVertical8: {
		marginVertical: CONSTANTS.Width8
	},
	marginVertical16: {
		marginVertical: CONSTANTS.Width16
	},
	marginVertical24: {
		marginVertical: CONSTANTS.Width24
	},
	marginVertical32: {
		marginVertical: CONSTANTS.Width32
	},

	// margin horizontal
	marginHorizontal0: {
		marginHorizontal: CONSTANTS.Width0
	},
	marginHorizontal2: {
		marginHorizontal: CONSTANTS.Width2
	},
	marginHorizontal16: {
		marginHorizontal: CONSTANTS.Width16
	},
	marginHorizontal8: {
		marginHorizontal: CONSTANTS.Width8
	},
	marginHorizontal4: {
		marginHorizontal: CONSTANTS.Width4
	},
	marginHorizontal24: {
		marginHorizontal: CONSTANTS.Width24
	},
	marginHorizontal28: {
		marginHorizontal: CONSTANTS.Width28
	},
	marginHorizontal30: {
		marginHorizontal: CONSTANTS.Width30
	},
	marginHorizontal62: {
		marginHorizontal: CONSTANTS.Width62
	},

	// margin top
	marginTop2: {
		marginTop: CONSTANTS.Width2
	},
	marginTop4: {
		marginTop: CONSTANTS.Width4
	},
	marginTop5: {
		marginTop: CONSTANTS.Width5
	},
	marginTop6: {
		marginTop: CONSTANTS.Width6
	},
	marginTop7: {
		marginTop: CONSTANTS.Width7
	},
	marginTop8: {
		marginTop: CONSTANTS.Width8
	},
	marginTop10: {
		marginTop: CONSTANTS.Width10
	},
	marginTop11: {
		marginTop: CONSTANTS.Width11
	},
	marginTop12: {
		marginTop: CONSTANTS.Width12
	},
	marginTop13: {
		marginTop: CONSTANTS.Width13
	},
	marginTop14: {
		marginTop: CONSTANTS.Width14
	},
	marginTop16: {
		marginTop: CONSTANTS.Width16
	},
	marginTop18: {
		marginTop: CONSTANTS.Width18
	},
	marginTop19: {
		marginTop: CONSTANTS.Width19
	},
	marginTop20: {
		marginTop: CONSTANTS.Width20
	},
	marginTop22: {
		marginTop: CONSTANTS.Width22
	},
	marginTop24: {
		marginTop: CONSTANTS.Width24
	},
	marginTop27: {
		marginTop: CONSTANTS.Width27
	},
	marginTop28: {
		marginTop: CONSTANTS.Width28
	},
	marginTop29: {
		marginTop: CONSTANTS.Width29
	},
	marginTop30: {
		marginTop: CONSTANTS.Width30
	},
	marginTop32: {
		marginTop: CONSTANTS.Width32
	},
	marginTop35: {
		marginTop35: CONSTANTS.Width35
	},
	marginTop39: {
		marginTop: CONSTANTS.Width39
	},
	marginTop40: {
		marginTop: CONSTANTS.Width40
	},
	marginTop46: {
		marginTop: CONSTANTS.Width46
	},
	marginTop48: {
		marginTop: CONSTANTS.Width48
	},
	marginTop54: {
		marginTop: CONSTANTS.Width54
	},
	marginTop56: {
		marginTop: CONSTANTS.Width56
	},
	marginTop57: {
		marginTop: CONSTANTS.Width57
	},
	marginTop58: {
		marginTop: CONSTANTS.Width58
	},
	marginTop59: {
		marginTop: CONSTANTS.Width59
	},
	marginTop62: {
		marginTop: CONSTANTS.Width62
	},
	marginTop64: {
		marginTop: CONSTANTS.Width64
	},
	marginTop70: {
		marginTop: CONSTANTS.Width70
	},
	marginTop71: {
		marginTop: CONSTANTS.Width71
	},
	marginTop80: {
		marginTop: CONSTANTS.Width80
	},
	marginTop86: {
		marginTop: CONSTANTS.Width86
	},
	marginTop88: {
		marginTop: CONSTANTS.Width88
	},
	marginTop98: {
		marginTop: CONSTANTS.Width98
	},
	marginTop111: {
		marginTop: CONSTANTS.Width111
	},
	marginTop135: {
		marginTop: CONSTANTS.Width135
	},
	marginTop136: {
		marginTop: CONSTANTS.Width136
	},
	marginTop478: {
		marginTop: CONSTANTS.Width478
	},

	marginTop502: {
		marginTop: CONSTANTS.Width502
	},
	marginTopMinus2: {
		marginTop: CONSTANTS.WidthMinus2
	},
	marginTopMinus4: {
		marginTop: CONSTANTS.WidthMinus4
	},
	marginTopMinus8: {
		marginTop: CONSTANTS.WidthMinus8
	},
	marginTopMinus14: {
		marginTop: CONSTANTS.WidthMinus14
	},
	marginTopMinus16: {
		marginTop: CONSTANTS.WidthMinus16
	},
	marginTopMinus24: {
		marginTop: CONSTANTS.WidthMinus24
	},
	marginTopMinus32: {
		marginTop: -CONSTANTS.Width32
	},
	marginTopMinus60: {
		marginTop: CONSTANTS.WidthMinus60
	},

	//margin horizondal minus 
	marginHorizondalMinus16: {
		marginTop: -CONSTANTS.Width16
	},

	// margin bottom
	marginBottomMinus4: {
		marginBottom: CONSTANTS.WidthMinus4
	},
	marginBottomMinus16: {
		marginBottom: CONSTANTS.WidthMinus16
	},
	marginBottom2: {
		marginBottom: CONSTANTS.Width2
	},
	marginBottom3: {
		marginBottom: CONSTANTS.Width3
	},
	marginBottom4: {
		marginBottom: CONSTANTS.Width4
	},
	marginBottom5: {
		marginBottom: CONSTANTS.Width5
	},
	marginBottom6: {
		marginBottom: CONSTANTS.Width6
	},
	marginBottom8: {
		marginBottom: CONSTANTS.Width8
	},
	marginBottom12: {
		marginBottom: CONSTANTS.Width12
	},
	marginBottom10: {
		marginBottom: CONSTANTS.Width10
	},
	marginBottom14: {
		marginBottom: CONSTANTS.Width14
	},
	marginBottom16: {
		marginBottom: CONSTANTS.Width16
	},
	marginBottom18: {
		marginBottom: CONSTANTS.Width18
	},
	marginBottom19: {
		marginBottom: CONSTANTS.Width19
	},
	marginBottom20: {
		marginBottom: CONSTANTS.Width20
	},
	marginBottom22: {
		marginBottom: CONSTANTS.Width22
	},
	marginBottom24: {
		marginBottom: CONSTANTS.Width24
	},
	marginBottom26: {
		marginBottom: CONSTANTS.Width26
	},
	marginBottom28: {
		marginBottom: CONSTANTS.Width28
	},
	marginBottom32: {
		marginBottom: CONSTANTS.Width32
	},
	marginBottom38: {
		marginBottom: CONSTANTS.Width38
	},
	marginBottom40: {
		marginBottom: CONSTANTS.Width40
	},
	marginBottom48: {
		marginBottom: CONSTANTS.Width48
	},
	marginBottom50: {
		marginBottom: CONSTANTS.Width50
	},
	marginBottom57: {
		marginBottom: CONSTANTS.Width57
	},
	marginBottom59: {
		marginBottom: CONSTANTS.Width59
	},
	marginBottom60: {
		marginBottom: CONSTANTS.Width60
	},
	marginBottom62: {
		marginBottom: CONSTANTS.Width62
	},
	marginBottom66: {
		marginBottom: CONSTANTS.Width66
	},
	bottom24: {
		bottom: CONSTANTS.Width24
	},
	bottom29: {
		bottom: CONSTANTS.Width29
	},
	marginBottom70: {
		marginBottom: CONSTANTS.Width70
	},
	marginBottom72: {
		marginBottom: CONSTANTS.Width72
	},
	marginBottom86: {
		marginBottom: CONSTANTS.Width86
	},
	marginBottom150: {
		marginBottom: CONSTANTS.Width150
	},

	// marginLeft
	marginLeftMinus8: {
		marginLeft: CONSTANTS.WidthMinus8
	},
	marginLeft2: {
		marginLeft: CONSTANTS.Width2
	},
	marginLeft4: {
		marginLeft: CONSTANTS.Width4
	},
	marginLeft6: {
		marginLeft: CONSTANTS.Width6
	},
	marginLeft8: {
		marginLeft: CONSTANTS.Width8
	},
	marginLeft10: {
		marginLeft: CONSTANTS.Width10
	},
	marginLeft11: {
		marginLeft: CONSTANTS.Width11
	},
	marginLeft12: {
		marginLeft: CONSTANTS.Width12
	},
	marginLeft16: {
		marginLeft: CONSTANTS.Width16
	},
	marginLeft20: {
		marginLeft: CONSTANTS.Width20
	},
	marginLeft22: {
		marginLeft: CONSTANTS.Width22
	},
	marginLeft24: {
		marginLeft: CONSTANTS.Width24
	},
	marginLeft26: {
		marginLeft: CONSTANTS.Width26
	},
	marginLeft27: {
		marginLeft: CONSTANTS.Width27
	},
	marginLeft32: {
		marginLeft: CONSTANTS.Width32
	},
	marginLeft40: {
		marginLeft: CONSTANTS.Width40
	},
	marginLeft44: {
		marginLeft: CONSTANTS.Width44
	},
	marginLeft73: {
		marginLeft: CONSTANTS.Width73
	},

	marginLeft75: {
		marginLeft: CONSTANTS.Width75
	},
	marginLeft77: {
		marginLeft: CONSTANTS.Width77
	},
	marginLeft210: {
		marginLeft: CONSTANTS.Width210
	},

	// marginRight
	marginRight3: {
		marginRight: CONSTANTS.Width3
	},
	marginRight4: {
		marginRight: CONSTANTS.Width4
	},
	marginRight6: {
		marginRight: CONSTANTS.Width6
	},
	marginRight8: {
		marginRight: CONSTANTS.Width8
	},
	marginRight10: {
		marginRight: CONSTANTS.Width10
	},
	marginRight11: {
		marginRight: CONSTANTS.Width11
	},
	marginRight12: {
		marginRight: CONSTANTS.Width12
	},
	marginRight16: {
		marginRight: CONSTANTS.Width16
	},
	marginRight21: {
		marginRight: CONSTANTS.Width21
	},
	marginRight24: {
		marginRight: CONSTANTS.Width24
	},
	marginRight32: {
		marginRight: CONSTANTS.Width32
	},
	marginRight44: {
		marginRight: CONSTANTS.Width44
	},
	marginRight64: {
		marginRight: CONSTANTS.Width64
	},
	marginRight84: {
		marginRight: CONSTANTS.Width84
	},
	marginRight88: {
		marginRight: CONSTANTS.Width88
	},
	marginRight134: {
		marginRight: CONSTANTS.Width134
	},

	// minus margins
	marginRightMinus12: {
		marginRight: -CONSTANTS.Width12
	},


	// padding right
	paddingRight20: {
		paddingRight: CONSTANTS.Width20
	},
	paddingRight24: {
		paddingRight: CONSTANTS.Width24
	},
	paddingRight38: {
		paddingRight: CONSTANTS.Width38
	},
	paddingRight40: {
		paddingRight: CONSTANTS.Width40
	},
	paddingRight62: {
		paddingRight: CONSTANTS.Width62
	},

	// padding bottom
	paddingBottom4: {
		paddingBottom: CONSTANTS.Width4
	},
	paddingBottom8: {
		paddingBottom: CONSTANTS.Width8
	},
	paddingBottom9: {
		paddingBottom: CONSTANTS.Width9
	},
	paddingBottom12: {
		paddingBottom: CONSTANTS.Width12
	},
	paddingBottom14: {
		paddingBottom: CONSTANTS.Width14
	},
	paddingBottom16: {
		paddingBottom: CONSTANTS.Width16
	},
	paddingBottom20: {
		paddingBottom: CONSTANTS.Width20
	},
	paddingBottom24: {
		paddingBottom: CONSTANTS.Width24
	},
	paddingBottom32: {
		paddingBottom: CONSTANTS.Width32
	},
	paddingBottom38: {
		paddingBottom: CONSTANTS.Width38
	},
	paddingBottom48: {
		paddingBottom: CONSTANTS.Width48
	},
	paddingBottom56: {
		paddingBottom: CONSTANTS.Width56
	},
	paddingBottom64: {
		paddingBottom: CONSTANTS.Width64
	},
	paddingBottom74: {
		paddingBottom: CONSTANTS.Width74
	},
	paddingBottom80: {
		paddingBottom: CONSTANTS.Width80
	},
	paddingBottom86: {
		paddingBottom: CONSTANTS.Width86
	},
	paddingBottom96: {
		paddingBottom: CONSTANTS.Width96
	},
	paddingBottom120: {
		paddingBottom: CONSTANTS.Width120
	},
	paddingBottom153: {
		paddingBottom: CONSTANTS.Width153
	},
	paddingBottom162: {
		paddingBottom: CONSTANTS.Width162
	},
	paddingBottom180: {
		paddingBottom: CONSTANTS.Width180
	},
	paddingBottom184: {
		paddingBottom: CONSTANTS.Width184
	},

	// padding top
	paddingTop2: {
		paddingTop: CONSTANTS.Width2
	},
	paddingTop4: {
		paddingTop: CONSTANTS.Width4
	},
	paddingTop8: {
		paddingTop: CONSTANTS.Width8
	},
	paddingTop10: {
		paddingTop: CONSTANTS.Width10
	},
	paddingTop12: {
		paddingTop: CONSTANTS.Width12
	},
	paddingTop13: {
		paddingTop: CONSTANTS.Width13
	},
	paddingTop16: {
		paddingTop: CONSTANTS.Width16
	},
	paddingTop18: {
		paddingTop: CONSTANTS.Width18
	},
	paddingTop20: {
		paddingTop: CONSTANTS.Width20
	},
	paddingTop22: {
		paddingTop: CONSTANTS.Width22
	},
	paddingTop24: {
		paddingTop: CONSTANTS.Width24
	},
	paddingTop26: {
		paddingTop: CONSTANTS.Width26
	},
	paddingTop28: {
		paddingTop: CONSTANTS.Width28
	},
	paddingTop32: {
		paddingTop: CONSTANTS.Width32
	},
	paddingTop35: {
		paddingTop: CONSTANTS.Width35
	},
	paddingTop36: {
		paddingTop: CONSTANTS.Width36
	},
	paddingTop40: {
		paddingTop: CONSTANTS.Width40
	},
	paddingTop44: {
		paddingTop: CONSTANTS.Width44
	},
	paddingTop46: {
		paddingTop: CONSTANTS.Width46
	},
	paddingTop48: {
		paddingTop: CONSTANTS.Width48
	},
	paddingTop52: {
		paddingTop: CONSTANTS.Width52
	},
	paddingTop56: {
		paddingTop: CONSTANTS.Width56
	},
	paddingTop64: {
		paddingTop: CONSTANTS.Width64
	},
	paddingTop66: {
		paddingTop: CONSTANTS.Width66
	},
	paddingTop76: {
		paddingTop: CONSTANTS.Width76
	},
	paddingTop86: {
		paddingTop: CONSTANTS.Width86
	},
	paddingTop100: {
		paddingTop: CONSTANTS.Width100
	},
	paddingTop156: {
		paddingTop: CONSTANTS.Width156
	},
	paddingTop207: {
		paddingTop: CONSTANTS.Width207
	},

	// padding left
	paddingLeft2: {
		paddingLeft: CONSTANTS.Width2
	},
	paddingLeft7: {
		paddingLeft: CONSTANTS.Width7
	},
	paddingLeft10: {
		paddingLeft: CONSTANTS.Width10
	},
	paddingLeft19: {
		paddingLeft: CONSTANTS.Width19
	},
	paddingLeft20: {
		paddingLeft: CONSTANTS.Width20
	},
	paddingLeft31: {
		paddingLeft: CONSTANTS.Width31
	},
	paddingLeft32: {
		paddingLeft: CONSTANTS.Width32
	},
	paddingLeft40: {
		paddingLeft: CONSTANTS.Width40
	},
	paddingLeft48: {
		paddingLeft: CONSTANTS.Width48
	},
	paddingLeft52: {
		paddingLeft: CONSTANTS.Width52
	},
	paddingLeft82: {
		paddingLeft: CONSTANTS.Width82
	},

	// width
	heightWidth2: {
		width: CONSTANTS.Width2,
		height: CONSTANTS.Width2,
	},
	heightWidth4: {
		width: CONSTANTS.Width4,
		height: CONSTANTS.Width4,
	},
	heightWidth8: {
		width: CONSTANTS.Width8,
		height: CONSTANTS.Width8,
	},
	heightWidth10: {
		width: CONSTANTS.Width10,
		height: CONSTANTS.Width10,
	},
	heightWidth12: {
		width: CONSTANTS.Width12,
		height: CONSTANTS.Width12,
	},
	heightWidth14: {
		width: CONSTANTS.Width14,
		height: CONSTANTS.Width14,
	},
	heightWidth16: {
		width: CONSTANTS.Width16,
		height: CONSTANTS.Width16,
	},
	heightWidth18: {
		width: CONSTANTS.Width18,
		height: CONSTANTS.Width18,
	},
	heightWidth20: {
		width: CONSTANTS.Width20,
		height: CONSTANTS.Width20,
	},
	heightWidth24: {
		width: CONSTANTS.Width24,
		height: CONSTANTS.Width24,
	},
	heightWidth28: {
		width: CONSTANTS.Width28,
		height: CONSTANTS.Width28,
	},
	heightWidth31: {
		width: CONSTANTS.Width31,
		height: CONSTANTS.Width31,
	},
	heightWidth32: {
		width: CONSTANTS.Width32,
		height: CONSTANTS.Width32,
	},
	heightWidth34: {
		width: CONSTANTS.Width34,
		height: CONSTANTS.Width34,
	},
	heightWidth36: {
		width: CONSTANTS.Width36,
		height: CONSTANTS.Width36,
	},
	heightWidth38: {
		width: CONSTANTS.Width38,
		height: CONSTANTS.Width38,
	},
	heightWidth40: {
		width: CONSTANTS.Width40,
		height: CONSTANTS.Width40,
	},
	heightWidth42: {
		width: CONSTANTS.Width42,
		height: CONSTANTS.Width42,
	},
	heightWidth43: {
		width: CONSTANTS.Width43,
		height: CONSTANTS.Width43,
	},
	heightWidth44: {
		width: CONSTANTS.Width44,
		height: CONSTANTS.Width44,
	},
	heightWidth48: {
		width: CONSTANTS.Width48,
		height: CONSTANTS.Width48,
	},
	heightWidth56: {
		width: CONSTANTS.Width56,
		height: CONSTANTS.Width56,
	},
	heightWidth64: {
		width: CONSTANTS.Width64,
		height: CONSTANTS.Width64,
	},
	heightWidth72: {
		width: CONSTANTS.Width72,
		height: CONSTANTS.Width72,
	},
	heightWidth85: {
		width: CONSTANTS.Width85,
		height: CONSTANTS.Width85,
	},
	heightWidth88: {
		width: CONSTANTS.Width88,
		height: CONSTANTS.Width88,
	},
	heightWidth94: {
		width: CONSTANTS.Width94,
		height: CONSTANTS.Width94,
	},
	heightWidth102: {
		width: CONSTANTS.Width102,
		height: CONSTANTS.Width102,
	},
	heightWidth104: {
		width: CONSTANTS.Width104,
		height: CONSTANTS.Width104,
	},
	heightWidth108: {
		width: CONSTANTS.Width108,
		height: CONSTANTS.Width108,
	},
	heightWidth116: {
		width: CONSTANTS.Width116,
		height: CONSTANTS.Width116,
	},
	heightWidth192: {
		width: CONSTANTS.Width192,
		height: CONSTANTS.Width198,
	},
	heightWidth204: {
		width: CONSTANTS.Width204,
		height: CONSTANTS.Width204,
	},
	heightWidth290: {
		width: CONSTANTS.Width290,
		height: CONSTANTS.Width290,
	},

	// width
	width: {
		width: CONSTANTS.Width
	},
	width1: {
		width: CONSTANTS.Width1
	},
	width3: {
		width: CONSTANTS.Width3
	},
	width6: {
		width: CONSTANTS.Width6
	},
	width12: {
		width: CONSTANTS.Width12
	},
	Width16: {
		width: CONSTANTS.Width16
	},
	width18: {
		width: CONSTANTS.Width18
	},
	width20: {
		width: CONSTANTS.Width20
	},
	width24: {
		width: CONSTANTS.Width24
	},
	width25: {
		width: CONSTANTS.Width25
	},
	width55: {
		width: CONSTANTS.Width55
	},
	width70: {
		width: CONSTANTS.Width70
	},
	width71: {
		width: CONSTANTS.Width71
	},
	Width75: {
		width: CONSTANTS.Width75
	},
	Width82: {
		width: CONSTANTS.Width82
	},
	Width113: {
		width: CONSTANTS.Width113
	},
	width115: {
		width: CONSTANTS.Width115
	},
	width120: {
		width: CONSTANTS.Width120
	},
	width127: {
		width: CONSTANTS.Width127
	},
	width140: {
		width: CONSTANTS.Width140
	},
	Width153: {
		width: CONSTANTS.Width153
	},
	Width155: {
		width: CONSTANTS.Width155
	},
	Width164: {
		width: CONSTANTS.Width164
	},
	width180: {
		width: CONSTANTS.Width180
	},
	width182: {
		width: CONSTANTS.Width182
	},
	width184: {
		width: CONSTANTS.Width184
	},
	width188: {
		width: CONSTANTS.Width188
	},
	Width191: {
		width: CONSTANTS.Width191
	},
	width192: {
		width: CONSTANTS.Width192
	},
	width194: {
		width: CONSTANTS.Width194
	},
	width196: {
		width: CONSTANTS.Width196
	},
	Width28: {
		width: CONSTANTS.Width28
	},
	Width32: {
		width: CONSTANTS.Width32
	},
	Width34: {
		width: CONSTANTS.Width34
	},
	Width35: {
		width: CONSTANTS.Width35
	},
	Width36: {
		width: CONSTANTS.Width36
	},
	Width38: {
		width: CONSTANTS.Width38
	},
	Width40: {
		width: CONSTANTS.Width40
	},
	Width44: {
		width: CONSTANTS.Width44
	},
	Width48: {
		width: CONSTANTS.Width48
	},
	Width52: {
		width: CONSTANTS.Width52
	},
	Width54: {
		width: CONSTANTS.Width54
	},
	Width56: {
		width: CONSTANTS.Width56
	},
	Width58: {
		width: CONSTANTS.Width58
	},
	Width59: {
		width: CONSTANTS.Width59
	},
	Width64: {
		width: CONSTANTS.Width64
	},
	Width65: {
		width: CONSTANTS.Width65
	},
	Width72: {
		width: CONSTANTS.Width72
	},
	Width78: {
		width: CONSTANTS.Width78
	},
	Width80: {
		width: CONSTANTS.Width80
	},
	Width84: {
		width: CONSTANTS.Width84
	},
	Width89: {
		width: CONSTANTS.Width89
	},
	Width90: {
		width: CONSTANTS.Width90
	},
	Width93: {
		width: CONSTANTS.Width93
	},
	width94: {
		width: CONSTANTS.Width94
	},
	width96: {
		width: CONSTANTS.Width96
	},
	width97: {
		width: CONSTANTS.Width97
	},
	Width98: {
		width: CONSTANTS.Width98
	},
	Width99: {
		width: CONSTANTS.Width99
	},
	Width100: {
		width: CONSTANTS.Width100
	},
	Width104: {
		width: CONSTANTS.Width104
	},
	Width106: {
		width: CONSTANTS.Width106
	},
	width107: {
		width: CONSTANTS.Width107
	},
	Width110: {
		width: CONSTANTS.Width110
	},
	Width118: {
		width: CONSTANTS.Width118
	},
	Width160: {
		width: CONSTANTS.Width160
	},
	Width126: {
		width: CONSTANTS.Width126
	},
	Width130: {
		width: CONSTANTS.Width130
	},
	Width132: {
		width: CONSTANTS.Width132
	},
	Width134: {
		width: CONSTANTS.Width134
	},
	Width136: {
		width: CONSTANTS.Width136
	},
	Width138: {
		width: CONSTANTS.Width138
	},
	Width140: {
		width: CONSTANTS.Width140
	},
	Width142: {
		width: CONSTANTS.Width142
	},
	Width148: {
		width: CONSTANTS.Width148
	},
	Width156: {
		width: CONSTANTS.Width156
	},
	Width162: {
		width: CONSTANTS.Width162
	},
	width170: {
		width: CONSTANTS.Width170
	},
	width173: {
		width: CONSTANTS.Width173
	},
	width177: {
		width: CONSTANTS.Width177
	},
	width193: {
		width: CONSTANTS.Width193
	},
	width197: {
		width: CONSTANTS.Width197
	},
	width200: {
		width: CONSTANTS.Width200
	},
	width203: {
		width: CONSTANTS.Width203
	},
	width206: {
		width: CONSTANTS.Width206
	},
	width207: {
		width: CONSTANTS.Width207
	},
	width210: {
		width: CONSTANTS.Width210
	},
	width216: {
		width: CONSTANTS.Width216
	},
	width218: {
		width: CONSTANTS.Width218
	},
	width224: {
		width: CONSTANTS.Width224
	},
	width231: {
		width: CONSTANTS.Width231
	},
	Width246: {
		width: CONSTANTS.Width246
	},
	width236: {
		width: CONSTANTS.Width236
	},
	width244: {
		width: CONSTANTS.Width244
	},
	width242: {
		width: CONSTANTS.Width242
	},
	width250: {
		width: CONSTANTS.Width250
	},
	width258: {
		width: CONSTANTS.Width258
	},
	width263: {
		width: CONSTANTS.Width263
	},
	width264: {
		width: CONSTANTS.Width264
	},
	width268: {
		width: CONSTANTS.Width268
	},

	width290: {
		width: CONSTANTS.Width290
	},
	width295: {
		width: CONSTANTS.Width295
	},
	width270: {
		width: CONSTANTS.Width270
	},
	width272: {
		width: CONSTANTS.Width272
	},
	width273: {
		width: CONSTANTS.Width273
	},
	width277: {
		width: CONSTANTS.Width277
	},
	width280: {
		width: CONSTANTS.Width280
	},
	width281: {
		width: CONSTANTS.Width281
	},
	width286: {
		width: CONSTANTS.Width286
	},
	width283: {
		width: CONSTANTS.Width283
	},
	width291: {
		width: CONSTANTS.Width291
	},
	width296: {
		width: CONSTANTS.Width296
	},
	width298: {
		width: CONSTANTS.Width298
	},
	width304: {
		width: CONSTANTS.Width304
	},
	width310: {
		width: CONSTANTS.Width310
	},
	width312: {
		width: CONSTANTS.Width312
	},
	width326: {
		width: CONSTANTS.Width326
	},
	Width327: {
		width: CONSTANTS.Width327
	},
	Width328: {
		width: CONSTANTS.Width328
	},
	width360: {
		width: CONSTANTS.Width360
	},

	// height
	height1: {
		height: StyleSheet.hairlineWidth * 1
	},
	height2: {
		height: CONSTANTS.Width2
	},
	height3: {
		height: CONSTANTS.Width3
	},
	height4: {
		height: CONSTANTS.Width4
	},
	height5: {
		height: CONSTANTS.Width5
	},
	height6: {
		height: CONSTANTS.Width6
	},
	height8: {
		height: CONSTANTS.Width8
	},
	height10: {
		height: CONSTANTS.Width10
	},
	height11: {
		height: CONSTANTS.Width11
	},
	height12: {
		height: CONSTANTS.Width12,
	},
	height15: {
		height: CONSTANTS.Width15
	},
	height16: {
		height: CONSTANTS.Width16
	},
	height17: {
		height: CONSTANTS.Width17
	},
	height18: {
		height: CONSTANTS.Width18
	},
	height20: {
		height: CONSTANTS.Width20
	},
	height22: {
		height: CONSTANTS.Width22
	},

	height24: {
		height: CONSTANTS.Width24
	},
	height25: {
		height: CONSTANTS.Width25
	},
	height26: {
		height: CONSTANTS.Width26
	},
	height28: {
		height: CONSTANTS.Width28
	},
	height30: {
		height: CONSTANTS.Width30
	},
	height32: {
		height: CONSTANTS.Width32
	},
	height31: {
		height: CONSTANTS.Width31
	},
	height34: {
		height: CONSTANTS.Width34
	},
	height35: {
		height: CONSTANTS.Width35
	},
	height36: {
		height: CONSTANTS.Width36
	},
	height37: {
		height: CONSTANTS.Width37
	},
	height38: {
		height: CONSTANTS.Width38
	},
	height40: {
		height: CONSTANTS.Width40
	},
	height43: {
		height: CONSTANTS.Width43
	},
	height44: {
		height: CONSTANTS.Width44
	},
	height48: {
		height: CONSTANTS.Width48
	},
	height49: {
		height: CONSTANTS.Width49,
	},
	height52: {
		height: CONSTANTS.Width52
	},
	height56: {
		height: CONSTANTS.Width56
	},
	height62: {
		height: CONSTANTS.Width62
	},
	height64: {
		height: CONSTANTS.Width64
	},
	height65: {
		height: CONSTANTS.Width65
	},
	height72: {
		height: CONSTANTS.Width72
	},
	height70: {
		height: CONSTANTS.Width70
	},
	height74: {
		height: CONSTANTS.Width74
	},
	height75: {
		height: CONSTANTS.Width75
	},
	height78: {
		height: CONSTANTS.Width78
	},
	height80: {
		height: CONSTANTS.Width80
	},
	height84: {
		height: CONSTANTS.Width84
	},
	height88: {
		height: CONSTANTS.Width88
	},
	height90: {
		height: CONSTANTS.Width90
	},
	height93: {
		height: CONSTANTS.Width93
	},
	height95: {
		height: CONSTANTS.Width95
	},
	height98: {
		height: CONSTANTS.Width98
	},
	height100: {
		height: CONSTANTS.Width100
	},
	height104: {
		height: CONSTANTS.Width104
	},
	height107: {
		height: CONSTANTS.Width107
	},
	height109: {
		height: CONSTANTS.Width109
	},
	height110: {
		height: CONSTANTS.Width110
	},
	height116: {
		height: CONSTANTS.Width116
	},
	height120: {
		height: CONSTANTS.Width120
	},
	height123: {
		height: CONSTANTS.Width123
	},
	height130: {
		height: CONSTANTS.Width130
	},
	height137: {
		height: CONSTANTS.Width137
	},
	height138: {
		height: CONSTANTS.Width138
	},
	height164: {
		height: CONSTANTS.Width164
	},
	height148: {
		height: CONSTANTS.Width148
	},
	height149: {
		height: CONSTANTS.Width149
	},
	height140: {
		height: CONSTANTS.Width140
	},
	height141: {
		height: CONSTANTS.Width141
	},
	height150: {
		height: CONSTANTS.Width150
	},
	height151: {
		height: CONSTANTS.Width151
	},
	height153: {
		height: CONSTANTS.Width153
	},
	height156: {
		height: CONSTANTS.Width156
	},
	height158: {
		height: CONSTANTS.Width158
	},
	height159: {
		height: CONSTANTS.Width159
	},
	height171: {
		height: CONSTANTS.Width171
	},
	height172: {
		height: CONSTANTS.Width172
	},
	height175: {
		height: CONSTANTS.Width175
	},
	height177: {
		height: CONSTANTS.Width177
	},
	height178: {
		height: CONSTANTS.Width178
	},
	height180: {
		height: CONSTANTS.Width180
	},
	height186: {
		height: CONSTANTS.Width186
	},
	height194: {
		height: CONSTANTS.Width194
	},
	height208: {
		height: CONSTANTS.Width208
	},
	height210: {
		height: CONSTANTS.Width210
	},
	height220: {
		height: CONSTANTS.Width220
	},
	height226: {
		height: CONSTANTS.Width226
	},
	height231: {
		height: CONSTANTS.Width231
	},
	height238: {
		height: CONSTANTS.Width238
	},
	height240: {
		height: CONSTANTS.Width240
	},
	height248: {
		height: CONSTANTS.Width248
	},
	height254: {
		height: CONSTANTS.Width254
	},
	height258: {
		height: CONSTANTS.Width258
	},
	height290: {
		height: CONSTANTS.Width290
	},
	height288: {
		height: CONSTANTS.Width288
	},
	height304: {
		height: CONSTANTS.Width304
	},
	height316: {
		height: CONSTANTS.Width316
	},
	height336: {
		height: CONSTANTS.Width336
	},
	height349: {
		height: CONSTANTS.Width349
	},
	height393: {
		height: CONSTANTS.Width393
	},
	height493: {
		height: CONSTANTS.Width493
	},

	height502: {
		height: CONSTANTS.Width502
	},

	maxHeightFull70: {
		maxHeight: CONSTANTS.FullHeight70,
	},
	maxHeightFull80: {
		maxHeight: CONSTANTS.FullHeight80,
	},
	maxHeightFull95: {
		maxHeight: CONSTANTS.FullHeight95,
	},
	// opacity
	opacity0: {
		opacity: CONSTANTS.opacity0
	},
	opacity12: {
		opacity: CONSTANTS.opacity12
	},
	opacity40: {
		opacity: CONSTANTS.opacity40
	},
	opacity48: {
		opacity: CONSTANTS.opacity48
	},
	opacity50: {
		opacity: CONSTANTS.opacity50
	},
	opacity64: {
		opacity: CONSTANTS.opacity64
	},
	opacity75: {
		opacity: CONSTANTS.opacity75
	},
	opacity80: {
		opacity: CONSTANTS.opacity80
	},
	opacity90: {
		opacity: CONSTANTS.opacity90
	},
	opacity100: {
		opacity: CONSTANTS.opacity100
	},


	// padding horizontal
	paddingHorizontal4: {
		paddingHorizontal: CONSTANTS.Width4
	},
	paddingVertical5: {
		paddingVertical: CONSTANTS.Width5
	},
	paddingHorizontal6: {
		paddingHorizontal: CONSTANTS.Width6
	},
	paddingHorizontal8: {
		paddingHorizontal: CONSTANTS.Width8
	},
	paddingHorizontal10: {
		paddingHorizontal: CONSTANTS.Width10
	},
	paddingHorizontal12: {
		paddingHorizontal: CONSTANTS.Width12
	},
	paddingHorizontal14: {
		paddingHorizontal: CONSTANTS.Width14
	},
	paddingHorizontal16: {
		paddingHorizontal: CONSTANTS.Width16
	},
	paddingHorizontal18: {
		paddingHorizontal: CONSTANTS.Width18
	},
	paddingHorizontal20: {
		paddingHorizontal: CONSTANTS.Width20
	},
	paddingHorizontal21: {
		paddingHorizontal: CONSTANTS.Width21
	},
	paddingHorizontal24: {
		paddingHorizontal: CONSTANTS.Width24
	},
	paddingHorizontal32: {
		paddingHorizontal: CONSTANTS.Width32
	},
	paddingHorizontal38: {
		paddingHorizontal: CONSTANTS.Width38
	},
	paddingHorizontal50: {
		paddingHorizontal: CONSTANTS.Width50
	},
	paddingHorizontal62: {
		paddingHorizontal: CONSTANTS.Width62
	},
	paddingHorizontal118: {
		paddingHorizontal: CONSTANTS.Width118
	},

	// padding left
	paddingLeft4: {
		paddingLeft: CONSTANTS.Width4
	},
	paddingLeft8: {
		paddingLeft: CONSTANTS.Width8
	},
	paddingLeft12: {
		paddingLeft: CONSTANTS.Width12
	},
	paddingLeft14: {
		paddingLeft: CONSTANTS.Width14
	},
	paddingLeft16: {
		paddingLeft: CONSTANTS.Width16
	},
	paddingLeft24: {
		paddingLeft: CONSTANTS.Width24
	},
	paddingLeft62: {
		paddingLeft: CONSTANTS.Width62
	},
	paddingLeft70: {
		paddingLeft: CONSTANTS.Width70
	},

	// padding right
	paddingRight4: {
		paddingRight: CONSTANTS.Width4
	},
	paddingRight8: {
		paddingRight: CONSTANTS.Width8
	},
	paddingRight10: {
		paddingRight: CONSTANTS.Width10
	},
	paddingRight11: {
		paddingRight: CONSTANTS.Width11
	},
	paddingRight16: {
		paddingRight: CONSTANTS.Width16
	},

	// padding vertical
	paddingVertical2: {
		paddingVertical: CONSTANTS.Width2
	},
	paddingVertical4: {
		paddingVertical: CONSTANTS.Width4
	},
	paddingVertical5: {
		paddingVertical: CONSTANTS.Width5
	},
	paddingVertical6: {
		paddingVertical: CONSTANTS.Width6
	},
	paddingVertical7: {
		paddingVertical: CONSTANTS.Width7
	},
	paddingVertical8: {
		paddingVertical: CONSTANTS.Width8
	},
	paddingVertical10: {
		paddingVertical: CONSTANTS.Width10
	},
	paddingVertical12: {
		paddingVertical: CONSTANTS.Width12
	},
	paddingVertical14: {
		paddingVertical: CONSTANTS.Width14
	},
	paddingVertical16: {
		paddingVertical: CONSTANTS.Width16
	},
	paddingVertical18: {
		paddingVertical: CONSTANTS.Width18
	},
	paddingVertical21: {
		paddingVertical: CONSTANTS.Width21
	},
	paddingVertical24: {
		paddingVertical: CONSTANTS.Width24
	},

	// padding
	padding0: {
		padding: 0
	},
	padding1: {
		padding: CONSTANTS.Width1
	},
	padding2: {
		padding: CONSTANTS.Width2
	},
	padding4: {
		padding: CONSTANTS.Width4
	},
	padding8: {
		padding: CONSTANTS.Width8
	},
	padding6: {
		padding: CONSTANTS.Width6
	},
	padding9: {
		padding: CONSTANTS.Width9
	},
	padding10: {
		padding: CONSTANTS.Width10
	},
	padding12: {
		padding: CONSTANTS.Width12
	},
	padding14: {
		padding: CONSTANTS.Width14
	},
	padding16: {
		padding: CONSTANTS.Width16
	},
	padding32: {
		padding: CONSTANTS.Width32
	},
	padding24: {
		padding: CONSTANTS.Width24
	},

	// padding bottom
	paddingBottom2: {
		paddingBottom: CONSTANTS.Width2
	},

	// border radius
	borderRadius4: {
		borderRadius: CONSTANTS.Width4
	},
	borderRadius5: {
		borderRadius: CONSTANTS.Width5
	},
	borderRadius6: {
		borderRadius: CONSTANTS.Width6
	},
	borderRadius8: {
		borderRadius: CONSTANTS.Width8
	},
	borderRadius10: {
		borderRadius: CONSTANTS.Width10
	},
	borderRadius12: {
		borderRadius: CONSTANTS.Width12
	},
	borderRadius15: {
		borderRadius: CONSTANTS.Width15
	},
	borderRadius16: {
		borderRadius: CONSTANTS.Width16
	},
	borderRadius20: {
		borderRadius: CONSTANTS.Width20
	},
	borderRadius22: {
		borderRadius: CONSTANTS.Width22
	},
	borderRadius24: {
		borderRadius: CONSTANTS.Width24
	},
	borderRadius32: {
		borderRadius: CONSTANTS.Width32
	},
	borderRadius38: {
		borderRadius: CONSTANTS.Width38
	},
	borderRadius40: {
		borderRadius: CONSTANTS.Width40
	},
	borderRadius42: {
		borderRadius: CONSTANTS.Width42
	},
	borderRadius48: {
		borderRadius: CONSTANTS.Width48
	},
	borderRadius64: {
		borderRadius: CONSTANTS.Width64
	},
	borderRadius72:{
		borderRadius: CONSTANTS.Width72
	},
	borderRadius100: {
		borderRadius: CONSTANTS.Width100
	},
	borderTopLeftRadius12: {
		borderTopLeftRadius: CONSTANTS.Width12
	},
	borderTopLeftRadius16: {
		borderTopLeftRadius: CONSTANTS.Width16
	},
	borderTopLeftRadius32: {
		borderTopLeftRadius: CONSTANTS.Width32
	},
	borderTopRightRadius12: {
		borderTopRightRadius: CONSTANTS.Width12
	},
	borderTopRightRadius4: {
		borderTopRightRadius: CONSTANTS.Width4
	},
	borderTopRightRadius6: {
		borderTopRightRadius: CONSTANTS.Width6
	},
	borderTopRightRadius16: {
		borderTopRightRadius: CONSTANTS.Width16
	},
	borderTopRightRadius32: {
		borderTopRightRadius: CONSTANTS.Width32
	},
	borderTopRightRadius8: {
		borderTopRightRadius: CONSTANTS.Width8
	},
	borderTopLeftRadius8: {
		borderTopLeftRadius: CONSTANTS.Width8
	},
	borderTopLeftRadius4: {
		borderTopLeftRadius: CONSTANTS.Width4
	},
	borderTopLeftRadius6: {
		borderTopLeftRadius: CONSTANTS.Width6
	},
	borderBottomLeftRadius4: {
		borderBottomLeftRadius: CONSTANTS.Width4
	},
	borderBottomLeftRadius6: {
		borderBottomLeftRadius: CONSTANTS.Width6
	},
	borderBottomLeftRadius8: {
		borderBottomLeftRadius: CONSTANTS.Width8
	},
	borderBottomLeftRadius12: {
		borderBottomLeftRadius: CONSTANTS.Width12
	},
	borderBottomLeftRadius16: {
		borderBottomLeftRadius: CONSTANTS.Width16
	},
	borderBottomLeftRadius24: {
		borderBottomLeftRadius: CONSTANTS.Width24
	},
	borderBottomRightRadius6: {
		borderBottomRightRadius: CONSTANTS.Width6
	},
	borderBottomRightRadius4: {
		borderBottomRightRadius: CONSTANTS.Width4
	},
	borderBottomRightRadius8: {
		borderBottomRightRadius: CONSTANTS.Width8
	},
	borderBottomRightRadius12: {
		borderBottomRightRadius: CONSTANTS.Width12
	},
	borderBottomRightRadius16: {
		borderBottomRightRadius: CONSTANTS.Width16
	},
	borderBottomRightRadius24: {
		borderBottomRightRadius: CONSTANTS.Width24
	},

	borderTopRightRadius24: {
		borderTopRightRadius: CONSTANTS.Width24
	},
	borderTopLeftRadius24: {
		borderTopLeftRadius: CONSTANTS.Width24
	},

	maxWidth65: {
		maxWidth: CONSTANTS.Width65
	},
	maxWidth114: {
		maxWidth: CONSTANTS.Width114
	},


	// right
	right16: {
		right: CONSTANTS.Width16
	},

	// bottom
	bottom6: {
		bottom: CONSTANTS.Width6
	},
	bottom7: {
		bottom: CONSTANTS.Width7
	},
	bottom10: {
		bottom: CONSTANTS.Width10
	},
	bottom15: {
		bottom: CONSTANTS.Width15
	},
	bottom30: {
		bottom: CONSTANTS.Width30
	},



	// height on height dimension
	heightOnDeviceHeight256: {
		height: CONSTANTS.Height * (256 / 760)
	},
	marginTopOnHeight110: {
		marginTop: CONSTANTS.Height * (110 / 760)
	},
	right0: {
		right: 0
	},
	right_10: {
		right: CONSTANTS.Width10 * -1
	},
	top0: {
		top: CONSTANTS.Width0
	},
	top6: {
		top: CONSTANTS.Width6
	},
	top8: {
		top: CONSTANTS.Width8
	},
	top10: {
		top: CONSTANTS.Width10
	},
	top14: {
		top: CONSTANTS.Width14
	},
	top16: {
		top: CONSTANTS.Width16
	},
	top110: {
		top: CONSTANTS.Width110
	},
	topMinus4: {
		top: CONSTANTS.WidthMinus4
	},
	topMinus5: {
		top: CONSTANTS.WidthMinus5
	},
	topMinus6: {
		top: CONSTANTS.WidthMinus6
	},
	topMinus10: {
		top: CONSTANTS.WidthMinus10
	},
	bottomMinus8: {
		bottom: CONSTANTS.WidthMinus8
	},
	bottomMinus10: {
		bottom: CONSTANTS.WidthMinus10
	},
	bottomMinus12: {
		bottom: CONSTANTS.WidthMinus12
	},
	bottomMinus13: {
		bottom: CONSTANTS.WidthMinus13
	},
	bottomMinus14: {
		bottom: CONSTANTS.WidthMinus14
	},
	bottomMinus16: {
		bottom: CONSTANTS.WidthMinus16
	},
	bottomMinus20: {
		bottom: CONSTANTS.WidthMinus20
	},
	bottomMinus24: {
		bottom: CONSTANTS.WidthMinus24
	},
	rightMinus6: {
		right: CONSTANTS.WidthMinus6
	},
	rightMinus4: {
		right: CONSTANTS.WidthMinus4
	},
	right2: {
		right: CONSTANTS.Width2
	},
	right4: {
		right: CONSTANTS.Width4
	},
	right5: {
		right: CONSTANTS.Width5
	},
	right6: {
		right: CONSTANTS.Width6
	},
	right8: {
		right: CONSTANTS.Width8
	},
	right10: {
		right: CONSTANTS.Width10
	},
	right12: {
		right: CONSTANTS.Width12
	},
	right14: {
		right: CONSTANTS.Width14
	},
	right16: {
		right: CONSTANTS.Width16
	},
	left0: {
		left: CONSTANTS.Width0
	},
	left10: {
		left: CONSTANTS.Width10
	},
	left16: {
		left: CONSTANTS.Width16
	},

	// minimum widths
	minWidth20: {
		minWidth: CONSTANTS.Width20
	},
	minWidth48: {
		minWidth: CONSTANTS.Width48
	},
	minWidth64: {
		minWidth: CONSTANTS.Width64
	},
	minWidth94: {
		minWidth: CONSTANTS.Width94
	},
	minWidth102: {
		minWidth: CONSTANTS.Width102
	},

	// minimum heights
	minHeight178: {
		minHeight: CONSTANTS.Width178
	},


})