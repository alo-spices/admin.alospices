import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-view-product',
  templateUrl: './view-product.component.html',
  styleUrls: ['./view-product.component.css'],
})
export class ViewProductComponent {
  isLightboxOpen: boolean = false;

  lightboxImages: { src: string; alt: string }[] = [];

  currentImageIndex: number = 0;
  constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: any,
  ) {}

  // Open Lightbox
  openImageLightbox(
    image: string,
    alt: string = 'Product Image',
    gallery: string[] = [],
  ): void {
    const images = gallery.length ? gallery : [image];

    this.lightboxImages = images.map((src, index) => ({
      src,
      alt: `${alt} - Image ${index + 1}`,
    }));

    this.currentImageIndex = Math.max(
      0,
      this.lightboxImages.findIndex((item) => item.src === image),
    );

    this.isLightboxOpen = true;
  }

  // Close Lightbox
  closeImageLightbox(): void {
    this.isLightboxOpen = false;
    this.lightboxImages = [];
    this.currentImageIndex = 0;
  }

  // Previous Image
  previousImage(event: Event): void {
    event.stopPropagation();

    if (this.currentImageIndex > 0) {
      this.currentImageIndex--;
    } else {
      this.currentImageIndex = this.lightboxImages.length - 1;
    }
  }

  // Next Image
  nextImage(event: Event): void {
    event.stopPropagation();

    if (this.currentImageIndex < this.lightboxImages.length - 1) {
      this.currentImageIndex++;
    } else {
      this.currentImageIndex = 0;
    }
  }
}
