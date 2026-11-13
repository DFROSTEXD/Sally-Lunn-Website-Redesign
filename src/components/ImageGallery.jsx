import './ImageGallery.css'

function ImageGallery({ images }) {
  // Declares a React component named ImageGallery.
  // Receives an array called "images" through props.

  return (
    // Returns the JSX that React will render.

    <section className="image-gallery">
      {/* Container that groups all gallery images. */}

      {images.map((image) => (
        // Iterates through the images array.
        // "image" represents the current object.

        <img
          key={image.id}
          // Gives React a stable identifier for this image.

          src={image.src}
          // Specifies the location of the actual image file.

          alt={image.alt}
          // Provides a text description for accessibility.
          style={{ objectFit: image.fit }}
          // Sets how the image should be resized to fit its container.
        />
      ))}

    </section>
  )
}

export default ImageGallery
// Makes this component available for import in other files.