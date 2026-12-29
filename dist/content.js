(()=>{var it=Object.create;var{getPrototypeOf:nt,defineProperty:Ie,getOwnPropertyNames:at}=Object;var De=Object.prototype.hasOwnProperty;function st(e){return this[e]}var ot,lt,ct=(e,t,r)=>{var s=e!=null&&typeof e==="object";if(s){var i=t?ot??=new WeakMap:lt??=new WeakMap,n=i.get(e);if(n)return n}r=e!=null?it(nt(e)):{};let o=t||!e||!e.__esModule||!De.call(e,"default")?Ie(r,"default",{value:e,enumerable:!0}):r;if(e&&typeof e==="object"||typeof e==="function"){for(let h of at(e))if(!De.call(o,h))Ie(o,h,{get:st.bind(e,h),enumerable:!0})}if(s)i.set(e,o);return o};var dt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var $e=dt(function(Ht,ke){function Xe(e,t){if(t&&t.documentElement)e=t,t=arguments[2];else if(!e||!e.documentElement)throw Error("First argument to Readability constructor should be a document object.");if(t=t||{},this._doc=e,this._docJSDOMParser=this._doc.firstChild.__JSDOMParser__,this._articleTitle=null,this._articleByline=null,this._articleDir=null,this._articleSiteName=null,this._attempts=[],this._metadata={},this._debug=!!t.debug,this._maxElemsToParse=t.maxElemsToParse||this.DEFAULT_MAX_ELEMS_TO_PARSE,this._nbTopCandidates=t.nbTopCandidates||this.DEFAULT_N_TOP_CANDIDATES,this._charThreshold=t.charThreshold||this.DEFAULT_CHAR_THRESHOLD,this._classesToPreserve=this.CLASSES_TO_PRESERVE.concat(t.classesToPreserve||[]),this._keepClasses=!!t.keepClasses,this._serializer=t.serializer||function(r){return r.innerHTML},this._disableJSONLD=!!t.disableJSONLD,this._allowedVideoRegex=t.allowedVideoRegex||this.REGEXPS.videos,this._linkDensityModifier=t.linkDensityModifier||0,this._flags=this.FLAG_STRIP_UNLIKELYS|this.FLAG_WEIGHT_CLASSES|this.FLAG_CLEAN_CONDITIONALLY,this._debug){let r=function(s){if(s.nodeType==s.TEXT_NODE)return`${s.nodeName} ("${s.textContent}")`;let i=Array.from(s.attributes||[],function(n){return`${n.name}="${n.value}"`}).join(" ");return`<${s.localName} ${i}>`};this.log=function(){if(typeof console<"u"){let i=Array.from(arguments,(n)=>{if(n&&n.nodeType==this.ELEMENT_NODE)return r(n);return n});i.unshift("Reader: (Readability)"),console.log(...i)}else if(typeof dump<"u"){var s=Array.prototype.map.call(arguments,function(i){return i&&i.nodeName?r(i):i}).join(" ");dump("Reader: (Readability) "+s+`
`)}}}else this.log=function(){}}Xe.prototype={FLAG_STRIP_UNLIKELYS:1,FLAG_WEIGHT_CLASSES:2,FLAG_CLEAN_CONDITIONALLY:4,ELEMENT_NODE:1,TEXT_NODE:3,DEFAULT_MAX_ELEMS_TO_PARSE:0,DEFAULT_N_TOP_CANDIDATES:5,DEFAULT_TAGS_TO_SCORE:"section,h2,h3,h4,h5,h6,p,td,pre".toUpperCase().split(","),DEFAULT_CHAR_THRESHOLD:500,REGEXPS:{unlikelyCandidates:/-ad-|ai2html|banner|breadcrumbs|combx|comment|community|cover-wrap|disqus|extra|footer|gdpr|header|legends|menu|related|remark|replies|rss|shoutbox|sidebar|skyscraper|social|sponsor|supplemental|ad-break|agegate|pagination|pager|popup|yom-remote/i,okMaybeItsACandidate:/and|article|body|column|content|main|shadow/i,positive:/article|body|content|entry|hentry|h-entry|main|page|pagination|post|text|blog|story/i,negative:/-ad-|hidden|^hid$| hid$| hid |^hid |banner|combx|comment|com-|contact|footer|gdpr|masthead|media|meta|outbrain|promo|related|scroll|share|shoutbox|sidebar|skyscraper|sponsor|shopping|tags|widget/i,extraneous:/print|archive|comment|discuss|e[\-]?mail|share|reply|all|login|sign|single|utility/i,byline:/byline|author|dateline|writtenby|p-author/i,replaceFonts:/<(\/?)font[^>]*>/gi,normalize:/\s{2,}/g,videos:/\/\/(www\.)?((dailymotion|youtube|youtube-nocookie|player\.vimeo|v\.qq)\.com|(archive|upload\.wikimedia)\.org|player\.twitch\.tv)/i,shareElements:/(\b|_)(share|sharedaddy)(\b|_)/i,nextLink:/(next|weiter|continue|>([^\|]|$)|»([^\|]|$))/i,prevLink:/(prev|earl|old|new|<|«)/i,tokenize:/\W+/g,whitespace:/^\s*$/,hasContent:/\S$/,hashUrl:/^#.+/,srcsetUrl:/(\S+)(\s+[\d.]+[xw])?(\s*(?:,|$))/g,b64DataUrl:/^data:\s*([^\s;,]+)\s*;\s*base64\s*,/i,commas:/\u002C|\u060C|\uFE50|\uFE10|\uFE11|\u2E41|\u2E34|\u2E32|\uFF0C/g,jsonLdArticleTypes:/^Article|AdvertiserContentArticle|NewsArticle|AnalysisNewsArticle|AskPublicNewsArticle|BackgroundNewsArticle|OpinionNewsArticle|ReportageNewsArticle|ReviewNewsArticle|Report|SatiricalArticle|ScholarlyArticle|MedicalScholarlyArticle|SocialMediaPosting|BlogPosting|LiveBlogPosting|DiscussionForumPosting|TechArticle|APIReference$/,adWords:/^(ad(vertising|vertisement)?|pub(licité)?|werb(ung)?|广告|Реклама|Anuncio)$/iu,loadingWords:/^((loading|正在加载|Загрузка|chargement|cargando)(…|\.\.\.)?)$/iu},UNLIKELY_ROLES:["menu","menubar","complementary","navigation","alert","alertdialog","dialog"],DIV_TO_P_ELEMS:new Set(["BLOCKQUOTE","DL","DIV","IMG","OL","P","PRE","TABLE","UL"]),ALTER_TO_DIV_EXCEPTIONS:["DIV","ARTICLE","SECTION","P","OL","UL"],PRESENTATIONAL_ATTRIBUTES:["align","background","bgcolor","border","cellpadding","cellspacing","frame","hspace","rules","style","valign","vspace"],DEPRECATED_SIZE_ATTRIBUTE_ELEMS:["TABLE","TH","TD","HR","PRE"],PHRASING_ELEMS:["ABBR","AUDIO","B","BDO","BR","BUTTON","CITE","CODE","DATA","DATALIST","DFN","EM","EMBED","I","IMG","INPUT","KBD","LABEL","MARK","MATH","METER","NOSCRIPT","OBJECT","OUTPUT","PROGRESS","Q","RUBY","SAMP","SCRIPT","SELECT","SMALL","SPAN","STRONG","SUB","SUP","TEXTAREA","TIME","VAR","WBR"],CLASSES_TO_PRESERVE:["page"],HTML_ESCAPE_MAP:{lt:"<",gt:">",amp:"&",quot:'"',apos:"'"},_postProcessContent(e){if(this._fixRelativeUris(e),this._simplifyNestedElements(e),!this._keepClasses)this._cleanClasses(e)},_removeNodes(e,t){if(this._docJSDOMParser&&e._isLiveNodeList)throw Error("Do not pass live node lists to _removeNodes");for(var r=e.length-1;r>=0;r--){var s=e[r],i=s.parentNode;if(i){if(!t||t.call(this,s,r,e))i.removeChild(s)}}},_replaceNodeTags(e,t){if(this._docJSDOMParser&&e._isLiveNodeList)throw Error("Do not pass live node lists to _replaceNodeTags");for(let r of e)this._setNodeTag(r,t)},_forEachNode(e,t){Array.prototype.forEach.call(e,t,this)},_findNode(e,t){return Array.prototype.find.call(e,t,this)},_someNode(e,t){return Array.prototype.some.call(e,t,this)},_everyNode(e,t){return Array.prototype.every.call(e,t,this)},_getAllNodesWithTag(e,t){if(e.querySelectorAll)return e.querySelectorAll(t.join(","));return[].concat.apply([],t.map(function(r){var s=e.getElementsByTagName(r);return Array.isArray(s)?s:Array.from(s)}))},_cleanClasses(e){var t=this._classesToPreserve,r=(e.getAttribute("class")||"").split(/\s+/).filter((s)=>t.includes(s)).join(" ");if(r)e.setAttribute("class",r);else e.removeAttribute("class");for(e=e.firstElementChild;e;e=e.nextElementSibling)this._cleanClasses(e)},_isUrl(e){try{return new URL(e),!0}catch{return!1}},_fixRelativeUris(e){var t=this._doc.baseURI,r=this._doc.documentURI;function s(o){if(t==r&&o.charAt(0)=="#")return o;try{return new URL(o,t).href}catch(h){}return o}var i=this._getAllNodesWithTag(e,["a"]);this._forEachNode(i,function(o){var h=o.getAttribute("href");if(h)if(h.indexOf("javascript:")===0)if(o.childNodes.length===1&&o.childNodes[0].nodeType===this.TEXT_NODE){var p=this._doc.createTextNode(o.textContent);o.parentNode.replaceChild(p,o)}else{var d=this._doc.createElement("span");while(o.firstChild)d.appendChild(o.firstChild);o.parentNode.replaceChild(d,o)}else o.setAttribute("href",s(h))});var n=this._getAllNodesWithTag(e,["img","picture","figure","video","audio","source"]);this._forEachNode(n,function(o){var h=o.getAttribute("src"),p=o.getAttribute("poster"),d=o.getAttribute("srcset");if(h)o.setAttribute("src",s(h));if(p)o.setAttribute("poster",s(p));if(d){var m=d.replace(this.REGEXPS.srcsetUrl,function(b,A,w,I){return s(A)+(w||"")+I});o.setAttribute("srcset",m)}})},_simplifyNestedElements(e){var t=e;while(t){if(t.parentNode&&["DIV","SECTION"].includes(t.tagName)&&!(t.id&&t.id.startsWith("readability"))){if(this._isElementWithoutContent(t)){t=this._removeAndGetNext(t);continue}else if(this._hasSingleTagInsideElement(t,"DIV")||this._hasSingleTagInsideElement(t,"SECTION")){var r=t.children[0];for(var s=0;s<t.attributes.length;s++)r.setAttributeNode(t.attributes[s].cloneNode());t.parentNode.replaceChild(r,t),t=r;continue}}t=this._getNextNode(t)}},_getArticleTitle(){var e=this._doc,t="",r="";try{if(t=r=e.title.trim(),typeof t!=="string")t=r=this._getInnerText(e.getElementsByTagName("title")[0])}catch(m){}var s=!1;function i(m){return m.split(/\s+/).length}if(/ [\|\-\\\/>»] /.test(t)){s=/ [\\\/>»] /.test(t);let m=Array.from(r.matchAll(/ [\|\-\\\/>»] /gi));if(t=r.substring(0,m.pop().index),i(t)<3)t=r.replace(/^[^\|\-\\\/>»]*[\|\-\\\/>»]/gi,"")}else if(t.includes(": ")){var n=this._getAllNodesWithTag(e,["h1","h2"]),o=t.trim(),h=this._someNode(n,function(m){return m.textContent.trim()===o});if(!h){if(t=r.substring(r.lastIndexOf(":")+1),i(t)<3)t=r.substring(r.indexOf(":")+1);else if(i(r.substr(0,r.indexOf(":")))>5)t=r}}else if(t.length>150||t.length<15){var p=e.getElementsByTagName("h1");if(p.length===1)t=this._getInnerText(p[0])}t=t.trim().replace(this.REGEXPS.normalize," ");var d=i(t);if(d<=4&&(!s||d!=i(r.replace(/[\|\-\\\/>»]+/g,""))-1))t=r;return t},_prepDocument(){var e=this._doc;if(this._removeNodes(this._getAllNodesWithTag(e,["style"])),e.body)this._replaceBrs(e.body);this._replaceNodeTags(this._getAllNodesWithTag(e,["font"]),"SPAN")},_nextNode(e){var t=e;while(t&&t.nodeType!=this.ELEMENT_NODE&&this.REGEXPS.whitespace.test(t.textContent))t=t.nextSibling;return t},_replaceBrs(e){this._forEachNode(this._getAllNodesWithTag(e,["br"]),function(t){var r=t.nextSibling,s=!1;while((r=this._nextNode(r))&&r.tagName=="BR"){s=!0;var i=r.nextSibling;r.remove(),r=i}if(s){var n=this._doc.createElement("p");t.parentNode.replaceChild(n,t),r=n.nextSibling;while(r){if(r.tagName=="BR"){var o=this._nextNode(r.nextSibling);if(o&&o.tagName=="BR")break}if(!this._isPhrasingContent(r))break;var h=r.nextSibling;n.appendChild(r),r=h}while(n.lastChild&&this._isWhitespace(n.lastChild))n.lastChild.remove();if(n.parentNode.tagName==="P")this._setNodeTag(n.parentNode,"DIV")}})},_setNodeTag(e,t){if(this.log("_setNodeTag",e,t),this._docJSDOMParser)return e.localName=t.toLowerCase(),e.tagName=t.toUpperCase(),e;var r=e.ownerDocument.createElement(t);while(e.firstChild)r.appendChild(e.firstChild);if(e.parentNode.replaceChild(r,e),e.readability)r.readability=e.readability;for(var s=0;s<e.attributes.length;s++)r.setAttributeNode(e.attributes[s].cloneNode());return r},_prepArticle(e){this._cleanStyles(e),this._markDataTables(e),this._fixLazyImages(e),this._cleanConditionally(e,"form"),this._cleanConditionally(e,"fieldset"),this._clean(e,"object"),this._clean(e,"embed"),this._clean(e,"footer"),this._clean(e,"link"),this._clean(e,"aside");var t=this.DEFAULT_CHAR_THRESHOLD;this._forEachNode(e.children,function(r){this._cleanMatchedNodes(r,function(s,i){return this.REGEXPS.shareElements.test(i)&&s.textContent.length<t})}),this._clean(e,"iframe"),this._clean(e,"input"),this._clean(e,"textarea"),this._clean(e,"select"),this._clean(e,"button"),this._cleanHeaders(e),this._cleanConditionally(e,"table"),this._cleanConditionally(e,"ul"),this._cleanConditionally(e,"div"),this._replaceNodeTags(this._getAllNodesWithTag(e,["h1"]),"h2"),this._removeNodes(this._getAllNodesWithTag(e,["p"]),function(r){var s=this._getAllNodesWithTag(r,["img","embed","object","iframe"]).length;return s===0&&!this._getInnerText(r,!1)}),this._forEachNode(this._getAllNodesWithTag(e,["br"]),function(r){var s=this._nextNode(r.nextSibling);if(s&&s.tagName=="P")r.remove()}),this._forEachNode(this._getAllNodesWithTag(e,["table"]),function(r){var s=this._hasSingleTagInsideElement(r,"TBODY")?r.firstElementChild:r;if(this._hasSingleTagInsideElement(s,"TR")){var i=s.firstElementChild;if(this._hasSingleTagInsideElement(i,"TD")){var n=i.firstElementChild;n=this._setNodeTag(n,this._everyNode(n.childNodes,this._isPhrasingContent)?"P":"DIV"),r.parentNode.replaceChild(n,r)}}})},_initializeNode(e){switch(e.readability={contentScore:0},e.tagName){case"DIV":e.readability.contentScore+=5;break;case"PRE":case"TD":case"BLOCKQUOTE":e.readability.contentScore+=3;break;case"ADDRESS":case"OL":case"UL":case"DL":case"DD":case"DT":case"LI":case"FORM":e.readability.contentScore-=3;break;case"H1":case"H2":case"H3":case"H4":case"H5":case"H6":case"TH":e.readability.contentScore-=5;break}e.readability.contentScore+=this._getClassWeight(e)},_removeAndGetNext(e){var t=this._getNextNode(e,!0);return e.remove(),t},_getNextNode(e,t){if(!t&&e.firstElementChild)return e.firstElementChild;if(e.nextElementSibling)return e.nextElementSibling;do e=e.parentNode;while(e&&!e.nextElementSibling);return e&&e.nextElementSibling},_textSimilarity(e,t){var r=e.toLowerCase().split(this.REGEXPS.tokenize).filter(Boolean),s=t.toLowerCase().split(this.REGEXPS.tokenize).filter(Boolean);if(!r.length||!s.length)return 0;var i=s.filter((o)=>!r.includes(o)),n=i.join(" ").length/s.join(" ").length;return 1-n},_isValidByline(e,t){var r=e.getAttribute("rel"),s=e.getAttribute("itemprop"),i=e.textContent.trim().length;return(r==="author"||s&&s.includes("author")||this.REGEXPS.byline.test(t))&&!!i&&i<100},_getNodeAncestors(e,t){t=t||0;var r=0,s=[];while(e.parentNode){if(s.push(e.parentNode),t&&++r===t)break;e=e.parentNode}return s},_grabArticle(e){this.log("**** grabArticle ****");var t=this._doc,r=e!==null;if(e=e?e:this._doc.body,!e)return this.log("No body found in document. Abort."),null;var s=e.innerHTML;while(!0){this.log("Starting grabArticle loop");var i=this._flagIsActive(this.FLAG_STRIP_UNLIKELYS),n=[],o=this._doc.documentElement;let ge=!0;while(o){if(o.tagName==="HTML")this._articleLang=o.getAttribute("lang");var h=o.className+" "+o.id;if(!this._isProbablyVisible(o)){this.log("Removing hidden node - "+h),o=this._removeAndGetNext(o);continue}if(o.getAttribute("aria-modal")=="true"&&o.getAttribute("role")=="dialog"){o=this._removeAndGetNext(o);continue}if(!this._articleByline&&!this._metadata.byline&&this._isValidByline(o,h)){var p=this._getNextNode(o,!0),d=this._getNextNode(o),m=null;while(d&&d!=p){var b=d.getAttribute("itemprop");if(b&&b.includes("name")){m=d;break}else d=this._getNextNode(d)}this._articleByline=(m??o).textContent.trim(),o=this._removeAndGetNext(o);continue}if(ge&&this._headerDuplicatesTitle(o)){this.log("Removing header: ",o.textContent.trim(),this._articleTitle.trim()),ge=!1,o=this._removeAndGetNext(o);continue}if(i){if(this.REGEXPS.unlikelyCandidates.test(h)&&!this.REGEXPS.okMaybeItsACandidate.test(h)&&!this._hasAncestorTag(o,"table")&&!this._hasAncestorTag(o,"code")&&o.tagName!=="BODY"&&o.tagName!=="A"){this.log("Removing unlikely candidate - "+h),o=this._removeAndGetNext(o);continue}if(this.UNLIKELY_ROLES.includes(o.getAttribute("role"))){this.log("Removing content with role "+o.getAttribute("role")+" - "+h),o=this._removeAndGetNext(o);continue}}if((o.tagName==="DIV"||o.tagName==="SECTION"||o.tagName==="HEADER"||o.tagName==="H1"||o.tagName==="H2"||o.tagName==="H3"||o.tagName==="H4"||o.tagName==="H5"||o.tagName==="H6")&&this._isElementWithoutContent(o)){o=this._removeAndGetNext(o);continue}if(this.DEFAULT_TAGS_TO_SCORE.includes(o.tagName))n.push(o);if(o.tagName==="DIV"){var A=null,w=o.firstChild;while(w){var I=w.nextSibling;if(this._isPhrasingContent(w)){if(A!==null)A.appendChild(w);else if(!this._isWhitespace(w))A=t.createElement("p"),o.replaceChild(A,w),A.appendChild(w)}else if(A!==null){while(A.lastChild&&this._isWhitespace(A.lastChild))A.lastChild.remove();A=null}w=I}if(this._hasSingleTagInsideElement(o,"P")&&this._getLinkDensity(o)<0.25){var T=o.children[0];o.parentNode.replaceChild(T,o),o=T,n.push(o)}else if(!this._hasChildBlockElement(o))o=this._setNodeTag(o,"P"),n.push(o)}o=this._getNextNode(o)}var k=[];this._forEachNode(n,function(Y){if(!Y.parentNode||typeof Y.parentNode.tagName>"u")return;var S=this._getInnerText(Y);if(S.length<25)return;var c=this._getNodeAncestors(Y,5);if(c.length===0)return;var f=0;f+=1,f+=S.split(this.REGEXPS.commas).length,f+=Math.min(Math.floor(S.length/100),3),this._forEachNode(c,function(N,j){if(!N.tagName||!N.parentNode||typeof N.parentNode.tagName>"u")return;if(typeof N.readability>"u")this._initializeNode(N),k.push(N);if(j===0)var Z=1;else if(j===1)Z=2;else Z=j*3;N.readability.contentScore+=f/Z})});var C=[];for(var P=0,D=k.length;P<D;P+=1){var R=k[P],W=R.readability.contentScore*(1-this._getLinkDensity(R));R.readability.contentScore=W,this.log("Candidate:",R,"with score "+W);for(var F=0;F<this._nbTopCandidates;F++){var V=C[F];if(!V||W>V.readability.contentScore){if(C.splice(F,0,R),C.length>this._nbTopCandidates)C.pop();break}}}var y=C[0]||null,Q=!1,E;if(y===null||y.tagName==="BODY"){y=t.createElement("DIV"),Q=!0;while(e.firstChild)this.log("Moving child out:",e.firstChild),y.appendChild(e.firstChild);e.appendChild(y),this._initializeNode(y)}else if(y){var L=[];for(var u=1;u<C.length;u++)if(C[u].readability.contentScore/y.readability.contentScore>=0.75)L.push(this._getNodeAncestors(C[u]));var v=3;if(L.length>=v){E=y.parentNode;while(E.tagName!=="BODY"){var _=0;for(var z=0;z<L.length&&_<v;z++)_+=Number(L[z].includes(E));if(_>=v){y=E;break}E=E.parentNode}}if(!y.readability)this._initializeNode(y);E=y.parentNode;var O=y.readability.contentScore,ne=O/3;while(E.tagName!=="BODY"){if(!E.readability){E=E.parentNode;continue}var ce=E.readability.contentScore;if(ce<ne)break;if(ce>O){y=E;break}O=E.readability.contentScore,E=E.parentNode}E=y.parentNode;while(E.tagName!="BODY"&&E.children.length==1)y=E,E=y.parentNode;if(!y.readability)this._initializeNode(y)}var H=t.createElement("DIV");if(r)H.id="readability-content";var ae=Math.max(10,y.readability.contentScore*0.2);E=y.parentNode;var G=E.children;for(var X=0,be=G.length;X<be;X++){var M=G[X],se=!1;if(this.log("Looking at sibling node:",M,M.readability?"with score "+M.readability.contentScore:""),this.log("Sibling has score",M.readability?M.readability.contentScore:"Unknown"),M===y)se=!0;else{var ye=0;if(M.className===y.className&&y.className!=="")ye+=y.readability.contentScore*0.2;if(M.readability&&M.readability.contentScore+ye>=ae)se=!0;else if(M.nodeName==="P"){var he=this._getLinkDensity(M),fe=this._getInnerText(M),me=fe.length;if(me>80&&he<0.25)se=!0;else if(me<80&&me>0&&he===0&&fe.search(/\.( |$)/)!==-1)se=!0}}if(se){if(this.log("Appending node:",M),!this.ALTER_TO_DIV_EXCEPTIONS.includes(M.nodeName))this.log("Altering sibling:",M,"to div."),M=this._setNodeTag(M,"DIV");H.appendChild(M),G=E.children,X-=1,be-=1}}if(this._debug)this.log("Article content pre-prep: "+H.innerHTML);if(this._prepArticle(H),this._debug)this.log("Article content post-prep: "+H.innerHTML);if(Q)y.id="readability-page-1",y.className="page";else{var oe=t.createElement("DIV");oe.id="readability-page-1",oe.className="page";while(H.firstChild)oe.appendChild(H.firstChild);H.appendChild(oe)}if(this._debug)this.log("Article content after paging: "+H.innerHTML);var de=!0,le=this._getInnerText(H,!0).length;if(le<this._charThreshold)if(de=!1,e.innerHTML=s,this._attempts.push({articleContent:H,textLength:le}),this._flagIsActive(this.FLAG_STRIP_UNLIKELYS))this._removeFlag(this.FLAG_STRIP_UNLIKELYS);else if(this._flagIsActive(this.FLAG_WEIGHT_CLASSES))this._removeFlag(this.FLAG_WEIGHT_CLASSES);else if(this._flagIsActive(this.FLAG_CLEAN_CONDITIONALLY))this._removeFlag(this.FLAG_CLEAN_CONDITIONALLY);else{if(this._attempts.sort(function(Y,S){return S.textLength-Y.textLength}),!this._attempts[0].textLength)return null;H=this._attempts[0].articleContent,de=!0}if(de){var ue=[E,y].concat(this._getNodeAncestors(E));return this._someNode(ue,function(Y){if(!Y.tagName)return!1;var S=Y.getAttribute("dir");if(S)return this._articleDir=S,!0;return!1}),H}}},_unescapeHtmlEntities(e){if(!e)return e;var t=this.HTML_ESCAPE_MAP;return e.replace(/&(quot|amp|apos|lt|gt);/g,function(r,s){return t[s]}).replace(/&#(?:x([0-9a-f]+)|([0-9]+));/gi,function(r,s,i){var n=parseInt(s||i,s?16:10);if(n==0||n>1114111||n>=55296&&n<=57343)n=65533;return String.fromCodePoint(n)})},_getJSONLD(e){var t=this._getAllNodesWithTag(e,["script"]),r;return this._forEachNode(t,function(s){if(!r&&s.getAttribute("type")==="application/ld+json")try{var i=s.textContent.replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g,""),n=JSON.parse(i);if(Array.isArray(n)){if(n=n.find((b)=>b["@type"]&&b["@type"].match(this.REGEXPS.jsonLdArticleTypes)),!n)return}var o=/^https?\:\/\/schema\.org\/?$/,h=typeof n["@context"]==="string"&&n["@context"].match(o)||typeof n["@context"]==="object"&&typeof n["@context"]["@vocab"]=="string"&&n["@context"]["@vocab"].match(o);if(!h)return;if(!n["@type"]&&Array.isArray(n["@graph"]))n=n["@graph"].find((b)=>(b["@type"]||"").match(this.REGEXPS.jsonLdArticleTypes));if(!n||!n["@type"]||!n["@type"].match(this.REGEXPS.jsonLdArticleTypes))return;if(r={},typeof n.name==="string"&&typeof n.headline==="string"&&n.name!==n.headline){var p=this._getArticleTitle(),d=this._textSimilarity(n.name,p)>0.75,m=this._textSimilarity(n.headline,p)>0.75;if(m&&!d)r.title=n.headline;else r.title=n.name}else if(typeof n.name==="string")r.title=n.name.trim();else if(typeof n.headline==="string")r.title=n.headline.trim();if(n.author){if(typeof n.author.name==="string")r.byline=n.author.name.trim();else if(Array.isArray(n.author)&&n.author[0]&&typeof n.author[0].name==="string")r.byline=n.author.filter(function(b){return b&&typeof b.name==="string"}).map(function(b){return b.name.trim()}).join(", ")}if(typeof n.description==="string")r.excerpt=n.description.trim();if(n.publisher&&typeof n.publisher.name==="string")r.siteName=n.publisher.name.trim();if(typeof n.datePublished==="string")r.datePublished=n.datePublished.trim()}catch(b){this.log(b.message)}}),r?r:{}},_getArticleMetadata(e){var t={},r={},s=this._doc.getElementsByTagName("meta"),i=/\s*(article|dc|dcterm|og|twitter)\s*:\s*(author|creator|description|published_time|title|site_name)\s*/gi,n=/^\s*(?:(dc|dcterm|og|twitter|parsely|weibo:(article|webpage))\s*[-\.:]\s*)?(author|creator|pub-date|description|title|site_name)\s*$/i;if(this._forEachNode(s,function(h){var p=h.getAttribute("name"),d=h.getAttribute("property"),m=h.getAttribute("content");if(!m)return;var b=null,A=null;if(d){if(b=d.match(i),b)A=b[0].toLowerCase().replace(/\s/g,""),r[A]=m.trim()}if(!b&&p&&n.test(p)){if(A=p,m)A=A.toLowerCase().replace(/\s/g,"").replace(/\./g,":"),r[A]=m.trim()}}),t.title=e.title||r["dc:title"]||r["dcterm:title"]||r["og:title"]||r["weibo:article:title"]||r["weibo:webpage:title"]||r.title||r["twitter:title"]||r["parsely-title"],!t.title)t.title=this._getArticleTitle();let o=typeof r["article:author"]==="string"&&!this._isUrl(r["article:author"])?r["article:author"]:void 0;return t.byline=e.byline||r["dc:creator"]||r["dcterm:creator"]||r.author||r["parsely-author"]||o,t.excerpt=e.excerpt||r["dc:description"]||r["dcterm:description"]||r["og:description"]||r["weibo:article:description"]||r["weibo:webpage:description"]||r.description||r["twitter:description"],t.siteName=e.siteName||r["og:site_name"],t.publishedTime=e.datePublished||r["article:published_time"]||r["parsely-pub-date"]||null,t.title=this._unescapeHtmlEntities(t.title),t.byline=this._unescapeHtmlEntities(t.byline),t.excerpt=this._unescapeHtmlEntities(t.excerpt),t.siteName=this._unescapeHtmlEntities(t.siteName),t.publishedTime=this._unescapeHtmlEntities(t.publishedTime),t},_isSingleImage(e){while(e){if(e.tagName==="IMG")return!0;if(e.children.length!==1||e.textContent.trim()!=="")return!1;e=e.children[0]}return!1},_unwrapNoscriptImages(e){var t=Array.from(e.getElementsByTagName("img"));this._forEachNode(t,function(s){for(var i=0;i<s.attributes.length;i++){var n=s.attributes[i];switch(n.name){case"src":case"srcset":case"data-src":case"data-srcset":return}if(/\.(jpg|jpeg|png|webp)/i.test(n.value))return}s.remove()});var r=Array.from(e.getElementsByTagName("noscript"));this._forEachNode(r,function(s){if(!this._isSingleImage(s))return;var i=e.createElement("div");i.innerHTML=s.innerHTML;var n=s.previousElementSibling;if(n&&this._isSingleImage(n)){var o=n;if(o.tagName!=="IMG")o=n.getElementsByTagName("img")[0];var h=i.getElementsByTagName("img")[0];for(var p=0;p<o.attributes.length;p++){var d=o.attributes[p];if(d.value==="")continue;if(d.name==="src"||d.name==="srcset"||/\.(jpg|jpeg|png|webp)/i.test(d.value)){if(h.getAttribute(d.name)===d.value)continue;var m=d.name;if(h.hasAttribute(m))m="data-old-"+m;h.setAttribute(m,d.value)}}s.parentNode.replaceChild(i.firstElementChild,n)}})},_removeScripts(e){this._removeNodes(this._getAllNodesWithTag(e,["script","noscript"]))},_hasSingleTagInsideElement(e,t){if(e.children.length!=1||e.children[0].tagName!==t)return!1;return!this._someNode(e.childNodes,function(r){return r.nodeType===this.TEXT_NODE&&this.REGEXPS.hasContent.test(r.textContent)})},_isElementWithoutContent(e){return e.nodeType===this.ELEMENT_NODE&&!e.textContent.trim().length&&(!e.children.length||e.children.length==e.getElementsByTagName("br").length+e.getElementsByTagName("hr").length)},_hasChildBlockElement(e){return this._someNode(e.childNodes,function(t){return this.DIV_TO_P_ELEMS.has(t.tagName)||this._hasChildBlockElement(t)})},_isPhrasingContent(e){return e.nodeType===this.TEXT_NODE||this.PHRASING_ELEMS.includes(e.tagName)||(e.tagName==="A"||e.tagName==="DEL"||e.tagName==="INS")&&this._everyNode(e.childNodes,this._isPhrasingContent)},_isWhitespace(e){return e.nodeType===this.TEXT_NODE&&e.textContent.trim().length===0||e.nodeType===this.ELEMENT_NODE&&e.tagName==="BR"},_getInnerText(e,t){t=typeof t>"u"?!0:t;var r=e.textContent.trim();if(t)return r.replace(this.REGEXPS.normalize," ");return r},_getCharCount(e,t){return t=t||",",this._getInnerText(e).split(t).length-1},_cleanStyles(e){if(!e||e.tagName.toLowerCase()==="svg")return;for(var t=0;t<this.PRESENTATIONAL_ATTRIBUTES.length;t++)e.removeAttribute(this.PRESENTATIONAL_ATTRIBUTES[t]);if(this.DEPRECATED_SIZE_ATTRIBUTE_ELEMS.includes(e.tagName))e.removeAttribute("width"),e.removeAttribute("height");var r=e.firstElementChild;while(r!==null)this._cleanStyles(r),r=r.nextElementSibling},_getLinkDensity(e){var t=this._getInnerText(e).length;if(t===0)return 0;var r=0;return this._forEachNode(e.getElementsByTagName("a"),function(s){var i=s.getAttribute("href"),n=i&&this.REGEXPS.hashUrl.test(i)?0.3:1;r+=this._getInnerText(s).length*n}),r/t},_getClassWeight(e){if(!this._flagIsActive(this.FLAG_WEIGHT_CLASSES))return 0;var t=0;if(typeof e.className==="string"&&e.className!==""){if(this.REGEXPS.negative.test(e.className))t-=25;if(this.REGEXPS.positive.test(e.className))t+=25}if(typeof e.id==="string"&&e.id!==""){if(this.REGEXPS.negative.test(e.id))t-=25;if(this.REGEXPS.positive.test(e.id))t+=25}return t},_clean(e,t){var r=["object","embed","iframe"].includes(t);this._removeNodes(this._getAllNodesWithTag(e,[t]),function(s){if(r){for(var i=0;i<s.attributes.length;i++)if(this._allowedVideoRegex.test(s.attributes[i].value))return!1;if(s.tagName==="object"&&this._allowedVideoRegex.test(s.innerHTML))return!1}return!0})},_hasAncestorTag(e,t,r,s){r=r||3,t=t.toUpperCase();var i=0;while(e.parentNode){if(r>0&&i>r)return!1;if(e.parentNode.tagName===t&&(!s||s(e.parentNode)))return!0;e=e.parentNode,i++}return!1},_getRowAndColumnCount(e){var t=0,r=0,s=e.getElementsByTagName("tr");for(var i=0;i<s.length;i++){var n=s[i].getAttribute("rowspan")||0;if(n)n=parseInt(n,10);t+=n||1;var o=0,h=s[i].getElementsByTagName("td");for(var p=0;p<h.length;p++){var d=h[p].getAttribute("colspan")||0;if(d)d=parseInt(d,10);o+=d||1}r=Math.max(r,o)}return{rows:t,columns:r}},_markDataTables(e){var t=e.getElementsByTagName("table");for(var r=0;r<t.length;r++){var s=t[r],i=s.getAttribute("role");if(i=="presentation"){s._readabilityDataTable=!1;continue}var n=s.getAttribute("datatable");if(n=="0"){s._readabilityDataTable=!1;continue}var o=s.getAttribute("summary");if(o){s._readabilityDataTable=!0;continue}var h=s.getElementsByTagName("caption")[0];if(h&&h.childNodes.length){s._readabilityDataTable=!0;continue}var p=["col","colgroup","tfoot","thead","th"],d=function(b){return!!s.getElementsByTagName(b)[0]};if(p.some(d)){this.log("Data table because found data-y descendant"),s._readabilityDataTable=!0;continue}if(s.getElementsByTagName("table")[0]){s._readabilityDataTable=!1;continue}var m=this._getRowAndColumnCount(s);if(m.columns==1||m.rows==1){s._readabilityDataTable=!1;continue}if(m.rows>=10||m.columns>4){s._readabilityDataTable=!0;continue}s._readabilityDataTable=m.rows*m.columns>10}},_fixLazyImages(e){this._forEachNode(this._getAllNodesWithTag(e,["img","picture","figure"]),function(t){if(t.src&&this.REGEXPS.b64DataUrl.test(t.src)){var r=this.REGEXPS.b64DataUrl.exec(t.src);if(r[1]==="image/svg+xml")return;var s=!1;for(var i=0;i<t.attributes.length;i++){var n=t.attributes[i];if(n.name==="src")continue;if(/\.(jpg|jpeg|png|webp)/i.test(n.value)){s=!0;break}}if(s){var o=r[0].length,h=t.src.length-o;if(h<133)t.removeAttribute("src")}}if((t.src||t.srcset&&t.srcset!="null")&&!t.className.toLowerCase().includes("lazy"))return;for(var p=0;p<t.attributes.length;p++){if(n=t.attributes[p],n.name==="src"||n.name==="srcset"||n.name==="alt")continue;var d=null;if(/\.(jpg|jpeg|png|webp)\s+\d/.test(n.value))d="srcset";else if(/^\s*\S+\.(jpg|jpeg|png|webp)\S*\s*$/.test(n.value))d="src";if(d){if(t.tagName==="IMG"||t.tagName==="PICTURE")t.setAttribute(d,n.value);else if(t.tagName==="FIGURE"&&!this._getAllNodesWithTag(t,["img","picture"]).length){var m=this._doc.createElement("img");m.setAttribute(d,n.value),t.appendChild(m)}}}})},_getTextDensity(e,t){var r=this._getInnerText(e,!0).length;if(r===0)return 0;var s=0,i=this._getAllNodesWithTag(e,t);return this._forEachNode(i,(n)=>s+=this._getInnerText(n,!0).length),s/r},_cleanConditionally(e,t){if(!this._flagIsActive(this.FLAG_CLEAN_CONDITIONALLY))return;this._removeNodes(this._getAllNodesWithTag(e,[t]),function(r){var s=function(E){return E._readabilityDataTable},i=t==="ul"||t==="ol";if(!i){var n=0,o=this._getAllNodesWithTag(r,["ul","ol"]);this._forEachNode(o,(E)=>n+=this._getInnerText(E).length),i=n/this._getInnerText(r).length>0.9}if(t==="table"&&s(r))return!1;if(this._hasAncestorTag(r,"table",-1,s))return!1;if(this._hasAncestorTag(r,"code"))return!1;if([...r.getElementsByTagName("table")].some((E)=>E._readabilityDataTable))return!1;var h=this._getClassWeight(r);this.log("Cleaning Conditionally",r);var p=0;if(h+p<0)return!0;if(this._getCharCount(r,",")<10){var d=r.getElementsByTagName("p").length,m=r.getElementsByTagName("img").length,b=r.getElementsByTagName("li").length-100,A=r.getElementsByTagName("input").length,w=this._getTextDensity(r,["h1","h2","h3","h4","h5","h6"]),I=0,T=this._getAllNodesWithTag(r,["object","embed","iframe"]);for(var k=0;k<T.length;k++){for(var C=0;C<T[k].attributes.length;C++)if(this._allowedVideoRegex.test(T[k].attributes[C].value))return!1;if(T[k].tagName==="object"&&this._allowedVideoRegex.test(T[k].innerHTML))return!1;I++}var P=this._getInnerText(r);if(this.REGEXPS.adWords.test(P)||this.REGEXPS.loadingWords.test(P))return!0;var D=P.length,R=this._getLinkDensity(r),W=["SPAN","LI","TD"].concat(Array.from(this.DIV_TO_P_ELEMS)),F=this._getTextDensity(r,W),V=this._hasAncestorTag(r,"figure"),y=(()=>{let L=[];if(!V&&m>1&&d/m<0.5)L.push(`Bad p to img ratio (img=${m}, p=${d})`);if(!i&&b>d)L.push(`Too many li's outside of a list. (li=${b} > p=${d})`);if(A>Math.floor(d/3))L.push(`Too many inputs per p. (input=${A}, p=${d})`);if(!i&&!V&&w<0.9&&D<25&&(m===0||m>2)&&R>0)L.push(`Suspiciously short. (headingDensity=${w}, img=${m}, linkDensity=${R})`);if(!i&&h<25&&R>0.2+this._linkDensityModifier)L.push(`Low weight and a little linky. (linkDensity=${R})`);if(h>=25&&R>0.5+this._linkDensityModifier)L.push(`High weight and mostly links. (linkDensity=${R})`);if(I===1&&D<75||I>1)L.push(`Suspicious embed. (embedCount=${I}, contentLength=${D})`);if(m===0&&F===0)L.push(`No useful content. (img=${m}, textDensity=${F})`);if(L.length)return this.log("Checks failed",L),!0;return!1})();if(i&&y){for(var Q=0;Q<r.children.length;Q++)if(r.children[Q].children.length>1)return y;let L=r.getElementsByTagName("li").length;if(m==L)return!1}return y}return!1})},_cleanMatchedNodes(e,t){var r=this._getNextNode(e,!0),s=this._getNextNode(e);while(s&&s!=r)if(t.call(this,s,s.className+" "+s.id))s=this._removeAndGetNext(s);else s=this._getNextNode(s)},_cleanHeaders(e){let t=this._getAllNodesWithTag(e,["h1","h2"]);this._removeNodes(t,function(r){let s=this._getClassWeight(r)<0;if(s)this.log("Removing header with low class weight:",r);return s})},_headerDuplicatesTitle(e){if(e.tagName!="H1"&&e.tagName!="H2")return!1;var t=this._getInnerText(e,!1);return this.log("Evaluating similarity of header:",t,this._articleTitle),this._textSimilarity(this._articleTitle,t)>0.75},_flagIsActive(e){return(this._flags&e)>0},_removeFlag(e){this._flags=this._flags&~e},_isProbablyVisible(e){return(!e.style||e.style.display!="none")&&(!e.style||e.style.visibility!="hidden")&&!e.hasAttribute("hidden")&&(!e.hasAttribute("aria-hidden")||e.getAttribute("aria-hidden")!="true"||e.className&&e.className.includes&&e.className.includes("fallback-image"))},parse(){if(this._maxElemsToParse>0){var e=this._doc.getElementsByTagName("*").length;if(e>this._maxElemsToParse)throw Error("Aborting parsing document; "+e+" elements found")}this._unwrapNoscriptImages(this._doc);var t=this._disableJSONLD?{}:this._getJSONLD(this._doc);this._removeScripts(this._doc),this._prepDocument();var r=this._getArticleMetadata(t);this._metadata=r,this._articleTitle=r.title;var s=this._grabArticle();if(!s)return null;if(this.log("Grabbed: "+s.innerHTML),this._postProcessContent(s),!r.excerpt){var i=s.getElementsByTagName("p");if(i.length)r.excerpt=i[0].textContent.trim()}var n=s.textContent;return{title:this._articleTitle,byline:r.byline||this._articleByline,dir:this._articleDir,lang:this._articleLang,content:this._serializer(s),textContent:n,length:n.length,excerpt:r.excerpt,siteName:r.siteName||this._articleSiteName,publishedTime:r.publishedTime}}};if(typeof ke==="object")ke.exports=Xe});function ut(e){return e.split(/\s+/).filter(function(t){return t.length>0})}function _e(e){return/[.!?]["'’”)\]]*$/.test(e)}function we(e){var t=e.replace(/\r\n?/g,`
`),r=t.split(/\n\s*\n+/),s=[];r.forEach(function(p){var d=p.trim();if(d.length)s.push(d)});var i=[],n=new Set;s.forEach(function(p){var d=ut(p);d.forEach(function(m,b){if(i.push(m),b===d.length-1)n.add(i.length-1)})});var o=[0];for(var h=0;h<i.length;h++)if(_e(i[h])&&h+1<i.length)o.push(h+1);return{words:i,paragraphs:s,paragraphEndIndices:n,sentenceStarts:o}}function Me(e){if(e<=1)return 0;if(e<=5)return 1;if(e<=9)return 2;if(e<=13)return 3;return 4}function Be(e,t,r){var s=[],i=e.words.length;for(var n=0;n<r&&t+n<i;n++)s.push(t+n);return s}function ht(e){return/[,;:]$/.test(e)}function ft(e,t){for(var r=t;r<e.words.length;r++)if(e.paragraphEndIndices.has(r)||_e(e.words[r]))return r;return e.words.length-1}function We(e){var t=e.words,r=t.length,s=[],i=0,n=-1;while(i<r){if(n<i)n=ft(e,i);var o=n-i+1,h=o===6?3:5,p=i;for(var d=i;d<r;d++){p=d;var m=d-i+1,b=t[d],A=e.paragraphEndIndices.has(d)||_e(b),w=ht(b)&&m>=2,I=m>=h;if(A||w||I)break}s.push({start:i,end:p}),i=p+1}return s}function Ne(e,t){for(var r=0;r<e.length;r++)if(t>=e[r].start&&t<=e[r].end)return r;return-1}function mt(e){return/[.!?;:]["'’”)\]]*$/.test(e)}function gt(e){return e.indexOf(",")!==-1}function pt(e){return e.replace(/[^A-Za-z]/g,"").length>=9}function Oe(e,t,r){var s=60000/r,i=1,n=e.words[t[t.length-1]];if(mt(n))i*=1.5;var o=!1,h=!1,p=!1;for(var d=0;d<t.length;d++){var m=e.words[t[d]];if(gt(m))o=!0;if(pt(m))h=!0;if(e.paragraphEndIndices.has(t[d]))p=!0}if(o)i*=1.25;if(h)i*=1.3;if(p)i*=2;return i=Math.min(i,3),s*t.length*i}function He(e){var t=Math.round(e/1000),r=Math.floor(t/60),s=t%60;return String(r)+":"+String(s).padStart(2,"0")}var Te=["3","2","1"],Fe=350,ze=100,Ge=900,Ue=25;function je(e,t,r){return Math.min(r,Math.max(t,e))}function qe(e){var t=e.storage,r=e.callbacks||{},s=e.initial||{},i={doc:null,mode:s.mode||"rsvp",chunkSize:s.chunkSize||1,wpm:s.wpm||300,currentIndex:0,playing:!1,counting:!1,timerId:null,countdownTimerId:null,chunkStartedAt:null,currentChunkDwell:0,activePlayMs:0,phraseChunks:[]};function n(u,v){if(t&&typeof t.set==="function")t.set(u,v)}function o(u){if(i.mode==="chunk"){var v=Ne(i.phraseChunks,u);if(v===-1)return[];var _=i.phraseChunks[v],z=[];for(var O=_.start;O<=_.end;O++)z.push(O);return z}return Be(i.doc,u,i.chunkSize)}function h(){if(!i.doc||!r.onProgress)return;var u=i.doc.words.length,v=Math.min(i.currentIndex+1,u);r.onProgress({current:v,total:u})}function p(u){if(!u||!u.length)return;if(r.onRender)r.onRender(u,{mode:i.mode,chunkSize:i.chunkSize});h()}function d(){var u=!!(i.doc&&i.doc.words.length);if(r.onHideEndCard)r.onHideEndCard(u)}function m(){if(r.onPlayStateChange)r.onPlayStateChange(i.playing)}function b(){if(i.countdownTimerId){if(clearTimeout(i.countdownTimerId),i.countdownTimerId=null,r.onCountdownDone)r.onCountdownDone();i.counting=!1}}function A(u){i.counting=!0;var v=0;if(r.onCountdownTick)r.onCountdownTick(Te[0]);function _(){if(v++,v<Te.length){if(r.onCountdownTick)r.onCountdownTick(Te[v]);i.countdownTimerId=setTimeout(_,Fe)}else{if(r.onCountdownDone)r.onCountdownDone();i.counting=!1,i.countdownTimerId=null,u()}}i.countdownTimerId=setTimeout(_,Fe)}function w(){if(!i.doc)return;if(i.currentIndex>=i.doc.words.length){C();return}var u=o(i.currentIndex);if(!u.length){C();return}p(u);var v=Oe(i.doc,u,i.wpm);i.chunkStartedAt=performance.now(),i.currentChunkDwell=v,i.timerId=setTimeout(function(){i.activePlayMs+=v,i.chunkStartedAt=null,i.currentIndex=u[u.length-1]+1,w()},v)}function I(){if(!i.doc||!i.doc.words.length)return;if(i.playing||i.counting)return;if(i.currentIndex>=i.doc.words.length)return;A(function(){i.playing=!0,m(),w()})}function T(){if(b(),!i.playing)return;if(i.playing=!1,i.timerId)clearTimeout(i.timerId),i.timerId=null;if(i.chunkStartedAt!==null){var u=performance.now()-i.chunkStartedAt;i.activePlayMs+=Math.min(u,i.currentChunkDwell||0),i.chunkStartedAt=null}m()}function k(){if(!i.doc||!i.doc.words.length)return;if(i.playing)T();else I()}function C(){i.playing=!1,i.timerId=null,i.chunkStartedAt=null,m();var u=i.doc.words.length,v=i.activePlayMs/60000,_=v>0?Math.round(u/v):0;if(r.onFinish)r.onFinish({totalWords:u,activePlayMs:i.activePlayMs,effectiveWpm:_})}function P(){if(!i.doc||!i.doc.words.length)return;T(),d(),i.currentIndex=0,i.activePlayMs=0,p(o(0))}function D(u){if(i.wpm=u,n("sr_wpm",String(i.wpm)),r.onWpmChange)r.onWpmChange(i.wpm)}function R(u){var v=je(i.wpm+u,ze,Ge);v=Math.round(v/Ue)*Ue,D(v)}function W(u){if(d(),typeof u==="number")D(je(u,ze,Ge));i.currentIndex=0,i.activePlayMs=0,p(o(0)),I()}function F(u){if(!i.doc||!i.doc.words.length)return;b();var v=i.doc.words.length;if(u=Math.max(0,Math.min(u,v-1)),i.mode==="chunk"&&i.phraseChunks.length){var _=Ne(i.phraseChunks,u);if(_!==-1)u=i.phraseChunks[_].start}if(i.timerId)clearTimeout(i.timerId),i.timerId=null;if(i.currentIndex=u,d(),i.playing)w();else p(o(u))}function V(){if(!i.doc||!i.doc.words.length)return;var u=i.doc.sentenceStarts,v;for(var _=0;_<u.length;_++)if(u[_]>i.currentIndex){v=u[_];break}var z=v!==void 0?v:Math.max(0,i.doc.words.length-1);F(z)}function y(){if(!i.doc||!i.doc.words.length)return;var u=i.doc.sentenceStarts,v=0;for(var _=0;_<u.length;_++)if(u[_]<=i.currentIndex)v=u[_];else break;var z;if(i.currentIndex>v)z=v;else{var O=0;for(var ne=0;ne<u.length;ne++)if(u[ne]<v)O=u[ne];else break;z=O}F(z)}function Q(u){if(u===i.mode)return;if(u==="chunk"&&i.doc&&i.phraseChunks.length){var v=Ne(i.phraseChunks,i.currentIndex);if(v!==-1)i.currentIndex=i.phraseChunks[v].start}if(i.mode=u,n("sr_mode",u),r.onModeChange)r.onModeChange(u);if(i.doc&&i.doc.words.length)if(i.playing){if(i.timerId)clearTimeout(i.timerId),i.timerId=null;w()}else p(o(i.currentIndex))}function E(u){if(i.mode==="chunk")return;if(i.chunkSize=u,n("sr_chunk",String(u)),r.onChunkSizeChange)r.onChunkSizeChange(u);if(!i.doc||!i.doc.words.length)return;if(i.playing){if(i.timerId)clearTimeout(i.timerId),i.timerId=null;w()}else p(o(i.currentIndex))}function L(u){T(),d();var v=we(u);i.doc=v,i.currentIndex=0,i.activePlayMs=0,i.phraseChunks=We(v);var _=v.words.length>0;if(r.onDocLoaded)r.onDocLoaded(v,_);if(_)p(o(0));else h();return v}return{loadText:L,setMode:Q,setChunkSize:E,setWpm:D,adjustWpm:R,togglePlay:k,restart:P,rerunFromStart:W,jumpToIndex:F,forwardSentence:V,backSentence:y,getWpm:function(){return i.wpm}}}var vt=100,bt=900,yt=`<div class="mode-row">
  <div class="segmented" id="modeSwitch" role="group" aria-label="Reading mode">
    <button type="button" data-mode="rsvp" class="active" aria-pressed="true">RSVP</button>
    <button type="button" data-mode="chunk" aria-pressed="false">Chunk</button>
    <button type="button" data-mode="pacer" aria-pressed="false">Pacer</button>
  </div>
</div>

<section class="card stage-card">
  <div class="progress-track"><div class="progress-fill" id="progressFill"></div></div>

  <div class="stage" id="stage">
    <p class="stage-hint" id="stageHint" hidden>Add some text below and press Load text to begin.</p>

    <div class="rsvp-view" id="rsvpView">
      <div class="crosshair top"></div>
      <div class="crosshair bottom"></div>
      <div class="pivot-grid" id="pivotGrid">
        <span class="pivot-cell before" id="pivotBefore"></span><span class="pivot-cell pivot" id="pivotPivot"></span><span class="pivot-cell after" id="pivotAfter"></span>
      </div>
      <div class="multi-word" id="multiWord" hidden></div>
    </div>

    <div class="chunk-view" id="chunkView" hidden>
      <div class="chunk-phrase" id="chunkPhraseText"></div>
    </div>

    <div class="pacer-wrap" id="pacerWrap" hidden>
      <div class="pacer-text" id="pacerText"></div>
    </div>

    <div class="countdown-overlay" id="countdownOverlay" hidden>3</div>

    <div class="end-card" id="endCard" hidden>
      <div class="end-card-inner">
        <h2>Session complete</h2>
        <div class="end-stats">
          <div class="end-stat"><span class="value" id="endWords">0</span><span class="label">Words</span></div>
          <div class="end-stat"><span class="value" id="endTime">0:00</span><span class="label">Reading time</span></div>
          <div class="end-stat"><span class="value" id="endWpm">0</span><span class="label">Effective wpm</span></div>
        </div>
        <p class="end-nudge">Before you rate the speed, say out loud in two sentences what the text argued. If you cannot, drop the wpm by 50 and rerun.</p>
        <div class="end-actions">
          <button type="button" class="btn-primary" id="btnReadAgain">Read again</button>
          <button type="button" class="btn-secondary" id="btnSlowerRerun">Slower rerun</button>
        </div>
      </div>
    </div>
  </div>

  <div class="word-readout" id="wordReadout" aria-live="polite">Word 0 / 0</div>
</section>

<section class="card control-bar">
  <div class="transport">
    <button type="button" class="icon-btn" id="btnRestart" title="Restart" aria-label="Restart">&#8634;</button>
    <button type="button" class="icon-btn" id="btnBack" title="Back one sentence" aria-label="Back one sentence">&#9664;&#9664;</button>
    <button type="button" class="icon-btn play-btn" id="btnPlay" title="Play" aria-label="Play">&#9654;</button>
    <button type="button" class="icon-btn" id="btnForward" title="Forward one sentence" aria-label="Forward one sentence">&#9654;&#9654;</button>
  </div>

  <div class="chunk-size-group">
    <div class="segmented" id="chunkSwitch" role="group" aria-label="Chunk size">
      <button type="button" data-chunk="1" class="active" aria-pressed="true">1</button>
      <button type="button" data-chunk="2" aria-pressed="false">2</button>
      <button type="button" data-chunk="3" aria-pressed="false">3</button>
    </div>
    <span class="chunk-size-note" id="chunkSizeNote" hidden>3 to 5 by phrase</span>
  </div>

  <div class="wpm-control">
    <input type="range" id="wpmSlider" min="100" max="900" step="25" value="300" aria-label="Words per minute">
    <span class="wpm-label" id="wpmValue">300 wpm</span>
  </div>
</section>`;function Et(e){var t=parseInt(e,10);return Number.isFinite(t)&&t>=vt&&t<=bt?t:300}function xt(e){var t=parseInt(e,10);return t===1||t===2||t===3?t:1}function _t(e){return e==="rsvp"||e==="chunk"||e==="pacer"?e:"rsvp"}function wt(e){return e.split(/\s+/).filter(function(t){return t.length>0})}async function Ve(e,t){var{storage:r,keyEventTarget:s}=t,i=t.initialText||{};e.innerHTML=yt;var n=e.querySelector("#modeSwitch"),o=e.querySelector("#chunkSwitch"),h=e.querySelector("#progressFill"),p=e.querySelector("#stageHint"),d=e.querySelector("#rsvpView"),m=e.querySelector("#pivotGrid"),b=e.querySelector("#pivotBefore"),A=e.querySelector("#pivotPivot"),w=e.querySelector("#pivotAfter"),I=e.querySelector("#multiWord"),T=e.querySelector("#chunkView"),k=e.querySelector("#chunkPhraseText"),C=e.querySelector("#chunkSizeNote"),P=e.querySelector("#pacerWrap"),D=e.querySelector("#pacerText"),R=e.querySelector("#countdownOverlay"),W=e.querySelector("#endCard"),F=e.querySelector("#endWords"),V=e.querySelector("#endTime"),y=e.querySelector("#endWpm"),Q=e.querySelector("#btnReadAgain"),E=e.querySelector("#btnSlowerRerun"),L=e.querySelector("#wordReadout"),u=e.querySelector("#btnRestart"),v=e.querySelector("#btnBack"),_=e.querySelector("#btnPlay"),z=e.querySelector("#btnForward"),O=e.querySelector("#wpmSlider"),ne=e.querySelector("#wpmValue"),ce=n.querySelectorAll("button"),H=o.querySelectorAll("button"),ae=null,G=[],X=null;function be(c){var f=c.target;if(f&&f.dataset&&f.dataset.idx!==void 0)S.jumpToIndex(Number(f.dataset.idx))}function M(){D.textContent="",ae=null,G=[]}function se(c){ae=Array(c.words.length);var f=0;c.paragraphs.forEach(function(N){var j=document.createElement("p"),Z=wt(N);Z.forEach(function(re,pe){var ee=document.createElement("span");if(ee.className="pw",ee.textContent=re,ee.dataset.idx=String(f),j.appendChild(ee),ae[f]=ee,f++,pe<Z.length-1)j.appendChild(document.createTextNode(" "))}),D.appendChild(j)})}function ye(c,f){var N=P.getBoundingClientRect(),j=c.getBoundingClientRect(),Z=f.getBoundingClientRect(),re=j.top-N.top,pe=Z.bottom-N.top,ee=N.height/3;if(re<ee||pe>ee*2){var q=re+(pe-re)/2,Ee=P.scrollTop+q-N.height/2;P.scrollTo({top:Math.max(0,Ee),behavior:"smooth"})}}function he(c,f){var N=X.words[c[0]];if(f.chunkSize===1){var j=Me(N.length);b.textContent=N.slice(0,j),A.textContent=N.charAt(j)||"",w.textContent=N.slice(j+1),m.hidden=!1,I.hidden=!0}else{var Z=c.map(function(re){return X.words[re]}).join(" ");I.textContent=Z,m.hidden=!0,I.hidden=!1}}function fe(c){var f=c.map(function(N){return X.words[N]}).join(" ");k.textContent=f}function me(c){if(!ae)se(X);if(G.forEach(function(f){f.classList.remove("current")}),G=c.map(function(f){return ae[f]}).filter(Boolean),G.forEach(function(f){f.classList.add("current")}),G.length)ye(G[0],G[G.length-1])}function oe(c){d.hidden=c!=="rsvp",T.hidden=c!=="chunk",P.hidden=c!=="pacer"}function de(c){var f=c==="chunk";H.forEach(function(N){N.disabled=f,N.setAttribute("aria-disabled",f?"true":"false")}),C.hidden=!f}function le(c){ne.textContent=c+" wpm"}var ue=_t(await r.get("sr_mode")),ge=xt(await r.get("sr_chunk")),Y=Et(await r.get("sr_wpm")),S=qe({storage:r,initial:{mode:ue,chunkSize:ge,wpm:Y},callbacks:{onDocLoaded:function(c,f){X=c,M(),_.disabled=!f,v.disabled=!f,z.disabled=!f,u.disabled=!f,p.hidden=f},onRender:function(c,f){if(f.mode==="rsvp")he(c,f);else if(f.mode==="chunk")fe(c);else me(c)},onProgress:function(c){var{total:f,current:N}=c;h.style.width=(f?N/f*100:0)+"%",L.textContent="Word "+N.toLocaleString()+" / "+f.toLocaleString()},onPlayStateChange:function(c){_.textContent=c?"❚❚":"▶",_.setAttribute("aria-label",c?"Pause":"Play"),_.title=c?"Pause":"Play"},onCountdownTick:function(c){R.hidden=!1,R.textContent=c},onCountdownDone:function(){R.hidden=!0},onModeChange:function(c){if(ce.forEach(function(f){var N=f.dataset.mode===c;f.classList.toggle("active",N),f.setAttribute("aria-pressed",N?"true":"false")}),oe(c),de(c),c==="pacer"&&!ae&&X)se(X)},onChunkSizeChange:function(c){H.forEach(function(f){var N=Number(f.dataset.chunk)===c;f.classList.toggle("active",N),f.setAttribute("aria-pressed",N?"true":"false")})},onWpmChange:function(c){O.value=String(c),le(c)},onHideEndCard:function(c){W.hidden=!0,_.disabled=!c},onFinish:function(c){F.textContent=c.totalWords.toLocaleString(),V.textContent=He(c.activePlayMs),y.textContent=c.effectiveWpm.toLocaleString(),W.hidden=!1,_.disabled=!0,h.style.width="100%",L.textContent="Word "+c.totalWords.toLocaleString()+" / "+c.totalWords.toLocaleString()}}});return ce.forEach(function(c){var f=c.dataset.mode===ue;c.classList.toggle("active",f),c.setAttribute("aria-pressed",f?"true":"false")}),H.forEach(function(c){var f=Number(c.dataset.chunk)===ge;c.classList.toggle("active",f),c.setAttribute("aria-pressed",f?"true":"false")}),oe(ue),de(ue),O.value=String(Y),le(Y),D.addEventListener("click",be),ce.forEach(function(c){c.addEventListener("click",function(){S.setMode(c.dataset.mode),c.blur()})}),H.forEach(function(c){c.addEventListener("click",function(){S.setChunkSize(Number(c.dataset.chunk)),c.blur()})}),_.addEventListener("click",function(){S.togglePlay(),_.blur()}),u.addEventListener("click",function(){S.restart(),u.blur()}),v.addEventListener("click",function(){S.backSentence(),v.blur()}),z.addEventListener("click",function(){S.forwardSentence(),z.blur()}),O.addEventListener("input",function(){S.setWpm(Number(O.value))}),O.addEventListener("change",function(){O.blur()}),Q.addEventListener("click",function(){S.rerunFromStart(),Q.blur()}),E.addEventListener("click",function(){S.rerunFromStart(S.getWpm()-50),E.blur()}),s.addEventListener("keydown",function(c){var f=s.activeElement;if(f&&f.tagName==="TEXTAREA")return;if(c.key===" "||c.key==="Spacebar")c.preventDefault(),S.togglePlay();else if(c.key==="ArrowLeft")c.preventDefault(),S.backSentence();else if(c.key==="ArrowRight")c.preventDefault(),S.forwardSentence();else if(c.key==="ArrowUp")c.preventDefault(),S.adjustWpm(25);else if(c.key==="ArrowDown")c.preventDefault(),S.adjustWpm(-25);else if(c.key==="r"||c.key==="R")c.preventDefault(),S.restart()}),S.loadText(i.text||""),{loadText:function(c){return S.loadText(c)},jumpToIndex:function(c){S.jumpToIndex(c)},getTitle:function(){return i.title||null}}}var Je=ct($e(),1);var Ye=`:root {
  --font-ui: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --font-serif: Georgia, "Iowan Old Style", serif;
  --radius: 14px;
  --radius-sm: 9px;
  color-scheme: light dark;
}

html, html[data-theme="light"] {
  --bg: #f7f5f0;
  --bg-elev: #ffffff;
  --bg-card: #ffffff;
  --text: #201d1a;
  --text-dim: #635e55;
  --border: #e2ddd3;
  --accent-pivot: #cf4520;
  --accent-control: #147888;
  --accent-control-ink: #ffffff;
  --shadow: rgba(20, 16, 10, 0.10);
  --highlight-bg: rgba(20, 120, 136, 0.16);
  --overlay-bg: rgba(247, 245, 240, 0.92);
  --end-card-bg: #f7f5f0;
}

@media (prefers-color-scheme: dark) {
  html:not([data-theme="light"]) {
    --bg: #14161a;
    --bg-elev: #1b1e24;
    --bg-card: #1f232a;
    --text: #eae7e0;
    --text-dim: #9ea4ae;
    --border: #2c313a;
    --accent-pivot: #ff6f47;
    --accent-control: #4fb8c4;
    --accent-control-ink: #08282c;
    --shadow: rgba(0, 0, 0, 0.45);
    --highlight-bg: rgba(79, 184, 196, 0.20);
    --overlay-bg: rgba(20, 22, 26, 0.90);
    --end-card-bg: #14161a;
  }
}

html[data-theme="dark"] {
  --bg: #14161a;
  --bg-elev: #1b1e24;
  --bg-card: #1f232a;
  --text: #eae7e0;
  --text-dim: #9ea4ae;
  --border: #2c313a;
  --accent-pivot: #ff6f47;
  --accent-control: #4fb8c4;
  --accent-control-ink: #08282c;
  --shadow: rgba(0, 0, 0, 0.45);
  --highlight-bg: rgba(79, 184, 196, 0.20);
  --overlay-bg: rgba(20, 22, 26, 0.90);
  --end-card-bg: #14161a;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-ui);
  transition: background-color 0.2s ease, color 0.2s ease;
}

button, input {
  font-family: inherit;
  color: inherit;
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--border);
}

.app-header h1 {
  font-size: 1.15rem;
  margin: 0;
  letter-spacing: 0.01em;
  font-weight: 700;
}

.icon-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--bg-elev);
  font-size: 1.1rem;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease, transform 0.1s ease;
}
.icon-btn:hover { background: var(--bg-card); }
.icon-btn:active { transform: scale(0.94); }

.app-main {
  max-width: 880px;
  margin: 0 auto;
  padding: 1.5rem 1.25rem 3rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: 0 1px 3px var(--shadow);
  padding: 1.1rem 1.25rem;
}

.segmented {
  display: inline-flex;
  gap: 0.25rem;
  padding: 0.25rem;
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: 999px;
}

.segmented button {
  border: none;
  background: transparent;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-dim);
  transition: background-color 0.15s ease, color 0.15s ease;
}
.segmented button.active {
  background: var(--accent-control);
  color: var(--accent-control-ink);
}
.segmented button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.chunk-size-group {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
.chunk-size-note {
  font-size: 0.78rem;
  color: var(--text-dim);
}

.mode-row {
  display: flex;
  align-items: center;
  justify-content: center;
}

.stage-card {
  padding: 0;
  overflow: hidden;
}

.progress-track {
  height: 3px;
  background: var(--border);
}

.progress-fill {
  height: 100%;
  width: 0%;
  background: var(--accent-control);
  transition: width 0.1s linear;
}

.stage {
  position: relative;
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem 1.25rem;
}

.stage-hint {
  color: var(--text-dim);
  font-size: 0.95rem;
  text-align: center;
  max-width: 32ch;
}

/* RSVP view */
.rsvp-view {
  width: 100%;
  height: 100%;
  min-height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.rsvp-view[hidden] { display: none; }

.crosshair {
  position: absolute;
  left: 50%;
  width: 2px;
  background: var(--text-dim);
  opacity: 0.45;
  transform: translateX(-50%);
}
.crosshair.top { top: 14px; height: 16px; }
.crosshair.bottom { bottom: 14px; height: 16px; }

.pivot-grid {
  display: flex;
  align-items: baseline;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: clamp(1.8rem, 5vw, 3rem);
}
/* display:flex above beats the UA [hidden] rule; without this the empty
   grid keeps its 25ch in the row and shoves chunk size 2/3 off center. */
.pivot-grid[hidden] { display: none; }
.pivot-cell {
  white-space: nowrap;
  overflow: visible;
}
.pivot-cell.before { width: 12ch; text-align: right; }
.pivot-cell.pivot {
  width: 1.15ch;
  text-align: center;
  color: var(--accent-pivot);
  font-weight: 700;
}
.pivot-cell.after { width: 12ch; text-align: left; }

.multi-word {
  font-family: var(--font-serif);
  font-size: clamp(1.5rem, 4.5vw, 2.5rem);
  text-align: center;
  padding: 0 0.5rem;
  max-width: 100%;
  overflow-wrap: anywhere;
}

/* Chunk view */
.chunk-view {
  width: 100%;
  height: 100%;
  min-height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 1rem;
}
.chunk-view[hidden] { display: none; }

.chunk-phrase {
  font-family: var(--font-serif);
  font-size: clamp(1.8rem, 4.2vw, 2.2rem);
  text-align: center;
  line-height: 1.35;
  max-width: 34ch;
}

/* Pacer view */
.pacer-wrap {
  width: 100%;
  max-height: 360px;
  overflow-y: auto;
  padding: 0.25rem 0.25rem 0.25rem 0;
}
.pacer-wrap[hidden] { display: none; }

.pacer-text {
  max-width: 65ch;
  margin: 0 auto;
  font-family: var(--font-serif);
  font-size: 1.15rem;
  line-height: 1.75;
  padding: 0.5rem 0.75rem;
}
.pacer-text p { margin: 0 0 1.2em; }
.pacer-text p:last-child { margin-bottom: 0; }

.pw {
  cursor: pointer;
  border-radius: 4px;
  padding: 0.03em 0.05em;
  transition: background-color 0.12s ease;
}
.pw:hover { background: var(--border); }
.pw.current {
  background: var(--highlight-bg);
  box-shadow: 0 0 0 1px var(--accent-control);
}

/* Countdown */
.countdown-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--overlay-bg);
  font-family: var(--font-serif);
  font-size: 3.5rem;
  font-weight: 700;
  color: var(--accent-control);
}
.countdown-overlay[hidden] { display: none; }

/* End card */
.end-card {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--end-card-bg);
  padding: 1.5rem;
}
.end-card[hidden] { display: none; }
.end-card-inner {
  max-width: 40ch;
  text-align: center;
}
.end-card-inner h2 {
  margin: 0 0 0.75rem;
  font-size: 1.3rem;
}
.end-stats {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin: 1rem 0;
}
.end-stat { display: flex; flex-direction: column; }
.end-stat .value { font-size: 1.4rem; font-weight: 700; color: var(--accent-control); }
.end-stat .label { font-size: 0.75rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.04em; }
.end-nudge {
  font-size: 0.9rem;
  color: var(--text-dim);
  margin: 1rem 0;
  line-height: 1.5;
}
.end-actions {
  display: flex;
  gap: 0.6rem;
  justify-content: center;
  flex-wrap: wrap;
}

.word-readout {
  padding: 0.5rem 1.25rem 0.9rem;
  text-align: center;
  font-size: 0.85rem;
  color: var(--text-dim);
  border-top: 1px solid var(--border);
}

/* Control bar */
.control-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  justify-content: space-between;
}

