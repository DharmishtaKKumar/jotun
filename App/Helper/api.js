

/**
 * File : api.js
 * Description: api helper file
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

import { Service } from "../Service";
import { Store } from "../Store";

export async function _profile(params) {
    return new Promise(async (resolve) => {
        let get = true;
        let api = "profile/get";
        let params = null;

        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                Store.dispatch({ type: 'PROFILE', payload: response.data });
                resolve(response);
            } else {
                resolve(response);
            }

        } catch (error) {
            console.log('api error');
        }

    })
};

