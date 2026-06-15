import axios from "axios";

const API =
    "http://localhost:8000/api/auth";

export const registerUser = async (
    userData
) => {
    const response = await axios.post(
        `${API}/register`,
        userData
    );

    return response.data;
};

export const loginUser = async (
    userData
) => {
    const response = await axios.post(
        `${API}/login`,
        userData
    );

    return response.data;
};

export const registerAdmin = async (
    adminData
) => {
    const response = await axios.post(
        `${API}/admin-register`,
        adminData
    );

    return response.data;
};

export const loginAdmin = async (
    adminData
) => {
    const response = await axios.post(
        `${API}/admin-login`,
        adminData
    );

    return response.data;
};