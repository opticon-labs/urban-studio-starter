import { useEffect } from 'react';
import { AppShell } from '@/ui/AppShell';
import { SceneRoot } from '@/core/scene/SceneRoot';
import { LayersPanel } from '@/core/panels/LayersPanel';
import { loadScene, loadSite } from '@/core/loaders/loadSite';
import { useSceneStore } from '@/core/store';

export default function App() {
  const loadError = useSceneStore((s) => s.loadError);
  const site = useSceneStore((s) => s.site);

  useEffect(() => {
    void loadSite();
    void loadScene();
  }, []);

  return (
    <AppShell toolbar={null} sidebar={<LayersPanel />}>
      {loadError ? (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <pre className="whitespace-pre-wrap max-w-xl rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">{loadError}</pre>
        </div>
      ) : (
        <>
          <SceneRoot />
          {!site && <div className="absolute inset-0 flex items-center justify-center text-slate-500">대상지 불러오는 중…</div>}
        </>
      )}
    </AppShell>
  );
}
