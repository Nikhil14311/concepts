import { useEffect } from "react";

const eventNames = [
  "offline",
  "online",
  "scroll",
  "load",
  "unload",
  "fullscreenchange",
  "orientationchange",
  "click",
  "mousemove",
  "mousedown",
  "mouseup",
];

const Offline = () => {
  const handleEvents = (name) => {
    // alert(eventNames[name]);
    console.log(eventNames[eventNames?.indexOf(name)]);
  };

  useEffect(() => {
    // window.addEventListener(event, handler, options)
    window.addEventListener("offline", handleEvents("offline"));
    window.addEventListener("online", handleEvents("online"));
    return () => window.removeEventListener("offline", handleEvents);
  }, []);

  return <div>Offline</div>;
};

export default Offline;

// load → Fires when the page is fully loaded (including images, scripts, etc.).
// beforeunload → Fires before the page is unloaded (can be used to show “Are you sure you want to leave?”).
// unload → Fires when the page is unloading (not commonly used anymore).
