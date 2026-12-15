export function getProductImages(productId, imageNames) {
  const names = Array.isArray(imageNames) ? imageNames : [imageNames];
  return names.map((imageName) => (
    `/assets/products/${productId}/${encodeURIComponent(imageName)}`
  ));
}