.transport {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.transport .icon-btn[disabled] {
  opacity: 0.4;
  cursor: not-allowed;
}

.transport .play-btn {
  width: 48px;
  height: 48px;
  background: var(--accent-control);
  color: var(--accent-control-ink);
  border-color: var(--accent-control);
  font-size: 1.2rem;
}

.wpm-control {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex: 1 1 220px;
  min-width: 180px;
}
.wpm-control input[type="range"] {
  flex: 1;
  accent-color: var(--accent-control);
}
.wpm-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-dim);
  min-width: 6.5ch;
  text-align: right;
}

/* Text panel */
.text-panel summary {
  cursor: pointer;
  list-style: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 0.95rem;
}
.text-panel summary::-webkit-details-marker { display: none; }
.text-panel summary .chev {
  display: inline-block;
  transition: transform 0.15s ease;
  color: var(--text-dim);
}
.text-panel[open] summary .chev { transform: rotate(90deg); }

.text-panel-body {
  margin-top: 0.9rem;
}

textarea {
  width: 100%;
  min-height: 180px;
  resize: vertical;
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text);
  padding: 0.75rem;
  font-size: 0.92rem;
  line-height: 1.5;
}

.text-panel-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.6rem;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.word-count {
  font-size: 0.8rem;
  color: var(--text-dim);
}

