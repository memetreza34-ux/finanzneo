"""Eigene 3D-Modelle für die Designproben 09C. Aufruf:
blender -b -P modelle.py -- <szene> <zielordner> [samples]
Szenen: kasten becher flasche kraftwerk turm bohrer"""
import bpy, bmesh, sys, math, json, time, os
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

SZ, ZIEL = sys.argv[sys.argv.index('--')+1:][:2]
REST = sys.argv[sys.argv.index('--')+3:]
SAMPLES = int(REST[0]) if REST else 96
C = bpy.context

def leer():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def srgb(h):
    h = h.lstrip('#'); v = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple((c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4) for c in v)+(1,)

def mat(name, farbe, rau=.6, metall=0, glas=0, glow=0, korn=0, korngroesse=30, struktur=0, sheen=0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    b = n['Principled BSDF']
    b.inputs['Base Color'].default_value = srgb(farbe)
    b.inputs['Roughness'].default_value = rau
    b.inputs['Metallic'].default_value = metall
    b.inputs['Transmission Weight'].default_value = glas
    if glas: b.inputs['IOR'].default_value = 1.45
    if glow:
        b.inputs['Emission Color'].default_value = srgb(farbe); b.inputs['Emission Strength'].default_value = glow
    if korn or struktur:
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = korngroesse; t.inputs['Detail'].default_value = 8
        co = n.new('ShaderNodeTexCoord'); l.new(co.outputs['Object'], t.inputs['Vector'])
        if korn:
            r = n.new('ShaderNodeMixRGB'); r.blend_type = 'MULTIPLY'; r.inputs[0].default_value = korn
            r.inputs[1].default_value = srgb(farbe); l.new(t.outputs['Fac'], r.inputs[2]); l.new(r.outputs[0], b.inputs['Base Color'])
        if struktur:
            bu = n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = struktur; bu.inputs['Distance'].default_value = .02
            l.new(t.outputs['Fac'], bu.inputs['Height']); l.new(bu.outputs[0], b.inputs['Normal'])
    return m

def duennglas(name='dg', farbe='#ffffff', kante=.55):
    m = bpy.data.materials.new(name); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; n.clear()
    t = n.new('ShaderNodeBsdfTransparent'); t.inputs[0].default_value = srgb(farbe); g = n.new('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value = .03
    f = n.new('ShaderNodeLayerWeight'); f.inputs[0].default_value = .32; k = n.new('ShaderNodeMath'); k.operation = 'MULTIPLY'; k.inputs[1].default_value = kante
    x = n.new('ShaderNodeMixShader'); o = n.new('ShaderNodeOutputMaterial'); l.new(f.outputs['Facing'], k.inputs[0]); l.new(k.outputs[0], x.inputs[0]); l.new(t.outputs[0], x.inputs[1]); l.new(g.outputs[0], x.inputs[2]); l.new(x.outputs[0], o.inputs[0])
    return m

def holz(name, hell, dunkel, achse=0, skala=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']
    co = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); t = n.new('ShaderNodeTexNoise'); r = n.new('ShaderNodeValToRGB')
    s = [14*skala]*3; s[achse] = .7*skala; mp.inputs['Scale'].default_value = s
    t.inputs['Scale'].default_value = 1.6; t.inputs['Detail'].default_value = 7; t.inputs['Distortion'].default_value = .6
    r.color_ramp.elements[0].position = .32; r.color_ramp.elements[0].color = srgb(dunkel)
    r.color_ramp.elements[1].position = .68; r.color_ramp.elements[1].color = srgb(hell)
    l.new(co.outputs['Object'], mp.inputs[0]); l.new(mp.outputs[0], t.inputs['Vector']); l.new(t.outputs['Fac'], r.inputs[0]); l.new(r.outputs[0], b.inputs['Base Color'])
    bu = n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .18; bu.inputs['Distance'].default_value = .01
    l.new(t.outputs['Fac'], bu.inputs['Height']); l.new(bu.outputs[0], b.inputs['Normal'])
    b.inputs['Roughness'].default_value = .55
    return m

def fertig(o, m, fase=0, seg=3, glatt=False):
    if m: o.data.materials.append(m)
    if fase:
        f = o.modifiers.new('f', 'BEVEL'); f.width = fase; f.segments = seg; f.limit_method = 'ANGLE'
        for p in o.data.polygons: p.use_smooth = True
        w = o.modifiers.new('w', 'WEIGHTED_NORMAL'); w.keep_sharp = True
    if glatt:
        for p in o.data.polygons: p.use_smooth = True
    return o

def kiste(x, y, z, sx, sy, sz, m, fase=.02, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z), rotation=rot); o = C.object
    o.scale = (sx, sy, sz); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return fertig(o, m, fase)

def rohr(p, q, r, m, v=24):
    p, q = Vector(p), Vector(q); d = q-p
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d.length, location=(p+q)/2, vertices=v); o = C.object
    o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); fertig(o, m, min(r*.15, .02), 2); return o

