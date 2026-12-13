        if(!playerState)return;
        const key=JSON.stringify([playerState.enabled,playerState.showModButton,playerState.data?.isPlaying,playerState.data?.trackMeta?.id]);
        if(key===lastKey && lastActivityChanged+ACTIVITY_COOLDOWN>Date.now())return;
        lastKey=key;
        lastActivityChanged=Date.now();
