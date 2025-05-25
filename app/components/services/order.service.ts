// // import { getOrderById } from './order.service';
// import { backAction } from "../constants/api.constant";
// import type { CreateOrderData, Order, Ordered, Ordering, OrderStatus, PaymentTransaction } from '../types/order';
// import HttpService from './http.service';
// import { SendParams } from "./types/http";

// export class OrderService extends HttpService {
//     constructor() {
//         super();
//     }

//     addOrders = async (
//         orderData: Ordering
//     ): Promise<{ success: boolean; data: Ordered; message?: string }> => {
//         try {
//             const reqData: SendParams = {
//                 route: 'DELIVERY',
//                 method: 'POST',
//                 data: { ...orderData },
//                 backAction: backAction.,
//             };

//             const { success, data, message } = await super.send(reqData);
//             console.log({ success, data, message });
//             if (!success) throw new Error(message);
//             return { success, data, message };
//         } catch (error) {
//             throw error;
//         }
//     };

//     getOrderById = async (orderId: string): Promise<Order> => {
//         try {
//             const reqData: SendParams = {
//                 route: 'ORDERS',
//                 method: 'POST',
//                 data: { orderId },
//                 backAction: backAction.getOrderById,
//             };

//             const { success, data, message } = await super.send(reqData);
//             if (!success) throw new Error(message);
//             return data;
//         } catch (error) {
//             throw error;
//         }
//     };

//     getMyOrderHistory = async (): Promise<Order[]> => {
//         try {
//             const reqData: SendParams = {
//                 route: 'ORDERS',
//                 method: 'POST',
//                 // data: ,
//                 backAction: backAction.getMyOrderHistory,
//             };

//             const { success, data, message } = await super.send(reqData);
//             if (!success) throw new Error(message);
//             return data;
//         } catch (error) {
//             throw error;
//         }
//     };

//     getMyOrders = async (): Promise<Order[]> => {
//         try {
//             const reqData: SendParams = {
//                 route: 'ORDERS',
//                 method: 'POST',
//                 // data: { primaryPhone: phone, password },
//                 backAction: backAction.getMyOrders,
//             };

//             const { success, data, message } = await super.send(reqData);
//             if (!success) throw new Error(message);
//             return data;
//         } catch (error) {
//             throw error;
//         }
//     };

//     getOrderTransactions = async (orderId: string): Promise<PaymentTransaction[]> => {
//         try {
//             const reqData: SendParams = {
//                 route: 'ORDERS',
//                 method: 'POST',
//                 data: { orderId },
//                 backAction: backAction.getOrderTransactions,
//             };

//             const { success, data, message } = await super.send(reqData);
//             console.log({ success, data, message });
//             if (!success) throw new Error(message);
//             return data;
//         } catch (error) {
//             throw error;
//         }
//     };

//     changeOrderStatus = async (
//         orderId: string,
//         newStatus: OrderStatus
//     ): Promise<{ success: boolean; data: any; message: string | undefined }> => {
//         try {
//             const reqData: SendParams = {
//                 route: 'ORDERS',
//                 method: 'PATCH',
//                 data: { orderId, newStatus },
//                 backAction: backAction.changeOrderStatus,
//             };

//             console.log({ reqData });
//             const { success, data, message } = await super.send(reqData);
//             console.log({ success, data, message });
//             if (!success) throw new Error(message);
//             return { success, data, message };
//         } catch (error) {
//             throw error;
//         }
//     };
// }