def zyl(x, y, z, r, h, m, fase=.01, v=64):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=(x, y, z+h/2), vertices=v); return fertig(C.object, m, fase)

def dreh(profil, m, x=0, y=0, z=0, seg=96, dicke=0):
    vs, fs = [], []; n = len(profil)
    for i in range(seg):
        a = 2*math.pi*i/seg
        for r, h in profil: vs.append((r*math.cos(a), r*math.sin(a), h))
    for i in range(seg):
        for j in range(n-1):
            a, b = i*n+j, ((i+1) % seg)*n+j; fs.append((a, b, b+1, a+1))
    me = bpy.data.meshes.new('dreh'); me.from_pydata(vs, [], fs); me.validate()
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0005); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('dreh', me); C.collection.objects.link(o)
    o.location = (x, y, z); fertig(o, m, glatt=True)
    if dicke: s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = dicke; s.offset = 0
    return o

def text(s, x, y, z, gr, m, rot=(math.pi/2, 0, 0), schrift='/System/Library/Fonts/Supplemental/DIN Condensed Bold.ttf', tiefe=.004, align='CENTER'):
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = s; cu.size = gr; cu.align_x = align; cu.align_y = 'CENTER'; cu.extrude = tiefe
    cu.font = bpy.data.fonts.load(schrift, check_existing=True)
    o = bpy.data.objects.new('t', cu); C.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = rot; cu.materials.append(m); return o

def flaeche(x, y, z, ziel, gr, watt, farbe='#ffffff'):
    d = bpy.data.lights.new('a', 'AREA'); d.energy = watt; d.size = gr; d.color = srgb(farbe)[:3]
    o = bpy.data.objects.new('a', d); C.collection.objects.link(o); o.location = (x, y, z)
    o.rotation_euler = (Vector(ziel)-o.location).to_track_quat('-Z', 'Y').to_euler(); return o

def kamera(pos, ziel, mm, unschaerfe=0, fokus=None):
    d = bpy.data.cameras.new('k'); d.lens = mm; o = bpy.data.objects.new('k', d); C.collection.objects.link(o); o.location = pos
    o.rotation_euler = (Vector(ziel)-Vector(pos)).to_track_quat('-Z', 'Y').to_euler(); C.scene.camera = o
    if unschaerfe: d.dof.use_dof = True; d.dof.aperture_fstop = unschaerfe; d.dof.focus_distance = (Vector(fokus or ziel)-Vector(pos)).length
    return o

def hohlkehle(m, y=6, breite=60, tiefe=40, hoehe=30, r=4):
    pts = [(-tiefe, 0)]+[(y-r+r*math.sin(a), r-r*math.cos(a)) for a in [i*math.pi/2/16 for i in range(17)]]+[(y, hoehe)]
    vs = [(s*breite, p, q) for p, q in pts for s in (-1, 1)]; fs = [(2*i, 2*i+1, 2*i+3, 2*i+2) for i in range(len(pts)-1)]
    me = bpy.data.meshes.new('h'); me.from_pydata(vs, [], fs); o = bpy.data.objects.new('h', me); C.collection.objects.link(o); return fertig(o, m, glatt=True)

def welt(farbe, st):
    w = bpy.data.worlds.new('w'); C.scene.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = srgb(farbe); w.node_tree.nodes['Background'].inputs[1].default_value = st

def einstellen(b, h, alpha=False, motor='CYCLES', look='AgX - Medium High Contrast'):
    s = C.scene; s.render.resolution_x, s.render.resolution_y = b, h; s.render.film_transparent = alpha
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA' if alpha else 'RGB'
    s.view_settings.view_transform = 'AgX'; s.view_settings.look = look
    if motor == 'CYCLES':
        s.render.engine = 'CYCLES'; s.cycles.samples = SAMPLES; s.cycles.use_denoising = True; s.cycles.max_bounces = 10
        p = C.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
        for d in p.devices: d.use = True
        s.cycles.device = 'GPU'
    else:
        s.render.engine = 'BLENDER_EEVEE'; s.eevee.taa_render_samples = 48; s.eevee.use_raytracing = True

