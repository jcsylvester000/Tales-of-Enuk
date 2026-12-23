"""Batch 18: cut Lyra's canon field sheets into the site's 8 x 8 grids (rows down, down-right, right, up-right, up,
up-left, left, down-left; cells 172 x 182, feet 6 px above the bottom), plus the small nav-bar sheet.

Usage: python3 scripts/lyra-sheets.py "<.../Character Sprite Animation Sheet/02 Lyra>"   (Pillow, numpy, scipy)
Half of the sheets have a smoky backdrop baked in. It is keyed out by flooding smooth pixels in from the edges and
stopping at the black outline; gaps inside the figure that match the local backdrop are opened, never near the boots.
"""
import json
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as nd
from concurrent.futures import ProcessPoolExecutor
def key(path):
    im=Image.open(path).convert('RGBA'); A=np.asarray(im).copy()
    rgb=A[...,:3].astype(np.float32); al=A[...,3]
    clean=(al<8).mean()>0.35 or path.endswith('idle_S.png.png')
    if clean:
        m=al>=160
    else:
        mx=rgb.max(2); sm=nd.gaussian_filter(rgb,(1.2,1.2,0))
        gm=sum(nd.gaussian_gradient_magnitude(rgb[...,c],1.0) for c in range(3))/3
        bgl=(gm<4.2)&(mx<135)&(mx>5)
        lab,n=nd.label(bgl)
        b=set(np.unique(np.concatenate([lab[:4].ravel(),lab[-4:].ravel(),lab[:,:4].ravel(),lab[:,-4:].ravel()])))-{0}
        bg=np.isin(lab,list(b))
        # local backdrop colour, spread from the flooded area
        w=nd.gaussian_filter(bg.astype(np.float32),14)+1e-4
        est=np.stack([nd.gaussian_filter(rgb[...,c]*bg,14)/w for c in range(3)],2)
        # grow to the outline: pixels still brighter than the black line and close to the backdrop
        near=(np.abs(rgb-est).max(2)<(11 if 'run_NW' in path or 'run_W' in path else 30))&(mx>13)
        g=nd.binary_propagation(bg,mask=bg|near)
        # enclosed gaps (between staff and body): backdrop-coloured, smooth, big enough
        rest=~g; cand=rest&(np.abs(sm-est).max(2)<20)&(gm<6)&(mx>10)
        lab,n=nd.label(cand)
        if n:
            sz=nd.sum(cand,lab,range(1,n+1)); keep=np.zeros(n+1,bool); keep[1:]=(sz>260)
            # the boots are backdrop-brown: never open a gap in the bottom 30 % of a figure
            fl,fn=nd.label(nd.binary_dilation(nd.binary_opening(rest,iterations=2),iterations=3)); fo=nd.find_objects(fl)
            for q,(cy,cx) in enumerate(nd.center_of_mass(cand,lab,range(1,n+1)),1):
                if not keep[q]: continue
                k=fl[int(cy),int(cx)]
                if k==0: continue
                y0,y1=fo[k-1][0].start,fo[k-1][0].stop
                if cy>y0+(y1-y0)*0.70: keep[q]=False
            seeds=keep[lab]; KEYHOLES.append(int(seeds.sum()))
            add=nd.binary_propagation(seeds,mask=(seeds|(near&rest)))
            for k,o in enumerate(fo,1):
                y0,y1=o[0].start,o[0].stop; cut=int(y0+(y1-y0)*0.70)
                z=fl[cut:y1,o[1]]==k; add[cut:y1,o[1]]&=~z
            g|=add
        m=~g
    m=nd.binary_opening(m,iterations=1)|(m&(al>0)&nd.binary_dilation(nd.binary_opening(m,iterations=2),iterations=3))
    return A,m,clean
KEYHOLES=[]
def frames(path):
    A,m,clean=key(path)
    lab,n=nd.label(nd.binary_dilation(m,iterations=3))
    sz=nd.sum(m,lab,range(1,n+1)); idx=[i+1 for i in np.argsort(-sz)[:8]]
    out=[]; objs=nd.find_objects(lab)
    H,W=m.shape
    for i in idx:
        sl=objs[i-1]; sub=(lab[sl]==i)&m[sl]; ys,xs=np.nonzero(sub)
        y0,y1=sl[0].start+ys.min(),sl[0].start+ys.max()+1; x0,x1=sl[1].start+xs.min(),sl[1].start+xs.max()+1
        img=A[y0:y1,x0:x1].copy(); img[...,3]=np.where((lab[y0:y1,x0:x1]==i)&m[y0:y1,x0:x1],255,0)
        out.append(dict(img=img,box=(x0,y0,x1,y1),row=int((y0+y1)/2>H/2),sz=int(sz[i-1])))
    out.sort(key=lambda f:(f['row'],f['box'][0]))
    return out,clean


