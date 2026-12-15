import os, subprocess

S = '/home/hatch/workspace/marketing-ades/work60/states'
OUT = '/home/hatch/workspace/marketing-ades/work60/segments'
os.makedirs(OUT, exist_ok=True)
ENC = ['-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '16', '-pix_fmt', 'yuv420p',
       '-r', '60', '-threads', '2', '-an']

def run(name, args):
    path = f'{OUT}/{name}.mp4'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', *args, *ENC, path], check=True)
    print(name, os.path.getsize(path))

def pan(y0, y1, dur):
    e = f"if(lt(t/{dur}\\,0.5)\\,2*pow(t/{dur}\\,2)\\,1-pow(-2*t/{dur}+2\\,2)/2)"
    return f"crop=2880:2880:0:'{y0}+({y1}-{y0})*({e})',fps=60,trim=duration={dur},setpts=PTS-STARTPTS,setsar=1"

run('s0', ['-loop', '1', '-framerate', '60', '-i', f'{S}/hero-morning.jpg',
           '-vf', 'scale=2880:2880,fps=60,trim=duration=0.6,setpts=PTS-STARTPTS,setsar=1'])
# interpolate at 2160 to bound memory, then upscale to panel size
run('s1', ['-framerate', '12.5', '-i', f'{S}/slider-%02d.jpg',
           '-vf', 'scale=2160:2160,minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,scale=2880:2880,trim=duration=2.0,setpts=PTS-STARTPTS,setsar=1'])
for name, vf in [
    ('s2', pan(252, 2880, 2.2)),
    ('s3', 'crop=2880:2880:0:2880,fps=60,trim=duration=0.6,setpts=PTS-STARTPTS,setsar=1'),
    ('s4', pan(2880, 5036, 1.8)),
    ('s5', 'crop=2880:2880:0:5036,fps=60,trim=duration=0.5,setpts=PTS-STARTPTS,setsar=1'),
    ('s7', pan(5036, 8181, 2.2)),
    ('s8', 'crop=2880:2880:0:8181,fps=60,trim=duration=0.8,setpts=PTS-STARTPTS,setsar=1'),
]:
    run(name, ['-loop', '1', '-framerate', '60', '-i', '/home/hatch/workspace/marketing-ades/work60/fullpage.jpg', '-vf', vf])
run('s6', ['-loop', '1', '-framerate', '60', '-i', f'{S}/menu-order.jpg',
           '-vf', 'scale=2880:2880,fps=60,trim=duration=1.5,setpts=PTS-STARTPTS,setsar=1'])
run('s9', ['-framerate', '39', '-i', '/home/hatch/workspace/marketing-ades/work60/mobile/%04d.jpg',
           '-vf', 'scale=1200:2592,fps=60,trim=duration=3.0,setpts=PTS-STARTPTS,pad=2880:2880:(ow-iw)/2:(oh-ih)/2:color=0x1d130d,setsar=1'])

with open(f'{OUT}/list.txt', 'w') as f:
    for i in range(10):
        f.write(f"file '{OUT}/s{i}.mp4'\n")
print('segments done')
