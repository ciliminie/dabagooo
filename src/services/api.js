import axios from "axios";
import BASE_URL from "../config/baseUrl";

export default axios.create({
  baseURL: BASE_URL
});