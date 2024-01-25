/**
 * File : reducer.js
 * Description: reducer file
 * Author URI : https://evoquins.com
 * Integrations:NA
 * Version:1.1
 */

// Initial State
const initialState = {
    USER_DATA: {},
    USER_TOKEN: null,
    REFRESH_TOKEN: null,
    NOTIFICATION_COUNT: null,
    QUIZ_DATA: [],
    COUNTRY_LIST: [],
    USER_KYC_DATA: {},
    SIGNUP_PROGRESS_DATA:{}
 };
 
 // Redux: Reducer
 const Reducer = (state = initialState, action) => {
     // console.log('reducer data data ::=>', action.type);
 
     switch (action.type) {
         case 'PROFILE': {
             return {
                 ...state,
                 USER_DATA: action.data
             };
         }
         default: {
             return state;
         }
     }
 };
 
 export default Reducer; 