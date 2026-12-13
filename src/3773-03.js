                a.el?.classList.contains("SyncLyricsScroller_root__amiLm")
                  ? (clearTimeout(a.yaLyricsWheelTimer), a.yaLyricsWheelTimer=setTimeout(()=>{
                      if (!a.destroyed && a.el?.isConnected) {
                        a.updateActiveIndex();
                        a.updateSlidesClasses();
                      }
                    },120))
                  : (a.updateActiveIndex(),a.updateSlidesClasses(),
                    ((!n && a.isBeginning) || (!d && a.isEnd)) && a.updateSlidesClasses()),
