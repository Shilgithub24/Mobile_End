import axios from 'axios';
import API_ENDPOINTS from './APIConstants';
import { imageEditResponse } from '../components/chatgpt/ChatGPTGlobal';
import { setImageEditResponse } from '../components/chatgpt/ChatGPTGlobal';
axios.defaults.withCredentials = true;

export const fetchLogin = async (code) => {

    const input = {
        unique_code: `${code}`
    }

    try {
        const fetchResp = await axios.post(API_ENDPOINTS.LOGIN, input,
            {
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );

        console.log(fetchResp)
        if (fetchResp.status === 200) {
            return fetchResp.data;
        } else {
            return null;
        }

    } catch (error) {
        if (error.response) {
            // The request was made and the server responded with a status code
            // that falls out of the range of 2xx
            if (error.response.status === 404) {
                console.error("Resource not found (404):", error.response.data);

                // Handle 404 error specifically
            } else {
                console.error("API Error:", error.response.data);

                // Handle other errors
            }
        } else if (error.request) {
            // The request was made but no response was received
            console.error("No response received:", error.request);
            // Handle no response error
        } else {
            // Something happened in setting up the request that triggered an Error
            console.error("Error:", error.message);
            // Handle other errors
        }
        return null
    }
};

export const fetchUserDetails = async () => {

    console.log("fetch user details")
    console.log(`${API_ENDPOINTS.CVP_API}`)

    try {
        const response = await axios.get(`${API_ENDPOINTS.USERDETAILS}`);
        if (response.status === 200) {
            if(response.data.avatar != null){
                setImageEditResponse(response.data.avatar)
            }
            return response.data;
        } else {
            return null;
        }

    } catch (error) {
        if (error.response) {
            // The request was made and the server responded with a status code
            // that falls out of the range of 2xx
            if (error.response.status === 404) {
                console.error("Resource not found (404):", error.response.data);

                // Handle 404 error specifically
            } else {
                console.error("API Error:", error.response.data);

                // Handle other errors
            }
        } else if (error.request) {
            // The request was made but no response was received
            console.error("No response received:", error.request);
            // Handle no response error
        } else {
            // Something happened in setting up the request that triggered an Error
            console.error("Error:", error.message);
            // Handle other errors
        }
        return null
    }
};

export const toBase64 = (file) =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = (err) => reject(err);
    });


export const uploadToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'avatar_upload');
    formData.append('cloud_name', 'dlmld8lnn')// replace with your preset

    const response = await fetch('https://api.cloudinary.com/v1_1/dlmld8lnn/image/upload', {
        method: 'POST',
        body: formData,
    });

    const data = response.json();
    console.log(data.secure_url)
    return data.secure_url; // This is the public URL
};


export const sendImageToOpenAI = async (base64Image, prompt, imageFile) => {
    if (!imageFile || !prompt) {
        alert('Please provide an image, a mask, and a prompt.');
        return;
    }

    try {
        // 1. Convert image to base64

        const formData = new FormData();
        formData.append('file', imageFile);
        formData.append('upload_preset', 'avatar_upload');
        formData.append('cloud_name', 'dlmld8lnn')// replace with your preset

        const uploadresponse = await fetch(API_ENDPOINTS.DEEP_IMAGE_API, {
            method: 'POST',
            body: formData,

        });

        const data = await uploadresponse.json();
        console.log('Image uploaded:', data.secure_url);
        const imageUrl = data.secure_url;

        console.log(imageUrl)


        const input = {
            url: `${imageUrl}`,
            width: 680,
            height: 1024,
            background: {
                remove: "auto",
                generate: {
                    description: `${prompt}`,
                    adapter_type: "face",
                    face_id: true
                },

            },
        }

        console.log(input)

        const fetchResp = await axios.post(API_ENDPOINTS.AVATAR, input,
            {
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );

        console.log("Response")
        console.log(fetchResp)
        if(fetchResp.status == 202 || fetchResp.status == 200){
            return fetchResp.data.avatar_link;
        } else {
            return nil
        }               
        
    
    } catch (error) {
        throw error;
    } finally {

    }

};

export const getAllGames = async (userid) => {

    try {
        const response = await axios.get(API_ENDPOINTS.GAME_API);
        if (response.status === 200) {
            return response.data;
        } else {
            return null;

        }

    } catch (error) {
        return null;
    }
}

export const updateGame = async (userid, score, seconds, game_type_id) => {
    console.log(`Update game ${game_type_id}`)
    var status = "played"
    if(seconds == null){
        seconds = 0
        status = "skipped"
    }
    const param = {
        status: status,
        duration: seconds,
        score: score,
        game_type_id: game_type_id
    }

    console.log(param)

    try {
        const response = await axios.post(`${API_ENDPOINTS.GAME_API}`, param);

        console.log(response)
        if (response.status === 200) {
            return response.data;
        } else {
            return null;

        }

    } catch (error) {
        return null;
    }
};

export const fetchCVP = async () => {
    console.log("fetching cvp api")
    try {
        const response = await axios.get(`${API_ENDPOINTS.CVP_API}`);
        if (response.status === 200) {
            console.log("fetching cvp api success: ", response.data)
            return response.data;
        } else {
            return null;
        }

    } catch (error) {
        return null;
    }
}

export const fetchUserCVP = async (id) => {
    console.log("fetching user cvp")
    try {
        const response = await axios.get(`${API_ENDPOINTS.USER_CVP}/${id}`);
        if (response.status === 200) {
            console.log("fetching user cvp api success: ", response.data)
            return response.data;
        } else {
            return null;
        }

    } catch (error) {
        return null;
    }
}

export const updateCVP = async (userId, cvp_selected) => {
    console.log("update cvp api")
    
    const param = {
        userId: userId,
        cvpId: cvp_selected,
    }

    try {
        const response = await axios.post(`${API_ENDPOINTS.CVP_API}`, param);
        if (response.status === 200) {
            return response.data;
        } else {
            return null;
        }

    } catch (error) {
        return null;
    }
}

export const fetchSphereSessionId = async () => {
    console.log("fetch Sphere session id")

    try {
        const response = await axios.post(`${API_ENDPOINTS.SPHERE_SEESIONID_API}`);
        if (response.status === 200) {
            return response.data;
        } else {
            return null;
        }
    } catch (error) {
        return null;
    }
}

export const findme = async () => {
    console.log("findme api request")

    try {
        const response = await axios.get(`${API_ENDPOINTS.FIND_ME_API}`);
        if (response.status === 200) {
            return response.data;
        } else {
            return null;
        }
    } catch (error) {
        return null;
    }
}

export const saveVote = async (pollId, voteId, userId) => {
    console.log("Saving vote")
    const data = {optionId: voteId, userId}
    try {
        const response = await axios.post(`${API_ENDPOINTS.SAVE_VOTE}/${pollId}/save`, data);
        if (response.status === 200) {
            return response.data;
        } else {
            return null;
        }
    } catch (error) {
        return null;
    }
}

export const getPollResults = async (pollId) => {
    console.log("Getting poll results")
    try {
        const response = await axios.post(`${API_ENDPOINTS.GET_VOTES}/${pollId}/results`);
        if (response.status === 200) {
            return response.data;
        } else {
            return null;
        }
    } catch (error) {
        return null;
    }
}