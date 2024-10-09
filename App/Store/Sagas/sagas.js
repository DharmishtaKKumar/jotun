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


// flash quiz status
function* _flashQuiz(data) {
    try {
        //Dispatch Action To Redux Store
        yield put({
            type: 'FLASH_STATUS',
            payload: data.payload,
        });
    }
    catch (error) {
        console.log(error);
    }
}


// flash quiz status
function* _alarm(data) {
    console.log('alram data ::=>',data);
    try {
        //Dispatch Action To Redux Store
        yield put({
            type: 'ALARM',
            payload: data.data,
        });
    }
    catch (error) {
        console.log(error);
    }
}

// flash language status
function* _language(data) {
    console.log('language data ::=>',data);
    try {
        //Dispatch Action To Redux Store
        yield put({
            type: 'LANGUAGE_SELECTION',
            payload: data,
        });
    }
    catch (error) {
        console.log(error);
    }
}

// flash language selected 
function* _selectedLang(data) {
    console.log('language === ::=>',data);
    try {
        //Dispatch Action To Redux Store
        yield put({
            type: 'SELECTED_LANG_ID',
            payload: data,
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

// Generator: Watch access token
export function* watchFlashQuiz() {
    // Take Every Action
    yield takeEvery('FLASH_QUIZ_STATUS', _flashQuiz);
}

// Generator: Watch access token
export function* watchAlarm() {
    // Take Every Action
    yield takeEvery('ALARM_STATUS', _alarm);
}

// Generator: Watch access token
export function* watchLanguage() {
    // Take Every Action
    yield takeEvery('APP_LANGUAGE', _language);
}

export function* watchSelectedLang() {
    // Take Every Action
    yield takeEvery('LANG_SELECTED', _selectedLang);
}









