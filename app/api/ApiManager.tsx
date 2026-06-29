import axios from 'axios';

const ApiManager = axios.create({
    baseURL: 'https://reqres.in/api',
    responseType: 'json',
    headers: {
        'x-api-key': 'free_user_3F4dhZ8PyIyrqBoxRQEfRRq7ung'
    }
});

export default ApiManager;