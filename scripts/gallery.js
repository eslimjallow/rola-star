// Gallery JavaScript for filtering and lightbox functionality

document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    const lightboxEmoji = document.getElementById('lightbox-emoji');
    const lightboxTitle = document.getElementById('lightbox-title');

    let currentImageIndex = 0;
    let filteredItems = [];

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter gallery items
            galleryItems.forEach(item => {
                const categories = item.getAttribute('data-category').split(' ');
                
                if (filter === 'all' || categories.includes(filter)) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // Lightbox functionality
    function openLightbox(index) {
        currentImageIndex = index;
        updateLightboxContent();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateLightboxContent() {
        const visibleItems = Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
        if (visibleItems.length === 0) {
            visibleItems.push(...galleryItems);
        }
        
        if (currentImageIndex >= visibleItems.length) {
            currentImageIndex = 0;
        }
        if (currentImageIndex < 0) {
            currentImageIndex = visibleItems.length - 1;
        }

        const currentItem = visibleItems[currentImageIndex];
        const image = currentItem.querySelector('.gallery-image');
        const placeholder = currentItem.querySelector('.gallery-image-placeholder');
        
        if (image) {
            // Real image exists
            const imageSrc = image.getAttribute('src');
            const imageAlt = image.getAttribute('alt') || 'Painting Project';
            
            // Update lightbox to show real image
            const lightboxContent = document.querySelector('.lightbox-content');
            const lightboxPlaceholder = document.getElementById('lightbox-placeholder');
            
            if (lightboxContent) {
                // Hide placeholder, show image
                if (lightboxPlaceholder) {
                    lightboxPlaceholder.classList.remove('active');
                }
                lightboxContent.innerHTML = `<img src="${imageSrc}" alt="${imageAlt}" style="max-width: 90vw; max-height: 90vh; object-fit: contain; border-radius: 10px;">`;
            }
        } else if (placeholder) {
            // Placeholder exists (fallback)
            const emoji = placeholder.querySelector('span')?.textContent || '🎨';
            const title = placeholder.querySelector('p')?.textContent || 'Painting Project';

            const lightboxContent = document.querySelector('.lightbox-content');
            const lightboxPlaceholder = document.getElementById('lightbox-placeholder');
            
            if (lightboxPlaceholder) {
                lightboxPlaceholder.classList.add('active');
                lightboxEmoji.textContent = emoji;
                lightboxTitle.textContent = title;
            }
        }

        filteredItems = visibleItems;
    }

    function showNextImage() {
        currentImageIndex++;
        updateLightboxContent();
    }

    function showPrevImage() {
        currentImageIndex--;
        updateLightboxContent();
    }

    // Open lightbox on gallery item click
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            const visibleItems = Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
            const actualIndex = visibleItems.indexOf(this);
            openLightbox(actualIndex >= 0 ? actualIndex : index);
        });
    });

    // Close lightbox
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Navigation buttons
    if (lightboxNext) {
        lightboxNext.addEventListener('click', function(e) {
            e.stopPropagation();
            showNextImage();
        });
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', function(e) {
            e.stopPropagation();
            showPrevImage();
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowRight') {
                showNextImage();
            } else if (e.key === 'ArrowLeft') {
                showPrevImage();
            }
        }
    });
});