.btn-primary {
  border: 1px solid var(--accent-control);
  background: var(--accent-control);
  color: var(--accent-control-ink);
  border-radius: 999px;
  padding: 0.5rem 1.1rem;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
}
.btn-primary:hover { filter: brightness(1.05); }

.btn-secondary {
  border: 1px solid var(--border);
  background: var(--bg-elev);
  color: var(--text);
  border-radius: 999px;
  padding: 0.5rem 1.1rem;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
}
.btn-secondary:hover { background: var(--bg-card); }

@media (max-width: 480px) {
  .app-header { padding: 0.85rem 1rem; }
  .app-main { padding: 1rem 0.75rem 2.5rem; gap: 1rem; }
  .card { padding: 0.9rem; }
  .pivot-cell.before, .pivot-cell.after { width: 7ch; }
  .pivot-grid { font-size: clamp(1.4rem, 8vw, 2rem); }
  .multi-word { font-size: clamp(1.2rem, 6.5vw, 1.8rem); }
  .chunk-phrase { font-size: clamp(1.3rem, 6.5vw, 1.7rem); }
  .control-bar { justify-content: center; }
  .wpm-control { flex-basis: 100%; }
  .end-stats { gap: 0.9rem; }
}
`;var Ke=`/* Extension-only overlay chrome, injected into the closed shadow root
   alongside src/ui/reader.css (which is imported as text and injected
   unmodified). reader.css themes itself through selectors on the real
   page's html/body element, which do not exist inside a shadow tree, so
   this file re-declares the same theme variables scoped to :host, then
   supplies the scrim, card, and header chrome that only the overlay
   needs. Nothing here changes reader.css or src/ui behavior. */

