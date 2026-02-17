/*Dragon vietlong.org 250919 013333*/
var ENV = "local",
    progressInterval = 0,
    loadScript = function(e, n) {
        var t = 0,
            o = function() {
                loadSingleScript(e[t], function() {
                    t++, progressInterval > 0 && clearInterval(progressInterval), FBInstant.setLoadingProgress(t / e.length * 50), t >= e.length ? n() : o()
                })
            };
        o()
    },
    loadSingleScript = function(e, n) {
        var t = document.createElement("script");
        t.async = !1, t.src = e, t.addEventListener("load", function() {
            t.parentNode.removeChild(t), t.removeEventListener("load", arguments.callee, !1), n()
        }, !1), document.body.appendChild(t)
    },
    startLoad = function() {
        var e = new XMLHttpRequest;
        e.open("GET", "/apps/game/merge/resource/manifest.json?v=1", !0), e.addEventListener("load", function() {
            var n = JSON.parse(e.response),
                t = n.initial.concat(n.game);
            loadScript(t, function() {
                egret.runEgret({
                    renderMode: "webgl",
                    audioType: 2,
                    calculateCanvasScaleFactor: function(e) {
                        var n = e.backingStorePixelRatio || e.webkitBackingStorePixelRatio || e.mozBackingStorePixelRatio || e.msBackingStorePixelRatio || e.oBackingStorePixelRatio || e.backingStorePixelRatio || 1;
                        return (window.devicePixelRatio || 1) / n
                    }
                })
            })
        }), e.send(null)
    };
console.log = function() {}, console.info = function() {};
let progress = 0,
    maxProgress = 40;
progressInterval = setInterval(function() {
    FBInstant.setLoadingProgress(progress), progress < maxProgress && (progress += 1)
}, 200), FBInstant.logEvent("loadingStart"), startLoad();