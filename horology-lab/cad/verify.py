"""Validate exact Z sweeps of polygonal extrusion solids and write portable CAD."""
from pathlib import Path
import subprocess, json, itertools, math,sys
from shapely.geometry import Polygon
from shapely.affinity import rotate,translate
import trimesh
root=Path(sys.argv[1])
root.mkdir(exist_ok=True)
raw=subprocess.check_output(['node','--input-type=module','-e',"import {design} from './cad/design.mjs';console.log(JSON.stringify(design))"])
(root/'design.json').write_bytes(raw)
d=json.loads(raw)
shapes={}
scene=trimesh.Scene()
for p in d['parts']:
    name=p['id']
    poly=Polygon(p['outline'],p['holes'])
    assert poly.is_valid,name
    world=translate(rotate(poly,p['angle'],origin=(0,0),use_radians=True),p['x'],p['y'])
    shapes[name]=(world,p['z']-p['height']/2,p['z']+p['height']/2)
    solid=trimesh.creation.extrude_polygon(poly,p['height'],engine='earcut')
    assert solid.is_volume,name
    solid.density=d['materials'][p['material']]*1e-9
    assert math.isclose(solid.mass,p['mass'],rel_tol=1e-7),name
    polar=solid.moment_inertia[2,2]+solid.mass*sum(solid.center_mass[:2]**2)
    assert math.isclose(polar*1e-6,p['I'],rel_tol=1e-7),name
    solid.apply_transform(trimesh.transformations.rotation_matrix(p['angle'],[0,0,1]))
    solid.apply_translation([p['x'],p['y'],shapes[name][1]])
    solid.visual.face_colors={'brass':[203,145,67,255],'steel':[140,160,165,255],'bronze':[147,96,44,255],'aluminium':[192,201,198,255]}[p['material']]
    solid.apply_scale(.001)
    scene.add_geometry(solid,node_name=name,geom_name=name)
scene.export(str(root/'HL-G01.glb'))
hits=[]
deps={k:set() for k in shapes}
for i,j in itertools.combinations(shapes,2):
    a,l,h=shapes[i];b,m,n=shapes[j]
    if not a.intersects(b):continue
    area=a.intersection(b).area
    if area<1e-7:continue
    depth=min(h,n)-max(l,m)
    if depth>1e-7:hits.append((i,j,round(depth*area,7)))
    elif h<=m:deps[i].add(j)
    else:deps[j].add(i)
print('solids',len(shapes),'collisions',hits)
assert not hits
order=[]
while deps:
    ready=sorted(i for i,v in deps.items() if not v)
    assert ready
    for i in ready:
        order.append(i)
        del deps[i]
    for v in deps.values():v.difference_update(ready)
print('extract +Z',order)
(root/'sequence.json').write_text(json.dumps(dict(extract=order,insert=order[::-1]),indent=2))
