'use client';

import { useState } from 'react';
import styles from './image-gallery.module.css';
import Image from 'next/image';

interface ImageGalleryProps {
    mainImage: string[];
    galleryImages: string[];
}

export default function ImageGallery({ mainImage, galleryImages }: ImageGalleryProps) {
    const [currentImage, setCurrentImage] = useState(mainImage[0]);
    const [isZoomed, setIsZoomed] = useState(false);

    // Combine main image with gallery images for the thumbnail strip
    const allImages = [...mainImage, ...galleryImages];

    return (
        <div className={styles.imageGallery}>
            <div
                className={`${styles.mainImageContainer} ${isZoomed ? styles.zoomed : ''}`}
                onClick={() => setIsZoomed(!isZoomed)}
            >
                <Image
                    width={100}
                    height={100}
                    src={currentImage || '/placeholder.svg'}
                    alt="Product"
                    className={styles.mainImage}
                    unoptimized
                />
                <div className={styles.zoomHint}>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <span>{isZoomed ? 'Click to zoom out' : 'Click to zoom in'}</span>
                </div>
            </div>

            {allImages.length > 1 && (
                <div className={styles.thumbnailStrip}>
                    {allImages.map((image, index) => (
                        <button
                            key={index}
                            className={`${styles.thumbnailButton} ${
                                currentImage === image ? styles.active : ''
                            }`}
                            onClick={() => setCurrentImage(image)}
                        >
                            <Image
                                width={100}
                                height={100}
                                src={image || '/placeholder.svg'}
                                alt={`Thumbnail ${index + 1}`}
                                className={styles.thumbnail}
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
