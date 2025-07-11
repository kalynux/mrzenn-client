import { backAction } from '../constants/api.constant';
import HttpService from './http.service';
import { StorageService } from './storage.service';
import { Conversation, GroupedConversations, MessageProduct } from './types/activity';
import { SendParams } from './types/http';

export class ActivityService extends HttpService {
    constructor() {
        super();
    }

    getMyUsersMessages = async (): Promise<GroupedConversations[]> => {
        try {
            const reqData: SendParams = {
                route: 'ACTIVITY',
                method: 'POST',
                // data: { whatsapp, password },
                backAction: backAction.getMyUsersMessages,
            };

            const { success, data, message } = await super.send(reqData);
            if (!success || !data) throw new Error(message);
            if (!this.isProd) console.log(data);
            return this.groupConversations(data);
        } catch (error) {
            throw error;
        }
    };

    private groupConversations(data: Conversation[]): GroupedConversations[] {
        const userGroups = new Map<string, Conversation[]>();

        // Group conversations by user (using whatsapp as unique identifier)
        data.forEach((conversation) => {
            const userKey = conversation.user.whatsapp;
            if (!userGroups.has(userKey)) {
                userGroups.set(userKey, []);
            }
            userGroups.get(userKey)!.push(conversation);
        });

        const result: GroupedConversations[] = [];

        userGroups.forEach((userConversations, whatsappNumber) => {
            // Find the most recent conversation for lastConversationId and timestamp
            const sortedConversations = userConversations.sort(
                (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
            );
            const lastConversationId = sortedConversations[0]._id;
            const timestamp = sortedConversations[0].updatedAt;

            const user = userConversations[0].user;
            const productMap = new Map<string, MessageProduct>();

            // Group user message by product (using productId as unique identifier)
            userConversations.forEach((conversation, idx) => {
                let productId: string;
                let product: any;

                if (conversation.productId) {
                    productId = conversation.productId._id;
                    product = conversation.productId;
                } else {
                    // Generate a unique string using index and timestamp
                    productId = `PRODUCT_NOT_FOUND-${idx}-${Date.now()}`;
                    product = {
                        _id: productId,
                        name: 'PRODUCT_NOT_FOUND',
                    };
                }

                if (!productMap.has(productId)) {
                    productMap.set(productId, {
                        product,
                        messages: [],
                    });
                }

                // Merge messages from this conversation
                productMap.get(productId)!.messages.push(...conversation.messages);
            });

            // Convert Map to array
            const products: MessageProduct[] = Array.from(productMap.values());

            result.push({
                lastConversationId,
                user,
                products,
                timestamp,
            });
        });

        return result;
    }
}
