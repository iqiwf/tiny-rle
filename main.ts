f=require('fs'),p='/input/'+f.readdirSync('/input')
f.writeFileSync(p.replace(/in/g,'out'),(f.readFileSync(p,'utf8')).replace(/.+\n/,'').replace(/([^\n])\1*/g,e=>e.length+e[0]))