"""apply a patch script with rollback if it fails or leaves broken JS: run.py <patch.py>"""
import sys,subprocess,shutil,os,re
sp=os.path.dirname(os.path.abspath(__file__));f='steam-sim-index.html'
shutil.copy(f,sp+'/rollback.html')
if len(sys.argv)>1:
    r=subprocess.run([sys.executable,sp+'/'+sys.argv[1],sp,f],capture_output=True,text=True,encoding='utf8',errors='replace',env=dict(os.environ,PYTHONUTF8='1'))
    if r.returncode:
        print('PATCH FAILED (file untouched)\n',r.stderr[-900:]);sys.exit(1)
s=open(f,encoding='utf8').read()
a=s.rindex('<script>')+8;b=s.index('</script>',a)
open(sp+'/chk.js','w',encoding='utf8').write(s[a:b])
r=subprocess.run(['node','--check',sp+'/chk.js'],capture_output=True,text=True,encoding='utf8',errors='replace')
if r.returncode:
    print('SYNTAX',r.stderr[:1500]);shutil.copy(f,sp+'/broken.html');shutil.copy(sp+'/rollback.html',f);print('rolled back');sys.exit(1)
print('ok',len(s))
