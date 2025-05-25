import Image from 'next/image';
import styles from './product-summary.module.css';
import { Product } from '../services/types/products';
import utils from '../services/utils.service';
import { useLanguage } from '../language-provider';

// interface Product {
//   _id: string
//   name: string
//   image: string
//   code: string
//   price: number
//   deliveryAgent: {
//     _id: string
//     name: string
//     delivery_fee: number
//   }
//   vendor: {
//     _id: string
//     name: string
//   }
// }

interface ProductSummaryProps {
    product: Product;
}

export default function ProductSummary({ product }: ProductSummaryProps) {
    const { language } = useLanguage();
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
                <span className={styles.productCode}>Product Code: {product.product_code}</span>
                <span className={styles.productPrice}>
                    {utils.formatCurrency(Number(product.price), language)}
                </span>
            </div>
        </div>
        // <div className={styles.container}>
        //   <div className={styles.header}>
        //     <h2 className={styles.title}>Order Summary</h2>
        //     <p className={styles.subtitle}>Review the product you're about to order</p>
        //   </div>

        //   <div className={styles.detailsGrid}>
        //     <div className={styles.detailCard}>
        //       <div className={styles.detailIcon}>🏪</div>
        //       <div className={styles.detailContent}>
        //         <h4 className={styles.detailTitle}>Vendor</h4>
        //         <p className={styles.detailValue}>{product.vendorId.name}</p>
        //         <p className={styles.detailId}>ID: {product.vendorId._id}</p>
        //       </div>
        //     </div>

        //     {product.deliveryAgentId && <div className={styles.detailCard}>
        //       <div className={styles.detailIcon}>🚚</div>
        //       <div className={styles.detailContent}>
        //         <h4 className={styles.detailTitle}>Delivery Agent</h4>
        //         <p className={styles.detailValue}>{product.deliveryAgentId.name}</p>
        //         <p className={styles.detailFee}>Delivery Fee (Standard): ${product.deliveryAgentId.delivery_fee.standard.toFixed(2)}</p>
        //         <p className={styles.detailFee}>Delivery Fee (Express): ${product.deliveryAgentId.delivery_fee.express.toFixed(2)}</p>
        //       </div>
        //     </div>}
        //   </div>
        // </div>
    );
}
