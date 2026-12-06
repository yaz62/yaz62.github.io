(()=>{const x=document.querySelector("[data-game]"),F=document.querySelector("#df-puzzle"),M=document.querySelector("#df-archive"),u=document.querySelector("#df-date"),S=document.querySelector("#df-guess"),a=document.querySelector("#df-word"),E=document.querySelector("#df-submit"),d=document.querySelector("#df-status"),b=document.querySelector("#df-history"),_=document.querySelector("#df-share"),r=document.querySelector("#df-share-text"),f="2026-11-01",A=864e5,k=14*36e5,c=6,p=`
    flint grove ember plume basin chalk maple frost grain ridge
    orbit weave lemon birch piano crane linen storm slate coral
    brick pearl steam brush mango draft thorn honey prism blaze
    creek cedar shelf river quest charm ocean plant cloud frame
    grape stone blush twine quilt vault paint shore ivory toast
    sugar olive melon sharp grass wrist spice spark glade track
    glide smile hinge salve peach feast light flute crown yeast
    crisp shell stout heart bloom trail float steep amber chime
    patch sheep thyme badge angle apple clean space apron bread
    flour knead saucy berry cider roast fudge clove basil acorn
    aspen beech briar daisy hazel larch lilac lotus lupin mossy
    petal shrub sprig stalk straw tulip wheat zebra lemur otter
    gecko finch heron robin raven stork whale squid perch trout
    quail viper tiger bison koala moose horse dingo snail conch
    prawn skunk sloth mouse goose eider adder boxer pouch clasp
    crate globe glass latch lever panel plait plank plate prong
    screw shack spade spool spike stake stamp stein stool strap
    table timer tongs torch towel truss valve wharf canoe kayak
    cabin ferry train truck wagon scarf shirt dress skirt cloak
    denim drape glove suede satin nylon gauze blend check pleat
    print fiber brisk clear humid moist puffy rainy sleet snowy
    sunny swish windy vapor sandy loamy misty muddy rocky silty
    fjord loess gorge delta knoll swamp marsh beach field heath
    copse vista butte bluff bower azure black brown green ochre
    umber sepia white mauve beige color shade rouge cream glaze
    gloss faded vivid faint muted bleat chirp clack clang clink
    croak laugh pitch pulse quiet rumba salsa samba tempo trill
    thump voice waltz whine brass cello chord music organ verse
    choir
  `.trim().split(/\s+/),g={exact:{symbol:"✓",label:"in place",tile:"🟩"},present:{symbol:"↻",label:"elsewhere",tile:"🟨"},absent:{symbol:"−",label:"absent",tile:"⬛"}};let n,t,l,s,e=[],o,i=!1;const j=()=>new Date(Date.now()+k).toISOString().slice(0,10),C=e=>(Date.parse(e)-Date.parse(f))/A+1,O=e=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(e??"")||e<f||e>n)return!1;const t=new Date(e);return Number.isFinite(t.valueOf())&&t.toISOString().slice(0,10)===e},w=()=>"daily-five:"+t;function y(e,t){const n=[...t],s=[...e].map((e,s)=>e!==t[s]?"absent":(n[s]=null,"exact"));for(const[t,i]of[...e].entries()){if(s[t]==="exact")continue;const o=n.indexOf(i);if(o<0)continue;s[t]="present",n[o]=null}return s}function h(){const t=e.at(-1)===s;i=t||e.length===c,a.disabled=E.disabled=!o||i,_.hidden=!i,r.hidden=!0,d.textContent=t?"Solved in "+e.length+" of "+c+".":i?"The word was "+s.toUpperCase()+".":e.length?c-e.length+" guesses left.":o?"":"Loading word list…",b.replaceChildren();for(const[i,o]of e.entries()){const a=y(o,s),t=document.createElement("li");t.className="df-attempt";const n=document.createElement("span");n.className="df-attempt-number",n.textContent=i+1+".",n.setAttribute("aria-hidden","true"),t.append(n);for(const[c,s]of a.entries()){const r=o[c].toUpperCase(),e=document.createElement("span");e.className="df-mark "+s,e.setAttribute("role","img"),e.setAttribute("aria-label",r+", "+g[s].label);const n=document.createElement("span");n.setAttribute("aria-hidden","true"),n.append(r);const i=document.createElement("span");i.className="df-symbol",i.textContent=g[s].symbol,n.append(i),e.append(n),t.append(e)}b.append(t)}}function m(o){n=j(),t=O(o)?o:n,l=C(t),s=p[(l-1)%p.length],u.min=f,u.max=n,u.value=t,a.value="",F.textContent="#"+l+" · "+t,e=[];try{const t=JSON.parse(localStorage.getItem(w()));if(Array.isArray(t)&&t.length<=c&&t.every(e=>/^[a-z]{5}$/.test(e))){const n=t.indexOf(s);e=n<0?t:t.slice(0,n+1)}}catch{}h()}function v(){if(n===j())return;const e=t===n?null:t;m(e)}S.addEventListener("submit",n=>{n.preventDefault();const r=t;if(v(),!o||i||r!==t)return;const s=a.value.trim().toLowerCase();if(!/^[a-z]{5}$/.test(s)||!o.has(s)){d.textContent="Enter a five-letter English word.",a.select();return}e.push(s);try{localStorage.setItem(w(),JSON.stringify(e))}catch{}a.value="",h()}),M.addEventListener("submit",e=>{e.preventDefault();const t=u.value;if(!O(t))return;const s=new URL(window.location.href);t===n?s.searchParams.delete("date"):s.searchParams.set("date",t),window.history.replaceState(null,"",s),m(t)}),_.addEventListener("click",async()=>{const n=e.at(-1)===s?e.length:"X",o=e.map(e=>y(e,s).map(e=>g[e].tile).join("")),t=["Daily Five "+l+" "+n+"/"+c,"",...o].join(`
`);if(navigator.canShare?.({text:t}))try{await navigator.share({text:t});return}catch(e){if(e.name==="AbortError")return}try{await navigator.clipboard.writeText(t),d.textContent="Result copied."}catch{r.value=t,r.hidden=!1,r.focus(),r.select()}}),m(new URLSearchParams(window.location.search).get("date")),document.addEventListener("visibilitychange",()=>{document.hidden||v()}),window.setInterval(v,3e4),fetch(x.dataset.dictionary).then(e=>{if(!e.ok)throw new Error("Could not load dictionary");return e.text()}).then(e=>{o=new Set([...e.matchAll(/^[a-z]{5}$/gm)].map(e=>e[0]).concat(p)),h()}).catch(()=>{d.textContent="Could not load the word list. Reload to try again."})})()