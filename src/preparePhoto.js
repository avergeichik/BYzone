// Shrinks a photo in the browser before it is sent. Phone photos run to several
// megabytes, and the camera writes where they were taken into the file; drawing
// onto a canvas and re-encoding fixes both, because only the pixels survive.

export const MAX_PHOTOS = 5;

const MAX_SIDE = 1600;
const QUALITY = 0.8;

export default async function preparePhoto(file) {
  const source = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = source;
    // Rejects for anything the browser cannot read, such as HEIC outside Safari.
    await image.decode();

    const scale = Math.min(1, MAX_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));

    const context = canvas.getContext('2d');
    // JPEG has no transparency, and an unpainted pixel would come out black.
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    return await new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error('Could not encode the photo'))),
        'image/jpeg',
        QUALITY,
      );
    });
  } finally {
    URL.revokeObjectURL(source);
  }
}
