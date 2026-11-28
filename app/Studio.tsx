'use client';

import dynamic from 'next/dynamic';
import { ChangeEvent, useMemo, useRef, useState } from 'react';

const ScenePreview = dynamic(() => import('./ScenePreview'), { ssr: false, loading: () => <div className="canvas-loading">Preparing 3D stage…</div> });

type Scene = { title: string; description: string; time: string; tone: string; icon: string };
type Character = { name: string; role: string; color: string; initials: string };

const starters: Scene[] = [
  { title: 'The last signal', description: 'Mara finds a flickering transmission beneath the ice.', time: '00:00 · 12s', tone: 'violet', icon: '◉' },
  { title: 'Into the blue', description: 'A descent through an abandoned research station.', time: '00:12 · 18s', tone: 'blue', icon: '⌁' },
  { title: 'First contact', description: 'Something ancient answers from the deep.', time: '00:30 · 15s', tone: 'amber', icon: '✳' },
];
const initialScript = `EXT. EUROPA — ICE PLAIN — NIGHT\n\nA pale sun hangs over the endless frozen horizon. Blue light pulses from a crack in the ice.\n\nMARA (V.O.)\nThey told us there was nothing left to find.\n\nMara kneels beside the signal beacon. Its light blinks once. Then twice.\n\nMARA\nI hear you.\n\nThe ice beneath her feet begins to glow.`;
const characters: Character[] = [
  { name: 'Mara Voss', role: 'The explorer', color: '#d5a77c', initials: 'MV' },
  { name: 'Unit 07', role: 'The companion', color: '#9eafff', initials: '07' },
];

function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = { grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z', film: 'M3 4h18v16H3zM7 4v4m5-4v4m5-4v4M7 16v4m5-4v4m5-4v4', settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0-6v2m0 16v2m10-10h-2M4 12H2m17.07-7.07-1.42 1.42M6.35 17.65l-1.42 1.42m14.14 0-1.42-1.42M6.35 6.35 4.93 4.93', sparkle: 'm12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3zm7 12 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z', play: 'm8 5 11 7-11 7z', plus: 'M12 5v14m-7-7h14', upload: 'M12 16V4m-5 5 5-5 5 5M4 20h16', chevron: 'm9 18 6-6-6-6', close: 'M18 6 6 18M6 6l12 12', clock: 'M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z' };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name] || paths.sparkle} /></svg>;
}

