export const loadScript = (id: string, url: string, checkGlobal: () => boolean): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }

    if (checkGlobal()) {
      resolve(true);
      return;
    }

    let script = document.getElementById(id) as HTMLScriptElement;
    if (!script) {
      script = document.createElement("script");
      script.src = url;
      script.id = id;
      script.async = true;
      document.head.appendChild(script);
    }

    const handleLoad = () => {
      if (checkGlobal()) {
        resolve(true);
      } else {
        let attempts = 0;
        const interval = setInterval(() => {
          attempts++;
          if (checkGlobal()) {
            clearInterval(interval);
            resolve(true);
          } else if (attempts > 50) {
            clearInterval(interval);
            reject(new Error(`Global object not found after script load for ${id}`));
          }
        }, 100);
      }
    };

    const rState = (script as any).readyState;
    if (rState === "loaded" || rState === "complete") {
      handleLoad();
    } else {
      script.addEventListener("load", handleLoad);
      script.addEventListener("error", reject);
    }
  });
};
