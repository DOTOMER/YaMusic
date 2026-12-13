// Convert audio already obtained by the mod. This function performs no networking.
async function exportWaveAudio({ audio, folder, name, metadata, ffmpeg, format }) {
  const fs = require("node:fs/promises");
  const path = require("node:path");
  const { promisify } = require("node:util");
  const run = promisify(require("node:child_process").execFile);
  const codecs = {
    mp3:["libmp3lame","-b:a","320k"],flac:["flac"],wav:["pcm_s16le"],
    ogg:["libvorbis","-q:a","7"],opus:["libopus","-b:a","192k"]
  };
  if(typeof format!=="string" || !Object.hasOwn(codecs,format))format="mp3";
  const temporary = await fs.mkdtemp(path.join(folder, ".ym-audio-"));
  const source = path.join(temporary, "audio");
  const output = path.join(temporary, "track."+format);
  let basename = Array.from(name).slice(0, 180).join("").trim() || "Трек";
  while (Buffer.byteLength(basename) > 225) basename = Array.from(basename).slice(0, -1).join("");

  try {
    await fs.writeFile(source, Buffer.from(audio));
    const args = [
      "-nostdin", "-hide_banner", "-loglevel", "error", "-i", source,
      "-map", "0:a:0", "-c:a", ...codecs[format], "-map_metadata", "-1",
    ];
    const album = metadata.albums?.[0];
    const tags = {
      title: [metadata.title, metadata.version].filter(Boolean).join(" "),
      artist: metadata.artists?.map((artist) => artist.name).filter(Boolean).join(" / "),
      album: album?.title,
      date: album?.year,
      track: album?.trackPosition?.index,
    };
    for (const [key, value] of Object.entries(tags)) {
      if (value) args.push("-metadata", `${key}=${value}`);
    }
    const encode = extra => run(ffmpeg,[...args,...extra,"-y",output],{timeout:120000,windowsHide:true});
    let withArt=false;
    if(metadata.coverUri && ["flac","mp3"].includes(format)){
      try{
        const cover=path.join(temporary,"cover.jpg");
        const response=await axios.get("https://"+metadata.coverUri.replaceAll("%%","400x400"),{responseType:"arraybuffer",timeout:10000});
        await fs.writeFile(cover,response.data);
        args.splice(args.indexOf(source)+1,0,"-i",cover);
        try{
          await encode(["-map","1:v:0","-c:v","mjpeg","-disposition:v:0","attached_pic"]);
          withArt=true;
        }finally{args.splice(args.indexOf(source)+1,2)}
      }catch{ /* Artwork is optional. */ }
    }
    if(!withArt)await encode(["-vn"]);

    for (let attempt = 1; attempt <= 1000; attempt++) {
      const suffix = attempt === 1 ? "" : ` (${attempt})`;
      const destination = path.join(folder, `${basename}${suffix}.${format}`);
      try {
        await fs.link(output, destination);
        return destination;
      } catch (error) {
        if (error.code !== "EEXIST") throw error;
      }
    }
    throw new Error("Слишком много файлов с таким названием.");
  } finally {
    await fs.rm(temporary, { recursive: true, force: true });
  }
}