def punkte(d, name):
    s = C.scene; C.view_layer.update(); aus = {}
    for k, p in d.items():
        v = world_to_camera_view(s, s.camera, Vector(p)); aus[k] = [round(v.x*s.render.resolution_x, 1), round((1-v.y)*s.render.resolution_y, 1)]
    json.dump(aus, open(os.path.join(ZIEL, name+'.json'), 'w'), indent=1)

def bild(name):
    C.scene.render.filepath = os.path.join(ZIEL, name+'.png'); t = time.time(); bpy.ops.render.render(write_still=True)
    print(f'ZEIT {name} {time.time()-t:.1f}s', flush=True)

# ---------- Milchflasche: Höhe 2.3, Radius .42
FL = [(0, .02), (.36, 0), (.41, .04), (.42, .12), (.42, 1.25), (.40, 1.42), (.30, 1.66), (.215, 1.84), (.20, 2.0), (.20, 2.1), (.235, 2.13), (.235, 2.2), (.19, 2.22)]
def flasche(x, y, z, M, voll=1.62):
    os_ = [dreh(FL, M['glas'], x, y, z)]
    innen = [(0, .05)]+[(max(r-.022, 0), h) for r, h in FL[1:] if .03 < h < voll]
    for (r0, h0), (r1, h1) in zip(FL, FL[1:]):
        if h0 < voll <= h1: rv = r0+(r1-r0)*(voll-h0)/(h1-h0)-.022
    innen += [(rv, voll), (0, voll)]
    os_.append(dreh(innen, M['milch'], x, y, z))
    os_.append(dreh([(0, .09), (.225, .09), (.25, .07), (.255, -.05), (.245, -.06)], M['kappe'], x, y, z+2.17))
    return os_

def kasten(x, y, z, M, n, schrift):
    b, t, h, d = 5.3, 2.2, 1.25, .1   # 5 x 2 Fächer
    for s in (-1, 1):
        for i, hz in enumerate((.32, .93)):
            kiste(x, y+s*(t/2), z+hz, b+.2, d, .5, M['holzx'], .025); kiste(x+s*(b/2+.05), y, z+hz, d, t-.1, .5, M['holzy'], .025)
        for q in (-1, 1): kiste(x+s*(b/2-.06), y+q*(t/2-.1), z+h/2, .14, .14, h, M['holzz'], .02)
    kiste(x, y, z+.07, b, t, .1, M['holzx'], .01)
    for i in range(1, 5): kiste(x-b/2+i*b/5, y, z+.7, .045, t-.1, .7, M['holzy'], .008)
    kiste(x, y, z+.7, b-.1, .045, .7, M['holzx'], .008)
    fl = []
    for i in range(10):
        if i < n:
            c, r = i % 5, i//5
            fl.append(flasche(x-b/2+(c+.5)*b/5, y+(.5-r)*(t/2)-0, z+.13, M))
    text(schrift, x, y-t/2-.056, z+.93, .5, M['farbe'], tiefe=.003)
    return fl

def material_milch():
    return dict(glas=mat('glas', '#fbfeff', .02, glas=1), milch=mat('milch', '#fffaf0', .35), kappe=mat('kappe', '#d8402b', .32, metall=.25),
                holzx=holz('hx', '#e2b981', '#b98148', 0), holzy=holz('hy', '#d9ae75', '#b07840', 1), holzz=holz('hz', '#d9ae75', '#a87039', 2), farbe=mat('farbe', '#1d2b3a', .7))

def szene_kasten(motor='CYCLES'):
    leer(); welt('#bfe0ee', .55); M = material_milch()
    hohlkehle(mat('grund', '#3f8fb0', .85), y=9)
    podest = mat('podest', '#3f8fb0', .8); kiste(0, 3.4, .95, 7.0, 3.6, 1.9, podest, .08)
    kasten(0, 3.2, 1.9, M, 10, 'FRÜHER FÜR 10 €'); f = kasten(0, -1.0, 0, M, 8, 'HEUTE FÜR 10 €')
    flaeche(-7, -5, 11, (0, 1, 1), 5, 1500, '#fff3dc'); flaeche(8, -3, 6, (0, 1, 1), 6, 350, '#d9efff'); flaeche(0, 8, 10, (0, 1, 2), 5, 400)
    kamera((0, -13.5, 12.4), (0, .95, 1.75), 53)
    return f

