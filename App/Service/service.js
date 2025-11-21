/*
 *   File : service.js
 *   Description : Global function for API
 *   Author URI : https://evoqins.com
 *   Integrations : axios
 *   Version : v1.1
 */

// import Config from 'react-native-config';
import axios from 'axios';
import Config from 'react-native-config';
import { Store } from '../Store';

var Service = async function (isGet, api, params, auth_token = null, isV2) {
    // let APP_LANGUAGE = Store.getState().Reducer.APP_LANGUAGE;
    let SELECTED_LANGUAGE_ID = Store.getState().Reducer.LANG_SELECTED;
    
    if (auth_token === null) {
        auth_token = Store.getState().Reducer.USER_TOKEN;
    }
    // console.log('auth_token service ::>>', auth_token);

    try {
        var API_URL = Config.API_URL_AUTH + api;

        if (isV2 == true) {
            API_URL = API_URL.replace('api/', 'api/v2/');
            console.log('API_URL |', API_URL, auth_token);
        }
        if (isGet) {  // get request
            return await await axios.get(API_URL, {
                headers: {
                    'Authorization': 'Bearer ' + auth_token,
                    'Content-Type': 'application/json',
                    'language-id': SELECTED_LANGUAGE_ID
                }
            })
                .then(function (response) {
                    return (response.data)
                })
                .catch(function (error) {
                    console.log('api error ::=>', error);
                    if (error.response.status === 400) {
                        return (error.response.data);
                    } else if (error.response.status === 401) {
                        // sign out code goes here
                        return (error.response.data);
                    } else if (error.response.status === 422) {
                        // sign out code goes here
                        return (error.response.data);
                    } else if (error.response.status === 500) {
                        console.log('500 ',error.response)
                        // internal server error
                        return {
                            'status': 'error',
                            'message': 'Something went wrong',
                            'data': null
                        }
                    } else if (error.response.status === 504) {
                        // sign out code goes here
                        return {
                            'status': 'error',
                            'message': 'We are facing issues with our third-party service providers. Please try later.',
                            'data': null
                        };
                    } else {
                        // request not found
                        return {
                            'status': 'error',
                            'message': 'We are facing a server outage error now. Please try later or contact our support team.',
                            'data': null
                        }
                    }
                });
        } else {  // post methods
            return await await axios.post(API_URL, params, {
                
                headers: {
                    'Authorization': "Bearer " + auth_token,
                    'Content-Type': 'application/json',
                    'language-id': SELECTED_LANGUAGE_ID
                }
            })
                .then(function (response) {
                    return (response.data);

                }).catch(function (error) {
                    // console.log('API_URL, params ::=>',API_URL, params,auth_token);
                    console.log('auth_token >>', error);
                    if (error.response.status === 400) {
                        return (error.response.data);
                    } else if (error.response.status === 401) {
                        // sign out code goes here
                        return (error.response.data);
                    } else if (error.response.status === 422) {
                        // sign out code goes here
                        return (error.response.data);
                    } else if (error.response.status === 504) {
                        console.log('500 ',error.response)
                        // sign out code goes here
                        return {
                            'status': 'error',
                            'message': 'We are facing issues with our third-party service providers. Please try again later.',
                            // 'data': null
                            'data': {'status_code' : 504},
                        };
                    } else if (error.response.status === 500) {
                        // internal server error    
                        return {
                            'status': 'error',
                            'message': 'We are facing issues with our third-party service providers. Please try again later.',
                            'data': error.response
                        }
                    } else {
                        // request not found
                        console.log("error", error, API_URL)
                        return {
                            'status': 'error',
                            'message': 'Unable to connect with server now',
                            'data':  error.response
                        }
                    }
                });
        }
    } catch (err) {
        console.log('Error in api outer catch ', err)
        return {
            'data': {'status_code' : 504},
            status: false,
            message: 'Unable to connect with server now. Please check your internet connection.'
        }
    }
};
module.exports = Service;


