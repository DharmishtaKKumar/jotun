
/**
 * File : index.js
 * Description: store file
 * Author URI : https://evoquins.com
 * Integrations:NA
 * Version:1.1
 */

import { createStore, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';

import rootReducer from './Reducer';
import { rootSaga } from './Sagas';


// Middleware: Redux Saga
const sagaMiddleware = createSagaMiddleware();

// Redux: Store
const Store = createStore(rootReducer, applyMiddleware(sagaMiddleware));

// Middleware: Redux Saga
sagaMiddleware.run(rootSaga);

// Exports
export { Store }