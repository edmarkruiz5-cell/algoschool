const A={
bubble:{n:'Bubble Sort',t:0,d:'Bubble Sort repeatedly compares neighbouring elements and swaps them when they are in the wrong order. The largest value “bubbles” to the end after each pass.',c:['O(n)','O(n²)','O(n²)','O(1)','Yes'],h:['Compare the first two neighbours.','Swap them if the left one is bigger.','Move one step right and repeat until the end of the array.','The largest value is now in place. Repeat for the remaining part.']},
selection:{n:'Selection Sort',t:0,d:'Selection Sort finds the smallest value in the unsorted part and places it at the front, one position at a time.',c:['O(n²)','O(n²)','O(n²)','O(1)','No'],h:['Assume the first unsorted element is the minimum.','Scan the rest to find a smaller value.','Swap the minimum into the first unsorted position.','Grow the sorted part by one and repeat.']},
insertion:{n:'Insertion Sort',t:0,d:'Insertion Sort builds the sorted part one element at a time, like sorting playing cards in your hand.',c:['O(n)','O(n²)','O(n²)','O(1)','Yes'],h:['Take the next element as the key.','Shift bigger sorted elements one place to the right.','Drop the key into the gap.','Repeat until every element is inserted.']},
quick:{n:'Quick Sort',t:0,d:'Quick Sort picks a pivot, moves smaller values to its left and bigger values to its right, then sorts each side the same way (divide and conquer).',c:['O(n log n)','O(n log n)','O(n²)','O(log n)','No'],h:['Choose the last element as the pivot.','Move every value smaller than the pivot to the left side.','Place the pivot between the two sides. It is now in its final spot.','Repeat on the left and right parts.']},
counting:{n:'Counting Sort',t:0,d:'Counting Sort does not compare values. It counts how many times each value appears, then writes the values back in order. Works for whole numbers in a small range.',c:['O(n+k)','O(n+k)','O(n+k)','O(k)','Yes'],h:['Create a count array for values 0 to 99.','Go through the input and add 1 to the count of each value.','Walk the count array from 0 upward.','Write each value back as many times as it was counted.']},
radix:{n:'Radix Sort',t:0,d:'Radix Sort sorts numbers digit by digit, starting from the ones place, using stable buckets for each digit.',c:['O(d(n+k))','O(d(n+k))','O(d(n+k))','O(n+k)','Yes'],h:['Look at the ones digit of each number and drop it into buckets 0–9.','Collect the buckets in order.','Repeat with the tens digit.','After the last digit, the array is sorted.']},
merge:{n:'Merge Sort',t:0,d:'Merge Sort splits the array into halves, sorts each half, then merges the two sorted halves into one.',c:['O(n log n)','O(n log n)','O(n log n)','O(n)','Yes'],h:['Split the array in the middle.','Sort the left half and the right half the same way.','Compare the front of each half and take the smaller value.','Keep merging until both halves are used up.']},
linear:{n:'Linear Search',t:1,d:'Linear Search checks each element from left to right until it finds the target or reaches the end. The array does not need to be sorted.',c:['O(1)','O(n)','O(n)','O(1)',null],h:['Start at index 0.','Compare the current element with the target.','If equal, report the index. If not, move to the next element.','If the end is reached, the target is not in the array.']},
binary:{n:'Binary Search',t:1,d:'Binary Search needs a sorted array. It checks the middle element and throws away the half that cannot contain the target. The array is sorted for you when you start.',c:['O(1)','O(log n)','O(log n)','O(1)',null],h:['Set low = 0 and high = last index.','Check the middle element.','If the target is smaller, keep the left half. If bigger, keep the right half.','Repeat until found or the range is empty.']}};
const $=id=>document.getElementById(id);
let iter=0,cmpN=0,swpN=0,t0=0,tEnd=0;let orig=[],arr=[],it=null,timer=null,cur='bubble',hl,done=new Set();
const G={};
G.bubble=function*(a){const n=a.length;for(let i=0;i<n-1;i++){iter++;for(let j=0;j<n-i-1;j++){yield{cmp:[j,j+1],m:`Pass ${iter}: compare ${a[j]} and ${a[j+1]}`};if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];yield{swp:[j,j+1],m:'Swap: left was bigger'}}}done.add(n-i-1)}};
G.selection=function*(a){const n=a.length;for(let i=0;i<n-1;i++){iter++;let m=i;for(let j=i+1;j<n;j++){yield{cmp:[m,j],m:`Is ${a[j]} smaller than the current minimum ${a[m]}?`};if(a[j]<a[m])m=j}[a[i],a[m]]=[a[m],a[i]];done.add(i);yield{swp:[i,m],m:`Place ${a[i]} at position ${i}`}}};
G.insertion=function*(a){done.add(0);for(let i=1;i<a.length;i++){iter++;const k=a[i];let j=i-1;yield{cmp:[i],m:`Insert ${k} into the sorted part`};while(j>=0&&a[j]>k){a[j+1]=a[j];yield{swp:[j,j+1],m:`Shift ${a[j]} to the right`};j--}a[j+1]=k;yield{swp:[j+1],m:`Put ${k} at position ${j+1}`}}};
function* qs(a,lo,hi){if(lo>hi)return;if(lo===hi){done.add(lo);return}iter++;const p=a[hi];let i=lo;yield{piv:hi,m:`Pivot = ${p}`};for(let j=lo;j<hi;j++){yield{cmp:[j],piv:hi,m:`Is ${a[j]} smaller than pivot ${p}?`};if(a[j]<p){[a[i],a[j]]=[a[j],a[i]];yield{swp:[i,j],piv:hi,m:'Yes: move it to the left side'};i++}}[a[i],a[hi]]=[a[hi],a[i]];done.add(i);yield{swp:[i,hi],m:`Pivot ${p} is now in its final place`};yield*qs(a,lo,i-1);yield*qs(a,i+1,hi)}
G.quick=a=>qs(a,0,a.length-1);
G.counting=function*(a){const c=Array(100).fill(0);iter++;for(let i=0;i<a.length;i++){c[a[i]]++;yield{cmp:[i],m:`Count value ${a[i]}`}}let k=0;iter++;for(let v=0;v<100;v++){while(c[v]>0){c[v]--;a[k]=v;yield{swp:[k],m:`Write ${v} at position ${k}`};k++}}};
G.radix=function*(a){for(let e=1;e<100;e*=10){iter++;const b=Array.from({length:10},()=>[]);for(let i=0;i<a.length;i++){const d=Math.floor(a[i]/e)%10;b[d].push(a[i]);yield{cmp:[i],m:`${e===1?'Ones':'Tens'} digit of ${a[i]} is ${d}: bucket ${d}`}}let k=0;for(const x of b)for(const v of x){a[k]=v;yield{swp:[k],m:`Collect ${v} from the buckets`};k++}}};
function* ms(a,l,r){if(l>=r)return;const m=(l+r)>>1;yield*ms(a,l,m);yield*ms(a,m+1,r);iter++;const L=a.slice(l,m+1),R=a.slice(m+1,r+1);let i=0,j=0,k=l;while(i<L.length||j<R.length){const t=(j>=R.length||(i<L.length&&L[i]<=R[j]))?L[i++]:R[j++];a[k]=t;yield{swp:[k],range:[l,r],m:`Merge: write ${t} at position ${k}`};k++}yield{range:null}}
G.merge=a=>ms(a,0,a.length-1);
G.linear=function*(a,t){for(let i=0;i<a.length;i++){iter++;yield{cmp:[i],m:`Check ${iter}: is ${a[i]} equal to ${t}?`};if(a[i]===t){yield{found:i,m:`Found ${t} at index ${i} after ${iter} iteration${iter>1?'s':''}`};return}}yield{m:`${t} is not in the array (checked ${iter} iterations)`}};
G.binary=function*(a,t){let lo=0,hi=a.length-1;while(lo<=hi){iter++;const m=(lo+hi)>>1;yield{cmp:[m],range:[lo,hi],m:`Middle is ${a[m]} (index ${m}). Search range: ${lo} to ${hi}`};if(a[m]===t){yield{found:m,range:[lo,hi],m:`Found ${t} at index ${m} after ${iter} iteration${iter>1?'s':''}`};return}if(a[m]<t){lo=m+1;yield{range:[lo,hi],cmp:[m],m:`${a[m]} < ${t}: discard the left half`}}else{hi=m-1;yield{range:[lo,hi],cmp:[m],m:`${a[m]} > ${t}: discard the right half`}}}yield{range:null,m:`${t} is not in the array (checked ${iter} iterations)`}};

