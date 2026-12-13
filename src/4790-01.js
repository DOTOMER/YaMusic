        const folded = (0, r.useRef)(false);
        const foldAtEnd = (status) => {
          if (status === d.MT.PLAYING) folded.current = false;
          if (status !== d.MT.ENDED || folded.current || c.isAdvertShown || !s.modal.isOpened) return;
          folded.current = true;
          t();
        };
