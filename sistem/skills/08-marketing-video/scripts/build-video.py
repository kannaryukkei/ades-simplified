# Example deterministic edit. Adapt segment names/durations and paths to the
# captured states. Requires ffmpeg with libx264.
import os
import subprocess

states = os.environ.get('STATES_DIR', '/tmp/ades-video/states')
overlay = os.environ.get('OVERLAY', '/tmp/ades-video/overlay.png')
feature_prefix = os.environ.get('FEATURE_PREFIX', '/tmp/ades-video/feature-')
output = os.environ.get('OUTPUT', 'ades-marketing-video.mp4')
segments = [
    ('still', f'{states}/hero-morning.jpg', 1.6),
    ('seq', f'{states}/slider-%02d.jpg', 1.8),
    ('still', f'{states}/hero-afternoon.jpg', 0.8),
    ('still', f'{states}/roast.jpg', 2.2),
    ('still', f'{states}/menu.jpg', 1.8),
    ('still', f'{states}/menu-order.jpg', 1.8),
    ('still', f'{states}/room.jpg', 2.2),
    ('still', f'{states}/location.jpg', 1.8),
    ('still', f'{states}/hero-afternoon.jpg', 1.0),
    ('seq', f'{states}/return-%02d.jpg', 1.4),
    ('still', f'{states}/hero-morning.jpg', 1.2),
]

cmd = ['ffmpeg', '-y', '-v', 'error', '-stats']
for kind, path, duration in segments:
    if kind == 'seq':
        count = 25 if 'slider' in path else 17
        cmd += ['-framerate', str(count / duration), '-i', path]
    else:
        cmd += ['-i', path]
cmd += ['-loop', '1', '-framerate', '30', '-i', overlay]
for i in range(1, 6):
    cmd += ['-loop', '1', '-framerate', '30', '-i', f'{feature_prefix}{i}.png']
cmd += ['-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000']

filters = []
for i, (kind, path, duration) in enumerate(segments):
    frames = round(duration * 30)
    if kind == 'still':
        direction = 1 if i % 2 == 0 else -1
        start_zoom = 1.0 if direction > 0 else 1.035
        filters.append(
            f"[{i}:v]scale=3240:3240:flags=lanczos,"
            f"zoompan=z='{start_zoom}+{direction}*0.035*on/{frames}':"
            f"x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s=2160x2160:fps=30,"
            f"setpts=PTS-STARTPTS[seg{i}]"
        )
    else:
        filters.append(
            f"[{i}:v]scale=2160:2160:flags=lanczos,fps=30,trim=duration={duration},"
            f"setpts=PTS-STARTPTS[seg{i}]"
        )

current = 'seg0'
elapsed = segments[0][2]
for i in range(1, len(segments)):
    fade = 0.15 if segments[i][0] == 'seq' or segments[i-1][0] == 'seq' else 0.35
    offset = elapsed - fade
    out = f'xf{i}'
    filters.append(f"[{current}][seg{i}]xfade=transition=fade:duration={fade}:offset={offset:.3f}[{out}]")
    elapsed = offset + segments[i][2]
    current = out

filters.append(f"[{current}]pad=2160:3840:0:580:color=0x1d130d[base]")
filters.append("[11:v]format=rgba[ov];[base][ov]overlay=0:0[v0]")
feature_times = [(0, 3.45), (3.7, 5.35), (5.6, 8.25), (8.5, 11.55), (11.8, None)]
for i, (start, end) in enumerate(feature_times, 1):
    fade_out = f",fade=t=out:st={end}:d=0.25:alpha=1" if end else ''
    filters.append(
        f"[{11+i}:v]format=rgba,fade=t=in:st={start}:d=0.25:alpha=1{fade_out}[f{i}];"
        f"[v{i-1}][f{i}]overlay=0:438[v{i}]"
    )
filters.append('[v5]format=yuv420p[v]')

cmd += [
    '-filter_complex', ';'.join(filters),
    '-map', '[v]', '-map', '17:a', '-t', f'{elapsed:.3f}',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-r', '30',
    '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart',
    output,
]
print('duration', elapsed)
subprocess.run(cmd, check=True)
