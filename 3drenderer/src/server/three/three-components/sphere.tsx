import * as THREE from 'three'

export const Sphere = ({ textureUrl = '' }) => {
  const sphereGeometry = new THREE.SphereGeometry(15, 15, 15) // Adjust the size as needed
  const sphereLoader = new THREE.TextureLoader()
  let sphereMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 }) // Default color
  if (textureUrl !== '') {
    const texture = sphereLoader.load(textureUrl) // Adjust the color
    sphereMaterial = new THREE.MeshBasicMaterial({ map: texture }) // Apply the loaded texture
  }

  return new THREE.Mesh(sphereGeometry, sphereMaterial)
}
