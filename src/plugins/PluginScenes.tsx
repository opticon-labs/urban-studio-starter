import { useSceneStore } from '@/core/store';
import { plugins } from './index';

/** 켜진 플러그인의 Scene 을 Canvas 안에 */
export function PluginScenes() {
  const disabled = useSceneStore((s) => s.scene.disabledPlugins);
  return (
    <>
      {plugins
        .filter((p) => p.Scene && !disabled.includes(p.id))
        .map((p) => {
          const Scene = p.Scene!;
          return <Scene key={p.id} />;
        })}
    </>
  );
}
