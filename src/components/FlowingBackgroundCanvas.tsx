import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface FlowingBackgroundCanvasProps {
  className?: string;
  intensity?: number;
}

function probeSoftwareWebGL(): boolean {
  const probe = document.createElement('canvas');
  const gl = probe.getContext('webgl2') || probe.getContext('webgl');
  if (!gl) return true;
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const rendererName = dbg
    ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
    : String(gl.getParameter(gl.RENDERER));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererName);
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;

  varying vec2 vUv;
  varying vec3 vNormalDir;
  varying float vElevation;

  float silkHeight(vec2 p, float t, float scrollPhase, vec2 ptr) {
    float w1 = sin(p.x * 0.22 + t * 0.34 + scrollPhase * 0.85) * 0.52;
    float w2 = cos(p.y * 0.27 - t * 0.26 + p.x * 0.11) * 0.42;
    float w3 = sin((p.x * 0.16 - p.y * 0.21) + t * 0.22) * 0.28;

    float d = length(p * vec2(0.08, 0.13) - ptr * 0.85);
    float swell = exp(-d * 1.45) * 0.18;

    return w1 + w2 + w3 + swell;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float h = silkHeight(pos.xy, uTime, uScroll, uPointer);

    float eps = 0.14;
    float hx = silkHeight(pos.xy + vec2(eps, 0.0), uTime, uScroll, uPointer);
    float hy = silkHeight(pos.xy + vec2(0.0, eps), uTime, uScroll, uPointer);

    vec3 norm = normalize(vec3(-(hx - h) / eps, -(hy - h) / eps, 1.0));

    pos.z += h;
    vElevation = h;
    vNormalDir = norm;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uIntensity;

  varying vec2 vUv;
  varying vec3 vNormalDir;
  varying float vElevation;

  void main() {
    // Pure, calm studio palette: Soft Sandstone trough -> Pearl Ivory -> Bright Sunlit Silk Crest
    vec3 troughCol = vec3(0.922, 0.906, 0.871);    // #EBE7DE
    vec3 midIvory = vec3(0.969, 0.961, 0.941);     // #F7F5F0
    vec3 crestSilk = vec3(1.000, 0.996, 0.984);    // #FFFEFB
    vec3 warmChampagne = vec3(0.980, 0.933, 0.816);// #FAEECE subtle sunlight kiss

    vec3 lightDir = normalize(vec3(0.42, 0.62, 0.92));
    float diffuse = clamp(dot(normalize(vNormalDir), lightDir), 0.0, 1.0);

    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfDir = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normalize(vNormalDir), halfDir), 0.0), 12.0);

    float heightFactor = smoothstep(-0.95, 0.95, vElevation);

    vec3 col = mix(troughCol, midIvory, smoothstep(0.18, 0.88, diffuse * 0.65 + heightFactor * 0.35));
    col = mix(col, crestSilk, smoothstep(0.55, 1.0, diffuse) * 0.72);
    col = mix(col, warmChampagne, spec * 0.42);

    // Wide feathered edge fade so surface merges seamlessly with zero box seams
    float edgeX = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
    float edgeY = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
    float alpha = edgeX * edgeY * 0.88 * uIntensity;

    gl_FragColor = vec4(col, alpha);
  }
`;

export function FlowingBackgroundCanvas({
  className = '',
  intensity = 1.0,
}: FlowingBackgroundCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = probeSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: isSoftwareGl ? 'low-power' : 'high-performance',
      });
    } catch {
      return;
    }

    const pixelRatio = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(pixelRatio);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.set(0, -1.1, 9.4);
    camera.lookAt(0, 0.15, 0);

    // Single smooth sculpted 3D silk drape surface (zero noisy line clutter)
    const silkGeo = new THREE.PlaneGeometry(26, 16, 72, 44);
    const silkMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uIntensity: { value: intensity },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const silkMesh = new THREE.Mesh(silkGeo, silkMat);
    silkMesh.rotation.set(-0.42, 0.06, -0.04);
    silkMesh.position.set(0, 0.1, 0);
    scene.add(silkMesh);

    let inView = true;
    let contextLost = false;
    let rafId = 0;
    let swTimer: number | null = null;
    let targetPtrX = 0;
    let targetPtrY = 0;
    let currPtrX = 0;
    let currPtrY = 0;
    let targetScroll = 0;
    let currScroll = 0;
    let elapsed = 0;
    let lastNow = performance.now();

    const syncScroll = () => {
      const vh = window.innerHeight || 900;
      targetScroll = Math.min(Math.max(window.scrollY / vh, 0), 4);
    };
    syncScroll();

    const updateSize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.position.z = camera.aspect < 1 ? 11.4 : 9.4;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      scheduleRender();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView) {
          lastNow = performance.now();
          scheduleRender();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        if (sync) gl.deleteSync(sync);
      }
      swTimer = window.setTimeout(cb, 80);
    }

    function renderFrame(now: number) {
      rafId = 0;
      if (contextLost || !inView || document.hidden) return;

      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;

      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      const dampSpeed = isSoftwareGl ? 12 : 5.5;
      currPtrX = THREE.MathUtils.damp(currPtrX, targetPtrX, dampSpeed, dt);
      currPtrY = THREE.MathUtils.damp(currPtrY, targetPtrY, dampSpeed, dt);
      currScroll = THREE.MathUtils.damp(currScroll, targetScroll, dampSpeed, dt);

      silkMat.uniforms.uTime.value = elapsed;
      silkMat.uniforms.uScroll.value = currScroll;
      silkMat.uniforms.uPointer.value.set(currPtrX, currPtrY);

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          afterDraw(() => {
            swTimer = null;
            if (!contextLost && inView && !document.hidden) {
              renderFrame(performance.now());
            }
          });
        } else {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      }
    }

    function scheduleRender() {
      if (contextLost || !inView || document.hidden) return;
      if (isSoftwareGl) {
        if (swTimer === null) {
          renderFrame(performance.now());
        }
      } else if (!rafId) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      if (window.innerWidth > 0 && window.innerHeight > 0) {
        targetPtrX = (e.clientX / window.innerWidth) * 2 - 1;
        targetPtrY = -((e.clientY / window.innerHeight) * 2 - 1);
      }
      if (prefersReducedMotion) {
        silkMat.uniforms.uPointer.value.set(targetPtrX, targetPtrY);
        renderer.render(scene, camera);
      } else {
        scheduleRender();
      }
    };

    const onScroll = () => {
      syncScroll();
      if (prefersReducedMotion) {
        silkMat.uniforms.uScroll.value = targetScroll;
        renderer.render(scene, camera);
      } else {
        scheduleRender();
      }
    };

    const onVisibility = () => {
      if (!document.hidden && inView) {
        lastNow = performance.now();
        scheduleRender();
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (swTimer !== null) {
        window.clearTimeout(swTimer);
        swTimer = null;
      }
    };

    const onContextRestored = () => {
      contextLost = false;
      lastNow = performance.now();
      scheduleRender();
    };

    const dom = renderer.domElement;
    dom.addEventListener('webglcontextlost', onContextLost);
    dom.addEventListener('webglcontextrestored', onContextRestored);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    renderer.render(scene, camera);
    if (!prefersReducedMotion) {
      scheduleRender();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (swTimer !== null) window.clearTimeout(swTimer);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      dom.removeEventListener('webglcontextlost', onContextLost);
      dom.removeEventListener('webglcontextrestored', onContextRestored);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      silkGeo.dispose();
      silkMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [intensity]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    />
  );
}
