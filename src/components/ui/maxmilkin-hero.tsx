import { useEffect, useRef, useState, useLayoutEffect } from "react"
import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import barba from "@barba/core"

gsap.registerPlugin(ScrollTrigger)

// Design tokens matching itsoffbrand.com-DESIGN.md
const COLORS = {
  canvas: "#e5e4e0",
  panel: "#f1f0ec",
  ink: "#1d1d1d",
  listing: "#f4f4f4",
  yellow: "#facb0e",
  pink: "#f06ba8",
  blue: "#78bae6",
  rule: "#cdcdc9",
  orbit: "#bfbebe",
  white: "#ffffff",
  // Max Milkin specific
  sageGray: "#8C948A",
  sageDark: "#5A615C",
  stoneDark: "#1A1A1A",
  stoneMid: "#2D2D2D",
  offWhite: "#F2F4F1",
  overlayDark: "#0D0E0D",
} as const

const FONT_STACK = '"Instrument Serif", "Inter", Arial, sans-serif'

// Navigation links
const NAV_LINKS = [
  { label: "ABOUT", href: "/about" },
  { label: "AWARDS", href: "/awards" },
  { label: "WORKS", href: "/works" },
  { label: "EXPERTISE", href: "/expertise" },
  { label: "CONTACT", href: "/contact" },
] as const

// Hero headline lines - split for kinetic typography
const HERO_LINES = [
  "SCULPTING",
  "DIGITAL",
  "EXPERIENCES",
] as const

interface HeroProps {
  onNavigate?: (path: string) => void
}

