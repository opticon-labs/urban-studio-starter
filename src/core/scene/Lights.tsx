import { Environment, Sky } from '@react-three/drei';
import { useSceneStore } from '@/core/store';

/** 하늘 + 태양(그림자) + 반구광 + HDR 환경맵. 태양 방향은 store.sunDirection (플러그인이 바꾼다). */
export function Lights() {
  const sun = useSceneStore((s) => s.sunDirection);
  const bbox = useSceneStore((s) => s.site?.bbox);
  const half = bbox ? Math.max(bbox.maxX - bbox.minX, bbox.maxY - bbox.minY) / 2 + 50 : 600;
  const dist = half * 2;
  const night = sun[1] <= 0;
  return (
    <>
      <Sky sunPosition={[sun[0] * 1000, Math.max(sun[1], 0.01) * 1000, sun[2] * 1000]} turbidity={6} rayleigh={1.2} />
      <hemisphereLight args={['#cfe3ff', '#6b6b5a', night ? 0.25 : 0.5]} />
      <directionalLight
        position={[sun[0] * dist, Math.max(sun[1], 0.02) * dist, sun[2] * dist]}
        intensity={night ? 0 : 2.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-left={-half}
        shadow-camera-right={half}
        shadow-camera-top={half}
        shadow-camera-bottom={-half}
        shadow-camera-near={1}
        shadow-camera-far={dist * 3}
      />
      <Environment files="/env/sky.hdr" background={false} environmentIntensity={night ? 0.2 : 0.6} />
    </>
  );
}
