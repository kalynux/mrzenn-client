import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthService } from '../components/services/auth.service';
import { AuthState, RegisterVendor, UpdateUser } from '../components/services/types/auth';
import { PlanService } from '../components/services/plans.service';
import { UserPlanState } from '../components/services/types/plans';

export const useUserPlanStore = create<UserPlanState>()(
    persist(
        (set, get) => ({
            userPlan: null,
            isLoading: false,
            getPlan: async () => {
                const plan = get().userPlan;
                if (!plan) {
                    set({ isLoading: true });

                    try {
                        const planService = new PlanService();
                        const planData = await planService.getMyPlans();
                        set({ userPlan: planData });
                        return planData;
                    } catch (error) {
                        console.error('UserPlan error:', error);
                        return { error: (error as Error).message || 'Error getting user plan' };
                    } finally {
                        set({ isLoading: false });
                    }
                } else {
                    return plan;
                }
            },
            clearPlan: () => {
                set({ userPlan: null });
            },
        }),
        {
            name: 'vendor-plan',
            partialize: (state) => ({
                userPlan: state.userPlan,
            }),
        }
    )
);