:host {
  all: initial;
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  display: block;
  font-family: var(--font-ui);
  color-scheme: light dark;

  --font-ui: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --font-serif: Georgia, "Iowan Old Style", serif;
  --radius: 14px;
  --radius-sm: 9px;
}

:host,
:host([data-theme="light"]) {
  --bg: #f7f5f0;
  --bg-elev: #ffffff;
  --bg-card: #ffffff;
  --text: #201d1a;
  --text-dim: #635e55;
  --border: #e2ddd3;
  --accent-pivot: #cf4520;
  --accent-control: #147888;
  --accent-control-ink: #ffffff;
  --shadow: rgba(20, 16, 10, 0.10);
  --highlight-bg: rgba(20, 120, 136, 0.16);
  --overlay-bg: rgba(247, 245, 240, 0.92);
  --end-card-bg: #f7f5f0;
}

@media (prefers-color-scheme: dark) {
  :host(:not([data-theme="light"])) {
    --bg: #14161a;
    --bg-elev: #1b1e24;
    --bg-card: #1f232a;
    --text: #eae7e0;
    --text-dim: #9ea4ae;
    --border: #2c313a;
    --accent-pivot: #ff6f47;
    --accent-control: #4fb8c4;
    --accent-control-ink: #08282c;
    --shadow: rgba(0, 0, 0, 0.45);
    --highlight-bg: rgba(79, 184, 196, 0.20);
    --overlay-bg: rgba(20, 22, 26, 0.90);
    --end-card-bg: #14161a;
  }
}

