import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { Box3, Group, Mesh, type Object3D } from 'three';
import { useSceneStore } from '@/core/store';
import type { PlacedModel } from '@/shared/types';
import { modelUrl } from '@/core/geo/coords';
import { isClick } from './Terrain';

/** 배치된 모델의 three 오브젝트·원본 bounds 레지스트리(기즈모·지면 놓기가 쓴다). */
const objects = new Map<string, Object3D>();
const bounds = new Map<string, Box3>();
export const getModelObject = (id: string) => objects.get(id);
export const getModelBounds = (id: string) => bounds.get(id);

function PlacedModelMesh({ model }: { model: PlacedModel }) {
  const gltf = useGLTF(modelUrl(model.file));
  const select = useSceneStore((s) => s.select);
  const selected = useSceneStore((s) => s.selectedId === model.id);
  const scene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    clone.traverse((o) => {
      if (o instanceof Mesh) { o.castShadow = true; o.receiveShadow = true; }
    });
    bounds.set(model.id, new Box3().setFromObject(clone));
    return clone;
  }, [gltf, model.id]);

  return (
    <group
      ref={(g: Group | null) => { if (g) objects.set(model.id, g); else objects.delete(model.id); }}
      position={model.position}
      rotation={[0, model.rotationY, 0]}
      scale={model.scale}
      visible={model.visible}
      onClick={(e) => { if (!isClick(e)) return; e.stopPropagation(); select(model.id); }}
    >
      <primitive object={scene} />
      {selected && <axesHelper args={[5]} />}
    </group>
  );
}

/** scene.json 의 모델들. 전/후 비교의 "전"이면 전부 숨긴다. */
export function PlacedModels() {
  const models = useSceneStore((s) => s.scene.models);
  const compareBefore = useSceneStore((s) => s.compareBefore);
  useEffect(() => () => { objects.clear(); bounds.clear(); }, []);
  if (compareBefore) return null;
  return <>{models.map((m) => <PlacedModelMesh key={m.id} model={m} />)}</>;
}
