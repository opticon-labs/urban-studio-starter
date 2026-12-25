/** public/data/ 의 site.json·레이어·terrain.bin 과 public/scene.json 을 읽어 스토어에 넣는다. */
import type { TerrainGrid } from '@/shared/terrain';
import { emptyScene, type LayerCollection, type SceneFile, type SiteManifest } from '@/shared/types';
import { useSceneStore, type SiteData } from '@/core/store';

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} 을 불러오지 못했습니다 (${res.status})`);
  return (await res.json()) as T;
}

export async function loadSite(base = '/data/'): Promise<void> {
  const st = useSceneStore.getState();
  try {
    const site = await getJson<SiteManifest>(base + 'site.json');
    const [buildings, roads, water, parcels, contours, bin] = await Promise.all([
      getJson<LayerCollection>(base + site.layers.buildings),
      getJson<LayerCollection>(base + site.layers.roads),
      getJson<LayerCollection>(base + site.layers.water),
      getJson<LayerCollection>(base + site.layers.parcels),
      getJson<LayerCollection>(base + site.layers.contours),
      fetch(base + site.terrain.file).then((r) => r.arrayBuffer()),
    ]);
    const terrain: TerrainGrid = { ...site.terrain, heights: new Float32Array(bin) };
    const data: SiteData = { buildings, roads, water, parcels, contours };
    st.setSiteData(site, data, terrain);
  } catch (e) {
    st.setLoadError(
      `대상지 데이터가 없습니다. 먼저 \`npm run import -- <수치지도 폴더>\` 를 실행하세요. (${e instanceof Error ? e.message : String(e)})`,
    );
  }
}

export async function loadScene(url = '/scene.json'): Promise<void> {
  try {
    const scene = await getJson<SceneFile>(url);
    useSceneStore.getState().setScene({ ...emptyScene(), ...scene });
  } catch {
    useSceneStore.getState().setScene(emptyScene());
  }
}
