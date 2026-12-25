import { Section } from '@/ui/Section';
import { Toggle } from '@/ui/Toggle';
import { isDev, useSceneStore } from '@/core/store';
import { plugins } from '@/plugins';

/** 플러그인 켜기/끄기(저장됨) */
export function PluginsPanel() {
  const disabled = useSceneStore((s) => s.scene.disabledPlugins);
  const setEnabled = useSceneStore((s) => s.setPluginEnabled);
  return (
    <Section title="플러그인" defaultOpen={false}>
      {plugins.map((p) => (
        <Toggle key={p.id} label={`${p.title} (${p.id})`} checked={!disabled.includes(p.id)} onChange={(v) => setEnabled(p.id, v)} disabled={!isDev} />
      ))}
      <p className="text-xs text-slate-500">새 플러그인: <code>src/plugins/&lt;id&gt;/index.tsx</code> 를 만들면 자동으로 여기에 나타납니다. docs/plugin-guide.md</p>
    </Section>
  );
}