def szene_becher():
    leer(); welt('#ffffff', .75); hohlkehle(mat('g', '#f7a800', .9), y=8)
    M = material_milch(); M['glas'] = duennglas(farbe='#fdf6ea'); M['milch'] = mat('milch', '#ffffff', .4, glow=.42); R, H = 1.5, 5.6
    aussen = [(0, 0), (R-.08, 0), (R, .08), (R, H), (R-.04, H+.03), (R-.09, H), (R-.09, .2), (R-.2, .14), (0, .14)]
    dreh(aussen, M['glas']); bis = .14+4.0
    dreh([(0, .16), (R-.19, .16), (R-.1, .22), (R-.1, bis), (R-.15, bis-.02), (0, bis-.02)], M['milch'])
    # Henkel
    cu = bpy.data.curves.new('h', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .15; cu.bevel_resolution = 8; sp = cu.splines.new('BEZIER'); sp.bezier_points.add(3)
    for p, k in zip(sp.bezier_points, [(R-.03, 0, 4.9), (R+1.0, 0, 4.5), (R+.95, 0, 2.2), (R-.03, 0, 1.5)]): p.co = k; p.handle_left_type = p.handle_right_type = 'AUTO'
    o = bpy.data.objects.new('h', cu); C.collection.objects.link(o); cu.materials.append(M['glas'])
    flaeche(-6, -4, 9, (0, 0, 2.5), 4, 900, '#fff6e6'); flaeche(6, -2, 5, (0, 0, 2), 4, 260); flaeche(0, 6, 8, (0, 0, 3), 5, 500)
    kamera((0, -15.5, 5.2), (.33, 0, 2.95), 58)
    einstellen(1080, 1920); d = {f'm{i}': (-math.sqrt(0)*0-R*math.cos(.9), -R*math.sin(.9), .14+i*.5) for i in range(11)}
    d.update({f'l{i}': (-R, 0, .14+i*.5) for i in range(11)}); d['boden'] = (0, -R, 0); punkte(d, 'becher'); bild('becher')

def szene_flasche():
    leer(); welt('#ffffff', .5); M = material_milch(); M['glas'] = mat('g', '#e8eef0', .12, glas=.35); M['kappe'] = mat('k', '#555555', .35, metall=.3)
    flasche(0, 0, 0, M); text('MILCH', 0, -.43, .75, .26, mat('t', '#222222'), tiefe=.002)
    flaeche(-4, -3, 4, (0, 0, 1.1), 1.5, 330); flaeche(4, 1, 3, (0, 0, 1.1), 1, 90)
    kamera((0, -9, 1.6), (0, 0, 1.13), 85); einstellen(700, 1400, True, look='AgX - High Contrast'); bild('flasche')

def tuerm(x, y, z, m, s=1.0):
    p = []
    for i in range(25):
        t = i/24; h = t*3.2; r = .82*math.sqrt(1+((h-2.35)/1.55)**2)*.93; p.append((r*s, h*s))
    o = dreh(p, m, x, y, z+.28*s, 128, .05*s)
    for i in range(24):
        a = 2*math.pi*i/24; a2 = a+math.pi/24; r = p[0][0]
        rohr((x+r*1.03*math.cos(a), y+r*1.03*math.sin(a), z), (x+r*math.cos(a2), y+r*math.sin(a2), z+.3*s), .028*s, m, 8)
    return o

def werk(M, z=0):
    tuerm(-2.3, .55, z, M['beton'], .95)
    kiste(.1, .5, z+.95, 1.5, 1.3, 1.9, M['wand'], .03); kiste(.1, .5, z+1.95, 1.2, 1.0, .14, M['dach'], .02)
    kiste(1.25, .4, z+.45, 1.0, 1.1, .9, M['wand'], .03); kiste(1.25, .4, z+.93, 1.04, 1.14, .07, M['dach'], .01)
    for i in range(7): kiste(.1-.6+i*.2, -.16, z+1.1, .018, .03, 1.5, M['dach'], .004)
    # Schnitt in den Kessel
    kiste(.1, -.165, z+.6, .95, .05, .8, M['dunkel'], .02); kiste(.1, -.2, z+.6, .8, .03, .64, M['glut'], .01)
    for i in range(6): rohr((.1-.33+i*.13, -.235, z+.3), (.1-.33+i*.13, -.235, z+.9), .014, M['dunkel'], 10)
    zyl(1.55, .95, z, .15, 3.6, M['beton'], .01)
    for h in (2.5, 2.9, 3.3): zyl(1.55, .95, z+h, .153, .2, M['rot'], .004)
    # Kohle und Band
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=.62, location=(-.95, -1.25, z)); o = C.object; o.scale = (1.15, .8, .55); o.data.materials.append(M['kohle'])
    tx = bpy.data.textures.new('n', 'VORONOI'); tx.noise_scale = .09; dm = o.modifiers.new('d', 'DISPLACE'); dm.texture = tx; dm.strength = .09
    kiste(-.55, -.6, z+.78, .2, 1.35, .07, M['dach'], .01, (math.radians(38), 0, 0))
    for q in (-.9, -.5): rohr((-.55, q, z), (-.55, q, z+.62+(q+.6)*.7), .025, M['dach'], 8)

