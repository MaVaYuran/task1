
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

var e = [],
  t = [];
function n(n, r) {
  if (n && "undefined" != typeof document) {
    var a,
      s = !0 === r.prepend ? "prepend" : "append",
      d = !0 === r.singleTag,
      i = "string" == typeof r.container ? document.querySelector(r.container) : document.getElementsByTagName("head")[0];
    if (d) {
      var u = e.indexOf(i);
      -1 === u && (u = e.push(i) - 1, t[u] = {}), a = t[u] && t[u][s] ? t[u][s] : t[u][s] = c();
    } else a = c();
    65279 === n.charCodeAt(0) && (n = n.substring(1)), a.styleSheet ? a.styleSheet.cssText += n : a.appendChild(document.createTextNode(n));
  }
  function c() {
    var e = document.createElement("style");
    if (e.setAttribute("type", "text/css"), r.attributes) for (var t = Object.keys(r.attributes), n = 0; n < t.length; n++) e.setAttribute(t[n], r.attributes[t[n]]);
    var a = "prepend" === s ? "afterbegin" : "beforeend";
    return i.insertAdjacentElement(a, e), e;
  }
}

var css = "* {\r\n  box-sizing: border-box;\r\n  padding: 0;\r\n  margin: 0;\r\n}\r\nbody {\r\n  background-color: rgb(241, 247, 162);\r\n}\r\n\r\nh1 {\r\n  color: rgb(4, 237, 225);\r\n  text-shadow: 1px 2px 2px rgb(3, 164, 156);\r\n  text-align: center;\r\n  margin-top: 50px;\r\n}\r\nimg {\r\n  display: block;\r\n  margin: 80px auto;\r\n  width: 400px;\r\n}\r\n";
n(css,{});

var img = "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='-11.5 -10.23174 23 20.46348'%3e %3ctitle%3eReact Logo%3c/title%3e %3ccircle cx='0' cy='0' r='2.05' fill='%2361dafb'/%3e %3cg stroke='%2361dafb' stroke-width='1' fill='none'%3e %3cellipse rx='11' ry='4.2'/%3e %3cellipse rx='11' ry='4.2' transform='rotate(60)'/%3e %3cellipse rx='11' ry='4.2' transform='rotate(120)'/%3e %3c/g%3e%3c/svg%3e";

console.log('Hello World!');
const title = document.createElement('h1');
title.textContent = 'I love JavaScript';
const title2 = document.createElement('h1');
title2.textContent = '& React';
const image = document.createElement('img');
image.src = img;
document.body.append(title, image, title2);
