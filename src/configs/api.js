import axios from 'axios'

const api = axios.create({
    baseURL: "https://ai-resume-api-0qs0.onrender.com"
})

export default api