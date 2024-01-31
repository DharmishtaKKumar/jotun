/*
 *   File : theme.js
 *   Author URI : https://evoqueinnovativelab.com
 *   Description : drop down sstyle component
 *   Integrations : null
 *   Version : v1.1
 */

import { StyleSheet, Dimensions, Platform } from "react-native";
import { COLORS, CONSTANTS } from "../../../Theme";

let { height, width } = Dimensions.get('window');

// Colours
let THEME = '#eaeaea';
let WHITE = '#fff';
let BORDER = '#d9d9d9';
let BLACK = '#000';

// Static Padding
DROPDOWN_WIDTH = (320 / 360) * width;
PADDING_VERTICAL = (13 / 640) * height;
BORDER_RADIUS = (7 / 360) * width;

// Font
FONT12 = (12 / 360) * width;

export default StyleSheet.create({
	button: {
		justifyContent: "center"
	},
	modal: {
		flexGrow: 1,
		paddingTop: 8,
	},
	dropdown: {
		shadowColor: "#000",
		shadowOffset: {
			width: 0,
			height: 0,
		},
		shadowOpacity: 0.25,
		shadowRadius: 3.84,
		elevation: Platform.OS == 'ios' ? 0.7 : 2,
		borderRadius: BORDER_RADIUS,
		backgroundColor: '#fff',
		width: (220 / 360 * width)
	},
	loading: {
		alignSelf: "center"
	},
	rowText: {
		paddingHorizontal: width * 0.05,
		paddingVertical: PADDING_VERTICAL,
		fontSize: FONT12,
		color: BLACK,
		fontFamily: 'Aller-Light'
	},
	highlightedRowText: {
		fontSize: FONT12,
		fontFamily: 'Aller-Bold',
		color: BLACK
	},
	separator: {
		height: StyleSheet.hairlineWidth,
		backgroundColor: BORDER
	},
	selectedRow: {
		borderWidth: CONSTANTS.Width1,
		borderColor: COLORS.LOGO_RED,
		borderRadius: CONSTANTS.Width8,
		backgroundColor: COLORS.VERY_LIGHT_PINK
	}
})
