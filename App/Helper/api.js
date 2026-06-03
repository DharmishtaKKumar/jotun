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
                // refresh OCR/voucher capability list for the current user (non-blocking)
                _ocrEnabledCountries(access_token);
                resolve(response);
            } else {
                resolve(response);
            }
        } catch (error) {
            console.log('api error from profile');
        }

    })
};

// API Function - OCR/voucher enabled countries (capability list, avoids hardcoded country ids)
export async function _ocrEnabledCountries(access_token) {
    return new Promise(async (resolve) => {
        let get = true;
        let api = "general/ocr-enabled-countries";
        let params = null;

        try {
            let response = await Service(get, api, params, access_token);
            console.log(api, 'response |======>', response);
            if (response.status_code == 200) {
                Store.dispatch({
                    type: 'OCR_COUNTRIES',
                    payload: {
                        ocr_enabled_countries: response.ocr_enabled_countries || [],
                        data: response.data || [],
                    },
                });
            }
            resolve(response);
        } catch (error) {
            console.log('api error from ocr-enabled-countries');
            resolve(null);
        }

    })
};

// API Function - country list (for phone input / country pickers).
// Returns rows in { id, country_name, flag_image (URL), country_code } shape.
export async function _getCountries() {
    return new Promise(async (resolve) => {
        let get = true;
        let api = "general/countries";
        let params = null;

        try {
            let response = await Service(get, api, params, null);
            console.log(api, 'response |======>', JSON.stringify(response));

            if (response.status_code == 200 && Array.isArray(response.data)) {
                // log each country's flag URL to debug missing flags
                response.data.forEach((c) =>
                    console.log(`country flag | ${c.country_name} (id ${c.id}) =>`, c.flag_image)
                );
                Store.dispatch({ type: 'COUNTRIES', payload: response.data });
                resolve(response.data);
            } else {
                resolve([]);
            }
        } catch (error) {
            console.log('api error from general/countries', error);
            resolve([]);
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

// API - download the file from url
export async function _downloadFile(url, setIsDownloading) {

    // permission check
    const _checkPermission = async () => {
        let permission_check = await check(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);
        console.log('permission_check |', permission_check);
        if (permission_check == 'granted' || permission_check == 'unavailable') {
            return true;
        } else if (permission_check == 'denied' || permission_check == 'blocked' || permission_check == 'limited') {
            return _requestPermission();
        }
    }

    // request permission
    const _requestPermission = async () => {
        let permission_request = await request(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);
        console.log('permission_request |', permission_request);
        if (permission_request == 'granted' || permission_request == 'unavailable') {
            return true;
        } else if (permission_request == 'denied' || permission_request == 'limited') {
            return false;
        } else if (permission_request == 'blocked') {
            Toast.show({ type: 'failure', text1: 'Please allow storage permission' });
            return false;
        }
    }

    if (Platform.OS == 'android') {
        let version = parseInt(Platform.Version, 10);
        if (version <= 28) {
            let is_permission_enabled = await _checkPermission();
            if (is_permission_enabled == false) {
                return;
            }
        }
    }

    setIsDownloading(true);
    const { config, fs } = RNFetchBlob;
    let fileName = url.substring(url.lastIndexOf('/') + 1, url.length).split('?')[0].trim(); //get file name from link
    let RootDir = fs.dirs.DownloadDir; //assigns root dir to downloads folder
    let options = {
        fileCache: true,
        addAndroidDownloads: {
            path: RootDir + '/' + fileName, //sets file name into downloads folder
            description: 'Downloading file',
            notification: true,
            useDownloadManager: true,
        },
        path: RNFetchBlob.fs.dirs.DocumentDir + '/' + fileName,
    };
    config(options)
        .fetch('GET', url)
        .then((res) => {
            if (Platform.OS === 'ios') {
                RNFetchBlob.ios.openDocument(res.data);
            } else {
                Toast.show({ type: 'success', text1: 'Report downloaded successfully' });
            }
            setIsDownloading(false);
        }).catch((err) => {
            Toast.show({ type: 'failure', text1: 'Download failed!' });
            setIsDownloading(false);
        });
}