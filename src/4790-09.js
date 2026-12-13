              if (!d || !Number.isFinite(e) || e < 0 || t.defaultPrevented) return;
              if (t.type === "keydown") {
                if (t.key !== "Enter" && t.key !== " ") return;
                t.preventDefault();
                t.stopPropagation();
                if (t.repeat) return;
              } else {
                if (m.allowClick === false) return;
                t.stopPropagation();
              }
              const next = e + 0.01;
              o(next);
              d.setProgress(next).catch(() => o(r));
