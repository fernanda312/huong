window.HUONG_IMG=window.HUONG_IMG||{};
(function(){function fix(img){var s=img.getAttribute("src")||"";if(s.indexOf("img:")===0){var k=s.slice(4);if(window.HUONG_IMG[k])img.src=window.HUONG_IMG[k];}}
function all(){document.querySelectorAll("img").forEach(fix);}
new MutationObserver(all).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["src"]});
document.addEventListener("DOMContentLoaded",all);all();})();