def mast(x, y, z, m, h=2.0):
    for sx in (-1, 1):
        for sy in (-1, 1): rohr((x+sx*.2, y+sy*.2, z), (x+sx*.03, y+sy*.03, z+h), .016, m, 8)
    for k in range(5):
        a, b = k/5, (k+1)/5; ra, rb = .2-.17*a, .2-.17*b
        for sy in (-1, 1): rohr((x-ra, y+sy*ra, z+a*h), (x+rb, y+sy*rb, z+b*h), .01, m, 6); rohr((x+ra, y+sy*ra, z+a*h), (x-rb, y+sy*rb, z+b*h), .01, m, 6)
    for q, w in ((.72, .5), (.88, .36)): rohr((x, y-w, z+h*q), (x, y+w, z+h*q), .018, m, 8)

def kabel(a, b, m, durch=.25):
    cu = bpy.data.curves.new('k', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .009; sp = cu.splines.new('POLY'); sp.points.add(20)
    for i, p in enumerate(sp.points):
        t = i/20; v = Vector(a).lerp(Vector(b), t); v.z -= durch*4*t*(1-t); p.co = (*v, 1)
    o = bpy.data.objects.new('k', cu); C.collection.objects.link(o); cu.materials.append(m)

def haus(x, y, z, M, s=1, rot=0):
    bpy.ops.object.empty_add(location=(x, y, z)); e = C.object
    vs = [(-.3, -.22, 0), (.3, -.22, 0), (.3, .22, 0), (-.3, .22, 0), (-.3, -.22, .36), (.3, -.22, .36), (.3, .22, .36), (-.3, .22, .36), (-.3, 0, .6), (.3, 0, .6)]
    me = bpy.data.meshes.new('h'); me.from_pydata(vs, [], [(0, 1, 5, 4), (2, 3, 7, 6), (1, 2, 6, 9, 5), (3, 0, 4, 8, 7)]); o = bpy.data.objects.new('h', me); C.collection.objects.link(o); fertig(o, M['wand']); o.parent = e
    for sy in (-1, 1):
        d = kiste(0, 0, 0, .7, .36, .035, M['rot'], .008); d.location = (0, sy*.13, .475); d.rotation_euler = (sy*-math.radians(47.5), 0, 0); d.parent = e
    for q in (-.14, .14): w = kiste(0, 0, 0, .11, .02, .12, M['fenster'], .004); w.location = (q, -.223, .2); w.parent = e
    e.scale = (s, s, s); e.rotation_euler = (0, 0, rot)

def material_werk(grau=False):
    return dict(beton=mat('beton', '#e9e4da', .85, korn=.18, korngroesse=6, struktur=.25), wand=mat('wand', '#cfd6d8' if not grau else '#cccccc', .7, korn=.1), dach=mat('dach', '#56666e' if not grau else '#555555', .6),
                dunkel=mat('dunkel', '#1b2226', .7), glut=mat('glut', '#ff5a12', .5, glow=1.6 if not grau else 2), rot=mat('rot', '#c9452f' if not grau else '#444444', .6), kohle=mat('kohle', '#15171a', .45),
                fenster=mat('fenster', '#ffd27a', .5, glow=3), stahl=mat('stahl', '#47545b', .4, metall=.6), gold=mat('gold', '#f0b73c', .34, metall=.7), gras=mat('gras', '#7f9a62', .95, korn=.35, korngroesse=25, struktur=.6))

def szene_kraftwerk():
    leer(); welt('#9db4c6', .32); M = material_werk(); hohlkehle(mat('g', '#26404f', .9), y=12)
    tisch = holz('t', '#c08a56', '#8d5a30', 0, .5)
    kiste(-.05, .3, .14, 11.6, 4.1, .28, tisch, .05); kiste(-.05, .3, .31, 11.3, 3.8, .08, M['gras'], .03)
    z = .35
    # Werk nach links
    vor = set(bpy.data.objects); werk(M, z)
    for o in set(bpy.data.objects)-vor: o.location.x -= 1.9; o.location.y += .35
    for x in (1.0, 3.0): mast(x, .75, z, M['stahl'], 2.1)
    for w, q in ((.5, .72), (-.5, .72), (.36, .88), (-.36, .88)):
        kabel((-.2, .75+w*.4, z+1.0), (1.0, .75+w, z+2.1*q), M['stahl'], .12); kabel((1.0, .75+w, z+2.1*q), (3.0, .75+w, z+2.1*q), M['stahl'], .3); kabel((3.0, .75+w, z+2.1*q), (4.4, .75+w*.3, z+.75), M['stahl'], .1)
    for x, y, r in ((3.9, .2, .2), (4.75, .75, -.25), (4.2, 1.35, .1), (4.7, -.35, 0), (3.6, 1.1, .5)): haus(x, y, z, M, 1.05, r)
    # Dampf als Modellwatte
    wm = mat('watte', '#ffffff', .95, struktur=.8, korngroesse=9); wt = bpy.data.textures.new('wt', 'CLOUDS'); wt.noise_scale = .32
    for i in range(26):
        t = i/25; a = i*2.4; g = .3+.32*math.sin(.35+t*2.5)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=g*(.85+.3*((i*37) % 10)/10), location=(-4.2+t*2.3+.34*math.cos(a)*(.4+t), .9+.3*math.sin(a), z+3.0+t*.85+.26*math.sin(a*1.7)*(.4+t)))
        o = C.object; d = o.modifiers.new('d', 'DISPLACE'); d.texture = wt; d.texture_coords = 'GLOBAL'; d.strength = .16; fertig(o, wm, glatt=True)
    # Geldstapel: ein Taler = 10.000 Euro (Annahme)
    def stapel(x, n, y=-2.75):
        for i in range(n):
            o = zyl(x+.03*math.sin(i*2.1), y+.03*math.cos(i*1.7), .0+i*.17, .52, .155, M['gold'], .025)
            dreh([(.40, .157), (.42, .163), (.44, .157)], M['gold'], o.location.x, o.location.y, i*.17)
    stapel(-1.7, 4); stapel(1.7, 6)
    flaeche(-7, -6, 9, (0, 0, .5), 4, 1100, '#ffe9cc'); flaeche(8, 0, 6, (0, 0, .5), 5, 380, '#a9d2ff'); flaeche(-2, 9, 7, (0, 0, 1), 4, 600, '#ffd9ae')
    kamera((-1.4, -17.6, 7.6), (-.1, -.55, 1.8), 50, 7, (0, -1.6, 1)); flaeche(0, 1.5, 9, (0, -2.7, .5), 5, 520, '#fff0d8'); einstellen(1920, 1080)
    punkte({'links': (-1.7, -2.75, .17*4+.02), 'rechts': (1.7, -2.75, .17*6+.02), 'lfuss': (-1.7, -3.3, 0), 'rfuss': (1.7, -3.3, 0)}, 'kraftwerk'); bild('kraftwerk')

