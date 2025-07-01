import Image from 'next/image';
import styles from './product-summary.module.css';
import { ProductType } from '../services/types/products';
import utils from '../services/utils.service';
import { useLanguage } from '../language-provider';
interface ProductSummaryProps {
    product: ProductType;
}

export default function ProductSummary({ product }: ProductSummaryProps) {
    const { language, t } = useLanguage();
    return (
        <div className={styles.productCard}>
            <div className={styles.imageContainer}>
                <Image
                    src={product.image[0] || '/placeholder.svg?height=120&width=120'}
                    alt={product.name}
                    width={100}
                    height={100}
                    className={styles.productImage}
                />
            </div>

            <div className={styles.productInfo}>
                <span className={styles.productName}>{product.name}</span>
                <span className={styles.productCode}>
                    {t('product_code_label')}: {product.product_code}
                </span>
                <span className={styles.productPrice}>
                    {utils.formatCurrency(Number(product.price), language)}
                </span>
            </div>
        </div>
    );
}
