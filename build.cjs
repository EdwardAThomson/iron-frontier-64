const fs=require('node:fs'),{minify}=require('terser')
async function build(){
 const [head,script]=fs.readFileSync('index.html','utf8').split('<script>')
 const [js,tail]=script.split('</script>')
 const {code}=await minify(js,{toplevel:true,compress:{passes:2}})
 process.stdout.write(head+'<script>'+code+'</script>'+tail)
}
build().catch(e=>{console.error(e);process.exitCode=1})