export default function MaxMilkinHero({ onNavigate }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const transitionOverlayRef = useRef<HTMLDivElement>(null)
  const transitionTextRef = useRef<HTMLDivElement>(null)

  const [reducedMotion, setReducedMotion] = useState(false)
  const [webglAvailable, setWebglAvailable] = useState(true)
  const [sceneReady, setSceneReady] = useState(false)
  const [initError, setInitError] = useState<string | null>(null)
  const [canvasReady, setCanvasReady] = useState(false)

  // Three.js refs
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const boulderRef = useRef<THREE.Mesh | null>(null)
  const stonesRef = useRef<THREE.Mesh[]>([])
  const animationFrameRef = useRef<number | null>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const targetMouseRef = useRef({ x: 0, y: 0 })

  // ScrollTrigger refs
  const scrollTriggersRef = useRef<ScrollTrigger[]>([])

  // Check reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(mediaQuery.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener("change", handler)
    return () => mediaQuery.removeEventListener("change", handler)
  }, [])

  // Check WebGL availability
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas")
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
      setWebglAvailable(!!gl)
    } catch {
      setWebglAvailable(false)
    }
  }, [])

  // Mark canvas as ready once it has dimensions
  useLayoutEffect(() => {
    if (!canvasRef.current) return
    const checkSize = () => {
      const { width, height } = canvasRef.current!.getBoundingClientRect()
      if (width > 0 && height > 0) {
        setCanvasReady(true)
      } else {
        requestAnimationFrame(checkSize)
      }
    }
    requestAnimationFrame(checkSize)
  }, [])

  // Initialize Three.js scene
  const initThreeJS = () => {
    if (!canvasRef.current || !webglAvailable || !canvasReady) return

    const canvas = canvasRef.current
    const { width, height } = canvas.getBoundingClientRect()
    const dpr = Math.min(2, window.devicePixelRatio || 1)

    try {
      // Renderer
      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      })
      renderer.setSize(width, height)
      renderer.setPixelRatio(dpr)
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = THREE.PCFSoftShadowMap
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.0
      rendererRef.current = renderer

      // Scene
      const scene = new THREE.Scene()
      sceneRef.current = scene

      // Camera - positioned to frame the boulder
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
      camera.position.set(0, 2.5, 6)
      camera.lookAt(0, 0.5, 0)
      cameraRef.current = camera

      // Sage-gray studio backdrop (large plane behind)
      const backdropGeometry = new THREE.PlaneGeometry(40, 30)
      const backdropMaterial = new THREE.MeshStandardMaterial({
        color: COLORS.sageGray,
        roughness: 0.95,
        metalness: 0.0,
      })
      const backdrop = new THREE.Mesh(backdropGeometry, backdropMaterial)
      backdrop.position.set(0, 8, -12)
      backdrop.rotation.x = -Math.PI / 2
      backdrop.receiveShadow = true
      scene.add(backdrop)

      // Gradient floor plane (sage-gray grading to shadow)
      const floorGeometry = new THREE.PlaneGeometry(50, 50, 50, 50)
      const floorMaterial = new THREE.MeshStandardMaterial({
        color: COLORS.sageGray,
        roughness: 0.9,
        metalness: 0.05,
        vertexColors: true,
      })

      // Add vertex colors for gradient effect
      const positionAttr = floorGeometry.getAttribute("position")
      const colors = new Float32Array(positionAttr.count * 3)
      for (let i = 0; i < positionAttr.count; i++) {
        const z = positionAttr.getZ(i)
        const factor = THREE.MathUtils.clamp((z + 25) / 50, 0, 1)
        const r = THREE.MathUtils.lerp(0.55, 0.35, factor)
        const g = THREE.MathUtils.lerp(0.58, 0.38, factor)
        const b = THREE.MathUtils.lerp(0.54, 0.36, factor)
        colors[i * 3] = r
        colors[i * 3 + 1] = g
        colors[i * 3 + 2] = b
      }
      floorGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3))

      const floor = new THREE.Mesh(floorGeometry, floorMaterial)
      floor.rotation.x = -Math.PI / 2
      floor.position.y = 0
      floor.receiveShadow = true
      scene.add(floor)

      // Key light - directional from right, casting long shadows leftward
      const keyLight = new THREE.DirectionalLight(0xffffff, 2.5)
      keyLight.position.set(10, 15, 5)
      keyLight.target.position.set(0, 0.5, 0)
      keyLight.castShadow = true
      keyLight.shadow.mapSize.width = 2048
      keyLight.shadow.mapSize.height = 2048
      keyLight.shadow.camera.near = 0.5
      keyLight.shadow.camera.far = 50
      keyLight.shadow.camera.left = -15
      keyLight.shadow.camera.right = 15
      keyLight.shadow.camera.top = 15
      keyLight.shadow.camera.bottom = -15
      keyLight.shadow.bias = -0.0005
      keyLight.shadow.normalBias = 0.02
      keyLight.shadow.radius = 4
      scene.add(keyLight)
      scene.add(keyLight.target)

      // Ambient fill light
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
      scene.add(ambientLight)

      // Subtle hemisphere light for sky/ground variation
      const hemiLight = new THREE.HemisphereLight(
        new THREE.Color(COLORS.sageGray).multiplyScalar(1.2),
        new THREE.Color(COLORS.stoneDark).multiplyScalar(0.3),
        0.4
      )
      scene.add(hemiLight)

      // Create procedural boulder (fallback if no GLB)
      const createBoulder = (scale: number, position: THREE.Vector3, isMain = false) => {
        const geometry = new THREE.IcosahedronGeometry(1 * scale, 2)
        
        // Displace vertices with noise for organic shape
        const positionAttr = geometry.getAttribute("position")
        const noiseScale = isMain ? 0.18 : 0.22
        for (let i = 0; i < positionAttr.count; i++) {
          const x = positionAttr.getX(i)
          const y = positionAttr.getY(i)
          const z = positionAttr.getZ(i)
          const noise = 
            Math.sin(x * 7 + y * 5) * 
            Math.cos(z * 6 + x * 3) * 
            Math.sin(y * 4 + z * 2) * 
            noiseScale
          positionAttr.setXYZ(i, x + x * noise, y + y * noise * 0.5, z + z * noise)
        }
        geometry.computeVertexNormals()

        const material = new THREE.MeshStandardMaterial({
          color: isMain ? COLORS.stoneDark : COLORS.stoneMid,
          roughness: 0.88,
          metalness: 0.02,
        })

        const mesh = new THREE.Mesh(geometry, material)
        mesh.position.copy(position)
        mesh.castShadow = true
        mesh.receiveShadow = true
        if (isMain) {
          mesh.rotation.y = -0.3
          boulderRef.current = mesh
        } else {
          stonesRef.current.push(mesh)
        }
        return mesh
      }

      // Main central boulder
      const mainBoulder = createBoulder(1.8, new THREE.Vector3(0, 0.9, 0), true)
      scene.add(mainBoulder)

      // Three smaller stones for depth
      const stonePositions = [
        new THREE.Vector3(-4.5, 0.4, -3),  // midground-left
        new THREE.Vector3(-2.8, 0.35, 2.5), // foreground-left
        new THREE.Vector3(3.5, 0.3, 1.8),   // foreground-right
      ]
      stonePositions.forEach((pos, i) => {
        const stone = createBoulder(0.6 + i * 0.15, pos)
        stone.rotation.set(
          Math.random() * 0.5,
          Math.random() * Math.PI * 2,
          Math.random() * 0.3
        )
        scene.add(stone)
      })

      // Try to load GLB model as enhancement
      const loader = new GLTFLoader()
      loader.load(
        "/models/boulder.glb",
        (gltf) => {
          const model = gltf.scene
          model.traverse((child) => {
            if (child instanceof THREE.Mesh) {
              child.castShadow = true
              child.receiveShadow = true
              child.material = new THREE.MeshStandardMaterial({
                color: COLORS.stoneDark,
                roughness: 0.88,
                metalness: 0.02,
              })
            }
          })
          model.scale.set(1.8, 1.8, 1.8)
          model.position.set(0, 0.9, 0)
          model.rotation.y = -0.3
          
          // Replace procedural boulder
          if (boulderRef.current) {
            scene.remove(boulderRef.current)
            boulderRef.current.geometry.dispose()
            ;(boulderRef.current.material as THREE.Material).dispose()
          }
          // Find the first mesh in the model to use as boulder reference
          let firstMesh: THREE.Mesh | null = null
          model.traverse((child) => {
            if (child instanceof THREE.Mesh && !firstMesh) {
              firstMesh = child
            }
          })
          boulderRef.current = firstMesh
          scene.add(model)
        },
        undefined,
        (error) => {
          console.log("GLB not found, using procedural boulder:", error)
        }
      )

      // Handle resize
      const handleResize = () => {
        if (!rendererRef.current || !cameraRef.current || !canvasRef.current) return
        const { width, height } = canvasRef.current.getBoundingClientRect()
        if (width === 0 || height === 0) return
        cameraRef.current.aspect = width / height
        cameraRef.current.updateProjectionMatrix()
        rendererRef.current.setSize(width, height)
      }
      window.addEventListener("resize", handleResize)

      // Animation loop with parallax
      const animate = (time: number) => {
        if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return

        // Damped camera parallax
        if (!reducedMotion) {
          targetMouseRef.current.x += (mouseRef.current.x - targetMouseRef.current.x) * 0.05
          targetMouseRef.current.y += (mouseRef.current.y - targetMouseRef.current.y) * 0.05

          const baseX = 0
          const baseY = 2.5
          const baseZ = 6
          const parallaxStrength = 0.8

          cameraRef.current.position.x = baseX + targetMouseRef.current.x * parallaxStrength
          cameraRef.current.position.y = baseY - targetMouseRef.current.y * parallaxStrength * 0.5
          cameraRef.current.position.z = baseZ
          cameraRef.current.lookAt(
            targetMouseRef.current.x * 0.3,
            0.5 - targetMouseRef.current.y * 0.2,
            0
          )
        }

        // Subtle boulder rotation
        if (boulderRef.current && !reducedMotion) {
          boulderRef.current.rotation.y += 0.00015
        }

        rendererRef.current.render(sceneRef.current, cameraRef.current)
        animationFrameRef.current = requestAnimationFrame(animate)
      }

      animationFrameRef.current = requestAnimationFrame(animate)
      setSceneReady(true)

      // Cleanup
      return () => {
        window.removeEventListener("resize", handleResize)
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current)
        }
        // Dispose Three.js resources
        if (rendererRef.current) {
          rendererRef.current.dispose()
          rendererRef.current = null
        }
        if (sceneRef.current) {
          sceneRef.current.traverse((obj) => {
            if (obj instanceof THREE.Mesh) {
              obj.geometry.dispose()
              if (Array.isArray(obj.material)) {
                obj.material.forEach((m) => m.dispose())
              } else {
                obj.material.dispose()
              }
            }
          })
          sceneRef.current = null
        }
        cameraRef.current = null
        boulderRef.current = null
        stonesRef.current = []
      }
    } catch (error) {
      console.error("Three.js initialization error:", error)
      setInitError(error instanceof Error ? error.message : "Failed to initialize 3D scene")
      setWebglAvailable(false)
    }
  }

  // Initialize Three.js when canvas is ready
  useEffect(() => {
    if (!webglAvailable || !canvasReady) return
    const cleanup = initThreeJS()
    return cleanup
  }, [webglAvailable, reducedMotion, canvasReady])

  // Mouse move handler for parallax
  const handleMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    mouseRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
  }

  // Split headline into characters for kinetic typography
  const splitHeadline = () => {
    if (!headlineRef.current) return
    const lines = HERO_LINES
    headlineRef.current.innerHTML = ""
    headlineRef.current.setAttribute("aria-label", lines.join(" "))

    lines.forEach((line, lineIndex) => {
      const lineEl = document.createElement("div")
      lineEl.className = "hero-line"
      lineEl.style.opacity = "0"
      lineEl.style.transform = "translateY(60px)"
      lineEl.style.willChange = "opacity, transform"

      ;[...line].forEach((char, charIndex) => {
        const span = document.createElement("span")
        span.className = "hero-char"
        span.textContent = char === " " ? "\u00A0" : char
        span.style.display = "inline-block"
        span.style.opacity = "0"
        span.style.transform = "translateY(30px)"
        span.style.willChange = "opacity, transform"
        span.style.transition = "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
        span.style.transitionDelay = `${(lineIndex * 0.15 + charIndex * 0.03)}s`
        lineEl.appendChild(span)
      })
      headlineRef.current?.appendChild(lineEl)
    })
  }

  // Entrance animation - resolve from blur to sharp
  const playEntranceAnimation = () => {
    const headlineEl = headlineRef.current
    const navEl = navRef.current
    const heroEl = heroRef.current
    if (!headlineEl || !navEl || !heroEl) return

    const chars = headlineEl.querySelectorAll(".hero-char")
    const headlineContainer = heroEl.querySelector(".hero-headline")

    if (reducedMotion) {
      gsap.to(chars, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.02,
        ease: "power2.out",
      })
      if (headlineContainer) {
        gsap.to(headlineContainer, {
          filter: "blur(0px)",
          duration: 1,
          ease: "power2.out",
        })
      }
      gsap.to(navEl, { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: "power2.out" })
      return
    }

    if (headlineContainer) {
      gsap.set(headlineContainer, { filter: "blur(8px)" })
    }
    gsap.set(chars, { opacity: 0, y: 30 })
    gsap.set(navEl, { opacity: 0, y: -20 })

    const tl = gsap.timeline({ defaults: { ease: "expo.out" } })
    if (headlineContainer) {
      tl.to(headlineContainer, {
        filter: "blur(0px)",
        duration: 1.2,
      })
    }
    tl.to(
      chars,
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.025,
      },
      "-=0.6"
    )
    tl.to(navEl, { opacity: 1, y: 0, duration: 0.8 }, "-=0.4")
  }

  // Scroll-triggered exit animation
  const setupScrollAnimation = () => {
    if (reducedMotion) return

    scrollTriggersRef.current.forEach((st) => st.kill())
    scrollTriggersRef.current = []

    const heroEl = heroRef.current
    const headlineEl = headlineRef.current
    const navEl = navRef.current
    if (!heroEl || !headlineEl || !navEl) return

    const chars = headlineEl.querySelectorAll(".hero-char")
    const headlineContainer = heroEl.querySelector(".hero-headline")

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: heroEl,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress
          if (cameraRef.current) {
            cameraRef.current.position.y = 2.5 + progress * 8
            cameraRef.current.lookAt(0, 0.5 - progress * 4, 0)
          }
        },
      },
    })

    if (chars.length > 0) {
      scrollTl.to(chars, {
        opacity: 0,
        y: -80,
        duration: 1,
        stagger: 0.01,
        ease: "none",
      }, 0)
    }

    scrollTl.to(navEl, { opacity: 0, y: -20, duration: 0.5, ease: "none" }, 0)

    scrollTl.to(
      {},
      {
        duration: 1,
        ease: "none",
        onUpdate: () => {
          const allTriggers = ScrollTrigger.getAll()
          const progress = allTriggers[0]?.progress || 0
          if (boulderRef.current) {
            boulderRef.current.position.y = 0.9 + progress * 5
            boulderRef.current.rotation.y += 0.0005
          }
        },
      },
      0
    )

    const trigger = scrollTl.scrollTrigger
    if (trigger) {
      scrollTriggersRef.current.push(trigger)
    }
  }

  // Initialize animations after scene ready
  useEffect(() => {
    if (!sceneReady) return
    splitHeadline()
    playEntranceAnimation()
    setupScrollAnimation()

    return () => {
      scrollTriggersRef.current.forEach((st) => st.kill())
      scrollTriggersRef.current = []
    }
  }, [sceneReady])

  // Barba.js page transition
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    if (onNavigate) {
      onNavigate(href)
    } else {
      barba.go(href)
    }
  }

  // Barba leave transition - wipe overlay
  useEffect(() => {
    barba.init({
      transitions: [
        {
          name: "hero-transition",
          async leave(data) {
            if (transitionOverlayRef.current) {
              await gsap.to(transitionOverlayRef.current, {
                yPercent: 0,
                duration: 0.8,
                ease: "expo.inOut",
              })
            }
            if (transitionTextRef.current) {
              await gsap.to(transitionTextRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.4,
                ease: "expo.out",
              })
            }
            if (animationFrameRef.current) {
              cancelAnimationFrame(animationFrameRef.current)
              animationFrameRef.current = null
            }
            if (rendererRef.current) {
              rendererRef.current.dispose()
              rendererRef.current = null
            }
            if (sceneRef.current) {
              sceneRef.current.traverse((obj) => {
                if (obj instanceof THREE.Mesh) {
                  obj.geometry.dispose()
                  if (Array.isArray(obj.material)) {
                    obj.material.forEach((m) => m.dispose())
                  } else {
                    obj.material.dispose()
                  }
                }
              })
              sceneRef.current = null
            }
            cameraRef.current = null
            boulderRef.current = null
            stonesRef.current = []
            scrollTriggersRef.current.forEach((st) => st.kill())
            scrollTriggersRef.current = []
          },
          async enter(data) {
            if (transitionTextRef.current) {
              await gsap.to(transitionTextRef.current, {
                opacity: 0,
                y: -20,
                duration: 0.3,
                ease: "expo.in",
              })
            }
            if (transitionOverlayRef.current) {
              await gsap.to(transitionOverlayRef.current, {
                yPercent: -100,
                duration: 0.8,
                ease: "expo.inOut",
              })
            }
            window.location.reload()
          },
        },
      ],
    })

    return () => {
      barba.destroy()
    }
  }, [])

  // If WebGL failed, show static fallback
  if (!webglAvailable || initError) {
    return (
      <div
        ref={heroRef}
        className="hero-fallback"
        style={{
          width: "100%",
          height: "100vh",
          background: COLORS.sageGray,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-end",
          padding: "0 3vw",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <nav
          ref={navRef}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            padding: "2rem 3vw",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 10,
            opacity: 0,
          }}
        >
          <div style={{ fontFamily: FONT_STACK, fontWeight: 700, fontSize: "clamp(1rem, 1.5vw, 1.25rem)", letterSpacing: "0.15em", textTransform: "uppercase", color: COLORS.offWhite }}>
            ALCHEMETRYX
          </div>
          <div style={{ display: "flex", gap: "clamp(1.5rem, 3vw, 3rem)" }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                style={{
                  fontFamily: FONT_STACK,
                  fontWeight: 400,
                  fontSize: "clamp(0.7rem, 0.9vw, 0.85rem)",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: COLORS.offWhite,
                  textDecoration: "none",
                  opacity: 0.8,
                  transition: "opacity 0.3s ease",
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        <h1
          ref={headlineRef}
          className="hero-headline"
          style={{
            fontFamily: FONT_STACK,
            fontWeight: 400,
            fontSize: "clamp(2.5rem, 6vw, 6rem)",
            lineHeight: 1.05,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: COLORS.offWhite,
            textAlign: "right",
            maxWidth: "60ch",
            zIndex: 10,
            filter: "blur(0px)",
          }}
        >
          {HERO_LINES.map((line, i) => (
            <div key={i} style={{ marginBottom: "0.15em" }}>
              {line}
            </div>
          ))}
        </h1>

        <style>{`
          @media (prefers-reduced-motion: reduce) {
            .hero-headline {
              filter: none !important;
            }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div
      ref={heroRef}
      className="hero-container"
      style={{
        width: "100%",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        background: COLORS.sageGray,
      }}
      onMouseMove={handleMouseMove}
    >
      {/* WebGL Canvas - z-index: 1 */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          display: "block",
          background: COLORS.sageGray,
        }}
      />

      {/* UI Layer - z-index: 10 */}
      <nav
        ref={navRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          padding: "2rem 3vw",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 10,
          pointerEvents: "auto",
        }}
      >
        <div
          style={{
            fontFamily: FONT_STACK,
            fontWeight: 700,
            fontSize: "clamp(1rem, 1.5vw, 1.25rem)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: COLORS.offWhite,
          }}
        >
          ALCHEMETRYX
        </div>
        <div style={{ display: "flex", gap: "clamp(1.5rem, 3vw, 3rem)" }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              style={{
                fontFamily: FONT_STACK,
                fontWeight: 400,
                fontSize: "clamp(0.7rem, 0.9vw, 0.85rem)",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: COLORS.offWhite,
                textDecoration: "none",
                opacity: 0.8,
                transition: "opacity 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "1"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "0.8"
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Headline - positioned over central boulder */}
      <h1
        ref={headlineRef}
        className="hero-headline"
        style={{
          position: "absolute",
          top: "50%",
          right: "3vw",
          transform: "translateY(-50%)",
          fontFamily: FONT_STACK,
          fontWeight: 400,
          fontSize: "clamp(0.85rem, 1.1vw, 1.1rem)",
          lineHeight: 1.15,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: COLORS.offWhite,
          textAlign: "right",
          maxWidth: "35ch",
          zIndex: 10,
          filter: "blur(8px)",
          pointerEvents: "none",
        }}
      >
        {HERO_LINES.map((line, i) => (
          <div key={i} className="hero-line" style={{ marginBottom: "0.2em" }}>
            {line}
          </div>
        ))}
      </h1>

      {/* Page Transition Overlay */}
      <div
        ref={transitionOverlayRef}
        style={{
          position: "fixed",
          inset: 0,
          background: COLORS.overlayDark,
          transform: "translateY(100%)",
          zIndex: 100,
          pointerEvents: "none",
        }}
      />
      <div
        ref={transitionTextRef}
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%) translateY(20px)",
          fontFamily: FONT_STACK,
          fontWeight: 400,
          fontSize: "clamp(1.5rem, 3vw, 3rem)",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: COLORS.offWhite,
          opacity: 0,
          zIndex: 101,
          pointerEvents: "none",
        }}
      >
        LOADING
      </div>

      <style>{`
        .hero-container {
          font-family: ${FONT_STACK};
        }
        
        .hero-line {
          display: block;
        }
        
        .hero-char {
          display: inline-block;
        }

        @media (max-width: 768px) {
          .hero-headline {
            font-size: clamp(0.75rem, 1.5vw, 1rem) !important;
            right: 2vw !important;
            max-width: 80vw !important;
          }
          
          nav {
            padding: 1.5rem 2vw !important;
          }
          
          nav a {
            font-size: clamp(0.6rem, 1vw, 0.75rem) !important;
            letter-spacing: 0.2em !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-headline {
            filter: none !important;
          }
          
          .hero-char {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  )
}