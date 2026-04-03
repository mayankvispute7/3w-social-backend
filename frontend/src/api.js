import axios from 'axios';

const API = axios.create({
    baseURL: 'https://threew-social-backend-y7k2.onrender.com/api' // Your LIVE Render URL!
});

export default API;