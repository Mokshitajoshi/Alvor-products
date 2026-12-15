const productImageModules = import.meta.glob(
  '../assets/products/*/*.{png,jpg,jpeg,webp,avif}',
  { eager: true, import: 'default', query: '?url' },
);

const imageOrder = ['front', 'back', 'details'];

const productImagesById = Object.entries(productImageModules).reduce(
  (imagesById, [path, src]) => {
    const pathParts = path.split('/');
    const productId = pathParts[pathParts.length - 2];

    if (!imagesById[productId]) imagesById[productId] = [];
    imagesById[productId].push({ path, src });
    return imagesById;
  },
  {},
);

function getImageOrder(path) {
  const fileName = path.split('/').pop().split('.')[0].toLowerCase();
  const order = imageOrder.indexOf(fileName);
  return order === -1 ? imageOrder.length : order;
}

export function getProductImages(productId, fallbackImages) {
  const discoveredImages = productImagesById[productId];
  if (!discoveredImages?.length) {
    return Array.isArray(fallbackImages) ? fallbackImages : [fallbackImages];
  }

  return [...discoveredImages]
    .sort((first, second) => (
      getImageOrder(first.path) - getImageOrder(second.path)
      || first.path.localeCompare(second.path)
    ))
    .map((image) => image.src);
}
