/**
 * File : sagas.js
 * Description: sagas file
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

// Imports: Dependencies
import { takeEvery, put } from 'redux-saga/effects';


function* _profile(data) {
    try {
        // Dispatch Action To Redux Store
        yield put({
            type: 'PROFILE',
            payload: data.payload
        });
    }
    catch (error) {
        console.log(error);
    }
}

// access token
function* _signIn(data) {
    try {
        //Dispatch Action To Redux Store
        yield put({
            type: 'SIGN_IN',
            payload: data.payload,
        });
    }
    catch (error) {
        console.log(error);
    }
}

// Generator: Watch profile
export function* watchProfile() {
    // Take Every Action
    yield takeEvery('USER_DATA', _profile);
}


// Generator: Watch access token
export function* watchSignIn() {
    // Take Every Action
    yield takeEvery('USER_TOKEN', _signIn);
}