function cls(i){if(hl.found===i)return'f';if(hl.swp.includes(i))return's';if(hl.cmp.includes(i))return'c';if(hl.piv===i)return'p';if(done.has(i))return'd';if(hl.range&&(i<hl.range[0]||i>hl.range[1]))return'x';return''}
function draw(){const lab=arr.length<=26;$('box').innerHTML=arr.map((v,i)=>{const c=cls(i);const hot='csfp'.includes(c)&&c!=='';return `<div class="b ${c}" style="height:${Math.max(v,3)}%">${(lab||hot)?`<span>${v}</span>`:''}</div>`}).join('');stats()}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const C={
bubble:`def bubble_sort(arr):|Start the function. arr is the list of numbers.
  n = len(arr)|Count how many numbers there are.
  for i in range(n - 1):|Each pass (iteration) pushes the biggest number to the end.
    for j in range(n - i - 1):|Look at each pair of neighbours. The end is skipped because it is already sorted.
      if arr[j] > arr[j + 1]:|Compare the pair. Is the left one bigger?
        arr[j], arr[j + 1] = arr[j + 1], arr[j]|Yes, so swap them.
  return arr|Done. Return the sorted list.`,
selection:`def selection_sort(arr):|Start the function.
  n = len(arr)|Count the numbers.
  for i in range(n - 1):|Each pass fixes one position, from the left.
    min_i = i|Assume the current position holds the smallest.
    for j in range(i + 1, n):|Scan the rest of the list.
      if arr[j] < arr[min_i]:|Found something smaller?
        min_i = j|Remember where it is.
    arr[i], arr[min_i] = arr[min_i], arr[i]|Swap the smallest into position i.
  return arr|Return the sorted list.`,
insertion:`def insertion_sort(arr):|Start the function.
  for i in range(1, len(arr)):|Start at the 2nd number. The 1st is already sorted.
    key = arr[i]|The number we want to insert.
    j = i - 1|Start checking from the right end of the sorted part.
    while j >= 0 and arr[j] > key:|While the number on the left is bigger than the key...
      arr[j + 1] = arr[j]|...shift it one step to the right.
      j -= 1|Move one step to the left.
    arr[j + 1] = key|Drop the key into the gap.
  return arr|Return the sorted list.`,
quick:`def quick_sort(arr, lo, hi):|lo and hi are the first and last positions of the part we sort.
  if lo < hi:|Stop when the part has 0 or 1 number.
    p = partition(arr, lo, hi)|Put the pivot in its final spot. p is that position.
    quick_sort(arr, lo, p - 1)|Sort the left side of the pivot.
    quick_sort(arr, p + 1, hi)|Sort the right side of the pivot.

def partition(arr, lo, hi):|This function does the pivot work.
  pivot = arr[hi]|Choose the last number as the pivot.
  i = lo|i marks where the next smaller number will go.
  for j in range(lo, hi):|Check every number before the pivot.
    if arr[j] < pivot:|Is it smaller than the pivot?
      arr[i], arr[j] = arr[j], arr[i]|Yes, move it to the left side.
      i += 1|Move the marker one step right.
  arr[i], arr[hi] = arr[hi], arr[i]|Put the pivot between the small and big numbers.
  return i|Give back the pivot's final position.`,
counting:`def counting_sort(arr):|Start the function.
  count = [0] * 100|A tally sheet for values 0 to 99, all starting at 0.
  for x in arr:|Go through every number.
    count[x] += 1|Add 1 to the tally of that number.
  k = 0|k is the position we write to.
  for v in range(100):|Walk the tally sheet from 0 up to 99.
    while count[v] > 0:|While this value still has tally left...
      arr[k] = v|...write it back into the list.
      k += 1|Move to the next position.
      count[v] -= 1|Use up one tally.
  return arr|Return the sorted list.`,
radix:`def radix_sort(arr):|Start the function.
  exp = 1|exp = 1 means the ones digit. Later 10 means the tens digit.
  while exp < 100:|Repeat for each digit (ones, then tens).
    buckets = [[] for _ in range(10)]|Make 10 buckets, one for each digit 0 to 9.
    for x in arr:|Go through every number.
      buckets[(x // exp) % 10].append(x)|Drop it into the bucket of its current digit.
    arr = [x for b in buckets for x in b]|Collect the buckets in order, 0 to 9.
    exp *= 10|Move to the next digit.
  return arr|Return the sorted list.`,
merge:`def merge_sort(arr):|Start the function.
  if len(arr) <= 1:|One number (or none) is already sorted.
    return arr|Nothing to do. Go back.
  mid = len(arr) // 2|Find the middle.
  left = merge_sort(arr[:mid])|Sort the left half.
  right = merge_sort(arr[mid:])|Sort the right half.
  result = []|An empty list for the merged answer.
  i = j = 0|i and j point to the front of each half.
  while i < len(left) and j < len(right):|While both halves still have numbers...
    if left[i] <= right[j]:|Compare the two front numbers.
      result.append(left[i]); i += 1|Left is smaller: take it.
    else:|Otherwise...
      result.append(right[j]); j += 1|...take the right one.
  return result + left[i:] + right[j:]|Add any leftovers. Now the list is merged and sorted.`,
linear:`def linear_search(arr, target):|target is the number we are looking for.
  for i in range(len(arr)):|Check each position, from left to right.
    if arr[i] == target:|Is this the number we want?
      return i|Yes! Return its position (index).
  return -1|We checked everything. Not found, so return -1.`,
binary:`def binary_search(arr, target):|arr must be sorted first.
  lo, hi = 0, len(arr) - 1|The search range is the whole list.
  while lo <= hi:|Keep going while the range is not empty. Each loop is one iteration.
    mid = (lo + hi) // 2|Look at the middle number.
    if arr[mid] == target:|Is the middle the target?
      return mid|Yes! Return its position.
    elif arr[mid] < target:|Middle is too small, so the target is on the right.
      lo = mid + 1|Throw away the left half.
    else:|Middle is too big, so the target is on the left.
      hi = mid - 1|Throw away the right half.
  return -1|The range is empty. Not found.`};
