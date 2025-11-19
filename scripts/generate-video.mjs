import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import ffmpegPath from "ffmpeg-static";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const publicDir = path.join(projectRoot, "public");
const outputPath = path.join(publicDir, "careersure-ad.mp4");
const assPath = path.join(publicDir, "careersure-ad.ass");

const filterGraph =
  "format=rgba, drawbox=x=0:y=0:w=iw:h=ih:color=0x071f3d:t=fill, " +
  "drawbox=x=0:y=0:w=iw:h=ih:color=0x0a2551@0.55:t=fill, " +
  "drawbox=x=0.1*iw*sin(t*0.6):y=0.08*ih*cos(t*0.4):w=iw:h=ih:color=0x1b6bff@0.07:t=fill, " +
  "drawbox=x=-0.16*iw*cos(t*0.5):y=-0.2*ih*sin(t*0.7):w=1.2*iw:h=1.2*ih:color=0x15d0f3@0.05:t=fill, " +
  `subtitles='${assPath}'`;

const assContent = `
[Script Info]
Title: Careersure SSC GD Ad
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
Timer: 100.0000
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Intro,DejaVu Sans,68,&H00E4FCFF,&H000000FF,&H64000000,&H64000000,-1,0,0,0,100,100,0,0,1,4,12,8,192,192,80,1
Style: Title,DejaVu Sans,92,&H00FFFFFF,&H000000FF,&H64000000,&H64000000,-1,0,0,0,100,100,0,0,1,5,16,2,192,192,120,1
Style: Subtitle,DejaVu Sans,54,&H00B7F3FF,&H000000FF,&H3C000000,&H3C000000,0,0,0,0,100,100,0,0,1,4,10,2,160,160,100,1
Style: FeatureHeading,DejaVu Sans,72,&H0074FFDA,&H000000FF,&H4B000000,&H4B000000,-1,0,0,0,100,100,0,0,1,4,12,2,120,120,160,1
Style: FeatureBody,DejaVu Sans,46,&H00FFFFFF,&H000000FF,&H32000000,&H32000000,0,0,0,0,100,100,0,0,1,4,10,2,120,120,120,1
Style: Stats,DejaVu Sans,58,&H007FF7FF,&H000000FF,&H3C000000,&H3C000000,-1,0,0,0,100,100,0,0,1,4,10,2,160,160,160,1
Style: CTA,DejaVu Sans,68,&H00FFF6D7,&H000000FF,&H32000000,&H32000000,-1,0,0,0,100,100,0,0,1,4,14,2,160,160,120,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:00:00.00,0:00:04.00,Intro,,0,0,0,,{\\fad(200,200)\\pos(960,210)}CAREERSURE PRESENTS
Dialogue: 0,0:00:01.20,0:00:06.20,Title,,0,0,0,,{\\fad(200,300)\\pos(960,400)}SSC GD EXAM PREP BOOTCAMP
Dialogue: 0,0:00:01.80,0:00:07.20,Subtitle,,0,0,0,,{\\fad(200,300)\\pos(960,520)}Intense 90-day pathway to your dream uniform
Dialogue: 0,0:00:06.20,0:00:11.80,FeatureHeading,,0,0,0,,{\\fad(200,300)\\pos(420,260)}LIVE BILINGUAL CLASSES
Dialogue: 0,0:00:06.60,0:00:12.20,FeatureBody,,0,0,0,,{\\fad(200,300)\\pos(420,350)}Daily doubt support \\N Hindi \\& English faculties
Dialogue: 0,0:00:09.20,0:00:15.60,FeatureHeading,,0,0,0,,{\\fad(200,300)\\pos(420,560)}PERSONAL MENTOR LOOP
Dialogue: 0,0:00:09.60,0:00:16.20,FeatureBody,,0,0,0,,{\\fad(200,300)\\pos(420,650)}Weekly performance clinics \\N 1\\:1 progress tracking
Dialogue: 0,0:00:14.20,0:00:21.40,Stats,,0,0,0,,{\\fad(200,300)\\pos(960,260)}92\\% of our learners cleared SSC GD 2024
Dialogue: 0,0:00:14.80,0:00:22.00,FeatureBody,,0,0,0,,{\\fad(200,300)\\pos(960,360)}Mock drills + Physical readiness + CBT mastery
Dialogue: 0,0:00:18.40,0:00:25.20,CTA,,0,0,0,,{\\fad(200,300)\\pos(960,540)}Enroll now for the March 2025 Cohort
Dialogue: 0,0:00:20.40,0:00:28.00,Title,,0,0,0,,{\\fad(200,400)\\pos(960,680)}CAREERSURE.COM/SSC-GD
`.trim();

async function ensurePublicDir() {
  await mkdir(publicDir, { recursive: true });
}

async function writeAssFile() {
  await writeFile(assPath, assContent, "utf8");
}

async function generateVideo() {
  if (!ffmpegPath) {
    throw new Error("ffmpeg binary not found. Install ffmpeg-static dependency.");
  }

  await ensurePublicDir();
  await writeAssFile();

  await new Promise((resolve, reject) => {
    const ffmpeg = spawn(
      ffmpegPath,
      [
        "-y",
        "-f",
        "lavfi",
        "-i",
        "color=c=0x041b32:size=1920x1080:rate=30:duration=28",
        "-vf",
        filterGraph,
        "-c:v",
        "libx264",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        outputPath,
      ],
      { stdio: "inherit" },
    );

    ffmpeg.on("error", reject);
    ffmpeg.on("close", (code) => {
      if (code === 0) {
        resolve(null);
      } else {
        reject(new Error(`ffmpeg exited with code ${code}`));
      }
    });
  });
}

generateVideo()
  .then(() => {
    console.log(`Video created at ${outputPath}`);
  })
  .catch((error) => {
    console.error("Failed to generate video", error);
    process.exitCode = 1;
  });

