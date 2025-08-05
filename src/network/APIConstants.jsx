const BASE_URL = 'http://localhost:5000';
// const BASE_URL = 'http://192.168.31.15:5001'; // change to your ip address
const DEEP_IMAGE_API = 'https://api.cloudinary.com/v1_1/dlmld8lnn/image/upload';

const OPENAI_API_KEY = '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';
const DEEP_API_KEY='a56975e0-40d1-11f0-812f-7718bc03c42d';
const API_ENDPOINTS = {
    DEEP_IMAGE_API:`${DEEP_IMAGE_API}`,
    DEEP_API_KEY:`${DEEP_API_KEY}`,
    OPENAI_API_KEY : `${OPENAI_API_KEY}`,
    LOGIN: `${BASE_URL}/api/login`,
    USERDETAILS: `${BASE_URL}/api/user/details`,
    USER_CVP: `${BASE_URL}/api/cvp/user`,
    AVATAR: `${BASE_URL}/api/user/avatars/generate`,
    GAME_API: `${BASE_URL}/api/game`,
    CVP_API: `${BASE_URL}/api/cvp`,
    SPHERE_SEESIONID_API: `${BASE_URL}/api/spheresession`,
    FIND_ME_API: `${BASE_URL}/api/user/find-me`,
    SAVE_VOTE: `${BASE_URL}/api/poll`,
    GET_VOTES: `${BASE_URL}/api/poll`,
};

export default API_ENDPOINTS;
