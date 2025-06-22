'use client';

import { useState } from 'react';
import styles from './category-section.module.css';
import { UserPlanLimitType } from '../../services/types/plans';
import { ProductFormDataType } from "../../services/types/products";

interface CategorySectionProps {
    formData: ProductFormDataType;
    onChange: (field: keyof ProductFormDataType, value: string) => void;
    errors: Record<string, string>;
    planLimit: UserPlanLimitType;
}

// Default categories with 3-8 character length
const DEFAULT_CATEGORIES = [
    'Tech',
    'Fashion',
    'Food',
    'Books',
    'Sports',
    'Beauty',
    'Home',
    'Toys',
    'Music',
    'Art',
    'Health',
    'Auto',
    'Garden',
    'Pets',
    'Office',
    'Games',
];

export default function CategorySection({
    formData,
    onChange,
    errors,
    planLimit,
}: CategorySectionProps) {
    const [showCustomInput, setShowCustomInput] = useState(false);
    const [customCategory, setCustomCategory] = useState('');
    const [customError, setCustomError] = useState('');

    // Handle default category selection
    const handleCategorySelect = (category: string) => {
        onChange('category', category);
        setShowCustomInput(false);
        setCustomCategory('');
        setCustomError('');
    };

    // Handle custom category input
    const handleCustomCategoryChange = (value: string) => {
        setCustomCategory(value);

        // Validate length constraints
        if (value.length < 3 && value.length > 0) {
            setCustomError('Category must be at least 3 characters');
        } else if (value.length > 8) {
            setCustomError('Category must be no more than 8 characters');
        } else {
            setCustomError('');
            if (value.length >= 3) {
                onChange('category', value);
            }
        }
    };

    // Handle custom category toggle
    const handleCustomToggle = () => {
        setShowCustomInput(!showCustomInput);
        if (!showCustomInput) {
            // Clear selected default category when switching to custom
            onChange('category', '');
            setCustomCategory('');
            setCustomError('');
        } else {
            // Clear custom input when switching back to default
            setCustomCategory('');
            setCustomError('');
            onChange('category', '');
        }
    };

    // Handle custom category submit
    const handleCustomSubmit = () => {
        if (customCategory.length >= 3 && customCategory.length <= 8) {
            onChange('category', customCategory);
            setCustomError('');
        }
    };

    return (
        <div className={styles.categorySection}>
            <h2 className={styles.sectionTitle}>Product Category</h2>
            
            {/* Help Text */}
            <div className={styles.helpText}>
                Categories help customers discover your products more easily. It is use to make your product code. Choose an existing
                category or create a custom one.
            </div>

            {/* Custom Category Input */}
            {showCustomInput && (
                <div className={styles.customCategoryContainer}>
                    <div className={styles.customInputGroup}>
                        <input
                            type="text"
                            value={customCategory}
                            onChange={(e) => handleCustomCategoryChange(e.target.value)}
                            placeholder="Enter custom category (3-8 characters)"
                            className={`${styles.customInput} ${
                                customError ? styles.inputError : ''
                            }`}
                            minLength={3}
                            maxLength={8}
                        />
                        <div className={styles.characterCount}>{customCategory.length}/8</div>
                    </div>
                    {customError && <div className={styles.errorText}>{customError}</div>}
                    <div className={styles.customInputHelp}>
                        Create a unique category name between 3-8 characters
                    </div>
                </div>
            )}

            {/* Default Categories */}
            {!showCustomInput && (
                <div className={styles.categoriesContainer}>
                    <h3 className={styles.categoriesTitle}>Choose from default categories:</h3>
                    <div className={styles.categoriesGrid}>
                        {DEFAULT_CATEGORIES.map((category) => (
                            <button
                                key={category}
                                type="button"
                                className={`${styles.categoryChip} ${
                                    formData.category === category ? styles.selected : ''
                                }`}
                                onClick={() => handleCategorySelect(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Selected Category Display */}
            {formData.category && (
                <div className={styles.selectedCategory}>
                    <div className={styles.selectedCategoryLabel}>Selected Category:</div>
                    <div className={styles.selectedCategoryValue}>
                        {formData.category}
                        <button
                            type="button"
                            className={styles.clearButton}
                            onClick={() => {
                                onChange('category', '');
                                setCustomCategory('');
                                setShowCustomInput(false);
                            }}
                        >
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M18 6L6 18M6 6l12 12"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            )}

            {/* Error Display */}
            {errors.category && <div className={styles.errorText}>{errors.category}</div>}

            {/* Custom Category Toggle */}
            <div className={styles.customToggle}>
                <button
                    type="button"
                    className={`${styles.toggleButton} ${showCustomInput ? styles.active : ''}`}
                    onClick={handleCustomToggle}
                >
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M12 5v14m-7-7h14"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    {showCustomInput ? "Go back" : "Create Custom Category"}
                </button>
            </div>
        </div>
    );
}
