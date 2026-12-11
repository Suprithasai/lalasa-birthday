import os
import subprocess
import imageio_ffmpeg

ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
print("Using ffmpeg:", ffmpeg_exe)

asserts_dir = os.path.abspath("asserts")
print("Asserts dir:", asserts_dir)

# The 8 videos in chronological order
video_filenames = [
    "lalasa secen 1.mp4",
    "lalasa secen 2.mp4",
    "lalasa secen3.mp4",
    "lalasa secen 4.mp4",
    "lalasa secen 5.mp4",
    "lalasa secen 6.mp4",
    "lalasa secen 7.mp4",
    "lalasa final secen.mp4"
]

files = [os.path.join(asserts_dir, fn) for fn in video_filenames]
for f in files:
    if not os.path.exists(f):
        print("Missing file:", f)
    else:
        print("Found file:", f, "Size:", os.path.getsize(f))

# Let's write concat list file
concat_txt = os.path.join(asserts_dir, "concat_list.txt")
with open(concat_txt, "w", encoding="utf-8") as out:
    for f in files:
        escaped = f.replace("\\", "/").replace("'", "'\\''")
        out.write(f"file '{escaped}'\n")

output_mp4 = os.path.join(asserts_dir, "lalasa_friendship_movie.mp4")
print("Target output:", output_mp4)

# Re-encode to ensure consistent 1080p / 720p, 30fps, audio AAC so that seamless playback works perfectly on all browsers
# First test with concat demuxer re-encoding
cmd = [
    ffmpeg_exe,
    "-y",
    "-f", "concat",
    "-safe", "0",
    "-i", concat_txt,
    "-c:v", "libx264",
    "-preset", "fast",
    "-crf", "20",
    "-pix_fmt", "yuv420p",
    "-c:a", "aac",
    "-b:a", "192k",
    "-movflags", "+faststart",
    output_mp4
]

print("Running command:", " ".join(cmd))
res = subprocess.run(cmd, capture_output=True, text=True)
print("Return code:", res.returncode)
if res.returncode != 0:
    print("Stderr:", res.stderr[-1000:])
else:
    print("Success! Output size:", os.path.getsize(output_mp4))
