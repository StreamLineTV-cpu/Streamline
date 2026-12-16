// Ce contrôle ne lance aucun installateur. Le dépôt ne contient que la clé publique.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const protocol=require('./protocol.js');
async function main(){
 const [dir,tag,mode]=process.argv.slice(2);
 assert.match(tag,/^(windows|webos|android-tv|android-mobile)-v[0-9]+\.[0-9]+\.[0-9]+$/);
 const [family,version]=tag.split('-v');
 const target=mode==='fire-tv'?'fire-tv':family;
 if(target==='fire-tv')assert.equal(family,'android-tv');
 const key=fs.readFileSync(path.join(__dirname,'verification.spki'),'utf8').trim();
 const m=await protocol.verify(fs.readFileSync(path.join(dir,target+'.json'),'utf8'),{
   repository:process.env.GITHUB_REPOSITORY,version:'0.0.0',build:0,key,target,package:family
 },crypto.webcrypto.subtle);
 assert.ok(m && m.version===version && Date.parse(m.publishedAt)<=Date.now()+300000);
 if(family==='android-tv'||family==='android-mobile')assert.ok(Number.isInteger(m.minSdk) && m.minSdk>=23);
 const name=protocol.filename(family,version);
 if(!mode)assert.deepEqual(fs.readdirSync(dir).sort(),[name,name+'.sha256',target+'.json'].sort());
 const content=fs.readFileSync(path.join(dir,name));
 if(family==='windows' && m.build>20700) {
   const pub=crypto.createPublicKey({key:Buffer.from(key,'base64'),type:'spki',format:'der'});
   assert.ok(crypto.verify('sha256',content,pub,Buffer.from(m.binarySignature,'base64')));
 }
 assert.equal(content.length,m.bytes);
 assert.equal(crypto.createHash('sha256').update(content).digest('hex'),m.sha256);
 assert.equal(fs.readFileSync(path.join(dir,name+'.sha256'),'utf8').trim(),m.sha256+'  '+name);
 console.log('Manifeste, cible, version, taille et empreinte vérifiés pour '+target);
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