function code(){$('code').innerHTML=C[cur].split('\n').map((l,i)=>{if(!l.trim())return'';const [c,...e]=l.split('|');return`<tr><td class="ln">${i+1}</td><td class="cd"><pre>${esc(c)}</pre></td><td>${e.join('|')}</td></tr>`}).join('')}
const U={bubble:'passes',selection:'passes',insertion:'elements inserted',quick:'partitions',counting:'phases',radix:'digit passes',merge:'merges',linear:'checks',binary:'checks'};
function stats(){const s=A[cur];const el=t0?(((tEnd||performance.now())-t0)/1000).toFixed(1):'0.0';$('stats').innerHTML=`<span><b>${iter}</b> iterations <small>(${U[cur]})</small></span>`+(['counting','radix'].includes(cur)?'':`<span><b>${cmpN}</b> comparisons</span>`)+(s.t?'':`<span><b>${swpN}</b> swaps / writes</span>`)+`<span><b>${el}s</b> elapsed</span>`}
function stop(){clearInterval(timer);timer=null;$('go').textContent='Start'}
function reset(){stop();iter=cmpN=swpN=t0=tEnd=0;arr=orig.slice();$('cust').value=orig.join(', ');done=new Set();hl={cmp:[],swp:[],piv:-1,found:-1,range:null};it=null;$('msg').textContent='Ready. Press Start to run or Step to go one move at a time.';draw()}
function rnd(){const n=+$('size').value;orig=Array.from({length:n},()=>1+Math.floor(Math.random()*99));$('tg').value=orig[Math.floor(Math.random()*n)];reset()}
function mk(){if(cur==='binary'){orig=orig.slice().sort((a,b)=>a-b);arr=orig.slice();$('cust').value=orig.join(', ');draw()}it=G[cur](arr,+$('tg').value)}
function step(){if(!it)mk();if(!t0)t0=performance.now();const r=it.next();if(r.done){stop();tEnd=performance.now();if(!A[cur].t){for(let i=0;i<arr.length;i++)done.add(i);hl={cmp:[],swp:[],piv:-1,found:-1,range:null};$('msg').textContent='Sorted! Finished in '+iter+' iterations.'}draw();return false}
const y=r.value;if(y.cmp&&y.cmp.length)cmpN++;if(y.swp&&y.swp.length)swpN++;hl={cmp:y.cmp||[],swp:y.swp||[],piv:y.piv===undefined?-1:y.piv,found:y.found===undefined?-1:y.found,range:y.range!==undefined?y.range:hl.range};if(y.m)$('msg').textContent=y.m;draw();return true}
function play(){if(timer){stop();return}$('go').textContent='Pause';const d=Math.round(700/(+$('spd').value));timer=setInterval(()=>{if(!step())stop()},d)}
function show(){const hs=location.hash.slice(1),home=!hs,mem=hs==='members';$('land').style.display=home?'':'none';$('mem').style.display=mem?'block':'none';document.querySelector('.wrap').style.display=(home||mem)?'none':'';if(home||mem){stop();if(home)$('land').classList.remove('flash');scrollTo(0,0);return}cur=A[location.hash.slice(1)]?location.hash.slice(1):'bubble';const a=A[cur];$('ttl').textContent=a.n;$('desc').textContent=a.d;
$('cx').innerHTML=a.c.filter((x,i)=>!(i===4&&x===null)).map(x=>`<td>${x}</td>`).join('');$('sth').style.display=a.c[4]===null?'none':'';
$('how').innerHTML=a.h.map(x=>`<li>${x}</li>`).join('');code();$('tgw').classList.toggle('hide',!a.t);tab('a');navl();scrollTo(0,0);document.title=a.n+' – AlgoSchool';
$('nav').innerHTML='<h4>Sorting</h4>'+Object.keys(A).filter(k=>!A[k].t).map(l).join('')+'<h4>Searching</h4>'+Object.keys(A).filter(k=>A[k].t).map(l).join('');reset()}
function l(k){return`<a href="#${k}" class="${k===cur?'on':''}">${A[k].n}</a>`}
$('go').onclick=play;$('st').onclick=()=>{stop();step()};$('rs').onclick=reset;$('rn').onclick=rnd;$('size').oninput=rnd;
$('spd').oninput=()=>{if(timer){stop();play()}};
$('use').onclick=()=>{const v=$('cust').value.split(/[\s,]+/).map(Number).filter(x=>Number.isInteger(x)&&x>=0&&x<=99).slice(0,40);if(v.length<2){$('msg').textContent='Enter at least 2 whole numbers from 0 to 99, separated by commas.';return}orig=v;$('tg').value=v[0];reset()};
$('cust').onkeydown=e=>{if(e.key==='Enter')$('use').click()};window.addEventListener('hashchange',show);
const KS=Object.keys(A);
function tab(t){document.querySelectorAll('[data-t]').forEach(e=>e.style.display=e.dataset.t===t?'':'none');document.querySelectorAll('.tabs>button').forEach(b=>b.classList.toggle('on',b.dataset.k===t))}
document.querySelectorAll('.tabs>button').forEach(b=>b.onclick=()=>tab(b.dataset.k));
$('pv').onclick=()=>{location.hash=KS[(KS.indexOf(cur)+KS.length-1)%KS.length]};
$('nx').onclick=()=>{location.hash=KS[(KS.indexOf(cur)+1)%KS.length]};$('pv2').onclick=$('pv').onclick;$('nx2').onclick=$('nx').onclick;
function navl(){const i=KS.indexOf(cur);$('pv2').textContent='‹ '+A[KS[(i+KS.length-1)%KS.length]].n;$('nx2').textContent=A[KS[(i+1)%KS.length]].n+' ›'}
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName)||!location.hash)return;if(e.code==='Space'){e.preventDefault();play()}else if(e.key==='ArrowRight'){stop();step()}});
['#12a37f','#3b82f6','#8b5cf6','#f97316','#ef4444'].forEach(c=>{const b=document.createElement('button');b.className='dot';b.style.background=c;b.setAttribute('aria-label','Theme color');b.onclick=()=>{const r=document.documentElement.style;r.setProperty('--gr',c);r.setProperty('--grd',c)};$('th').appendChild(b)});
(function(){let a=[],i=0,j=0,w=0;const L=$('lb');function nw(){a=Array.from({length:36},()=>8+Math.random()*80);i=0;j=0}
nw();setInterval(()=>{if($('land').style.display==='none')return;if(w>0){w--;return}
for(let k=0;k<2;k++){if(i>=a.length-1){nw();w=25;break}if(a[j]>a[j+1])[a[j],a[j+1]]=[a[j+1],a[j]];j++;if(j>=a.length-1-i){j=0;i++}}
L.innerHTML=a.map((v,k)=>`<i class="${k===j||k===j+1?'h':''}" style="height:${v}%"></i>`).join('')},60)})();
const MEM=[['Edmark Ruiz','edmark',40],['Erato Dianne','erato',320],['Batanes Lorein','batanes',40],['Borela John','borela',200],['Perjes Eljohn','perjes',280]];
const mg=$('g'),mcnt=$('cnt');let rev=0;
function mupd(){mcnt.textContent=rev+' / '+MEM.length+' revealed'+(rev===MEM.length?' · all members unlocked!':'')}
function mburst(c){const L=c.classList.contains('leader'),N=L?48:16;for(let i=0;i<N;i++){const s=document.createElement('span');s.className='bu';if(L)s.style.background='#ffd34d';const a=i/N*6.283,r=(L?110:70)+Math.random()*(L?90:60);s.style.cssText='--dx:'+Math.cos(a)*r+'px;--dy:'+Math.sin(a)*r+'px;'+(L?'background:#ffd34d;box-shadow:0 0 12px #ffd34d':'');c.appendChild(s);setTimeout(()=>s.remove(),900)}}
function openCard(c){if(c.classList.contains('open')||c.classList.contains('draw'))return;c.classList.add('draw');setTimeout(()=>{c.classList.remove('draw');c.classList.add('open');mburst(c);rev++;mupd()},550)}
MEM.forEach(([name,f,hu],ix)=>{const c=document.createElement('div');c.className='card';c.style.setProperty('--h',hu);
c.innerHTML=`<div class="in"><div class="face back"><b>A</b><span>TAP</span></div><div class="face front"><div class="bgw"><div class="bg"></div><div class="rays"></div><div class="sp">${Array.from({length:14},()=>`<i style="left:${Math.random()*100}%;animation-delay:${(Math.random()*3).toFixed(2)}s"></i>`).join('')}</div></div><img class="ph" src="images/${f}.png" alt="${name}" onload="this.classList.add('cut')" onerror="this.onerror=null;this.onload=null;this.src='images/${f}.jpg'"><div class="nm">${name}<small>${ix===0?'Group Leader':'DIT 2 · Member'}</small></div></div></div>`;
c.onclick=()=>openCard(c);
c.addEventListener('pointermove',e=>{if(!c.classList.contains('open'))return;const r=c.getBoundingClientRect();c.style.setProperty('--px',((e.clientX-r.left)/r.width*2-1).toFixed(2));c.style.setProperty('--py',((e.clientY-r.top)/r.height*2-1).toFixed(2))});
c.addEventListener('pointerleave',()=>{c.style.setProperty('--px',0);c.style.setProperty('--py',0)});mg.appendChild(c)});
$('all').onclick=()=>[...mg.children].forEach((c,i)=>setTimeout(()=>openCard(c),i*350));
$('rst').onclick=()=>{[...mg.children].forEach(c=>c.classList.remove('open','draw'));rev=0;mupd()};
(function(){const cv=$('fx'),x=cv.getContext('2d');let P=[];
function boom(px,py,n,sp){const hu=Math.random()*360;for(let i=0;i<n;i++){const a=Math.random()*6.283,s=Math.random()*sp+1;P.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,h:hu+Math.random()*60})}}
function loop(){if(cv.width!==cv.offsetWidth){cv.width=cv.offsetWidth;cv.height=cv.offsetHeight}x.clearRect(0,0,cv.width,cv.height);P=P.filter(p=>p.l>0);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.06;p.vx*=.985;p.l-=.012;x.globalAlpha=Math.max(p.l,0);x.fillStyle=`hsl(${p.h},95%,62%)`;x.beginPath();x.arc(p.x,p.y,2.4,0,6.283);x.fill()}requestAnimationFrame(loop)}loop();
setInterval(()=>{if(cv.width)boom(cv.width*(.15+Math.random()*.7),cv.height*(.12+Math.random()*.45),55,6)},850);
$('start').onclick=e=>{e.preventDefault();for(let i=0;i<4;i++)setTimeout(()=>boom(cv.width/2+(Math.random()-.5)*140,cv.height/2+(Math.random()-.5)*80,90,12),i*120);$('land').classList.add('flash');setTimeout(()=>{location.hash='members'},780)}})();
rnd();show();
