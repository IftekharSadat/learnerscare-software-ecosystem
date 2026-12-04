import json,re,sys
sys.path.insert(0,'/home/claude/avatar2/data')
import faq_site as f
S='/mnt/user-data/uploads/LearnersCare-AI-Avatar/Srt'
dur=json.load(open('/home/claude/avatar2/dur.json'))
D={r[0]:r[3] for r in dur}
def srt_text(i):
    t=open(f'{S}/{i}.srt',encoding='utf-8-sig').read()
    return ' '.join(' '.join(b.split('\n')[2:]) for b in re.split(r'\n\s*\n',t.strip())).strip()
PLAN1=("LearnersCare Inc. is a course discovery platform and AI-powered learning studio based in Austin, Texas. On this site you can browse the courses we create and teach on Udemy, a separate list of partner courses, free and discounted coupon deals, and our course creation and promotion services for instructors and organisations.")
PLAN17="Free coupons have no cash value and are not refundable, because nothing was paid for them."
out=[]
for p,(t,q,e,v) in f.P.items():
    vid=f.video(p)
    a=PLAN1 if p==1 else PLAN17 if p==17 else srt_text(vid)
    ents=[x for x in e.split('|') if x]
    out.append({'id':'S%02d'%p,'p':p,'t':t,'q':q,'e':ents,'v':[x for x in v.split('|') if x],'vid':vid,'d':D.get(vid),'a':a})
json.dump({'topics':[list(x) for x in f.TOPICS],'faq':out},open('site_data.json','w'),ensure_ascii=False)
print(len(out),sum(1 for o in out if o['vid']),len(open('site_data.json').read()))
