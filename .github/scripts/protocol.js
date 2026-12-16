/* Le contenu signé est exactement la chaîne UTF-8 "payload", sans réécriture JSON. */
(function (root) {
  "use strict";
  function config(source, target, key) {
    const client = source.clients[target];
    if (!client || !/^[\w.-]+\/[\w.-]+$/.test(source.repository)) throw Error("config");
    return Object.assign({}, source.clients[client.package] || {}, client, {
      target, key: key.trim(), repository: source.repository,
      feed: "https://raw.githubusercontent.com/" + source.repository + "/main/releases/stable/" + target + ".json"
    });
  }
  function filename(target, v) {
    if (target === "windows") return "StreamLine-Setup-" + v + "-x64.exe";
    if (target === "webos") return "com.streamline.tv_" + v + "_all.ipk";
    if (target === "android-mobile") return "StreamLine-Mobile-" + v + ".apk";
    return "StreamLine-TV-" + v + ".apk";
  }
  function locationFor(c, v) {
    return "https://github.com/" + c.repository + "/releases/download/" +
      (c.package || c.target) + "-v" + v + "/" + filename(c.target, v);
  }
  function compare(a, b) {
    const x = a.split("."), y = b.split(".");
    for (let i=0; i<3; i++) if (+x[i] !== +y[i]) return +x[i] - +y[i];
    return 0;
  }
  function decode(encoded) {
    const data = atob(encoded), bytes = new Uint8Array(data.length);
    for (let i=0;i<data.length;i++) bytes[i]=data.charCodeAt(i);
    return bytes;
  }
  async function verify(text, c, subtle) {
    if (text.length > 32768 || !subtle) throw Error("signature");
    const envelope = JSON.parse(text);
    if (typeof envelope.payload !== "string" || typeof envelope.signature !== "string") throw Error("signature");
    const algo = {name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"};
    const key = await subtle.importKey("spki", decode(c.key), algo, false, ["verify"]);
    const utf8 = decode(btoa(unescape(encodeURIComponent(envelope.payload))));
    if (!await subtle.verify(algo, key, decode(envelope.signature), utf8)) throw Error("signature");
    const m = JSON.parse(envelope.payload);
    if (m.schema!==1 || m.channel!=="stable" || m.target!==c.target ||
        !/^(0|[1-9]\d{0,3})(\.(0|[1-9]\d{0,3})){2}$/.test(m.version) ||
        !Number.isSafeInteger(m.build) || m.build<1 ||
        !Number.isSafeInteger(m.bytes) || m.bytes<1 || m.bytes>536870912 ||
        m.url!==locationFor(c,m.version) || !/^[a-f0-9]{64}$/.test(m.sha256) ||
        typeof m.mandatory!=="boolean" || typeof m.minimum!=="string" ||
        !Array.isArray(m.notes) || !m.notes.length || m.notes.length>8 ||
        !m.notes.every(n=>typeof n==="string" && n.length>0 && n.length<=220) ||
        !/^\d{4}-\d\d-\d\dT/.test(m.publishedAt) || !Number.isFinite(Date.parse(m.publishedAt))) throw Error("manifest");
    return m.build>c.build && compare(m.version,c.version)>0 ? m : null;
  }
  const api = {config,filename,locationFor,compare,verify};
  if (typeof module !== "undefined" && module.exports) module.exports=api;
  else root.StreamLineProtocol=api;
})(typeof window==="undefined" ? null : window);
