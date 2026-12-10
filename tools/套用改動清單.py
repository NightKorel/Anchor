import re,sys,os
# usage: apply.py workdir md1 md2 ...
work=sys.argv[1]
for md in sys.argv[2:]:
    txt=open(md,encoding='utf-8').read()
    print('=====',os.path.basename(md))
    # split sections
    secs=re.split(r'\n(?=### )',txt)
    n_ok=n_bad=0
    for s in secs:
        if not s.startswith('### '): continue
        title=s.splitlines()[0]
        fm=re.search(r'^檔案[：:]\s*(\S+)',s,re.M)
        m=re.search(r'原本[：:]\s*\n```[^\n]*\n(.*?)\n```\s*\n改成[：:]\s*\n```[^\n]*\n(.*?)\n```',s,re.S)
        if not fm or not m:
            print('  ?? 解析不到',title); n_bad+=1; continue
        f=os.path.join(work,fm.group(1))
        if not os.path.exists(f):
            print('  !! 沒這個檔',fm.group(1),title); n_bad+=1; continue
        src=open(f,encoding='utf-8').read()
        old,new=m.group(1),m.group(2)
        c=src.count(old)
        if c!=1:
            print(f'  !! 命中 {c} 次',fm.group(1),title); n_bad+=1; continue
        open(f,'w',encoding='utf-8').write(src.replace(old,new,1)); n_ok+=1
    print(f'  套上 {n_ok} 處，失敗 {n_bad} 處')
