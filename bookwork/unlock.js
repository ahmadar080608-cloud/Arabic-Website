const crypto=require('crypto'),fs=require('fs');
const pw=process.argv[2];const j=JSON.parse(fs.readFileSync('/home/claude/Arabic-Website/books/library.enc','utf8'));
const key=crypto.pbkdf2Sync(pw,Buffer.from(j.salt,'base64'),200000,32,'sha256');
const d=Buffer.from(j.data,'base64');const tag=d.slice(-16),ct=d.slice(0,-16);
const c=crypto.createDecipheriv('aes-256-gcm',key,Buffer.from(j.iv,'base64'));c.setAuthTag(tag);
const books=JSON.parse(Buffer.concat([c.update(ct),c.final()]).toString('utf8'));
for(const b of books){fs.writeFileSync('out/'+b.id+'.json',JSON.stringify(b));console.log(b.id,b.chapters.length,'chapters',Object.keys(b.gloss).length,'gloss')}