def szene_turmfarbe(): szene_turm(False)
def szene_turm(grau=True):
    leer(); welt('#ffffff', .4 if grau else .8); M = material_werk(grau)
    if grau: M['glut'] = mat('gl', '#ffffff', .5, glow=1.5)
    werk(M)
    flaeche(-6, -5, 7, (0, 0, 1), 1.6, 900); flaeche(6, 1, 4, (0, 0, 1), 2, 120)
    kamera((-1.0, -13, 2.2), (-.45, 0, 1.75), 62); einstellen(1600, 1400, True, look='AgX - High Contrast')
    punkte({'oben_l': (-2.3-.88, .55, 3.3), 'oben_r': (-2.3+.88, .55, 3.3), 'boden': (0, 0, 0)}, 'turm' if grau else 'turmfarbe'); bild('turm' if grau else 'turmfarbe')

def szene_bohrer():
    leer(); welt('#ffffff', .4); st = mat('s', '#8a8a8a', .45, metall=.4); d = mat('d', '#262626', .6); h = mat('h', '#d9d9d9', .5); w = mat('w', '#f5f5f5', .5)
    for y in (-.75, .75):     # Raupen
        for x in (-1.1, 1.1): o = zyl(0, 0, 0, .4, .42, d, .03); o.rotation_euler = (math.pi/2, 0, 0); o.location = (x, y, .42)
        kiste(0, y, .8, 2.3, .42, .08, d, .02); kiste(0, y, .05, 2.3, .42, .08, d, .02); kiste(0, y, .42, 2.0, .3, .5, st, .04)
        for i in range(5): o = zyl(0, 0, 0, .17, .46, st, .02); o.rotation_euler = (math.pi/2, 0, 0); o.location = (-.8+i*.4, y, .28)
        for i in range(16): kiste(-1.1+i*.147, y, .86, .07, .46, .05, st, .008)
    kiste(0, 0, .98, 2.5, 1.35, .22, h, .04); kiste(.75, .1, 1.5, 1.0, 1.0, .85, h, .06)
    for i in range(6): kiste(.45+i*.12, -.41, 1.52, .05, .03, .5, d, .008)
    # Kabine
    kiste(-.35, -.35, 1.95, .75, .6, 1.6, h, .06); kiste(-.35, -.66, 2.25, .55, .03, .75, d, .02); kiste(-.735, -.35, 2.25, .03, .42, .75, d, .02)
    # Lafette schräg nach vorn unten
    bpy.ops.object.empty_add(location=(-.2, .55, 1.6)); e = C.object
    def dran(o): o.parent = e; return o
    L = [kiste(0, 0, 0, 5.6, .12, .16, st, .02), kiste(0, 0, .42, 5.6, .12, .1, st, .02)]
    L += [rohr((-2.8+i*.4, 0, 0), (-2.6+i*.4, 0, .42), .025, st, 8) for i in range(14)]+[rohr((-2.6+i*.4, 0, .42), (-2.4+i*.4, 0, 0), .025, st, 8) for i in range(13)]
    L += [kiste(1.6, -.05, .75, .7, .4, .5, d, .05), rohr((1.3, 0, .72), (-3.9, 0, .72), .07, w), rohr((-3.9, 0, .72), (-4.3, 0, .72), .11, d)]
    L += [kiste(-2.6, 0, .6, .16, .3, .5, d, .03)]
    for o in L: dran(o)
    e.rotation_euler = (0, math.radians(-19), 0)
    rohr((-.9, .4, 1.1), (-1.5, .5, 1.35), .06, w); rohr((.9, .5, 1.6), (1.5, .5, 2.2), .06, w)
    kiste(.75, -.44, 1.86, .62, .03, .26, w, .01); punkte_d = {'schild': (.75, -.46, 1.86)}
    flaeche(-6, -5, 7, (0, 0, 1), 1.6, 900); flaeche(6, -1, 4, (0, 0, 1), 2, 150)
    kamera((-3.2, -14, 3.4), (-.55, 0, 1.45), 58); einstellen(1800, 1200, True, look='AgX - High Contrast'); punkte(punkte_d, 'bohrer'); bild('bohrer')

