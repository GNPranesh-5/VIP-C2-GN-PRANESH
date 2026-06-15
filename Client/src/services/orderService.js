import axios from "axios";

const API =
    "http://localhost:8000/api/orders";

export const getOrders = async () => {
    const res = await axios.get(API);
    return res.data;
};

export const createOrder = async (
    orderData
) => {
    const res = await axios.post(
        API,
        orderData
    );

    return res.data;
};