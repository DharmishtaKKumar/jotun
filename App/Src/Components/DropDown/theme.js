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
let DUNE = '#323232';
let BOULDER = "#797979";


// Static Padding
DROPDOWN_WIDTH = (320 / 360) * width;
PADDING_VERTICAL = (13 / 640) * height;
BORDER_RADIUS = (7 / 360) * width;
WIDTH_24 = (24 / 360) * width;
WIDTH_16 = (16 / 360) * width;
WIDTH_250 = (250 / 360) * width;



// Font
FONT14 = (14 / 360) * width;

export default StyleSheet.create({
	button: {
		justifyContent: "center"
	},
	modal: {
		flexGrow: 1,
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
		width: WIDTH_250
	},
	loading: {
		alignSelf: "center"
	},
	rowText: {
		paddingHorizontal: WIDTH_16,
		paddingTop: WIDTH_24,
		fontSize: FONT14,
		color: DUNE,
		fontFamily: 'NotoSans-Regular',
	},
	highlightedRowText: {
		fontSize: FONT14,
		fontFamily: 'NotoSans-Regular',
		color: BOULDER
	},
	separator: {
		height: StyleSheet.hairlineWidth,
		backgroundColor: BORDER
	},
	selectedRow: {
		color: COLORS.BOULDER
	}
})
