/**
 * File : converter.js
 * Description: converter file
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */


import { types as DocumentPickerTypes } from '@react-native-documents/picker';
import { createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

// Function to get age
export const _getAge = (dateString) => {
    let today = new Date();
    let birthDate = new Date(dateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    let m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
};

// Function to return reverse formated date in YYYY-MM-DD
export const _formatDate = (dateString) => {
    return dateString.split("-").reverse().join("-");
};

// Function - converting seconds to minutes and seconds format
export const _formatDuration = (duration) => {
    console.log('formated duration  ::=>',duration);
    const minutes = Math.floor(duration / 60);
    const seconds = duration - minutes * 60;
    return `${minutes}:${(seconds < 10) ? '0' + seconds : seconds}`;
}

export const _formatFileSize = (bytes) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const size = (bytes / Math.pow(k, i)).toFixed(2);
  return `${size} ${sizes[i]}`;
};

export async function _getDocType(type) {
    let doc_type = 'FILE';
    switch (type) {
        case DocumentPickerTypes.pdf:
            doc_type = 'PDF';
            break;
        case (DocumentPickerTypes.doc):
            doc_type = 'DOC';
            break;
        case DocumentPickerTypes.docx:
            doc_type = 'DOC';
            break;
        case DocumentPickerTypes.json:
            doc_type = 'JSON';
            break;
        case DocumentPickerTypes.plainText:
            doc_type = 'TEXT';
            break;
        case DocumentPickerTypes.xls:
            doc_type = 'EXCEL';
            break;
        case DocumentPickerTypes.xlsx:
            doc_type = 'EXCEL';
        case DocumentPickerTypes.zip:
            doc_type = 'ZIP';
            break;
        case DocumentPickerTypes.ppt:
            doc_type = 'PPT';
            break;
        case DocumentPickerTypes.pptx:
            doc_type = 'PPT';
            break;
        case DocumentPickerTypes.images:
            doc_type = 'IMAGE';
            break;
        case DocumentPickerTypes.video:
            doc_type = 'VIDEO';
            break;
        default:
            break;
    }
    return doc_type;
}

export function _getFileIcon(type) {
    let icon = require('../Assets/images/file.png');
    switch (type) {
        case 'PDF':
            icon = require('../Assets/images/pdf.png');
            break;
        case 'DOC':
            icon = require('../Assets/images/doc.png');
            break;
        case 'EXCEL':
            icon = require('../Assets/images/xls.png');
            break;
        case 'ZIP':
            icon = require('../Assets/images/zip.png');
            break;
        case 'TEXT':
            icon = require('../Assets/images/txt.png');
            break;
        case 'PPT':
            icon = require('../Assets/images/ppt.png');
            break;
        default:
            break;
    }
    return icon;
}
