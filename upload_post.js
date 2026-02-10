const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const API_KEY = process.env.API_KEY;
const BASE_URL = 'https://api.upload-post.com/api';
const IMAGE_PATH = path.join(__dirname, 'imagen_alta_resolucion.png');

if (!API_KEY) {
    console.error('Error: API_KEY is missing in .env file.');
    process.exit(1);
}

if (!fs.existsSync(IMAGE_PATH)) {
    console.error(`Error: Image file not found at ${IMAGE_PATH}`);
    process.exit(1);
}

const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Authorization': `Apikey ${API_KEY}`
    }
});

async function getUserProfile() {
    try {
        console.log('Fetching user profiles...');
        const response = await apiClient.get('/uploadposts/users');

        if (response.data && Array.isArray(response.data.profiles) && response.data.profiles.length > 0) {
            return response.data.profiles[0].username;
        } else if (response.data && response.data.user) {
            return response.data.user.username;
        }

        console.log('Fetching current user info...');
        const meResponse = await apiClient.get('/uploadposts/me');
        if (meResponse.data && meResponse.data.email) {
            throw new Error('No user profiles found. Please create a profile first.');
        }

        return null;
    } catch (error) {
        console.error('Error fetching user profile:', error.response ? error.response.data : error.message);
        return null;
    }
}

async function getFacebookPageId(username) {
    try {
        console.log('Fetching Facebook pages...');
        const response = await apiClient.get('/uploadposts/facebook/pages', {
            params: { profile: username }
        });

        if (response.data && Array.isArray(response.data.pages) && response.data.pages.length > 0) {
            return response.data.pages[0].id;
        }

        if (response.data && Array.isArray(response.data) && response.data.length > 0) {
            return response.data[0].id;
        }

        console.log('No Facebook pages found.');
        return null;
    } catch (error) {
        console.error('Error fetching Facebook pages:', error.response ? error.response.data : error.message);
        return null;
    }
}

async function getPinterestBoardId(username) {
    try {
        console.log('Fetching Pinterest boards...');
        const response = await apiClient.get('/uploadposts/pinterest/boards', {
            params: { profile: username }
        });

        if (response.data && Array.isArray(response.data.boards) && response.data.boards.length > 0) {
            return response.data.boards[0].id;
        }

        if (response.data && Array.isArray(response.data) && response.data.length > 0) {
            return response.data[0].id;
        }

        console.log('No Pinterest boards found. Please create a board on your Pinterest profile (fdsam0633) to enable posting.');
        return null;
    } catch (error) {
        console.error('Error fetching Pinterest boards:', error.response ? error.response.data : error.message);
        return null;
    }
}

async function uploadPhoto(username, facebookPageId, pinterestBoardId) {
    try {
        const platforms = ['instagram', 'x']; // Default platforms without extra ID requirements

        if (facebookPageId) {
            platforms.push('facebook');
        } else {
            console.log('Skipping Facebook: No Page ID found.');
        }

        if (pinterestBoardId) {
            platforms.push('pinterest');
        } else {
            console.log('Skipping Pinterest: No Board ID found.');
        }

        console.log(`Uploading to platforms: ${platforms.join(', ')}`);

        const form = new FormData();
        form.append('user', username);
        platforms.forEach(p => form.append('platform[]', p));
        form.append('photos[]', fs.createReadStream(IMAGE_PATH));
        form.append('title', 'My Publication');

        if (facebookPageId) {
            form.append('facebook_page_id', facebookPageId);
        }

        if (pinterestBoardId) {
            form.append('pinterest_board_id', pinterestBoardId);
        }

        console.log('Uploading photo...');
        const response = await apiClient.post('/upload_photos', form, {
            headers: {
                ...form.getHeaders()
            }
        });

        console.log('Upload successful:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('Error uploading photo:', error.response ? error.response.data : error.message);
    }
}

async function main() {
    let username = await getUserProfile();

    if (!username) {
        console.error('Could not determine user profile username. Exiting.');
        return;
    }

    console.log(`Using profile: ${username}`);

    const facebookPageId = await getFacebookPageId(username);
    const pinterestBoardId = await getPinterestBoardId(username);

    await uploadPhoto(username, facebookPageId, pinterestBoardId);
}

main();
