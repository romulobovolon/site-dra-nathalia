# Monta novo/index.html a partir de novo/fonte.html (casos e dúvidas vêm do index.html atual)
import re
idx=open('index.html').read()
# ordem estratégica (Sr., 19/12): o caso que estava em 3 vai para 2 e o rapaz (foto de 3/4) vai para 3.
# Depois alterna idade, frente/perfil e masculino/feminino. Só fotos com o rosto inteiro no quadro.
casos=['ig9.jpg','ig12.jpg','ff1.jpg','ig13.jpg','ig14.jpg','ig5.jpg','ig16.jpg','ig3.jpg','ig17.jpg','ig6.jpg','ig15.jpg','ig7.jpg','ig2.jpg','ig8.jpg','ig10.jpg']
# página "ver mais casos": todos os acima + os casos antigos de enquadramento mais fechado
todos=casos+['s1.jpg','s2.jpg','s3.jpg','s4.jpg','s5.jpg','s7.jpg']
moldura='<svg class="moldura__linha" aria-hidden="true"><rect x="0.5" y="0.5" width="100%" height="100%"/></svg>'
quem=lambda f:'um paciente' if f in ('ff1.jpg','ig14.jpg') else 'uma paciente'
obra='<figure class="obra moldura" data-moldura>'+moldura+'<div class="moldura__midia"><img src="../assets/casos/{f}" alt="Antes e depois de {q}" loading="lazy"></div></figure>'
obras=''.join(obra.format(f=f,n=str(i+1).zfill(2),q=quem(f)) for i,f in enumerate(casos))
faq=''.join(f'<details class="rev"><summary>{q.strip()}</summary><p>{a.strip()}</p></details>\n' for q,a in re.findall(r'<dt>(.*?)</dt><dd>(.*?)</dd>',idx,re.S))
zap='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>'
t=open('novo/fonte.html').read()
vit=''.join('<div class="vit'+(' on' if i==2 else '')+'"><img class="vit__a" src="../assets/vitrine/v%d-a.jpg" alt="Antes, caso %d"><img class="vit__d" src="../assets/vitrine/v%d-d.jpg" alt="Depois, caso %d"></div>'%(i,i,i,i) for i in range(2,8))  # v1 repetia a paciente do v4
msgpro='Olá! Sou profissional e quero fazer minha aplicação para a Mentoria Face Frame da Dra. Nathalia.'
t=t.replace('{{VITRINE}}',vit).replace('{{FF}}',open('novo/ff.svg').read()).replace('{{MSG_PRO}}',msgpro)
t=t.replace('{{TRACO}}',open('novo/traco.svg').read()).replace('{{OBRAS}}',obras).replace('{{TOTAL}}',str(len(casos)).zfill(2)).replace('{{FAQ}}',faq).replace('{{ZAP}}',zap)
assert '{{' not in t
import hashlib
for f in ('novo.css','novo.js'):
    h=hashlib.md5(open('novo/'+f,'rb').read()).hexdigest()[:8]
    t=t.replace('"'+f+'"','"'+f+'?v='+h+'"')
open('novo/index.html','w').write(t)
# novo/casos.html: mesma cara do site, grade com todos os casos
c=open('novo/casos-fonte.html').read()
caso='<figure class="caso moldura rev" data-moldura>'+moldura+'<div class="moldura__midia"><img src="../assets/casos/{f}" alt="Antes e depois de {q}" loading="lazy"></div></figure>'
c=c.replace('{{CASOS}}',''.join(caso.format(f=f,q=quem(f)) for f in todos)).replace('{{ZAP}}',zap).replace('{{TOTAL}}',str(len(todos)))
assert '{{' not in c
for f in ('novo.css','novo.js'):
    h=hashlib.md5(open('novo/'+f,'rb').read()).hexdigest()[:8]
    c=c.replace('"'+f+'"','"'+f+'?v='+h+'"')
open('novo/casos.html','w').write(c)
print(len(casos),'casos no carrossel,',len(todos),'na página de casos')
