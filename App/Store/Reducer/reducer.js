/**
 * File : reducer.js
 * Description: reducer file
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

// Initial State
const initialState = {
    USER_DATA: {},
    USER_TOKEN: null,
    FLASH_QUIZ_STATUS: false,
    ALARM_STATUS: false,
    APP_LANGUAGE: null,
    LANG_SELECTED: null,
    UNREAD_MESSAGES_COUNT: 0,
    OCR_COUNTRIES: { ocr_enabled_countries: [], data: [] },
    COUNTRIES: [],
};

// Redux: Reducer
const Reducer = (state = initialState, action) => {
    switch (action.type) {

        case 'PROFILE': {
            return {
                ...state,
                USER_DATA: action.payload
            };
        }
        case 'SIGN_IN': {
            return {
                ...state,
                USER_TOKEN: action.payload
            };
        }
        case 'FLASH_STATUS': {
            return {
                ...state,
                FLASH_QUIZ_STATUS: action.payload
            };
        } case 'ALARM': {
            return {
                ...state,
                ALARM_STATUS: action.payload
            };
        } case 'LANGUAGE_SELECTION': {
            return {
                ...state,
                APP_LANGUAGE: action.payload
            };
        } case 'SELECTED_LANG_ID': {
            return{
                ...state,
                LANG_SELECTED: action.payload
            };
        }
          case 'CHAT_COUNT': {
            return{
                ...state,
                UNREAD_MESSAGES_COUNT: action.payload
            };
        }
          case 'OCR_COUNTRIES': {
            return{
                ...state,
                OCR_COUNTRIES: action.payload
            };
        }
          case 'COUNTRIES': {
            return{
                ...state,
                COUNTRIES: action.payload
            };
        }
        default: {
            return state;
        }
    }
};

export default Reducer; 