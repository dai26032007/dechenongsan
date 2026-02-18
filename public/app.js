/*Dragon vietlong.org 250919 013333*/
var ENV = "local",
    progressInterval = 0,
    loadScript = function (e, n) {
        var t = 0,
            o = function () {
                loadSingleScript(e[t], function () {
                    t++;
                    progressInterval > 0 && clearInterval(progressInterval);

                    // Thay FBInstant.setLoadingProgress bằng log nội bộ
                    if (window.__loadingProgress) {
                        window.__loadingProgress((t / e.length) * 50);
                    }

                    t >= e.length ? n() : o();
                });
            };
        o();
    },

    loadSingleScript = function (e, n) {
        var t = document.createElement("script");
        t.async = false;
        t.src = e;
        t.addEventListener(
            "load",
            function () {
                t.parentNode.removeChild(t);
                t.removeEventListener("load", arguments.callee, false);
                n();
            },
            false
        );
        document.body.appendChild(t);
    },

    startLoad = function () {
        var e = new XMLHttpRequest();
        e.open("GET", "/game/manifest.json", true);
        e.addEventListener("load", function () {
            var n = JSON.parse(e.response),
                t = n.initial.concat(n.game);
            loadScript(t, function () {
                egret.runEgret({
                    renderMode: "webgl",
                    audioType: 2,
                    calculateCanvasScaleFactor: function (e) {
                        var n =
                            e.backingStorePixelRatio ||
                            e.webkitBackingStorePixelRatio ||
                            e.mozBackingStorePixelRatio ||
                            e.msBackingStorePixelRatio ||
                            e.oBackingStorePixelRatio ||
                            e.backingStorePixelRatio ||
                            1;
                        return (window.devicePixelRatio || 1) / n;
                    },
                });
            });
        });
        e.send(null);
    };

// Tắt log console giống bản gốc
console.log = function () {};
console.info = function () {};

// Progress nội bộ (không còn FBInstant)
let progress = 0,
    maxProgress = 40;

progressInterval = setInterval(function () {
    if (window.__loadingProgress) {
        window.__loadingProgress(progress);
    }
    progress < maxProgress && (progress += 1);
}, 200);

// Bỏ FBInstant.logEvent
startLoad();
