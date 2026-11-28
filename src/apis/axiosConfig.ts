import { Backend } from "@/utils/constants";
import axios from "axios";

export const api = axios.create({
  baseURL: Backend,
  withCredentials: false,
});
