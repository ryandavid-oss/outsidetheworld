import { DurableObject } from "cloudflare:workers";

const ALLOWED = new Set(["https://outsidetheworld.com", "https://www.outsidetheworld.com"]);
const LIFETIME = 4 * 60 * 60 * 1000;
const PAIR_WINDOW = 5 * 60 * 1000;
// Pre-update pairs have a creation time but no approval timestamp.
const expiresAt = room => room.guide
  ? (room.pairedAt ?? room.created) + LIFETIME
  : room.created + PAIR_WINDOW;
const validPage = n => Number.isInteger(n) && n >= 0 && n < 11;
const connected = ws => ws.readyState === WebSocket.OPEN;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");
    if (request.method !== "GET" || !ALLOWED.has(origin) ||
        !/^\/v1\/[0-9]{8}$/.test(url.pathname) || url.search ||
        request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
      return new Response("Not found", {status:404});
    }
    return env.ROOMS.getByName(url.pathname).fetch(request);
  }
};

// Each one-time room has one screen and one approved guide. Reconnect keys
// stay in sessionStorage and are sent over WSS, never in the public QR code.
export class Classroom extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping","pong"));
    ctx.blockConcurrencyWhile(async () => {
      this.room = await ctx.storage.get("room");
    });
  }
  fetch() {
    if (this.ctx.getWebSockets().length >= 8) return new Response(null,{status:429});
    const {0:client, 1:ws} = new WebSocketPair();
    this.ctx.acceptWebSocket(ws);
    return new Response(null, {status:101, webSocket:client});
  }
  socket(role) {
    return this.ctx.getWebSockets().find(s => connected(s) && s.deserializeAttachment()?.role === role);
  }
  send(ws, type, fields={}) {
    if (ws && connected(ws)) ws.send(JSON.stringify({type, ...fields}));
  }
  fail(ws, reason) {
    if (ws && connected(ws)) ws.close(4001,reason);
  }
  announce() {
    const host = this.socket("host"), guide = this.socket("guide"), pending = this.socket("pending");
    const info = {index:this.room.index, paired:!!this.room.guide, until:expiresAt(this.room)};
    this.send(host, "state", {...info, live:!!guide, match:pending?.deserializeAttachment().match});
    this.send(guide, "state", {...info, live:!!host});
  }
  async finish(reason) {
    this.room = undefined;
    for (const s of this.ctx.getWebSockets()) this.fail(s,reason);
    await this.ctx.storage.deleteAlarm();
    await this.ctx.storage.deleteAll();
  }
  async alarm() {
    if (!this.room) return;
    // A previously scheduled two-hour alarm can fire for an existing pair.
    const deadline = expiresAt(this.room);
    if (Date.now() < deadline) return this.ctx.storage.setAlarm(deadline);
    await this.finish(this.room.guide ? "ended" : "expired");
  }
  async webSocketMessage(ws, raw) {
    if (typeof raw !== "string" || raw.length > 220) return this.fail(ws,"invalid");
    let m;
    try {m = JSON.parse(raw);} catch {return this.fail(ws,"invalid");}
    if (!m || typeof m !== "object") return this.fail(ws,"invalid");
    const now = Date.now();
    if (this.room && now >= expiresAt(this.room))
      return this.finish(this.room.guide ? "ended" : "expired");
    const bound = ws.deserializeAttachment();
    if (!bound) {
      if (m.type !== "hello" || typeof m.key !== "string" || !/^[0-9a-f]{32}$/.test(m.key) ||
          !["host","guide"].includes(m.role)) return this.fail(ws,"invalid");
      if (m.role === "host" && !this.room && m.create === true && validPage(m.index)) {
        this.room = {host:m.key, index:m.index, created:now};
        await Promise.all([this.ctx.storage.put("room",this.room),this.ctx.storage.setAlarm(expiresAt(this.room))]);
      }
      if (!this.room) return this.fail(ws,"missing");
      if (m.role === "guide" && !this.room.guide) {
        if (!this.socket("host")) return this.fail(ws,"missing");
        const pending = this.socket("pending");
        if (pending && pending.deserializeAttachment().key !== m.key) return this.fail(ws,"busy");
        if (pending) this.fail(pending,"replaced");
        const match = String(1000 + crypto.getRandomValues(new Uint32Array(1))[0] % 9000);
        ws.serializeAttachment({role:"pending", key:m.key, match});
        this.send(ws,"waiting",{match});
      } else {
        if (this.room[m.role] !== m.key) return this.fail(ws,"busy");
        this.fail(this.socket(m.role),"replaced");
        ws.serializeAttachment({role:m.role, key:m.key});
      }
      this.announce();
      return;
    }
    const {role,key} = bound;
    if (!this.room || role === "pending" || key !== this.room[role] || this.socket(role) !== ws)
      return this.fail(ws,"invalid");
    if (m.type === "end") return this.finish("ended");
    if (role === "host" && (m.type === "allow" || m.type === "deny")) {
      const pending = this.socket("pending"), request = pending?.deserializeAttachment();
      if (!request || m.match !== request.match || this.room.guide) return;
      if (m.type === "deny") {
        this.fail(pending,"denied");
      } else {
        this.room.guide = request.key;
        this.room.pairedAt = now;
        pending.serializeAttachment({role:"guide",key:request.key});
        await Promise.all([this.ctx.storage.put("room",this.room),this.ctx.storage.setAlarm(expiresAt(this.room))]);
      }
      this.announce();
      return;
    }
    if (m.type === "page" && validPage(m.index)) {
      this.room.index = m.index;
      await this.ctx.storage.put("room",this.room);
      this.send(this.socket(role === "host" ? "guide" : "host"), "page", {index:m.index});
    }
  }
  webSocketClose(ws) {
    try {ws.close(1000);} catch {}
    if (this.room) this.announce();
  }
  webSocketError(ws) { this.webSocketClose(ws); }
}
