"""Mesh phasing and axial clearances of the exported clock."""
from shapely.geometry import Polygon
from shapely.affinity import rotate, translate
import json,sys,math
parts={p['id']:p for p in json.load(open(sys.argv[1]))['parts']}
def outline(id,delta):
    p=parts[id]
    return translate(rotate(Polygon(p['outline'],p['holes']),p['angle']+delta,origin=(0,0),use_radians=True),p['x'],p['y'])
for a,b,n,k in [('GW-01','PN-02',96,12),('GW-02','PN-03',80,10),('GW-03','PN-04',75,10),
 ('DS-1','reverse54',30,30),('DS-3','reverse141.5',30,30),('M1','M2',12,36),('M3','M4',12,48)]:
    overlaps=[]
    for i in range(121):
        phi=math.tau*i/120
        overlaps.append(outline(a,phi/n).intersection(outline(b,-phi/k)).area)
    print(a,b,'max mm2',max(overlaps))
    assert max(overlaps)<1e-7
for a,b in [('hour','minute'),('minute','second'),('hour','second')]:
    p,q=parts[a],parts[b]
    radius=lambda x:max(math.hypot(*point) for point in x['outline'])
    dz=abs(p['z']-q['z'])-(p['height']+q['height'])/2-.30
    xy=math.hypot(p['x']-q['x'],p['y']-q['y'])-radius(p)-radius(q)-.1
    assert max(dz,xy)>0
    print('12h hand envelope',a,b,'mm',max(dz,xy))
