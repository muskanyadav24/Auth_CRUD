export const getRec = () => {
    return JSON.parse(localStorage.getItem('records')) || [];
}

// export const setRec = (data) => {
//     localStorage.setItem('data', JSON.stringify(data));
// }