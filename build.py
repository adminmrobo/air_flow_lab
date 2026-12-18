import re,sys,pathlib
H=open('src/_head.txt').read()
for p in sorted(pathlib.Path('src').glob('*.html')):
    s=p.read_text()
    m=re.match(r'<!--META\n(.*?)\n(.*?)\n-->\n',s,re.S)
    t,srch=m.group(1),m.group(2);body=s[m.end():]
    st=''
    sm=re.match(r'(<style>.*?</style>)\n',body,re.S)
    if sm: st=sm.group(1);body=body[sm.end():]
    out=H.replace('__TITLE__',t).replace('__SEARCH__',srch).replace('__STYLE__',st).replace('__N__',{'index':'00'}.get(p.stem,p.stem[-2:]))+body
    (pathlib.Path('.')/p.name).write_text(out)
    print(p.name,len(out))