def szene_nurturm():
    leer(); welt('#dff1f7', .75); M = material_werk(); tuerm(0, 0, 0, M['beton'], 1.0)
    flaeche(-5, -5, 7, (0, 0, 1.6), 3, 700, '#fff0d8'); flaeche(6, 1, 4, (0, 0, 1), 3, 120, '#bfe2ff')
    kamera((0, -13, 2.6), (0, 0, 1.68), 80); einstellen(1200, 1300, True, look='AgX - Medium High Contrast'); punkte({'l': (-.86, 0, 3.48), 'r': (.86, 0, 3.48), 'u': (0, -1.4, 0)}, 'nurturm'); bild('nurturm')

def szene_wolke():
    leer(); welt('#dff1f7', .8); wm = mat('w', '#ffffff', 1, struktur=.5, korngroesse=7); wt = bpy.data.textures.new('wt', 'CLOUDS'); wt.noise_scale = .4
    for i in range(16):
        a = i*2.4; r = .75*math.sqrt(i/16)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6, radius=.62-.24*(i/16)+.1*((i*37) % 10)/10, location=(r*math.cos(a)*1.15, .5*math.sin(a*1.3), r*math.sin(a)))
        o = C.object; d = o.modifiers.new('d', 'DISPLACE'); d.texture = wt; d.texture_coords = 'GLOBAL'; d.strength = .2; fertig(o, wm, glatt=True)
    flaeche(-4, -4, 6, (0, 0, 0), 4, 520, '#fff0d8'); kamera((0, -10, .4), (0, 0, 0), 85); einstellen(700, 700, True); bild('wolke')

