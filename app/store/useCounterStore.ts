import { create } from "zustand";

type CounterState = {
    count: number;  // This holds the current count
    increase: () => void;  // Action to increase the count
    decrease: () => void;  // Action to decrease the count
};

export const useCounterStore = create<CounterState>(set => ({
    count: 0,  // Initial state of the count
    increase: () => set(state => ({ count: state.count + 1 })),  // Increments the count
    decrease: () => set(state => ({ count: state.count - 1 })),  // Decrements the count
}));