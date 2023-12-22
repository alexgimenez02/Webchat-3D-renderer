import { customMessage } from '@botonic/react'
import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

import { WEBCHAT_MESSAGE_HEIGHT, WEBCHAT_MESSAGE_WIDTH } from '../constants'
import textureSrc from './objects/earth/color.jpg'

interface ThreeSceneProps {
  url: string
}

const ThreeScene: React.FC<ThreeSceneProps> = ({ url }: ThreeSceneProps) => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let scene: THREE.Scene
    let camera: THREE.PerspectiveCamera
    let renderer: THREE.WebGLRenderer
    let square: THREE.Mesh
    const initScene = () => {
      // Initialize scene, camera, and renderer
      scene = new THREE.Scene()
      scene.background = new THREE.Color(0xffffff)
      camera = new THREE.PerspectiveCamera(
        50,
        WEBCHAT_MESSAGE_WIDTH / (WEBCHAT_MESSAGE_HEIGHT / 2),
        0.1,
        1000
      )
      camera.position.z = 50

      renderer = new THREE.WebGLRenderer()
      renderer.setSize(WEBCHAT_MESSAGE_WIDTH, WEBCHAT_MESSAGE_HEIGHT / 2)

      // Append the renderer to the DOM
      mountRef.current?.appendChild(renderer.domElement)

      const squareGeometry = new THREE.SphereGeometry(15, 15, 15) // Adjust the size as needed
      const squareLoader = new THREE.TextureLoader()
      const texture = squareLoader.load(url) // Adjust the color
      const squareMaterial = new THREE.MeshBasicMaterial({ map: texture }) // Apply the loaded texture
      square = new THREE.Mesh(squareGeometry, squareMaterial)
      scene.add(square)
    }

    const animate = () => {
      requestAnimationFrame(animate)

      square.rotation.y += 0.01

      // Render the scene
      if (renderer && scene && camera) {
        renderer.render(scene, camera)
      }
    }

    initScene()
    animate()

    // Cleanup
    return () => {
      // Clean up Three.js objects, remove event listeners, etc.
      if (scene && renderer) {
        const canvas = renderer.domElement
        scene.remove(...scene.children)
        renderer.dispose()
        canvas.remove()
      }
    }
  }, []) // Empty dependency array means this effect runs once after the initial render

  return (
    <div
      ref={mountRef}
      className='CanvasDiv'
      style={{
        width: WEBCHAT_MESSAGE_WIDTH,
        height: WEBCHAT_MESSAGE_HEIGHT / 2,
      }}
    />
  )
}

export default customMessage({ name: 'three-scene', component: ThreeScene })
