import { customMessage } from '@botonic/react'
import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'

import { WEBCHAT_MESSAGE_HEIGHT, WEBCHAT_MESSAGE_WIDTH } from '../constants'
import { Sphere } from './three-components/sphere'

interface ThreeSceneProps {
  url?: string
  textureUrl?: string
}

const ThreeScene: React.FC<ThreeSceneProps> = ({
  url,
  textureUrl,
}: ThreeSceneProps) => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let scene: THREE.Scene
    let camera: THREE.PerspectiveCamera
    let renderer: THREE.WebGLRenderer
    let root: THREE.Group<THREE.Object3DEventMap>
    let controls: OrbitControls
    const sphere = Sphere({ textureUrl })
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
      controls = new OrbitControls(camera, renderer.domElement)
      // Append the renderer to the DOM
      mountRef.current?.appendChild(renderer.domElement)

      if (url === undefined) {
        scene.add(sphere)
      } else {
        const loader = new GLTFLoader()

        loader.load(
          url,
          glb => {
            root = glb.scene
            root.scale.set(0.2, 0.2, 0.2)
            scene.add(root)
          },
          xhr => {
            console.log((xhr.loaded / xhr.total) * 100 + '% loaded')
          },
          error => {
            console.log('An error happened', error)
          }
        )
      }
    }

    const animate = () => {
      requestAnimationFrame(animate)

      controls.update()
      // if (root) {
      //   root.rotation.y += 0.01
      // } else {
      //   sphere.rotation.y += 0.01
      // }

      // Render the scene
      if (renderer && scene && camera) {
        renderer.render(scene, camera)
      }
    }

    const addLight = () => {
      const light = new THREE.DirectionalLight(0xffffff, 1)
      light.position.set(2, 2, 5)
      scene.add(light)
    }

    initScene()
    addLight()
    animate()

    // Cleanup
    return () => {
      // Clean up Three.js objects, remove event listeners, etc.
      if (scene && renderer) {
        const canvas = renderer.domElement
        scene.remove(...scene.children)
        renderer.dispose()
        canvas.remove()

        if (controls) {
          controls.dispose()
        }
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
