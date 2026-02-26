import axios from "axios";

const instance = axios.create({
  baseURL: 'https://6918855521a9635948705381.mockapi.io',
  headers: {'Content-Type': 'application/json'}
});


export default instance;