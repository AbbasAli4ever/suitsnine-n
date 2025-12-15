import Image from 'next/image';

// Placeholder data for the images. 
// Replace these with your actual image paths and alt text.
// For Next.js, it's best to place images inside the `public` folder 
// and reference them by their path starting from `/`.
const businessImages = [
  { 
    id: 1, 
    src: '/card1.png', 
    alt: 'Stripe Email Screenshot',
    // You must provide width and height for local images in Next.js Image component
    // These should reflect the actual aspect ratio of your images.
    width: 400, 
    height: 450 
  },
  { 
    id: 2, 
    src: '/card2.png', 
    alt: 'Internal Memo Screenshot', 
    width: 400, 
    height: 450 
  },
  { 
    id: 3, 
    src: '/card3.png', 
    alt: 'Stripe Email Screenshot 2', 
    width: 400, 
    height: 450 
  },
  { 
    id: 4, 
    src: '/card4..png', 
    alt: 'Checkout.com Email Screenshot', 
    width: 400, 
    height: 450 
  },
  { 
    id: 5, 
    src: '/card5.png', 
    alt: 'Customer Reply Email Screenshot', 
    width: 400, 
    height: 450 
  },
  { 
    id: 6, 
    src: '/card6.png', 
    alt: 'Checkout.com Email Screenshot 2', 
    width: 400, 
    height: 450 
  },
];

export  const TrustedSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header Text */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Trusted by <span className="text-purple-700">300+ Businesses</span>
          </h2>
          <p className="mt-3 text-lg text-gray-600">
            Real Results. Real Relief.
          </p>
        </div>

        {/* Image Grid */}
        {/* This is a responsive 3-column grid on desktop, 
          2-column on tablets, and 1-column on mobile.
          The 'lg:grid-cols-3' and 'md:grid-cols-2' classes manage this. 
          'gap-6' controls the space between items.
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {businessImages.map((image) => (
            <div 
              key={image.id} 
              className="flex justify-center items-center p-4  "
            >
              {/* The Next.js Image component handles optimization.
                'object-contain' ensures the full image is visible within the container.
                'w-full h-auto' makes it responsive.
              */}
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}