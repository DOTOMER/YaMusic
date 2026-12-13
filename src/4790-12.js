          const queue=i.type===eF;
          const [ready,warm]=(0,u.useState)(false);
          (0,u.useEffect)(()=>{
            if(!queue||ready)return;
            if(t){warm(true);return}
            let job;
            const timer=setTimeout(()=>{job=requestIdleCallback(()=>warm(true),{timeout:900})},520);
            return ()=>{clearTimeout(timer);if(job!=null)cancelIdleCallback(job)};
          },[queue,t,ready]);
          if(queue)return (t||ready)?(0,s.jsx)("div",{
            ref:n,className:th().additionalContent,
            "data-ya-queue":t?"open":"closed",
            "aria-hidden":!t,inert:!t,children:i
          }):null;
