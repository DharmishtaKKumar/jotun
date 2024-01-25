/**
 * File : index.js
 * Description: index file for sagas
 * Author URI : https://evoquins.com
 * Integrations:NA
 * Version:1.1
 */

// Imports: Dependencies
import { all, fork } from 'redux-saga/effects';

// Imports: Redux Sagas
import { watchProfile, watchSignIn, watchRefreshTok, watchNotifStatus, watchQuizStatus, watchCountryList } from './sagas';

// Redux Saga: Root Saga
export function* rootSaga() {
    yield all([
        fork(watchProfile),
        fork(watchSignIn),
        fork(watchRefreshTok),
        fork(watchNotifStatus),
        fork(watchQuizStatus),
        fork(watchCountryList)
    ]);
};
