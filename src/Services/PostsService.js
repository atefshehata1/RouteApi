
import axios from 'axios';

const baseUrl = `https://linked-posts.routemisr.com/posts?limit=50`;

export default async function getAllPosts() {
    try {
        let { data } = await axios.get(baseUrl, {
            headers: {
                token: localStorage.getItem("token")
            }
        });
        return data;
    } catch (error) {
        return error.response ? error.response.data.error : error.message;
    }
}

