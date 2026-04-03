import axios from 'axios';

// This points to your local backend right now. 
// When we deploy to Render later, we will change this URL!
const API = axios.create({
    baseURL: 'http://localhost:5000/api' 
});

export default API;