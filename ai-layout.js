/* Presentation only: existing nodes and event handlers are retained. */
(() => {
 const q=s=>document.querySelector(s),body=q('.ai-creation-body');
 body.classList.add('ai-layout-body');
 const header=document.createElement('header');header.className='ai-layout-header';header.innerHTML='<div><p class="eyebrow">LITTLE VOICES / BIG LITTLE SOUNDS</p><h1>Music Studio</h1></div><div class="ai-mode-switch"><button type="button" class="active" aria-pressed="true">Beginner · AI Generate</button><a href="#manual">Pro · Manual Compose</a></div>';
 const grid=document.createElement('div');grid.className='ai-create-grid';
 const left=document.createElement('section');left.className='ai-listen-column';left.innerHTML='<h2>Tap a pet. Hear its voice.</h2><p>Listen to a starter voice, then try your own recording.</p><div class="ai-demo-cards"></div><div class="ai-demo-player"><div><span id="layoutPreviewName">Your preview plays here</span></div><audio id="layoutPreviewAudio" controls preload="none"></audio><p class="ai-listen-note">Preview a voice above, or choose a finished recording below.</p></div>';
 const right=document.createElement('section');right.className='ai-input-column';right.innerHTML='<h2>Pet music</h2><p>Record or upload a pet call to make a remix.</p><div id="layoutUpload"></div><div class="ai-record-row"></div>';
 grid.append(left,right);body.prepend(header,grid);
 q('#aiTitle').hidden=true;q('#aiTitle').nextElementSibling.hidden=true;q('.ai-steps').hidden=true;q('.starter-voices').hidden=true;
 body.querySelectorAll(':scope > .eyebrow,:scope > .ai-step-heading').forEach(el=>el.hidden=true);
 const moveable=[];
 function borrow(node,host){const marker=document.createComment('manual control location');node.before(marker);moveable.push({node,marker,host})}
 const drop=q('#voiceDropZone');borrow(drop,q('#layoutUpload'));
 const record=q('#sourceRecord');borrow(record,right.querySelector('.ai-record-row'));
 const feedback=q('#voiceStatus');borrow(feedback,q('#layoutUpload'));
 const remix=q('#generateMeowRemix').closest('details');borrow(remix,right);remix.classList.add('ai-remix-tool');remix.open=true;
 const trim=q('#clipEditor').closest('details');borrow(trim,right);trim.classList.add('ai-extra-tools');
 const performers=q('.ai-performers');const manage=document.createElement('details');manage.className='ai-performer-details';manage.innerHTML='<summary>Manage band</summary>';manage.append(performers);right.append(manage);
 q('#aiRecordPet').hidden=true;q('#aiUploadPet').hidden=true;
 const tabs=q('.ai-task-tabs');tabs.hidden=true;
 const backing=document.createElement('section');
 backing.className='layout-eleven';
 backing.append(q('#aiSongDestination'));
 backing.querySelector('.ai-song-panel h2').textContent='Backing music';
 grid.prepend(backing);
 tabs.querySelector('[data-ai-task="song"]').click();
 left.append(q('.ai-example'));
 right.append(left);
 const result=document.createElement('section');result.className='ai-performance-result';result.innerHTML='<div class="ai-result-heading"><h2>Your pet performance</h2><p>Choose a scene, move your pets, then listen and save.</p></div>';q('.ai-stage-host').before(result);result.append(q('.ai-stage-host'),q('.ai-result-actions'));
 const starters=[
  {name:'Gray Cat',asset:'gray-cat',file:'starter-cat.mp3'},
  {name:'Dachshund',asset:'dachshund',file:'starter-dachshund.mp3'},
  {name:'Samoyed',asset:'samoyed',file:'starter-samoyed.mp3'}
 ];
 const demos=[
  {...starters[0],file:'preview-gray-cat.wav',scene:'stage-neon-night.png'},
  {...starters[1],file:'preview-dachshund.wav',scene:'stage-sunny-park.png'},
  {...starters[2],scene:'stage-seaside.png'},
  {name:'Bunny synth',asset:'bunny',file:'bunny-call.wav',scene:'stage-sunny-park.png'}
 ];
 left.querySelector('.ai-demo-cards').innerHTML=demos.map((p,i)=>`<button type="button" class="ai-demo-card" data-layout-preview="${i}" aria-label="Preview ${p.name}" style="--demo-scene:url('assets/backgrounds/${p.scene}')"><img src="assets/pets/${p.asset}.png" alt=""><span><b>${p.name}</b><small>${i===3?'Synthesized voice':'Starter call'}</small></span><i aria-hidden="true">▶</i></button>`).join('');
 const audio=q('#layoutPreviewAudio');
 body.addEventListener('click',e=>{const b=e.target.closest('[data-layout-preview]');if(!b)return;const example=demos[Number(b.dataset.layoutPreview)];if(playing)q('#stop').click();pauseAiSong();q('.ai-example audio').pause();audio.src='assets/sounds/'+example.file;q('#layoutPreviewName').textContent=example.name;audio.play().catch(()=>notify('Could not play this preview. Try again.'))});
 q('.ai-example audio').addEventListener('play',()=>{audio.pause();if(playing)q('#stop').click();pauseAiSong()});q('#play').addEventListener('click',()=>{audio.pause();q('.ai-example audio').pause()});q('#playMeowRemix').addEventListener('click',()=>audio.pause());
 function route(){const ai=document.body.dataset.studioView==='ai';for(const {node,marker,host} of moveable){if(ai)host.append(node);else marker.after(node)}audio.pause()}
 window.addEventListener('hashchange',route);window.addEventListener('pagehide',()=>audio.pause());route();
})();