SRC = sys.argv[1]
ANIMS = ["idle", "walk", "run", "jump"]
DIRS = ["S", "SE", "E", "NE", "N", "NW", "W", "SW"]
CW, CH, FOOT = 172, 182, 6


def job(x):
    f, c = frames(f"{SRC}/Lyra_FLD_{x[0]}_{x[1]}.png.png")
    assert len(f) == 8, (x, len(f))
    return x, f, c


# standing pixel height = 433 (idle S). Each sheet is drawn at its own size: match tallest frame to the pose height (S55 rule)
POSE={'idle':1.0,'walk':1.0,'run':0.965,'jump':0.945}
BODY=150
def build(x):
    x,f,c=job(x); tall=max(g['img'].shape[0] for g in f); k=BODY*POSE[x[0]]/tall
    ground=[max(g['box'][3] for g in f if g['row']==r) for r in (0,1)]
    row=Image.new('RGBA',(CW*8,CH)); clip=0
    # body axis: centre of the lower body (feet + skirt), steadier than the staff and hair
    for i,g in enumerate(f):
        im=g['img']; a=im[...,3]>0; h=a.shape[0]
        xs=np.nonzero(a[int(h*.72):])[1]; ax=(np.percentile(xs,8)+np.percentile(xs,92))/2
        hx=np.nonzero(a[int(h*.25):int(h*.5)])[1].mean(); ax=ax*.55+hx*.45
        w2,h2=max(1,round(im.shape[1]*k)),max(1,round(h*k))
        P=Image.fromarray(im); pm=np.asarray(P).astype(np.float32); al=pm[...,3:]/255; pm[...,:3]*=al
        q=np.stack([np.asarray(Image.fromarray(pm[...,j]).resize((w2,h2),Image.BOX)) for j in range(4)],2)
        aa=np.maximum(q[...,3:]/255,1e-4); q[...,:3]/=aa; q[...,3]=np.clip((q[...,3]-60)*1.6,0,255)
        P=Image.fromarray(np.clip(q,0,255).astype('uint8'))
        lift=(ground[g['row']]-g['box'][3])*k
        if x[0]=='idle': lift=0
        px=round(CW/2-ax*k); py=round(CH-FOOT-lift-h2)
        clip=max(clip,-px,px+w2-CW,-py)
        cell=Image.new('RGBA',(CW,CH)); cell.paste(P,(px,py)); row.paste(cell,(i*CW,0))
    return x,row,clip


if __name__ == "__main__":
    out = {a: Image.new("RGBA", (CW * 8, CH * 8)) for a in ANIMS}
    with ProcessPoolExecutor() as e:
        for x, row, clip in e.map(build, [(a, d) for a in ANIMS for d in DIRS]):
            assert clip <= 0, ("frame does not fit its cell", x, clip)
            out[x[0]].paste(row, (0, DIRS.index(x[1]) * CH))
    meta = {}

    def put(name, im, fw, fh, rows, **k):
        path = f"public/assets/pixel/{name}.webp"
        im.save(path, "WEBP", method=6, **k)
        meta[name] = dict(src="/" + path.split("/", 1)[1], width=im.width, height=im.height, cols=8, rows=rows, frameW=fw, frameH=fh, frames=8)

    for a, im in out.items():
        put(f"lyra-canon-{a}", im, CW, CH, 8, quality=90, alpha_quality=100)
    nav = Image.new("RGBA", (69 * 8, 73 * 4))
    for r, (a, d) in enumerate([("walk", "E"), ("walk", "W"), ("idle", "S"), ("run", "E")]):
        y = DIRS.index(d) * CH
        for i in range(8):
            cell = out[a].crop((i * CW, y, (i + 1) * CW, y + CH)).resize((69, 73), Image.LANCZOS)
            nav.paste(cell, (i * 69, r * 73))
    put("lyra-canon-nav", nav, 69, 73, 4, lossless=True)
    json.dump(meta, open("src/content/canon-field.generated.json", "w"), indent=2)
    print({k: os.path.getsize("public" + v["src"]) for k, v in meta.items()})
