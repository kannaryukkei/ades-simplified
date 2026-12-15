import os, subprocess

W = '/home/hatch/workspace/marketing-ades/work60'
M = f'{W}/mobile-equal'
OUT = f'{W}/segments-mobile'
os.makedirs(OUT, exist_ok=True)
ENC = ['-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '16', '-pix_fmt', 'yuv420p',
       '-r', '60', '-threads', '2', '-an']
PAD = 'scale=1200:2592,pad=2880:2880:(ow-iw)/2:(oh-ih)/2:color=0x1d130d,setsar=1'

def run(name, args):
    path = f'{OUT}/{name}.mp4'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', *args, *ENC, path], check=True)
    print(name, os.path.getsize(path))

def pan(y0, y1, dur):
    e = f"if(lt(t/{dur}\\,0.5)\\,2*pow(t/{dur}\\,2)\\,1-pow(-2*t/{dur}+2\\,2)/2)"
    return f"crop=1170:2532:0:'{y0}+({y1}-{y0})*({e})',fps=60,trim=duration={dur},setpts=PTS-STARTPTS,{PAD}"

run('m0', ['-loop', '1', '-framerate', '60', '-i', f'{M}/hero.jpg',
           '-vf', f'fps=60,trim=duration=0.6,setpts=PTS-STARTPTS,{PAD}'])
run('m1', ['-framerate', '11.67', '-i', f'{M}/slider-%02d.jpg',
           '-vf', f'minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,trim=duration=1.8,setpts=PTS-STARTPTS,{PAD}'])
for name, vf in [
    ('m2', pan(420, 3075, 1.8)),
    ('m3', f'crop=1170:2532:0:3075,fps=60,trim=duration=0.6,setpts=PTS-STARTPTS,{PAD}'),
    ('m4', pan(3075, 7506, 1.8)),
    ('m7', pan(7506, 16983, 2.4)),
    ('m8', f'crop=1170:2532:0:16983,fps=60,trim=duration=0.8,setpts=PTS-STARTPTS,{PAD}'),
]:
    run(name, ['-loop', '1', '-framerate', '60', '-i', f'{M}/fullpage.jpg', '-vf', vf])
run('m5', ['-loop', '1', '-framerate', '60', '-i', f'{M}/menu.jpg',
           '-vf', f'fps=60,trim=duration=0.5,setpts=PTS-STARTPTS,{PAD}'])
run('m6', ['-loop', '1', '-framerate', '60', '-i', f'{M}/menu-order.jpg',
           '-vf', f'fps=60,trim=duration=1.5,setpts=PTS-STARTPTS,{PAD}'])

with open(f'{W}/segments-all.txt', 'w') as f:
    for i in range(9):
        f.write(f"file '{W}/segments/s{i}.mp4'\n")
    for i in range(9):
        f.write(f"file '{OUT}/m{i}.mp4'\n")
print('mobile segments done')
