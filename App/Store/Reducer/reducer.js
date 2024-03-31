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
        default: {
            return state;
        }
    }
};

export default Reducer; 