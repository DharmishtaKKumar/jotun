

/**
 * File : api.js
 * Description: api helper file
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

import { Service } from "../Service";
import { Store } from "../Store";


// API Function - Profile
export async function _profile(access_token) {
    return new Promise(async (resolve) => {
        let get = true;
        let api = "profile/get";
        let params = null;

        try {
            let response = await Service(get, api, params, access_token);
            // console.log(api, 'response |', response);
            
            if (response.status_code == 200) {
                Store.dispatch({ type: 'PROFILE', payload: response.data });
                resolve(response);
            } else {
                resolve(response);
            }
        } catch (error) {
            console.log('api error from profile');
        }

    })
};

// API Function - favorite
export async function _favorite(courseId, type) {
    return new Promise(async (resolve) => {
        let get = false;
        let api = "favourite/resource";
        let params = {
            id: courseId,
            type: type
        };
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response ::=>', response);
            if (response.status_code == 200) {
                resolve(response);
            } else {
                resolve(response);
            };
        } catch (error) {
            console.log(api, 'catch error |', error);
        }

    })
};





