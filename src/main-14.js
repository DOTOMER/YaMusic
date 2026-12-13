
        if (options?.format) {
          const outputPath = await exportWaveAudio({
            audio: decryptedData, folder: saveFolder, name: trackFileName,
            metadata: trackMeta, ffmpeg: pathToFfmpeg, format: options.format,
          });
          return { ok: true, path: outputPath };
        }
