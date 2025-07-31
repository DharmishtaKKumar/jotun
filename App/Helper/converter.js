/**
 * File : converter.js
 * Description: converter file
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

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