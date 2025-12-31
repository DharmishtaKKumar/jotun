/**
 * File : api.js
 * Description: api helper file
 * Author URI : https://evoqins.com
 * Integrations: react-native-config
 * Version:1.1
 */

import { Platform } from "react-native";
import Config from "react-native-config";

// manual imports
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

// API - check app-update status
export const _checkAppUpdateStatus = async () => {
    let is_get = true;
    let api = 'general/latest-version';
    let params = null;

    try {
        let response = await Service(is_get, api, params);
        console.log(api, 'response |', response);

        if (response.status_code == 200) {
            let current_version = (Platform.OS === 'ios') ? Config.IOS_RELEASE_VERSION : Config.ANDROID_RELEASE_VERSION;
            let new_version = (Platform.OS === 'ios') ? response.data.ios : response.data.android;

            if (new_version != null && (parseInt(new_version) > parseInt(current_version))) {
                return true;
            }
        }
    } catch (error) {
        console.log(api, 'catch error |', error);
    }
}


// API - unread messages count
export async function _unreadMessages(access_token) {
    return new Promise(async (resolve) => {
        let get = true;
        let api = "chat/chat-count";
        let params = null;

        try {
            let response = await Service(get, api, params, access_token);
            console.log(api, 'response |', response);

            if (response.status_code == 200) {
                Store.dispatch({ type: 'CHAT_COUNT', payload: response.data });
                resolve(response);
            } else {
                resolve(response);
            }
        } catch (error) {
            console.log('api error from profile');
        }

    })
};