:host([data-theme="dark"]) {
  --bg: #14161a;
  --bg-elev: #1b1e24;
  --bg-card: #1f232a;
  --text: #eae7e0;
  --text-dim: #9ea4ae;
  --border: #2c313a;
  --accent-pivot: #ff6f47;
  --accent-control: #4fb8c4;
  --accent-control-ink: #08282c;
  --shadow: rgba(0, 0, 0, 0.45);
  --highlight-bg: rgba(79, 184, 196, 0.20);
  --overlay-bg: rgba(20, 22, 26, 0.90);
  --end-card-bg: #14161a;
}

*, *::before, *::after { box-sizing: border-box; }

.sr-ext-scrim {
  position: fixed;
  inset: 0;
  background: var(--overlay-bg);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  overflow-y: auto;
  padding: 4vh 1rem;
}

.sr-ext-card {
  width: 100%;
  max-width: 900px;
  margin: auto;
  background: var(--bg-card);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: 0 8px 40px var(--shadow);
  font-family: var(--font-ui);
  overflow: hidden;
}
.sr-ext-card:focus { outline: none; }

.sr-ext-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 1.1rem;
  border-bottom: 1px solid var(--border);
}

.sr-ext-header-main {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
}

.sr-ext-rung {
  display: inline-block;
  align-self: flex-start;
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--accent-control-ink);
  background: var(--accent-control);
  border-radius: 999px;
  padding: 0.15rem 0.55rem;
}

