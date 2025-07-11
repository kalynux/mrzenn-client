// import { getOrderById } from './order.service';
import { backAction } from '../constants/api.constant';
import HttpService from './http.service';
import { SendParams } from './types/http';
import {
    ProductFormDataType,
    ProductType,
    UpdateProductFormDataType,
    UpdateProductType,
} from './types/products';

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

            super.requestDuration = 0;
            super.bodyType = 'form';
            const { success, data, message } = await super.send(reqData);
            if (!this.isProd) console.log({ success, data, message });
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
            if (!this.isProd) console.log({ success, data, message });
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
            if (!this.isProd) console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };

    updateProduct = async (dataToUpdate: UpdateProductFormDataType): Promise<ProductType> => {
        try {
            const reqData: SendParams = {
                route: 'PRODUCTS',
                method: 'PUT',
                data: this.convertToFormData(dataToUpdate, backAction.updateProduct),
                backAction: backAction.updateProduct,
            };

            super.bodyType = 'form';
            const { success, data, message } = await super.send(reqData);
            if (!this.isProd) console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };

    convertToFormData = (
        formState: ProductFormDataType | UpdateProductFormDataType,
        backAction: string
    ): FormData => {
        const formData = new FormData();

        // Append simple fields (strings, numbers, booleans)
        if ('productId' in formState && formState.productId !== undefined)
            formData.append('productId', formState.productId);
        if (formState.name !== undefined) formData.append('name', formState.name);
        if (formState.price !== undefined) formData.append('price', formState.price.toString());
        if (formState.description !== undefined)
            formData.append('description', formState.description);
        if (formState.category !== undefined) formData.append('category', formState.category);
        if (formState.isAvailable !== undefined)
            formData.append('isAvailable', String(formState.isAvailable));
        if (formState.hasDeliveryFee !== undefined)
            formData.append('hasDeliveryFee', String(formState.hasDeliveryFee));
        if (formState.pickupAddress !== undefined)
            formData.append('pickupAddress', formState.pickupAddress);
        if (formState.deliveryAgentId !== undefined)
            formData.append('deliveryAgentId', formState.deliveryAgentId);
        if (formState.deliveryAgentName !== undefined)
            formData.append('deliveryAgentName', formState.deliveryAgentName);
        if (formState.country !== undefined) formData.append('country', formState.country);
        if ('deliveryMethods' in formState && formState.deliveryMethods !== undefined)
            formData.append('deliveryMethods', JSON.stringify(formState.deliveryMethods));
        if ('paymentOptions' in formState && formState.paymentOptions !== undefined)
            formData.append('paymentOptions', JSON.stringify(formState.paymentOptions));
        if ('region' in formState && formState.region !== undefined)
            formData.append('region', JSON.stringify(formState.region));
        if ('faqs' in formState && formState.faqs !== undefined)
            formData.append('faqs', JSON.stringify(formState.faqs));
        if ('imagesToRemove' in formState && formState.imagesToRemove !== undefined)
            formData.append('imagesToRemove', JSON.stringify(formState.imagesToRemove));

        // Append image (File object)
        if (formState.image) {
            formData.append('image', formState.image);
        }
        if (formState.gallery && formState.gallery.length > 0) {
            formState.gallery.forEach((file) => {
                formData.append('gallery', file); // Key remains 'gallery' for all files
            });
        }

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
            if (!this.isProd) console.log({ success, data, message });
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
            if (!this.isProd) console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };
}
