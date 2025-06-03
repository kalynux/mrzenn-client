// import { getOrderById } from './order.service';
import { backAction } from '../constants/api.constant';
import HttpService from './http.service';
import { SendParams } from './types/http';
import { ProductFormDataType, ProductType, UpdateProductType } from './types/products';

export class ProductService extends HttpService {
    constructor() {
        super();
    }

    addProduct = async (productData: ProductFormDataType): Promise<ProductType> => {
        try {
            const reqData: SendParams = {
                route: 'PRODUCTS',
                method: 'POST',
                data: this.convertToFormData(productData, backAction.addProduct),
                backAction: backAction.addProduct,
            };

            super.bodyType = 'form';
            const { success, data, message } = await super.send(reqData);
            console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };

    getProductById = async (productId: string): Promise<ProductType> => {
        try {
            const reqData: SendParams = {
                route: 'PRODUCTS',
                method: 'POST',
                data: { productId },
                backAction: backAction.getProductById,
            };

            const { success, data, message } = await super.send(reqData);
            console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };

    getMyProduct = async (): Promise<ProductType[]> => {
        try {
            const reqData: SendParams = {
                route: 'PRODUCTS',
                method: 'POST',
                // data: { productId },
                backAction: backAction.getMyProduct,
            };

            const { success, data, message } = await super.send(reqData);
            console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };

    updateProduct = async (dataToUpdate: UpdateProductType): Promise<ProductType> => {
        try {
            const formData = new FormData();

            const reqData: SendParams = {
                route: 'PRODUCTS',
                method: 'PUT',
                data: dataToUpdate,
                backAction: backAction.updateProduct,
            };

            const { success, data, message } = await super.send(reqData);
            console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };

    convertToFormData = (formState: ProductFormDataType, backAction: string): FormData => {
        const formData = new FormData();

        // Append simple fields (strings, numbers, booleans)
        formData.append('name', formState.name);
        formData.append('price', formState.price.toString());
        formData.append('description', formState.description);
        formData.append('category', formState.category);
        formData.append('isAvailable', String(formState.isAvailable));
        formData.append('hasDeliveryFee', String(formState.hasDeliveryFee));
        formData.append('pickupAddress', formState.pickupAddress);
        formData.append('deliveryAgentId', formState.deliveryAgentId);
        formData.append('deliveryAgentName', formState.deliveryAgentName);
        formData.append('country', formState.country);
        formData.append('deliveryMethods', JSON.stringify(formState.deliveryMethods));
        formData.append('paymentOptions', JSON.stringify(formState.paymentOptions));
        formData.append('region', JSON.stringify(formState.region));
        formData.append('faqs', JSON.stringify(formState.faqs));

        // Append arrays (deliveryMethods, paymentOptions, region)
        // formState.deliveryMethods.forEach((method, index) => {
        //     formData.append(`deliveryMethods[${index}]`, method);
        // });
        // formState.paymentOptions.forEach((option, index) => {
        //     formData.append(`paymentOptions[${index}]`, option);
        // });
        // formState.region.forEach((region, index) => {
        //     formData.append(`region[${index}]`, region);
        // });

        // Append image (File object)
        if (formState.image) {
            formData.append('image', formState.image);
        }

        // if (formState.gallery) {
        //     formData.append('gallery', [...formState.gallery]);
        // }

        // // Append gallery (multiple Files)
        // formState.gallery.forEach((file, index) => {
        //     formData.append(`gallery`, file);
        // });
        if (formState.gallery && formState.gallery.length > 0) {
            formState.gallery.forEach((file) => {
                formData.append('gallery', file); // Key remains 'gallery' for all files
            });
        }

        // // Append FAQs (array of objects)
        // formState.faqs.forEach((faq, index) => {
        //     formData.append(`faqs[${index}].question`, faq.question);
        //     formData.append(`faqs[${index}].answer`, faq.answer);
        // });

        if (backAction) {
            formData.append('backAction', backAction);
        }

        return formData;
    };

    updateProductState = async (dataToUpdate: UpdateProductType): Promise<ProductType> => {
        try {
            const reqData: SendParams = {
                route: 'PRODUCTS',
                method: 'PATCH',
                data: dataToUpdate,
                backAction: backAction.updateProductState,
            };

            const { success, data, message } = await super.send(reqData);
            console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };

    deleteProductById = async (productId: string): Promise<string> => {
        try {
            const reqData: SendParams = {
                route: 'PRODUCTS',
                method: 'DELETE',
                data: { productId },
                backAction: backAction.deleteProductById,
            };

            const { success, data, message } = await super.send(reqData);
            console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };
}
