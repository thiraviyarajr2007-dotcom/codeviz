"""Compare the untouched reference and browser output. Requires Pillow, NumPy; optional scikit-image.
Usage: python compare.py --references path --actual path --output path
No resizing, cropping, masking, or alignment manipulation. Different extents are counted as mismatches.
"""
import argparse, json, pathlib
import numpy as np
from PIL import Image
try:
    from skimage.metrics import structural_similarity
except ImportError:
    structural_similarity = None

def compare(ref, actual, out, label):
    r=Image.open(ref).convert('RGB'); a=Image.open(actual).convert('RGB')
    w,h=max(r.width,a.width),max(r.height,a.height)
    rr=Image.new('RGB',(w,h),(255,255,255)); rr.paste(r,(0,0))
    aa=Image.new('RGB',(w,h),(255,255,255)); aa.paste(a,(0,0))
    mask=np.ones((h,w),dtype=bool); mask[:min(r.height,a.height),:min(r.width,a.width)]=False
    R=np.asarray(rr); A=np.asarray(aa)
    delta=np.abs(R.astype(np.int16)-A.astype(np.int16)).max(axis=2)
    delta[mask]=255
    heat=np.zeros((h,w,3),dtype=np.uint8); heat[:,:,0]=np.minimum(delta.astype(np.int16)*4,255).astype(np.uint8); heat[:,:,1]=np.where(delta>0,30,0)
    Image.fromarray(heat).save(out/f'{label}-diff.png')
    Image.blend(rr,aa,.5).save(out/f'{label}-overlay.png')
    side=Image.new('RGB',(r.width+a.width,max(r.height,a.height)),(235,235,235));side.paste(r,(0,0));side.paste(a,(r.width,0));side.save(out/f'{label}-side-by-side.png')
    same=r.size==a.size
    # SSIM is reported only on equal dimensions, never an artificially resized/padded match.
    # Convert to luminance to reduce memory on long full-page 4K images.
    ssim=float(structural_similarity(np.asarray(r.convert('L')),np.asarray(a.convert('L')),data_range=255)) if same and structural_similarity else None
    return {'id':label,'referenceSize':r.size,'actualSize':a.size,'dimensionsMatch':same,'exactPixelMatchPct':float(100*np.mean(delta==0)),'pixelsWithin10Pct':float(100*np.mean(delta<=10)),'meanMaxChannelError':float(delta.mean()),'ssimLuminance':ssim,'ssimNote':None if ssim is not None else 'SSIM unavailable or dimensions differ; do not claim an SSIM value.'}

def main():
    p=argparse.ArgumentParser();p.add_argument('--references',required=True,type=pathlib.Path);p.add_argument('--actual',required=True,type=pathlib.Path);p.add_argument('--output',required=True,type=pathlib.Path);args=p.parse_args();args.output.mkdir(parents=True,exist_ok=True)
    import os
    selected={item.strip() for item in os.environ.get('CV_SCREENS','').split(',') if item.strip()}
    targets=[t for t in json.loads(pathlib.Path(__file__).with_name('visual-targets.json').read_text()) if not selected or t['id'] in selected]
    if not targets: raise SystemExit('No matching visual targets')
    rows=[]
    for t in targets:
        ref=args.references/t['reference']; actual=args.actual/(t['id']+'.png')
        if not ref.is_file() or not actual.is_file(): rows.append({'id':t['id'],'blocker':'Missing reference or captured image'});continue
        rows.append(compare(ref,actual,args.output,t['id']))
    (args.output/'metrics.json').write_text(json.dumps(rows,indent=2)); print(json.dumps(rows,indent=2))
    if any('blocker' in r or not r.get('dimensionsMatch',False) or r.get('ssimLuminance') is None or r.get('ssimLuminance',0)<.98 for r in rows):raise SystemExit(1)
if __name__=='__main__':main()
