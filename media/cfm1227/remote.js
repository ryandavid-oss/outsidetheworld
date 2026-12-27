// Pairing is opt-in. Only a page number crosses between devices. All
// pictures, scripture and teaching notes stay in the two local views.
'use strict';
window.lessonRemote = function ({teacher, count, current, receive}) {
  const $ = id => document.getElementById(id);
  const btn = $('pair'), dialog = $('pairDialog'), notice = $('pairNotice');
  const endpoint = 'wss://otw-cfm1227-remote.ryandavid.workers.dev/v1/';
  const role = teacher ? 'guide' : 'host';
  const storage = 'otw-1227-'+role;
  const lifetime = 4 * 60 * 60 * 1000;
  const initial = teacher ? 'Connect to TV' : 'Pair iPad';
  let session, socket, match, retry, expire, turnOff, watchdog, pulse, wake;
  let status = 'idle', attempts = 0, lastSeen = 0, sleeping = false;

  function remember() {
    try {
      if (session) sessionStorage.setItem(storage, JSON.stringify(session));
      else sessionStorage.removeItem(storage);
    } catch { /* A private tab can still pair until it is closed. */ }
  }
  function saved() {
    try {
      const value = JSON.parse(sessionStorage.getItem(storage));
      if (/^[0-9]{8}$/.test(value?.room) && /^[0-9a-f]{32}$/.test(value.key) &&
          Date.now() < (value.until ?? value.start + lifetime)) return value;
    } catch {}
  }
  function badge(state, title) {
    status = state;
    btn.dataset.status = state;
    btn.querySelector('span').textContent = title;
    btn.title = title;
    btn.setAttribute('aria-label', title);
  }
  function toast(text) {
    clearTimeout(turnOff);
    notice.textContent = text;
    notice.hidden = false;
    turnOff = setTimeout(() => { notice.hidden = true; }, 3300);
  }
  function panel(heading, html, actions='') {
    dialog.innerHTML = '<div class="menuHead"><h2 id="pairHeading">'+heading+
      '</h2><button type="button" data-action="close" aria-label="Close pairing">×</button></div>'+
      html+(actions ? '<div class="pairActions">'+actions+'</div>' : '');
    if (!dialog.open) dialog.showModal();
  }
  const action = (id, label, primary=false) => '<button class="'+(primary?'confirm':'secondary')+
    '" data-action="'+id+'" type="button">'+label+'</button>';
  function entry(message='') {
    panel('Connect to TV', (message ? '<p class="pairError">'+message+'</p>' : '')+
      '<p>Choose <b>Pair iPad</b> on the classroom screen. Enter its eight digits below.</p>'+
      '<form id="joinRoom"><label for="roomKey">Screen code</label>'+
      '<div><input id="roomKey" type="text" inputmode="numeric" aria-label="Screen code" autocomplete="off" maxlength="9" pattern="[0-9]{4} ?[0-9]{4}" required placeholder="0000 0000">'+
      '<button class="confirm" type="submit">Connect</button></div></form>');
    $('roomKey').focus({preventScroll:true});
  }
  function code(until) {
    const digits=session.room;
    const url=location.origin+'/cfm1227-teacher.html?v=christmas-5#pair='+digits;
    const qr = window.lessonCode ? '<div class="pairQR" role="img" aria-label="Scan to open the teaching guide">'+window.lessonCode(url)+'</div>' : '';
    panel('Pair your iPad', '<div class="pairGrid">'+qr+'<div>'+
      '<p>Scan with the iPad camera to open your notes.</p>'+
      '<p>Already in the guide? Tap <b>Connect to TV</b> and enter this code.</p>'+
      '<strong class="pairDigits">'+digits.slice(0,4)+' '+digits.slice(4)+'</strong>'+
      '<p class="pairSmall">Approve the iPad here within five minutes. Both devices need internet.</p></div></div>');
    clearTimeout(expire);
    expire = setTimeout(() => problem('expired'),Math.max(1000,until-Date.now()));
  }
  function approval(pin) {
    match = pin;
    if (teacher) {
      panel('One more step','<p>Check that this number is on the computer, then choose <b>Allow iPad</b> there.</p>'+
        '<strong class="pairDigits">'+pin+'</strong>',action('cancel','Cancel'));
    } else {
      panel('Allow this iPad?', '<p>Check that the same number appears on your iPad.</p>'+
        '<strong class="pairDigits">'+pin+'</strong>',
        action('deny','Decline')+action('allow','Allow iPad',true));
    }
  }
  function details() {
    const other=teacher?'TV':'iPad';
    const endTime=new Date(session.until ?? session.start + lifetime)
      .toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'});
    panel(status==='live'?'Connected to '+other:'Waiting for '+other,
      '<p>'+(status==='live'?
        'The two screens move together. Scripture previews and extra notes stay on the device that opened them.':
        'Keep both pages open and check their internet connections. They’ll reconnect automatically.')+'</p>'+
      '<p class="pairSmall">Page '+(current()+1)+' of '+count+' · Pairing lasts four hours and ends at '+endTime+'.</p>',
      action('end','Disconnect')+action('close','Back to lesson',true));
  }
  async function keepAwake() {
    if (!session?.paired || wake || document.hidden || !navigator.wakeLock) return;
    try {
      const active = await navigator.wakeLock.request('screen');
      if (!session?.paired) {active.release();return;}
      wake = active;
      active.addEventListener('release',()=>{if (wake === active) wake = null;});
    } catch {}
  }
  function send(data) {
    if (socket?.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(data));
      return true;
    }
    return false;
  }
  function stop(terminate=false) {
    clearTimeout(retry);clearTimeout(expire);clearTimeout(watchdog);clearInterval(pulse);
    if (terminate && (!teacher || session?.paired)) send({type:'end'});
    const old=socket;
    socket=null;
    old?.close();
    session=null;
    remember();
    match=null;
    wake?.release().catch(()=>{});
    wake=null;
    badge('idle',initial);
  }
  const errors = {
    missing:'That code is no longer active. Start again on the computer.',
    expired:'The code expired. Start a new pairing on the computer.',
    busy:'That screen already has a guide. Disconnect it before pairing again.',
    denied:'The computer declined the connection. Check the code and try again.',
    replaced:'This tab was replaced by another connection.',
    ended:'Pairing ended. You can keep using the arrows on each device.',
    network:'Couldn’t reach the remote. Check the internet connection or use the arrows separately.'
  };
  function problem(reason) {
    const message = errors[reason] || errors.network;
    const active = session?.paired;
    stop(reason==='expired');
    if (!dialog.open && active) return toast(message);
    if (teacher) entry(message);
    else panel('Pair iPad','<p>'+message+'</p>',action('close','Close')+action('new','New code',true));
  }
  function onMessage(raw) {
    lastSeen=Date.now();
    if (raw==='pong') return;
    let data;
    try {data=JSON.parse(raw);} catch {return;}
    const valid = Number.isInteger(data.index) && data.index>=0 && data.index<count;
    if (data.type==='page' && valid && session.paired) {
      receive(data.index);
      return;
    }
    clearTimeout(watchdog);
    attempts=0;
    if (data.type==='waiting' && /^\d{4}$/.test(data.match)) return approval(data.match);
    if (data.type!=='state'||!valid) return;
    if (!data.paired && !teacher) {
      if (data.match && /^\d{4}$/.test(data.match)) approval(data.match);
      else {match=null;code(data.until);}
      return;
    }
    const changed = status!=='live';
    session.paired=true;
    if (Number.isFinite(data.until)) session.until=data.until;
    remember();
    clearTimeout(expire);
    keepAwake();
    if (data.index !== current()) receive(data.index);
    if (data.live) {
      badge('live',teacher?'TV connected':'iPad connected');
      if (dialog.open) dialog.close();
      if (changed) toast(teacher?'Connected. Use the arrows to lead the class.':'iPad connected');
    } else {
      badge('waiting',teacher?'Waiting for TV':'Waiting for iPad');
      if (!changed) toast('Connection paused. Waiting for the other device.');
      if (dialog.open) details();
    }
  }
  function reconnect() {
    if (!session || sleeping) return;
    if (!session.paired && attempts >= 2) return problem('network');
    badge('waiting','Reconnecting');
    const ms=Math.min(6500,500*Math.pow(2,attempts++));
    clearTimeout(retry);
    retry=setTimeout(connect,ms);
  }
  function connect() {
    if (!session || sleeping) return;
    clearTimeout(retry);clearTimeout(watchdog);clearInterval(pulse);
    const previous=socket;
    socket=null;
    previous?.close();
    let ws;
    try {ws=new WebSocket(endpoint+session.room);} catch {reconnect();return;}
    socket=ws;
    watchdog=setTimeout(()=>{if (ws===socket) ws.close();},8000);
    ws.onopen=()=>{
      if (socket!==ws) return;
      lastSeen=Date.now();
      send({type:'hello',role,key:session.key,create:!session.paired&&!teacher,index:current()});
      pulse=setInterval(()=>{
        if (socket!==ws) return;
        if (Date.now()-lastSeen>25000) {connect();return;}
        if (ws.readyState===WebSocket.OPEN) ws.send('ping');
      },9000);
    };
    ws.onmessage=e=>{if (ws===socket) onMessage(e.data);};
    ws.onclose=e=>{
      if (ws!==socket) return;
      clearTimeout(watchdog);clearInterval(pulse);
      socket=null;
      if (e.code===4001) problem(e.reason);
      else reconnect();
    };
  }
  function begin(room) {
    stop();
    session={room:room || String(crypto.getRandomValues(new Uint32Array(1))[0]%100000000).padStart(8,'0'),
      key:Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join(''),
      start:Date.now(),paired:false};
    badge('waiting','Connecting');
    panel(teacher?'Connect to TV':'Pair your iPad','<p>Connecting…</p>',action('cancel','Cancel'));
    connect();
  }
  dialog.addEventListener('submit',event=>{
    event.preventDefault();
    const room=$('roomKey').value.replace(/\s/g,'');
    if (/^\d{8}$/.test(room)) begin(room);
  });
  dialog.addEventListener('click',event=>{
    const act=event.target.closest('button')?.dataset.action;
    if (act==='allow'||act==='deny') send({type:act,match});
    else if (act==='new') begin();
    else if (act==='end') {stop(true);dialog.close();toast('Disconnected');}
    else if (act==='close'||act==='cancel') dialog.close();
  });
  dialog.addEventListener('close',()=>{if (session && !session.paired) stop(true);});
  btn.hidden=false;
  btn.onclick=()=>{
    if (session?.paired) details();
    else if (teacher) entry();
    else begin();
  };
  window.addEventListener('pagehide',()=>{
    sleeping=true;
    const ws=socket;
    socket=null;
    ws?.close();
    clearInterval(pulse);clearTimeout(retry);clearTimeout(watchdog);
  });
  window.addEventListener('pageshow',()=>{
    if (!sleeping) return;
    sleeping=false;
    if (session?.paired) {badge('waiting','Reconnecting');connect();}
    else if (session) {stop();dialog.close();}
  });
  window.addEventListener('online',()=>{if (session && status!=='live') connect();});
  document.addEventListener('visibilitychange',()=>{
    if (!document.hidden && session?.paired) {
      keepAwake();
      if (!socket || Date.now()-lastSeen>15000) {badge('waiting','Reconnecting');connect();}
    }
  });
  function scan() {
    const room = teacher && location.hash.match(/^#pair=(\d{8})$/);
    if (!room) return false;
    history.replaceState(null,'',location.pathname+location.search);
    if (session?.paired) { details(); return true; }
    if ($('menu').open) $('menu').close();
    begin(room[1]);
    return true;
  }
  if (!scan()) {
    session=saved();
    if (session) {badge('waiting','Reconnecting');connect();}
  }
  return {scan, page:index=>{
    if (!session) return;
    if (status==='live'||(!teacher && socket?.readyState===WebSocket.OPEN)) {
      if (!send({type:'page',index})) toast('Moved locally. Reconnecting…');
    } else if (session.paired) toast('Moved locally. The other screen is offline.');
  }};
};
