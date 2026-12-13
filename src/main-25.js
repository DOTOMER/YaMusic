        const response=await client.user.setActivity(rpcRequest);
        const buttons=response?.buttons;
        status=!playerState.showModButton?"track":Array.isArray(buttons)?
          (buttons.some(x=>(x?.label??x)==="YaMusic")?"confirmed":"missing"):"sent";
