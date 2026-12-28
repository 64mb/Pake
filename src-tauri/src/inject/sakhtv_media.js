// the Sakh.TV player keeps appending to detached [ManagedMediaSource] buffers after a seek
// let the player choose its standard [MediaSource] path when available
if (location.origin === "https://sakhtv.ru" && typeof MediaSource === "function") {
  Reflect.deleteProperty(window, "ManagedMediaSource");
}
