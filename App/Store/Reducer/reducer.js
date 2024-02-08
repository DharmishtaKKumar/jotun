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
        default: {
            return state;
        }
    }
};

export default Reducer; 