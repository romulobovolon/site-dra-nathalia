# Monta novo/index.html a partir de novo/fonte.html (casos e dúvidas vêm do index.html atual)
import re
idx=open('index.html').read()
casos=[];[casos.append(c) for c in re.findall(r'casos/([a-z0-9]+\.jpg)',idx) if c not in casos]
# ordem pedida pelo Sr. (19/12): o 13 vira o 1 (o antigo 1 sai, repetia a paciente do 8) e o 14 vira o 3 (fica 13,14,2... e o caso masculino entra no 2)
casos=[casos[i-1] for i in (13,14,2,3,4,5,6,7,8,9,10,11,12,15)]
# caso masculino (rapaz, faceframe, reel de 29/04/2026) entra como 2; o 14 segue como 3
casos.insert(1,'ff1.jpg')
moldura='<svg class="moldura__linha" aria-hidden="true"><rect x="0.5" y="0.5" width="100%" height="100%"/></svg>'
obra='<figure class="obra moldura" data-moldura>'+moldura+'<div class="moldura__midia"><img src="../assets/casos/{f}" alt="Antes e depois de {q}" loading="lazy"></div></figure>'
obras=''.join(obra.format(f=f,n=str(i+1).zfill(2),q='um paciente' if f=='ff1.jpg' else 'uma paciente') for i,f in enumerate(casos))
faq=''.join(f'<details class="rev"><summary>{q.strip()}</summary><p>{a.strip()}</p></details>\n' for q,a in re.findall(r'<dt>(.*?)</dt><dd>(.*?)</dd>',idx,re.S))
zap='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>'
t=open('novo/fonte.html').read()
vit=''.join('<div class="vit'+(' on' if i==1 else '')+'"><img class="vit__a" src="../assets/vitrine/v%d-a.jpg" alt="Antes, caso %d"><img class="vit__d" src="../assets/vitrine/v%d-d.jpg" alt="Depois, caso %d"></div>'%(i,i,i,i) for i in range(1,8))
msgpro='Olá! Sou profissional e quero fazer minha aplicação para a Mentoria Face Frame da Dra. Nathalia.'
t=t.replace('{{VITRINE}}',vit).replace('{{FF}}',open('novo/ff.svg').read()).replace('{{MSG_PRO}}',msgpro)
t=t.replace('{{TRACO}}',open('novo/traco.svg').read()).replace('{{OBRAS}}',obras).replace('{{TOTAL}}',str(len(casos)).zfill(2)).replace('{{FAQ}}',faq).replace('{{ZAP}}',zap)
assert '{{' not in t
import hashlib
for f in ('novo.css','novo.js'):
    h=hashlib.md5(open('novo/'+f,'rb').read()).hexdigest()[:8]
    t=t.replace('"'+f+'"','"'+f+'?v='+h+'"')
open('novo/index.html','w').write(t)
print(len(casos),'casos')
