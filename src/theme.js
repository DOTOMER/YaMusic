            const saved = e.get(eb.c.Theme);
            let manual;
            try { manual = localStorage.getItem(explicitKey); } catch {}
            if (saved === sZ && manual === sZ) return null;
            if (Object.values(sW.S).includes(saved)) {
              store(saved);
              return saved;
            }
            if (!saved && manual === sZ) return null;
            const initial = !saved && manual === sW.S.Light ? sW.S.Light : sW.S.Dark;
            store(initial);
            return initial;