export default function Studio() {
  const [activeTab, setActiveTab] = useState('Storyboard');
  const [script, setScript] = useState(initialScript);
  const [prompt, setPrompt] = useState('A lone explorer discovers an impossible signal beneath Europa’s frozen ocean. Atmospheric sci-fi, intimate character moments, breathtaking scale.');
  const [scenes, setScenes] = useState(starters);
  const [selected, setSelected] = useState(0);
  const [selectedCharacter, setSelectedCharacter] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [notice, setNotice] = useState('');
  const [modelName, setModelName] = useState('');
  const uploadRef = useRef<HTMLInputElement>(null);
  const duration = useMemo(() => `${Math.max(1, scenes.length * 15)}s`, [scenes.length]);

  function generate() {
    if (!prompt.trim()) { setNotice('Add a story prompt before generating.'); return; }
    setGenerating(true); setNotice('');
    window.setTimeout(() => {
      const lines = prompt.split(/[.!?\n]+/).map((line) => line.trim()).filter(Boolean);
      const newScenes = (lines.length ? lines : [prompt]).slice(0, 5).map((line, index) => ({
        title: ['A world awakens', 'The discovery', 'A choice in the dark', 'Beyond the horizon', 'The signal returns'][index] || `Scene ${index + 1}`,
        description: line.charAt(0).toUpperCase() + line.slice(1), time: `00:${String(index * 15).padStart(2, '0')} · 15s`, tone: ['violet', 'blue', 'amber', 'teal', 'rose'][index % 5], icon: ['◉', '⌁', '✳', '◇', '✦'][index % 5],
      }));
      setScenes(newScenes); setSelected(0); setGenerating(false); setNotice('Storyboard draft created. Connect an AI provider to generate finished movie scenes.');
    }, 850);
  }

  function addScene() {
    const index = scenes.length;
    setScenes([...scenes, { title: `New scene ${index + 1}`, description: 'Describe what happens in this shot…', time: `00:${String(index * 15).padStart(2, '0')} · 15s`, tone: 'teal', icon: '✦' }]);
    setSelected(index);
  }

  function onModelUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) { setModelName(file.name); setNotice(`${file.name} added to your character assets. GLB/GLTF preview integration can be connected next.`); }
  }

  return (
    <main className="studio-shell">
      <aside className="sidebar">
        <a className="brand" href="#home"><span className="brand-mark"><span>✳</span></span><span className="brand-name">lumina<span className="brand-ai">AI</span><small>STORY STUDIO</small></span></a>
        <div className="workspace-label">WORKSPACE <button aria-label="Add workspace">＋</button></div>
        <button className="workspace-select"><span className="workspace-avatar">N</span><span>Nebula Pictures<small>Free workspace</small></span><span className="dots">···</span></button>
        <div className="nav-label">CREATE</div>
        {['Storyboard', 'Characters', 'Assets'].map((tab, i) => <button key={tab} onClick={() => setActiveTab(tab)} className={`nav-item ${activeTab === tab ? 'active' : ''}`}><Icon name={i === 0 ? 'film' : i === 1 ? 'grid' : 'upload'} />{tab}{tab === 'Characters' && <span className="nav-count">{characters.length}</span>}</button>)}
        <div className="nav-label projects-label">YOUR PROJECTS <button aria-label="Add project">＋</button></div>
        <button className="project-link selected-project"><span className="project-dot purple"/> The Last Signal</button>
        <button className="project-link"><span className="project-dot orange"/> Paper Moons</button>
        <button className="project-link"><span className="project-dot green"/> Untitled project</button>
        <div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-icon">✧</div><strong>Make something<br/>unforgettable.</strong><p>Unlock more generations and bring your stories to life.</p><button onClick={() => setNotice('Plans and billing are not connected in this demo.')}>Explore plans <span>↗</span></button></div><button className="user-profile"><span className="user-avatar">K</span><span>Krishna Soni<small>Personal account</small></span><span className="dots">···</span></button></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><div className="breadcrumbs"><span>Projects</span><Icon name="chevron"/><strong>The Last Signal</strong><span className="save-state"><span/> All changes saved</span></div><div className="top-actions"><button className="icon-button" aria-label="Settings"><Icon name="settings"/></button><button className="share-button" onClick={() => { navigator.clipboard?.writeText(window.location.href); setNotice('Project link copied to clipboard.'); }}>↗ <span>Share</span></button><button className="export-button" onClick={() => setNotice('Export will be available when movie rendering is connected.')}>Export movie <span>⌄</span></button></div></header>
        <div className="content-wrap">
          <div className="project-heading"><div><div className="eyebrow"><span className="live-dot"/> YOUR FILM PROJECT</div><h1>The Last Signal <button aria-label="Edit project title" onClick={() => setNotice('Rename this project from project settings.')}>✎</button></h1><p>A story of first contact, at the edge of everything.</p></div><div className="heading-meta"><div className="avatar-stack"><span>M</span><span>07</span><button>＋</button></div><span className="meta-divider"/><span className="duration"><Icon name="clock"/>{duration}</span></div></div>

          <section className="prompt-card"><div className="prompt-top"><div className="prompt-title"><span className="sparkle-box"><Icon name="sparkle"/></span><div><strong>What’s your movie about?</strong><small>Start with a story, a feeling, or a single moment.</small></div></div><span className="prompt-badge">✦ AI STORYTELLER</span></div><textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} aria-label="Movie story prompt" placeholder="Describe your movie idea…"/><div className="prompt-footer"><span><span className="tip-icon">✦</span> Tip: Include a mood, setting, or visual style</span><button className="generate-button" onClick={generate} disabled={generating}><Icon name={generating ? 'clock' : 'sparkle'}/>{generating ? 'Building story…' : 'Generate storyboard'}<span>↗</span></button></div></section>

          <div className="section-heading"><div><h2>Your storyboard</h2><p>Shape each moment into a scene.</p></div><div className="story-actions"><span className="scene-count">{scenes.length} SCENES</span><button className="add-scene-button" onClick={addScene}><Icon name="plus"/> Add scene</button></div></div>
          <div className="storyboard-grid">{scenes.map((scene, i) => <button key={`${scene.title}-${i}`} onClick={() => setSelected(i)} className={`scene-card ${selected === i ? 'scene-selected' : ''}`}><div className={`scene-art art-${scene.tone}`}><div className="art-orb"/><span className="scene-art-icon">{scene.icon}</span><span className="scene-number">SCENE {String(i + 1).padStart(2, '0')}</span><span className="scene-play"><Icon name="play"/></span><span className="scene-duration">{scene.time.split('·')[1]?.trim()}</span></div><div className="scene-info"><strong>{scene.title}</strong><p>{scene.description}</p></div></button>)}<button className="add-scene-card" onClick={addScene}><span><Icon name="plus"/></span><strong>Add a scene</strong><small>Continue your story</small></button></div>

          <div className="lower-grid"><section className="script-panel"><div className="panel-heading"><div><span className="panel-icon script-icon">▤</span><div><h3>Screenplay</h3><p>Your story, line by line</p></div></div><button onClick={() => { navigator.clipboard?.writeText(script); setNotice('Screenplay copied to clipboard.'); }}>Copy script ↗</button></div><textarea className="script-editor" value={script} onChange={(e) => setScript(e.target.value)} aria-label="Screenplay editor" spellCheck={false}/><div className="script-footer"><span>{script.trim().split(/\s+/).filter(Boolean).length} words</span><span>Screenplay format <span className="green-check">✓</span></span></div></section>

          <section className="character-panel"><div className="panel-heading"><div><span className="panel-icon character-icon">✧</span><div><h3>Characters</h3><p>Your cast, brought to life</p></div></div><button onClick={() => setNotice('Character creator is ready for an AI model-generation integration.')}>＋ Add</button></div><div className="character-preview"><ScenePreview color={characters[selectedCharacter]?.color}/><div className="preview-label"><span className="preview-live"/> 3D PREVIEW <span className="preview-hint">DRAG TO ROTATE</span></div><div className="character-nameplate"><span className="character-initials" style={{ background: characters[selectedCharacter]?.color }}>{characters[selectedCharacter]?.initials}</span><span><strong>{characters[selectedCharacter]?.name}</strong><small>{characters[selectedCharacter]?.role}</small></span><button aria-label="Character options" onClick={() => setNotice('Character settings are not connected yet.')}>···</button></div></div><div className="character-list">{characters.map((character, i) => <button className={`character-row ${selectedCharacter === i ? 'character-active' : ''}`} key={character.name} onClick={() => setSelectedCharacter(i)}><span className="character-mini" style={{ background: character.color }}>{character.initials}</span><span><strong>{character.name}</strong><small>{character.role}</small></span><span className="character-chevron">›</span></button>)}</div><input ref={uploadRef} className="hidden-input" type="file" accept=".glb,.gltf,model/gltf-binary,model/gltf+json" onChange={onModelUpload}/><button className="upload-model" onClick={() => uploadRef.current?.click()}><Icon name="upload"/><span>{modelName || 'Upload a 3D character model'}</span><span className="file-types">GLB · GLTF</span></button></section></div>
          <footer className="app-footer"><span>Made for stories worth telling <span>✳</span></span><span>Autosaved just now · Draft mode</span></footer>
        </div>
      </section>
      {notice && <div role="status" className="toast"><span>✳</span>{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><Icon name="close"/></button></div>}
    </main>
  );
}
