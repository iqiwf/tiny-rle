f=require('fs'),n=f.readdirSync('/input')+'',t=f.readFileSync('/input/'+n)+''
f.writeFileSync('/output/'+n.replace('in','out'),t.replace(/.*\n/,'').replace(/(\S)\1*/g,e=>e.length+e[0]))