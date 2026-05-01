import { useState } from 'react';

export const images = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=80',
    description: 'Fresh homemade pizza with basil and mozzarella'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80',
    description: 'Colorful healthy salad bowl with vegetables'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=80',
    description: 'Pasta dish topped with tomato sauce and herbs'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
    description: 'Dinner plate with grilled food and vegetables'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=80',
    description: 'Sweet dessert with powdered sugar and fruit'
  }
];

function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentImage = images[currentIndex];
  const isFirstImage = currentIndex === 0;
  const isLastImage = currentIndex === images.length - 1;

  function handlePrevious() {
    if (!isFirstImage) {
      setCurrentIndex(currentIndex - 1);
    }
  }

  function handleNext() {
    if (!isLastImage) {
      setCurrentIndex(currentIndex + 1);
    }
  }

  return (
    <main className="page">
      <section className="gallery-card">
        <p className="eyebrow">React State Assignment</p>
        <h1>Interactive Recipe Gallery</h1>
        <p className="intro">
          Browse through recipe images using the Previous and Next buttons.
          Navigation stops at the first and last recipe.
        </p>

        <div className="image-frame">
          <img src={currentImage.url} alt={currentImage.description} />
        </div>

        <h2>{currentImage.description}</h2>
        <p className="counter">
          Recipe {currentIndex + 1} of {images.length}
        </p>

        <div className="button-row">
          <button onClick={handlePrevious} disabled={isFirstImage}>
            Previous
          </button>
          <button onClick={handleNext} disabled={isLastImage}>
            Next
          </button>
        </div>

        <p className="status">
          {isFirstImage && 'You are at the first recipe.'}
          {isLastImage && 'You are at the last recipe.'}
          {!isFirstImage && !isLastImage && 'Use either button to continue browsing.'}
        </p>
      </section>
    </main>
  );
}

export default Gallery;