.sr-ext-title {
  font-size: 1rem;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sr-ext-meta {
  font-size: 0.8rem;
  color: var(--text-dim);
}

.sr-ext-header-actions {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.sr-ext-grant { margin-top: 1rem; }

.sr-ext-pick,
.sr-ext-grant {
  min-height: 34px;
  padding: 0.45rem 0.8rem;
  border: 1px solid var(--accent-control);
  border-radius: 999px;
  background: var(--accent-control);
  color: var(--accent-control-ink);
  font: 700 0.78rem/1 var(--font-ui);
  cursor: pointer;
  transition: filter 0.15s ease;
}
.sr-ext-pick:hover,
.sr-ext-grant:hover { filter: brightness(1.08); }
.sr-ext-pick:focus-visible,
.sr-ext-grant:focus-visible {
  outline: 2px solid var(--accent-pivot);
  outline-offset: 2px;
}

.sr-ext-close {
  flex: 0 0 auto;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--bg-elev);
  color: var(--text);
  font-size: 1.05rem;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease;
}
.sr-ext-close:hover { background: var(--bg-card); }

.sr-ext-empty {
  padding: 2.75rem 1.5rem;
  text-align: center;
  color: var(--text-dim);
  font-size: 0.98rem;
  line-height: 1.5;
}
.sr-ext-empty[hidden] { display: none; }

.sr-ext-reader-root {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  padding: 1.1rem 1.1rem 1.35rem;
}
.sr-ext-reader-root[hidden] { display: none; }

@media (max-width: 480px) {
  .sr-ext-scrim { padding: 0; }
  .sr-ext-card { max-width: 100%; border-radius: 0; min-height: 100vh; }
  .sr-ext-header { gap: 0.65rem; }
  .sr-ext-pick { padding-inline: 0.65rem; }
}
`;(function(){if(window.__SPEED_READER_CONTENT_LOADED__)return;window.__SPEED_READER_CONTENT_LOADED__=!0;var e=100,t=900,r={ArrowLeft:1,ArrowRight:1,ArrowUp:1,ArrowDown:1},s={P:1,H1:1,H2:1,H3:1,H4:1,H5:1,H6:1,LI:1,BLOCKQUOTE:1,PRE:1},i={NAV:1,FOOTER:1,ASIDE:1,SCRIPT:1,STYLE:1,NOSCRIPT:1,TEMPLATE:1},n=null,o=null,h=null,p=null,d=null,m=null,b=null,A=null,w=!1,I=!1,T=null,k=null,C=null,P=null,D=!1,R=!1,W=null,F=0,V=window===window.top,y=Math.random().toString(36).slice(2),Q=30000;function E(a){if(a.key===" "||a.key==="Spacebar")return!0;if(a.key==="r"||a.key==="R")return!0;if(a.key==="Escape"||a.key==="Esc")return!0;return!!r[a.key]}function L(a){return a.replace(/\s+/g," ").trim()}function u(a){var l=document.createElement("div");l.innerHTML=a;var g=[];function x(B){var U=B.children;for(var K=0;K<U.length;K++){var J=U[K];if(s[J.tagName]){var te=L(J.textContent||"");if(te)g.push(te)}else x(J)}}if(x(l),g.length)return g.join(`

`);return L(l.textContent||"")}function v(a){if(!a)return"";if(i[a.tagName])return"";var l=[];function g(x){if(i[x.tagName])return;if(s[x.tagName]){var B=L(x.innerText||x.textContent||"");if(B)l.push(B);return}var U=x.children;for(var K=0;K<U.length;K++)g(U[K])}if(g(a),l.length)return l.join(`

`);return L(a.innerText||a.textContent||"")}function _(){var a=document.querySelector("main")||document.querySelector("article")||document.querySelector("[role=main]")||document.body;return v(a)}function z(a){return!!(a&&(a.tagName==="IFRAME"||a.tagName==="FRAME"))}function O(a){try{return!a.contentDocument}catch(l){return!0}}function ne(){var a=document.querySelectorAll("iframe, frame"),l=0;for(var g=0;g<a.length;g++){var x=a[g].getBoundingClientRect();if(x.width*x.height<Q)continue;if(O(a[g]))l++}return l}function ce(a){var l=(a||"").trim();return l?l.split(/\s+/).length:0}function H(a){var l={rung:4,rungLabel:"Element",title:document.title||null,text:v(a)};if(z(a)&&O(a)&&!l.text.trim())l.needsFrameAccess=!0;return l}function ae(){var a=window.getSelection(),l=a&&!a.isCollapsed?a.toString():"";if(l&&l.trim())return{rung:1,rungLabel:"Selection",title:document.title||null,text:l};try{var g=document.cloneNode(!0),x=new Je.default(g).parse();if(x&&x.textContent&&L(x.textContent).length>0){var B=u(x.content||"")||L(x.textContent);return{rung:2,rungLabel:"Readability",title:x.title||document.title||null,text:B}}}catch(K){}var U=_();if(U&&U.trim())return{rung:3,rungLabel:"Fallback",title:document.title||null,text:U};return{rung:0,rungLabel:null,title:null,text:""}}function G(a){try{chrome.runtime.sendMessage(a,function(){chrome.runtime.lastError})}catch(l){}}function X(a){G({type:"open-grant",resume:a})}window.__SPEED_READER_API__={extract:function(){var a=ae();return a.words=ce(a.text),a.area=window.innerWidth*window.innerHeight,a.blockedFrames=V?ne():0,a}};function be(){return{get:function(a){return new Promise(function(l){try{chrome.storage.sync.get([a],function(g){if(chrome.runtime.lastError||!g){l(null);return}l(Object.prototype.hasOwnProperty.call(g,a)?g[a]:null)})}catch(g){l(null)}})},set:function(a,l){try{var g={};g[a]=l,chrome.storage.sync.set(g)}catch(x){}}}}function M(){return new Promise(function(a){try{chrome.storage.sync.get(["sr_wpm"],function(l){var g=l&&parseInt(l.sr_wpm,10);a(typeof g==="number"&&Number.isFinite(g)&&g>=e&&g<=t?g:300)})}catch(l){a(300)}})}function se(){return new Promise(function(a){try{chrome.storage.sync.get(["sr_theme"],function(l){var g=l&&l.sr_theme;a(g==="light"||g==="dark"?g:null)})}catch(l){a(null)}})}function ye(a,l){var g=l>0?a/l:0,x=Math.max(1,Math.round(g)),B=a.toLocaleString()+(a===1?" word":" words"),U=x+(x===1?" minute":" minutes");return B+", about "+U+" at "+l+" wpm"}function he(a){if(A)document.removeEventListener("keydown",A,!0),A=null;if(a&&b!==null)document.documentElement.style.overflow=b,b=null;if(n)n.remove();n=null,o=null,h=null,p=null,d=null,m=null}function fe(){F++,he(!0)}function me(){n=document.createElement("div"),n.setAttribute("data-speed-reader-overlay",""),n.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647;",document.documentElement.appendChild(n),o=n.attachShadow({mode:"closed"});var a=document.createElement("style");a.textContent=Ye+`
`+Ke,o.appendChild(a);var l=document.createElement("div");l.className="sr-ext-scrim",h=document.createElement("div"),h.className="sr-ext-card",h.tabIndex=-1;var g=document.createElement("div");g.className="sr-ext-header";var x=document.createElement("div");x.className="sr-ext-header-main";var B=document.createElement("span");B.className="sr-ext-rung";var U=document.createElement("span");U.className="sr-ext-title";var K=document.createElement("span");K.className="sr-ext-meta",x.appendChild(B),x.appendChild(U),x.appendChild(K);var J=document.createElement("div");J.className="sr-ext-header-actions";var te=document.createElement("button");te.type="button",te.className="sr-ext-pick",te.setAttribute("aria-label","Pick an element to speed read"),te.title="Pick an element",te.textContent="Pick element",te.addEventListener("click",function(){Ce(!1),chrome.runtime.sendMessage({type:"start-pick"},function(Re){if(chrome.runtime.lastError||!Re||!w)return;R=!!Re.frameAccess,S()})});var ie=document.createElement("button");ie.type="button",ie.className="sr-ext-close",ie.setAttribute("aria-label","Close speed reader"),ie.title="Close",ie.textContent=String.fromCharCode(215),ie.addEventListener("click",fe),J.appendChild(te),J.appendChild(ie),g.appendChild(x),g.appendChild(J);var ve=document.createElement("div");ve.className="sr-ext-empty",ve.hidden=!0,ve.textContent="Nothing readable found, select text instead.";var Se=document.createElement("div");return Se.className="sr-ext-reader-root",h.appendChild(g),h.appendChild(ve),h.appendChild(Se),l.appendChild(h),o.appendChild(l),{rungEl:B,titleEl:U,metaEl:K,emptyEl:ve,readerRootEl:Se}}function oe(){A=function(a){if(w)return;if(!E(a))return;if(a.preventDefault(),a.stopImmediatePropagation(),a.key==="Escape"||a.key==="Esc"){fe();return}if(!o)return;var l=new KeyboardEvent("keydown",{key:a.key,code:a.code,bubbles:!0,cancelable:!0});o.dispatchEvent(l)},document.addEventListener("keydown",A,!0)}async function de(a,l,g){var x=!!(l.text&&l.text.trim())&&!l.needsFrameAccess;if(a.emptyEl.hidden=x,a.readerRootEl.hidden=!x,!x){if(d)d.loadText("");if(n)n.setAttribute("data-rung",l.rungLabel||"Nothing found"),n.setAttribute("data-word-count","0");if(a.rungEl.textContent=l.rungLabel||"Nothing found",a.titleEl.textContent=document.title||"",a.metaEl.textContent="",l.needsFrameAccess){a.emptyEl.textContent=l.rung===4?"That element is an embedded frame from another site. Speed Reader needs your OK to read inside embedded frames.":"This page's text lives in an embedded frame from another site. Speed Reader needs your OK to read inside embedded frames.";var B=document.createElement("button");B.type="button",B.className="sr-ext-grant",B.textContent="Allow reading embedded frames",B.addEventListener("click",function(){X(l.rung===4?"pick":"page")}),a.emptyEl.appendChild(document.createElement("br")),a.emptyEl.appendChild(B)}else a.emptyEl.textContent=l.rung===4?"Nothing readable in that element, pick another.":"Nothing readable found, select text instead.";return}var U=we(l.text),K=await M();if(g!==F||a!==p)return;if(n)n.setAttribute("data-rung",l.rungLabel),n.setAttribute("data-word-count",String(U.words.length));if(a.rungEl.textContent=l.rungLabel,a.titleEl.textContent=l.title||document.title||"Untitled page",a.metaEl.textContent=ye(U.words.length,K),d)d.loadText(l.text);else{var J=m;if(!J){var te=o;J=Ve(a.readerRootEl,{storage:be(),keyEventTarget:te,initialText:{text:l.text,title:l.title||document.title||null}}).then(function(ve){return{handle:ve,refs:a,shadow:te}}),m=J}var ie=await J;if(m===J)m=null;if(ie.refs!==p||ie.shadow!==o){ie.handle.loadText("");return}if(g!==F||a!==p)return;d=ie.handle,d.loadText(l.text)}}async function le(a){var l=++F,g=!!(n&&n.style.display==="none"&&p);if(n&&!g)he(!1);if(b===null)b=document.documentElement.style.overflow;if(document.documentElement.style.overflow="hidden",g)n.style.display="";else{p=me();var x=await se();if(l!==F)return;if(x&&n)n.setAttribute("data-theme",x)}if(!A)oe();if(h)h.focus({preventScroll:!0});await de(p,a,l)}function ue(){return le(ae())}function ge(){return':host{all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;}*,*::before,*::after{box-sizing:border-box;}.highlight{display:none;position:fixed;pointer-events:none;border:2px solid #147888;background:rgba(20,120,136,.16);border-radius:3px;}.tag{position:absolute;left:-2px;top:0;transform:translateY(calc(-100% - 4px));max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:3px 7px;border-radius:999px;background:#147888;color:#fff;font:700 11px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;letter-spacing:.04em;text-transform:uppercase;box-shadow:0 2px 8px rgba(0,0,0,.22);}.banner{position:fixed;top:16px;left:50%;transform:translateX(-50%);max-width:calc(100vw - 32px);padding:9px 14px;border:1px solid rgba(255,255,255,.28);border-radius:999px;background:#173238;color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.28);font:600 13px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;text-align:center;white-space:nowrap;}.banner button{pointer-events:auto;margin-left:10px;padding:3px 10px;border:0;border-radius:999px;background:#4fb8c4;color:#08282c;cursor:pointer;font:700 12px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;}.banner button[hidden]{display:none;}'}function Y(){T=document.createElement("div"),T.setAttribute("data-speed-reader-picker",""),T.style.cssText="all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;",document.documentElement.appendChild(T);var a=T.attachShadow({mode:"open"}),l=document.createElement("style");if(l.textContent=ge(),k=document.createElement("div"),k.className="highlight",k.setAttribute("data-speed-reader-highlight",""),C=document.createElement("span"),C.className="tag",k.appendChild(C),a.appendChild(l),a.appendChild(k),!V)return;var g=document.createElement("div");g.className="banner",g.setAttribute("role","status"),g.appendChild(document.createTextNode("Click an element to read it. Esc to cancel.")),W=document.createElement("button"),W.type="button",W.textContent="Allow reading embedded frames",W.hidden=!0,g.appendChild(W),a.appendChild(g),S()}function S(){if(!W)return;W.hidden=R||ne()===0}function c(a){return z(a)&&(R||!O(a))}function f(){if(P=null,k)k.style.display="none";if(T)T.removeAttribute("data-target-tag")}function N(a){return!!(!a||a===T||a===n||T&&T.contains(a)||n&&n.contains(a))}function j(a){if(N(a)||!a.isConnected||c(a)){f();return}var l=a.getBoundingClientRect();if(l.width<=0||l.height<=0){f();return}if(!P)G({type:"pick-hover",token:y});P=a;var g=a.tagName?a.tagName.toLowerCase():"element";if(C)C.textContent=g,C.style.top=l.top<28?"100%":"0",C.style.transform=l.top<28?"translateY(4px)":"translateY(calc(-100% - 4px))";if(T)T.setAttribute("data-target-tag",g);if(k)k.style.display="block",k.style.left=l.left+"px",k.style.top=l.top+"px",k.style.width=l.width+"px",k.style.height=l.height+"px"}function Z(a,l){var g=document.elementFromPoint(a,l);return N(g)?null:g}function re(a){j(Z(a.clientX,a.clientY))}function pe(a){if(!a.relatedTarget||c(a.relatedTarget))f()}function ee(){if(P)j(P)}function q(a){a.preventDefault(),a.stopPropagation(),a.stopImmediatePropagation()}function Ee(a){if(q(a),W&&a.composedPath().indexOf(W)!==-1){X("pick");return}var l=Z(a.clientX,a.clientY)||P;if(l)rt(l)}function Le(a){if(a.key!=="Escape"&&a.key!=="Esc")return;q(a),xe(),G({type:V?"pick-ended":"pick-cancel"})}function Qe(){document.addEventListener("mousemove",re,!0),document.addEventListener("mouseover",re,!0),document.addEventListener("mouseout",pe,!0),document.addEventListener("click",Ee,!0),document.addEventListener("mousedown",q,!0),document.addEventListener("mouseup",q,!0),document.addEventListener("pointerdown",q,!0),document.addEventListener("pointerup",q,!0),document.addEventListener("auxclick",q,!0),document.addEventListener("contextmenu",q,!0),document.addEventListener("keydown",Le,!0),document.addEventListener("scroll",ee,!0),window.addEventListener("resize",ee)}function Ze(){document.removeEventListener("mousemove",re,!0),document.removeEventListener("mouseover",re,!0),document.removeEventListener("mouseout",pe,!0),document.removeEventListener("click",Ee,!0),document.removeEventListener("mousedown",q,!0),document.removeEventListener("mouseup",q,!0),document.removeEventListener("pointerdown",q,!0),document.removeEventListener("pointerup",q,!0),document.removeEventListener("auxclick",q,!0),document.removeEventListener("contextmenu",q,!0),document.removeEventListener("keydown",Le,!0),document.removeEventListener("scroll",ee,!0),window.removeEventListener("resize",ee)}function Ae(){if(Ze(),T)T.remove();T=null,k=null,C=null,W=null,P=null,w=!1}function et(){if(D=!1,!o||!d)return;var a=o.querySelector("#wordReadout"),l=a&&a.textContent.match(/Word ([\d,]+) \//),g=l?parseInt(l[1].replace(/,/g,""),10):0;if(n)n.setAttribute("data-last-picker-paused-word",String(g));var x=o.querySelector("#btnPlay");if(x&&x.getAttribute("aria-label")==="Pause"){if(D=!0,n)n.setAttribute("data-last-picker-resume-playback","true");if(x.click(),n)n.setAttribute("data-last-picker-player-state",x.getAttribute("aria-label")||"unknown");return}var B=o.querySelector("#countdownOverlay");if(!B||B.hidden){if(n)n.setAttribute("data-last-picker-resume-playback","false");if(n)n.setAttribute("data-last-picker-player-state","paused");return}if(n)n.setAttribute("data-last-picker-resume-playback","false");if(g>0){if(D=!0,n)n.setAttribute("data-last-picker-resume-playback","true");if(d.jumpToIndex(g-1),n)n.setAttribute("data-last-picker-player-state",B.hidden?"countdown-paused":"countdown-active")}}function tt(){var a=D;if(D=!1,!a||!o||!d)return;var l=o.querySelector("#btnPlay");if(l)l.click()}function Ce(a){if(w){if(R=!!a,S(),P)j(P);return}if(w=!0,R=!!a,I=!!n,n){if(et(),n.style.display="none",b!==null)document.documentElement.style.overflow=b}Y(),Qe()}function rt(a){if(!w||!a)return;var l=H(a);if(!V){Ae(),G({type:"picked",extraction:l});return}Pe(l),G({type:"pick-ended"})}function Pe(a){var l=w&&I;if(w)Ae();if(I=!1,D=!1,l&&n)document.documentElement.style.overflow="hidden";le(a).catch(function(g){if(console.error("Speed Reader: picked element failed to open.",g),n)n.style.display=""})}function xe(a){if(!w)return;var l=I;if(Ae(),I=!1,l&&n){if(n.style.display="",document.documentElement.style.overflow="hidden",h)h.focus({preventScroll:!0});if(a!==!1)tt();else D=!1}else D=!1}chrome.runtime.onMessage.addListener(function(a){if(!a)return;if(a.kind==="pick")Ce(a.frameAccess);else if(a.kind==="pick-cancel")xe();else if(a.kind==="pick-hover"){if(w&&a.token!==y)f()}else if(!V)return;else if(a.kind==="show"){if(w)xe(!1);le(a.extraction).catch(function(l){console.error("Speed Reader: overlay failed to open.",l)})}else if(a.kind==="picked")Pe(a.extraction);else if(a.kind==="page"||a.kind==="selection"){if(w)xe(!1);ue().catch(function(l){console.error("Speed Reader: overlay failed to open.",l)})}})})();})();