def tortenstueck(m, rinde, r, h, von, bis, x=0, y=0, z=0):
    n = max(3, int((bis-von)/2)); bm = bmesh.new(); me = bpy.data.meshes.new('st')
    w = [math.radians(von+(bis-von)*i/n) for i in range(n+1)]
    u = [bm.verts.new((0, 0, 0))]+[bm.verts.new((r*math.cos(a), r*math.sin(a), 0)) for a in w]; o_ = [bm.verts.new((0, 0, h))]+[bm.verts.new((r*math.cos(a), r*math.sin(a), h)) for a in w]
    bm.faces.new(o_).material_index = 1; bm.faces.new(list(reversed(u))).material_index = 1
    for i in range(1, n+1): bm.faces.new((u[i], u[i+1], o_[i+1], o_[i])).material_index = 1
    bm.faces.new((u[0], u[1], o_[1], o_[0])); bm.faces.new((u[n+1], u[0], o_[0], o_[n+1]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('st', me); C.collection.objects.link(o); o.location = (x, y, z)
    me.materials.append(m); me.materials.append(rinde); f = o.modifiers.new('f', 'BEVEL'); f.width = .05; f.segments = 4; f.limit_method = 'ANGLE'; return o

def szene_kaese():
    leer(); welt('#ffffff', .45); hohlkehle(mat('g', '#1f6b5c', .9), y=9)
    k = mat('k', '#ffd257', .5, struktur=.25, korngroesse=8); r = mat('r', '#e8932c', .42, korn=.12, korngroesse=5)
    br = holz('b', '#c68f5b', '#8f5c32', 0, .5); zyl(0, 0, 0, 3.5, .22, br, .06, 128)
    w = 360*.04; m = -72   # 4 Prozent des Kreises
    tortenstueck(k, r, 2.75, 1.35, m+w/2, m-w/2+360, 0, 0, .22)
    a = math.radians(m); tortenstueck(k, r, 2.75, 1.35, m-w/2, m+w/2, 2.3*math.cos(a), 2.3*math.sin(a), .0)
    flaeche(-6, -5, 9, (0, 0, .5), 4, 1100, '#fff0d8'); flaeche(7, -1, 5, (0, 0, .5), 4, 260, '#cfeaff'); flaeche(0, 7, 8, (0, 0, 1), 5, 400)
    kamera((0, -13.5, 13.5), (.1, -1.0, .3), 52); einstellen(1080, 1920); punkte({'rad': (0, 0, 1.57), 'stueck': (3.6*math.cos(a), 3.6*math.sin(a), 1.35), 'spitze': (5.05*math.cos(a), 5.05*math.sin(a), 0)}, 'kaese'); bild('kaese')

def szene_fahrt():
    # Bewegungsprobe: von vorn wirkt der Kasten voll, von oben fehlen zwei Flaschen
    von, nach = (int(REST[1]), int(REST[2])) if len(REST) > 2 else (0, 119)
    leer(); welt('#bfe0ee', .6); M = material_milch(); M['glas'] = duennglas(farbe='#f6fcff', kante=.5); hohlkehle(mat('grund', '#3f8fb0', .85), y=9)
    vor = set(bpy.data.objects); fl = kasten(0, 0, 0, M, 10, '')
    for i in (4, 9):                       # die zwei hintersten Fächer bleiben leer
        for o in fl[i]: bpy.data.objects.remove(o)
    bpy.ops.object.empty_add(location=(0, 0, 0)); leer_ = C.object
    for o in set(bpy.data.objects)-vor-{leer_}: o.parent = leer_
    leer_.rotation_euler = (0, 0, math.pi/2)
    text('10 €', 0, -2.76, .92, .56, M['farbe'], tiefe=.003)
    flaeche(-7, -5, 11, (0, 0, 1), 5, 1500, '#fff3dc'); flaeche(8, -3, 6, (0, 0, 1), 6, 350, '#d9efff'); flaeche(0, 8, 10, (0, 0, 1), 5, 400)
    k = kamera((0, -14, 1.5), (0, 0, 1.2), 62); s = C.scene; s.render.fps = 30; s.frame_start, s.frame_end = von, nach
    for f in range(0, 120):
        t = min(max((f-24)/66, 0), 1); t = t*t*t*(t*(6*t-15)+10); a = math.radians(5+82*t); d = 11.6+1.5*t
        ziel = Vector((0, -1.6*(1-t)-.12*t, 1.3-.4*t)); k.location = ziel+Vector((0, -d*math.cos(a), d*math.sin(a))); k.rotation_euler = (ziel-k.location).to_track_quat('-Z', 'Y').to_euler()
        k.keyframe_insert('location', frame=f); k.keyframe_insert('rotation_euler', frame=f)
    einstellen(1080, 1920, motor='EEVEE'); s.render.image_settings.color_mode = 'RGB'; s.render.filepath = os.path.join(ZIEL, 'fahrt', 'f'); s.frame_step = int(REST[3]) if len(REST) > 3 else 1
    t0 = time.time(); bpy.ops.render.render(animation=True); print(f'ZEIT fahrt {time.time()-t0:.1f}s', flush=True)

if __name__ == '__main__' and SZ != 'nur-laden':
    if SZ == 'kasten':
        szene_kasten(); einstellen(1080, 1920); punkte({'oben': (0, 2.1, 3.9), 'leer1': (1.06, -1.55, .8), 'leer2': (2.12, -1.55, .8), 'unten': (0, -2.2, 0)}, 'kasten'); bild('kasten')
    else: globals()['szene_'+SZ]()
