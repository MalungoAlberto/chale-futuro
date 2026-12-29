(()=>{var o_=Object.defineProperty;var un=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var l_=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},c_=(i,e)=>{for(var t in e)o_(i,t,{get:e[t],enumerable:!0})};function u_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wm(i,e){let t=i.length;for(i.push(e);t>0;){let n=t-1>>1;if(i[n]<=e)break;i[t]=i[n],t=n}i[t]=e}function qm(i){let e=i[0],t=i.pop(),n=i.length;if(n===0)return e;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=t));)i[s]=i[r],s=r;return i[s]=t,e}function Ua(i,e){return new nx[i](e)}function ix(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $p(){let i=Ha("canvas");return i.style.display="block",i}function sx(i){rr=i}function rx(){return rr}function Wa(...i){let e="THREE."+i.shift();rr?rr("log",e,...i):console.log(e,...i)}function ax(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=ax(i);let e="THREE."+i.shift();if(rr)rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ft(...i){i=ax(i);let e="THREE."+i.shift();if(rr)rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bn(...i){let e=i.join(" ");e in Xm||(Xm[e]=!0,Ze(...i))}function ox(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function Jp(i,e){return(i%e+e)%e}function h_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function f_(i,e,t){return i!==e?(t-i)/(e-i):0}function nl(i,e,t){return(1-t)*i+t*e}function d_(i,e,t,n){return nl(i,e,1-Math.exp(-t*n))}function p_(i,e=1){return e-Math.abs(Jp(i,e*2)-e)}function m_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function g_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function x_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function v_(i,e){return i+Math.random()*(e-i)}function __(i){return i*(.5-Math.random())}function y_(i){i!==void 0&&(Ym=i);let e=Ym+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function M_(i){return i*Dr}function b_(i){return i*Ur}function S_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function w_(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function iu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function T_(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*u,o*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function A_(){let i={enabled:!0,workingColorSpace:Va,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Gt&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(s.r=Oa(s.r),s.g=Oa(s.g),s.b=Oa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Va]:{primaries:e,whitePoint:n,transfer:Ga,toXYZ:$m,fromXYZ:Jm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:$m,fromXYZ:Jm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),i}function Is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Md(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}function Ad(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Nd(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){wr.fromArray(i,r);let o=s.x*Math.abs(wr.x)+s.y*Math.abs(wr.y)+s.z*Math.abs(wr.z),l=e.dot(wr),c=t.dot(wr),u=n.dot(wr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function r0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function Ru(i,e,t,n,s,r){Ca.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Xo.x=r*Ca.x-s*Ca.y,Xo.y=s*Ca.x+r*Ca.y):Xo.copy(Ca),i.copy(e),i.x+=Xo.x,i.y+=Xo.y,i.applyMatrix4(hx)}function H_(i,e,t,n,s,r,a,o){let l;if(e.side===Un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Bs,o),l===null)return null;Vu.copy(o),Vu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vu);return c<t.near||c>t.far?null:{distance:c,point:Vu.clone(),object:i}}function Gu(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Nu),i.getVertexAttribute("position",l,Uu),i.getVertexAttribute("position",c,Fu);let u=H_(i,e,t,n,Nu,Uu,Fu,p0);if(u){let f=new I;ar.getBarycoord(p0,Nu,Uu,Fu,f),s&&(i.getVertexAttribute("uv",o,Ou),i.getVertexAttribute("uv",l,Bu),i.getVertexAttribute("uv",c,zu),u.uv=new xe().addScaledVector(Ou,f.x).addScaledVector(Bu,f.y).addScaledVector(zu,f.z)),r&&(i.getVertexAttribute("uv1",o,Ou),i.getVertexAttribute("uv1",l,Bu),i.getVertexAttribute("uv1",c,zu),u.uv1=new xe().addScaledVector(Ou,f.x).addScaledVector(Bu,f.y).addScaledVector(zu,f.z)),a&&(i.getVertexAttribute("normal",o,h0),i.getVertexAttribute("normal",l,f0),i.getVertexAttribute("normal",c,d0),u.normal=new I().addScaledVector(h0,f.x).addScaledVector(f0,f.y).addScaledVector(d0,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};ar.getNormal(Nu,Uu,Fu,h.normal),u.face=h,u.barycoord=f}return u}function Y_(i,e){return i-e}function Z_(i,e){return i.z-e.z}function $_(i,e){return e.z-i.z}function ey(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,i.getComponent(r,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function ls(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}function $u(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(wh.fromBufferAttribute(o,s),Th.fromBufferAttribute(o,r),t.distanceSqToSegment(wh,Th,qd,A0)>n)return;qd.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qd);if(!(c<e.near||c>e.far))return{distance:c,point:A0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function P0(i,e,t,n,s,r,a){let o=sp.distanceSqToPoint(i);if(o<t){let l=new I;sp.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Qp(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function D0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function ty(i,e){let t=1-i;return t*t*e}function ny(i,e){return 2*(1-i)*i*e}function iy(i,e){return i*i*e}function il(i,e,t,n){return ty(i,e)+ny(i,t)+iy(i,n)}function sy(i,e){let t=1-i;return t*t*t*e}function ry(i,e){let t=1-i;return 3*t*t*i*e}function ay(i,e){return 3*(1-i)*i*i*e}function oy(i,e){return i*i*i*e}function sl(i,e,t,n,s){return sy(i,e)+ry(i,t)+ay(i,n)+oy(i,s)}function ly(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=fx(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=dy(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,f=l;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Dl(r,a,t,o,l,c,0),a}function fx(i,e,t,n,s){let r;if(s===wy(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=N0(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=N0(a/n|0,i[a],i[a+1],r);return r&&oo(r,r.next)&&(Ul(r),r=r.next),r}function Hr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(oo(t,t.next)||hn(t.prev,t,t.next)===0)){if(Ul(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Dl(i,e,t,n,s,r,a){if(!i)return;!a&&r&&vy(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?uy(i,n,s,r):cy(i)){e.push(l.i,i.i,c.i),Ul(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=hy(Hr(i),e),Dl(i,e,t,n,s,r,2)):a===2&&fy(i,e,t,n,s,r):Dl(Hr(i),e,t,n,s,r,1);break}}}function cy(i){let e=i.prev,t=i,n=i.next;if(hn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Qo(s,o,r,l,a,c,p.x,p.y)&&hn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function uy(i,e,t,n){let s=i.prev,r=i,a=i.next;if(hn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(u,f,h),v=Math.max(o,l,c),m=Math.max(u,f,h),g=rp(d,p,e,t,n),_=rp(v,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Qo(o,u,l,f,c,h,M.x,M.y)&&hn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Qo(o,u,l,f,c,h,y.x,y.y)&&hn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Qo(o,u,l,f,c,h,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Qo(o,u,l,f,c,h,y.x,y.y)&&hn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function hy(i,e){let t=i;do{let n=t.prev,s=t.next.next;!oo(n,s)&&px(n,t,t.next,s)&&Nl(n,s)&&Nl(s,n)&&(e.push(n.i,t.i,s.i),Ul(t),Ul(t.next),t=i=s),t=t.next}while(t!==i);return Hr(t)}function fy(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&My(a,o)){let l=mx(a,o);a=Hr(a,a.next),l=Hr(l,l.next),Dl(a,e,t,n,s,r,0),Dl(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function dy(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=fx(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(yy(c))}s.sort(py);for(let r=0;r<s.length;r++)t=my(s[r],t);return t}function py(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function my(i,e){let t=gy(i,e);if(!t)return e;let n=mx(t,i);return Hr(n,n.next),Hr(t,t.next)}function gy(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(oo(i,t))return t;do{if(oo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&dx(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Nl(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&xy(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function xy(i,e){return hn(i.prev,i,e.prev)<0&&hn(e.next,i,i.next)<0}function vy(i,e,t,n){let s=i;do s.z===0&&(s.z=rp(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_y(s)}function _y(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function rp(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function dx(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Qo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&dx(i,e,t,n,s,r,a,o)}function My(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!by(i,e)&&(Nl(i,e)&&Nl(e,i)&&Sy(i,e)&&(hn(i.prev,i,e.prev)||hn(i,e.prev,e))||oo(i,e)&&hn(i.prev,i,i.next)>0&&hn(e.prev,e,e.next)>0)}function hn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function oo(i,e){return i.x===e.x&&i.y===e.y}function px(i,e,t,n){let s=nh(hn(i,e,t)),r=nh(hn(i,e,n)),a=nh(hn(t,n,i)),o=nh(hn(t,n,e));return!!(s!==r&&a!==o||s===0&&th(i,t,e)||r===0&&th(i,n,e)||a===0&&th(t,i,n)||o===0&&th(t,e,n))}function th(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function nh(i){return i>0?1:i<0?-1:0}function by(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&px(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Nl(i,e){return hn(i.prev,i,i.next)<0?hn(i,e,i.next)>=0&&hn(i,i.prev,e)>=0:hn(i,e,i.prev)<0||hn(i,i.next,e)<0}function Sy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mx(i,e){let t=ap(i.i,i.x,i.y),n=ap(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function N0(i,e,t,n){let s=ap(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ul(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ap(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wy(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function U0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function F0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Ay(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Ey(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function O0(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}function ra(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(z0(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(z0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yn(i){let e={};for(let t=0;t<i.length;t++){let n=ra(i[t]);for(let s in n)e[s]=n[s]}return e}function z0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function em(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}function Gi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function gx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function lp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function xx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function Iy(i,e,t,n,s=30){let r=i.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],u=c.getValueSize(),f=[],h=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*s;if(!(p<t||p>=n)){f.push(c.times[d]);for(let v=0;v<u;++v)h.push(c.values[d*u+v])}}f.length!==0&&(c.times=Gi(f,c.times.constructor),c.values=Gi(h,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function Ly(i,e=0,t=i,n=30){n<=0&&(n=30);let s=t.tracks.length,r=e/n;for(let a=0;a<s;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let u=0,f=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);let h=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let p=o.times.length-1,v;if(r<=o.times[0]){let g=u,_=f-u;v=o.values.slice(g,_)}else if(r>=o.times[p]){let g=p*f+u,_=g+f-u;v=o.values.slice(g,_)}else{let g=o.createInterpolant();g.evaluate(r),v=g.resultBuffer.slice()}l==="quaternion"&&new gn().fromArray(v).normalize().conjugate().toArray(v);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let _=0;_<d;_+=4){let M=g*d+_;gn.multiplyQuaternionsFlat(c.values,M,v,0,c.values,M)}else{let _=g*d+h,M=d-h*2;for(let y=0;y<M;++y)c.values[_+y]-=v[y]}}return i.blendMode=zf,i}function vx(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Dy(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ny(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=vx(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Dy(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function k0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function V0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Uy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zr;case"vector":case"vector2":case"vector3":case"vector4":return mo;case"color":return po;case"quaternion":return $r;case"bool":case"boolean":return ds;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Fy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Uy(i.type);if(i.times===void 0){let n=[],s=[];xx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Fa(i.settings)&&(t.settings={inTangents:Gi(i.settings.inTangents,Float32Array),outTangents:Gi(i.settings.outTangents,Float32Array)}),t}function G0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function By(){this._document.hidden===!1&&this.reset()}function eg(i,e){return i.distance-e.distance}function pp(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)pp(r[a],e,t,!0)}}function _x(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(..._x(i.children[t]));return e}function pn(i,e,t,n,s,r,a){uh.set(s,r,a).unproject(n);let o=e[i];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,u=o.length;c<u;c++)l.setXYZ(o[c],uh.x,uh.y,uh.z)}}function e1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function t1(i){Math.abs(i)>65504&&Ze("DataUtils.toHalfFloat(): Value out of range."),i=yt(i,-65504,65504),Ps.floatView[0]=i;let e=Ps.uint32View[0],t=e>>23&511;return Ps.baseTable[t]+((e&8388607)>>Ps.shiftTable[t])}function n1(i){let e=i>>10;return Ps.uint32View[0]=Ps.mantissaTable[Ps.offsetTable[e]+(i&1023)]+Ps.exponentTable[e],Ps.floatView[0]}function i1(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function s1(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function r1(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function qf(i,e,t,n){let s=a1(n);switch(t){case Of:return i*e;case bc:return i*e/s.components*s.byteLength;case To:return i*e/s.components*s.byteLength;case zs:return i*e*2/s.components*s.byteLength;case Sc:return i*e*2/s.components*s.byteLength;case Bf:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case wc:return i*e*4/s.components*s.byteLength;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:case Cc:return Math.max(i,16)*Math.max(e,8)/4;case Tc:case Ec:return Math.max(i,8)*Math.max(e,8)/2;case Rc:case Pc:case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ic:case Po:case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $c:case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Io:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a1(i){switch(i){case jn:case Df:return{byteLength:1,components:1};case sa:case Nf:case Kt:return{byteLength:2,components:1};case yc:case Mc:return{byteLength:2,components:4};case Qn:case _c:case En:return{byteLength:4,components:1};case Uf:case Ff:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var mp,cg,ug,gp,Mf,xp,hg,fg,dr,vp,ea,Bs,Un,Vn,ms,ta,Mo,bf,Sf,mc,dg,pr,_p,yp,Mp,bp,Sp,gc,wp,Tp,wf,bo,Ap,Ep,Cp,Rp,Pp,Ip,Lp,Dp,Np,rl,al,ol,Nr,ll,cl,ul,hl,So,Up,Fp,vi,Tf,Af,Ef,Cf,Rf,Pf,If,dh,Op,xc,Ii,gs,na,ia,ir,Jn,Ba,nn,wo,pg,vc,mg,Jt,Lf,gg,ci,xg,jn,Df,Nf,sa,_c,Qn,En,Kt,yc,Mc,mr,Uf,Ff,Of,Bf,Dn,Wi,Zi,bc,To,zs,Sc,vg,wc,Ao,Eo,Co,Ro,Tc,Ac,Ec,Cc,Rc,Pc,Ic,Lc,Dc,Po,Nc,Uc,Fc,Oc,Bc,zc,kc,Vc,Gc,Hc,Wc,qc,Xc,Yc,Zc,$c,Jc,Kc,jc,Qc,Io,eu,Bp,zp,kp,za,fl,el,ph,tr,nr,ka,tu,zf,_g,yg,Mg,Vp,bg,Sg,wg,xs,Gp,_i,Ln,Va,Ga,Gt,Tg,Ag,Eg,Cg,tl,Rg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Vg,Hp,Wp,qp,Xp,kf,Yp,Zp,Vf,Gf,nu,Gg,Hg,Wg,qg,Xg,Yg,Zg,$g,Jg,Hf,si,sr,Kg,jg,Qg,ex,tx,nx,Xm,rr,lx,ri,Wn,Ym,Dr,Ur,cx,xe,gn,I,_d,Zm,Mt,yd,$m,Jm,Lt,ma,dl,E_,mi,mh,C_,bd,sn,Dt,qa,Yt,Fr,gh,Ls,xh,dt,ga,Bi,R_,P_,Js,_u,di,Km,jm,Ei,Or,I_,Qm,xa,ws,yu,Vo,L_,D_,e0,t0,n0,i0,N_,va,Sd,wd,Td,Bt,Tn,U_,Br,ux,zi,br,ze,qn,pl,ml,qi,ki,Ts,Ed,As,_a,ya,s0,Cd,Rd,Pd,Id,Ld,Dd,ar,An,Es,Vi,Mu,Ma,ba,Sa,Ks,js,Sr,Go,bu,Su,wr,F_,_n,wu,O_,At,vh,_h,yh,Mh,Xa,bh,Ya,Sh,Xe,B_,Ho,Ud,yn,z_,wi,Fd,wa,pi,Wo,as,Tu,Au,xt,zr,$n,or,Od,k_,V_,Ti,G_,Mn,Za,Ta,qo,Aa,Ea,Ca,Xo,hx,Eu,Yo,Cu,a0,Bd,o0,gl,Pu,l0,xl,Cs,zd,Iu,Lu,Ds,ai,c0,Tr,Du,u0,Nu,Uu,Fu,h0,f0,d0,Ou,Bu,zu,kd,ku,p0,Vu,Ot,Zo,m0,g0,x0,$o,Hu,Vd,v0,Gd,vl,$a,zn,_0,W_,_l,Ns,Ra,y0,Wu,M0,q_,Jo,Ko,kr,Ar,X_,qu,us,b0,Ja,ip,ii,J_,K_,j_,Xu,os,Hd,S0,w0,Q_,Wd,Xn,Yu,yl,Nn,wh,Th,T0,jo,Zu,qd,A0,Xi,E0,C0,gi,Ml,Ka,R0,sp,Ju,Ku,bl,Sl,Ah,Eh,Vr,Ch,Rh,lr,Ph,Ih,Ci,ja,Qa,hs,wl,Tl,eo,to,Us,Al,ju,Qu,Xd,eh,El,oi,Gr,Cl,I0,L0,Yd,Zd,$d,Rl,no,Pl,io,Il,so,ro,ao,Lh,Ll,cr,fs,op,Ai,Wr,Ty,qr,Fl,lo,li,Xr,Ol,ur,Bl,zl,kl,Vl,Gl,B0,Hl,gr,Ry,Py,Ht,co,Fs,Yr,Wl,ql,Xl,Yl,uo,ho,Zl,$l,Dh,Os,Jl,fo,Kl,jl,Kn,ds,po,Zr,Ql,$r,ps,mo,hr,Hi,go,tm,kn,Rs,cp,Ri,Nh,Uh,Pa,fr,Fh,Oh,Bh,Yi,ec,Jd,H0,W0,Jr,ih,sh,cs,Kr,Qs,q0,X0,mn,up,tc,hp,nc,xi,fp,jr,ic,sc,xo,rc,Y0,ac,vo,oc,lc,cc,Kd,zh,Oy,Z0,$0,jd,kh,rh,_o,Vh,J0,K0,Er,Gh,Ia,La,Pi,uc,Qr,Cr,Qd,zy,Rr,Pr,Hh,hc,Ir,j0,ky,Lr,Wh,qh,fc,nm,Vy,im,Gy,Hy,Wy,qy,Xy,Yy,Zy,ah,dp,Xt,Xh,dc,$y,Yh,Zh,$h,Jy,Jh,Kh,Q0,jh,Qh,ef,tf,nf,tg,pc,ng,oh,Da,Na,ep,Ky,jy,sf,ig,rf,er,lh,tp,af,of,Qy,sg,rg,lf,cf,uf,ag,ch,og,hf,uh,dn,ff,hh,df,pf,mf,lg,fh,np,gf,xf,vf,_f,Ps,yo,yf,sm=un(()=>{mp="188",cg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ug={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gp=0,Mf=1,xp=2,hg=3,fg=0,dr=1,vp=2,ea=3,Bs=0,Un=1,Vn=2,ms=0,ta=1,Mo=2,bf=3,Sf=4,mc=5,dg=6,pr=100,_p=101,yp=102,Mp=103,bp=104,Sp=200,gc=201,wp=202,Tp=203,wf=204,bo=205,Ap=206,Ep=207,Cp=208,Rp=209,Pp=210,Ip=211,Lp=212,Dp=213,Np=214,rl=0,al=1,ol=2,Nr=3,ll=4,cl=5,ul=6,hl=7,So=0,Up=1,Fp=2,vi=0,Tf=1,Af=2,Ef=3,Cf=4,Rf=5,Pf=6,If=7,dh="attached",Op="detached",xc=300,Ii=301,gs=302,na=303,ia=304,ir=1e3,Jn=1001,Ba=1002,nn=1003,wo=1004,pg=1004,vc=1005,mg=1005,Jt=1006,Lf=1007,gg=1007,ci=1008,xg=1008,jn=1009,Df=1010,Nf=1011,sa=1012,_c=1013,Qn=1014,En=1015,Kt=1016,yc=1017,Mc=1018,mr=1020,Uf=35902,Ff=35899,Of=1021,Bf=1022,Dn=1023,Wi=1026,Zi=1027,bc=1028,To=1029,zs=1030,Sc=1031,vg=1032,wc=1033,Ao=33776,Eo=33777,Co=33778,Ro=33779,Tc=35840,Ac=35841,Ec=35842,Cc=35843,Rc=36196,Pc=37492,Ic=37496,Lc=37488,Dc=37489,Po=37490,Nc=37491,Uc=37808,Fc=37809,Oc=37810,Bc=37811,zc=37812,kc=37813,Vc=37814,Gc=37815,Hc=37816,Wc=37817,qc=37818,Xc=37819,Yc=37820,Zc=37821,$c=36492,Jc=36494,Kc=36495,jc=36283,Qc=36284,Io=36285,eu=36286,Bp=2200,zp=2201,kp=2202,za=2300,fl=2301,el=2302,ph=2303,tr=2400,nr=2401,ka=2402,tu=2500,zf=2501,_g=0,yg=1,Mg=2,Vp=3200,bg=3201,Sg=3202,wg=3203,xs=0,Gp=1,_i="",Ln="srgb",Va="srgb-linear",Ga="linear",Gt="srgb",Tg="",Ag="rg",Eg="ga",Cg=0,tl=7680,Rg=7681,Pg=7682,Ig=7683,Lg=34055,Dg=34056,Ng=5386,Ug=512,Fg=513,Og=514,Bg=515,zg=516,kg=517,Vg=518,Hp=519,Wp=512,qp=513,Xp=514,kf=515,Yp=516,Zp=517,Vf=518,Gf=519,nu=35044,Gg=35048,Hg=35040,Wg=35045,qg=35049,Xg=35041,Yg=35046,Zg=35050,$g=35042,Jg="100",Hf="300 es",si=2e3,sr=2001,Kg={COMPUTE:"compute",RENDER:"render"},jg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Qg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},ex={TEXTURE_COMPARE:"depthTextureCompare"},tx={NONE:0,SHARED:1,FULL:2};nx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nx.Float16Array=Float16Array);Xm={},rr=null;lx={[rl]:rl,[ol]:ul,[ll]:ll,[Nr]:cl,[al]:al,[ul]:ol,[hl]:hl,[cl]:Nr},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ym=1234567,Dr=Math.PI/180,Ur=180/Math.PI;cx={DEG2RAD:Dr,RAD2DEG:Ur,generateUUID:Li,clamp:yt,euclideanModulo:Jp,mapLinear:h_,inverseLerp:f_,lerp:nl,damp:d_,pingpong:p_,smoothstep:m_,smootherstep:g_,randInt:x_,randFloat:v_,randFloatSpread:__,seededRandom:y_,degToRad:M_,radToDeg:b_,isPowerOfTwo:S_,ceilPowerOfTwo:w_,floorPowerOfTwo:iu,setQuaternionFromProperEuler:T_,normalize:jp,denormalize:Kp},xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*v;m<0&&(h=-h,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+v*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-o*d,e[t+2]=c*p+u*d+o*h-l*f,e[t+3]=u*p-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _d.copy(this).projectOnVector(e),this.sub(_d)}reflect(e){return this.sub(_d.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_d=new I,Zm=new gn,Mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],M=s[4],y=s[7],T=s[2],w=s[5],x=s[8];return r[0]=a*v+o*_+l*T,r[3]=a*m+o*M+l*w,r[6]=a*g+o*y+l*x,r[1]=c*v+u*_+f*T,r[4]=c*m+u*M+f*w,r[7]=c*g+u*y+f*x,r[2]=h*v+d*_+p*T,r[5]=h*m+d*M+p*w,r[8]=h*g+d*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yd.makeScale(e,t)),this}rotate(e){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yd.makeRotation(-e)),this}translate(e,t){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yd=new Mt,$m=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jm=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Lt=A_();dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ma===void 0&&(ma=Ha("canvas")),ma.width=e.width,ma.height=e.height;let s=ma.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ma}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ha("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Is(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Is(t[n]/255)*255):t[n]=Is(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},E_=0,mi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Md(s[a].image)):r.push(Md(s[a]))}else r=Md(s);n.url=r}return t||(e.images[this.uuid]=n),n}};mh=class extends mi{constructor(e=null){Bn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},C_=0,bd=new I,sn=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=Jt,a=ci,o=Dn,l=jn,c=i.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=Li(),this.name="",this.source=new mi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bd).x}get height(){return this.source.getSize(bd).y}get depth(){return this.source.getSize(bd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ir:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ir:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=xc;sn.DEFAULT_ANISOTROPY=1;Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,T=(g+1)/2,w=(u+h)/4,x=(f+v)/4,b=(p+m)/4;return M>y&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=x/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-v)/_,this.z=(h-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fr=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gh=class extends Yt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Fr(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Ls=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},xh=class extends Yt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ls(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},dt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,f,h,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,h,d,p,v,m)}set(e,t,n,s,r,a,o,l,c,u,f,h,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ga.setFromMatrixColumn(e,0).length(),r=1/ga.setFromMatrixColumn(e,1).length(),a=1/ga.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,v=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h-v*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,v=o*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=v-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-v*f}else if(e.order==="XZY"){let h=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R_,e,P_)}lookAt(e,t,n){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Js.crossVectors(n,di),Js.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Js.crossVectors(n,di)),Js.normalize(),_u.crossVectors(di,Js),s[0]=Js.x,s[4]=_u.x,s[8]=di.x,s[1]=Js.y,s[5]=_u.y,s[9]=di.y,s[2]=Js.z,s[6]=_u.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],M=n[7],y=n[11],T=n[15],w=s[0],x=s[4],b=s[8],P=s[12],C=s[1],F=s[5],X=s[9],B=s[13],q=s[2],K=s[6],se=s[10],J=s[14],ue=s[3],ee=s[7],de=s[11],Le=s[15];return r[0]=a*w+o*C+l*q+c*ue,r[4]=a*x+o*F+l*K+c*ee,r[8]=a*b+o*X+l*se+c*de,r[12]=a*P+o*B+l*J+c*Le,r[1]=u*w+f*C+h*q+d*ue,r[5]=u*x+f*F+h*K+d*ee,r[9]=u*b+f*X+h*se+d*de,r[13]=u*P+f*B+h*J+d*Le,r[2]=p*w+v*C+m*q+g*ue,r[6]=p*x+v*F+m*K+g*ee,r[10]=p*b+v*X+m*se+g*de,r[14]=p*P+v*B+m*J+g*Le,r[3]=_*w+M*C+y*q+T*ue,r[7]=_*x+M*F+y*K+T*ee,r[11]=_*b+M*X+y*se+T*de,r[15]=_*P+M*B+y*J+T*Le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],_=l*d-c*h,M=o*d-c*f,y=o*h-l*f,T=a*d-c*u,w=a*h-l*u,x=a*f-o*u;return t*(v*_-m*M+g*y)-n*(p*_-m*T+g*w)+s*(p*M-v*T+g*x)-r*(p*y-v*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=t*o-n*a,M=t*l-s*a,y=t*c-r*a,T=n*l-s*o,w=n*c-r*o,x=s*c-r*l,b=u*v-f*p,P=u*m-h*p,C=u*g-d*p,F=f*m-h*v,X=f*g-d*v,B=h*g-d*m,q=_*B-M*X+y*F+T*C-w*P+x*b;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/q;return e[0]=(o*B-l*X+c*F)*K,e[1]=(s*X-n*B-r*F)*K,e[2]=(v*x-m*w+g*T)*K,e[3]=(h*w-f*x-d*T)*K,e[4]=(l*C-a*B-c*P)*K,e[5]=(t*B-s*C+r*P)*K,e[6]=(m*y-p*x-g*M)*K,e[7]=(u*x-h*y+d*M)*K,e[8]=(a*X-o*C+c*b)*K,e[9]=(n*C-t*X-r*b)*K,e[10]=(p*w-v*y+g*_)*K,e[11]=(f*y-u*w-d*_)*K,e[12]=(o*P-a*F-l*b)*K,e[13]=(t*F-n*P+s*b)*K,e[14]=(v*M-p*T-m*_)*K,e[15]=(u*T-f*M+h*_)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,p=r*f,v=a*u,m=a*f,g=o*f,_=l*c,M=l*u,y=l*f,T=n.x,w=n.y,x=n.z;return s[0]=(1-(v+g))*T,s[1]=(d+y)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(h+g))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(p+M)*x,s[9]=(m-_)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ga.set(s[0],s[1],s[2]).length(),o=ga.set(s[4],s[5],s[6]).length(),l=ga.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bi.copy(this);let c=1/a,u=1/o,f=1/l;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=u,Bi.elements[5]*=u,Bi.elements[6]*=u,Bi.elements[8]*=f,Bi.elements[9]*=f,Bi.elements[10]*=f,t.setFromRotationMatrix(Bi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=si,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===si)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===sr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=si,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===si)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===sr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ga=new I,Bi=new dt,R_=new I(0,0,0),P_=new I(1,1,1),Js=new I,_u=new I,di=new I,Km=new dt,jm=new gn,Ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Km.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Km,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jm.setFromEuler(this),this.setFromQuaternion(jm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},I_=0,Qm=new I,xa=new gn,ws=new dt,yu=new I,Vo=new I,L_=new I,D_=new gn,e0=new I(1,0,0),t0=new I(0,1,0),n0=new I(0,0,1),i0={type:"added"},N_={type:"removed"},va={type:"childadded",child:null},Sd={type:"childremoved",child:null},wd=!0,Td=!0,Bt=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Ei,n=new gn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Mt}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=wd,this.matrixWorldAutoUpdate=Td,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.multiply(xa),this}rotateOnWorldAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.premultiply(xa),this}rotateX(e){return this.rotateOnAxis(e0,e)}rotateY(e){return this.rotateOnAxis(t0,e)}rotateZ(e){return this.rotateOnAxis(n0,e)}translateOnAxis(e,t){return Qm.copy(e).applyQuaternion(this.quaternion),this.position.add(Qm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(e0,e)}translateY(e){return this.translateOnAxis(t0,e)}translateZ(e){return this.translateOnAxis(n0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yu.copy(e):yu.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(Vo,yu,this.up):ws.lookAt(yu,Vo,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),xa.setFromRotationMatrix(ws),this.quaternion.premultiply(xa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(i0),va.child=e,this.dispatchEvent(va),va.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(N_),Sd.child=e,this.dispatchEvent(Sd),Sd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ws.multiply(e.parent.matrixWorld)),e.applyMatrix4(ws),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(i0),va.child=e,this.dispatchEvent(va),va.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,L_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,D_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Td}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Td=e}};Bt.DEFAULT_UP=new I(0,1,0);Tn=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},U_={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ux={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},br={h:0,s:0,l:0};ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Lt.workingColorSpace){if(e=Jp(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ad(a,r,e+1/3),this.g=Ad(a,r,e),this.b=Ad(a,r,e-1/3)}return Lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let n=ux[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return Lt.workingToColorSpace(qn.copy(this),e),Math.round(yt(qn.r*255,0,255))*65536+Math.round(yt(qn.g*255,0,255))*256+Math.round(yt(qn.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(qn.copy(this),t);let n=qn.r,s=qn.g,r=qn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Ln){Lt.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,s=qn.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(br),zi.s===0&&(zi.h=br.h),br.s===0&&(br.h=zi.h);let n=nl(zi.h,br.h,t),s=nl(zi.s,br.s,t),r=nl(zi.l,br.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new ze;ze.NAMES=ux;pl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ml=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qi=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ki=new I,Ts=new I,Ed=new I,As=new I,_a=new I,ya=new I,s0=new I,Cd=new I,Rd=new I,Pd=new I,Id=new Dt,Ld=new Dt,Dd=new Dt,ar=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ki.subVectors(e,t),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ki.subVectors(s,t),Ts.subVectors(n,t),Ed.subVectors(e,t);let a=ki.dot(ki),o=ki.dot(Ts),l=ki.dot(Ed),c=Ts.dot(Ts),u=Ts.dot(Ed),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,As)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,As.x),l.addScaledVector(a,As.y),l.addScaledVector(o,As.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Id.setScalar(0),Ld.setScalar(0),Dd.setScalar(0),Id.fromBufferAttribute(e,t),Ld.fromBufferAttribute(e,n),Dd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Id,r.x),a.addScaledVector(Ld,r.y),a.addScaledVector(Dd,r.z),a}static isFrontFacing(e,t,n,s){return ki.subVectors(n,t),Ts.subVectors(e,t),ki.cross(Ts).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),Ts.subVectors(this.a,this.b),ki.cross(Ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;_a.subVectors(s,n),ya.subVectors(r,n),Cd.subVectors(e,n);let l=_a.dot(Cd),c=ya.dot(Cd);if(l<=0&&c<=0)return t.copy(n);Rd.subVectors(e,s);let u=_a.dot(Rd),f=ya.dot(Rd);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(_a,a);Pd.subVectors(e,r);let d=_a.dot(Pd),p=ya.dot(Pd);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ya,o);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return s0.subVectors(r,s),o=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(s0,o);let g=1/(m+v+h);return a=v*g,o=h*g,t.copy(n).addScaledVector(_a,a).addScaledVector(ya,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vi):Vi.fromBufferAttribute(r,a),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mu.copy(n.boundingBox)),Mu.applyMatrix4(e.matrixWorld),this.union(Mu)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Go),bu.subVectors(this.max,Go),Ma.subVectors(e.a,Go),ba.subVectors(e.b,Go),Sa.subVectors(e.c,Go),!Nd(F_,Ma,ba,Sa,bu)))return!1;Ks.subVectors(ba,Ma),js.subVectors(Sa,ba),Sr.subVectors(Ma,Sa);let t=[0,-Ks.z,Ks.y,0,-js.z,js.y,0,-Sr.z,Sr.y,Ks.z,0,-Ks.x,js.z,0,-js.x,Sr.z,0,-Sr.x,-Ks.y,Ks.x,0,-js.y,js.x,0,-Sr.y,Sr.x,0];return Nd(t,Ma,ba,Sa,bu)?(Su.crossVectors(Ks,js),t=[Su.x,Su.y,Su.z],Nd(t,Ma,ba,Sa,bu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Es=[new I,new I,new I,new I,new I,new I,new I,new I],Vi=new I,Mu=new An,Ma=new I,ba=new I,Sa=new I,Ks=new I,js=new I,Sr=new I,Go=new I,bu=new I,Su=new I,wr=new I,F_=[1,0,0,0,1,0,0,0,1];_n=new I,wu=new xe,O_=0,At=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nu,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?Wf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wu.fromBufferAttribute(this,t),wu.applyMatrix3(e),this.setXY(t,wu.x,wu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jp(e,this.array)}},vh=class extends At{constructor(e,t,n){super(new Int8Array(e),t,n)}},_h=class extends At{constructor(e,t,n){super(new Uint8Array(e),t,n)}},yh=class extends At{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Mh=class extends At{constructor(e,t,n){super(new Int16Array(e),t,n)}},Xa=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}},bh=class extends At{constructor(e,t,n){super(new Int32Array(e),t,n)}},Ya=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sh=class extends At{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(Bn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},Xe=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},B_=new An,Ho=new I,Ud=new I,yn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):B_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);let t=Ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ho,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(Ud)),this.expandByPoint(Ho.copy(e.center).sub(Ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},z_=0,wi=new dt,Fd=new Bt,wa=new I,pi=new An,Wo=new An,as=new I,Tu=new I,Au=new I,xt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z_++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(u_(e)?Ya:Xa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,n){return wi.makeTranslation(e,t,n),this.applyMatrix4(wi),this}scale(e,t,n){return wi.makeScale(e,t,n),this.applyMatrix4(wi),this}lookAt(e){return Fd.lookAt(e),Fd.updateMatrix(),this.applyMatrix4(Fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tu.addVectors(this.boundingBox.min,pi.min),Au.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Tu),this.boundingBox.expandByPoint(Au)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Wo.setFromBufferAttribute(o),this.morphTargetsRelative?(Tu.addVectors(pi.min,Wo.min),Au.addVectors(pi.max,Wo.max),pi.expandByPoint(Tu),pi.expandByPoint(Au)):(pi.expandByPoint(Wo.min),pi.expandByPoint(Wo.max))}pi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)as.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(as));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)as.fromBufferAttribute(o,c),l&&(wa.fromBufferAttribute(e,c),as.add(wa)),s=Math.max(s,n.distanceToSquared(as))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;let u=new I,f=new I,h=new I,d=new xe,p=new xe,v=new xe,m=new I,g=new I;function _(P,C,F){c[P]=c[C]=c[F]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,C),h.fromBufferAttribute(n,F),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,F),f.sub(u),h.sub(u),p.sub(d),v.sub(d);let X=1/(p.x*v.y-v.x*p.y);isFinite(X)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(X),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(X),o[P].add(m),o[C].add(m),o[F].add(m),l[P].add(g),l[C].add(g),l[F].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,C=M.length;P<C;++P){let F=M[P],X=F.start,B=F.count;for(let q=X,K=Math.min(e.count,X+B);q<K;q+=3)_(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let y=new I,T=new I,w=new I,x=new I;function b(P){w.fromBufferAttribute(s,P),x.copy(w);let C=o[P];y.copy(C),y.sub(w.multiplyScalar(w.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,C);let X=T.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,X)}for(let P=0,C=n.count;P<C;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,f=new I;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)as.fromBufferAttribute(e,t),as.normalize(),e.setXYZ(t,as.x,as.y,as.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new At(h,u,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=r0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=r0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};$n=new I,or=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Wf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jp(e,this.data.array)}},Od=new I,k_=new I,V_=new Mt,Ti=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Od.subVectors(n,t).cross(k_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Od),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||V_.getNormalMatrix(e),s=this.coplanarPoint(Od).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},G_=0,Mn=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=ta,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wf,this.blendDst=bo,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Za=class extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qo=new I,Aa=new I,Ea=new I,Ca=new xe,Xo=new xe,hx=new dt,Eu=new I,Yo=new I,Cu=new I,a0=new xe,Bd=new xe,o0=new xe,gl=class extends Bt{constructor(e=new Za){if(super(),this.isSprite=!0,this.type="Sprite",Ta===void 0){Ta=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zr(t,5);Ta.setIndex([0,1,2,0,2,3]),Ta.setAttribute("position",new or(n,3,0,!1)),Ta.setAttribute("uv",new or(n,2,3,!1))}this.geometry=Ta,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Aa.setFromMatrixScale(this.matrixWorld),hx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ea.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Aa.multiplyScalar(-Ea.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ru(Eu.set(-.5,-.5,0),Ea,a,Aa,s,r),Ru(Yo.set(.5,-.5,0),Ea,a,Aa,s,r),Ru(Cu.set(.5,.5,0),Ea,a,Aa,s,r),a0.set(0,0),Bd.set(1,0),o0.set(1,1);let o=e.ray.intersectTriangle(Eu,Yo,Cu,!1,qo);if(o===null&&(Ru(Yo.set(-.5,.5,0),Ea,a,Aa,s,r),Bd.set(0,1),o=e.ray.intersectTriangle(Eu,Cu,Yo,!1,qo),o===null))return;let l=e.ray.origin.distanceTo(qo);l<e.near||l>e.far||t.push({distance:l,point:qo.clone(),uv:ar.getInterpolation(qo,Eu,Yo,Cu,a0,Bd,o0,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};Pu=new I,l0=new I,xl=class extends Bt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Pu.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(Pu);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Pu.setFromMatrixPosition(e.matrixWorld),l0.setFromMatrixPosition(this.matrixWorld);let n=Pu.distanceTo(l0)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&this.transition===!1&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&t[s].hysteresis>0){let a=t[s].distance,o=a*(1-Math.min(t[s].hysteresis,1));n>o&&(t[s].object.visible=!0,this._transitionProgress=(n-o)/(a-o),s++)}for(;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Cs=new I,zd=new I,Iu=new I,Lu=new I,Ds=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cs.copy(this.origin).addScaledVector(this.direction,t),Cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zd.copy(e).add(t).multiplyScalar(.5),Iu.copy(t).sub(e).normalize(),Lu.copy(this.origin).sub(zd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Iu),o=Lu.dot(this.direction),l=-Lu.dot(Iu),c=Lu.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(zd).addScaledVector(Iu,h),d}intersectSphere(e,t){if(e.radius<0)return null;Cs.subVectors(e.center,this.origin);let n=Cs.dot(this.direction),s=Cs.dot(Cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Cs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(l),T=Math.abs(c),w=Math.abs(u),x,b,P,C,F,X,B,q,K,se,J,ue;if(y>=T&&y>=w?(P=l,X=f,K=p,ue=g,l>=0?(x=c,b=u,C=h,F=d,B=v,q=m,se=_,J=M):(x=u,b=c,C=d,F=h,B=m,q=v,se=M,J=_)):T>=w?(P=c,X=h,K=v,ue=_,c>=0?(x=u,b=l,C=d,F=f,B=m,q=p,se=M,J=g):(x=l,b=u,C=f,F=d,B=p,q=m,se=g,J=M)):(P=u,X=d,K=m,ue=M,u>=0?(x=l,b=c,C=f,F=h,B=p,q=v,se=g,J=_):(x=c,b=l,C=h,F=f,B=v,q=p,se=_,J=g)),P===0)return null;let ee=x/P,de=b/P,Le=1/P,ke=C-ee*X,nt=F-de*X,re=B-ee*K,Ie=q-de*K,Ye=se-ee*ue,at=J-de*ue,Oe=Ye*Ie-at*re,me=ke*at-nt*Ye,ve=re*nt-Ie*ke;if(s){if(Oe<0||me<0||ve<0)return null}else if((Oe<0||me<0||ve<0)&&(Oe>0||me>0||ve>0))return null;let he=Oe+me+ve;if(he===0)return null;let Te=Le*(Oe*X+me*K+ve*ue);return(he>0?Te<0:Te>0)?null:this.at(Te/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},c0=new dt,Tr=new Ds,Du=new yn,u0=new I,Nu=new I,Uu=new I,Fu=new I,h0=new I,f0=new I,d0=new I,Ou=new xe,Bu=new xe,zu=new xe,kd=new Dt,ku=new Dt,p0=new I,Vu=new I,Ot=class extends Bt{constructor(e=new xt,t=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ku.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(kd.fromBufferAttribute(a[c],t),o?ku.addScaledVector(kd,f):ku.addScaledVector(kd.sub(n),f))}n.add(ku)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Du.copy(n.boundingSphere),Du.applyMatrix4(r),Tr.copy(e.ray).recast(e.near),!(Du.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(Du,u0)===null||Tr.origin.distanceToSquared(u0)>(e.far-e.near)**2))&&(c0.copy(r).invert(),Tr.copy(e.ray).applyMatrix4(c0),!(n.boundingBox!==null&&Tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Tr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=M;y<T;y+=3){let w=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);s=Gu(this,g,e,n,c,u,f,w,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=Gu(this,a,e,n,c,u,f,_,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=M;y<T;y+=3){let w=y,x=y+1,b=y+2;s=Gu(this,g,e,n,c,u,f,w,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,M=m+1,y=m+2;s=Gu(this,a,e,n,c,u,f,_,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Zo=new Dt,m0=new Dt,g0=new Dt,x0=new Dt,$o=new Dt,Hu=new I,Vd=new yn,v0=new dt,Gd=new Ds,vl=class extends Ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new dt,this.bindMatrixInverse=new dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hu),this.boundingBox.expandByPoint(Hu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hu),this.boundingSphere.expandByPoint(Hu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vd.copy(this.boundingSphere),Vd.applyMatrix4(s),e.ray.intersectsSphere(Vd)!==!1&&(v0.copy(s).invert(),Gd.copy(e.ray).applyMatrix4(v0),!(this.boundingBox!==null&&Gd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&($o.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,$o),n.x=$o.x,n.y=$o.y,n.z=$o.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Op?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;m0.fromBufferAttribute(s.attributes.skinIndex,e),g0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Zo.copy(t),t.set(0,0,0,0)):(Zo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Zo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=g0.getComponent(r);if(a!==0){let o=m0.getComponent(r);x0.copy(Zo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(x0,a)}}return t.isVector4&&(t.w=Zo.w),t.applyMatrix4(this.bindMatrixInverse)}},$a=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zn=class extends sn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=nn,u=nn,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_0=new dt,W_=new dt,_l=class i{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new dt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new dt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:W_;_0.multiplyMatrices(o,t[r]),_0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zn(t,e,e,Dn,En);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ze("Skeleton: No bone found with UUID:",r),a=new $a),this.bones.push(a),this.boneInverses.push(new dt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ns=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ra=new dt,y0=new dt,Wu=[],M0=new An,q_=new dt,Jo=new Ot,Ko=new yn,kr=class extends Ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,q_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ra),M0.copy(e.boundingBox).applyMatrix4(Ra),this.boundingBox.union(M0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ra),Ko.copy(e.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),e.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ra),y0.multiplyMatrices(n,Ra),Jo.matrixWorld=y0,Jo.raycast(e,Wu);for(let a=0,o=Wu.length;a<o;a++){let l=Wu[a];l.instanceId=r,l.object=this,t.push(l)}Wu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zn(new Float32Array(s*this.count),s,this.count,bc,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ar=new yn,X_=new xe(.5,.5),qu=new I,us=class{constructor(e=new Ti,t=new Ti,n=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],M=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,d-u,g-p,T-_).normalize(),s[1].setComponents(c+a,d+u,g+p,T+_).normalize(),s[2].setComponents(c+o,d+f,g+v,T+M).normalize(),s[3].setComponents(c-o,d-f,g-v,T-M).normalize(),n)s[4].setComponents(l,h,m,y).normalize(),s[5].setComponents(c-l,d-h,g-m,T-y).normalize();else if(s[4].setComponents(c-l,d-h,g-m,T-y).normalize(),t===si)s[5].setComponents(c+l,d+h,g+m,T+y).normalize();else if(t===sr)s[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(e){Ar.center.set(0,0,0);let t=X_.distanceTo(e.center);return Ar.radius=.7071067811865476+t,Ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qu.x=s.normal.x>0?e.max.x:e.min.x,qu.y=s.normal.y>0?e.max.y:e.min.y,qu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},b0=new dt,Ja=class i{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];b0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(b0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};ip=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},ii=new dt,J_=new ze(1,1,1),K_=new us,j_=new Ja,Xu=new An,os=new yn,Hd=new I,S0=new I,w0=new I,Q_=new I,Wd=new ip,Xn=new Ot,Yu=[];yl=class extends Ot{constructor(e,t,n=t*2,s){super(new xt,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new zn(t,e,e,To,Qn)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new zn(t,e,e,Dn,En);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new zn(t,e,e,Dn,En);n.colorSpace=Lt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,u=new o.constructor(n*l),f=new At(u,l,c);t.setAttribute(r,f)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new At(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,ii),this.getBoundingBoxAt(r,Xu).applyMatrix4(ii),e.union(Xu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,ii),this.getBoundingSphereAt(r,os).applyMatrix4(ii),e.union(os)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(s=qm(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;ii.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(J_.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=qm(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(s&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let f=t.getAttribute(u),h=n.getAttribute(u);ey(f,h,l);let d=f.itemSize;for(let p=f.count,v=c;p<v;p++){let m=l+p;for(let g=0;g<d;g++)h.setComponent(m,g,0)}h.needsUpdate=!0,h.addUpdateRange(l*d,c*d)}if(s){let u=o.indexStart,f=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let h=0;h<a.count;h++)r.setX(u+h,l+a.getX(h));for(let h=a.count,d=f;h<d;h++)r.setX(u+h,l);r.needsUpdate=!0,r.addUpdateRange(u,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,Wm(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,Wm(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:f,reservedIndexCount:h}=c,d=r.index,p=d.array,v=e-f;for(let m=u;m<u+h;m++)p[m]=p[m]+v;d.array.copyWithin(t,u,u+h),d.addUpdateRange(t,h),d.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:f}=c,h=r.attributes;for(let d in h){let p=h[d],{array:v,itemSize:m}=p;v.copyWithin(e*m,u*m,(u+f)*m),p.addUpdateRange(e*m,f*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new An,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let u=l;a&&(u=a.getX(u)),r.expandByPoint(Hd.fromBufferAttribute(o,u))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new yn;this.getBoundingBoxAt(e,Xu),Xu.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,u=s.start+s.count;c<u;c++){let f=c;a&&(f=a.getX(f)),Hd.fromBufferAttribute(o,f),l=Math.max(l,r.center.distanceToSquared(Hd))}r.radius=Math.sqrt(l),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Y_);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);ls(this._multiDrawCounts,s),ls(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);ls(this._mergedDrawCounts,a),ls(this._mergedDrawStarts,o),ls(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,u=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),ls(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),u.dispose(),this._initMatricesTexture(),ls(u.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),ls(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new xt,this._initializeGeometry(r));let a=this.geometry;r.index&&ls(r.index.array,a.index.array);for(let o in r.attributes)ls(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(r),e.ray.intersectsSphere(os)!==!1){Xn.material=this.material,Xn.geometry.index=a.index,Xn.geometry.attributes=a.attributes,Xn.geometry.boundingBox===null&&(Xn.geometry.boundingBox=new An),Xn.geometry.boundingSphere===null&&(Xn.geometry.boundingSphere=new yn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,u=s[c];Xn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(o,Xn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Xn.geometry.boundingBox),this.getBoundingSphereAt(c,Xn.geometry.boundingSphere),Xn.raycast(e,Yu);for(let f=0,h=Yu.length;f<h;f++){let d=Yu[f];d.object=this,d.batchId=o,t.push(d)}Yu.length=0}Xn.material=null,Xn.geometry.index=null,Xn.geometry.attributes={},Xn.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,u=this._multiDrawStarts,f=this._multiDrawCounts,h=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,v=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,_=e.isArrayCamera?j_:K_;m&&(e.isArrayCamera?_.setFromArrayCamera(e):(ii.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(ii,e.coordinateSystem,e.reversedDepth)));let M=0,y=0;if(this.sortObjects){ii.copy(this.matrixWorld).invert(),S0.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ii),w0.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(ii);for(let x=0,b=c.length;x<b;x++)if(c[x].visible&&c[x].active){let P=c[x].geometryIndex;this.getMatrixAt(x,ii),this.getBoundingSphereAt(P,os).applyMatrix4(ii);let C=!1;if(m&&(C=!_.intersectsSphere(os)),!C){let F=v[P],X=Q_.subVectors(os.center,S0).dot(w0);Wd.push(F.start,F.count,X,x)}}let T=Wd.list,w=this.customSort;w===null?T.sort(n.transparent?$_:Z_):w.call(this,T,e);for(let x=0,b=T.length;x<b;x++){let P=T[x],C=P.start*o*l,F=P.count*l;s==="merged"?y>0&&h[y-1]===C&&d[y-1]===F?p[y-1]++:(h[y]=C,d[y]=F,p[y]=1,y++):(u[M]=C,f[M]=F),g[M]=P.index,M++}Wd.reset()}else for(let T=0,w=c.length;T<w;T++)if(c[T].visible&&c[T].active){let x=c[T].geometryIndex,b=!1;if(m&&(this.getMatrixAt(T,ii),this.getBoundingSphereAt(x,os).applyMatrix4(ii),b=!_.intersectsSphere(os)),!b){let P=v[x],C=P.start*o*l,F=P.count*l;s==="merged"?y>0&&h[y-1]===C&&d[y-1]===F?p[y-1]++:(h[y]=C,d[y]=F,p[y]=1,y++):(u[M]=C,f[M]=F),g[M]=T,M++}}r.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(e,t,n,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},Nn=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wh=new I,Th=new I,T0=new dt,jo=new Ds,Zu=new yn,qd=new I,A0=new I,Xi=class extends Bt{constructor(e=new xt,t=new Nn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)wh.fromBufferAttribute(t,s-1),Th.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=wh.distanceTo(Th);e.setAttribute("lineDistance",new Xe(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zu.copy(n.boundingSphere),Zu.applyMatrix4(s),Zu.radius+=r,e.ray.intersectsSphere(Zu)===!1)return;T0.copy(s).invert(),jo.copy(e.ray).applyMatrix4(T0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=u.getX(v),_=u.getX(v+1),M=$u(this,e,jo,l,g,_,v);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(d),g=$u(this,e,jo,l,v,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=$u(this,e,jo,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=$u(this,e,jo,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};E0=new I,C0=new I,gi=class extends Xi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)E0.fromBufferAttribute(t,s),C0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+E0.distanceTo(C0);e.setAttribute("lineDistance",new Xe(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ml=class extends Xi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ka=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},R0=new dt,sp=new Ds,Ju=new yn,Ku=new I,bl=class extends Bt{constructor(e=new xt,t=new Ka){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ju.copy(n.boundingSphere),Ju.applyMatrix4(s),Ju.radius+=r,e.ray.intersectsSphere(Ju)===!1)return;R0.copy(s).invert(),sp.copy(e.ray).applyMatrix4(R0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,v=d;p<v;p++){let m=c.getX(p);Ku.fromBufferAttribute(f,m),P0(Ku,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,v=d;p<v;p++)Ku.fromBufferAttribute(f,p),P0(Ku,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Sl=class extends sn{constructor(e,t,n,s,r=Jt,a=Jt,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function f(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Ah=class extends Sl{constructor(e,t,n,s,r,a,o,l){super({},e,t,n,s,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Eh=class extends sn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=nn,this.minFilter=nn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new mi(Object.assign({},e.image)),this}},Vr=class extends sn{constructor(e=[],t,n,s,r,a,o,l,c,u,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Ch=class extends Vr{constructor(e,t,n,s,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=Jn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Rh=class extends Vr{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Ii),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},lr=class extends sn{constructor(e=[],t=Ii,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ph=class extends sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ih=class extends sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let u=e?e.parentNode:null;u!==null&&"requestPaint"in u&&(u.onpaint=()=>{this.needsUpdate=!0},u.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Ci=class extends sn{constructor(e,t,n=Qn,s,r,a,o=nn,l=nn,c,u=Wi,f=1){if(u!==Wi&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ja=class extends Ci{constructor(e,t=Qn,n=Ii,s,r,a=nn,o=nn,l,c=Wi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qa=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hs=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(f,2));function p(v,m,g,_,M,y,T,w,x,b,P){let C=y/x,F=T/b,X=y/2,B=T/2,q=w/2,K=x+1,se=b+1,J=0,ue=0,ee=new I;for(let de=0;de<se;de++){let Le=de*F-B;for(let ke=0;ke<K;ke++){let nt=ke*C-X;ee[v]=nt*_,ee[m]=Le*M,ee[g]=q,c.push(ee.x,ee.y,ee.z),ee[v]=0,ee[m]=0,ee[g]=w>0?1:-1,u.push(ee.x,ee.y,ee.z),f.push(ke/x),f.push(1-de/b),J+=1}}for(let de=0;de<b;de++)for(let Le=0;Le<x;Le++){let ke=h+Le+K*de,nt=h+Le+K*(de+1),re=h+(Le+1)+K*(de+1),Ie=h+(Le+1)+K*de;l.push(ke,nt,Ie),l.push(nt,re,Ie),ue+=6}o.addGroup(d,ue,P),d+=ue,h+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},wl=class i extends xt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,d=2*f+h,p=n*2+r,v=s+1,m=new I,g=new I;for(let _=0;_<=p;_++){let M=0,y=0,T=0,w=0;if(_<=n){let P=_/n,C=P*Math.PI/2;y=-u-e*Math.cos(C),T=e*Math.sin(C),w=-e*Math.cos(C),M=P*f}else if(_<=n+r){let P=(_-n)/r;y=-u+P*t,T=e,w=0,M=f+P*h}else{let P=(_-n-r)/n,C=P*Math.PI/2;y=u+e*Math.sin(C),T=e*Math.cos(C),w=e*Math.sin(C),M=f+h+P*f}let x=Math.max(0,Math.min(1,M/d)),b=0;_===0?b=-.5/s:_===p&&(b=.5/s);for(let P=0;P<=s;P++){let C=P/s,F=C*Math.PI*2,X=Math.sin(F),B=Math.cos(F);g.x=-T*B,g.y=y,g.z=T*X,o.push(g.x,g.y,g.z),m.set(-T*B,w,T*X),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,x)}if(_>0){let P=(_-1)*v;for(let C=0;C<s;C++){let F=P+C,X=P+C+1,B=_*v+C,q=_*v+C+1;a.push(F,X,B),a.push(X,q,B)}}}this.setIndex(a),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Tl=class i extends xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,u=new xe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},eo=class i extends xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,v=[],m=n/2,g=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function _(){let y=new I,T=new I,w=0,x=(t-e)/n;for(let b=0;b<=r;b++){let P=[],C=b/r,F=C*(t-e)+e;for(let X=0;X<=s;X++){let B=X/s,q=B*l+o,K=Math.sin(q),se=Math.cos(q);T.x=F*K,T.y=-C*n+m,T.z=F*se,f.push(T.x,T.y,T.z),y.set(K,x,se).normalize(),h.push(y.x,y.y,y.z),d.push(B,1-C),P.push(p++)}v.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let C=v[P][b],F=v[P+1][b],X=v[P+1][b+1],B=v[P][b+1];(e>0||P!==0)&&(u.push(C,F,B),w+=3),(t>0||P!==r-1)&&(u.push(F,X,B),w+=3)}c.addGroup(g,w,0),g+=w}function M(y){let T=p,w=new xe,x=new I,b=0,P=y===!0?e:t,C=y===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,m*C,0),h.push(0,C,0),d.push(.5,.5),p++;let F=p;for(let X=0;X<=s;X++){let q=X/s*l+o,K=Math.cos(q),se=Math.sin(q);x.x=P*se,x.y=m*C,x.z=P*K,f.push(x.x,x.y,x.z),h.push(0,C,0),w.x=K*.5+.5,w.y=se*.5*C+.5,d.push(w.x,w.y),p++}for(let X=0;X<s;X++){let B=T+X,q=F+X;y===!0?u.push(q,q+1,B):u.push(q+1,q,B),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},to=class i extends eo{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Us=class i extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new I,y=new I,T=new I;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],y),d(t[w+2],T),l(M,y,T,_)}function l(_,M,y,T){let w=T+1,x=[];for(let b=0;b<=w;b++){x[b]=[];let P=_.clone().lerp(y,b/w),C=M.clone().lerp(y,b/w),F=w-b;for(let X=0;X<=F;X++)X===0&&b===w?x[b][X]=P:x[b][X]=P.clone().lerp(C,X/F)}for(let b=0;b<w;b++)for(let P=0;P<2*(w-b)-1;P++){let C=Math.floor(P/2);P%2===0?(h(x[b][C+1]),h(x[b+1][C]),h(x[b][C])):(h(x[b][C+1]),h(x[b+1][C+1]),h(x[b+1][C]))}}function c(_){let M=new I;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let _=new I;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(y,1-T)}p(),f()}function f(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],T=a[_+4],w=Math.max(M,y,T),x=Math.min(M,y,T);w>.9&&x<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){let _=new I,M=new I,y=new I,T=new I,w=new xe,x=new xe,b=new xe;for(let P=0,C=0;P<r.length;P+=9,C+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),w.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),T.copy(_).add(M).add(y).divideScalar(3);let F=m(T);v(w,C+0,_,F),v(x,C+2,M,F),v(b,C+4,y,F)}}function v(_,M,y,T){T<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Al=class i extends Us{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ju=new I,Qu=new I,Xd=new I,eh=new ar,El=class extends xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Dr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),h=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=eh;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),eh.getNormal(Xd),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let M=(_+1)%3,y=f[_],T=f[M],w=eh[u[_]],x=eh[u[M]],b=`${y}_${T}`,P=`${T}_${y}`,C=h.get(P);C?(Xd.dot(C.normal)<=r&&(d.push(w.x,w.y,w.z),d.push(x.x,x.y,x.z)),h.set(P,null)):h.has(b)||h.set(b,{index0:c[_],index1:c[M],normal:Xd.clone()})}}for(let p of h.values())if(p){let{index0:v,index1:m}=p;ju.fromBufferAttribute(o,v),Qu.fromBufferAttribute(o,m),d.push(ju.x,ju.y,ju.z),d.push(Qu.x,Qu.y,Qu.z)}this.setAttribute("position",new Xe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new xe:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new dt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends oi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cl=class extends Gr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};I0=new I,L0=new I,Yd=new Qp,Zd=new Qp,$d=new Qp,Rl=class extends oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(L0.subVectors(s[0],s[1]).add(s[0]),c=L0);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(I0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=I0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Yd.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,v,m),Zd.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,v,m),$d.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(Yd.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Zd.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),$d.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Yd.calc(l),Zd.calc(l),$d.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};no=class extends oi{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sl(e,s.x,r.x,a.x,o.x),sl(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends oi{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sl(e,s.x,r.x,a.x,o.x),sl(e,s.y,r.y,a.y,o.y),sl(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends oi{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends oi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends oi{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(il(e,s.x,r.x,a.x),il(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends oi{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(il(e,s.x,r.x,a.x),il(e,s.y,r.y,a.y),il(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(D0(o,l.x,c.x,u.x,f.x),D0(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Lh=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Rl,CubicBezierCurve:no,CubicBezierCurve3:Pl,EllipseCurve:Gr,LineCurve:io,LineCurve3:Il,QuadraticBezierCurve:so,QuadraticBezierCurve3:ro,SplineCurve:ao}),Ll=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Lh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},cr=class extends Ll{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new io(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new so(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new no(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ao(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Gr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fs=class extends cr{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new cr().fromJSON(s))}return this}};op=class{static triangulate(e,t,n=2){return ly(e,t,n)}},Ai=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];U0(e),F0(n,e);let a=e.length;t.forEach(U0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,F0(n,t[l]);let o=op.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Wr=class i extends xt{constructor(e=new fs([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Ty,M,y=!1,T,w,x,b;if(g){M=g.getSpacedPoints(u),y=!0,h=!1;let L=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(u,L),w=new I,x=new I,b=new I}h||(m=0,d=0,p=0,v=0);let P=o.extractPoints(c),C=P.shape,F=P.holes;!Ai.isClockWise(C)&&(C=C.reverse());for(let L=0,z=F.length;L<z;L++){let k=F[L];Ai.isClockWise(k)&&(F[L]=k.reverse())}function B(L){let k=10000000000000001e-36,Z=L[0];for(let W=1;W<=L.length;W++){let te=W%L.length,Q=L[te],ne=Q.x-Z.x,ae=Q.y-Z.y,ye=ne*ne+ae*ae,D=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(Z.x),Math.abs(Z.y)),We=k*D*D;if(ye<=We){L.splice(te,1),W--;continue}Z=Q}}B(C),F.forEach(B);let q=F.length,K=C;for(let L=0;L<q;L++){let z=F[L];C=C.concat(z)}function se(L,z,k){return z||ft("ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(z,k)}let J=C.length;function ue(L,z,k){let Z,W,te,Q=L.x-z.x,ne=L.y-z.y,ae=k.x-L.x,ye=k.y-L.y,D=Q*Q+ne*ne,We=Q*ye-ne*ae;if(Math.abs(We)>Number.EPSILON){let we=Math.sqrt(D),Ue=Math.sqrt(ae*ae+ye*ye),fe=z.x-ne/we,Ke=z.y+Q/we,Be=k.x-ye/Ue,Ee=k.y+ae/Ue,A=((Be-fe)*ye-(Ee-Ke)*ae)/(Q*ye-ne*ae);Z=fe+Q*A-L.x,W=Ke+ne*A-L.y;let S=Z*Z+W*W;if(S<=2)return new xe(Z,W);te=Math.sqrt(S/2)}else{let we=!1;Q>Number.EPSILON?ae>Number.EPSILON&&(we=!0):Q<-Number.EPSILON?ae<-Number.EPSILON&&(we=!0):Math.sign(ne)===Math.sign(ye)&&(we=!0),we?(Z=-ne,W=Q,te=Math.sqrt(D)):(Z=Q,W=ne,te=Math.sqrt(D/2))}return new xe(Z/te,W/te)}let ee=[];for(let L=0,z=K.length,k=z-1,Z=L+1;L<z;L++,k++,Z++)k===z&&(k=0),Z===z&&(Z=0),ee[L]=ue(K[L],K[k],K[Z]);let de=[],Le,ke=ee.concat();for(let L=0,z=q;L<z;L++){let k=F[L];Le=[];for(let Z=0,W=k.length,te=W-1,Q=Z+1;Z<W;Z++,te++,Q++)te===W&&(te=0),Q===W&&(Q=0),Le[Z]=ue(k[Z],k[te],k[Q]);de.push(Le),ke=ke.concat(Le)}let nt;if(m===0)nt=Ai.triangulateShape(K,F);else{let L=[],z=[];for(let k=0;k<m;k++){let Z=k/m,W=d*Math.cos(Z*Math.PI/2),te=p*Math.sin(Z*Math.PI/2)+v;for(let Q=0,ne=K.length;Q<ne;Q++){let ae=se(K[Q],ee[Q],te);me(ae.x,ae.y,-W),Z===0&&L.push(ae)}for(let Q=0,ne=q;Q<ne;Q++){let ae=F[Q];Le=de[Q];let ye=[];for(let D=0,We=ae.length;D<We;D++){let we=se(ae[D],Le[D],te);me(we.x,we.y,-W),Z===0&&ye.push(we)}Z===0&&z.push(ye)}}nt=Ai.triangulateShape(L,z)}let re=nt.length,Ie=p+v;for(let L=0;L<J;L++){let z=h?se(C[L],ke[L],Ie):C[L];y?(x.copy(T.normals[0]).multiplyScalar(z.x),w.copy(T.binormals[0]).multiplyScalar(z.y),b.copy(M[0]).add(x).add(w),me(b.x,b.y,b.z)):me(z.x,z.y,0)}for(let L=1;L<=u;L++)for(let z=0;z<J;z++){let k=h?se(C[z],ke[z],Ie):C[z];y?(x.copy(T.normals[L]).multiplyScalar(k.x),w.copy(T.binormals[L]).multiplyScalar(k.y),b.copy(M[L]).add(x).add(w),me(b.x,b.y,b.z)):me(k.x,k.y,f/u*L)}for(let L=m-1;L>=0;L--){let z=L/m,k=d*Math.cos(z*Math.PI/2),Z=p*Math.sin(z*Math.PI/2)+v;for(let W=0,te=K.length;W<te;W++){let Q=se(K[W],ee[W],Z);me(Q.x,Q.y,f+k)}for(let W=0,te=F.length;W<te;W++){let Q=F[W];Le=de[W];for(let ne=0,ae=Q.length;ne<ae;ne++){let ye=se(Q[ne],Le[ne],Z);y?me(ye.x,ye.y+M[u-1].y,M[u-1].x+k):me(ye.x,ye.y,f+k)}}}Ye(),at();function Ye(){let L=s.length/3;if(h){let z=0,k=J*z;for(let Z=0;Z<re;Z++){let W=nt[Z];ve(W[2]+k,W[1]+k,W[0]+k)}z=u+m*2,k=J*z;for(let Z=0;Z<re;Z++){let W=nt[Z];ve(W[0]+k,W[1]+k,W[2]+k)}}else{for(let z=0;z<re;z++){let k=nt[z];ve(k[2],k[1],k[0])}for(let z=0;z<re;z++){let k=nt[z];ve(k[0]+J*u,k[1]+J*u,k[2]+J*u)}}n.addGroup(L,s.length/3-L,0)}function at(){let L=s.length/3,z=0;Oe(K,z),z+=K.length;for(let k=0,Z=F.length;k<Z;k++){let W=F[k];Oe(W,z),z+=W.length}n.addGroup(L,s.length/3-L,1)}function Oe(L,z){let k=L.length;for(;--k>=0;){let Z=k,W=k-1;W<0&&(W=L.length-1);for(let te=0,Q=u+m*2;te<Q;te++){let ne=J*te,ae=J*(te+1),ye=z+Z+ne,D=z+W+ne,We=z+W+ae,we=z+Z+ae;he(ye,D,We,we)}}}function me(L,z,k){l.push(L),l.push(z),l.push(k)}function ve(L,z,k){Te(L),Te(z),Te(k);let Z=s.length/3,W=_.generateTopUV(n,s,Z-3,Z-2,Z-1);N(W[0]),N(W[1]),N(W[2])}function he(L,z,k,Z){Te(L),Te(z),Te(Z),Te(z),Te(k),Te(Z);let W=s.length/3,te=_.generateSideWallUV(n,s,W-6,W-3,W-2,W-1);N(te[0]),N(te[1]),N(te[3]),N(te[1]),N(te[2]),N(te[3])}function Te(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function N(L){r.push(L.x),r.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ay(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lh[s.type]().fromJSON(s)),new i(n,e.options)}},Ty={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new xe(r,a),new xe(o,l),new xe(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new xe(a,1-l),new xe(c,1-f),new xe(h,1-p),new xe(v,1-g)]:[new xe(o,1-l),new xe(u,1-f),new xe(d,1-p),new xe(m,1-g)]}};qr=class i extends Us{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fl=class i extends xt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,f=new I,h=new xe,d=new I,p=new I,v=new I,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=t;_++){let M=n+_*u*s,y=Math.sin(M),T=Math.cos(M);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*y,f.y=e[w].y,f.z=e[w].x*T,a.push(f.x,f.y,f.z),h.x=_/t,h.y=w/(e.length-1),o.push(h.x,h.y);let x=l[3*w+0]*y,b=l[3*w+1],P=l[3*w+0]*T;c.push(x,b,P)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let y=M+_*e.length,T=y,w=y+e.length,x=y+e.length+1,b=y+1;r.push(T,w,b),r.push(x,b,w)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},lo=class i extends Us{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},li=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*h-a;for(let M=0;M<c;M++){let y=M*f-r;p.push(y,-_,0),v.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,y=_+c*(g+1),T=_+1+c*(g+1),w=_+1+c*g;d.push(M,y,w),d.push(y,T,w)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Xr=class i extends xt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=e,h=(t-e)/s,d=new I,p=new xe;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,M=_,y=_+n+1,T=_+n+2,w=_+1;o.push(M,y,w),o.push(y,T,w)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ol=class i extends xt{constructor(e=new fs([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(a,2));function c(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;Ai.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Ai.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=Ai.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],M=_[0]+f,y=_[1]+f,T=_[2]+f;n.push(M,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ey(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};ur=class i extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new I,h=new I,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=a+M*o,T=e*Math.cos(y),w=Math.sqrt(e*e-T*T),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let P=b/t,C=s+P*r;f.x=-w*Math.cos(C),f.y=T,f.z=w*Math.sin(C),p.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(P+x,1-M),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let M=u[g][_+1],y=u[g][_],T=u[g+1][_],w=u[g+1][_+1];(g!==0||a>0)&&d.push(M,y,w),(g!==n-1||l<Math.PI)&&d.push(y,T,w)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Bl=class i extends Us{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zl=class i extends xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new I,d=new I,p=new I;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,M=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(g,_,y),l.push(_,M,y)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},kl=class i extends xt{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],u=[],f=new I,h=new I,d=new I,p=new I,v=new I,m=new I,g=new I;for(let M=0;M<=n;++M){let y=M/n*r*Math.PI*2;_(y,r,a,e,d),_(y+.01,r,a,e,p),m.subVectors(p,d),g.addVectors(p,d),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let T=0;T<=s;++T){let w=T/s*Math.PI*2,x=-t*Math.cos(w),b=t*Math.sin(w);f.x=d.x+(x*g.x+b*v.x),f.y=d.y+(x*g.y+b*v.y),f.z=d.z+(x*g.z+b*v.z),l.push(f.x,f.y,f.z),h.subVectors(f,d).normalize(),c.push(h.x,h.y,h.z),u.push(M/n),u.push(T/s)}}for(let M=1;M<=n;M++)for(let y=1;y<=s;y++){let T=(s+1)*(M-1)+(y-1),w=(s+1)*M+(y-1),x=(s+1)*M+y,b=(s+1)*(M-1)+y;o.push(T,w,b),o.push(w,x,b)}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(u,2));function _(M,y,T,w,x){let b=Math.cos(M),P=Math.sin(M),C=T/y*M,F=Math.cos(C);x.x=w*(2+F)*.5*b,x.y=w*(2+F)*P*.5,x.z=w*Math.sin(C)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Vl=class i extends xt{constructor(e=new ro(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new xe,u=new I,f=[],h=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),_(),g()}function m(M){u=e.getPointAt(M/t,u);let y=a.normals[M],T=a.binormals[M];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,b=Math.sin(x),P=-Math.cos(x);l.x=P*y.x+b*T.x,l.y=P*y.y+b*T.y,l.z=P*y.z+b*T.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let T=(s+1)*(M-1)+(y-1),w=(s+1)*M+(y-1),x=(s+1)*M+y,b=(s+1)*(M-1)+y;p.push(T,w,b),p.push(w,x,b)}}function _(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Lh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Gl=class extends xt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new I,r=new I;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let f=l[c],h=f.start,d=f.count;for(let p=h,v=Math.min(o.count,h+d);p<v;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),_=o.getX(p+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,_),O0(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,f=3*o+(c+1)%3;s.fromBufferAttribute(a,u),r.fromBufferAttribute(a,f),O0(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Xe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};B0=Object.freeze({__proto__:null,BoxGeometry:hs,CapsuleGeometry:wl,CircleGeometry:Tl,ConeGeometry:to,CylinderGeometry:eo,DodecahedronGeometry:Al,EdgesGeometry:El,ExtrudeGeometry:Wr,IcosahedronGeometry:qr,LatheGeometry:Fl,OctahedronGeometry:lo,PlaneGeometry:li,PolyhedronGeometry:Us,RingGeometry:Xr,ShapeGeometry:Ol,SphereGeometry:ur,TetrahedronGeometry:Bl,TorusGeometry:zl,TorusKnotGeometry:kl,TubeGeometry:Vl,WireframeGeometry:Gl}),Hl=class extends Mn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ze(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};gr={clone:ra,merge:Yn},Ry=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Py=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ry,this.fragmentShader=Py,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ra(e.uniforms),this.uniformsGroups=Cy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},co=class extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fs=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yr=class extends Fs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Wl=class extends Mn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ze(16777215),this.specular=new ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=So,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ql=class extends Mn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ze(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xl=class extends Mn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Yl=class extends Mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=So,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uo=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ho=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Zl=class extends Mn{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ze(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},$l=class extends Nn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};Dh=class{static convertArray(e,t){return Gi(e,t)}static isTypedArray(e){return ix(e)}static hasTangents(e){return Fa(e)}static getKeyframeOrder(e){return gx(e)}static sortedArray(e,t,n){return lp(e,t,n)}static flattenJSON(e,t,n,s){xx(e,t,n,s)}static subclip(e,t,n,s,r=30){return Iy(e,t,n,s,r)}static makeClipAdditive(e,t=0,n=e,s=30){return Ly(e,t,n,s)}},Os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jl=class extends Os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tr,endingEnd:tr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nr:r=e,o=2*t-n;break;case ka:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nr:a=e,l=2*n-t;break;case ka:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,_=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,M=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let T=0;T!==o;++T)r[T]=g*a[u+T]+_*a[c+T]+M*a[l+T]+y*a[f+T];return r}},fo=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Kl=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jl=class extends Os{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*h+p*2,_=f[g],M=f[g+1],y=e*h+p*2,T=u[y],w=u[y+1],x=Ny(n,t,_,T,s);r[p]=vx(x,v,M,w,m)}return r}};Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gi(t,this.TimeBufferType),this.values=Gi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gi(e.times,Array),values:Gi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fa(e.settings)&&(n.settings={inTangents:Gi(e.settings.inTangents,Array),outTangents:Gi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case za:t=this.InterpolantFactoryMethodDiscrete;break;case fl:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break;case ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fa(this.settings)&&(k0(this.settings.inTangents,e),k0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fa(this.settings)&&(V0(this.settings.inTangents,e),V0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ft("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ix(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let v=t[f+p];if(v!==t[h+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=fl;ds=class extends Kn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=za;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;po=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};po.prototype.ValueTypeName="color";Zr=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Zr.prototype.ValueTypeName="number";Ql=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},$r=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;ps=class extends Kn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=za;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;mo=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="vector";hr=class{constructor(e="",t=-1,n=[],s=tu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Fy(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=gx(l);l=lp(l,1,u),c=lp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Zr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Hi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(G0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!G0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};go=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tm=new go,kn=class{constructor(e){this.manager=e!==void 0?e:tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kn.DEFAULT_MATERIAL_NAME="__DEFAULT";Rs={},cp=class extends Error{constructor(e,t){super(e),this.response=t}},Ri=class extends kn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Rs[e]!==void 0){Rs[e].push({onLoad:t,onProgress:n,onError:s});return}Rs[e]=[],Rs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Rs[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,v=0,m=new ReadableStream({start(g){_();function _(){f.read().then(({done:M,value:y})=>{if(M)g.close();else{v+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let w=0,x=u.length;w<x;w++){let b=u[w];b.onProgress&&b.onProgress(T)}g.enqueue(y),_()}},M=>{g.error(M)})}}});return new Response(m)}else throw new cp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Hi.add(`file:${e}`,c);let u=Rs[e];delete Rs[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Rs[e];if(u===void 0)throw this.manager.itemError(e),c;delete Rs[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Nh=class extends kn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Ri(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ft(l),r.manager.itemError(e)}},n,s)}parse(e){let t=[];for(let n=0;n<e.length;n++){let s=hr.parse(e[n]);t.push(s)}return t}},Uh=class extends kn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=[],o=new Vr,l=new Ri(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function u(f){l.load(e[f],function(h){let d=r.parse(h,!0);a[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=Jt),o.image=a,o.format=d.format,o.needsUpdate=!0,t&&t(o))},n,s)}if(Array.isArray(e))for(let f=0,h=e.length;f<h;++f)u(f);else l.load(e,function(f){let h=r.parse(f,!0);if(h.isCubemap){let d=h.mipmaps.length/h.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let v=0;v<h.mipmapCount;v++)a[p].mipmaps.push(h.mipmaps[p*h.mipmapCount+v]),a[p].format=h.format,a[p].width=h.width,a[p].height=h.height}o.image=a}else o.image.width=h.width,o.image.height=h.height,o.mipmaps=h.mipmaps;h.mipmapCount===1&&(o.minFilter=Jt),o.format=h.format,o.needsUpdate=!0,t&&t(o)},n,s);return o}},Pa=new WeakMap,fr=class extends kn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Pa.get(a);f===void 0&&(f=[],Pa.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Ha("img");function l(){u(),t&&t(this);let f=Pa.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Pa.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),Hi.remove(`image:${e}`);let h=Pa.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}Pa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Fh=class extends kn{constructor(e){super(e)}load(e,t,n,s){let r=new lr;r.colorSpace=Ln;let a=new fr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(u){r.images[c]=u,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,s)}for(let c=0;c<e.length;++c)l(c);return r}},Oh=class extends kn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new zn,o=new Ri(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(u){s!==void 0?s(u):ft(u);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){let t=new zn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Jn,e.wrapT=t.wrapT!==void 0?t.wrapT:Jn,e.magFilter=t.magFilter!==void 0?t.magFilter:Jt,e.minFilter=t.minFilter!==void 0?t.minFilter:Jt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ci),t.mipmapCount===1&&(e.minFilter=Jt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Bh=class extends kn{constructor(e){super(e)}load(e,t,n,s){let r=new sn,a=new fr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Yi=class extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ec=class extends Yi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jd=new dt,H0=new I,W0=new I,Jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;H0.setFromMatrixPosition(e.matrixWorld),t.position.copy(H0),W0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(W0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Jd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===sr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Jd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ih=new I,sh=new gn,cs=new I,Kr=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ih,sh,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ih,sh,cs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ih,sh,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ih,sh,cs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qs=new I,q0=new xe,X0=new xe,mn=class extends Kr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z)}getViewSize(e,t){return this.getViewBounds(e,q0,X0),t.subVectors(X0,q0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},up=class extends Jr{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ur*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},tc=class extends Yi{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new up}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hp=class extends Jr{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},nc=class extends Yi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xi=class extends Kr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fp=class extends Jr{constructor(){super(new xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends Yi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new fp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ic=class extends Yi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},sc=class extends Yi{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},xo=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new I)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*s),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*s)),t.addScaledVector(a[5],1.092548*(s*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-s*s)),t}getIrradianceAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*s),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*s),t.addScaledVector(a[5],2*.429043*s*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-s*s)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(e,t+s*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(e,t+s*3);return e}static getBasisAt(e,t){let n=e.x,s=e.y,r=e.z;t[0]=.282095,t[1]=.488603*s,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*s,t[5]=1.092548*s*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-s*s)}},rc=class extends Yi{constructor(e=new xo,t=1){super(void 0,t),Bn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Y0={},ac=class i extends kn{constructor(e){super(e),this.textures={}}load(e,t,n,s){let r=this,a=new Ri(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ft(l),r.manager.itemError(e)}},n,s)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return i.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:Hl,SpriteMaterial:Za,RawShaderMaterial:co,ShaderMaterial:Ht,PointsMaterial:Ka,MeshPhysicalMaterial:Yr,MeshStandardMaterial:Fs,MeshPhongMaterial:Wl,MeshToonMaterial:ql,MeshNormalMaterial:Xl,MeshLambertMaterial:Yl,MeshDepthMaterial:uo,MeshDistanceMaterial:ho,MeshBasicMaterial:ai,MeshMatcapMaterial:Zl,LineDashedMaterial:$l,LineBasicMaterial:Nn,Material:Mn,...Y0}[e],s;return n===void 0?(Bn(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),s=new Mn):s=new n,s}static registerMaterial(e,t){Y0[e]=t}},vo=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},oc=class extends xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},lc=class extends zr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},cc=class extends kn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Ri(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ft(l),r.manager.itemError(e)}},n,s)}parse(e){let t={},n={};function s(d,p){if(t[p]!==void 0)return t[p];let m=d.interleavedBuffers[p],g=r(d,m.buffer),_=Ua(m.type,g),M;return m.isInstancedInterleavedBuffer?M=new lc(_,m.stride,m.meshPerAttribute):M=new zr(_,m.stride),M.uuid=m.uuid,m.usage!==void 0&&M.setUsage(m.usage),t[p]=M,M}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=e.isInstancedBufferGeometry?new oc:new xt;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let d=Ua(o.type,o.array);a.setIndex(new At(d,1))}let l=e.data.attributes;for(let d in l){let p=l[d],v;if(p.isInterleavedBufferAttribute){let m=s(e.data,p.data);v=new or(m,p.itemSize,p.offset,p.normalized)}else{let m=Ua(p.type,p.array);p.isInstancedBufferAttribute?v=new Ns(m,p.itemSize,p.normalized,p.meshPerAttribute):v=new At(m,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),p.gpuType!==void 0&&(v.gpuType=p.gpuType),a.setAttribute(d,v)}let c=e.data.morphAttributes;if(c)for(let d in c){let p=c[d],v=[];for(let m=0,g=p.length;m<g;m++){let _=p[m],M;if(_.isInterleavedBufferAttribute){let y=s(e.data,_.data);M=new or(y,_.itemSize,_.offset,_.normalized)}else{let y=Ua(_.type,_.array);M=new At(y,_.itemSize,_.normalized)}_.name!==void 0&&(M.name=_.name),_.usage!==void 0&&M.setUsage(_.usage),_.gpuType!==void 0&&(M.gpuType=_.gpuType),v.push(M)}a.morphAttributes[d]=v}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let f=e.data.groups||e.data.drawcalls||e.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let v=f[d],m=v.count===null?1/0:v.count;a.addGroup(v.start,m,v.materialIndex)}let h=e.data.boundingSphere;return h!==void 0&&(a.boundingSphere=new yn().fromJSON(h)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},Kd={},zh=class extends kn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=this.path===""?vo.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new Ri(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(f){s!==void 0&&s(f),ft("ObjectLoader: Can't parse "+e+".",f.message);return}let u=c.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+e)),ft("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,s)}async loadAsync(e,t){let n=this,s=this.path===""?vo.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||s;let r=new Ri(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),s=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,s),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),u=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,u),this.bindLightTargets(c),t!==void 0){let f=!1;for(let h in a)if(a[h].data instanceof HTMLImageElement){f=!0;break}f===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,s,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){Kd[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,s=e.length;n<s;n++){let r=new fs().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},s={};if(t.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new _l().fromJSON(e[r],s);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let s=new cc;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(l);break;default:l.type in B0?o=B0[l.type].fromJSON(l,t):l.type in Kd?o=Kd[l.type].fromJSON(l,t):Ze(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},s={};if(e!==void 0){let r=new ac;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),s[l.uuid]=n[l.uuid]}}return s}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let s=e[n],r=hr.parse(s);t[r.uuid]=r}return t}parseImages(e,t){let n=this,s={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(u)}else return l.data?{data:Ua(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new go(t);r=new fr(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,u=e.length;c<u;c++){let f=e[c],h=f.url;if(Array.isArray(h)){let d=[];for(let p=0,v=h.length;p<v;p++){let m=h[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new zn(g.data,g.width,g.height)))}s[f.uuid]=new mi(d)}else{let d=o(f.url);s[f.uuid]=new mi(d)}}}return s}async parseImagesAsync(e){let t=this,n={},s;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await s.loadAsync(l)}else return a.data?{data:Ua(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){s=new fr(this.manager),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f],p=await r(d);p!==null&&(p instanceof HTMLImageElement?u.push(p):u.push(new zn(p.data,p.width,p.height)))}n[l.uuid]=new mi(u)}else{let u=await r(l.url);n[l.uuid]=new mi(u)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(Ze("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let s={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&Ze('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&Ze("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,u;Array.isArray(c)?(u=new lr,c.length===6&&(u.needsUpdate=!0)):(c&&c.data?u=new zn:u=new sn,c&&(u.needsUpdate=!0)),u.source=l,u.uuid=o.uuid,o.name!==void 0&&(u.name=o.name),o.mapping!==void 0&&(u.mapping=n(o.mapping,Oy)),o.channel!==void 0&&(u.channel=o.channel),o.offset!==void 0&&u.offset.fromArray(o.offset),o.repeat!==void 0&&u.repeat.fromArray(o.repeat),o.center!==void 0&&u.center.fromArray(o.center),o.rotation!==void 0&&(u.rotation=o.rotation),o.wrap!==void 0&&(u.wrapS=n(o.wrap[0],Z0),u.wrapT=n(o.wrap[1],Z0)),o.format!==void 0&&(u.format=o.format),o.internalFormat!==void 0&&(u.internalFormat=o.internalFormat),o.type!==void 0&&(u.type=o.type),o.colorSpace!==void 0&&(u.colorSpace=o.colorSpace),o.minFilter!==void 0&&(u.minFilter=n(o.minFilter,$0)),o.magFilter!==void 0&&(u.magFilter=n(o.magFilter,$0)),o.anisotropy!==void 0&&(u.anisotropy=o.anisotropy),o.flipY!==void 0&&(u.flipY=o.flipY),o.generateMipmaps!==void 0&&(u.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(u.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(u.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(u.compareFunction=o.compareFunction),o.normalized!==void 0&&(u.normalized=o.normalized),o.userData!==void 0&&(u.userData=o.userData),s[o.uuid]=u}return s}parseObject(e,t,n,s,r){let a;function o(h){return t[h]===void 0&&Ze("ObjectLoader: Undefined geometry",h),t[h]}function l(h){if(h!==void 0){if(Array.isArray(h)){let d=[];for(let p=0,v=h.length;p<v;p++){let m=h[p];n[m]===void 0&&Ze("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[h]===void 0&&Ze("ObjectLoader: Undefined material",h),n[h]}}function c(h){return s[h]===void 0&&Ze("ObjectLoader: Undefined texture",h),s[h]}let u,f;switch(e.type){case"Scene":a=new qi,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new ze(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new ml(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new pl(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new mn(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new xi(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new ic(e.color,e.intensity);break;case"DirectionalLight":a=new jr(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new nc(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new sc(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new tc(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new ec(e.color,e.groundColor,e.intensity);break;case"LightProbe":let h=new xo().fromArray(e.sh);a=new rc(h,e.intensity);break;case"SkinnedMesh":u=o(e.geometry),f=l(e.material),a=new vl(u,f),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":u=o(e.geometry),f=l(e.material),a=new Ot(u,f);break;case"InstancedMesh":u=o(e.geometry),f=l(e.material);let d=e.count,p=e.instanceMatrix,v=e.instanceColor;a=new kr(u,f,d),a.instanceMatrix=new Ns(new Float32Array(p.array),16),v!==void 0&&(a.instanceColor=new Ns(new Float32Array(v.array),v.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":u=o(e.geometry),f=l(e.material),a=new yl(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,f),a.geometry=u,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(m=>{let g=null,_=null;return m.boundingBox!==void 0&&(g=new An().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(_=new yn().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:_}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=e.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new yn().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new An().fromJSON(e.boundingBox));break;case"LOD":a=new xl;break;case"Line":a=new Xi(o(e.geometry),l(e.material));break;case"LineLoop":a=new Ml(o(e.geometry),l(e.material));break;case"LineSegments":a=new gi(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new bl(o(e.geometry),l(e.material));break;case"Sprite":a=new gl(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new Tn;break;case"Bone":a=new $a;break;default:a=new Bt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new I().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let h=e.children;for(let d=0;d<h.length;d++)a.add(this.parseObject(h[d],t,n,s,r))}if(e.animations!==void 0){let h=e.animations;for(let d=0;d<h.length;d++){let p=h[d];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let h=e.levels;for(let d=0;d<h.length;d++){let p=h[d],v=a.getObjectByProperty("uuid",p.object);v!==void 0&&a.addLevel(v,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let s=t[n.skeleton];s===void 0?Ze("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,s=e.getObjectByProperty("uuid",n);s!==void 0?t.target=s:t.target=new Bt}})}},Oy={UVMapping:xc,CubeReflectionMapping:Ii,CubeRefractionMapping:gs,EquirectangularReflectionMapping:na,EquirectangularRefractionMapping:ia},Z0={RepeatWrapping:ir,ClampToEdgeWrapping:Jn,MirroredRepeatWrapping:Ba},$0={NearestFilter:nn,NearestMipmapNearestFilter:wo,NearestMipmapLinearFilter:vc,LinearFilter:Jt,LinearMipmapNearestFilter:Lf,LinearMipmapLinearFilter:ci},jd=new WeakMap,kh=class extends kn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{jd.has(a)===!0?(s&&s(jd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Hi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),jd.set(l,c),Hi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},_o=class{static getContext(){return rh===void 0&&(rh=new(window.AudioContext||window.webkitAudioContext)),rh}static setContext(e){rh=e}},Vh=class extends kn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Ri(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),u=_o.getContext(),f=e+"#decode";r.manager.itemStart(f),u.decodeAudioData(c,function(h){t(h),r.manager.itemEnd(f)}).catch(function(h){o(h),r.manager.itemEnd(f)})}catch(c){o(c)}},n,s);function o(l){s?s(l):ft(l),r.manager.itemError(e)}}},J0=new dt,K0=new dt,Er=new dt,Gh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new mn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new mn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Er.copy(e.projectionMatrix);let s=t.eyeSep/2,r=s*t.near/t.focus,a=t.near*Math.tan(Dr*t.fov*.5)/t.zoom,o,l;K0.elements[12]=-s,J0.elements[12]=s,o=-a*t.aspect+r,l=a*t.aspect+r,Er.elements[0]=2*t.near/(l-o),Er.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Er),o=-a*t.aspect-r,l=a*t.aspect-r,Er.elements[0]=2*t.near/(l-o),Er.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Er)}this.cameraL.matrix.copy(e.matrixWorld).multiply(K0),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(J0),this.cameraR.matrixWorldNeedsUpdate=!0}},Ia=-90,La=1,Pi=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Ia,La,e,t);s.layers=this.layers,this.add(s);let r=new mn(Ia,La,e,t);r.layers=this.layers,this.add(r);let a=new mn(Ia,La,e,t);a.layers=this.layers,this.add(a);let o=new mn(Ia,La,e,t);o.layers=this.layers,this.add(o);let l=new mn(Ia,La,e,t);l.layers=this.layers,this.add(l);let c=new mn(Ia,La,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uc=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Qr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=By.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Cr=new I,Qd=new gn,zy=new I,Rr=new I,Pr=new I,Hh=class extends Bt{constructor(){super(),this.type="AudioListener",this.context=_o.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Qr}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Cr,Qd,zy),Rr.set(0,0,-1).applyQuaternion(Qd),Pr.set(0,1,0).applyQuaternion(Qd),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Cr.x,n),t.positionY.linearRampToValueAtTime(Cr.y,n),t.positionZ.linearRampToValueAtTime(Cr.z,n),t.forwardX.linearRampToValueAtTime(Rr.x,n),t.forwardY.linearRampToValueAtTime(Rr.y,n),t.forwardZ.linearRampToValueAtTime(Rr.z,n),t.upX.linearRampToValueAtTime(Pr.x,n),t.upY.linearRampToValueAtTime(Pr.y,n),t.upZ.linearRampToValueAtTime(Pr.z,n)}else t.setPosition(Cr.x,Cr.y,Cr.z),t.setOrientation(Rr.x,Rr.y,Rr.z,Pr.x,Pr.y,Pr.z)}},hc=class extends Bt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Ze("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Ze("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Ze("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Ze("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Ze("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Ze("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Ze("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Ze("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Ir=new I,j0=new gn,ky=new I,Lr=new I,Wh=class extends hc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Ir,j0,ky),Lr.set(0,0,1).applyQuaternion(j0);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Ir.x,n),t.positionY.linearRampToValueAtTime(Ir.y,n),t.positionZ.linearRampToValueAtTime(Ir.z,n),t.orientationX.linearRampToValueAtTime(Lr.x,n),t.orientationY.linearRampToValueAtTime(Lr.y,n),t.orientationZ.linearRampToValueAtTime(Lr.z,n)}else t.setPosition(Ir.x,Ir.y,Ir.z),t.setOrientation(Lr.x,Lr.y,Lr.z)}},qh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},fc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){gn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;gn.multiplyQuaternionsFlat(e,a,e,t,e,n),gn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},nm="\\[\\]\\.:\\/",Vy=new RegExp("["+nm+"]","g"),im="[^"+nm+"]",Gy="[^"+nm.replace("\\.","")+"]",Hy=/((?:WC+[\/:])*)/.source.replace("WC",im),Wy=/(WCOD+)?/.source.replace("WCOD",Gy),qy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",im),Xy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",im),Yy=new RegExp("^"+Hy+Wy+qy+Xy+"$"),Zy=["material","materials","bones","map"],ah=["__proto__","constructor","prototype"],dp=class{constructor(e,t,n){let s=n||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vy,"")}static parseTrackName(e){let t=Yy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(ah.includes(n)||ah.includes(t.objectIndex)||ah.includes(s)||ah.includes(r)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=dp;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Xh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Li(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,s=arguments.length;n!==s;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let u=0,f=arguments.length;u!==f;++u){let h=arguments[u],d=h.uuid,p=t[d];if(p===void 0){p=l++,t[d]=p,e.push(h);for(let v=0,m=a;v!==m;++v)r[v].push(new Xt(h,n[v],s[v]))}else if(p<c){o=e[p];let v=--c,m=e[v];t[m.uuid]=p,e[p]=m,t[d]=v,e[v]=h;for(let g=0,_=a;g!==_;++g){let M=r[g],y=M[v],T=M[p];M[p]=y,T===void 0&&(T=new Xt(h,n[g],s[g])),M[v]=T}}else e[p]!==o&&ft("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,u=t[c];if(u!==void 0&&u>=r){let f=r++,h=e[f];t[h.uuid]=u,e[u]=h,t[c]=f,e[f]=l;for(let d=0,p=s;d!==p;++d){let v=n[d],m=v[f],g=v[u];v[u]=m,v[f]=g}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],u=c.uuid,f=t[u];if(f!==void 0)if(delete t[u],f<r){let h=--r,d=e[h],p=--a,v=e[p];f!==h&&(t[d.uuid]=f),e[f]=d,h!==p&&(t[v.uuid]=h),e[h]=v,e.pop();for(let m=0,g=s;m!==g;++m){let _=n[m],M=_[h],y=_[p];_[f]=M,_[h]=y,_.pop()}}else{let h=--a,d=e[h];f!==h&&(t[d.uuid]=f),e[f]=d,e.pop();for(let p=0,v=s;p!==v;++p){let m=n[p];m[f]=m[h],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,s=n[e],r=this._bindings;if(s!==void 0)return r[s];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,u=this.nCachedObjects_,f=new Array(c);s=r.length,n[e]=s,a.push(e),o.push(t),r.push(f);for(let h=u,d=l.length;h!==d;++h){let p=l[h];f[h]=new Xt(p,e,t)}return f}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let s=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=s[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),s[n]=s[o],s.pop()}}},dc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:tr,endingEnd:tr};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=zp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case zf:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case tu:default:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===kp;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Bp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=nr,s.endingEnd=nr):(e?s.endingStart=this.zeroSlopeAtStart?nr:tr:s.endingStart=ka,t?s.endingEnd=this.zeroSlopeAtEnd?nr:tr:s.endingEnd=ka),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},$y=new Float32Array(1),Yh=class extends ri{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let f=0;f!==r;++f){let h=s[f],d=h.name,p=u.get(d);if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let v=t&&t._propertyBindings[f].binding.parsedPath;p=new fc(Xt.create(n,d,v),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,h=(e._localRoot||this._root).uuid;f.delete(h),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new fo(new Float32Array(2),new Float32Array(2),1,$y),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?hr.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=tu),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new dc(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?hr.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Zh=class extends qa{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Ls(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(s)}},$h=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},Jy=0,Jh=class extends ri{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Jy++}),this.name="",this.usage=nu,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,s=t.length;n<s;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Kh=class{constructor(e,t,n,s,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Q0=new dt,jh=class{constructor(e,t,n=0,s=1/0){this.ray=new Ds(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ft("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Q0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Q0),this}intersectObject(e,t=!0,n=[]){return pp(e,this,n,t),n.sort(eg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)pp(e[s],this,n,t);return n.sort(eg),n}};Qh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ze("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ef=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},tf=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},nf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},tg=new xe,pc=class{constructor(e=new xe(1/0,1/0),t=new xe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tg.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tg).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ng=new I,oh=new I,Da=new I,Na=new I,ep=new I,Ky=new I,jy=new I,sf=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ng.subVectors(e,this.start),oh.subVectors(this.end,this.start);let n=oh.dot(oh);if(n===0)return 0;let r=oh.dot(ng)/n;return t&&(r=yt(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Ky,n=jy){let s=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,u=e.end;Da.subVectors(c,o),Na.subVectors(u,l),ep.subVectors(o,l);let f=Da.dot(Da),h=Na.dot(Na),d=Na.dot(ep);if(f<=s&&h<=s)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(f<=s)r=0,a=d/h,a=yt(a,0,1);else{let p=Da.dot(ep);if(h<=s)a=0,r=yt(-p/f,0,1);else{let v=Da.dot(Na),m=f*h-v*v;m!==0?r=yt((v*d-p*h)/m,0,1):r=0,a=(v*r+d)/h,a<0?(a=0,r=yt(-p/f,0,1)):a>1&&(a=1,r=yt((v-p)/f,0,1))}}return t.copy(o).addScaledVector(Da,r),n.copy(l).addScaledVector(Na,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},ig=new I,rf=class extends Bt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new xt,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,u=o/l*Math.PI*2;s.push(Math.cos(c),Math.sin(c),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new Xe(s,3));let r=new Nn({fog:!1,toneMapped:!1});this.cone=new gi(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),ig.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(ig),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},er=new I,lh=new dt,tp=new dt,af=class extends gi{constructor(e){let t=_x(e),n=new xt,s=[],r=[];for(let c=0;c<t.length;c++){let u=t[c];u.parent&&u.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Xe(s,3)),n.setAttribute("color",new Xe(r,3));let a=new Nn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new ze(255),l=new ze(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,s=n.getAttribute("position");tp.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(lh.multiplyMatrices(tp,o.matrixWorld),er.setFromMatrixPosition(lh),s.setXYZ(a,er.x,er.y,er.z),lh.multiplyMatrices(tp,o.parent.matrixWorld),er.setFromMatrixPosition(lh),s.setXYZ(a+1,er.x,er.y,er.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};of=class extends Ot{constructor(e,t,n){let s=new ur(t,4,2),r=new ai({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Qy=new I,sg=new ze,rg=new ze,lf=class extends Bt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let s=new lo(t);s.rotateY(Math.PI*.5),this.material=new ai({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=s.getAttribute("position"),a=new Float32Array(r.count*3);s.setAttribute("color",new At(a,3)),this.add(new Ot(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");sg.copy(this.light.color),rg.copy(this.light.groundColor);for(let n=0,s=t.count;n<s;n++){let r=n<s/2?sg:rg;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(Qy.setFromMatrixPosition(this.light.matrixWorld).negate())}},cf=class extends gi{constructor(e=10,t=10,n=4473924,s=8947848){n=new ze(n),s=new ze(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let h=0,d=0,p=-o;h<=t;h++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let v=h===r?n:s;v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3}let u=new xt;u.setAttribute("position",new Xe(l,3)),u.setAttribute("color",new Xe(c,3));let f=new Nn({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},uf=class extends gi{constructor(e=10,t=16,n=8,s=64,r=4473924,a=8947848){r=new ze(r),a=new ze(a);let o=[],l=[];if(t>1)for(let f=0;f<t;f++){let h=f/t*(Math.PI*2),d=Math.sin(h)*e,p=Math.cos(h)*e;o.push(0,0,0),o.push(d,0,p);let v=f&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let f=0;f<n;f++){let h=f&1?r:a,d=e-e/n*f;for(let p=0;p<s;p++){let v=p/s*(Math.PI*2),m=Math.sin(v)*d,g=Math.cos(v)*d;o.push(m,0,g),l.push(h.r,h.g,h.b),v=(p+1)/s*(Math.PI*2),m=Math.sin(v)*d,g=Math.cos(v)*d,o.push(m,0,g),l.push(h.r,h.g,h.b)}}let c=new xt;c.setAttribute("position",new Xe(o,3)),c.setAttribute("color",new Xe(l,3));let u=new Nn({vertexColors:!0,toneMapped:!1});super(c,u),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ag=new I,ch=new I,og=new I,hf=class extends Bt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let s=new xt;s.setAttribute("position",new Xe([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Nn({fog:!1,toneMapped:!1});this.lightPlane=new Xi(s,r),this.add(this.lightPlane),s=new xt,s.setAttribute("position",new Xe([0,0,0,0,0,1],3)),this.targetLine=new Xi(s,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),ag.setFromMatrixPosition(this.light.matrixWorld),ch.setFromMatrixPosition(this.light.target.matrixWorld),og.subVectors(ch,ag),this.lightPlane.lookAt(ch),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(ch),this.targetLine.scale.z=og.length()}},uh=new I,dn=new Kr,ff=class extends gi{constructor(e){let t=new xt,n=new Nn({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,v){l(p),l(v)}function l(p){s.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(s.length/3-1)}t.setAttribute("position",new Xe(s,3)),t.setAttribute("color",new Xe(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new ze(16755200),u=new ze(16711680),f=new ze(43775),h=new ze(16777215),d=new ze(3355443);this.setColors(c,u,f,h,d)}setColors(e,t,n,s,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,s=1,r,a;if(dn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===si)r=-1,a=1;else if(this.camera.coordinateSystem===sr)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);pn("c",t,e,dn,0,0,r),pn("t",t,e,dn,0,0,a),pn("n1",t,e,dn,-n,-s,r),pn("n2",t,e,dn,n,-s,r),pn("n3",t,e,dn,-n,s,r),pn("n4",t,e,dn,n,s,r),pn("f1",t,e,dn,-n,-s,a),pn("f2",t,e,dn,n,-s,a),pn("f3",t,e,dn,-n,s,a),pn("f4",t,e,dn,n,s,a),pn("u1",t,e,dn,n*.7,s*1.1,r),pn("u2",t,e,dn,-n*.7,s*1.1,r),pn("u3",t,e,dn,0,s*2,r),pn("cf1",t,e,dn,-n,0,a),pn("cf2",t,e,dn,n,0,a),pn("cf3",t,e,dn,0,-s,a),pn("cf4",t,e,dn,0,s,a),pn("cn1",t,e,dn,-n,0,r),pn("cn2",t,e,dn,n,0,r),pn("cn3",t,e,dn,0,-s,r),pn("cn4",t,e,dn,0,s,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};hh=new An,df=class extends gi{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new xt;r.setIndex(new At(n,1)),r.setAttribute("position",new At(s,3)),super(r,new Nn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&hh.setFromObject(this.object),hh.isEmpty())return;let e=hh.min,t=hh.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},pf=class extends gi{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new xt;r.setIndex(new At(n,1)),r.setAttribute("position",new Xe(s,3)),super(r,new Nn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},mf=class extends Xi{constructor(e,t=1,n=16776960){let s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new xt;a.setAttribute("position",new Xe(r,3)),a.computeBoundingSphere(),super(a,new Nn({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new xt;l.setAttribute("position",new Xe(o,3)),l.computeBoundingSphere(),this.add(new Ot(l,new ai({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},lg=new I,gf=class extends Bt{constructor(e=new I(0,0,1),t=new I(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",fh===void 0&&(fh=new xt,fh.setAttribute("position",new Xe([0,0,0,0,1,0],3)),np=new to(.5,1,5,1),np.translate(0,-.5,0)),this.position.copy(t),this.line=new Xi(fh,new Nn({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ot(np,new ai({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{lg.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(lg,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},xf=class extends gi{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new xt;s.setAttribute("position",new Xe(t,3)),s.setAttribute("color",new Xe(n,3));let r=new Nn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,n){let s=new ze,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},vf=class{constructor(){this.type="ShapePath",this.color=new ze,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new cr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let u=!1,f=c.length;for(let h=0,d=f-1;h<f;d=h++){let p=c[h],v=c[d];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(u=!u)}return u}function t(l,c){let u=c.getCenter(new xe);if(e(u,l))return u;let f=u.y,h=[],d=l.length;for(let p=0;p<d;p++){let v=l[p],m=l[(p+1)%d];if(v.y>f!=m.y>f){let g=v.x+(f-v.y)*(m.x-v.x)/(m.y-v.y);h.push(g)}}return h.length>1&&(h.sort((p,v)=>p-v),u.x=(h[0]+h[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ze('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=Ai.area(c);if(u===0)continue;let f=new pc;for(let h=0;h<c.length;h++)f.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let f=l-1;f>=0;f--){let h=r[f];if(h.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}s(c.winding)===s(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new fs;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let u=new cr;u.curves=l.subPath.curves,c.holes.push(u)}return a}},_f=class extends ri{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},Ps=e1();yo=class{static toHalfFloat(e){return t1(e)}static fromHalfFloat(e){return n1(e)}};yf=class{static contain(e,t){return i1(e,t)}static cover(e,t){return s1(e,t)}static fill(e){return r1(e)}static getByteLength(e,t,n,s){return qf(e,t,n,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});var xr={};c_(xr,{ACESFilmicToneMapping:()=>Cf,AddEquation:()=>pr,AddOperation:()=>Fp,AdditiveAnimationBlendMode:()=>zf,AdditiveBlending:()=>Mo,AgXToneMapping:()=>Pf,AlphaFormat:()=>Of,AlwaysCompare:()=>Gf,AlwaysDepth:()=>al,AlwaysStencilFunc:()=>Hp,AmbientLight:()=>ic,AnimationAction:()=>dc,AnimationClip:()=>hr,AnimationLoader:()=>Nh,AnimationMixer:()=>Yh,AnimationObjectGroup:()=>Xh,AnimationUtils:()=>Dh,ArcCurve:()=>Cl,ArrayCamera:()=>uc,ArrowHelper:()=>gf,AttachedBindMode:()=>dh,Audio:()=>hc,AudioAnalyser:()=>qh,AudioContext:()=>_o,AudioListener:()=>Hh,AudioLoader:()=>Vh,AxesHelper:()=>xf,BackSide:()=>Un,BasicDepthPacking:()=>Vp,BasicShadowMap:()=>fg,BatchedMesh:()=>yl,BezierInterpolant:()=>jl,Bone:()=>$a,BooleanKeyframeTrack:()=>ds,Box2:()=>pc,Box3:()=>An,Box3Helper:()=>pf,BoxGeometry:()=>hs,BoxHelper:()=>df,BufferAttribute:()=>At,BufferGeometry:()=>xt,BufferGeometryLoader:()=>cc,ByteType:()=>Df,Cache:()=>Hi,Camera:()=>Kr,CameraHelper:()=>ff,CanvasTexture:()=>Ph,CapsuleGeometry:()=>wl,CatmullRomCurve3:()=>Rl,CineonToneMapping:()=>Ef,CircleGeometry:()=>Tl,ClampToEdgeWrapping:()=>Jn,Clock:()=>Qh,Color:()=>ze,ColorKeyframeTrack:()=>po,ColorManagement:()=>Lt,Compatibility:()=>ex,CompressedArrayTexture:()=>Ch,CompressedCubeTexture:()=>Rh,CompressedTexture:()=>Vr,CompressedTextureLoader:()=>Uh,ConeGeometry:()=>to,ConstantAlphaFactor:()=>Dp,ConstantColorFactor:()=>Ip,Controls:()=>_f,CubeCamera:()=>Pi,CubeDepthTexture:()=>ja,CubeReflectionMapping:()=>Ii,CubeRefractionMapping:()=>gs,CubeTexture:()=>lr,CubeTextureLoader:()=>Fh,CubicBezierCurve:()=>no,CubicBezierCurve3:()=>Pl,CubicInterpolant:()=>Jl,CullFaceBack:()=>Mf,CullFaceFront:()=>xp,CullFaceFrontBack:()=>hg,CullFaceNone:()=>gp,Curve:()=>oi,CurvePath:()=>Ll,CustomBlending:()=>mc,CustomToneMapping:()=>Rf,CylinderGeometry:()=>eo,Cylindrical:()=>tf,Data3DTexture:()=>Ls,DataArrayTexture:()=>Fr,DataTexture:()=>zn,DataTextureLoader:()=>Oh,DataUtils:()=>yo,DecrementStencilOp:()=>Ig,DecrementWrapStencilOp:()=>Dg,DefaultLoadingManager:()=>tm,DepthFormat:()=>Wi,DepthStencilFormat:()=>Zi,DepthTexture:()=>Ci,DetachedBindMode:()=>Op,DirectionalLight:()=>jr,DirectionalLightHelper:()=>hf,DiscreteInterpolant:()=>Kl,DodecahedronGeometry:()=>Al,DoubleSide:()=>Vn,DstAlphaFactor:()=>Ap,DstColorFactor:()=>Cp,DynamicCopyUsage:()=>Zg,DynamicDrawUsage:()=>Gg,DynamicReadUsage:()=>qg,EdgesGeometry:()=>El,EllipseCurve:()=>Gr,EqualCompare:()=>Xp,EqualDepth:()=>ll,EqualStencilFunc:()=>Og,EquirectangularReflectionMapping:()=>na,EquirectangularRefractionMapping:()=>ia,Euler:()=>Ei,EventDispatcher:()=>ri,ExternalTexture:()=>Qa,ExtrudeGeometry:()=>Wr,FileLoader:()=>Ri,Float16BufferAttribute:()=>Sh,Float32BufferAttribute:()=>Xe,FloatType:()=>En,Fog:()=>ml,FogExp2:()=>pl,FramebufferTexture:()=>Eh,FrontSide:()=>Bs,Frustum:()=>us,FrustumArray:()=>Ja,GLBufferAttribute:()=>Kh,GLSL1:()=>Jg,GLSL3:()=>Hf,GreaterCompare:()=>Yp,GreaterDepth:()=>ul,GreaterEqualCompare:()=>Vf,GreaterEqualDepth:()=>cl,GreaterEqualStencilFunc:()=>Vg,GreaterStencilFunc:()=>zg,GridHelper:()=>cf,Group:()=>Tn,HTMLTexture:()=>Ih,HalfFloatType:()=>Kt,HemisphereLight:()=>ec,HemisphereLightHelper:()=>lf,IcosahedronGeometry:()=>qr,ImageBitmapLoader:()=>kh,ImageLoader:()=>fr,ImageUtils:()=>dl,IncrementStencilOp:()=>Pg,IncrementWrapStencilOp:()=>Lg,InstancedBufferAttribute:()=>Ns,InstancedBufferGeometry:()=>oc,InstancedInterleavedBuffer:()=>lc,InstancedMesh:()=>kr,Int16BufferAttribute:()=>Mh,Int32BufferAttribute:()=>bh,Int8BufferAttribute:()=>vh,IntType:()=>_c,InterleavedBuffer:()=>zr,InterleavedBufferAttribute:()=>or,Interpolant:()=>Os,InterpolateBezier:()=>ph,InterpolateDiscrete:()=>za,InterpolateLinear:()=>fl,InterpolateSmooth:()=>el,InterpolationSamplingMode:()=>Qg,InterpolationSamplingType:()=>jg,InvertStencilOp:()=>Ng,KeepStencilOp:()=>tl,KeyframeTrack:()=>Kn,LOD:()=>xl,LatheGeometry:()=>Fl,Layers:()=>Or,LessCompare:()=>qp,LessDepth:()=>ol,LessEqualCompare:()=>kf,LessEqualDepth:()=>Nr,LessEqualStencilFunc:()=>Bg,LessStencilFunc:()=>Fg,Light:()=>Yi,LightProbe:()=>rc,LightShadow:()=>Jr,Line:()=>Xi,Line3:()=>sf,LineBasicMaterial:()=>Nn,LineCurve:()=>io,LineCurve3:()=>Il,LineDashedMaterial:()=>$l,LineLoop:()=>Ml,LineSegments:()=>gi,LinearFilter:()=>Jt,LinearInterpolant:()=>fo,LinearMipMapLinearFilter:()=>xg,LinearMipMapNearestFilter:()=>gg,LinearMipmapLinearFilter:()=>ci,LinearMipmapNearestFilter:()=>Lf,LinearSRGBColorSpace:()=>Va,LinearToneMapping:()=>Tf,LinearTransfer:()=>Ga,Loader:()=>kn,LoaderUtils:()=>vo,LoadingManager:()=>go,LoopOnce:()=>Bp,LoopPingPong:()=>kp,LoopRepeat:()=>zp,MOUSE:()=>cg,Material:()=>Mn,MaterialBlending:()=>dg,MaterialLoader:()=>ac,MathUtils:()=>cx,Matrix2:()=>nf,Matrix3:()=>Mt,Matrix4:()=>dt,MaxEquation:()=>bp,Mesh:()=>Ot,MeshBasicMaterial:()=>ai,MeshDepthMaterial:()=>uo,MeshDistanceMaterial:()=>ho,MeshLambertMaterial:()=>Yl,MeshMatcapMaterial:()=>Zl,MeshNormalMaterial:()=>Xl,MeshPhongMaterial:()=>Wl,MeshPhysicalMaterial:()=>Yr,MeshStandardMaterial:()=>Fs,MeshToonMaterial:()=>ql,MinEquation:()=>Mp,MirroredRepeatWrapping:()=>Ba,MixOperation:()=>Up,MultiplyBlending:()=>Sf,MultiplyOperation:()=>So,NearestFilter:()=>nn,NearestMipMapLinearFilter:()=>mg,NearestMipMapNearestFilter:()=>pg,NearestMipmapLinearFilter:()=>vc,NearestMipmapNearestFilter:()=>wo,NeutralToneMapping:()=>If,NeverCompare:()=>Wp,NeverDepth:()=>rl,NeverStencilFunc:()=>Ug,NoBlending:()=>ms,NoColorSpace:()=>_i,NoNormalPacking:()=>Tg,NoToneMapping:()=>vi,NormalAnimationBlendMode:()=>tu,NormalBlending:()=>ta,NormalGAPacking:()=>Eg,NormalRGPacking:()=>Ag,NotEqualCompare:()=>Zp,NotEqualDepth:()=>hl,NotEqualStencilFunc:()=>kg,NumberKeyframeTrack:()=>Zr,Object3D:()=>Bt,ObjectLoader:()=>zh,ObjectSpaceNormalMap:()=>Gp,OctahedronGeometry:()=>lo,OneFactor:()=>gc,OneMinusConstantAlphaFactor:()=>Np,OneMinusConstantColorFactor:()=>Lp,OneMinusDstAlphaFactor:()=>Ep,OneMinusDstColorFactor:()=>Rp,OneMinusSrcAlphaFactor:()=>bo,OneMinusSrcColorFactor:()=>Tp,OrthographicCamera:()=>xi,PCFShadowMap:()=>dr,PCFSoftShadowMap:()=>vp,PMREMGenerator:()=>aa,Path:()=>cr,PerspectiveCamera:()=>mn,Plane:()=>Ti,PlaneGeometry:()=>li,PlaneHelper:()=>mf,PointLight:()=>nc,PointLightHelper:()=>of,Points:()=>bl,PointsMaterial:()=>Ka,PolarGridHelper:()=>uf,PolyhedronGeometry:()=>Us,PositionalAudio:()=>Wh,PropertyBinding:()=>Xt,PropertyMixer:()=>fc,QuadraticBezierCurve:()=>so,QuadraticBezierCurve3:()=>ro,Quaternion:()=>gn,QuaternionKeyframeTrack:()=>$r,QuaternionLinearInterpolant:()=>Ql,R11_EAC_Format:()=>Lc,RED_GREEN_RGTC2_Format:()=>Io,RED_RGTC1_Format:()=>jc,REVISION:()=>mp,RG11_EAC_Format:()=>Po,RGBADepthPacking:()=>bg,RGBAFormat:()=>Dn,RGBAIntegerFormat:()=>wc,RGBA_ASTC_10x10_Format:()=>Xc,RGBA_ASTC_10x5_Format:()=>Hc,RGBA_ASTC_10x6_Format:()=>Wc,RGBA_ASTC_10x8_Format:()=>qc,RGBA_ASTC_12x10_Format:()=>Yc,RGBA_ASTC_12x12_Format:()=>Zc,RGBA_ASTC_4x4_Format:()=>Uc,RGBA_ASTC_5x4_Format:()=>Fc,RGBA_ASTC_5x5_Format:()=>Oc,RGBA_ASTC_6x5_Format:()=>Bc,RGBA_ASTC_6x6_Format:()=>zc,RGBA_ASTC_8x5_Format:()=>kc,RGBA_ASTC_8x6_Format:()=>Vc,RGBA_ASTC_8x8_Format:()=>Gc,RGBA_BPTC_Format:()=>$c,RGBA_ETC2_EAC_Format:()=>Ic,RGBA_PVRTC_2BPPV1_Format:()=>Cc,RGBA_PVRTC_4BPPV1_Format:()=>Ec,RGBA_S3TC_DXT1_Format:()=>Eo,RGBA_S3TC_DXT3_Format:()=>Co,RGBA_S3TC_DXT5_Format:()=>Ro,RGBDepthPacking:()=>Sg,RGBFormat:()=>Bf,RGBIntegerFormat:()=>vg,RGB_BPTC_SIGNED_Format:()=>Jc,RGB_BPTC_UNSIGNED_Format:()=>Kc,RGB_ETC1_Format:()=>Rc,RGB_ETC2_Format:()=>Pc,RGB_PVRTC_2BPPV1_Format:()=>Ac,RGB_PVRTC_4BPPV1_Format:()=>Tc,RGB_S3TC_DXT1_Format:()=>Ao,RGDepthPacking:()=>wg,RGFormat:()=>zs,RGIntegerFormat:()=>Sc,RawShaderMaterial:()=>co,Ray:()=>Ds,Raycaster:()=>jh,RectAreaLight:()=>sc,RedFormat:()=>bc,RedIntegerFormat:()=>To,ReinhardToneMapping:()=>Af,RenderObjectRefreshType:()=>tx,RenderTarget:()=>qa,RenderTarget3D:()=>Zh,RepeatWrapping:()=>ir,ReplaceStencilOp:()=>Rg,ReverseSubtractEquation:()=>yp,RingGeometry:()=>Xr,SIGNED_R11_EAC_Format:()=>Dc,SIGNED_RED_GREEN_RGTC2_Format:()=>eu,SIGNED_RED_RGTC1_Format:()=>Qc,SIGNED_RG11_EAC_Format:()=>Nc,SRGBColorSpace:()=>Ln,SRGBTransfer:()=>Gt,Scene:()=>qi,ShaderChunk:()=>Et,ShaderLib:()=>$i,ShaderMaterial:()=>Ht,ShadowMaterial:()=>Hl,Shape:()=>fs,ShapeGeometry:()=>Ol,ShapePath:()=>vf,ShapeUtils:()=>Ai,ShortType:()=>Nf,Skeleton:()=>_l,SkeletonHelper:()=>af,SkinnedMesh:()=>vl,Source:()=>mh,Sphere:()=>yn,SphereGeometry:()=>ur,Spherical:()=>ef,SphericalHarmonics3:()=>xo,SplineCurve:()=>ao,SpotLight:()=>tc,SpotLightHelper:()=>rf,Sprite:()=>gl,SpriteMaterial:()=>Za,SrcAlphaFactor:()=>wf,SrcAlphaSaturateFactor:()=>Pp,SrcColorFactor:()=>wp,StaticCopyUsage:()=>Yg,StaticDrawUsage:()=>nu,StaticReadUsage:()=>Wg,StereoCamera:()=>Gh,StreamCopyUsage:()=>$g,StreamDrawUsage:()=>Hg,StreamReadUsage:()=>Xg,StringKeyframeTrack:()=>ps,SubtractEquation:()=>_p,SubtractiveBlending:()=>bf,TOUCH:()=>ug,TangentSpaceNormalMap:()=>xs,TetrahedronGeometry:()=>Bl,Texture:()=>sn,TextureLoader:()=>Bh,TextureSource:()=>mi,TextureUtils:()=>yf,Timer:()=>Qr,TimestampQuery:()=>Kg,TorusGeometry:()=>zl,TorusKnotGeometry:()=>kl,Triangle:()=>ar,TriangleFanDrawMode:()=>Mg,TriangleStripDrawMode:()=>yg,TrianglesDrawMode:()=>_g,TubeGeometry:()=>Vl,UVMapping:()=>xc,Uint16BufferAttribute:()=>Xa,Uint32BufferAttribute:()=>Ya,Uint8BufferAttribute:()=>_h,Uint8ClampedBufferAttribute:()=>yh,Uniform:()=>$h,UniformsGroup:()=>Jh,UniformsLib:()=>$e,UniformsUtils:()=>gr,UnsignedByteType:()=>jn,UnsignedInt101111Type:()=>Ff,UnsignedInt248Type:()=>mr,UnsignedInt5999Type:()=>Uf,UnsignedIntType:()=>Qn,UnsignedShort4444Type:()=>yc,UnsignedShort5551Type:()=>Mc,UnsignedShortType:()=>sa,VSMShadowMap:()=>ea,Vector2:()=>xe,Vector3:()=>I,Vector4:()=>Dt,VectorKeyframeTrack:()=>mo,VideoFrameTexture:()=>Ah,VideoTexture:()=>Sl,WebGL3DRenderTarget:()=>xh,WebGLArrayRenderTarget:()=>gh,WebGLCoordinateSystem:()=>si,WebGLCubeRenderTarget:()=>Ji,WebGLRenderTarget:()=>Yt,WebGLRenderer:()=>au,WebGLUtils:()=>Kx,WebGPUCoordinateSystem:()=>sr,WebXRController:()=>Br,WireframeGeometry:()=>Gl,WrapAroundEnding:()=>ka,ZeroCurvatureEnding:()=>tr,ZeroFactor:()=>Sp,ZeroSlopeEnding:()=>nr,ZeroStencilOp:()=>Cg,createCanvasElement:()=>$p,error:()=>ft,getConsoleFunction:()=>rx,log:()=>Wa,setConsoleFunction:()=>sx,warn:()=>Ze,warnOnce:()=>Bn});function Vx(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function o1(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let v=h[d],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,v=h.length;p<v;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}function $f(i,e,t){return new Ji(i,{minFilter:ci,generateMipmaps:e,type:Kt,colorSpace:Va,depthBuffer:t})}function Do(i,e,t){return new Ht({name:i,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:Un,blending:ms,depthTest:!1,depthWrite:!1})}function yx(i){return Do(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mx(i){return Do(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Hb(){return Do("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function qb(i,e,t,n,s,r){let a=new ze(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function v(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Ii||x===gs||x===na||x===ia)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(T):w=e.get(w)}return w}function m(T){let w=T.background,x=d.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==b){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new om(i)),x.renderTarget=p.fromTexture(w,b,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(T){let w=!1,x=v(T);x===null?M(a,o):x&&x.isColor&&(M(x,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,w){let x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new Ot(new hs(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:ra($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wb.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gx),c.material.toneMapped=Lt.getTransfer(x.colorSpace)!==Gt,(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ot(new li(2,2),new Ht({name:"BackgroundMaterial",uniforms:ra($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Lt.getTransfer(x.colorSpace)!==Gt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,w){T.getRGB(Xf,em(i)),t.buffers.color.setClear(Xf.r,Xf.g,Xf.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:g,addToRenderList:_,dispose:y}}function Xb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(F,X,B,q,K){let se=!1,J=f(F,q,B,X);r!==J&&(r=J,c(r.object)),se=d(F,q,B,K),se&&p(F,q,B,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(se||a)&&(a=!1,y(F,X,B,q),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function f(F,X,B,q){let K=q.wireframe===!0,se=n[X.id];se===void 0&&(se={},n[X.id]=se);let J=F.isInstancedMesh===!0?F.id:0,ue=se[J];ue===void 0&&(ue={},se[J]=ue);let ee=ue[B.id];ee===void 0&&(ee={},ue[B.id]=ee);let de=ee[K];return de===void 0&&(de=h(l()),ee[K]=de),de}function h(F){let X=[],B=[],q=[];for(let K=0;K<t;K++)X[K]=0,B[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:B,attributeDivisors:q,object:F,attributes:{},index:null}}function d(F,X,B,q){let K=r.attributes,se=X.attributes,J=0,ue=B.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let Le=K[ee],ke=se[ee];if(ke===void 0&&(ee==="instanceMatrix"&&F.instanceMatrix&&(ke=F.instanceMatrix),ee==="instanceColor"&&F.instanceColor&&(ke=F.instanceColor)),Le===void 0||Le.attribute!==ke||ke&&Le.data!==ke.data)return!0;J++}return r.attributesNum!==J||r.index!==q}function p(F,X,B,q){let K={},se=X.attributes,J=0,ue=B.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let Le=se[ee];Le===void 0&&(ee==="instanceMatrix"&&F.instanceMatrix&&(Le=F.instanceMatrix),ee==="instanceColor"&&F.instanceColor&&(Le=F.instanceColor));let ke={};ke.attribute=Le,Le&&Le.data&&(ke.data=Le.data),K[ee]=ke,J++}r.attributes=K,r.attributesNum=J,r.index=q}function v(){let F=r.newAttributes;for(let X=0,B=F.length;X<B;X++)F[X]=0}function m(F){g(F,0)}function g(F,X){let B=r.newAttributes,q=r.enabledAttributes,K=r.attributeDivisors;B[F]=1,q[F]===0&&(i.enableVertexAttribArray(F),q[F]=1),K[F]!==X&&(i.vertexAttribDivisor(F,X),K[F]=X)}function _(){let F=r.newAttributes,X=r.enabledAttributes;for(let B=0,q=X.length;B<q;B++)X[B]!==F[B]&&(i.disableVertexAttribArray(B),X[B]=0)}function M(F,X,B,q,K,se,J){J===!0?i.vertexAttribIPointer(F,X,B,K,se):i.vertexAttribPointer(F,X,B,q,K,se)}function y(F,X,B,q){v();let K=q.attributes,se=B.getAttributes(),J=X.defaultAttributeValues;for(let ue in se){let ee=se[ue];if(ee.location>=0){let de=K[ue];if(de===void 0&&(ue==="instanceMatrix"&&F.instanceMatrix&&(de=F.instanceMatrix),ue==="instanceColor"&&F.instanceColor&&(de=F.instanceColor)),de!==void 0){let Le=de.normalized,ke=de.itemSize,nt=e.get(de);if(nt===void 0)continue;let re=nt.buffer,Ie=nt.type,Ye=nt.bytesPerElement,at=Ie===i.INT||Ie===i.UNSIGNED_INT||de.gpuType===_c;if(de.isInterleavedBufferAttribute){let Oe=de.data,me=Oe.isInterleavedBuffer===!0?Oe.stride:Oe.itemSize,ve=de.offset;if(Oe.isInstancedInterleavedBuffer||Oe.isInstancedBufferAttribute){for(let he=0;he<ee.locationSize;he++)g(ee.location+he,Oe.meshPerAttribute);F.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let he=0;he<ee.locationSize;he++)m(ee.location+he);i.bindBuffer(i.ARRAY_BUFFER,re);for(let he=0;he<ee.locationSize;he++)M(ee.location+he,ke/ee.locationSize,Ie,Le,me*Ye,(ve+ke/ee.locationSize*he)*Ye,at)}else{if(de.isInstancedBufferAttribute){for(let Oe=0;Oe<ee.locationSize;Oe++)g(ee.location+Oe,de.meshPerAttribute);F.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Oe=0;Oe<ee.locationSize;Oe++)m(ee.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Oe=0;Oe<ee.locationSize;Oe++)M(ee.location+Oe,ke/ee.locationSize,Ie,Le,ke*Ye,ke/ee.locationSize*Oe*Ye,at)}}else if(J!==void 0){let Le=J[ue];if(Le!==void 0)switch(Le.length){case 2:i.vertexAttrib2fv(ee.location,Le);break;case 3:i.vertexAttrib3fv(ee.location,Le);break;case 4:i.vertexAttrib4fv(ee.location,Le);break;default:i.vertexAttrib1fv(ee.location,Le)}}}}_()}function T(){P();for(let F in n){let X=n[F];for(let B in X){let q=X[B];for(let K in q){let se=q[K];for(let J in se)u(se[J].object),delete se[J];delete q[K]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let X=n[F.id];for(let B in X){let q=X[B];for(let K in q){let se=q[K];for(let J in se)u(se[J].object),delete se[J];delete q[K]}}delete n[F.id]}function x(F){for(let X in n){let B=n[X];for(let q in B){let K=B[q];if(K[F.id]===void 0)continue;let se=K[F.id];for(let J in se)u(se[J].object),delete se[J];delete K[F.id]}}}function b(F){for(let X in n){let B=n[X],q=F.isInstancedMesh===!0?F.id:0,K=B[q];if(K!==void 0){for(let se in K){let J=K[se];for(let ue in J)u(J[ue].object),delete J[ue];delete K[se]}delete B[q],Object.keys(B).length===0&&delete n[X]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Yb(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Dn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==jn&&x!==En&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:w}}function $b(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ti,o=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,M=_*4,y=g.clippingState||null;l.value=y,y=u(p,h,M,d);for(let T=0;T!==M;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=d;M!==v;++M,y+=4)a.copy(f[M]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function tS(){return Do("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nS(){return Do("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function iS(){return Do("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function sS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===na||d===ia)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new Ji(p.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===na||d===ia,v=d===Ii||d===gs;if(p||v){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new aa(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new aa(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===na?h.mapping=Ii:d===ia&&(h.mapping=gs),h}function l(h){let d=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function rS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bn("WebGLRenderer: "+n+" extension not supported."),s}}}function aS(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,M=m.count>=65535?Ya:Xa,y=new M(Math.ceil(_/3)*6,1),T=y.array;if(v!==null){let x=v.array;g=v.version;for(let b=0,P=0;b<_;b+=3){let C=x[b+0],F=x[b+1],X=x[b+2];T[P++]=C,T[P++]=F,T[P++]=F,T[P++]=X,T[P++]=X,T[P++]=C}}else{g=m.version;for(let x=0,b=0;x<_;x+=3){let P=x+0,C=x+1,F=x+2;T[b++]=P,T[b++]=C,T[b++]=C,T[b++]=F,T[b++]=F,T[b++]=P}}y.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,y)}function h(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function oS(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function lS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cS(i,e,t){let n=new WeakMap,s=new Dt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*T*4*f),x=new Fr(w,y,T,f);x.type=En,x.needsUpdate=!0;let b=M*4;for(let C=0;C<f;C++){let F=m[C],X=g[C],B=_[C],q=y*T*4*C;for(let K=0;K<F.count;K++){let se=K*b;d===!0&&(s.fromBufferAttribute(F,K),w[q+se+0]=s.x,w[q+se+1]=s.y,w[q+se+2]=s.z,w[q+se+3]=0),p===!0&&(s.fromBufferAttribute(X,K),w[q+se+4]=s.x,w[q+se+5]=s.y,w[q+se+6]=s.z,w[q+se+7]=0),v===!0&&(s.fromBufferAttribute(B,K),w[q+se+8]=s.x,w[q+se+9]=s.y,w[q+se+10]=s.z,w[q+se+11]=B.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new xe(y,T)},n.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function uS(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function fS(i,e,t,n,s,r){let a=new Yt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new xt;u.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let f=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Ot(u,f),d=new xi(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,M=[],y=!1,T=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let b=0;b<M.length;b++){let P=M[b];P.setSize&&P.setSize(w,x)}},this.setEffects=function(w){M=w,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,b=a.height;M.length>0&&o===null&&(o=new Yt(x,b,{type:Kt,depthBuffer:!1,stencilBuffer:!1}),l=new Yt(x,b,{type:Kt,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ci(x,b),r===!0&&(c.format=Zi,c.type=mr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<M.length;C++){let F=M[C];F.setSize&&F.setSize(x,b),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===vi&&M.length===0)return!1;if(_=x,x!==null){let b=x.width,P=x.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return y===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=vi,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let P=a,C=o;for(let F=0;F<M.length;F++){let X=M[F];X.enabled!==!1&&(X.render(w,C,P,b),X.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,f.defines={},Lt.getTransfer(p)===Gt&&(f.defines.SRGB_TRANSFER="");let F=hS[v];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(_),w.render(h,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}function No(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wx[s];if(r===void 0&&(r=new Float32Array(s),wx[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jf(i,e){let t=Tx[e];t===void 0&&(t=new Int32Array(e),Tx[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2fv(this.addr,e),Rn(t,e)}}function mS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;i.uniform3fv(this.addr,e),Rn(t,e)}}function gS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4fv(this.addr,e),Rn(t,e)}}function xS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,n))return;Cx.set(n),i.uniformMatrix2fv(this.addr,!1,Cx),Rn(t,n)}}function vS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,n))return;Ex.set(n),i.uniformMatrix3fv(this.addr,!1,Ex),Rn(t,n)}}function _S(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,n))return;Ax.set(n),i.uniformMatrix4fv(this.addr,!1,Ax),Rn(t,n)}}function yS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function MS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2iv(this.addr,e),Rn(t,e)}}function bS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3iv(this.addr,e),Rn(t,e)}}function SS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4iv(this.addr,e),Rn(t,e)}}function wS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function TS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2uiv(this.addr,e),Rn(t,e)}}function AS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3uiv(this.addr,e),Rn(t,e)}}function ES(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4uiv(this.addr,e),Rn(t,e)}}function Kf(i){return i.version===0&&(i.compareFunction=Gf,i.needsUpdate=!0),i}function CS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kf(Xx):r=qx,t.setTexture2D(e||r,s)}function RS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$x,s)}function PS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kf(Yx):r=Jx,t.setTextureCube(e||r,s)}function IS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zx,s)}function LS(i){switch(i){case 5126:return dS;case 35664:return pS;case 35665:return mS;case 35666:return gS;case 35674:return xS;case 35675:return vS;case 35676:return _S;case 5124:case 35670:return yS;case 35667:case 35671:return MS;case 35668:case 35672:return bS;case 35669:case 35673:return SS;case 5125:return wS;case 36294:return TS;case 36295:return AS;case 36296:return ES;case 35678:case 36198:case 36298:case 36306:case 35682:return CS;case 35679:case 36299:case 36307:return RS;case 35680:case 36300:case 36308:case 36293:return PS;case 36289:case 36303:case 36311:case 36292:return IS}}function DS(i,e){i.uniform1fv(this.addr,e)}function NS(i,e){let t=No(e,this.size,2);i.uniform2fv(this.addr,t)}function US(i,e){let t=No(e,this.size,3);i.uniform3fv(this.addr,t)}function FS(i,e){let t=No(e,this.size,4);i.uniform4fv(this.addr,t)}function OS(i,e){let t=No(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function BS(i,e){let t=No(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zS(i,e){let t=No(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kS(i,e){i.uniform1iv(this.addr,e)}function VS(i,e){i.uniform2iv(this.addr,e)}function GS(i,e){i.uniform3iv(this.addr,e)}function HS(i,e){i.uniform4iv(this.addr,e)}function WS(i,e){i.uniform1uiv(this.addr,e)}function qS(i,e){i.uniform2uiv(this.addr,e)}function XS(i,e){i.uniform3uiv(this.addr,e)}function YS(i,e){i.uniform4uiv(this.addr,e)}function ZS(i,e,t){let n=this.cache,s=e.length,r=Jf(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kf(Xx):a=qx;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function $S(i,e,t){let n=this.cache,s=e.length,r=Jf(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$x,r[a])}function JS(i,e,t){let n=this.cache,s=e.length,r=Jf(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Kf(Yx):a=Jx;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function KS(i,e,t){let n=this.cache,s=e.length,r=Jf(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Zx,r[a])}function jS(i){switch(i){case 5126:return DS;case 35664:return NS;case 35665:return US;case 35666:return FS;case 35674:return OS;case 35675:return BS;case 35676:return zS;case 5124:case 35670:return kS;case 35667:case 35671:return VS;case 35668:case 35672:return GS;case 35669:case 35673:return HS;case 5125:return WS;case 36294:return qS;case 36295:return XS;case 36296:return YS;case 35678:case 36198:case 36298:case 36306:case 35682:return ZS;case 35679:case 36299:case 36307:return $S;case 35680:case 36300:case 36308:case 36293:return JS;case 36289:case 36303:case 36311:case 36292:return KS}}function Rx(i,e){i.seq.push(e),i.map[e.id]=e}function QS(i,e,t){let n=i.name,s=n.length;for(rm.lastIndex=0;;){let r=rm.exec(n),a=rm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rx(t,c===void 0?new lm(o,i,e):new cm(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new um(o),Rx(t,f)),t=f}}}function Px(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function nw(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function iw(i){Lt._getMatrix(Ix,Lt.workingColorSpace,i);let e=`mat3( ${Ix.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(i)){case Ga:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lx(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+nw(i.getShaderSource(e),o)}else return r}function sw(i,e){let t=iw(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function aw(i,e){let t=rw[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ow(){Lt.getLuminanceCoefficients(Yf);let i=Yf.x.toFixed(4),e=Yf.y.toFixed(4),t=Yf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ru).join(`
`)}function cw(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uw(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ru(i){return i!==""}function Dx(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nx(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function hm(i){return i.replace(hw,fw)}function fw(i,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hm(t)}function Ux(i){return i.replace(dw,pw)}function pw(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fx(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gw(i){return mw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function vw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function yw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_w[i.combine]||"ENVMAP_BLENDING_NONE"}function Mw(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=gw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=vw(t),f=yw(t),h=lw(t),d=cw(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ru).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ru).join(`
`),m.length>0&&(m+=`
`)):(v=[Fx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ru).join(`
`),m=[Fx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Et.tonemapping_pars_fragment:"",t.toneMapping!==vi?aw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,sw("linearToOutputTexel",t.outputColorSpace),ow(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ru).join(`
`)),a=hm(a),a=Dx(a,t),a=Nx(a,t),o=hm(o),o=Dx(o,t),o=Nx(o,t),a=Ux(a),o=Ux(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,M=g+m+o,y=Px(s,s.VERTEX_SHADER,_),T=Px(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",X=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(T)||"",q=F.trim(),K=X.trim(),se=B.trim(),J=!0,ue=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let ee=Lx(s,y,"vertex"),de=Lx(s,T,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+q+`
`+ee+`
`+de)}else q!==""?Ze("WebGLProgram: Program Info Log:",q):(K===""||se==="")&&(ue=!1);ue&&(C.diagnostics={runnable:J,programLog:q,vertexShader:{log:K,prefix:v},fragmentShader:{log:se,prefix:m}})}s.deleteShader(y),s.deleteShader(T),x=new Lo(s,p),b=uw(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,ew)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}function Sw(i){return i===zs||i===Po||i===Io}function ww(i,e,t,n,s,r){let a=new Or,o=new fm,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,P,C,F,X){let B=C.fog,q=F.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,se=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=e.get(x.envMap||K,se),ue=h[x.type],ee=n.precision;x.precision!==null&&(ee=n.getMaxPrecision(x.precision),ee!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",ee,"instead."));let de=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Le=de!==void 0?de.length:0,ke=0;q.morphAttributes.position!==void 0&&(ke=1),q.morphAttributes.normal!==void 0&&(ke=2),q.morphAttributes.color!==void 0&&(ke=3);let nt,re,Ie,Ye;if(ue){let Ge=$i[ue];nt=Ge.vertexShader,re=Ge.fragmentShader}else{nt=x.vertexShader,re=x.fragmentShader;let Ge=o.getVertexShaderStage(x),mt=o.getFragmentShaderStage(x);o.update(x,Ge,mt),Ie=Ge.id,Ye=mt.id}let at=i.getRenderTarget(),Oe=i.state.buffers.depth.getReversed(),me=F.isInstancedMesh===!0,ve=F.isBatchedMesh===!0,he=!!x.map,Te=!!x.matcap,N=!!J,L=N&&J.isPMREMTexture===!0,z=!!x.aoMap,k=!!x.lightMap,Z=!!x.bumpMap&&x.wireframe===!1,W=!!x.normalMap,te=!!x.displacementMap,Q=!!x.emissiveMap,ne=!!x.metalnessMap,ae=!!x.roughnessMap,ye=x.anisotropy>0,D=x.clearcoat>0,We=x.diffuseRoughness>0,we=x.dispersion>0,Ue=x.retroreflectivity>0,fe=x.iridescence>0,Ke=x.sheen>0,Be=x.transmission>0,Ee=ye&&!!x.anisotropyMap,A=D&&!!x.clearcoatMap,S=D&&!!x.clearcoatNormalMap,V=D&&!!x.clearcoatRoughnessMap,ge=We&&!!x.diffuseRoughnessMap,le=fe&&!!x.iridescenceMap,Ce=fe&&!!x.iridescenceThicknessMap,De=Ke&&!!x.sheenColorMap,ce=Ke&&!!x.sheenRoughnessMap,pe=!!x.specularMap,Pe=!!x.specularColorMap,je=!!x.specularIntensityMap,O=Be&&!!x.transmissionMap,oe=Be&&!!x.thicknessMap,be=!!x.gradientMap,Re=!!x.alphaMap,Fe=x.alphaTest>0,Ve=!!x.alphaHash,ut=!!x.extensions,Me=vi;x.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Me=i.toneMapping);let ot=L?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,lt={shaderID:ue,shaderType:x.type,shaderName:x.name,vertexShader:nt,fragmentShader:re,defines:x.defines,customVertexShaderID:Ie,customFragmentShaderID:Ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:ee,batching:ve,batchingColor:ve&&F._colorsTexture!==null,instancing:me,instancingColor:me&&F.instanceColor!==null,instancingMorph:me&&F.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:he,matcap:Te,envMap:N,envMapMode:N&&J.mapping,envMapPMREM:L,envMapMaxLod:L?ot.length-1:null,envMapSize:L?ot[0].width:null,aoMap:z,lightMap:k,bumpMap:Z,normalMap:W,displacementMap:te,emissiveMap:Q,normalMapObjectSpace:W&&x.normalMapType===Gp,normalMapTangentSpace:W&&x.normalMapType===xs,packedNormalMap:W&&x.normalMapType===xs&&Sw(x.normalMap.format),metalnessMap:ne,roughnessMap:ae,anisotropy:ye,anisotropyMap:Ee,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:We,diffuseRoughnessMap:ge,dispersion:we,retroreflection:Ue,iridescence:fe,iridescenceMap:le,iridescenceThicknessMap:Ce,sheen:Ke,sheenColorMap:De,sheenRoughnessMap:ce,specularMap:pe,specularColorMap:Pe,specularIntensityMap:je,transmission:Be,transmissionMap:O,thicknessMap:oe,gradientMap:be,opaque:x.transparent===!1&&x.blending===ta&&x.alphaToCoverage===!1,alphaMap:Re,alphaTest:Fe,alphaHash:Ve,combine:x.combine,mapUv:he&&d(x.map.channel),aoMapUv:z&&d(x.aoMap.channel),lightMapUv:k&&d(x.lightMap.channel),bumpMapUv:Z&&d(x.bumpMap.channel),normalMapUv:W&&d(x.normalMap.channel),displacementMapUv:te&&d(x.displacementMap.channel),emissiveMapUv:Q&&d(x.emissiveMap.channel),metalnessMapUv:ne&&d(x.metalnessMap.channel),roughnessMapUv:ae&&d(x.roughnessMap.channel),anisotropyMapUv:Ee&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:De&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&d(x.sheenRoughnessMap.channel),specularMapUv:pe&&d(x.specularMap.channel),specularColorMapUv:Pe&&d(x.specularColorMap.channel),specularIntensityMapUv:je&&d(x.specularIntensityMap.channel),transmissionMapUv:O&&d(x.transmissionMap.channel),thicknessMapUv:oe&&d(x.thicknessMap.channel),alphaMapUv:Re&&d(x.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(W||ye),vertexNormals:!!q.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(he||Re),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||q.attributes.normal===void 0&&W===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Oe,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:ke,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:he&&x.map.isVideoTexture===!0&&Lt.getTransfer(x.map.colorSpace)===Gt,decodeVideoTextureEmissive:Q&&x.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(x.emissiveMap.colorSpace)===Gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Vn,flipSided:x.side===Un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ut&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&x.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=h[x.type],P;if(b){let C=$i[b];P=gr.clone(C.uniforms)}else P=x.uniforms;return P}function M(x,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new Mw(i,b,x,s),c.push(P),u.set(b,P)),P}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:w}}function Tw(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Aw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ox(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bx(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,v,m,g){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},i[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=p,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=m,_.group=g),e++,_}function l(h,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let M=o(h,d,p,v,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(h,d,p,v,m,g){let _=o(h,d,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,d){t.length>1&&t.sort(h||Aw),n.length>1&&n.sort(d||Ox),s.length>1&&s.sort(d||Ox)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Ew(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Bx,i.set(n,[a])):s>=r.length?(a=new Bx,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new ze};break;case"SpotLight":t={position:new I,direction:new I,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Rw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Iw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lw(i){let e=new Cw,t=Rw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new dt,a=new dt;function o(c){let u=0,f=0,h=0,d=0,p=0,v=0,m=0,g=0,_=0,M=0,y=0,T=0,w=0,x=0,b=0,P=0;c.sort(Iw);for(let F=0,X=c.length;F<X;F++){let B=c[F],q=B.color,K=B.intensity,se=B.distance,J=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===zs?J=B.shadow.map.texture:J=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=q.r*K,f+=q.g*K,h+=q.b*K;else if(B.isSunLight){let ue=e.get(B);if(ue.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ee=B.shadow,de=t.get(B);de.shadowIntensity=ee.intensity,de.shadowBias=ee.bias,de.shadowNormalBias=ee.normalBias,de.shadowRadius=ee.radius,de.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[p]=de,n.sunShadowMap[p]=J;let Le=ee.getViewportCount();for(let ke=0;ke<Le;ke++)n.sunShadowMatrix[v+ke]=ee.getMatrix(ke),n.sunShadowCascade[v+ke]=ee._cascadeData[ke];v+=Le,p++}n.sun[d]=ue,d++}else if(B.isDirectionalLight){let ue=e.get(B);if(ue.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ee=B.shadow,de=t.get(B);de.shadowIntensity=ee.intensity,de.shadowBias=ee.bias,de.shadowNormalBias=ee.normalBias,de.shadowRadius=ee.radius,de.shadowMapSize=ee.mapSize,n.directionalShadow[m]=de,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=B.shadow.matrix,T++}n.directional[m]=ue,m++}else if(B.isSpotLight){let ue=e.get(B);ue.position.setFromMatrixPosition(B.matrixWorld),ue.color.copy(q).multiplyScalar(K),ue.distance=se,ue.coneCos=Math.cos(B.angle),ue.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ue.decay=B.decay,n.spot[_]=ue;let ee=B.shadow;if(B.map&&(n.spotLightMap[b]=B.map,b++,ee.updateMatrices(B),B.castShadow&&P++),n.spotLightMatrix[_]=ee.matrix,B.castShadow){let de=t.get(B);de.shadowIntensity=ee.intensity,de.shadowBias=ee.bias,de.shadowNormalBias=ee.normalBias,de.shadowRadius=ee.radius,de.shadowMapSize=ee.mapSize,n.spotShadow[_]=de,n.spotShadowMap[_]=J,x++}_++}else if(B.isRectAreaLight){let ue=e.get(B);ue.color.copy(q).multiplyScalar(K),ue.halfWidth.set(B.width*.5,0,0),ue.halfHeight.set(0,B.height*.5,0),n.rectArea[M]=ue,M++}else if(B.isPointLight){let ue=e.get(B);if(ue.color.copy(B.color).multiplyScalar(B.intensity),ue.distance=B.distance,ue.decay=B.decay,B.castShadow){let ee=B.shadow,de=t.get(B);de.shadowIntensity=ee.intensity,de.shadowBias=ee.bias,de.shadowNormalBias=ee.normalBias,de.shadowRadius=ee.radius,de.shadowMapSize=ee.mapSize,de.shadowCameraNear=ee.camera.near,de.shadowCameraFar=ee.camera.far,n.pointShadow[g]=de,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=B.shadow.matrix,w++}n.point[g]=ue,g++}else if(B.isHemisphereLight){let ue=e.get(B);ue.skyColor.copy(B.color).multiplyScalar(K),ue.groundColor.copy(B.groundColor).multiplyScalar(K),n.hemi[y]=ue,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==M||C.hemiLength!==y||C.numSunShadows!==p||C.numDirectionalShadows!==T||C.numPointShadows!==w||C.numSpotShadows!==x||C.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=M,C.hemiLength=y,C.numSunShadows=p,C.numDirectionalShadows=T,C.numPointShadows=w,C.numSpotShadows=x,C.numSpotMaps=b,n.version=Pw++)}function l(c,u){let f=0,h=0,d=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function zx(i){let e=new Lw(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Dw(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new zx(i),e.set(s,[o])):r>=a.length?(o=new zx(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Bw(i,e,t){let n=new us,s=new xe,r=new xe,a=new Dt,o=new uo,l=new ho,c={},u=t.maxTextureSize,f={[Bs]:Un,[Un]:Bs,[Vn]:Vn},h=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Nw,fragmentShader:Uw}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new xt;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ot(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let g=this.type;this.render=function(w,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===vp&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),X=i.state;X.setBlending(ms),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let B=g!==this.type;B&&x.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(K=>K.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,K=w.length;q<K;q++){let se=w[q],J=se.shadow;if(J===void 0){Ze("WebGLShadowMap:",se,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ue=J.getFrameExtents();s.multiply(ue),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ue.x),s.x=r.x*ue.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ue.y),s.y=r.y*ue.y,J.mapSize.y=r.y));let ee=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=ee,J.map===null||B===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===ea){if(se.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Yt(s.x,s.y,{format:zs,type:Kt,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),J.map.texture.name=se.name+".shadowMap",J.map.depthTexture=new Ci(s.x,s.y,En),J.map.depthTexture.name=se.name+".shadowMapDepth",J.map.depthTexture.format=Wi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=nn,J.map.depthTexture.magFilter=nn}else se.isPointLight?(J.map=new Ji(s.x),J.map.depthTexture=new ja(s.x,Qn)):(J.map=new Yt(s.x,s.y),J.map.depthTexture=new Ci(s.x,s.y,Qn)),J.map.depthTexture.name=se.name+".shadowMap",J.map.depthTexture.format=Wi,this.type===dr?(J.map.depthTexture.compareFunction=ee?Vf:kf,J.map.depthTexture.minFilter=Jt,J.map.depthTexture.magFilter=Jt):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=nn,J.map.depthTexture.magFilter=nn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let de=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();se.isPointLight!==!0&&J.updateMatrices(se,b);let Le=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:b.layers;for(let ke=0;ke<de;ke++){let nt=J.getCamera(ke);if(se.isPointLight){let re=J.camera,Ie=J.matrix,Ye=se.distance||re.far;Ye!==re.far&&(re.far=Ye,re.updateProjectionMatrix()),su.setFromMatrixPosition(se.matrixWorld),re.position.copy(su),am.copy(re.position),am.add(Fw[ke]),re.up.copy(Ow[ke]),re.lookAt(am),re.updateMatrixWorld(),Ie.makeTranslation(-su.x,-su.y,-su.z),kx.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),J._frustum.setFromProjectionMatrix(kx,re.coordinateSystem,re.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,ke),i.clear();else{ke===0&&(i.setRenderTarget(J.map),i.clear());let re=J.getViewport(ke);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),X.viewport(a)}n=J.getFrustum(ke),y(x,b,nt,se,Le,this.type)}J.isPointLightShadow!==!0&&this.type===ea&&_(J,b),J.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,C,F)};function _(w,x){let b=e.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Yt(s.x,s.y,{format:zs,type:Kt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,b,h,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,b,d,v,null)}function M(w,x,b,P){let C=null,F=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)C=F;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let X=C.uuid,B=x.uuid,q=c[X];q===void 0&&(q={},c[X]=q);let K=q[B];K===void 0&&(K=C.clone(),q[B]=K,x.addEventListener("dispose",T)),C=K}if(C.visible=x.visible,C.wireframe=x.wireframe,P===ea?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let X=i.properties.get(C);X.light=b}return C}function y(w,x,b,P,C,F){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===ea)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let q=e.update(w),K=w.material;if(Array.isArray(K)){let se=q.groups;for(let J=0,ue=se.length;J<ue;J++){let ee=se[J],de=K[ee.materialIndex];if(de&&de.visible){let Le=M(w,de,P,F);w.onBeforeShadow(i,w,x,b,q,Le,ee),i.renderBufferDirect(b,null,q,Le,w,ee),w.onAfterShadow(i,w,x,b,q,Le,ee)}}}else if(K.visible){let se=M(w,K,P,F);w.onBeforeShadow(i,w,x,b,q,se,null),i.renderBufferDirect(b,null,q,se,w,null),w.onAfterShadow(i,w,x,b,q,se,null)}}let B=w.children;for(let q=0,K=B.length;q<K;q++)y(B[q],x,b,P,C,F)}function T(w){w.target.removeEventListener("dispose",T);for(let b in c){let P=c[b],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function zw(i,e){function t(){let O=!1,oe=new Dt,be=null,Re=new Dt(0,0,0,0);return{setMask:function(Fe){be!==Fe&&!O&&(i.colorMask(Fe,Fe,Fe,Fe),be=Fe)},setLocked:function(Fe){O=Fe},setClear:function(Fe,Ve,ut,Me,ot){ot===!0&&(Fe*=Me,Ve*=Me,ut*=Me),oe.set(Fe,Ve,ut,Me),Re.equals(oe)===!1&&(i.clearColor(Fe,Ve,ut,Me),Re.copy(oe))},reset:function(){O=!1,be=null,Re.set(-1,0,0,0)}}}function n(){let O=!1,oe=!1,be=null,Re=null,Fe=null;return{setReversed:function(Ve){if(oe!==Ve){let ut=e.get("EXT_clip_control");Ve?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),oe=Ve;let Me=Fe;Fe=null,this.setClear(Me)}},getReversed:function(){return oe},setTest:function(Ve){Ve?Oe(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(Ve){be!==Ve&&!O&&(i.depthMask(Ve),be=Ve)},setFunc:function(Ve){if(oe&&(Ve=lx[Ve]),Re!==Ve){switch(Ve){case rl:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case ol:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case ll:i.depthFunc(i.EQUAL);break;case cl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Ve}},setLocked:function(Ve){O=Ve},setClear:function(Ve){Fe!==Ve&&(Fe=Ve,oe&&(Ve=1-Ve),i.clearDepth(Ve))},reset:function(){O=!1,be=null,Re=null,Fe=null,oe=!1}}}function s(){let O=!1,oe=null,be=null,Re=null,Fe=null,Ve=null,ut=null,Me=null,ot=null;return{setTest:function(lt){O||(lt?Oe(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(lt){oe!==lt&&!O&&(i.stencilMask(lt),oe=lt)},setFunc:function(lt,Ge,mt){(be!==lt||Re!==Ge||Fe!==mt)&&(i.stencilFunc(lt,Ge,mt),be=lt,Re=Ge,Fe=mt)},setOp:function(lt,Ge,mt){(Ve!==lt||ut!==Ge||Me!==mt)&&(i.stencilOp(lt,Ge,mt),Ve=lt,ut=Ge,Me=mt)},setLocked:function(lt){O=lt},setClear:function(lt){ot!==lt&&(i.clearStencil(lt),ot=lt)},reset:function(){O=!1,oe=null,be=null,Re=null,Fe=null,Ve=null,ut=null,Me=null,ot=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,M=null,y=null,T=null,w=null,x=null,b=new ze(0,0,0),P=0,C=!1,F=null,X=null,B=null,q=null,K=null,se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ue=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ee)[1]),J=ue>=1):ee.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),J=ue>=2);let de=null,Le={},ke=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),re=new Dt().fromArray(ke),Ie=new Dt().fromArray(nt);function Ye(O,oe,be,Re){let Fe=new Uint8Array(4),Ve=i.createTexture();i.bindTexture(O,Ve),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ut=0;ut<be;ut++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(oe+ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Ve}let at={};at[i.TEXTURE_2D]=Ye(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=Ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=Ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=Ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Oe(i.DEPTH_TEST),a.setFunc(Nr),W(!1),te(Mf),Oe(i.CULL_FACE),k(ms);function Oe(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function me(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function ve(O,oe){return O===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===oe&&h[i.READ_FRAMEBUFFER]===oe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,oe),h[i.DRAW_FRAMEBUFFER]=oe,h[i.READ_FRAMEBUFFER]=oe,!0):h[O]===oe?!1:(i.bindFramebuffer(O,oe),h[O]=oe,!0)}function he(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),h[O]||null}function Te(O,oe){let be=p,Re=!1;if(O){be=d.get(oe),be===void 0&&(be=[],d.set(oe,be));let Fe=O.textures;if(be.length!==Fe.length||be[0]!==i.COLOR_ATTACHMENT0){for(let Ve=0,ut=Fe.length;Ve<ut;Ve++)be[Ve]=i.COLOR_ATTACHMENT0+Ve;be.length=Fe.length,Re=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Re=!0);Re&&i.drawBuffers(be)}function N(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let L={[pr]:i.FUNC_ADD,[_p]:i.FUNC_SUBTRACT,[yp]:i.FUNC_REVERSE_SUBTRACT};L[Mp]=i.MIN,L[bp]=i.MAX;let z={[Sp]:i.ZERO,[gc]:i.ONE,[wp]:i.SRC_COLOR,[wf]:i.SRC_ALPHA,[Pp]:i.SRC_ALPHA_SATURATE,[Cp]:i.DST_COLOR,[Ap]:i.DST_ALPHA,[Tp]:i.ONE_MINUS_SRC_COLOR,[bo]:i.ONE_MINUS_SRC_ALPHA,[Rp]:i.ONE_MINUS_DST_COLOR,[Ep]:i.ONE_MINUS_DST_ALPHA,[Ip]:i.CONSTANT_COLOR,[Lp]:i.ONE_MINUS_CONSTANT_COLOR,[Dp]:i.CONSTANT_ALPHA,[Np]:i.ONE_MINUS_CONSTANT_ALPHA};function k(O,oe,be,Re,Fe,Ve,ut,Me,ot,lt){if(O===ms){m===!0&&(me(i.BLEND),m=!1);return}if(m===!1&&(Oe(i.BLEND),m=!0),O!==mc){if(O!==g||lt!==C){if((_!==pr||T!==pr)&&(i.blendEquation(i.FUNC_ADD),_=pr,T=pr),lt)switch(O){case ta:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFunc(i.ONE,i.ONE);break;case bf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",O);break}else switch(O){case ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bf:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sf:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",O);break}M=null,y=null,w=null,x=null,b.set(0,0,0),P=0,g=O,C=lt}return}Fe=Fe||oe,Ve=Ve||be,ut=ut||Re,(oe!==_||Fe!==T)&&(i.blendEquationSeparate(L[oe],L[Fe]),_=oe,T=Fe),(be!==M||Re!==y||Ve!==w||ut!==x)&&(i.blendFuncSeparate(z[be],z[Re],z[Ve],z[ut]),M=be,y=Re,w=Ve,x=ut),(Me.equals(b)===!1||ot!==P)&&(i.blendColor(Me.r,Me.g,Me.b,ot),b.copy(Me),P=ot),g=O,C=!1}function Z(O,oe){O.side===Vn?me(i.CULL_FACE):Oe(i.CULL_FACE);let be=O.side===Un;oe&&(be=!be),W(be),O.blending===ta&&O.transparent===!1?k(ms):k(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Re=O.stencilWrite;o.setTest(Re),Re&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ne(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Oe(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(O){F!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),F=O)}function te(O){O!==gp?(Oe(i.CULL_FACE),O!==X&&(O===Mf?i.cullFace(i.BACK):O===xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),X=O}function Q(O){O!==B&&(J&&i.lineWidth(O),B=O)}function ne(O,oe,be){O?(Oe(i.POLYGON_OFFSET_FILL),(q!==oe||K!==be)&&(q=oe,K=be,a.getReversed()&&(oe=-oe,be=-be),i.polygonOffset(oe,be))):me(i.POLYGON_OFFSET_FILL)}function ae(O){O?Oe(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function ye(O){O===void 0&&(O=i.TEXTURE0+se-1),de!==O&&(i.activeTexture(O),de=O)}function D(O,oe,be){be===void 0&&(de===null?be=i.TEXTURE0+se-1:be=de);let Re=Le[be];Re===void 0&&(Re={type:void 0,texture:void 0},Le[be]=Re),(Re.type!==O||Re.texture!==oe)&&(de!==be&&(i.activeTexture(be),de=be),i.bindTexture(O,oe||at[O]),Re.type=O,Re.texture=oe)}function We(){let O=Le[de];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function fe(){try{i.texSubImage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function Ke(){try{i.texSubImage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function A(){try{i.texStorage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function S(){try{i.texStorage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function V(){try{i.texImage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function ge(){try{i.texImage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function le(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function Ce(O,oe){f[O]!==oe&&(i.pixelStorei(O,oe),f[O]=oe)}function De(O){re.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),re.copy(O))}function ce(O){Ie.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Ie.copy(O))}function pe(O,oe){let be=c.get(oe);be===void 0&&(be=new WeakMap,c.set(oe,be));let Re=be.get(O);Re===void 0&&(Re=i.getUniformBlockIndex(oe,O.name),i.uniformBlockBinding(oe,Re,Re),be.set(O,Re))}function Pe(O,oe,be){let Fe=c.get(oe).get(O);l[Fe]!==be&&(i.bindBufferBase(i.UNIFORM_BUFFER,Fe,be),l[Fe]=be)}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},de=null,Le={},h={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,M=null,y=null,T=null,w=null,x=null,b=new ze(0,0,0),P=0,C=!1,F=null,X=null,B=null,q=null,K=null,re.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Oe,disable:me,bindFramebuffer:ve,getBoundFramebuffer:he,drawBuffers:Te,useProgram:N,setBlending:k,setMaterial:Z,setFlipSided:W,setCullFace:te,setLineWidth:Q,setPolygonOffset:ne,setScissorTest:ae,activeTexture:ye,bindTexture:D,unbindTexture:We,compressedTexImage2D:we,compressedTexImage3D:Ue,texImage2D:V,texImage3D:ge,pixelStorei:Ce,getParameter:le,updateUBOMapping:pe,uniformBlockBinding:Pe,texStorage2D:A,texStorage3D:S,texSubImage2D:fe,texSubImage3D:Ke,compressedTexSubImage2D:Be,compressedTexSubImage3D:Ee,scissor:De,viewport:ce,reset:je}}function kw(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return m?new OffscreenCanvas(A,S):Ha("canvas")}function _(A,S,V){let ge=1,le=Ee(A);if((le.width>V||le.height>V)&&(ge=V/Math.max(le.width,le.height)),ge<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Ce=Math.floor(ge*le.width),De=Math.floor(ge*le.height);h===void 0&&(h=g(Ce,De));let ce=S?g(Ce,De):h;return ce.width=Ce,ce.height=De,ce.getContext("2d").drawImage(A,0,0,Ce,De),Ze("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Ce+"x"+De+")."),ce}else return"data"in A&&Ze("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),A;return A}function M(A){return A.type===En&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,S,V,ge,le,Ce=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let De;ge&&(De=e.get("EXT_texture_norm16"),De||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=S;if(S===i.RED&&(V===i.FLOAT&&(ce=i.R32F),V===i.HALF_FLOAT&&(ce=i.R16F),V===i.UNSIGNED_BYTE&&(ce=i.R8),V===i.UNSIGNED_SHORT&&De&&(ce=De.R16_EXT),V===i.SHORT&&De&&(ce=De.R16_SNORM_EXT)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ce=i.R8UI),V===i.UNSIGNED_SHORT&&(ce=i.R16UI),V===i.UNSIGNED_INT&&(ce=i.R32UI),V===i.BYTE&&(ce=i.R8I),V===i.SHORT&&(ce=i.R16I),V===i.INT&&(ce=i.R32I)),S===i.RG&&(V===i.FLOAT&&(ce=i.RG32F),V===i.HALF_FLOAT&&(ce=i.RG16F),V===i.UNSIGNED_BYTE&&(ce=i.RG8),V===i.UNSIGNED_SHORT&&De&&(ce=De.RG16_EXT),V===i.SHORT&&De&&(ce=De.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ce=i.RG8UI),V===i.UNSIGNED_SHORT&&(ce=i.RG16UI),V===i.UNSIGNED_INT&&(ce=i.RG32UI),V===i.BYTE&&(ce=i.RG8I),V===i.SHORT&&(ce=i.RG16I),V===i.INT&&(ce=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),V===i.UNSIGNED_INT&&(ce=i.RGB32UI),V===i.BYTE&&(ce=i.RGB8I),V===i.SHORT&&(ce=i.RGB16I),V===i.INT&&(ce=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),V===i.UNSIGNED_INT&&(ce=i.RGBA32UI),V===i.BYTE&&(ce=i.RGBA8I),V===i.SHORT&&(ce=i.RGBA16I),V===i.INT&&(ce=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_SHORT&&De&&(ce=De.RGB16_EXT),V===i.SHORT&&De&&(ce=De.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),S===i.RGBA){let pe=Ce?Ga:Lt.getTransfer(le);V===i.FLOAT&&(ce=i.RGBA32F),V===i.HALF_FLOAT&&(ce=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ce=pe===Gt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&De&&(ce=De.RGBA16_EXT),V===i.SHORT&&De&&(ce=De.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(A,S){let V;return A?S===null||S===Qn||S===mr?V=i.DEPTH24_STENCIL8:S===En?V=i.DEPTH32F_STENCIL8:S===sa&&(V=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qn||S===mr?V=i.DEPTH_COMPONENT24:S===En?V=i.DEPTH_COMPONENT32F:S===sa&&(V=i.DEPTH_COMPONENT16),V}function b(A,S){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==nn&&A.minFilter!==Jt?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function P(A){let S=new WeakRef(A);n.get(A).__ref=S,p.add(S),v.register(A,S,S)}function C(A){let S=n.get(A).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function F(A){B(A.target)}function X(A){q(A.target)}function B(A){A.removeEventListener("dispose",F),C(A),se(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&f.delete(A)}function q(A){A.removeEventListener("dispose",X),C(A),ue(A)}function K(){for(let A of p){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?q(S):B(S))}p.clear(),f.clear()}function se(A){let S=n.get(A);if(S.__webglInit===void 0)return;let V=A.source,ge=d.get(V);if(ge){let le=ge[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&J(A),Object.keys(ge).length===0&&d.delete(V)}n.remove(A)}function J(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let V=A.source,ge=d.get(V);delete ge[S.__cacheKey],a.memory.textures--}function ue(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&B(V),A.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(S.__webglFramebuffer[le]))for(let Ce=0;Ce<S.__webglFramebuffer[le].length;Ce++)i.deleteFramebuffer(S.__webglFramebuffer[le][Ce]);else i.deleteFramebuffer(S.__webglFramebuffer[le]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[le])}else{if(Array.isArray(S.__webglFramebuffer))for(let le=0;le<S.__webglFramebuffer.length;le++)i.deleteFramebuffer(S.__webglFramebuffer[le]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let le=0;le<S.__webglColorRenderbuffer.length;le++)S.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[le]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ge=A.textures;for(let le=0,Ce=ge.length;le<Ce;le++){let De=n.get(ge[le]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),a.memory.textures--),n.remove(ge[le])}n.remove(A)}let ee=0;function de(){ee=0}function Le(){return ee}function ke(A){ee=A}function nt(){let A=ee;return A>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,A}function re(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function Ie(A,S){let V=n.get(A);if(A.isVideoTexture&&Ke(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let ge=A.image;if(ge===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{k(V,A,S);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function Ye(A,S){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){k(V,A,S);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function at(A,S){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){k(V,A,S);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function Oe(A,S){let V=n.get(A);if(A.version>0&&V.__version!==A.version){Z(V,A,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let me={[ir]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},ve={[nn]:i.NEAREST,[wo]:i.NEAREST_MIPMAP_NEAREST,[vc]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Lf]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},he={[Wp]:i.NEVER,[Gf]:i.ALWAYS,[qp]:i.LESS,[kf]:i.LEQUAL,[Xp]:i.EQUAL,[Vf]:i.GEQUAL,[Yp]:i.GREATER,[Zp]:i.NOTEQUAL};function Te(A,S){let V=S.magFilter,ge=S.minFilter;if(S.type===En&&S.format!==Wi&&S.format!==Zi&&e.has("OES_texture_float_linear")===!1&&((V!==nn||ge!==nn&&ge!==wo)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=nn,ge=ge!==nn&&ge!==Jt&&S.mipmaps.length>0?wo:nn),i.texParameteri(A,i.TEXTURE_WRAP_S,me[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,me[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,me[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ve[V]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ve[ge]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,he[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===nn||S.minFilter!==vc&&S.minFilter!==ci||S.type===En&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function N(A,S){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",F),P(S));let ge=S.source,le=d.get(ge);le===void 0&&(le={},d.set(ge,le));let Ce=re(S);if(Ce!==A.__cacheKey){le[Ce]===void 0&&(le[Ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),le[Ce].usedTimes++;let De=le[A.__cacheKey];De!==void 0&&(le[A.__cacheKey].usedTimes--,De.usedTimes===0&&J(S)),A.__cacheKey=Ce,A.__webglTexture=le[Ce].texture}return V}function L(A,S,V){return Math.floor(Math.floor(A/V)/S)}function z(A,S,V,ge){let Ce=A.updateRanges;if(Ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,ge,S.data);else{Ce.sort((je,O)=>je.start-O.start);let De=0;for(let je=1;je<Ce.length;je++){let O=Ce[De],oe=Ce[je],be=O.start+O.count,Re=L(oe.start,S.width,4),Fe=L(O.start,S.width,4);oe.start<=be+1&&Re===Fe&&L(oe.start+oe.count-1,S.width,4)===Re?O.count=Math.max(O.count,oe.start+oe.count-O.start):(++De,Ce[De]=oe)}Ce.length=De+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),pe=t.getParameter(i.UNPACK_SKIP_PIXELS),Pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let je=0,O=Ce.length;je<O;je++){let oe=Ce[je],be=Math.floor(oe.start/4),Re=Math.ceil(oe.count/4),Fe=be%S.width,Ve=Math.floor(be/S.width),ut=Re,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,Fe,Ve,ut,Me,V,ge,S.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function k(A,S,V){let ge=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ge=i.TEXTURE_3D);let le=N(A,S),Ce=S.source;t.bindTexture(ge,A.__webglTexture,i.TEXTURE0+V);let De=n.get(Ce);if(Ce.version!==De.__version||le===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Me=Lt.getPrimaries(Lt.workingColorSpace),ot=S.colorSpace===_i?null:Lt.getPrimaries(S.colorSpace),lt=S.colorSpace===_i||Me===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let pe=_(S.image,!1,s.maxTextureSize);pe=Be(S,pe);let Pe=r.convert(S.format,S.colorSpace),je=r.convert(S.type),O=w(S.internalFormat,Pe,je,S.normalized,S.colorSpace,S.isVideoTexture);Te(ge,S);let oe,be=S.mipmaps,Re=S.isVideoTexture!==!0,Fe=De.__version===void 0||le===!0,Ve=Ce.dataReady,ut=b(S,pe);if(S.isDepthTexture)O=x(S.format===Zi,S.type),Fe&&(Re?t.texStorage2D(i.TEXTURE_2D,1,O,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,O,pe.width,pe.height,0,Pe,je,null));else if(S.isDataTexture)if(be.length>0){Re&&Fe&&t.texStorage2D(i.TEXTURE_2D,ut,O,be[0].width,be[0].height);for(let Me=0,ot=be.length;Me<ot;Me++)oe=be[Me],Re?Ve&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,Pe,je,oe.data):t.texImage2D(i.TEXTURE_2D,Me,O,oe.width,oe.height,0,Pe,je,oe.data);S.generateMipmaps=!1}else Re?(Fe&&t.texStorage2D(i.TEXTURE_2D,ut,O,pe.width,pe.height),Ve&&z(S,pe,Pe,je)):t.texImage2D(i.TEXTURE_2D,0,O,pe.width,pe.height,0,Pe,je,pe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Re&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,O,be[0].width,be[0].height,pe.depth);for(let Me=0,ot=be.length;Me<ot;Me++)if(oe=be[Me],S.format!==Dn)if(Pe!==null)if(Re){if(Ve)if(S.layerUpdates.size>0){let lt=qf(oe.width,oe.height,S.format,S.type);for(let Ge of S.layerUpdates){let mt=oe.data.subarray(Ge*lt/oe.data.BYTES_PER_ELEMENT,(Ge+1)*lt/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Ge,oe.width,oe.height,1,Pe,mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,pe.depth,Pe,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,O,oe.width,oe.height,pe.depth,0,oe.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,pe.depth,Pe,je,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,O,oe.width,oe.height,pe.depth,0,Pe,je,oe.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Re&&Fe&&t.texStorage2D(i.TEXTURE_2D,ut,O,be[0].width,be[0].height);for(let Me=0,ot=be.length;Me<ot;Me++)oe=be[Me],S.format!==Dn?Pe!==null?Re?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,Pe,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,O,oe.width,oe.height,0,oe.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Ve&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,Pe,je,oe.data):t.texImage2D(i.TEXTURE_2D,Me,O,oe.width,oe.height,0,Pe,je,oe.data)}else if(S.isDataArrayTexture)if(Re){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,O,pe.width,pe.height,pe.depth),Ve)if(S.layerUpdates.size>0){let Me=qf(pe.width,pe.height,S.format,S.type);for(let ot of S.layerUpdates){let lt=pe.data.subarray(ot*Me/pe.data.BYTES_PER_ELEMENT,(ot+1)*Me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,pe.width,pe.height,1,Pe,je,lt)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Pe,je,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,pe.width,pe.height,pe.depth,0,Pe,je,pe.data);else if(S.isData3DTexture)Re?(Fe&&t.texStorage3D(i.TEXTURE_3D,ut,O,pe.width,pe.height,pe.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Pe,je,pe.data)):t.texImage3D(i.TEXTURE_3D,0,O,pe.width,pe.height,pe.depth,0,Pe,je,pe.data);else if(S.isFramebufferTexture){if(Fe)if(Re)t.texStorage2D(i.TEXTURE_2D,ut,O,pe.width,pe.height);else{let Me=pe.width,ot=pe.height;for(let lt=0;lt<ut;lt++)t.texImage2D(i.TEXTURE_2D,lt,O,Me,ot,0,Pe,je,null),Me>>=1,ot>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),pe.hasAttribute("drawable")||pe.setAttribute("drawable",""),pe.parentNode!==Me){Me.appendChild(pe),f.add(S),Me.onpaint=mt=>{let ln=mt.changedElements;for(let gt of f)ln.includes(gt.image)&&(gt.needsUpdate=!0)},Me.requestPaint();return}let ot;try{ot=Me.getElementImageDefaultSize(pe)}catch(mt){if(mt.name!=="InvalidStateError")throw mt;Me.requestPaint();return}let lt=Math.ceil(ot.width),Ge=Math.ceil(ot.height);if(lt===0||Ge===0)return;(Fe||A.__width!==lt||A.__height!==Ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,lt,Ge,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=lt,A.__height=Ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,pe,{width:lt,height:Ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(Re&&Fe){let Me=Ee(be[0]);t.texStorage2D(i.TEXTURE_2D,ut,O,Me.width,Me.height)}for(let Me=0,ot=be.length;Me<ot;Me++)oe=be[Me],Re?Ve&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Pe,je,oe):t.texImage2D(i.TEXTURE_2D,Me,O,Pe,je,oe);S.generateMipmaps=!1}else if(Re){if(Fe){let Me=Ee(pe);t.texStorage2D(i.TEXTURE_2D,ut,O,Me.width,Me.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,je,pe)}else t.texImage2D(i.TEXTURE_2D,0,O,Pe,je,pe);M(S)&&S.mipmapsAutoUpdate===!0&&y(ge),De.__version=Ce.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Z(A,S,V){if(S.image.length!==6)return;let ge=N(A,S),le=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let Ce=n.get(le);if(le.version!==Ce.__version||ge===!0){t.activeTexture(i.TEXTURE0+V);let De=Lt.getPrimaries(Lt.workingColorSpace),ce=S.colorSpace===_i?null:Lt.getPrimaries(S.colorSpace),pe=S.colorSpace===_i||De===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Pe=S.isCompressedTexture||S.image[0].isCompressedTexture,je=S.image[0]&&S.image[0].isDataTexture,O=[];for(let Ge=0;Ge<6;Ge++)!Pe&&!je?O[Ge]=_(S.image[Ge],!0,s.maxCubemapSize):O[Ge]=je?S.image[Ge].image:S.image[Ge],O[Ge]=Be(S,O[Ge]);let oe=O[0],be=r.convert(S.format,S.colorSpace),Re=r.convert(S.type),Fe=w(S.internalFormat,be,Re,S.normalized,S.colorSpace),Ve=S.isVideoTexture!==!0,ut=Ce.__version===void 0||ge===!0,Me=le.dataReady,ot=b(S,oe);Te(i.TEXTURE_CUBE_MAP,S);let lt;if(S.isDepthTexture){if(Fe=x(S.format===Zi,S.type),ut)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Fe,oe.width,oe.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Fe,oe.width,oe.height,0,be,Re,null)}else if(Pe){Ve&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Fe,oe.width,oe.height);for(let Ge=0;Ge<6;Ge++){lt=O[Ge].mipmaps;for(let mt=0;mt<lt.length;mt++){let ln=lt[mt];S.format!==Dn?be!==null?Ve?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt,0,0,ln.width,ln.height,be,ln.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt,Fe,ln.width,ln.height,0,ln.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt,0,0,ln.width,ln.height,be,Re,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt,Fe,ln.width,ln.height,0,be,Re,ln.data)}}}else{if(lt=S.mipmaps,Ve&&ut){lt.length>0&&ot++;let Ge=Ee(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Fe,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(je){Ve?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,O[Ge].width,O[Ge].height,be,Re,O[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Fe,O[Ge].width,O[Ge].height,0,be,Re,O[Ge].data);for(let mt=0;mt<lt.length;mt++){let gt=lt[mt].image[Ge].image;Ve?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt+1,0,0,gt.width,gt.height,be,Re,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt+1,Fe,gt.width,gt.height,0,be,Re,gt.data)}}else{Ve?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,be,Re,O[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Fe,be,Re,O[Ge]);for(let mt=0;mt<lt.length;mt++){let ln=lt[mt];Ve?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt+1,0,0,be,Re,ln.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,mt+1,Fe,be,Re,ln.image[Ge])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Ce.__version=le.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function W(A,S,V,ge,le,Ce){let De=r.convert(V.format,V.colorSpace),ce=r.convert(V.type),pe=w(V.internalFormat,De,ce,V.normalized,V.colorSpace),Pe=n.get(S),je=n.get(V);if(je.__renderTarget=S,!Pe.__hasExternalTextures){let O=Math.max(1,S.width>>Ce),oe=Math.max(1,S.height>>Ce);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Ce,pe,O,oe,S.depth,0,De,ce,null):t.texImage2D(le,Ce,pe,O,oe,0,De,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),fe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,le,je.__webglTexture,0,Ue(S)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,le,je.__webglTexture,Ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(A,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let ge=S.depthTexture,le=ge&&ge.isDepthTexture?ge.type:null,Ce=x(S.stencilBuffer,le),De=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(S),Ce,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(S),Ce,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,A)}else{let ge=S.textures;for(let le=0;le<ge.length;le++){let Ce=ge[le],De=r.convert(Ce.format,Ce.colorSpace),ce=r.convert(Ce.type),pe=w(Ce.internalFormat,De,ce,Ce.normalized,Ce.colorSpace);fe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(S),pe,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(S),pe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(A,S,V){let ge=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(S.depthTexture);le.__renderTarget=S;let Ce=ge?S.depthTexture.image[0]:S.depthTexture.image;(!le.__webglTexture||Ce.width!==S.width||Ce.height!==S.height)&&(Ce.width=S.width,Ce.height=S.height,S.depthTexture.needsUpdate=!0),ge?Oe(S.depthTexture,0):Ie(S.depthTexture,0);let De=le.__webglTexture,ce=Ue(S),pe=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Pe=S.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Wi)fe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,pe,De,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,pe,De,0);else if(S.depthTexture.format===Zi)fe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,pe,De,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,pe,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(A){let S=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ge=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ge){let le=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ge.removeEventListener("dispose",le)};ge.addEventListener("dispose",le),S.__depthDisposeCallback=le}S.__boundDepthTexture=ge}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let ge=0;ge<6;ge++)Q(S.__webglFramebuffer[ge],A,ge);else A.texture.mipmaps.length>0?Q(S.__webglFramebuffer[0],A,0):Q(S.__webglFramebuffer,A,0);else if(V){S.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ge]),S.__webglDepthbuffer[ge]===void 0)S.__webglDepthbuffer[ge]=i.createRenderbuffer(),te(S.__webglDepthbuffer[ge],A,!1);else{let le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=S.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Ce)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),te(S.__webglDepthbuffer,A,!1);else{let le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(A,S,V){let ge=n.get(A);S!==void 0&&W(ge.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ne(A)}function ye(A){let S=A.texture,V=n.get(A),ge=n.get(S);A.addEventListener("dispose",X),P(A);let le=A.textures,Ce=A.isWebGLCubeRenderTarget===!0,De=le.length>1;if(De||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=S.version,a.memory.textures++),Ce){V.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(S.mipmaps.length>0){V.__webglFramebuffer[ce]=[];for(let pe=0;pe<S.mipmaps.length;pe++)V.__webglFramebuffer[ce][pe]=i.createFramebuffer()}else V.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ce=0;ce<S.mipmaps.length;ce++)V.__webglFramebuffer[ce]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(De)for(let ce=0,pe=le.length;ce<pe;ce++){let Pe=n.get(le[ce]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&fe(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ce=0;ce<le.length;ce++){let pe=le[ce];V.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ce]);let Pe=r.convert(pe.format,pe.colorSpace),je=r.convert(pe.type),O=w(pe.internalFormat,Pe,je,pe.normalized,pe.colorSpace,A.isXRRenderTarget===!0),oe=Ue(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,O,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,V.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),te(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),Te(i.TEXTURE_CUBE_MAP,S);for(let ce=0;ce<6;ce++)if(S.mipmaps.length>0)for(let pe=0;pe<S.mipmaps.length;pe++)W(V.__webglFramebuffer[ce][pe],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else W(V.__webglFramebuffer[ce],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);M(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(De){for(let ce=0,pe=le.length;ce<pe;ce++){let Pe=le[ce],je=n.get(Pe),O=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(O=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,je.__webglTexture),Te(O,Pe),W(V.__webglFramebuffer,A,Pe,i.COLOR_ATTACHMENT0+ce,O,0),M(Pe)&&y(O)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ge.__webglTexture),Te(ce,S),S.mipmaps.length>0)for(let pe=0;pe<S.mipmaps.length;pe++)W(V.__webglFramebuffer[pe],A,S,i.COLOR_ATTACHMENT0,ce,pe);else W(V.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,ce,0);M(S)?y(ce):S.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&ne(A)}function D(A){let S=A.textures;for(let V=0,ge=S.length;V<ge;V++){let le=S[V];if(M(le)&&le.mipmapsAutoUpdate===!0){let Ce=T(A),De=n.get(le).__webglTexture;t.bindTexture(Ce,De),y(Ce),t.unbindTexture()}}}let We=[];function we(A){if(A.samples>0){if(fe(A)===!1){let S=A.textures,V=A.width,ge=A.height,le=i.COLOR_BUFFER_BIT,Ce=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(A),ce=S.length>1;if(ce)for(let Pe=0;Pe<S.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Pe=0;Pe<S.length;Pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let je=n.get(S[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,V,ge,0,0,V,ge,le,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+Pe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&We.push(Ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Pe=0;Pe<S.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let je=n.get(S[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ue(A){return Math.min(s.maxSamples,A.samples)}function fe(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ke(A){let S=a.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function Be(A,S){let V=A.colorSpace,ge=A.format,le=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Va&&V!==_i&&(Lt.getTransfer(V)===Gt?(ge!==Dn||le!==jn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",V)),S}function Ee(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=de,this.getTextureUnits=Le,this.setTextureUnits=ke,this.setTexture2D=Ie,this.setTexture2DArray=Ye,this.setTexture3D=at,this.setTextureCube=Oe,this.rebindTextures=ae,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=W,this.useMultisampledRTT=fe,this.dispose=K}function Kx(i,e){function t(n,s=_i){let r,a=Lt.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ff)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Df)return i.BYTE;if(n===Nf)return i.SHORT;if(n===sa)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Kt)return i.HALF_FLOAT;if(n===Of)return i.ALPHA;if(n===Bf)return i.RGB;if(n===Dn)return i.RGBA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===bc)return i.RED;if(n===To)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===Ao||n===Eo||n===Co||n===Ro)if(a===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===Ac||n===Ec||n===Cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Po||n===Nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Pc)return a===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lc)return r.COMPRESSED_R11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===Nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Vc||n===Gc||n===Hc||n===Wc||n===qc||n===Xc||n===Yc||n===Zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$c||n===Jc||n===Kc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$c)return a===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Qc||n===Io||n===eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Ww(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,em(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Hw.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qw(i,e,t,n){let s={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,M){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(_,T);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let M=i.createBuffer(),y=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,x=y.length;w<x;w++){let b=y[w];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)u(b[P],w,P,T);else u(b,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,y,T){if(h(_,M,y,T)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let P=0;P<x.length;P++){let C=x[P],F=v(C,!0);f(C,_.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function f(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function h(_,M,y,T){let w=_.value,x=M+"_"+y;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let b=T[x],P=!1;for(let C=0;C<w.length;C++)d(w[C],b,C)===!0&&(P=!0);return P}return d(w,T,x)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let T=M[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let M=_.uniforms,y=0,T=16;for(let x=0,b=M.length;x<b;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let C=0,F=P.length;C<F;C++){let X=P[C],B=Array.isArray(X.value)?X.value:[X.value],q=Array.isArray(M[x])||Array.isArray(X.value),K=y;for(let J=0,ue=B.length;J<ue;J++){let ee=B[J],de=v(ee,q),Le=y%T,ke=Le%de.boundary,nt=Le+ke;y+=ke,nt!==0&&T-nt<de.storage&&(y+=T-nt),J===0&&(K=y),y+=de.storage}let se=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new se((y-K)/Float32Array.BYTES_PER_ELEMENT),X.__offset=K}}let w=y%T;return w>0&&(y+=T-w),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}function Yw(){return vs===null&&(vs=new zn(Xw,16,16,zs,Kt),vs.name="DFG_LUT",vs.minFilter=Jt,vs.magFilter=Jt,vs.wrapS=Jn,vs.wrapT=Jn,vs.generateMipmaps=!1,vs.needsUpdate=!0),vs}var l1,c1,u1,h1,f1,d1,p1,m1,g1,x1,v1,_1,y1,M1,b1,S1,w1,T1,A1,E1,C1,R1,P1,I1,L1,D1,N1,U1,F1,O1,B1,z1,k1,V1,G1,H1,W1,q1,X1,Y1,Z1,$1,J1,K1,j1,Q1,eM,tM,nM,iM,sM,rM,aM,oM,lM,cM,uM,hM,fM,dM,pM,mM,gM,xM,vM,_M,yM,MM,bM,SM,wM,TM,AM,EM,CM,RM,PM,IM,LM,DM,NM,UM,FM,OM,BM,zM,kM,VM,GM,HM,WM,qM,XM,YM,ZM,$M,JM,KM,jM,QM,eb,tb,nb,ib,sb,rb,ab,ob,lb,cb,ub,hb,fb,db,pb,mb,gb,xb,vb,_b,yb,Mb,bb,Sb,wb,Tb,Ab,Eb,Cb,Rb,Pb,Ib,Lb,Db,Nb,Ub,Fb,Ob,Bb,zb,kb,Et,Ji,Zf,Vb,bx,Gb,om,$e,$i,Xf,Wb,Gx,Sx,Jb,Kb,Hx,Wx,jb,Qb,eS,aa,hS,qx,Xx,Yx,Zx,$x,Jx,wx,Tx,Ax,Ex,Cx,lm,cm,um,rm,Lo,ew,tw,Ix,rw,Yf,hw,dw,mw,xw,_w,bw,fm,dm,Pw,Nw,Uw,Fw,Ow,kx,su,am,Vw,Gw,pm,mm,Hw,jx,Xw,vs,au,Di=un(()=>{sm();sm();l1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,u1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,m1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,x1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,M1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,b1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,I1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,L1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O1="gl_FragColor = linearToOutputTexel( gl_FragColor );",B1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,k1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,W1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Q1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,eM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,aM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,oM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,uM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_M=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,MM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,AM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,EM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,PM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,IM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,NM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,OM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,GM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,HM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,WM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,XM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,YM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$M=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,KM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,QM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ab=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ob=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ub=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,db=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_b=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ab=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ib=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Db=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ub=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ob=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Et={alphahash_fragment:l1,alphahash_pars_fragment:c1,alphamap_fragment:u1,alphamap_pars_fragment:h1,alphatest_fragment:f1,alphatest_pars_fragment:d1,aomap_fragment:p1,aomap_pars_fragment:m1,batching_pars_vertex:g1,batching_vertex:x1,begin_vertex:v1,beginnormal_vertex:_1,bsdfs:y1,iridescence_fragment:M1,bumpmap_pars_fragment:b1,clipping_planes_fragment:S1,clipping_planes_pars_fragment:w1,clipping_planes_pars_vertex:T1,clipping_planes_vertex:A1,color_fragment:E1,color_pars_fragment:C1,color_pars_vertex:R1,color_vertex:P1,common:I1,defaultnormal_vertex:L1,displacementmap_pars_vertex:D1,displacementmap_vertex:N1,emissivemap_fragment:U1,emissivemap_pars_fragment:F1,colorspace_fragment:O1,colorspace_pars_fragment:B1,envmap_fragment:z1,envmap_common_pars_fragment:k1,envmap_pars_fragment:V1,envmap_pars_vertex:G1,envmap_physical_pars_fragment:Q1,envmap_vertex:H1,fog_vertex:W1,fog_pars_vertex:q1,fog_fragment:X1,fog_pars_fragment:Y1,gradientmap_pars_fragment:Z1,lightmap_pars_fragment:$1,lights_lambert_fragment:J1,lights_lambert_pars_fragment:K1,lights_pars_begin:j1,lights_toon_fragment:eM,lights_toon_pars_fragment:tM,lights_phong_fragment:nM,lights_phong_pars_fragment:iM,lights_physical_fragment:sM,lights_physical_pars_fragment:rM,lights_fragment_begin:aM,lights_fragment_maps:oM,lights_fragment_end:lM,lightprobes_pars_fragment:cM,logdepthbuf_fragment:uM,logdepthbuf_pars_fragment:hM,logdepthbuf_pars_vertex:fM,logdepthbuf_vertex:dM,map_fragment:pM,map_pars_fragment:mM,map_particle_fragment:gM,map_particle_pars_fragment:xM,metalnessmap_fragment:vM,metalnessmap_pars_fragment:_M,morphinstance_vertex:yM,morphcolor_vertex:MM,morphnormal_vertex:bM,morphtarget_pars_vertex:SM,morphtarget_vertex:wM,normal_fragment_begin:TM,normal_fragment_maps:AM,normal_pars_fragment:EM,normal_pars_vertex:CM,normal_vertex:RM,normalmap_pars_fragment:PM,clearcoat_normal_fragment_begin:IM,clearcoat_normal_fragment_maps:LM,clearcoat_pars_fragment:DM,iridescence_pars_fragment:NM,opaque_fragment:UM,packing:FM,premultiplied_alpha_fragment:OM,project_vertex:BM,dithering_fragment:zM,dithering_pars_fragment:kM,roughnessmap_fragment:VM,roughnessmap_pars_fragment:GM,shadowmap_pars_fragment:HM,shadowmap_pars_vertex:WM,shadowmap_vertex:qM,shadowmask_pars_fragment:XM,skinbase_vertex:YM,skinning_pars_vertex:ZM,skinning_vertex:$M,skinnormal_vertex:JM,specularmap_fragment:KM,specularmap_pars_fragment:jM,tonemapping_fragment:QM,tonemapping_pars_fragment:eb,transmission_fragment:tb,transmission_pars_fragment:nb,uv_pars_fragment:ib,uv_pars_vertex:sb,uv_vertex:rb,worldpos_vertex:ab,background_vert:ob,background_frag:lb,backgroundCube_vert:cb,backgroundCube_frag:ub,cube_vert:hb,cube_frag:fb,depth_vert:db,depth_frag:pb,distance_vert:mb,distance_frag:gb,equirect_vert:xb,equirect_frag:vb,linedashed_vert:_b,linedashed_frag:yb,meshbasic_vert:Mb,meshbasic_frag:bb,meshlambert_vert:Sb,meshlambert_frag:wb,meshmatcap_vert:Tb,meshmatcap_frag:Ab,meshnormal_vert:Eb,meshnormal_frag:Cb,meshphong_vert:Rb,meshphong_frag:Pb,meshphysical_vert:Ib,meshphysical_frag:Lb,meshtoon_vert:Db,meshtoon_frag:Nb,points_vert:Ub,points_frag:Fb,shadow_vert:Ob,shadow_frag:Bb,sprite_vert:zb,sprite_frag:kb},Ji=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new lr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new hs(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:ms});r.uniforms.tEquirect.value=t;let a=new Ot(s,r),o=t.minFilter;return t.minFilter===ci&&(t.minFilter=Jt),new Pi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Zf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Pi(1,10,null),this._boxMesh=new Ot(new hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ii||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Vb=256,bx=256,Gb=512,om=class{constructor(e){this._cubeMapGenerator=new Zf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(iu(6/r),16),Vb),o=Math.min(2*a,bx),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$f(a,!1,!1),n.texture.minFilter=Jt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Hb());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ii||e.mapping===gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(iu(s),bx),Gb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$f(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};$e={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},$i={basic:{uniforms:Yn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Yn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Yn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Yn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Yn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new ze(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Yn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Yn([$e.points,$e.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Yn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Yn([$e.common,$e.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Yn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Yn([$e.sprite,$e.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:Yn([$e.common,$e.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:Yn([$e.lights,$e.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};$i.physical={uniforms:Yn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};Xf={r:0,b:0,g:0},Wb=new dt,Gx=new Mt;Gx.set(-1,0,0,0,1,0,0,0,1);Sx=256,Jb=3,Kb=20,Hx=256,Wx=16,jb=3,Qb=new I,eS=new ze,aa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Qb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(eS));let m=new Pi(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sx,iu(e))}_fromTexture(e,t){e.mapping===Ii||e.mapping===gs?this._setSize(e.image.length===0?Sx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$f(e,!1,!1),n=Math.log2(e)-Jb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$f(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tS(),this._integrationMaterial=nS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wx);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-jb)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Hx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=iS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};hS={[Tf]:"LINEAR_TONE_MAPPING",[Af]:"REINHARD_TONE_MAPPING",[Ef]:"CINEON_TONE_MAPPING",[Cf]:"ACES_FILMIC_TONE_MAPPING",[Pf]:"AGX_TONE_MAPPING",[If]:"NEUTRAL_TONE_MAPPING",[Rf]:"CUSTOM_TONE_MAPPING"};qx=new sn,Xx=new Ci(1,1),Yx=new ja(1),Zx=new Fr,$x=new Ls,Jx=new lr,wx=[],Tx=[],Ax=new Float32Array(16),Ex=new Float32Array(9),Cx=new Float32Array(4);lm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=LS(t.type)}},cm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jS(t.type)}},um=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},rm=/(\w+)(\])?(\[|\.)?/g;Lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);QS(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};ew=37297,tw=0;Ix=new Mt;rw={[Tf]:"Linear",[Af]:"Reinhard",[Ef]:"Cineon",[Cf]:"ACESFilmic",[Pf]:"AgX",[If]:"Neutral",[Rf]:"Custom"};Yf=new I;hw=/^[ \t]*#include +<([\w\d./]+)>/gm;dw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;mw={[dr]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};xw={[gs]:"ENVMAP_MODE_REFRACTION"};_w={[So]:"ENVMAP_BLENDING_MULTIPLY",[Up]:"ENVMAP_BLENDING_MIX",[Fp]:"ENVMAP_BLENDING_ADD"};bw=0,fm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dm(e),t.set(e,n)),n}},dm=class{constructor(e){this.id=bw++,this.code=e,this.usedTimes=0}};Pw=0;Nw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fw=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Ow=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],kx=new dt,su=new I,am=new I;Vw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,pm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:Vw,fragmentShader:Gw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mm=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new pm,g={},_=t.getContextAttributes(),M=null,y=null,T=[],w=[],x=new xe,b=null,P=null,C=new mn;C.viewport=new Dt;let F=new mn;F.viewport=new Dt;let X=[C,F],B=new uc,q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Ie=T[re];return Ie===void 0&&(Ie=new Br,T[re]=Ie),Ie.getTargetRaySpace()},this.getControllerGrip=function(re){let Ie=T[re];return Ie===void 0&&(Ie=new Br,T[re]=Ie),Ie.getGripSpace()},this.getHand=function(re){let Ie=T[re];return Ie===void 0&&(Ie=new Br,T[re]=Ie),Ie.getHandSpace()};function se(re){let Ie=w.indexOf(re.inputSource);if(Ie===-1)return;let Ye=T[Ie];Ye!==void 0&&(Ye.update(re.inputSource,re.frame,c||a),Ye.dispatchEvent({type:re.type,data:re.inputSource}))}function J(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ue);for(let re=0;re<T.length;re++){let Ie=w[re];Ie!==null&&(w[re]=null,T[re].disconnect(Ie))}q=null,K=null,m.reset();for(let re in g)delete g[re];if(e.setRenderTarget(M),d=null,h=null,f=null,s=null,y=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),P!==null){let re=P.camera;re.fov=P.fov,re.zoom=P.zoom,re.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ue),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ye=null,at=null,Oe=null;_.depth&&(Oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ye=_.stencil?Zi:Wi,at=_.stencil?mr:Qn);let me={colorFormat:t.RGBA8,depthFormat:Oe,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(me),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Yt(h.textureWidth,h.textureHeight,{format:Dn,type:jn,depthTexture:new Ci(h.textureWidth,h.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Yt(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ue(re){for(let Ie=0;Ie<re.removed.length;Ie++){let Ye=re.removed[Ie],at=w.indexOf(Ye);at>=0&&(w[at]=null,T[at].disconnect(Ye))}for(let Ie=0;Ie<re.added.length;Ie++){let Ye=re.added[Ie],at=w.indexOf(Ye);if(at===-1){for(let me=0;me<T.length;me++)if(me>=w.length){w.push(Ye),at=me;break}else if(w[me]===null){w[me]=Ye,at=me;break}if(at===-1)break}let Oe=T[at];Oe&&Oe.connect(Ye)}}function ee(re,Ie){Ie===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Ie.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let Ie=re.near,Ye=re.far;m.texture!==null&&(m.depthNear>0&&(Ie=m.depthNear),m.depthFar>0&&(Ye=m.depthFar)),B.near=F.near=C.near=Ie,B.far=F.far=C.far=Ye,(q!==B.near||K!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),q=B.near,K=B.far),B.layers.mask=re.layers.mask|6,C.layers.mask=B.layers.mask&-5,F.layers.mask=B.layers.mask&-3;let at=re.parent,Oe=B.cameras;ee(B,at);for(let me=0;me<Oe.length;me++)ee(Oe[me],at);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&re.isPerspectiveCamera&&(P={camera:re,fov:re.fov,zoom:re.zoom}),de(re,B,at)};function de(re,Ie,Ye){Ye===null?re.matrix.copy(Ie.matrixWorld):(re.matrix.copy(Ye.matrixWorld),re.matrix.invert(),re.matrix.multiply(Ie.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Ie.projectionMatrix),re.projectionMatrixInverse.copy(Ie.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Ur*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(re){l=re,h!==null&&(h.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(re){return g[re]};let Le=null;function ke(re,Ie){if(u=Ie.getViewerPose(c||a),p=Ie,u!==null){let Ye=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let at=!1;Ye.length!==B.cameras.length&&(B.cameras.length=0,at=!0);for(let he=0;he<Ye.length;he++){let Te=Ye[he],N=null;if(d!==null)N=d.getViewport(Te);else{let z=f.getViewSubImage(h,Te);N=z.viewport,he===0&&(e.setRenderTargetTextures(y,z.colorTexture,z.depthStencilTexture),e.setRenderTarget(y))}let L=X[he];L===void 0&&(L=new mn,L.layers.enable(he),L.viewport=new Dt,X[he]=L),L.matrix.fromArray(Te.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(Te.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(N.x,N.y,N.width,N.height),he===0&&(B.matrix.copy(L.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),at===!0&&B.cameras.push(L)}let Oe=s.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let he=f.getDepthInformation(Ye[0]);he&&he.isValid&&he.texture&&m.init(he,s.renderState)}if(Oe&&Oe.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let he=0;he<Ye.length;he++){let Te=Ye[he].camera;if(Te){let N=g[Te];N||(N=new Qa,g[Te]=N);let L=f.getCameraImage(Te);N.sourceTexture=L}}}}for(let Ye=0;Ye<T.length;Ye++){let at=w[Ye],Oe=T[Ye];at!==null&&Oe!==void 0&&Oe.update(at,Ie,c||a)}Le&&Le(re,Ie),Ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ie}),p=null}let nt=new Vx;nt.setAnimationLoop(ke),this.setAnimationLoop=function(re){Le=re},this.dispose=function(){}}},Hw=new dt,jx=new Mt;jx.set(-1,0,0,0,1,0,0,0,1);Xw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vs=null;au=class{constructor(e={}){let{canvas:t=$p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=jn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,m=new Set([wc,Sc,To]),g=new Set([jn,Qn,sa,mr,yc,Mc]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,x=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,X=null,B=null,q=null,K=null;this._outputColorSpace=Ln;let se=0,J=0,ue=null,ee=-1,de=null,Le=new Dt,ke=new Dt,nt=null,re=new ze(0),Ie=0,Ye=t.width,at=t.height,Oe=1,me=null,ve=null,he=new Dt(0,0,Ye,at),Te=new Dt(0,0,Ye,at),N=!1,L=new us,z=new Ja,k=!1,Z=!1,W=new dt,te=new I,Q=new Dt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function ye(){return ue===null?Oe:1}let D=n;function We(E,G){return t.getContext(E,G)}let we,Ue,fe,Ke,Be,Ee,A,S,V,ge,le,Ce,De,ce,pe,Pe,je,O,oe,be,Re,Fe,Ve;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),D===null){let G="webgl2";if(D=We(G,E),D===null)throw We(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(E){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),ft("WebGLRenderer: "+E.message),E}function ut(){we=new rS(D),we.init(),Re=new Kx(D,we),Ue=new Zb(D,we,e,Re),fe=new zw(D,we),Ue.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),B=D.createFramebuffer(),q=D.createFramebuffer(),K=D.createFramebuffer(),Ke=new lS(D),Be=new Tw,Ee=new kw(D,we,fe,Be,Ue,Re,Ke),A=new sS(C),S=new o1(D),Fe=new Xb(D,S),V=new aS(D,S,Ke,Fe),ge=new uS(D,V,S,Fe,Ke),O=new cS(D,Ue,Ee),pe=new $b(Be),le=new ww(C,A,we,Ue,Fe,pe),Ce=new Ww(C,Be),De=new Ew,ce=new Dw(we),je=new qb(C,A,fe,ge,p,l),Pe=new Bw(C,ge,Ue),Ve=new qw(D,Ke,Ue,fe),oe=new Yb(D,we,Ke),be=new oS(D,we,Ke),Ke.programs=le.programs,C.capabilities=Ue,C.extensions=we,C.properties=Be,C.renderLists=De,C.shadowMap=Pe,C.state=fe,C.info=Ke}v!==jn&&(P=new fS(v,t.width,t.height,o,s,r));let Me=new mm(C,D);this.xr=Me,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=we.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=we.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Oe},this.setPixelRatio=function(E){E===void 0||E===Oe||(Oe=E,this.setSize(Ye,at,!1))},this.getSize=function(E){return E.set(Ye,at)},this.setSize=function(E,G,ie=!0){if(Me.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ye=E,at=G,t.width=Math.floor(E*Oe),t.height=Math.floor(G*Oe),ie===!0&&(t.style.width=E+"px",t.style.height=G+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(Ye*Oe,at*Oe).floor()},this.setDrawingBufferSize=function(E,G,ie){Ye=E,at=G,Oe=ie,t.width=Math.floor(E*ie),t.height=Math.floor(G*ie),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(v===jn){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Le)},this.getViewport=function(E){return E.copy(he)},this.setViewport=function(E,G,ie,Y){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,G,ie,Y),fe.viewport(Le.copy(he).multiplyScalar(ye()).round())},this.getScissor=function(E){return E.copy(Te)},this.setScissor=function(E,G,ie,Y){E.isVector4?Te.set(E.x,E.y,E.z,E.w):Te.set(E,G,ie,Y),fe.scissor(ke.copy(Te).multiplyScalar(ye()).round())},this.getScissorTest=function(){return N},this.setScissorTest=function(E){fe.setScissorTest(N=E)},this.setOpaqueSort=function(E){me=E},this.setTransparentSort=function(E){ve=E},this.getClearColor=function(E){return E.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,ie=!0){let Y=0;if(E){let j=!1;if(ue!==null){let He=ue.texture.format;j=m.has(He)}if(j){let He=ue.texture.type,Je=g.has(He),qe=je.getClearColor(),Ne=je.getClearAlpha(),Qe=qe.r,_t=qe.g,Pt=qe.b;Je?(_[0]=Qe,_[1]=_t,_[2]=Pt,_[3]=Ne,D.clearBufferuiv(D.COLOR,0,_)):(M[0]=Qe,M[1]=_t,M[2]=Pt,M[3]=Ne,D.clearBufferiv(D.COLOR,0,M))}else Y|=D.COLOR_BUFFER_BIT}G&&(Y|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),X=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),P!==null&&P.dispose(),je.dispose(),De.dispose(),ce.dispose(),Ee.dispose(),Be.dispose(),A.dispose(),ge.dispose(),V.dispose(),Fe.dispose(),Ve.dispose(),le.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",qs),Me.removeEventListener("sessionend",bs),bi.stop()};function ot(E){E.preventDefault(),Wa("WebGLRenderer: Context Lost."),F=!0}function lt(){Wa("WebGLRenderer: Context Restored."),F=!1;let E=Ke.autoReset,G=Pe.enabled,ie=Pe.autoUpdate,Y=Pe.needsUpdate,j=Pe.type;ut(),Ke.autoReset=E,Pe.enabled=G,Pe.autoUpdate=ie,Pe.needsUpdate=Y,Pe.type=j}function Ge(E){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function mt(E){let G=E.target;G.removeEventListener("dispose",mt),ln(G)}function ln(E){gt(E),Be.remove(E)}function gt(E){let G=Be.get(E).programs;G!==void 0&&(G.forEach(function(ie){le.releaseProgram(ie)}),(E.isShaderMaterial||E.isNodeMaterial)&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,ie,Y,j,He){G===null&&(G=ne);let Je=j.isMesh&&j.matrixWorld.determinantAffine()<0,qe=ns(E,G,ie,Y,j);fe.setMaterial(Y,Je);let Ne=ie.index,Qe=1;if(Y.wireframe===!0){if(Ne=V.getWireframeAttribute(ie),Ne===void 0)return;Qe=2}let _t=ie.drawRange,Pt=ie.attributes.position,ct=_t.start*Qe,Ct=(_t.start+_t.count)*Qe;He!==null&&(ct=Math.max(ct,He.start*Qe),Ct=Math.min(Ct,(He.start+He.count)*Qe)),Ne!==null?(ct=Math.max(ct,0),Ct=Math.min(Ct,Ne.count)):Pt!=null&&(ct=Math.max(ct,0),Ct=Math.min(Ct,Pt.count));let en=Ct-ct;if(en<0||en===1/0)return;Fe.setup(j,Y,qe,ie,Ne);let jt,$t=oe;if(Ne!==null&&(jt=S.get(Ne),$t=be,$t.setIndex(jt)),j.isMesh)Y.wireframe===!0?(fe.setLineWidth(Y.wireframeLinewidth*ye()),$t.setMode(D.LINES)):$t.setMode(D.TRIANGLES);else if(j.isLine){let wn=Y.linewidth;wn===void 0&&(wn=1),fe.setLineWidth(wn*ye()),j.isLineSegments?$t.setMode(D.LINES):j.isLineLoop?$t.setMode(D.LINE_LOOP):$t.setMode(D.LINE_STRIP)}else j.isPoints?$t.setMode(D.POINTS):j.isSprite&&$t.setMode(D.TRIANGLES);if(j.isBatchedMesh)if(we.get("WEBGL_multi_draw"))$t.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let wn=j._multiDrawStarts,et=j._multiDrawCounts,Fn=j._multiDrawCount,kt=Ne?S.get(Ne).bytesPerElement:1,ss=Be.get(Y).currentProgram.getUniforms();for(let xn=0;xn<Fn;xn++)ss.setValue(D,"_gl_DrawID",xn),$t.render(wn[xn]/kt,et[xn])}else if(j.isInstancedMesh)$t.renderInstances(ct,en,j.count);else if(ie.isInstancedBufferGeometry){let wn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,et=Math.min(ie.instanceCount,wn);$t.renderInstances(ct,en,et)}else $t.render(ct,en)};function ti(E,G,ie,Y){X!==null&&E.isNodeMaterial&&X.setObject(Y,E),k===!0&&pe.setState(E,ie,!1),E.transparent===!0&&E.side===Vn&&E.forceSinglePass===!1?(E.side=Un,E.needsUpdate=!0,Tt(E,G,Y),E.side=Bs,E.needsUpdate=!0,Tt(E,G,Y),E.side=Vn):Tt(E,G,Y)}this.compile=function(E,G,ie=null){ie===null&&(ie=E),X!==null&&X.renderStart(E,G,ie),w=ce.get(ie),w.init(G),b.push(w),ie.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),E!==ie&&E.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),X!==null&&X.updateLights(w.state.lightsArray),Z=this.localClippingEnabled,k=pe.init(this.clippingPlanes,Z),k===!0&&pe.setGlobalState(this.clippingPlanes,G),X!==null&&Pe.render(w.state.shadowsArray,ie,G);let Y=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let He=j.material;if(He)if(Array.isArray(He))for(let Je=0;Je<He.length;Je++){let qe=He[Je];ti(qe,ie,G,j),Y.add(qe)}else ti(He,ie,G,j),Y.add(He)}),w=b.pop(),X!==null&&X.renderEnd(),Y},this.compileAsync=function(E,G,ie=null){let Y=this.compile(E,G,ie);return new Promise(j=>{function He(){if(Y.forEach(function(Je){let Ne=Be.get(Je).currentProgram;(Ne===void 0||Ne.isReady())&&Y.delete(Je)}),Y.size===0){j(E);return}setTimeout(He,10)}we.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let Ms=null;function fa(E){Ms&&Ms(E)}function qs(){bi.stop()}function bs(){bi.start()}let bi=new Vx;bi.setAnimationLoop(fa),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(E){Ms=E,Me.setAnimationLoop(E),E===null?bi.stop():bi.start()},Me.addEventListener("sessionstart",qs),Me.addEventListener("sessionend",bs),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;X!==null&&X.renderStart(E,G);let ie=Me.enabled===!0&&Me.isPresenting===!0,Y=P!==null&&(ue===null||ie)&&P.begin(C,ue);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(G),G=Me.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,G,ue),w=ce.get(E,b.length),w.init(G),w.state.textureUnits=Ee.getTextureUnits(),b.push(w),W.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?z.setFromArrayCamera(G):L.setFromProjectionMatrix(W,si,G.reversedDepth),Z=this.localClippingEnabled,k=pe.init(this.clippingPlanes,Z),T=De.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Je=C.xr.getDepthSensingMesh();Je!==null&&fn(Je,G,-1/0,C.sortObjects)}fn(E,G,0,C.sortObjects),T.finish(),X!==null&&X.updateLights(w.state.lightsArray),C.sortObjects===!0&&T.sort(me,ve),ae=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,ae&&je.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),k===!0&&pe.beginShadows();let j=w.state.shadowsArray;if(Pe.render(j,E,G),k===!0&&pe.endShadows(),(Y&&P.hasRenderPass())===!1){let Je=T.opaque,qe=T.transmissive;if(w.setupLights(),G.isArrayCamera){let Ne=G.cameras;if(qe.length>0)for(let Qe=0,_t=Ne.length;Qe<_t;Qe++){let Pt=Ne[Qe];Ft(Je,qe,E,Pt)}ae&&je.render(E);for(let Qe=0,_t=Ne.length;Qe<_t;Qe++){let Pt=Ne[Qe];st(T,E,Pt,Pt.viewport)}}else qe.length>0&&Ft(Je,qe,E,G),ae&&je.render(E),st(T,E,G)}ue!==null&&J===0&&(Ee.updateMultisampleRenderTarget(ue),Ee.updateRenderTargetMipmap(ue)),Y&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,G),Fe.resetDefaultState(),ee=-1,de=null,b.pop(),b.length>0?(w=b[b.length-1],Ee.setTextureUnits(w.state.textureUnits),k===!0&&pe.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,X!==null&&X.renderEnd()};function fn(E,G,ie,Y){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)ie=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Je=G.isArrayCamera?z:L;if(!E.frustumCulled||E.intersectsFrustum(Je)){Y&&Q.setFromMatrixPosition(E.matrixWorld).applyMatrix4(W);let qe=ge.update(E),Ne=E.material;Ne.visible&&T.push(E,qe,Ne,ie,Q.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let Je=G.isArrayCamera?z:L;if(!E.frustumCulled||E.intersectsFrustum(Je)){let qe=ge.update(E),Ne=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Q.copy(E.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Q.copy(qe.boundingSphere.center)),Q.applyMatrix4(E.matrixWorld).applyMatrix4(W)),Array.isArray(Ne)){let Qe=qe.groups;for(let _t=0,Pt=Qe.length;_t<Pt;_t++){let ct=Qe[_t],Ct=Ne[ct.materialIndex];Ct&&Ct.visible&&T.push(E,qe,Ct,ie,Q.z,ct,G)}}else Ne.visible&&T.push(E,qe,Ne,ie,Q.z,null,G)}}}let He=E.children;for(let Je=0,qe=He.length;Je<qe;Je++)fn(He[Je],G,ie,Y)}function st(E,G,ie,Y){let{opaque:j,transmissive:He,transparent:Je}=E;w.setupLightsView(ie),k===!0&&pe.setGlobalState(C.clippingPlanes,ie),Y&&fe.viewport(Le.copy(Y)),j.length>0&&Nt(j,G,ie),He.length>0&&Nt(He,G,ie),Je.length>0&&Nt(Je,G,ie),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ft(E,G,ie,Y){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let ct=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new Yt(1,1,{generateMipmaps:!0,type:ct?Kt:jn,minFilter:ci,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let He=w.state.transmissionRenderTarget[Y.id],Je=Y.viewport||Le;He.setSize(Je.z*C.transmissionResolutionScale,Je.w*C.transmissionResolutionScale);let qe=C.getRenderTarget(),Ne=C.getActiveCubeFace(),Qe=C.getActiveMipmapLevel();C.setRenderTarget(He),C.getClearColor(re),Ie=C.getClearAlpha(),Ie<1&&C.setClearColor(16777215,.5),C.clear(),ae&&je.render(ie);let _t=C.toneMapping;C.toneMapping=vi;let Pt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),k===!0&&pe.setGlobalState(C.clippingPlanes,Y),Nt(E,ie,Y),Ee.updateMultisampleRenderTarget(He),Ee.updateRenderTargetMipmap(He),we.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Ct=0,en=G.length;Ct<en;Ct++){let jt=G[Ct],{object:$t,geometry:wn,material:et,group:Fn}=jt;if(et.side===Vn&&$t.layers.test(Y.layers)){let kt=et.side;et.side=Un,et.needsUpdate=!0,Vt($t,ie,Y,wn,et,Fn),et.side=kt,et.needsUpdate=!0,ct=!0}}ct===!0&&(Ee.updateMultisampleRenderTarget(He),Ee.updateRenderTargetMipmap(He))}C.setRenderTarget(qe,Ne,Qe),C.setClearColor(re,Ie),Pt!==void 0&&(Y.viewport=Pt),C.toneMapping=_t}function Nt(E,G,ie){let Y=G.isScene===!0?G.overrideMaterial:null;for(let j=0,He=E.length;j<He;j++){let Je=E[j],{object:qe,geometry:Ne,group:Qe}=Je,_t=Je.material;_t.allowOverride===!0&&Y!==null&&(_t=Y),qe.layers.test(ie.layers)&&Vt(qe,G,ie,Ne,_t,Qe)}}function Vt(E,G,ie,Y,j,He){X!==null&&j.isNodeMaterial&&X.setObject(E,j),E.onBeforeRender(C,G,ie,Y,j,He),E.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(C,G,ie,Y,E,He),j.transparent===!0&&j.side===Vn&&j.forceSinglePass===!1?(j.side=Un,j.needsUpdate=!0,C.renderBufferDirect(ie,G,Y,j,E,He),j.side=Bs,j.needsUpdate=!0,C.renderBufferDirect(ie,G,Y,j,E,He),j.side=Vn):C.renderBufferDirect(ie,G,Y,j,E,He),E.onAfterRender(C,G,ie,Y,j,He)}function Wt(E){let G=0;for(let ie of E)ie.texture!==null&&G++;return G}function Tt(E,G,ie){G.isScene!==!0&&(G=ne);let Y=Be.get(E),j=w.state.lights,He=w.state.shadowsArray,Je=j.state.version,qe=le.getParameters(E,j.state,He,G,ie,w.state.lightProbeGridArray),Ne=le.getProgramCacheKey(qe),Qe=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let _t=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=A.get(E.envMap||Y.environment,_t),Y.envMapRotation=Y.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Qe===void 0&&(E.addEventListener("dispose",mt),Qe=new Map,Y.programs=Qe,Y.programVariants=new Map);let Pt=Qe.get(Ne);if(Pt!==void 0){if(Y.currentProgram===Pt&&Y.lightsStateVersion===Je)return Sn(E,qe),Pt}else qe.uniforms=le.getUniforms(E),X!==null&&E.isNodeMaterial&&X.build(E,ie,qe),E.onBeforeCompile(qe,C),Pt=le.acquireProgram(qe,Ne),Qe.set(Ne,Pt),Y.uniforms=qe.uniforms;let ct=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ct.clippingPlanes=pe.uniform),Sn(E,qe),Y.needsLights=is(E),Y.lightsStateVersion=Je,Y.needsLights&&(ct.ambientLightColor.value=j.state.ambient,ct.sunLights.value=j.state.sun,ct.sunLightShadows.value=j.state.sunShadow,ct.directionalLights.value=j.state.directional,ct.directionalLightShadows.value=j.state.directionalShadow,ct.spotLights.value=j.state.spot,ct.spotLightShadows.value=j.state.spotShadow,ct.rectAreaLights.value=j.state.rectArea,ct.ltc_1.value=j.state.rectAreaLTC1,ct.ltc_2.value=j.state.rectAreaLTC2,ct.pointLights.value=j.state.point,ct.pointLightShadows.value=j.state.pointShadow,ct.hemisphereLights.value=j.state.hemi,ct.sunShadowMatrix.value=j.state.sunShadowMatrix,ct.sunShadowCascade.value=j.state.sunShadowCascade,ct.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ct.spotLightMatrix.value=j.state.spotLightMatrix,ct.spotLightMap.value=j.state.spotLightMap,ct.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=Wt(w.state.lightProbeGridArray),Y.currentProgram=Pt,Y.uniformsList=null,Pt}function bn(E,G,ie,Y,j){let He=Be.get(E),Je=He.currentProgram.id+","+Y+","+j,qe=He.programVariants.get(Je);return qe===void 0?(qe=Tt(E,G,ie),He.programVariants.set(Je,qe)):(He.currentProgram=qe,He.uniformsList=null,He.outputColorSpace=Y,He.toneMapping=j),qe}function zt(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=Lo.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Sn(E,G){let ie=Be.get(E);ie.outputColorSpace=G.outputColorSpace,ie.batching=G.batching,ie.batchingColor=G.batchingColor,ie.instancing=G.instancing,ie.instancingColor=G.instancingColor,ie.instancingMorph=G.instancingMorph,ie.skinning=G.skinning,ie.morphTargets=G.morphTargets,ie.morphNormals=G.morphNormals,ie.morphColors=G.morphColors,ie.morphTargetsCount=G.morphTargetsCount,ie.numClippingPlanes=G.numClippingPlanes,ie.numIntersection=G.numClipIntersection,ie.vertexAlphas=G.vertexAlphas,ie.vertexTangents=G.vertexTangents,ie.toneMapping=G.toneMapping}function ns(E,G,ie,Y,j){G.isScene!==!0&&(G=ne),Ee.resetTextureUnits();let He=G.fog,Je=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,qe=ue===null?C.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Lt.workingColorSpace,Ne=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Qe=A.get(Y.envMap||Je,Ne),_t=Y.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Pt=!!ie.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ct=!!ie.morphAttributes.position,Ct=!!ie.morphAttributes.normal,en=!!ie.morphAttributes.color,jt=vi;Y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(jt=C.toneMapping);let $t=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,wn=$t!==void 0?$t.length:0,et=Be.get(Y),Fn=w.state.lights;if(k===!0&&(Z===!0||E!==de)){let Ut=E===de&&Y.id===ee;pe.setState(Y,E,Ut)}let kt=!1,ss=!1;Y.version===et.__version?et.needsLights&&et.lightsStateVersion!==Fn.state.version||j.isBatchedMesh&&et.batching===!1||!j.isBatchedMesh&&et.batching===!0||j.isBatchedMesh&&et.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&et.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&et.instancing===!1||!j.isInstancedMesh&&et.instancing===!0||j.isSkinnedMesh&&et.skinning===!1||!j.isSkinnedMesh&&et.skinning===!0||j.isInstancedMesh&&et.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&et.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&et.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&et.instancingMorph===!1&&j.morphTexture!==null||et.envMap!==Qe||Y.fog===!0&&et.fog!==He||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==pe.numPlanes||et.numIntersection!==pe.numIntersection)||et.vertexAlphas!==_t||et.vertexTangents!==Pt||et.morphTargets!==ct||et.morphNormals!==Ct||et.morphColors!==en||et.morphTargetsCount!==wn||et.numLightProbeGrids!==Wt(w.state.lightProbeGridArray)?kt=!0:(et.outputColorSpace!==qe||et.toneMapping!==jt)&&(ss=!0):(kt=!0,et.__version=Y.version);let xn=et.currentProgram;(kt===!0||ss===!0)&&(xn=ss===!0?bn(Y,G,j,qe,jt):Tt(Y,G,j),X&&Y.isNodeMaterial&&X.onUpdateProgram(Y,xn,et));let hi=!1,Ni=!1,In=!1,Rt=xn.getUniforms(),rn=et.uniforms;if(fe.useProgram(xn.program)&&(hi=!0,Ni=!0,In=!0),Y.id!==ee&&(ee=Y.id,Ni=!0),hi||de!==E){fe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Rt.setValue(D,"projectionMatrix",E.projectionMatrix),Rt.setValue(D,"viewMatrix",E.matrixWorldInverse);let Qt=Rt.map.cameraPosition;Qt!==void 0&&Qt.setValue(D,te.setFromMatrixPosition(E.matrixWorld)),Ue.logarithmicDepthBuffer&&Rt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Rt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),de!==E&&(de=E,Ni=!0,In=!0)}if(et.needsLights&&(Fn.state.sunShadowMap.length>0&&Rt.setValue(D,"sunShadowMap",Fn.state.sunShadowMap,Ee),Fn.state.directionalShadowMap.length>0&&Rt.setValue(D,"directionalShadowMap",Fn.state.directionalShadowMap,Ee),Fn.state.spotShadowMap.length>0&&Rt.setValue(D,"spotShadowMap",Fn.state.spotShadowMap,Ee),Fn.state.pointShadowMap.length>0&&Rt.setValue(D,"pointShadowMap",Fn.state.pointShadowMap,Ee)),j.isSkinnedMesh){Rt.setOptional(D,j,"bindMatrix"),Rt.setOptional(D,j,"bindMatrixInverse");let Ut=j.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),Rt.setValue(D,"boneTexture",Ut.boneTexture,Ee))}j.isBatchedMesh&&(Rt.setOptional(D,j,"batchingTexture"),Rt.setValue(D,"batchingTexture",j._matricesTexture,Ee),Rt.setOptional(D,j,"batchingIdTexture"),Rt.setValue(D,"batchingIdTexture",j._indirectTexture,Ee),Rt.setOptional(D,j,"batchingColorTexture"),j._colorsTexture!==null&&Rt.setValue(D,"batchingColorTexture",j._colorsTexture,Ee));let tn=ie.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&O.update(j,ie,xn),(Ni||et.receiveShadow!==j.receiveShadow)&&(et.receiveShadow=j.receiveShadow,Rt.setValue(D,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(rn.envMapIntensity.value=G.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Yw()),Ni){if(Rt.setValue(D,"toneMappingExposure",C.toneMappingExposure),et.needsLights&&ui(rn,In),He&&Y.fog===!0&&Ce.refreshFogUniforms(rn,He),Ce.refreshMaterialUniforms(rn,Y,Oe,at,w.state.transmissionRenderTarget[E.id]),et.needsLights&&et.numLightProbeGrids>0){let Ut=y,Qt=0;for(let ni of w.state.lightProbeGridArray)ni.texture!==null&&(Ut.textures[Qt]=ni.texture,Ut.min[Qt]=ni.boundingBox.min,Ut.max[Qt]=ni.boundingBox.max,Ut.resolution[Qt]=ni.resolution,Ut.intensity[Qt]=ni.intensity,Qt++);for(let ni in Ut)Ut[ni].length=Qt;rn.probesSH.value=Ut.textures,rn.probesMin.value=Ut.min,rn.probesMax.value=Ut.max,rn.probesResolution.value=Ut.resolution,rn.probesIntensity.value=Ut.intensity}Lo.upload(D,zt(et),rn,Ee)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Lo.upload(D,zt(et),rn,Ee),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Rt.setValue(D,"center",j.center),Rt.setValue(D,"modelViewMatrix",j.modelViewMatrix),Rt.setValue(D,"normalMatrix",j.normalMatrix),Rt.setValue(D,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){let Ut=Y.uniformsGroups;for(let Qt=0,ni=Ut.length;Qt<ni;Qt++){let Xs=Ut[Qt];Ve.update(Xs,xn),Ve.bind(Xs,xn)}}return xn}function ui(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function is(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(E,G,ie){let Y=Be.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Be.get(E.texture).__webglTexture=G,Be.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ie,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let ie=Be.get(E);ie.__webglFramebuffer=G,ie.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,ie=0){ue=E,se=G,J=ie;let Y=null,j=!1,He=!1;if(E){let qe=Be.get(E);if(qe.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(D.FRAMEBUFFER,qe.__webglFramebuffer),Le.copy(E.viewport),ke.copy(E.scissor),nt=E.scissorTest,fe.viewport(Le),fe.scissor(ke),fe.setScissorTest(nt),ee=-1;return}else if(qe.__webglFramebuffer===void 0)Ee.setupRenderTarget(E);else if(qe.__hasExternalTextures)Ee.rebindTextures(E,Be.get(E.texture).__webglTexture,Be.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let _t=E.depthTexture;if(qe.__boundDepthTexture!==_t){if(_t!==null&&Be.has(_t)&&(E.width!==_t.image.width||E.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(He=!0);let Qe=Be.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qe[G])?Y=Qe[G][ie]:Y=Qe[G],j=!0):E.samples>0&&Ee.useMultisampledRTT(E)===!1?Y=Be.get(E).__webglMultisampledFramebuffer:Array.isArray(Qe)?Y=Qe[ie]:Y=Qe,Le.copy(E.viewport),ke.copy(E.scissor),nt=E.scissorTest}else Le.copy(he).multiplyScalar(Oe).round(),ke.copy(Te).multiplyScalar(Oe).round(),nt=N;if(ie!==0&&(Y=B),fe.bindFramebuffer(D.FRAMEBUFFER,Y)&&fe.drawBuffers(E,Y),fe.viewport(Le),fe.scissor(ke),fe.setScissorTest(nt),j){let qe=Be.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,qe.__webglTexture,ie)}else if(He){let qe=G;for(let Ne=0;Ne<E.textures.length;Ne++){let Qe=Be.get(E.textures[Ne]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ne,Qe.__webglTexture,ie,qe)}}else if(E!==null&&ie!==0){let qe=Be.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qe.__webglTexture,ie)}ee=-1};function yr(E){let G=Be.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=Ue.textureFormatReadable(E.format),G.__typeReadable=Ue.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,ie,Y,j,He,Je,qe=0){if(!(E&&E.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Je!==void 0&&(Ne=Ne[Je]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Qe=fe.getBoundFramebuffer(D.READ_FRAMEBUFFER);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Ne);try{let _t=E.textures[qe],Pt=_t.format,ct=_t.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+qe);let Ct=yr(_t);if(Ct.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-Y&&ie>=0&&ie<=E.height-j&&D.readPixels(G,ie,Y,j,Re.convert(Pt),Re.convert(ct),He)}finally{fe.bindFramebuffer(D.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(E,G,ie,Y,j,He,Je,qe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Je!==void 0&&(Ne=Ne[Je]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(G>=0&&G<=E.width-Y&&ie>=0&&ie<=E.height-j){let Qe=fe.getBoundFramebuffer(D.READ_FRAMEBUFFER);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Ne);let _t=E.textures[qe],Pt=_t.format,ct=_t.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+qe);let Ct=yr(_t);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,en),D.bufferData(D.PIXEL_PACK_BUFFER,He.byteLength,D.STREAM_READ),D.readPixels(G,ie,Y,j,Re.convert(Pt),Re.convert(ct),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(D.READ_FRAMEBUFFER,Qe);let jt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ox(D,jt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,en),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,He),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(en),D.deleteSync(jt),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,ie=0){let Y=Math.pow(2,-ie),j=Math.floor(E.image.width*Y),He=Math.floor(E.image.height*Y),Je=G!==null?G.x:0,qe=G!==null?G.y:0;Ee.setTexture2D(E,0),fe.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,ie,0,0,Je,qe,j,He),fe.unbindTexture()},this.copyTextureToTexture=function(E,G,ie=null,Y=null,j=0,He=0){let Je,qe,Ne,Qe,_t,Pt,ct,Ct,en,jt=E.isCompressedTexture?E.mipmaps[He]:E.image;if(ie!==null)Je=ie.max.x-ie.min.x,qe=ie.max.y-ie.min.y,Ne=ie.isBox3?ie.max.z-ie.min.z:1,Qe=ie.min.x,_t=ie.min.y,Pt=ie.isBox3?ie.min.z:0;else{let Rt=Math.pow(2,-j);Je=Math.floor(E.width*Rt),qe=Math.floor(E.height*Rt),E.isDataArrayTexture?Ne=jt.depth:E.isData3DTexture?Ne=Math.floor(jt.depth*Rt):Ne=1,Qe=0,_t=0,Pt=0}Y!==null?(ct=Y.x,Ct=Y.y,en=Y.z):(ct=0,Ct=0,en=0);let $t=Re.convert(G.format),wn=Re.convert(G.type),et;G.isData3DTexture?(Ee.setTexture3D(G,0),et=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ee.setTexture2DArray(G,0),et=D.TEXTURE_2D_ARRAY):(Ee.setTexture2D(G,0),et=D.TEXTURE_2D),fe.activeTexture(D.TEXTURE0),fe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),fe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),fe.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let Fn=fe.getParameter(D.UNPACK_ROW_LENGTH),kt=fe.getParameter(D.UNPACK_IMAGE_HEIGHT),ss=fe.getParameter(D.UNPACK_SKIP_PIXELS),xn=fe.getParameter(D.UNPACK_SKIP_ROWS),hi=fe.getParameter(D.UNPACK_SKIP_IMAGES);fe.pixelStorei(D.UNPACK_ROW_LENGTH,jt.width),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,jt.height),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,Qe),fe.pixelStorei(D.UNPACK_SKIP_ROWS,_t),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,Pt);let Ni=E.isDataArrayTexture||E.isData3DTexture,In=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let Rt=Be.get(E),rn=Be.get(G),tn=Be.get(Rt.__renderTarget),Ut=Be.get(rn.__renderTarget);fe.bindFramebuffer(D.READ_FRAMEBUFFER,tn.__webglFramebuffer),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Qt=0;Qt<Ne;Qt++)Ni&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Be.get(E).__webglTexture,j,Pt+Qt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Be.get(G).__webglTexture,He,en+Qt)),D.blitFramebuffer(Qe,_t,Qe+Je,_t+qe,ct,Ct,ct+Je,Ct+qe,D.DEPTH_BUFFER_BIT,D.NEAREST);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||Be.has(E)){let Rt=Be.get(E),rn=Be.get(G);fe.bindFramebuffer(D.READ_FRAMEBUFFER,q),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,K);for(let tn=0;tn<Ne;tn++)Ni?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.__webglTexture,j,Pt+tn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rt.__webglTexture,j),In?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,He,en+tn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,He),j!==0?D.blitFramebuffer(Qe,_t,Qe+Je,_t+qe,ct,Ct,ct+Je,Ct+qe,D.COLOR_BUFFER_BIT,D.NEAREST):In?D.copyTexSubImage3D(et,He,ct,Ct,en+tn,Qe,_t,Je,qe):D.copyTexSubImage2D(et,He,ct,Ct,Qe,_t,Je,qe);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else In?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(et,He,ct,Ct,en,Je,qe,Ne,$t,wn,jt.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(et,He,ct,Ct,en,jt.width,jt.height,Ne,$t,jt.data):D.texSubImage3D(et,He,ct,Ct,en,Je,qe,Ne,$t,wn,jt):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,He,ct,Ct,Je,qe,$t,wn,jt.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,He,ct,Ct,jt.width,jt.height,$t,jt.data):D.texSubImage2D(D.TEXTURE_2D,He,ct,Ct,Je,qe,$t,wn,jt);fe.pixelStorei(D.UNPACK_ROW_LENGTH,Fn),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,kt),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,ss),fe.pixelStorei(D.UNPACK_SKIP_ROWS,xn),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,hi),He===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&D.generateMipmap(et),fe.unbindTexture()},this.initRenderTarget=function(E){Be.get(E).__webglFramebuffer===void 0&&Ee.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ee.setTextureCube(E,0):E.isData3DTexture?Ee.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ee.setTexture2DArray(E,0):Ee.setTexture2D(E,0),fe.unbindTexture()},this.resetState=function(){se=0,J=0,ue=null,fe.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}}});var Uo,gm=un(()=>{Uo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var Ki,Zw,xm,$w,Fo,ou=un(()=>{Di();Ki=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Zw=new xi(-1,1,1,-1,0,1),xm=class extends xt{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},$w=new xm,Fo=class{constructor(e){this._mesh=new Ot($w,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Zw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var ks,vm=un(()=>{Di();ou();ks=class extends Ki{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ht?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=gr.clone(e.uniforms),this.material=new Ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var lu,jf,Qx=un(()=>{ou();lu=class extends Ki{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},jf=class extends Ki{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var cu,ev=un(()=>{Di();gm();vm();Qx();cu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new xe);this._width=n.width,this._height=n.height,t=new Yt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ks(Uo),this.copyPass.material.blending=ms,this.timer=new Qr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}lu!==void 0&&(a instanceof lu?n=!0:a instanceof jf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Qf,tv=un(()=>{Di();ou();Qf=class extends Ki{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ze}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}});var nv,iv=un(()=>{Di();nv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ze(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var oa,sv=un(()=>{Di();ou();gm();iv();oa=class i extends Ki{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Yt(r,a,{type:Kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Yt(r,a,{type:Kt,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new Yt(r,a,{type:Kt,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=nv;this.highPassUniforms=gr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ht({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new xe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gr.clone(Uo.uniforms),this.blendMaterial=new Ht({uniforms:this.copyUniforms,vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader,premultipliedAlpha:!0,blending:Mo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ze,this._oldClearAlpha=1,this._basic=new ai,this._fsQuad=new Fo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ht({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};oa.BlurDirectionX=new xe(1,0);oa.BlurDirectionY=new xe(0,1)});var ed,rv=un(()=>{Di();ed=new Ht({side:Un,depthWrite:!1,uniforms:{m:{value:0},sun:{value:new I}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float m;uniform vec3 sun;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c;vec2 p=v.xz/(y+.16);
if(m<.5){c=mix(vec3(.62,.78,.98),vec3(.115,.27,.66),pow(y,.52));c=mix(c,vec3(.86,.91,.98),exp(-y*13.)*.75);
 vec2 q=p*1.15+vec2(3.7,1.3);vec2 w=vec2(fb(q*1.7),fb(q*1.7+9.));float f=fb(q+w*.55),g=fb(q+w*.55+vec2(.045,-.05));float big=smoothstep(.38,.62,n(q*.62+4.));float a=smoothstep(.53,.74,f+.16*big-.07);float s=clamp(.72+(f-g)*5.,.45,1.15);c=mix(c,vec3(1.06,1.05,1.05)*s,a*.92*smoothstep(.015,.10,y));
 float k=max(dot(v,sun),0.);c+=vec3(1.,.9,.7)*(pow(k,900.)*18.+pow(k,24.)*.10);}
else if(m<1.5){float side=.5+.5*v.x;c=mix(vec3(.36,.33,.47),vec3(.105,.125,.25),pow(y,.6));c=mix(c,mix(vec3(.62,.36,.36),vec3(1.05,.58,.27),side),exp(-y*5.5)*.9);
 vec2 r=mat2(.82,.57,-.57,.82)*p;vec2 q=r*vec2(.42,1.5)+vec2(1.3,.4);float w=fb(q*1.2);float f=fb(q+vec2(w*1.1,w*.7));float a=smoothstep(.30,.62,f);vec3 k=mix(vec3(.86,.27,.20),vec3(1.12,.52,.27),smoothstep(.55,.85,f)*(.45+.55*side)+exp(-y*4.)*.5);c=mix(c,k,a*.88*smoothstep(.0,.06,y));float d2=smoothstep(.52,.8,fb(q*.8+7.));c=mix(c,vec3(.17,.16,.28),d2*.45);c*=.80;}
else{c=mix(vec3(.030,.045,.085),vec3(.0055,.010,.028),pow(y,.45));vec2 s=vec2(atan(v.z,v.x)*120.,asin(v.y)*140.);vec2 i=floor(s);float r=h(i+.5);vec2 o=fract(s)-.5-.6*(vec2(h(i+7.),h(i+13.))-.5);float mag=pow(h(i+3.),5.);c+=vec3(.85,.92,1.)*step(.88,r)*smoothstep(.13,.02,length(o))*(.05+.55*mag)*smoothstep(.02,.25,y);
 float f=fb(p*vec2(.7,1.1)+fb(p*1.3)*.8);c=mix(c,vec3(.035,.045,.07),smoothstep(.5,.8,f)*.6);vec3 mo=normalize(vec3(.42,.46,-.78));float k=dot(v,mo);c=mix(c,vec3(1.3,1.25,1.1)*(.8+.2*n(v.xy*90.)),smoothstep(.99972,.99980,k));c+=vec3(.10,.13,.19)*pow(max(k,0.),220.);}
if(v.y<0.)c=m<.5?vec3(.16,.17,.08):m<1.5?vec3(.05,.045,.04):vec3(.004,.005,.006);
gl_FragColor=vec4(c,1.);}`})});function Oo(i,e,t,n,s,r,a,o,l,c=5,u=0){let f=Math.cos(t),h=Math.sin(t),d=-h,p=f,v=0,m=0,g=n,_=[],M=s/c;for(let y=0;y<=c;y++){let T=y/c,w=r*(T<.12?.7+T*2.5:Math.pow(1-T,.75)*1.08)+6e-4,x=o.map((X,B)=>X+(l[B]-X)*T).map(X=>X*(.45+.55*Math.min(1,T*2.2))),b=yi([-Math.cos(g)*f*.6+f*.3,Math.sin(g)*.6+.65,-Math.cos(g)*h*.6+h*.3]),P=[e[0]+f*v,e[1]+m,e[2]+h*v],C=i.v([P[0]-d*w/2,P[1]+u*w,P[2]-p*w/2],b,x),F=i.v([P[0]+d*w/2,P[1]+u*w,P[2]+p*w/2],b,x);y&&i.i.push(_[0],_[1],C,C,_[1],F),_=[C,F],v+=Math.sin(g)*M,m+=Math.cos(g)*M,g+=a*M/s*(.4+1.6*T)}return[e[0]+f*v,e[1]+m,e[2]+h*v,g]}function av(i){let e=Qi(i),t=new ji;for(let n=0;n<520;n++){let s=e()*6.283,r=e()**.5*.1,a=Zn([.17+e()*.09,.235+e()*.06,.055],.8+e()*.5);Oo(t,[r*Math.cos(s),0,r*Math.sin(s)],s+(e()-.5)*.8,.05+e()*.42,.65+e()*.5,.0065+e()*.004,.6+e()*1.5,a,Zn([.42,.38,.16],.7+e()*.5),6)}for(let n=0;n<46;n++){let s=e()*6.283,r=e()*.07,a=.04+e()*.38,o=Oo(t,[r*Math.cos(s),0,r*Math.sin(s)],s,a,.95+e()*.38,.0035,.35+e()*.5,[.3,.3,.12],[.5,.42,.25],6),l=o[3],c=[Math.sin(l)*Math.cos(s),Math.cos(l),Math.sin(l)*Math.sin(s)],u=.13+e()*.07;for(let f=0;f<74;f++){let h=f/74,d=.024*Math.sin(Math.PI*Math.min(1,h*.92+.08))**.6+.003,p=e()*6.283,v=yi([c[1],-c[0],.01]),m=yi([c[1]*v[2]-c[2]*v[1],c[2]*v[0]-c[0]*v[2],c[0]*v[1]-c[1]*v[0]]),g=[0,1,2].map(C=>v[C]*Math.cos(p)+m[C]*Math.sin(p)),_=[0,1,2].map(C=>o[C]+c[C]*(h*u-.02)),M=_.map((C,F)=>C+g[F]*d+c[F]*d*1.3),y=.0011,T=Zn([.66,.5,.38],.75+e()*.5),w=yi([g[0]+c[0],g[1]+c[1]+.4,g[2]+c[2]]),x=t.v(_.map((C,F)=>C-c[F]*y*3),w,Zn(T,.7)),b=t.v(_.map((C,F)=>C+c[F]*y*3),w,Zn(T,.7)),P=t.v(M,w,T);t.i.push(x,b,P)}}return t.g()}function ov(i){let e=Qi(i),t=new ji;for(let n=0;n<64;n++){let s=n/64,r=n*2.399+(e()-.5)*.3,a=Zn([.13,.235,.075],.75+e()*.5);Oo(t,[.03*Math.cos(r),0,.03*Math.sin(r)],r,.12+.85*(1-s)*(.7+e()*.4),.5+e()*.22,.03+e()*.012,.25+e()*.5,a,Zn([.3,.4,.16],.9+e()*.2),6,.12)}return t.g()}function lv(i){let e=Qi(i),t=new ji;for(let n=0;n<900;n++){let s=e()*6.283,r=e()**.5*.15,a=Zn([.21,.27,.17],.75+e()*.5),o=Oo(t,[r*Math.cos(s),0,r*Math.sin(s)],s+(e()-.5),e()**.7*.95,.24+e()*.22,.004+e()*.003,-.35+e()*.3,Zn(a,.8),Zn([.36,.42,.32],.8+e()*.35),3);if(e()<.16){let l=Zn([.3,.22,.42],.8+e()*.5);for(let c=0;c<5;c++)Oo(t,[o[0],o[1]-.008+c*.011,o[2]],e()*6.28,.8,.013,.008,.2,l,l,1)}}return t.g()}function cv(i){let e=Qi(i),t=new ji,n=.4;for(let r=0;r<5200;r++){let a=1-2*e(),o=e()*6.283,l=Math.sqrt(1-a*a),c=[l*Math.cos(o),a,l*Math.sin(o)];if(c[1]<-.75)continue;let u=1+.05*Math.sin(c[0]*9+1)*Math.sin(c[2]*8)+.04*Math.sin(c[1]*11),f=n*u*(.9+.13*e()),h=[c[0]*f,.36+c[1]*f*.92,c[2]*f],d=yi([e()-.5+c[0]*.5,e()-.3,e()-.5+c[2]*.5]),p=yi([d[1]*c[2]-d[2]*c[1],d[2]*c[0]-d[0]*c[2],d[0]*c[1]-d[1]*c[0]]),v=.017+e()*.011,m=v*.36,g=(f/n-.86)/.2,_=Zn([.115+.1*e()*g,.2+.09*e(),.035],(.35+.85*Math.max(0,g))*(.8+.35*e())),M=yi([c[0]+(e()-.5)*.7,c[1]+.25+(e()-.5)*.7,c[2]+(e()-.5)*.7]),y=t.v(h,M,_),T=t.v(h.map((b,P)=>b+d[P]*v+p[P]*m),M,_),w=t.v(h.map((b,P)=>b+d[P]*v*2),M,Zn(_,1.15)),x=t.v(h.map((b,P)=>b+d[P]*v-p[P]*m),M,Zn(_,.9));t.i.push(y,T,w,y,w,x)}let s=14;for(let r=0;r<=s;r++)for(let a=0;a<=s*2;a++){let o=r/s*Math.PI,l=a/s*Math.PI,c=[Math.sin(o)*Math.cos(l),Math.cos(o),Math.sin(o)*Math.sin(l)],u=t.v([c[0]*n*.88,.36+c[1]*n*.8,c[2]*n*.88],c,[.02,.035,.008]);if(r&&a){let f=s*2+1;t.i.push(u-f-1,u-f,u,u-f-1,u,u-1)}}return t.g()}function uv(i){let e=Qi(i),t=new ji;for(let n=0;n<9;n++){let s=e()*6.283,r=e()*.07,a=Zn([.115+e()*.07,.165+e()*.05,.032],.8+e()*.5);Oo(t,[r*Math.cos(s),-.01,r*Math.sin(s)],e()*6.283,e()*.6,.045+e()*.05,.0045,.5+e(),a,Zn(a,1.6),2)}return t.g()}function hv(i,e,t,n,s,r,a,o){let l=yi([t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]]),c=(m,g)=>e.map((_,M)=>_+t[M]*m*s+l[M]*g*r),u=m=>yi([m[0]-a[0],(m[1]-a[1])*.8+.9,m[2]-a[2]]),f=c(0,-.5),h=c(0,.5),d=c(1,.5),p=c(1,-.5),v=i.v(f,u(f),o,0,0);i.v(h,u(h),o,1,0),i.v(d,u(d),o,1,1),i.v(p,u(p),o,0,1),i.i.push(v,v+1,v+2,v,v+2,v+3)}function _m(i,e,t,n,s,r,a=7){let o=[];for(let l=0;l<=a;l++){let c=l/a*6.283,u=[Math.cos(c),0,Math.sin(c)];o.push([i.v([e[0]+u[0]*n,e[1],e[2]+u[2]*n],u,r,.5,.02),i.v([t[0]+u[0]*s,t[1],t[2]+u[2]*s],u,r,.5,.02)]),l&&i.i.push(o[l-1][0],o[l][0],o[l][1],o[l-1][0],o[l][1],o[l-1][1])}}function ym(i){let e=Qi(i),t=new ji,n=new ji,s=11;_m(n,[0,0,0],[0,s*.97,0],.19,.02,[.12,.085,.06]);for(let r=1.1;r<s*.98;r+=.3+.018*(s-r)){let a=1-r/s,o=2.5*a**.8+.18,l=Math.round(6+o*3),c=e()*6.28;for(let u=0;u<l;u++){let f=c+u*6.283/l+(e()-.5)*.35,h=o*(.75+e()*.45),d=.15-.42*a+(e()-.5)*.2,p=yi([Math.cos(f),d,Math.sin(f)]),v=.62+e()*.5;for(let m of[-.35,.35])hv(t,[0,r,0],p,yi([Math.sin(f)*m,1,-Math.cos(f)*m]),h,h*.95,[0,r-1.2,0],[v,v,v*.95])}}return[t.g(),n.g()]}function td(i){let e=Qi(i),t=new ji,n=new ji,s=6.5+e()*2;_m(n,[0,0,0],[0,s*.55,0],.17,.09,[.17,.13,.1]);let r=[];for(let a=0;a<9;a++){let o=a*2.4+e(),l=a?1+e()*1:0;r.push([l*Math.cos(o),s*(.58+.32*e())+(a?0:.6),l*Math.sin(o),1.05+e()*.55]),_m(n,[0,s*(.3+.2*e()),0],r[a].slice(0,3),.055,.02,[.17,.13,.1],5)}for(let a of r)for(let o=0;o<64;o++){let l=1-2*e(),c=e()*6.283,u=Math.sqrt(1-l*l),f=[u*Math.cos(c),l,u*Math.sin(c)],h=.45+.55*e(),d=[0,1,2].map(v=>a[v]+f[v]*a[3]*h*.75),p=(.45+.65*h)*(.75+.4*e())*(.8+.25*l);hv(t,d,yi([f[0]+(e()-.5),f[1]+(e()-.5)*.8,f[2]+(e()-.5)]),yi([e()-.5,e()-.5,e()-.5]),.75+e()*.4,.75,[0,s*.62,0],[p,p,p*.9])}return[t.g(),n.g()]}var Qi,ji,yi,Zn,fv=un(()=>{Di();Qi=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},ji=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.i=[]}v(e,t,n,s=0,r=0){return this.p.push(...e),this.n.push(...t),this.c.push(...n),this.u.push(s,r),this.p.length/3-1}g(){let e=new xt;return e.setAttribute("position",new Xe(this.p,3)),e.setAttribute("normal",new Xe(this.n,3)),e.setAttribute("color",new Xe(this.c,3)),e.setAttribute("uv",new Xe(this.u,2)),e.setIndex(this.i),e}},yi=i=>{let e=Math.hypot(...i)||1;return i.map(t=>t/e)},Zn=(i,e)=>i.map(t=>t*e)});function Mm(i){let e=i.length/9|0,t=new Float32Array(e*3),n=new Float32Array(e*6);for(let c=0;c<e;c++)for(let u=0;u<3;u++){let f=i[c*9+u],h=i[c*9+3+u],d=i[c*9+6+u];n[c*6+u]=Math.min(f,h,d),n[c*6+3+u]=Math.max(f,h,d),t[c*3+u]=f+h+d}let s=new Uint32Array(e);for(let c=0;c<e;c++)s[c]=c;let r=new Float32Array(e*12+12),a=new Int32Array(e*4+4),o=1,l=[[0,0,e]];for(;l.length;){let[c,u,f]=l.pop(),h=[1e9,1e9,1e9],d=[-1e9,-1e9,-1e9],p=[1e9,1e9,1e9],v=[-1e9,-1e9,-1e9];for(let T=u;T<f;T++){let w=s[T];for(let x=0;x<3;x++)h[x]=Math.min(h[x],n[w*6+x]),d[x]=Math.max(d[x],n[w*6+3+x]),p[x]=Math.min(p[x],t[w*3+x]),v[x]=Math.max(v[x],t[w*3+x])}for(let T=0;T<3;T++)r[c*6+T]=h[T]-1e-4,r[c*6+3+T]=d[T]+1e-4;if(f-u<=5){a[c*2]=u,a[c*2+1]=f-u;continue}let m=[0,1,2].map(T=>v[T]-p[T]),g=m.indexOf(Math.max(...m)),_=(p[g]+v[g])/2,M=u,y=f-1;for(;M<=y;)if(t[s[M]*3+g]<_)M++;else{let T=s[M];s[M]=s[y],s[y]=T,y--}(M==u||M==f)&&(M=u+f>>1),a[c*2]=o,a[c*2+1]=0,l.push([o,u,M],[o+1,M,f]),o+=2}return(c,u,f=1e3)=>{let h=f,d=-1,p=[0],v=u.map(T=>1/(Math.abs(T)<1e-9?1e-9:T));for(;p.length;){let T=p.pop(),w=0,x=h;for(let C=0;C<3&&w<=x;C++){let F=(r[T*6+C]-c[C])*v[C],X=(r[T*6+3+C]-c[C])*v[C];w=Math.max(w,Math.min(F,X)),x=Math.min(x,Math.max(F,X))}if(w>x)continue;let b=a[T*2+1],P=a[T*2];if(!b){p.push(P,P+1);continue}for(let C=P;C<P+b;C++){let F=s[C]*9,X=i[F],B=i[F+1],q=i[F+2],K=i[F+3]-X,se=i[F+4]-B,J=i[F+5]-q,ue=i[F+6]-X,ee=i[F+7]-B,de=i[F+8]-q,Le=u[1]*de-u[2]*ee,ke=u[2]*ue-u[0]*de,nt=u[0]*ee-u[1]*ue,re=K*Le+se*ke+J*nt;if(Math.abs(re)<1e-10)continue;let Ie=1/re,Ye=c[0]-X,at=c[1]-B,Oe=c[2]-q,me=(Ye*Le+at*ke+Oe*nt)*Ie;if(me<0||me>1)continue;let ve=at*J-Oe*se,he=Oe*K-Ye*J,Te=Ye*se-at*K,N=(u[0]*ve+u[1]*he+u[2]*Te)*Ie;if(N<0||me+N>1)continue;let L=(ue*ve+ee*he+de*Te)*Ie;L>1e-4&&L<h&&(h=L,d=s[C])}}if(d<0)return null;let m=d*9,g=[0,1,2].map(T=>i[m+3+T]-i[m+T]),_=[0,1,2].map(T=>i[m+6+T]-i[m+T]),M=[g[1]*_[2]-g[2]*_[1],g[2]*_[0]-g[0]*_[2],g[0]*_[1]-g[1]*_[0]],y=Math.hypot(...M);return{t:h,n:M.map(T=>T/y)}}}var dv=un(()=>{});var mv,pv=un(()=>{mv=`struct U{cp:vec4f,cc:vec4f,sz:vec4u,k:vec4u,sun:vec4f,sc:vec4f,gr:vec4f,x:array<vec4f,5>};\r
struct Nd{lo:vec3f,l:u32,hi:vec3f,c:u32};struct In{r0:vec4f,r1:vec4f,r2:vec4f,m:vec4u};struct Tg{a:vec4f,b:vec4f,c:vec4f};struct Ta{d:array<u32,12>};struct Mt{c:vec4f,p:vec4f,e:vec4f,z:vec4f};struct Li{p:vec4f,c:vec4f,s:vec4f};\r
@group(0)@binding(0) var<uniform> u:U;@group(0)@binding(1) var<storage,read> N:array<Nd>;@group(0)@binding(2) var<storage,read> I:array<In>;@group(0)@binding(3) var<storage,read> G:array<Tg>;@group(0)@binding(4) var<storage,read> A:array<Ta>;@group(0)@binding(5) var<storage,read> M:array<Mt>;@group(0)@binding(6) var<storage,read> L:array<Li>;@group(0)@binding(7) var<storage,read_write> O:array<vec4f>;\r
@group(0)@binding(8) var tx:texture_2d_array<f32>;@group(0)@binding(9) var pl:texture_2d<f32>;@group(0)@binding(10) var ev:texture_2d<f32>;@group(0)@binding(11) var mk:texture_2d<f32>;@group(0)@binding(12) var sr:sampler;@group(0)@binding(13) var sm:sampler;@group(0)@binding(14) var lm:texture_2d<f32>;@group(0)@binding(15) var q0:texture_3d<f32>;@group(0)@binding(16) var q1:texture_3d<f32>;@group(0)@binding(17) var sc3:sampler;\r
var<private> rs:u32;fn rn()->f32{rs=rs*747796405u+2891336453u;let w=((rs>>((rs>>28u)+4u))^rs)*277803737u;return f32((w>>22u)^w)/4294967296.;}\r
struct Hit{t:f32,i:u32,k:u32,uv:vec2f};\r
const NO=0xffffffffu;\r
fn sl(nd:Nd,o:vec3f,iv:vec3f,t:f32)->bool{let a=(nd.lo-o)*iv;let b=(nd.hi-o)*iv;let mn=min(a,b);let mx=max(a,b);return max(max(mn.x,mn.y),max(mn.z,0.))<=min(min(mx.x,mx.y),min(mx.z,t));}\r
fn uvOf(i:u32,b:vec2f)->vec2f{let q=A[i];let a=vec2f(bitcast<f32>(q.d[3]),bitcast<f32>(q.d[4]));let c=vec2f(bitcast<f32>(q.d[5]),bitcast<f32>(q.d[6]));let d=vec2f(bitcast<f32>(q.d[7]),bitcast<f32>(q.d[8]));return a*(1.-b.x-b.y)+c*b.x+d*b.y;}\r
var<private> sh:array<u32,28>;var<private> s2:array<u32,36>;\r
// any: raio de sombra (ignora vidro e lampadas)\r
fn tr(o:vec3f,d:vec3f,tm:f32,any:bool)->Hit{let iv=1./select(d,vec3f(1e-9),abs(d)<vec3f(1e-9));var h=Hit(tm,NO,0u,vec2f(0.));var sp=1u;sh[0]=0u;\r
 loop{if(sp==0u){break;}sp--;let nd=N[sh[sp]];if(!sl(nd,o,iv,h.t)){continue;}\r
 if(nd.c==0u){if(sp<26u){let nl=N[nd.l];let nr=N[nd.l+1u];if(dot(nr.lo+nr.hi-nl.lo-nl.hi,d)>0.){sh[sp]=nd.l+1u;sh[sp+1u]=nd.l;}else{sh[sp]=nd.l;sh[sp+1u]=nd.l+1u;}sp+=2u;}continue;}\r
 for(var q=nd.l;q<nd.l+nd.c;q++){let n=I[q];let oo=vec3f(dot(n.r0.xyz,o)+n.r0.w,dot(n.r1.xyz,o)+n.r1.w,dot(n.r2.xyz,o)+n.r2.w);let dd=vec3f(dot(n.r0.xyz,d),dot(n.r1.xyz,d),dot(n.r2.xyz,d));let i2=1./select(dd,vec3f(1e-9),abs(dd)<vec3f(1e-9));var p2=1u;s2[0]=n.m.x;\r
  loop{if(p2==0u){break;}p2--;let nb=N[s2[p2]];if(!sl(nb,oo,i2,h.t)){continue;}\r
  if(nb.c==0u){if(p2<34u){let nl=N[nb.l];let nr=N[nb.l+1u];if(dot(nr.lo+nr.hi-nl.lo-nl.hi,dd)>0.){s2[p2]=nb.l+1u;s2[p2+1u]=nb.l;}else{s2[p2]=nb.l;s2[p2+1u]=nb.l+1u;}p2+=2u;}continue;}\r
  for(var i=nb.l;i<nb.l+nb.c;i++){let g=G[i];let e1=g.b.xyz;let e2=g.c.xyz;let p=cross(dd,e2);let det=dot(e1,p);if(abs(det)<1e-14){continue;}let iq=1./det;let v=oo-g.a.xyz;let uu=dot(v,p)*iq;if(uu<0.||uu>1.){continue;}let r=cross(v,e1);let vv=dot(dd,r)*iq;if(vv<0.||uu+vv>1.){continue;}let t=dot(e2,r)*iq;if(t<1e-4||t>=h.t){continue;}\r
   let ty=bitcast<u32>(g.b.w);if(any&&(ty==1u||ty==2u||ty==6u)){continue;}\r
   if(ty==3u){let w=uvOf(i,vec2f(uu,vv));let a=textureSampleLevel(tx,sr,w,i32(M[bitcast<u32>(g.a.w)].p.y),0.).a;if(a<.42){continue;}}\r
   h.t=t;h.i=i;h.k=q;h.uv=vec2f(uu,vv);if(any){return h;}}}}}\r
 return h;}\r
fn env(d:vec3f)->vec3f{return textureSampleLevel(ev,sm,vec2f(atan2(d.x,d.z)/6.2831853+.5,acos(clamp(d.y,-1.,1.))/3.14159265),0.).rgb;}\r
fn h21(p0:vec2f)->f32{var p=fract(p0*vec2f(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\r
fn ns(p:vec2f)->f32{let i=floor(p);var f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2f(1,0)),f.x),mix(h21(i+vec2f(0,1)),h21(i+1.),f.x),f.y);}\r
fn lin(c:vec3f)->vec3f{return pow(c,vec3f(2.2));}\r
fn onb(n:vec3f)->mat3x3f{let s=select(-1.,1.,n.z>=0.);let a=-1./(s+n.z);let b=n.x*n.y*a;return mat3x3f(vec3f(1.+s*n.x*n.x*a,s*b,-s*n.x),vec3f(b,s+n.y*n.y*a,-n.y),n);}\r
fn sph()->vec3f{let z=1.-2.*rn();let a=6.2831853*rn();let r=sqrt(max(0.,1.-z*z));return vec3f(r*cos(a),z,r*sin(a));}\r
struct Sf{p:vec3f,n:vec3f,g:vec3f,c:vec3f,r:f32,m:f32,ty:u32,e:vec3f,tl:f32,cc:f32,lu:vec2f,near:bool,bk:bool};\r
fn un(q:u32)->vec3f{return unpack4x8snorm(q).xyz;}\r
fn solo(q:vec2f)->vec3f{let a=ns(q*.7)*.5+ns(q*3.1)*.3+ns(q*11.)*.2;return mix(vec3f(.215,.125,.070),vec3f(.36,.235,.145),a)*(.86+.28*h21(floor(q*46.)));}\r
fn surf(h:Hit,o:vec3f,d:vec3f)->Sf{var s:Sf;let g=G[h.i];let a=A[h.i];let n=I[h.k];let mi=bitcast<u32>(g.a.w);let m=M[mi];let b=h.uv;let w=1.-b.x-b.y;s.p=o+d*h.t;s.ty=u32(m.p.w);\r
 let nm=mat3x3f(n.r0.xyz,n.r1.xyz,n.r2.xyz);s.g=normalize(nm*cross(g.b.xyz,g.c.xyz));var nn=normalize(nm*(un(a.d[0])*w+un(a.d[1])*b.x+un(a.d[2])*b.y));s.bk=dot(nn,d)>0.;if(dot(s.g,d)>0.){s.g=-s.g;}if(dot(nn,s.g)<0.){nn=-nn;}\r
 let casa=n.m.w==1u;var vc=vec3f(1.);s.lu=vec2f(0.);if(casa){s.lu=unpack2x16unorm(a.d[9])*w+unpack2x16unorm(a.d[10])*b.x+unpack2x16unorm(a.d[11])*b.y;if(min(a.d[9],min(a.d[10],a.d[11]))==0u){s.lu=vec2f(0.);}}else{vc=unpack4x8unorm(a.d[9]).rgb*w+unpack4x8unorm(a.d[10]).rgb*b.x+unpack4x8unorm(a.d[11]).rgb*b.y;}s.c=m.c.rgb*vc*unpack4x8unorm(n.m.z).rgb*2.;s.r=m.c.w;s.m=m.p.x;s.e=m.e.rgb;s.cc=m.e.w;s.near=m.z.x>.5;s.tl=0.;\r
 let gu=vec2f(s.p.x,s.p.z);\r
 if(s.ty==4u){var k=textureSampleLevel(mk,sm,vec2f((gu.x+13.)/42.,clamp((gu.y+21.)/36.,.002,.998)),0.).r;if(gu.x<-13.||gu.x>29.||gu.y<-21.){k=0.;}if(u.x[0].w>.5&&u.x[0].w<2.5){k*=u.x[2].w;}let mc=ns(gu*.35)*.6+ns(gu*1.3)*.4;let g1=gu/2.;let g2=vec2f(.8*gu.x-.6*gu.y,.6*gu.x+.8*gu.y)/2.7;\r
  var gr=mix(lin(textureSampleLevel(tx,sr,g1,2,0.).rgb),lin(textureSampleLevel(tx,sr,g2,2,0.).rgb),smoothstep(.35,.65,ns(gu*.8+7.)));gr*=mix(vec3f(.56,.56,.46),vec3f(1.,.84,.74),mc);let c1=gu/1.6;var cs=lin(textureSampleLevel(tx,sr,c1,0,0.).rgb)*mix(vec3f(.80,.78,.76),vec3f(1.08,1.05,1.),mc);\r
  s.c=mix(gr,cs,k);if(u.x[0].w>.5&&u.x[0].w<1.5&&u.x[1].w>0.){let cs_=/*CS*/vec4f(0.)/*CS*/;let q_=vec2f(gu.x,-gu.y);let dd=length(max(max(cs_.xy-q_,q_-cs_.zw),vec2f(0.)));let sa=(1.-smoothstep(1.2,4.6,dd+(ns(gu*.55)-.5)*3.2+(ns(gu*2.7)-.5)*1.1))*u.x[1].w;s.c=mix(s.c,solo(gu),sa);}let q=mix((textureSampleLevel(tx,sr,g1,3,0.).xy*2.-1.)*.8,textureSampleLevel(tx,sr,c1,1,0.).xy*2.-1.,k);nn=normalize(vec3f(q.x,1.,-q.y));s.r=.92;s.ty=0u;\r
 }\r
 else{let uv=uvOf(h.i,b);if(m.p.y>=0.){s.c*=lin(textureSampleLevel(tx,sr,uv,i32(m.p.y),0.).rgb);}\r
  if(m.p.z>=0.){let q=textureSampleLevel(tx,sr,uv,i32(m.p.z),0.).rgb;s.r=clamp(s.r*q.z,.05,1.);let u0=vec2f(bitcast<f32>(a.d[3]),bitcast<f32>(a.d[4]));let d1=vec2f(bitcast<f32>(a.d[5]),bitcast<f32>(a.d[6]))-u0;let d2=vec2f(bitcast<f32>(a.d[7]),bitcast<f32>(a.d[8]))-u0;let dt=d1.x*d2.y-d2.x*d1.y;\r
   if(abs(dt)>1e-12){let tg=(g.b.xyz*d2.y-g.c.xyz*d1.y)/dt;let bt=(g.c.xyz*d1.x-g.b.xyz*d2.x)/dt;let t1=normalize(tg-nn*dot(tg,nn));let b1=normalize(bt-nn*dot(bt,nn));let k=q.xy*2.-1.;nn=normalize(t1*k.x+b1*k.y+nn*sqrt(max(.05,1.-dot(k,k))));}}\r
  if(n.m.w==1u&&s.p.z>-1.512&&m.c.x>1.0&&m.c.y>.78&&m.c.y<.82&&m.c.z<.6){s.c*=vec3f(.61,.28,.136);}\r
  if(n.m.w==1u&&s.p.z<-1.40&&s.p.z>-1.47&&s.p.x<4.&&s.p.y>0.&&abs(s.g.z)>.9&&m.c.x>m.c.z*3.&&m.p.y>=0.){let bk=(s.p.x+.38*s.p.y-3.5476)/.1295;let bi=floor(bk);let bf=bk-bi;let bh=h21(vec2f(bi,3.7));let bu=vec2f(bf*.2+bh*3.,(s.p.y*1.07-s.p.x*.1)/1.8+bh*7.);let ed=min(bf,1.-bf)*.12;s.c=m.c.rgb*lin(textureSampleLevel(tx,sr,bu,4,0.).rgb)*(.72+.5*bh)*mix(.12,1.,smoothstep(.002,.006,ed));nn=s.g;let bv=(1.-smoothstep(.002,.009,ed))*.6*sign(bf-.5);nn=normalize(nn+vec3f(.935,.355,0.)*bv);}\r
  if(casa&&u.x[3].w>.5&&s.p.x>.02&&s.p.x<6.98&&s.p.z>-1.575&&s.p.z<-1.3&&s.p.y>.02&&abs(s.g.z)>.7&&m.z.y>.5){s.c*=.03;}\r
  if(s.ty==3u||(n.m.w==0u&&m.p.y<0.&&m.c.x!=1.)){s.tl=select(.35,.9,s.ty==3u);}}\r
 if(casa&&u.x[0].w>1.5&&u.x[0].w<2.5&&s.p.y>/*SZ*/0./*SZ*/+.09){let f=fract(s.p.y/1.25);let v=select(s.p.x,s.p.z,abs(s.g.x)>.6);let jn=min(min(f,1.-f)*1.25,min(fract(v/2.4),1.-fract(v/2.4))*2.4);s.c=vec3f(.36,.35,.335)*(.86+.10*ns(s.p.xy*1.1+s.p.zz*.8)+.10*ns(s.p.xy*4.7+s.p.zz*3.1)+.06*ns(s.p.xy*17.+s.p.zz*13.))*mix(.6,1.,smoothstep(.004,.016,jn+select(0.,1.,abs(s.g.y)>.6)));s.r=.85;s.m=0.;s.e=vec3f(0.);s.cc=0.;}\r
 if(m.z.z>.5){let fl=m.z.z;let hz=abs(s.g.y)>.6;var U=select(s.p.x,s.p.z,abs(s.g.x)>.6);var V=s.p.y;if(hz){U=s.p.x;V=s.p.z;}s.r=.9;s.m=0.;s.cc=0.;s.e=vec3f(0.);if(fl<3.5||fl>4.5){nn=s.g;}\r
  if(fl<1.5){let rw=floor(V/.2);let u1=U/.4+.5*(rw-2.*floor(rw*.5));let f=vec2f(fract(u1)*.4,fract(V/.2)*.2);let e=min(min(f.x,.4-f.x),min(f.y,.2-f.y));let hh=h21(vec2f(floor(u1),rw));let rib=.90+.10*smoothstep(.25,.5,abs(fract(f.y/.04)-.5));s.c=mix(vec3f(.40,.38,.35)*(.8+.3*ns(vec2f(U,V)*21.)),vec3f(.50,.205,.105)*(.78+.42*hh)*rib*(.88+.2*ns(vec2f(U,V)*13.)),smoothstep(.006,.010,e));}\r
  else if(fl<2.5){let a1=ns(vec2f(U*9.+V*5.,V*26.-U*11.));let a2=ns(vec2f(U*30.-V*17.,V*9.+U*8.)+31.);let pU=fract(U/1.22);let pV=fract(V/2.44);let j=min(min(pU,1.-pU)*1.22,min(pV,1.-pV)*2.44);s.c=vec3f(.56,.37,.185)*(.62+.42*a1+.32*a2)*(.93+.14*h21(vec2f(floor(U/1.22),floor(V/2.44))))*mix(.35,1.,smoothstep(.003,.009,j));}\r
  else if(fl<3.5){let j=fract(V/.6);let jn=min(j,1.-j)*.6;s.c=vec3f(.40,.39,.37)*(.80+.16*ns(vec2f(U,V)*1.3)+.12*ns(vec2f(U,V)*6.)+.08*ns(vec2f(U,V)*31.))*mix(.8,1.,smoothstep(.002,.012,jn+select(0.,1.,hz)));}\r
  else if(fl<4.5){let w=ns(vec2f(U,V)*.6);if(s.p.y>/*SZ*/0./*SZ*/-.03){s.c=solo(s.p.xz+s.p.y*vec2f(.6,.4))*mix(.8,1.12,ns(s.p.xz*2.3+s.p.y));}else{s.c=solo(vec2f(U,V*1.7))*mix(1.,.62,smoothstep(.2,2.4,-s.p.y+w))*(.82+.36*ns(vec2f(U*.7,V*8.+w*3.)));}let q9=s.p.xz*7.+s.p.y*5.;nn=normalize(nn+vec3f(ns(q9)-.5,ns(q9+7.)-.5,ns(q9+13.)-.5)*.75);}\r
  else if(fl<5.5){let k=h21(floor(vec2f(s.p.x*3.1,s.p.z*3.1)));let gg=ns(vec2f((U+s.p.y*.0)*34.,V*3.))*.5+ns(vec2f(U*4.,V*40.))*.5;s.c=vec3f(.66,.45,.235)*(.74+.30*gg+.16*k);s.r=.75;}\r
  else{s.c=vec3f(.47,.455,.43)*(.84+.14*ns(vec2f(U,V)*1.1)+.12*ns(vec2f(U,V)*5.)+.06*ns(vec2f(U,V)*27.));}}\r
 if(dot(nn,-d)<.02){nn=normalize(nn-d*(.03-min(0.,dot(nn,-d))*1.02));}\r
 s.n=nn;s.c=min(s.c,vec3f(.92));return s;}\r
fn D(nh:f32,a:f32)->f32{let a2=a*a;let k=nh*nh*(a2-1.)+1.;return a2/(3.14159*k*k);}\r
fn V1(nx:f32,a:f32)->f32{let k=a*.5;return 1./(nx*(1.-k)+k);}\r
fn fr(f0:vec3f,c:f32)->vec3f{return f0+(1.-f0)*pow(clamp(1.-c,0.,1.),5.);}\r
fn brdf(s:Sf,v:vec3f,l:vec3f)->vec3f{let nl=dot(s.n,l);if(nl<=0.){if(s.tl>0.){return s.c*vec3f(1.05,1.1,.6)*s.tl*.3183*(-nl);}return vec3f(0.);}let h=normalize(v+l);let nv=max(dot(s.n,v),.01);let a=max(s.r*s.r,.003);let f0=mix(vec3f(.04),s.c,s.m);let F=fr(f0,max(dot(v,h),0.));let sp=F*D(max(dot(s.n,h),0.),a)*V1(nl,a)*V1(nv,a)*.25;return (s.c*(1.-s.m)*(1.-F)*.3183+sp)*nl;}\r
fn direct(s:Sf,v:vec3f)->vec3f{var r=vec3f(0.);let p=s.p+s.g*.002;\r
 if(u.sc.x+u.sc.y>0.){let l=normalize(u.sun.xyz+sph()*u.sun.w);let f=brdf(s,v,l);if(f.x+f.y+f.z>0.){let q=select(s.p-s.g*.003,p,dot(l,s.g)>0.);let livre=tr(q,l,300.,true).i==NO;if(livre||s.ty==3u){r+=f*u.sc.rgb*3.14159*select(.5,1.,livre);}}}\r
 var ws=0.;var ch=0u;let nL=u.k.z;for(var i=0u;i<nL;i++){let q=L[i].p.xyz-s.p;let d2=max(dot(q,q),.01);let d=q/sqrt(d2);var k=L[i].c.w/d2;if(L[i].s.x>.5){k*=pow(max(d.y,0.),1.3);}k*=max(dot(d,s.n),0.)+s.tl*.3+.02*step(0.,dot(d,s.g));if(k<=0.){continue;}ws+=k;if(rn()*ws<k){ch=i;}}\r
 if(ws>0.){let li=L[ch];let q0=li.p.xyz-s.p;let e2=max(dot(q0,q0),.01);let e=q0/sqrt(e2);var k0=li.c.w/e2;if(li.s.x>.5){k0*=pow(max(e.y,0.),1.3);}k0*=max(dot(e,s.n),0.)+s.tl*.3+.02*step(0.,dot(e,s.g));\r
  let q=li.p.xyz+sph()*li.p.w-s.p;let d2=max(dot(q,q),.01);let ds=sqrt(d2);let d=q/ds;var k=li.c.w/d2;if(li.s.x>.5){k*=pow(max(d.y,0.),1.3);}let f=brdf(s,v,d);if(k>0.&&f.x+f.y+f.z>0.){let o=select(s.p-s.g*.003,p,dot(d,s.g)>0.);if(tr(o,d,ds-.06,true).i==NO){r+=f*li.c.rgb*k*ws/k0;}}}\r
 return r;}\r
fn fz(x:f32)->f32{return select(/*FR*/99.,99./*FR*/,x>/*FX*/999./*FX*/);}\r
fn sec(o:vec3f,d:vec3f)->vec4f{let a=fz(-99.);let b=fz(9999.);var t=(b-o.z)/d.z;var q=o+d*t;if(d.z>=0.){return vec4f(0.);}if(q.x<=/*FX*/999./*FX*/){let t2=(a-o.z)/d.z;let tx_=select(1e9,(/*FX*/999./*FX*/-o.x)/d.x,d.x>0.);t=min(t2,max(tx_,t));q=o+d*t;}return vec4f(q,1.);}\r
fn terra(q:vec3f)->vec3f{let y=-q.y;let w=ns(q.xy*vec2f(.5,1.3))*.5;let l=ns(vec2f(q.x*.8+q.z,y*7.+w*3.));var c=mix(vec3f(.115,.075,.05),vec3f(.055,.038,.03),smoothstep(.1,2.6,y+w));c*=.7+.55*l;let g=ns(q.xy*9.+q.z);c=mix(c,vec3f(.17,.15,.13),smoothstep(.80,.90,g)*.22);return c*(.75+.5*h21(floor(q.xy*70.)));}\r
struct Px{c:vec3f,a:vec3f,n:vec3f,z:f32,b:f32};\r
fn cache(s:Sf)->vec3f{let N=s.n;let op=u.x[3].rgb*(.62+.38*N.y);var E=op;let pc=(s.p+s.g*.17-u.x[4].xyz)/u.x[4].w;let gn=vec3f(textureDimensions(q0));let ed=min(pc,gn-1.-pc);let ins=smoothstep(-1.,1.,min(ed.x,min(ed.y,ed.z)));\r
 if(s.lu.x>0.){return textureSampleLevel(lm,sc3,s.lu,0.).rgb+u.x[3].rgb*.02;}if(s.ty==3u){return op*1.6;}\r
 if(ins>0.){let w=(pc+.5)/gn;let a=textureSampleLevel(q0,sc3,w,0.).rgb;let b=textureSampleLevel(q1,sc3,w,0.).xyz;E=mix(op,a*max(1.+.6667*dot(b,N),.06),ins);}return E;}\r
fn sol(s:Sf)->vec3f{if(u.sc.x+u.sc.y<=0.){return vec3f(0.);}let l=normalize(u.sun.xyz+sph()*u.sun.w);let nl=dot(s.n,l);if(nl<=0.){return vec3f(0.);}if(tr(s.p+s.g*.002,l,300.,true).i!=NO){return vec3f(0.);}return s.c*(1.-s.m)*u.sc.rgb*nl;}\r
fn path(o0:vec3f,d0:vec3f,px:vec2f)->Px{var o=o0;var d=d0;var th=vec3f(1.);var r=Px(vec3f(0.),vec3f(1.),vec3f(0.),0.,0.);var prim=true;var see=true;var first=true;var gl=0u;var b=0u;var dist=0.;let modo=u.x[0].w;\r
 if(modo>2.5){let e=sec(o,d);if(e.w>.5){let b=/*SB*/vec4f(0.)/*SB*/;if(e.y</*SZ*/0./*SZ*/&&!(e.x>b.x&&e.x<b.y&&e.y>b.z&&e.y<b.w)){r.c=terra(e.xyz)*u.x[1].w;r.a=vec3f(1.);r.n=vec3f(0.,0.,1.);r.z=length(e.xyz-o);r.b=1.;return r;}dist=length(e.xyz-o);o=e.xyz+d*.0005;}}\r
 for(var it=0u;it<20u;it++){let h=tr(o,d,2000.,false);\r
  if(h.i==NO){if(prim){let q=vec2i(clamp(px,vec2f(0.),vec2f(u.sz.xy)-1.));r.c+=th*textureLoad(pl,q,0).rgb;if(first){r.b=1.;}}else{let ce=env(d);r.c+=th*min(select(mix(vec3f(dot(ce,vec3f(.3,.5,.2))),ce,.6)*u.sc.w,ce,see),select(vec3f(2.2),vec3f(12.),see));}break;}\r
  let s=surf(h,o,d);dist+=h.t;\r
  if(modo>2.5&&prim&&it==0u&&I[h.k].m.w==1u&&h.t<.45&&s.ty!=1u&&dot(cross(G[h.i].b.xyz,G[h.i].c.xyz),vec3f(1.))!=0.&&s.bk){r.c=vec3f(.012,.012,.014);r.a=vec3f(1.);r.n=vec3f(0.,0.,1.);r.z=dist;r.b=1.;break;}\r
  if(modo>1.5&&modo<2.5&&prim&&I[h.k].m.w==1u&&s.p.z>.1&&s.p.y</*SZ*/0./*SZ*/+.32){o=s.p+d*.002;continue;}\r
  if(prim&&s.near&&u.cc.z>.5&&dist<1.15){o=s.p+d*.002;continue;}\r
  if(s.ty==2u){if(see){r.c+=th*s.c;}if(first){r.z=dist;r.b=1.;}break;}\r
  if(s.ty==1u){gl++;if(gl>9u){break;}let c=abs(dot(s.g,d));let F=min((.04+.96*pow(1.-c,5.))*1.75,1.);var x=rn();if(gl<=2u&&prim){x=fract(h21(floor(px)+f32(gl)*17.3)+u.cc.w*select(.7548777,.6180340,gl==1u));}if(x<F){d=reflect(d,normalize(s.g+vec3f(sin(s.p.y*1.7+s.p.x),0.,sin(s.p.x*2.1))*.0025));o=s.p+s.g*.002;prim=false;}else{th*=vec3f(.94,.955,.95);o=s.p+d*.003;}continue;}\r
  let v=-d;if(first){first=false;r.a=max(s.c,vec3f(.03));r.n=s.n;r.z=dist;}\r
  if(!see||b>=u.k.w){var c=s.c*cache(s)*(1.-.8*s.m)+sol(s);if(see){c+=s.e;}r.c+=min(th*c,vec3f(8.));break;}\r
  r.c+=th*s.e;let li=th*direct(s,v);r.c+=select(min(li,vec3f(8.)),li,prim);prim=false;b++;\r
  if(s.cc>0.){let F=.04+.96*pow(1.-max(dot(s.g,v),0.),5.);if(rn()<F){d=reflect(d,s.g);o=s.p+s.g*.002;see=true;continue;}}\r
  let f0=mix(vec3f(.04),s.c,s.m);let F=fr(f0,max(dot(s.n,v),0.));let fs=max(F.x,max(F.y,F.z));let ds=max(s.c.x,max(s.c.y,s.c.z))*(1.-s.m);let ps=clamp(fs/(fs+ds+1e-4),.08,.95);let O_=onb(s.n);\r
  if(rn()<ps){let a=max(s.r*s.r,.003);let x=rn();let ct=sqrt((1.-x)/(1.+(a*a-1.)*x));let st=sqrt(max(0.,1.-ct*ct));let ph=6.2831853*rn();let hv=O_*vec3f(st*cos(ph),st*sin(ph),ct);let l=reflect(d,hv);let nl=dot(s.n,l);if(nl<=0.||dot(l,s.g)<=0.){break;}let nv=max(dot(s.n,v),.01);let vh=max(dot(v,hv),0.);th*=fr(f0,vh)*(V1(nl,a)*V1(nv,a)*.25)*4.*vh*nl/max(ct,.01)/ps;d=l;see=s.r<.3;o=s.p+s.g*.002;}\r
  else{see=false;let ph=6.2831853*rn();let x=rn();let l=O_*vec3f(sqrt(x)*cos(ph),sqrt(x)*sin(ph),sqrt(1.-x));if(s.tl>0.&&rn()<.3){d=-l;th*=s.c*vec3f(1.05,1.1,.6)*(s.tl/.3)/(1.-ps);o=s.p-s.g*.003;}else{if(dot(l,s.g)<=0.){break;}th*=s.c*(1.-s.m)*(1.-F)/(1.-ps)/select(1.,.7,s.tl>0.);d=l;o=s.p+s.g*.002;}}\r
  th=min(th,vec3f(6.));}\r
 return r;}\r
fn tent()->f32{let r=2.*rn();return select(1.-sqrt(2.-r),sqrt(r)-1.,r<1.);}\r
@compute @workgroup_size(8,8) fn main(@builtin(global_invocation_id) g:vec3u){if(g.x>=u.sz.x||g.y>=u.sz.w){return;}let y=g.y+u.sz.z;rs=(g.x*1973u+y*9277u*4099u)^(u.k.y*26699u);_=rn();_=rn();var a=vec4f(0.);var b=vec4f(0.);var c=vec4f(0.);\r
 for(var s=0u;s<u.k.x;s++){let p=vec2f(f32(g.x)+.5+tent()*.8,f32(y)+.5+tent()*.8);let d=normalize(u.x[2].xyz+u.x[0].xyz*(p.x-u.cc.x)/u.cp.w-u.x[1].xyz*(p.y-u.cc.y)/u.cp.w);let r=path(u.cp.xyz,d,p);var q=r.c;if(!(q.x+q.y+q.z<1e6)){q=vec3f(0.);}q=min(q,vec3f(60.));let lu=dot(q/max(r.a,vec3f(.02)),vec3f(.3,.5,.2));a+=vec4f(q,lu*lu);b+=vec4f(r.a,r.b);c+=vec4f(r.n,r.z);}\r
 let k=(y*u.sz.x+g.x)*3u;O[k]+=a;O[k+1u]+=b;O[k+2u]+=c;}\r
`});var xv,gv=un(()=>{xv=`struct U{w:u32,h:u32,passo:u32,n:f32,modo:u32,forca:f32,a:u32,b:u32};
@group(0)@binding(0) var<uniform> u:U;@group(0)@binding(1) var<storage,read> O:array<vec4f>;@group(0)@binding(2) var<storage,read> S:array<vec4f>;@group(0)@binding(3) var<storage,read_write> R:array<vec4f>;
fn lu(c:vec3f)->f32{return dot(c,vec3f(.3,.5,.2));}
fn alb(k:u32)->vec3f{return max(O[k*3u+1u].rgb/u.n,vec3f(.02));}
@compute @workgroup_size(8,8) fn main(@builtin(global_invocation_id) g:vec3u){if(g.x>=u.w||g.y>=u.h){return;}let k=g.y*u.w+g.x;let P=vec2i(g.xy);let lim=vec2i(i32(u.w)-1,i32(u.h)-1);
 let bg=O[k*3u+1u].w/u.n;
 if(u.modo==0u){ // separa cor da superficie, estima o ruido e corta pontos isolados
  let c=O[k*3u].rgb/u.n/alb(k);var m1=0.;var m2=0.;var mx=0.;var s2=0.;for(var j=-1;j<=1;j++){for(var i=-1;i<=1;i++){let q=clamp(P+vec2i(i,j),vec2i(0),lim);let t=u32(q.y)*u.w+u32(q.x);let l=lu(O[t*3u].rgb/u.n/alb(t));m1+=l;m2+=l*l;if(i!=0||j!=0){if(l>mx){s2=mx;mx=l;}else if(l>s2){s2=l;}}}}
  let l=lu(c);var e=c;if(bg<.02&&l>s2*1.4+.01){e=c*(s2*1.4+.01)/l;}
  let vt=max(O[k*3u].w/u.n-l*l,0.)/max(u.n-1.,1.);let vs=max(m2/9.-m1*m1/81.,0.);R[k]=vec4f(e,select(vt,max(vt,vs),u.n<6.));return;}
 if(u.modo==2u){let c=S[k].rgb*alb(k);R[k]=vec4f(c,1.);return;}
 let c0=S[k];if(bg>.02){R[k]=c0;return;}
 let N0=O[k*3u+2u]/u.n;let nl=length(N0.xyz);let n0=N0.xyz/max(nl,1e-4);let l0=lu(c0.rgb);let a0=alb(k);
 var vb=0.;var vw=0.;for(var j=-1;j<=1;j++){for(var i=-1;i<=1;i++){let q=clamp(P+vec2i(i,j),vec2i(0),lim);let w=f32((2-abs(i))*(2-abs(j)));vb+=w*S[u32(q.y)*u.w+u32(q.x)].w;vw+=w;}}
 let sd=sqrt(vb/vw)*u.forca+.004*l0+1e-4;
 var K=array<f32,3>(.375,.25,.0625);var s=c0.rgb*.1406;var sv=c0.w*.1406*.1406;var W=.1406;let st=i32(u.passo);
 // inclinacao da profundidade
 let zx=O[(g.y*u.w+min(g.x+1u,u.w-1u))*3u+2u].w/u.n-N0.w;let zy=O[(min(g.y+1u,u.h-1u)*u.w+g.x)*3u+2u].w/u.n-N0.w;let gz=min(abs(zx)+abs(zy),N0.w*.05);
 for(var j=-2;j<=2;j++){for(var i=-2;i<=2;i++){if(i==0&&j==0){continue;}let q=P+vec2i(i,j)*st;if(q.x<0||q.y<0||q.x>lim.x||q.y>lim.y){continue;}let t=u32(q.y)*u.w+u32(q.x);if(O[t*3u+1u].w/u.n>.02){continue;}let N1=O[t*3u+2u]/u.n;let c=S[t];
  let da=alb(t)-a0;var w=K[abs(i)]*K[abs(j)];w*=pow(max(dot(n0,N1.xyz/max(length(N1.xyz),1e-4)),0.),48.);w*=exp(-abs(N1.w-N0.w)/(gz*f32(st)*length(vec2f(vec2i(i,j)))*1.2+N0.w*.004));w*=exp(-abs(lu(c.rgb)-l0)/sd);
  s+=c.rgb*w;sv+=c.w*w*w;W+=w;}}
 R[k]=vec4f(s/W,sv/(W*W));}
`});function vv(i,e,t){let n=new Float32Array(e*3);for(let h=0;h<e;h++)for(let d=0;d<3;d++)n[h*3+d]=(i[h*6+d]+i[h*6+3+d])/2;let s=new Uint32Array(e).map((h,d)=>d),r=new Float32Array(Math.max(2,e*2)*8),a=new Uint32Array(r.buffer),o=1,l=[[0,0,e]],c=12,u=new Uint32Array(c),f=new Float32Array(c*6);for(;l.length;){let[h,d,p]=l.pop(),v=[1e9,1e9,1e9],m=[-1e9,-1e9,-1e9],g=[1e9,1e9,1e9],_=[-1e9,-1e9,-1e9];for(let b=d;b<p;b++){let P=s[b];for(let C=0;C<3;C++){let F=i[P*6+C],X=i[P*6+3+C],B=n[P*3+C];F<v[C]&&(v[C]=F),X>m[C]&&(m[C]=X),B<g[C]&&(g[C]=B),B>_[C]&&(_[C]=B)}}for(let b=0;b<3;b++)r[h*8+b]=v[b]-1e-5,r[h*8+4+b]=m[b]+1e-5;let M=p-d,y=1e30,T=-1,w=0;if(M>t)for(let b=0;b<3;b++){let P=_[b]-g[b];if(P<1e-7)continue;u.fill(0);for(let B=0;B<c;B++)f.fill(1e9,B*6,B*6+3),f.fill(-1e9,B*6+3,B*6+6);for(let B=d;B<p;B++){let q=s[B],K=Math.min(c-1,(n[q*3+b]-g[b])/P*c|0);u[K]++;for(let se=0;se<3;se++){let J=K*6+se,ue=i[q*6+se],ee=i[q*6+3+se];ue<f[J]&&(f[J]=ue),ee>f[J+3]&&(f[J+3]=ee)}}let C=B=>{let q=new Float64Array(c),K=[1e9,1e9,1e9],se=[-1e9,-1e9,-1e9],J=0;for(let ue=0;ue<c;ue++){let ee=B?c-1-ue:ue;J+=u[ee];for(let nt=0;nt<3;nt++)K[nt]=Math.min(K[nt],f[ee*6+nt]),se[nt]=Math.max(se[nt],f[ee*6+3+nt]);let de=se[0]-K[0],Le=se[1]-K[1],ke=se[2]-K[2];q[ee]=J?J*(de*Le+Le*ke+ke*de):0}return q},F=C(0),X=C(1);for(let B=0;B<c-1;B++){let q=F[B]+X[B+1];q<y&&q>0&&(y=q,T=b,w=B)}}let x=-1;if(T>=0){let b=_[T]-g[T],P=d,C=p-1;for(;P<=C;){let F=s[P];Math.min(c-1,(n[F*3+T]-g[T])/b*c|0)<=w?P++:(s[P]=s[C],s[C]=F,C--)}x=P,(x==d||x==p)&&(x=d+p>>1)}else M>t&&(x=d+p>>1);if(x<0)a[h*8+3]=d,a[h*8+7]=M;else{let b=o;o+=2,a[h*8+3]=b,a[h*8+7]=0,l.push([b,d,x],[b+1,x,p])}}return{nodes:r.slice(0,o*8),idx:s,nn:o}}function _v(i){let{S:e,cam:t,R:n,K:s}=i,r=s.terreno,[a,o,l,c]=r.b,u=me=>{let ve=String(me);return ve.includes(".")?ve:ve+"."},f=mv.replace("(gu.x+13.)/42.,clamp((gu.y+21.)/36.,",`(gu.x-(${u(a)}))/${u(l-a)},clamp((gu.y+${u(c)})/${u(c-o)},`).replace("gu.x<-13.||gu.x>29.||gu.y<-21.",`gu.x<${u(a)}||gu.x>${u(l)}||gu.y<-${u(c)}`).replace("/*FR*/99.,99./*FR*/",`${u(s.frente[0])},${u(s.frente[1]??s.frente[0])}`).replaceAll("/*FX*/999./*FX*/",u(s.frente[2]??999)).replace("/*SB*/vec4f(0.)/*SB*/",`vec4f(${(s.secao||[0,0,0,0]).map(u)})`).replaceAll("/*SZ*/0./*SZ*/",u(r.z)).replace("/*CS*/vec4f(0.)/*CS*/",`vec4f(${r.casa.map(u)})`),h=null,d=null,p=0,v=new Map,m=[],g=[],_=new Map,M=me=>me?(_.has(me)||(_.set(me,g.length),g.push(me.image)),_.get(me)):-1;for(let me of[i.TX.cascalho[0],i.TX.cascalho[1],i.TX.relva[0],i.TX.relva[1],i.TX.madeira[0]])M(me);let y=me=>{for(let ve in i.mats)if(i.mats[ve]===me)return ve;return""},T=(me,ve)=>{let he=me.uuid+(me.vertexColors?"v":"");if(v.has(he))return v.get(he);let Te=m.length;return v.set(he,Te),M(me.map),M(me.normalMap),m.push({m:me,nm:ve,t:me.type=="ShaderMaterial"?1:me.type=="MeshBasicMaterial"?2:ve=="chao"?4:ve=="metalluz"?6:me.alphaTest>0?3:0}),Te};function w(){let me=new Float32Array(m.length*16);return m.forEach(({m:ve,nm:he,t:Te},N)=>{let L=i.st,z=[0,0,0];ve.emissive&&ve.emissiveIntensity>0&&ve.emissive.r>0&&(z=[ve.emissive.r,ve.emissive.g,ve.emissive.b].map(k=>k*ve.emissiveIntensity)),me.set([...Te==1?ve.userData.cor||[1,1,1]:[ve.color.r,ve.color.g,ve.color.b],he=="folha"&&s.chale?.55:ve.roughness??1,ve.metalness||0,M(ve.map),M(ve.normalMap),Te,...z,ve.clearcoat||0,(s.perto?s.perto.test(he):/^porta(_f)?$/.test(he)||he=="metal_f")?1:0,s.chale&&/^(reboco|branco|piso|porta|madeirapreta|carvalho|forro)$/.test(he)?1:0,{o_bloco:1,o_osb:2,o_conc:3,o_terra:4,o_pinus:5,o_massa:6}[he]||0,0],N*16)}),me}let x=[],b=[],P=[],C=0;function F(me,ve){let he=0;for(let{g:ae}of me)he+=ae.index.count/3;let Te=new Float32Array(he*9),N=new Uint32Array(he),L=new Uint16Array(he),z=0;me.forEach(({g:ae},ye)=>{let D=ae.attributes.position.array,We=ae.index.array,we=We.length/3;for(let Ue=0;Ue<we;Ue++,z++){for(let fe=0;fe<3;fe++){let Ke=We[Ue*3+fe]*3;Te[z*9+fe*3]=D[Ke],Te[z*9+fe*3+1]=D[Ke+1],Te[z*9+fe*3+2]=D[Ke+2]}N[z]=Ue,L[z]=ye}});let k=new Float32Array(he*6);for(let ae=0;ae<he;ae++)for(let ye=0;ye<3;ye++){let D=Te[ae*9+ye],We=Te[ae*9+3+ye],we=Te[ae*9+6+ye];k[ae*6+ye]=Math.min(D,We,we),k[ae*6+3+ye]=Math.max(D,We,we)}let Z=vv(k,he,4),W=new Float32Array(he*12),te=new Uint32Array(W.buffer),Q=new Float32Array(he*12),ne=new Uint32Array(Q.buffer);for(let ae=0;ae<he;ae++){let ye=Z.idx[ae],{g:D,mi:We}=me[L[ye]],we=ae*12,Ue=ye*9;for(let A=0;A<3;A++)W[we+A]=Te[Ue+A],W[we+4+A]=Te[Ue+3+A]-Te[Ue+A],W[we+8+A]=Te[Ue+6+A]-Te[Ue+A];te[we+3]=We,te[we+7]=m[We].t;let fe=D.attributes.normal,Ke=D.attributes.uv,Be=D.attributes.color,Ee=D.attributes.lmuv;for(let A=0;A<3;A++){let S=D.index.array[N[ye]*3+A];ne[we+A]=Qw(fe.getX(S),fe.getY(S),fe.getZ(S)),Ke&&(Q[we+3+A*2]=Ke.getX(S),Q[we+4+A*2]=Ke.getY(S)),ne[we+9+A]=ve?Ee?(Ee.array[S*2]|Ee.array[S*2+1]<<16)>>>0:0:Be?eT(Be.getX(S),Be.getY(S),Be.getZ(S)):16777215}}return x.push({nodes:Z.nodes,off:C,n:he,casa:ve,box:[...Z.nodes.slice(0,3),...Z.nodes.slice(4,7)]}),b.push(W),P.push(Q),C+=he,x.length-1}let X=new Map,B=null,q={},K=null;async function se(me){let ve=window.__camada||{},he=ve.betao?"b":!!i.st.cut;if(q[he]===void 0){me("Lendo a casa"),await nd();let Te=[];for(let N of he?[i.house]:[i.house,i.facade])for(let L of N.children){let z=L.material.type=="ShaderMaterial"?"vidro":y(L.material);if(he=="b"&&!/^(reboco|pinho|estuque|forro|piso|deck|cimento|tijolo|tijolop|pedraparede|cedro|cedro_f|cedrom|telha|ripapreta|madeirapreta|beiral|laje|terra|betao|concreto|viga|branco|teca|revest|forrocedro|gesso)$/.test(z))continue;let k=L.geometry;if(he=="b"){let Z=k.attributes.position.array,W=k.index.array,te=[],Q=r.z+.32;for(let ne=0;ne<W.length;ne+=3){let ae=!0;for(let ye=0;ye<3;ye++){let D=W[ne+ye]*3;(Z[D+1]>Q||Z[D+2]<(s.chale?-1.45:.1)&&!(s.chale&&Z[D]<-.12))&&(ae=!1)}ae||te.push(W[ne],W[ne+1],W[ne+2])}if(!te.length)continue;k=new xt;for(let ne in L.geometry.attributes)k.setAttribute(ne,L.geometry.attributes[ne]);k.setIndex(te)}Te.push({g:k,mi:T(L.material,z)})}q[he]=F(Te,!0);for(let N of i.folhas.children){let L=N.children.filter(z=>z.visible);L.length&&he!="b"&&(q["p"+N.id+he]=F(L.map(z=>({g:z.geometry,mi:T(z.material,z.material.type=="ShaderMaterial"?"vidro":y(z.material))})),!0))}d=null}if(!B){me("Lendo o jardim"),await nd(),B=[];let Te=(z,k)=>{let Z=X.get(z.geometry);Z===void 0&&(Z=F([{g:z.geometry,mi:T(z.material,"x")}],!1),X.set(z.geometry,Z));let W=bm(3);for(let te=0;te<z.count;te++){let Q=new dt;z.getMatrixAt(te,Q);let ne=k?1+(W()-.5)*k:1;B.push([Z,Q.elements,[ne,ne,ne]])}};for(let z of i.out.children)z.isInstancedMesh?Te(z,.15):(z.material===i.mats.chao||z.userData.chapa)&&(z.updateMatrixWorld(),B.push([F([{g:z.geometry,mi:T(z.material,z.userData.chapa||"chao")}],!1),z.matrixWorld.elements,[1,1,1],1]));for(let z of i.bed.children)Te(z,.25);Te(i.lawn,.35);let N=m.length;m.push({m:{color:{r:1,g:1,b:1},roughness:.82},nm:"seixo",t:0});let L=bm(11);K=[];for(let z=0;z<6;z++){let k=new qr(1,1),Z=k.attributes.position,W=[L()*9,L()*9,L()*9],te=[1,.55+L()*.25,.68+L()*.3];for(let D=0;D<Z.count;D++){let We=Z.getX(D),we=Z.getY(D),Ue=Z.getZ(D),fe=1+.16*Math.sin(We*2.3+W[0])*Math.cos(Ue*2.1+W[1])+.1*Math.sin(we*3.7+W[2]+We*2);Z.setXYZ(D,We*fe*te[0],we*fe*te[1],Ue*fe*te[2])}let Q=new Map,ne=[],ae=[];for(let D=0;D<Z.count;D++){let We=[Z.getX(D),Z.getY(D),Z.getZ(D)].map(we=>Math.round(we*1e4)).join();Q.has(We)||(Q.set(We,ae.length/3),ae.push(Z.getX(D),Z.getY(D),Z.getZ(D))),ne.push(Q.get(We))}let ye=new xt;ye.setAttribute("position",new Xe(ae,3)),ye.setIndex(ne),ye.computeVertexNormals(),K.push(F([{g:ye,mi:N}],!1))}{let z=new li(l-a,c-o);z.rotateX(-Math.PI/2),z.translate((a+l)/2,r.z,-(o+c)/2),q.lote=F([{g:z,mi:T(i.mats.chao,"chao")}],!1)}d=null}if(ve.obra&&q["o_"+ve.obra]===void 0){let Te=ve.monta(xr,i,T,r,y);q["o_"+ve.obra]=F(Te.casa,!0),Te.chao&&(q["oc_"+ve.obra]=F(Te.chao,!1)),d=null}}let J=null,ue,ee,de=(me,ve)=>{if(!J){let N=document.createElement("canvas");ue=N.width=i.mask.image.width,ee=N.height=i.mask.image.height;let L=N.getContext("2d");L.drawImage(i.mask.image,0,0),J=L.getImageData(0,0,ue,ee).data}let he=(me-a)/(l-a)*ue|0,Te=(c-ve)/(c-o)*ee|0;return he<0||Te<0||he>=ue||Te>=ee?0:J[(Te*ue+he)*4]/255};function Le(){let me=[],ve=t.position,he=ve.x,Te=-ve.z;if(ve.y>5||he>r.casa[0]&&he<r.casa[2]&&Te>r.casa[1]&&Te<r.casa[3])return me;let N=bm(5),L=new Bt,z=new I;t.getWorldDirection(z);let k=[[.64,.57,.46],[.57,.51,.42],[.71,.65,.55],[.47,.44,.4],[.62,.5,.38],[.79,.74,.66],[.4,.38,.35],[.67,.56,.44]].map(W=>W.map(te=>te**1.9)),Z=0;for(let W=0;W<9e5&&Z<13e4;W++){let te=.4+19*N()**1.35,Q=N()*6.283,ne=te*Math.cos(Q),ae=te*Math.sin(Q);if(ne*z.x+ae*z.z<te*.35)continue;let ye=he+ne,D=Te-ae,We=de(ye,D);if(!(We>.45&&We<.55||ye>r.casa[0]-.2&&ye<r.casa[2]+.2&&D>r.casa[1]-.3&&D<r.casa[3]+.2||r.semRelva&&r.semRelva(ye,D))){if(We>=.5){if(N()<(te-9)/9||!i.livre(ye,D))continue;let Ue=(.0065+.0095*N()**2.2)*(1+te*.06);L.position.set(ye,r.z+Ue*.28,-D),L.rotation.set((N()-.5)*.9,N()*6.28,(N()-.5)*.9),L.scale.set(Ue*1.15,Ue,Ue*1.15),L.updateMatrix();let fe=k[N()*k.length|0],Ke=(.8+N()*.55)*1.7;me.push([K[Z%6],L.matrix.elements.slice(),fe.map(Be=>Math.min(1.99,Be*Ke))])}else{if(!i.livre(ye,D))continue;let we=.7+N()*.7;L.position.set(ye,r.z,-D),L.rotation.set(0,N()*6.28,0),L.scale.set(we,we,we),L.updateMatrix();let Ue=.75+N()*.5;me.push([X.get(i.lawn.geometry),L.matrix.elements.slice(),[Ue,Ue,Ue*.95]])}Z++}}return me}async function ke(){if(!navigator.gpu)throw Error("sem WebGPU");let me=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!me)throw Error("sem WebGPU");let ve=me.limits,he=await me.requestDevice({requiredLimits:{maxStorageBufferBindingSize:Math.min(ve.maxStorageBufferBindingSize,1<<29),maxBufferSize:Math.min(ve.maxBufferSize,1<<29)}});h={dev:he,info:me.info,perdido:""},he.lost.then(N=>{h&&h.dev===he&&(h.perdido=N.message||"perdido")}),he.onuncapturederror=N=>{console.error("foto",N.error.message.slice(0,700)),h&&(h.perdido=N.error.message)};let Te=async N=>{let L=he.createShaderModule({code:N});return he.createComputePipelineAsync({layout:"auto",compute:{module:L,entryPoint:"main"}})};[h.pt,h.lp]=await Promise.all([Te(f),Te(xv)]),h.sr=he.createSampler({addressModeU:"repeat",addressModeV:"repeat",magFilter:"linear",minFilter:"linear"}),h.sm=he.createSampler({addressModeU:"repeat",addressModeV:"clamp-to-edge",magFilter:"linear",minFilter:"linear"}),h.sc=he.createSampler({magFilter:"linear",minFilter:"linear"})}let nt=(me,ve=GPUBufferUsage.STORAGE)=>{let he=h.dev.createBuffer({size:Math.max(16,me.byteLength),usage:ve|GPUBufferUsage.COPY_DST});return h.dev.queue.writeBuffer(he,0,me),he},re=(me,ve,he,Te)=>{let N=h.dev.createTexture({size:[ve,he,Te||1],format:"rgba16float",dimension:Te?"3d":"2d",usage:6});return h.dev.queue.writeTexture({texture:N},me,{bytesPerRow:ve*8,rowsPerImage:he},[ve,he,Te||1]),N};function Ie(me,ve,he){let Te=new Uint16Array(ve*he*4);return n.readRenderTargetPixels(me,0,0,ve,he,Te),Te}async function Ye(){let ve=h.dev,he=ve.createTexture({size:[1024,1024,g.length],format:"rgba8unorm",usage:23}),Te=new OffscreenCanvas(1024,1024),N=Te.getContext("2d");for(let z=0;z<g.length;z++){N.clearRect(0,0,1024,1024),N.drawImage(g[z],0,0,1024,1024);let k=await createImageBitmap(Te,{premultiplyAlpha:"none"});ve.queue.copyExternalImageToTexture({source:k},{texture:he,origin:[0,0,z]},[1024,1024]),k.close()}h.tx=he,h.nl=g.length;let L=i.mask.image;h.mk=ve.createTexture({size:[L.width,L.height],format:"rgba8unorm",usage:23}),ve.queue.copyExternalImageToTexture({source:L},{texture:h.mk},[L.width,L.height])}function at(me,ve){let he=[];for(let ne of e.children)he.push([ne,ne.visible]),ne!==i.out&&!ne.isLight&&!ne.isCamera&&(ne.visible=!1);for(let ne of i.out.children)he.push([ne,ne.visible]),ne.visible=ne.material===i.hillM;let Te=new Yt(me,ve,{type:Kt});n.setRenderTarget(Te),n.render(e,t);let N=Ie(Te,me,ve);Te.dispose();let L=new Uint16Array(N.length);for(let ne=0;ne<ve;ne++)L.set(N.subarray((ve-1-ne)*me*4,(ve-ne)*me*4),ne*me*4);let z=new Ji(512,{type:Kt}),k=new Pi(.5,900,z);k.position.copy(t.position),k.position.y=Math.max(1.6,t.position.y),k.update(n,e);let Z=new Ot(new li(2,2),new Ht({uniforms:{e:{value:z.texture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;uniform samplerCube e;void main(){float a=(v.x-.5)*6.2831853,t=v.y*3.14159265;vec3 d=vec3(sin(a)*sin(t),cos(t),cos(a)*sin(t));gl_FragColor=vec4(textureCube(e,vec3(-d.x,d.yz)).rgb,1.);}"})),W=new qi;W.add(Z);let te=new Yt(1024,512,{type:Kt});n.setRenderTarget(te),n.render(W,new xi(-1,1,1,-1,0,1));let Q=Ie(te,1024,512);n.setRenderTarget(null),te.dispose(),z.dispose(),Z.geometry.dispose(),Z.material.dispose();for(let[ne,ae]of he)ne.visible=ae;return{F:L,E:Q}}async function Oe({w:me,h:ve,spp:he,aviso:Te,quadro:N}){let L=++p,z=()=>L===p,k=performance.now();if(h&&h.perdido&&(h=null),h||(Te("Ligando a placa de v\xEDdeo"),await nd(),await ke(),d=null),!z()||(await se(Te),!z()))return;let Z=h.dev,W=[],te=(st,Ft)=>{let Nt=nt(st,Ft);return W.push(Nt),Nt},Q=st=>(W.push(st),st);if((!h.tx||h.nl!=g.length)&&await Ye(),!d||d.dev!==Z){let st=0;for(let Nt of x)Nt.root=st,st+=Nt.nodes.length/8;let Ft=(Nt,Vt)=>{let Wt=new Float32Array(Vt*12),Tt=0;for(let bn of Nt)Wt.set(bn,Tt),Tt+=bn.length;return Wt};d={dev:Z,nb:st,g:nt(Ft(b,C)),a:nt(Ft(P,C))}}Te("Arrumando o cen\xE1rio"),await nd();let ne=[];for(let st of i.folhas.children){let Ft="p"+st.id+(window.__camada?.betao?"b":!!i.st.cut);q[Ft]!==void 0&&(st.updateMatrixWorld(),ne.push([q[Ft],st.matrixWorld.elements,[1,1,1]]))}let ae=window.__camada||{},ye=ae.filtra?B.filter(st=>st[3]||ae.filtra(st[1][12],-st[1][14],st[1][13])):B,D=[...ae.obra?[[q["o_"+ae.obra],new dt().elements,[1,1,1]],...q["oc_"+ae.obra]===void 0?[]:[[q["oc_"+ae.obra],new dt().elements,[1,1,1]]],...ae.portas?ne:[]]:ae.vazio?[]:[[q[ae.betao?"b":!!i.st.cut],new dt().elements,[1,1,1]],...ne],...ae.vazio||ae.betao||ae.obra&&!ae.cova?[[q.lote,new dt().elements,[1,1,1]]]:[],...ye,...Le()],We=D.length,we=new Float32Array(We*6);for(let st=0;st<We;st++){let[Ft,Nt]=D[st],Vt=x[Ft].box;for(let Wt=0;Wt<3;Wt++){let Tt=Nt[12+Wt],bn=Tt;for(let zt=0;zt<3;zt++){let Sn=Nt[zt*4+Wt]*Vt[zt],ns=Nt[zt*4+Wt]*Vt[3+zt];Tt+=Math.min(Sn,ns),bn+=Math.max(Sn,ns)}we[st*6+Wt]=Tt,we[st*6+3+Wt]=bn}}let Ue=vv(we,We,2),fe=Ue.nn,Ke=new Float32Array((fe+d.nb)*8),Be=new Uint32Array(Ke.buffer);Ke.set(Ue.nodes);for(let st of x){let Ft=(fe+st.root)*8;Ke.set(st.nodes,Ft);for(let Nt=0;Nt<st.nodes.length/8;Nt++){let Vt=Ft+Nt*8;Be[Vt+3]+=Be[Vt+7]>0?st.off:fe+st.root}}let Ee=new Float32Array(We*16),A=new Uint32Array(Ee.buffer),S=new dt;for(let st=0;st<We;st++){let[Ft,Nt,Vt]=D[Ue.idx[st]],Wt=S.fromArray(Nt).invert().elements,Tt=st*16;for(let zt=0;zt<3;zt++)Ee[Tt+zt*4]=Wt[zt],Ee[Tt+zt*4+1]=Wt[4+zt],Ee[Tt+zt*4+2]=Wt[8+zt],Ee[Tt+zt*4+3]=Wt[12+zt];A[Tt+12]=fe+x[Ft].root;let bn=Vt.map(zt=>Math.max(0,Math.min(255,zt*127.5|0)));A[Tt+14]=bn[0]|bn[1]<<8|bn[2]<<16,A[Tt+15]=x[Ft].casa?1:0}let V=i.sun,ge=V.intensity,le=i.TOD[i.st.tod],Ce=ae.vazio||ae.betao||ae.obra?[]:i.luzes.filter(st=>i.st.lv[st.g]>.01),De=new Float32Array(Math.max(1,Ce.length)*12);Ce.forEach((st,Ft)=>De.set([...st.p,st.r,...st.c.map((Nt,Vt)=>Nt*le.wb[Vt]),st.w*le.lamp*i.st.lv[st.g],st.spot,0,0,0],Ft*12));let{F:ce,E:pe}=at(me,ve),[Pe,je]=i.META.sz,O=Ie(i.lmRT,Pe,je),[oe,be,Re]=i.G.n,Fe=te(new Float32Array(48),GPUBufferUsage.UNIFORM),Ve=Q(Z.createBuffer({size:me*ve*48,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})),ut=[0,1].map(()=>Q(Z.createBuffer({size:me*ve*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}))),Me=Q(Z.createBuffer({size:me*ve*16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST})),ot=st=>st.createView(),lt=[{buffer:Fe},{buffer:te(Ke)},{buffer:te(Ee)},{buffer:d.g},{buffer:d.a},{buffer:te(w())},{buffer:te(De)},{buffer:Ve},h.tx.createView({dimension:"2d-array"}),ot(Q(re(ce,me,ve))),ot(Q(re(pe,1024,512))),ot(h.mk),h.sr,h.sm,ot(Q(re(O,Pe,je))),ot(Q(re(i.h0,oe,be,Re))),ot(Q(re(i.h1,oe,be,Re))),h.sc],Ge=Z.createBindGroup({layout:h.pt.getBindGroupLayout(0),entries:lt.map((st,Ft)=>({binding:Ft,resource:st}))}),mt=t.matrixWorld.elements,ln=ve/2/Math.tan(t.fov*Math.PI/360),gt=i.SUN,ti=i.U.uOpen.value,Ms=async(st,Ft,Nt,Vt)=>{let Wt=new Float32Array(48),Tt=new Uint32Array(Wt.buffer);Wt.set([...t.position.toArray(),ln,me/2,ve/2,i.U.uNear.value,Vt]),Tt.set([me,ve,st,Ft,1,Nt,Ce.length,4],8),Wt.set([gt.x,gt.y,gt.z,.0085,V.color.r*ge/Math.PI,V.color.g*ge/Math.PI,V.color.b*ge/Math.PI,{dia:1.1,tarde:1.8,noite:1.7}[i.st.tod]],16),Wt.set([mt[0],mt[1],mt[2],ae.vazio||ae.obra?1:ae.betao?2:ae.secao?3:0,mt[4],mt[5],mt[6],ae.terra??1,-mt[8],-mt[9],-mt[10],ae.brita??0,ti.r,ti.g,ti.b,i.st.cut?1:0,...i.G.o,i.G.s],28),Z.queue.writeBuffer(Fe,0,Wt);let bn=Z.createCommandEncoder(),zt=bn.beginComputePass();zt.setPipeline(h.pt),zt.setBindGroup(0,Ge),zt.dispatchWorkgroups(Math.ceil(me/8),Math.ceil(Ft/8)),zt.end(),Z.queue.submit([bn.finish()]),await Z.queue.onSubmittedWorkDone()},fa=async st=>{let Ft=Z.createCommandEncoder(),Nt=0,Vt=(Tt,bn)=>{let zt=new ArrayBuffer(32),Sn=new Uint32Array(zt),ns=new Float32Array(zt);Sn.set([me,ve,bn]),ns[3]=st,Sn[4]=Tt,ns[5]=2.6;let ui=te(new Uint8Array(zt),GPUBufferUsage.UNIFORM),is=Tt?ut[Nt]:d.a,yr=ut[Tt?1-Nt:Nt],E=Ft.beginComputePass();E.setPipeline(h.lp),E.setBindGroup(0,Z.createBindGroup({layout:h.lp.getBindGroupLayout(0),entries:[ui,Ve,is,yr].map((G,ie)=>({binding:ie,resource:{buffer:G}}))})),E.dispatchWorkgroups(Math.ceil(me/8),Math.ceil(ve/8)),E.end(),Tt&&(Nt=1-Nt)};Vt(0,1);for(let Tt of[1,2,4,8,16])Vt(1,Tt);Vt(2,1),Ft.copyBufferToBuffer(ut[Nt],0,Me,0,me*ve*16),Z.queue.submit([Ft.finish()]),await Me.mapAsync(1);let Wt=new Float32Array(Me.getMappedRange()).slice();return Me.unmap(),Wt};Te("Calculando a luz");let qs=64,bs=performance.now(),bi=2,fn=0;try{for(;fn<he&&z();){for(let st=0;st<ve&&z();){let Ft=Math.min(qs,ve-st),Nt=performance.now();await Ms(st,Ft,fn*7919+17,fn);let Vt=performance.now()-Nt;if(st+=Ft,qs=Math.max(8,Math.min(ve,Math.round(qs*Math.max(.4,Math.min(2,70/Vt))/8)*8)),h.perdido)throw Error(h.perdido);N(null,(fn+Math.min(1,st/ve))/he)}if(!z())break;if(fn++,fn>=bi||fn==he){bi=Math.max(fn+2,Math.round(fn*1.6));let st=await fa(fn);z()&&N(st,fn/he,fn,me,ve)}}return{ms:performance.now()-bs,prep:bs-k,tris:C,inst:We,n:fn}}finally{for(let st of W)st.destroy()}}return{foto:Oe,parar:()=>{p++},fechar:()=>{p++,h&&h.dev.destroy(),h=null}}}var nd,Qw,eT,bm,yv=un(()=>{pv();gv();Di();nd=()=>new Promise(i=>setTimeout(i,0)),Qw=(i,e,t)=>{let n=s=>Math.round(Math.max(-1,Math.min(1,s))*127)&255;return(n(i)|n(e)<<8|n(t)<<16)>>>0},eT=(i,e,t)=>{let n=s=>Math.round(Math.max(0,Math.min(1,s))*255);return(n(i)|n(e)<<8|n(t)<<16)>>>0},bm=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}});function Mv(i){return(i.portas||[]).map((e,t)=>{let[n,s,r,a,o,l]=e.b,c=r-n>a-s,u=e.m??.09,f=e.tipo||"gira",h=(e.f||[e.b]).map(d=>({b:d,ex:c,m:f=="gira"||f=="basc"?u:e.m??.004,g:new Tn,ms:[]}));return{...e,i:t,tipo:f,ex:c,fol:h,c:[(n+r)/2,(s+a)/2],z:o,a:0,alvo:0,seg:0,lado:1,fer:[0,0]}})}function bv(i,e,t,n,s){let r=e.replace("_f","").replace(/^pp/,""),a=e.startsWith("pp"),o=null,l=[];for(let u of i)for(let f of u.fol){if(!(u.tudo||u.pedra&&(a||r=="argamassa"||r=="carvalho")||tT.test(r)&&!a))continue;let[h,d,p,v,m,g]=f.b,_=f.ex?.013:f.m,M=f.ex?f.m:.013,y=null;for(let T=0;T<n.length;T+=3){let w=!0;for(let x=0;x<3&&w;x++){let b=n[T+x]*3,P=t[b],C=t[b+1],F=-t[b+2];w=P>h-_&&P<p+_&&F>d-M&&F<v+M&&C>m-.03&&C<g+.03}if(w&&((y??=[]).push(n[T],n[T+1],n[T+2]),(o??=new Uint8Array(n.length/3))[T/3]=1,r=="ferragem"||r=="metal"&&u.tipo=="gira"))for(let x=0;x<3;x++){let b=n[T+x]*3,P=t[b+1]-m;P>.75&&P<1.25&&(u.fer[0]+=f.ex?t[b]:-t[b+2],u.fer[1]++)}}y&&l.push([f,y])}if(!o)return[n,l];let c=[];for(let u=0;u<o.length;u++)o[u]||c.push(n[u*3],n[u*3+1],n[u*3+2]);return[new Uint32Array(c),l]}function Sv({K:i,D:e,cam:t,wk:n,ray:s,rayV:r,floorAt:a,sombra:o,fade:l,ui:c,ativo:u}){let f=[...i.escadas||[]].map(N=>({...N,escada:!0,c:N.pino,z:N.pino[2]-1.1,tipo:"escada"})),h=[...e,...f];for(let N of e){let[L,z,k,Z,W,te]=N.b;if(N.tipo=="gira"){let Q=N.fer[1]?N.fer[0]/N.fer[1]:null,ne=N.ex?L:z,ae=N.ex?k:Z,ye=N.dob??(Q==null||Q>(ne+ae)/2?0:1),D=ye?ae:ne,We=ye?-1:1,we=ae-ne;N.h=N.ex?[D,(z+Z)/2]:[(L+k)/2,D],N.dir=We;let Ue=fe=>{let Ke=95;for(let Be of[.35,1.1,1.9])for(let Ee=15;Ee<=95;Ee+=8){let A=Ee*Math.PI/180,S=Math.cos(A)*We,V=Math.sin(A)*fe,ge=N.ex?S:V,le=N.ex?V:S;if(s([N.h[0]+ge*.12,W+Be,-(N.h[1]+le*.12)],[ge,0,-le],we-.14)){Ke=Math.min(Ke,Ee-8);break}}return Ke};N.vao=[Ue(-1),Ue(1)]}}let d=N=>{let L=N.a*N.a*(3-2*N.a);N.fol.forEach((z,k)=>{let Z=z.g;if(N.tipo=="gira"){let W=N.lado,te=Math.max(60,Math.min(92,N.vao[W>0?1:0]))*Math.PI/180*L*N.dir*W*(N.ex?1:-1);Z.rotation.y=te;let Q=Math.cos(te),ne=Math.sin(te),ae=N.h[0],ye=-N.h[1];Z.position.set(ae-(Q*ae+ne*ye),0,ye-(-ne*ae+Q*ye))}else if(N.tipo=="corre")Z.position.set(N.d[k][0]*L,0,-N.d[k][1]*L);else if(N.tipo=="basc"){let W=-L*1.5,te=N.b[2],Q=N.b[5];Z.rotation.z=W;let ne=Math.cos(W),ae=Math.sin(W);Z.position.set(te-(ne*te-ae*Q),Q-(ae*te+ne*Q)-.06*L,0)}else if(N.tipo=="dobra"){let[W,te,Q]=z.b,ne=(N.b[1]+N.b[3])/2,ae=Q-W,ye=L*1.42,D=k>1,We=k==0||k==3,we=(A,S,V,ge,le)=>{Z.rotation.y=S;let Ce=Math.cos(S),De=Math.sin(S),ce=-ne;Z.position.set(ge-(Ce*V+De*ce),0,-le-(-De*V+Ce*ce))},Ue=D?-1:1,fe=D?N.fol[3].b[2]:N.fol[0].b[0],Ke=-Ue*ye,Be=fe+Ue*ae*Math.cos(ye),Ee=ne-ae*Math.sin(ye);We?we(0,Ke,fe,fe,ne):we(0,-Ke,D?Q:W,Be,Ee)}Z.updateMatrixWorld(!0)}),o()},p=(N,L)=>{if(!(N.escada||N.sempre)){if(N.alvo<1){if(N.a<.02&&N.tipo=="gira"){let z=N.vao;N.lado=z[L>0?1:0]>=70||z[L>0?1:0]>=z[L>0?0:1]?L:-L}N.alvo=1}N.seg=performance.now()}},v=()=>{for(let N of e)(N.a||N.alvo)&&(N.a=N.alvo=0,d(N));w=null},m=(N,L,z)=>(N.ex?z-N.c[1]:L-N.c[0])>0?1:-1,g=(N,L,z)=>{let k=s(N,L,z);return k&&Math.abs(k.n[1])<.8?!0:!!(r&&r(N,L,z))},_=(N,L,z,k)=>!(i.chale&&z-k>.06&&L>1.7&&L<7.8&&(N>.2&&N<5.35||N>7.3&&N<12.3&&z>2.9&&L>3.5)&&(z>3||Math.hypot(N-4.28,L-3.1)>1.6)&&Math.hypot(N-3.53,L-6.94)>1.05);function M(N,L,z,k,Z,W){let te=z+Vs;for(let D of[-.35,-1.05])if(g([N,te+D,L],[k,0,Z],W+.2))return null;let Q=N+k*W,ne=L+Z*W;if(s([Q,te-.5,ne],[0,1,0],.62))return null;let ae={x:Q,y:te,z:ne},ye=a(ae);return ye===null||ye-z>.45||ye-z<-.75||!_(Q,-ne,ye,z)?null:ye}function y(N,L,z=.16){let k=L.x-N.x,Z=L.z-N.z,W=Math.hypot(k,Z);if(W<1e-4)return N.f;let te=k/W,Q=Z/W,ne=Math.ceil(W/.12),ae=W/ne,ye=N.f;for(let D=0;D<ne;D++){let We=N.x+te*ae*D,we=N.z+Q*ae*D;if(z&&D%2==0){for(let Ue of[-z,z])if(g([We-Q*Ue,ye+.55,we+te*Ue],[te,0,Q],ae*2))return null}if(ye=M(We,we,ye,te,Q,ae),ye===null)return null}return ye}function T(N,L,z){let Z=performance.now(),W=new Map,te=[],Q=(A,S,V)=>A+","+S+","+Math.round(V/.5),ne=(A,S,V)=>Math.hypot(A-L.x,S-L.z)+Math.abs(V-L.f)*1.6,ae=A=>{te.push(A);let S=te.length-1;for(;S;){let V=S-1>>1;if(te[V].t<=te[S].t)break;[te[V],te[S]]=[te[S],te[V]],S=V}},ye=()=>{let A=te[0],S=te.pop();if(te.length){te[0]=S;let V=0;for(;;){let ge=V;for(let le of[2*V+1,2*V+2])le<te.length&&te[le].t<te[ge].t&&(ge=le);if(ge==V)break;[te[ge],te[V]]=[te[V],te[ge]],V=ge}}return A},D={i:0,j:0,x:N.x,z:N.z,f:N.f,g:0,t:ne(N.x,N.z,N.f),p:null};W.set(Q(0,0,D.f),D),ae(D);let We=D,we=D.t,Ue=null,fe=0;for(;te.length;){let A=ye();if(A.v)continue;A.v=1;let S=ne(A.x,A.z,A.f);if(S<we&&(we=S,We=A),S<.2){Ue=A;break}if((++fe&31)==0&&performance.now()-Z>(z?450:900))break;if(A.r==null){A.r=0;for(let[V,ge]of[[1,0],[-1,0],[0,1],[0,-1]])g([A.x,A.f+.55,A.z],[V,0,ge],.27)&&(A.r+=.1)}for(let V=-1;V<2;V++)for(let ge=-1;ge<2;ge++){if(!V&&!ge)continue;let le=Math.hypot(V,ge),Ce=A.g+.16*le*(1+A.r*6),De=A.i+V,ce=A.j+ge,pe=W.get(Q(De,ce,A.f));if(pe&&(pe.v||pe.g<=Ce))continue;let Pe=M(A.x,A.z,A.f,V/le,ge/le,.16*le);if(Pe===null)continue;let je=Q(De,ce,Pe),O=W.get(je);if(O&&O.g<=Ce)continue;let oe=N.x+De*.16,be=N.z+ce*.16,Re={i:De,j:ce,x:oe,z:be,f:Pe,g:Ce,t:Ce+ne(oe,be,Pe),p:A};W.set(je,Re),ae(Re)}}if(T.ult=[fe,Math.round(performance.now()-Z),!!Ue],!Ue){if(!z||We===D)return null;Ue=We}let Ke=[];for(let A=Ue;A;A=A.p)Ke.unshift(A);let Be=[Ke[0]],Ee=0;for(;Ee<Ke.length-1;){let A=Ee+1;for(let S=Math.min(Ke.length-1,Ee+40);S>Ee+1;S-=Math.max(1,S-Ee>>2)){let V=y(Ke[Ee],Ke[S]);if(V!==null&&Math.abs(V-Ke[S].f)<.12){A=S;break}}Be.push(Ke[A]),Ee=A}return Be}let w=null,x=0,b=()=>({x:n.p.x,z:n.p.z,f:n.fy!=null?n.fy-Vs:a(n.p)??n.p.y-Vs}),P=(N,L,z)=>{let k={x:N,y:z+Vs+.1,z:-L},Z=a(k);return Z!==null&&Math.abs(Z-z)<.5?Z:null};function C(N,L){let z=[],k=N.c[0],Z=N.c[1],W=P(k,Z,N.z)??N.z;for(let te of[.85,.65,1.1,.5,.42,1.4])for(let Q of[0,.2,-.2]){let ne=N.c[0]+(N.ex?Q:L*te)+(N.pas?.[0]||0),ae=N.c[1]+(N.ex?L*te:Q)+(N.pas?.[1]||0),ye=P(ne,ae,N.z);if(ye===null||s([ne,ye+.6,-ae],[0,1,0],1.1))continue;let D=0;for(let[We,we]of[[1,0],[-1,0],[0,1],[0,-1]])(g([ne,ye+.55,-ae],[We,0,we],.2)||g([ne,ye+1.25,-ae],[We,0,we],.2))&&D++;D<2&&(N.pas||y({x:k,z:-Z,f:W},{x:ne,z:-ae},0)!==null)&&z.push({x:ne,z:-ae,f:ye,ap:D})}return z.sort((te,Q)=>te.ap-Q.ap)}function F(N){let L=b();if(N.escada){let z=Math.hypot(L.x-N.p[0][0],-L.z-N.p[0][1])+3*Math.abs(L.f-N.p[0][2]),k=Math.hypot(L.x-N.p[1][0],-L.z-N.p[1][1])+3*Math.abs(L.f-N.p[1][2]);return z<k?1:0}return-m(N,L.x,-L.z)}let X=N=>{if(N.so)return(N.alvo?"Fechar ":"Abrir ")+N.nome[0];let L=F(N);return N.escada?N.nome[L]:N.nome[L>0?1:0]};function B(N){if(c&&c(),N.so)return N.alvo?N.alvo=0:p(N,-m(N,n.p.x,-n.p.z)),!0;let L=b(),z=F(N),k;if(N.escada){let[W,te,Q]=N.p[z];k=[{x:W,z:-te,f:P(W,te,Q)??Q}]}else if(N.ate&&N.ate[z>0?1:0]){let[W,te,Q]=N.ate[z>0?1:0];k=[{x:W,z:-te,f:P(W,te,Q)??Q}]}else k=C(N,z);if(!k.length)return!1;let Z=null;for(let W of k.slice(0,4))if(Z=T(L,W),Z)break;if(!Z){let W=k[0];return B.salto=(B.salto||0)+1,l(()=>{n.p.set(W.x,W.f+Vs,W.z),n.fy=W.f+Vs,n.go=null,N.escada||(n.yaw=n.ty=N.ex?z>0?0:Math.PI:z>0?Math.PI/2:-Math.PI/2),n.tp=n.pit=0,N.escada||p(N,z)}),!0}return K(Z,!0),!0}function q(N){let L=T(b(),{x:N.x,z:N.z,f:N.y},!0);return L&&K(L,L.length>2),!!L}function K(N,L){w={r:N,i:1,vira:L,v:0},x=0,n.go=null}function se(){let N=[n.p.x,n.p.y-.1,n.p.z],L=W=>{let te=0;for(let Q of[-.35,0,.35]){let ne=[Math.sin(W+Q),0,-Math.cos(W+Q)],ae=s(N,ne,9),ye=r&&r(N,ne,9),D=Ie(new I(...N),new I(...ne),9,We=>We.a<.6);te+=Math.min(ae?ae.t:9,ye?ye.t+1.5:9,D?D.t:9)}return te/3},z=n.ty;if(L(z)>2.3)return;let k=z,Z=0;for(let W=-8;W<=8;W++){let te=z+W*Math.PI/8,Q=Math.min(L(te),6)-Math.abs(W)*.12;Q>Z&&(Z=Q,k=te)}n.ty=k,n.tp=0}function J(){w=null}let ue=(N,L,z,k,Z,W=0)=>{let te=N.ex?1:0,Q=te?z-N.c[1]:L-N.c[0],ne=te?Z-N.c[1]:k-N.c[0];if(Q*ne>0&&Math.min(Math.abs(Q),Math.abs(ne))>W)return!1;let ae=Q==ne?0:Math.max(0,Math.min(1,Q/(Q-ne))),ye=te?L+(k-L)*ae:z+(Z-z)*ae,D=(te?N.b[0]:N.b[1])-.1,We=(te?N.b[2]:N.b[3])+.1;return ye>D&&ye<We},ee=(N,L)=>Math.abs(L-N.z)<.75;function de(N,L){let z=b(),k=Math.hypot(N,L)||1,Z=z.x,W=-z.z,te=N/k,Q=-L/k;for(let ne of e)if(!(ne.sempre||ne.so||!ee(ne,z.f))&&ue(ne,Z,W,Z+te*1.25,W+Q*1.25)&&(p(ne,-m(ne,Z,W)),ne.a<.7&&ue(ne,Z,W,Z+te*.4,W+Q*.4)))return!0;return!1}function Le(N,L){let z=b();for(let k of e)k.alvo&&L-k.seg>2600&&Math.hypot(z.x-k.c[0],-z.z-k.c[1])>2.6?k.alvo=0:k.alvo&&Math.hypot(z.x-k.c[0],-z.z-k.c[1])<=2.6&&ee(k,z.f)&&(k.seg=L),k.a!=k.alvo&&(k.a+=Math.sign(k.alvo-k.a)*Math.min(Math.abs(k.alvo-k.a),N/(k.tipo=="basc"?1.3:.75)),d(k));if(w){let k=w,Z=k.r[k.i];if(!Z)w=null;else{let W=Z.x-n.p.x,te=Z.z-n.p.z,Q=Math.hypot(W,te),ne=!1,ae=n.p.x,ye=-n.p.z,D=1.7;for(let we=k.i;we<k.r.length&&D>0;we++){let Ue=k.r[we],fe=Math.hypot(Ue.x-ae,-Ue.z-ye),Ke=Math.min(1,D/(fe||1)),Be=ae+(Ue.x-ae)*Ke,Ee=ye+(-Ue.z-ye)*Ke;for(let A of e)if(!A.sempre&&!A.so&&ee(A,z.f)&&ue(A,ae,ye,Be,Ee)){p(A,-m(A,n.p.x,-n.p.z));let S=Math.abs(A.ex?n.p.z+A.c[1]:n.p.x-A.c[0]);A.a<.72&&S<(A.tipo=="gira"&&-m(A,n.p.x,-n.p.z)!=A.lado?.95:.55)&&(ne=!0)}D-=fe,ae=Ue.x,ye=-Ue.z}k.v+=((ne?0:2.3)-k.v)*Math.min(1,N*6);let We=k.v*N;for(;We>0&&k.i<k.r.length;){let we=k.r[k.i];if(W=we.x-n.p.x,te=we.z-n.p.z,Q=Math.hypot(W,te),Q<=We)n.p.x=we.x,n.p.z=we.z,n.fy=we.f+Vs,We-=Q,k.i++;else{let Ue=n.p.x+W/Q*We,fe=n.p.z+te/Q*We,Ke=a({x:Ue,y:z.f+Vs,z:fe});n.p.x=Ue,n.p.z=fe,Ke!==null&&Math.abs(Ke-z.f)<.5&&(n.fy=Ke+Vs),We=0}}if(k.vira&&!x){let we=.9,Ue=n.p.x,fe=n.p.z;for(let Ee=k.i;Ee<k.r.length;Ee++){let A=k.r[Ee],S=Math.hypot(A.x-Ue,A.z-fe);if(S>=we||Ee==k.r.length-1){let V=S?Math.min(1,we/S):0;Ue+=(A.x-Ue)*V,fe+=(A.z-fe)*V;break}we-=S,Ue=A.x,fe=A.z}let Ke=Ue-n.p.x,Be=fe-n.p.z;if(Math.hypot(Ke,Be)>.3){let Ee=Math.atan2(Ke,-Be);Ee+=Math.round((n.ty-Ee)/6.28318531)*6.28318531,n.ty+=(Ee-n.ty)*Math.min(1,N*3.2),n.tp+=(0-n.tp)*Math.min(1,N*2)}}k.i>=k.r.length&&(w=null,k.vira&&!x&&se())}}Te(L)}let ke=new dt,nt=new I,re=new I;function Ie(N,L,z,k){let Z=null,W=z,te=L.clone();for(let Q of e)if(!(k&&!k(Q)))for(let ne of Q.sempre?[{b:Q.b,g:null}]:Q.fol){nt.copy(N),re.copy(te),ne.g&&(ke.copy(ne.g.matrixWorld).invert(),nt.applyMatrix4(ke),re.transformDirection(ke));let[ae,ye,D,We,we,Ue]=ne.b,fe=[ae-.05,we,-We-.05],Ke=[D+.05,Ue,-ye+.05],Be=0,Ee=W;["x","y","z"].forEach((A,S)=>{let V=1/(Math.abs(re[A])<1e-9?1e-9:re[A]),ge=(fe[S]-nt[A])*V,le=(Ke[S]-nt[A])*V;Be=Math.max(Be,Math.min(ge,le)),Ee=Math.min(Ee,Math.max(ge,le))}),Be<=Ee&&Be<W&&(W=Be,Z=Q)}return Z&&{d:Z,t:W}}function Ye(N,L){let z=s(N.toArray(),L.toArray(),14),k=Ie(N,L,(z?z.t:14)+.12);return k&&k.t<9?!ee(k.d,b().f)&&Math.abs(b().f-k.d.z)>1.2?!1:B(k.d):z&&Math.abs(z.n[1])>.6?q(N.clone().addScaledVector(L,z.t)):!1}let at=h.map(N=>{let L=document.createElement("button");return L.className="ptx",L.innerHTML="<i></i><span></span>",L.onclick=()=>B(N),L.style.display="none",L}),Oe=document.getElementById("portas");Oe&&Oe.replaceChildren(...at);let me=0,ve=new I,he=new Set;function Te(N){if(!Oe)return;let L=u()&&!w;if(N-me>160){me=N;let k=b(),Z=[];L&&h.forEach((W,te)=>{if((W.escada?Math.min(Math.abs(k.f-W.p[0][2]),Math.abs(k.f-W.p[1][2])):Math.abs(k.f-W.z))>.9)return;let ne=W.escada?W.pinos?.[F(W)?0:1]||W.pino:[W.c[0],W.c[1],W.z+1.35],ae=ne[0],ye=ne[2],D=-ne[1],We=Math.hypot(ae-n.p.x,D-n.p.z);if(We<.5||We>6.5||(ve.set(ae,ye,D).project(t),ve.z>1||Math.abs(ve.x)>.93||Math.abs(ve.y)>.8))return;let we=t.position,Ue=[ae-we.x,ye-we.y,D-we.z],fe=Math.hypot(...Ue);s(we.toArray(),Ue.map(Ee=>Ee/fe),fe-.3)||Ie(we,ve.set(...Ue).normalize(),fe-.25,Ee=>Ee!==W&&Ee.a<.6&&Ee.tipo!="corre"&&Ee.tipo!="dobra")||(W.pin=[ae,ye,D],Z.push([We,te]))}),Z.sort((W,te)=>W[0]-te[0]),he=new Set(Z.slice(0,3).map(W=>W[1]))}let z=[];h.forEach((k,Z)=>{let W=at[Z];if(!L||!he.has(Z)){W.style.display!="none"&&(W.style.display="none");return}ve.set(...k.pin).project(t);let te=(ve.x+1)/2*innerWidth,Q=(1-ve.y)/2*innerHeight;for(let ae of z)Math.abs(ae[0]-te)<120&&Math.abs(ae[1]-Q)<40&&(Q=ae[1]-42);z.push([te,Q]);let ne=X(k);W._n!=ne&&(W._n=ne,W.lastChild.textContent=ne,W.setAttribute("aria-label",(k.escada?"":"Ir para: ")+ne)),W.style.display="",W.style.transform=`translate(${te.toFixed(1)}px,${Q.toFixed(1)}px) translate(-50%,-50%)`})}for(let N of e)d(N);return{D:e,E:f,PS:h,pontos:C,passa:B,vai:q,clique:Ye,acha:Ie,quadro:Le,barra:de,fecha:v,para:J,rota:T,pe:b,nome:X,destino:F,olhou:()=>x=1,get andando(){return!!w}}}var Vs,tT,wv=un(()=>{Di();Vs=1.6,tT=/^(porta|portac|portasotao|portao|ferragem|metal|moldura|inox|preto|vidro|vidrob|latao)$/});async function Ev(i){Av=i.aviso;let e=i.motor,t=e.terreno,[n,s,r,a]=t.b,[o,l]=t.c,c=new AbortController,u={signal:c.signal},f=R=>{let U=String(R);return U.includes(".")?U:U+"."};Sm=e.pre,await la("Abrindo a casa");let h=JSON.parse(new TextDecoder().decode(sd("meta"))),d=(await Tv(sd("geo"))).buffer,p=await Tv(sd("probes")),v=Gn("#cena"),m=new au({canvas:v,antialias:!1,powerPreference:"high-performance"}),g=matchMedia("(pointer:coarse)").matches,_=Math.min(devicePixelRatio,g?1.25:1.5);m.setPixelRatio(_),m.shadowMap.enabled=!0,m.shadowMap.type=dr,m.shadowMap.autoUpdate=!1,m.toneMapping=vi;let M=new qi,y=new mn(50,1,.06,900),T=Math.min(8,m.capabilities.getMaxAnisotropy()),w=new I(...h.info.sun).normalize();ed.uniforms.sun.value.copy(w),await la("Preparando os materiais");let x=async(R,U)=>{let H=new sn(await id(R));return H.flipY=!1,H.wrapS=H.wrapT=ir,H.colorSpace=U?Ln:_i,H.anisotropy=T,H.needsUpdate=!0,H},b={};await Promise.all(h.tex.map(async R=>{b[R]=[await x(R+"_a",!0),await x(R+"_n",!1)]}));let P=new sn(await id("mascara",!1));P.flipY=!1,P.needsUpdate=!0,P.colorSpace=_i;let C={};for(let R of["ramo","pinho"]){let U=new sn(await id(R));U.flipY=!1,U.colorSpace=Ln,U.needsUpdate=!0,U.anisotropy=4,C[R]=U}let F=8,[X,B]=h.sz,q=[];for(let R=0;R<F;R++){let U=new sn(await id("lm"+R,!1));U.flipY=!1,U.generateMipmaps=!1,U.minFilter=U.magFilter=Jt,U.needsUpdate=!0,q.push(U)}let K=new Yt(X,B,{type:Kt,depthBuffer:!1,generateMipmaps:!0,minFilter:ci,magFilter:Jt,anisotropy:4}),se=new Ot(new li(2,2)),J=new qi,ue=new xi(-1,1,1,-1,0,1);se.frustumCulled=!1,J.add(se);let ee=Array.from({length:F},()=>new I);se.material=new Ht({depthTest:!1,uniforms:{...Object.fromEntries(q.map((R,U)=>["t"+U,{value:R}])),w:{value:ee}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform vec3 w[${F}];${q.map((R,U)=>`uniform sampler2D t${U};`).join("")}void main(){vec3 c=vec3(0.),s;${q.map((R,U)=>`s=pow(texture2D(t${U},v).rgb,vec3(2.2));${U==0?`float a=dot(s,vec3(.3,.5,.2))*${h.info.scale[0].toFixed(5)};`:""}c+=s*w[${U}]*${h.info.scale[U].toFixed(5)};`).join("")}gl_FragColor=vec4(c,a);}`});let de=h.info.grid,[Le,ke,nt]=de.n,re=Le*ke*nt,Ie=new Uint16Array(re*4),Ye=new Uint16Array(re*4),at=R=>{let U=new Ls(R,Le,ke,nt);return U.format=Dn,U.type=Kt,U.minFilter=U.magFilter=Jt,U.needsUpdate=!0,U},Oe=at(Ie),me=at(Ye),ve=new Float32Array(256).map((R,U)=>Math.pow(U/255,2.2)),he=new Float32Array(re*4);function Te(R){R.forEach(($,_e)=>ee[_e].fromArray($)),m.setRenderTarget(K),m.render(J,ue),m.setRenderTarget(null);let U=yo.toHalfFloat,H=[];for(let $=0;$<F;$++)R[$][0]+R[$][1]+R[$][2]>0&&H.push($);for(let $=0;$<re;$++){let _e=0,Se=0,Ae=0,it=0,vt=0,tt=0,ht=0;for(let It of H){let qt=(It*re+$)*6,cn=h.info.pscale[It],On=ve[p[qt]]*cn*R[It][0],Si=ve[p[qt+1]]*cn*R[It][1],wt=ve[p[qt+2]]*cn*R[It][2],an=.3*On+.5*Si+.2*wt;_e+=On,Se+=Si,Ae+=wt,it+=an*(p[qt+3]-128)/42,vt+=an*(p[qt+4]-128)/42,tt+=an*(p[qt+5]-128)/42}ht=(.3*ve[p[$*6]]+.5*ve[p[$*6+1]]+.2*ve[p[$*6+2]])*h.info.pscale[0];let bt=.3*_e+.5*Se+.2*Ae+1e-7;he[$*4]=_e,he[$*4+1]=Se,he[$*4+2]=Ae,he[$*4+3]=ht,Ie[$*4]=U(_e),Ie[$*4+1]=U(Se),Ie[$*4+2]=U(Ae),Ie[$*4+3]=U(ht),Ye[$*4]=U(it/bt),Ye[$*4+1]=U(vt/bt),Ye[$*4+2]=U(tt/bt)}Oe.needsUpdate=me.needsUpdate=!0}let N=R=>{let U=[(R.x-de.o[0])/de.s,(R.y-de.o[1])/de.s,(R.z-de.o[2])/de.s].map(Math.round);if(U[0]<0||U[1]<0||U[2]<0||U[0]>=Le||U[1]>=ke||U[2]>=nt)return null;let H=(U[0]+Le*(U[1]+ke*U[2]))*4;return .3*he[H]+.5*he[H+1]+.2*he[H+2]},L={uLM:{value:K.texture},uP0:{value:Oe},uP1:{value:me},uGo:{value:new I(...de.o)},uGn:{value:new I(...de.n)},uOpen:{value:new ze},uNear:{value:0},uCut:{value:0},uClip:{value:new Dt(99,99,99,-99)},uClipX:{value:new xe(999,999)},uGiz:{value:999},uMask:{value:P},uR:{value:b.relva[0]},uRn:{value:b.relva[1]},uMad:{value:b.madeira[0]},uTime:{value:0}},z=`attribute vec2 lmuv;varying vec2 vLm;varying vec3 vWP;uniform float uTime;
`,k=`precision highp sampler3D;varying vec2 vLm;varying vec3 vWP;uniform sampler2D uLM,uMask,uR,uRn;uniform sampler3D uP0,uP1;uniform vec3 uGo,uGn,uOpen;uniform float uNear,uCut;uniform vec4 uClip;uniform vec2 uClipX;uniform float uGiz;float fre(vec3 q){return q.x>(q.y>3.?uClipX.y:uClipX.x)?uClip.z:uClip.y;}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
`;function Z(R,U={}){return R.onBeforeCompile=H=>{Object.assign(H.uniforms,L),H.vertexShader=z+H.vertexShader.replace("#include <project_vertex>",`${U.wind?`{vec4 q=instanceMatrix*vec4(0.,0.,0.,1.);float k=transformed.y*transformed.y*${U.wind};transformed.x+=sin(uTime*1.3+q.x*1.7+transformed.z*3.)*k;transformed.z+=cos(uTime*1.05+q.z*1.3)*k*.6;}`:""}
 #include <project_vertex>
 vec4 w4=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 w4=instanceMatrix*w4;
 #endif
 vWP=(modelMatrix*w4).xyz;vLm=lmuv;`);let $=k+H.fragmentShader;$=$.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 if(vWP.y>uClip.x||vWP.y<uClip.w||vWP.z>fre(vWP))discard;
 ${U.near?"if(uNear>.5&&distance(vWP,cameraPosition)<1.15)discard;":""}`),U.ground?$=$.replace("#include <map_fragment>",`vec2 gp=vWP.xz;float gm=texture2D(uMask,vec2((gp.x-(${f(n)}))/${f(r-n)},clamp((gp.y+${f(a)})/${f(a-s)},.002,.998))).r;if(gp.x<${f(n)}||gp.x>${f(r)}||gp.y<-${f(a)})gm=0.;
  float mc=ns(gp*.35)*.6+ns(gp*1.3)*.4;vec2 g1=gp/2.,g2=mat2(.8,.6,-.6,.8)*gp/2.7;vec3 gr=mix(texture2D(uR,g1).rgb,texture2D(uR,g2).rgb,smoothstep(.35,.65,ns(gp*.8+7.)));gr*=mix(vec3(.56,.56,.46),vec3(1.0,.84,.74),mc);
  vec2 c1=gp/1.6;vec3 cs=texture2D(map,c1).rgb;cs*=mix(vec3(.84,.83,.82),vec3(1.12,1.10,1.06),mc);diffuseColor.rgb*=mix(gr,cs,gm);`).replace("#include <normal_fragment_maps>","{vec2 a=texture2D(normalMap,c1).xy*2.-1.,b=texture2D(uRn,g1).xy*2.-1.;vec2 q=mix(b*.8,a,gm);vec3 wn=normalize(vec3(q.x,1.,-q.y));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}"):$=$.replace("#include <normal_fragment_maps>",`
 #ifdef USE_NORMALMAP_TANGENTSPACE
 {vec2 q=(texture2D(normalMap,vNormalMapUv).xy*2.-1.)*normalScale;normal=normalize(tbn*vec3(q,sqrt(max(.05,1.-dot(q,q)))));}
 #endif`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 #ifdef USE_NORMALMAP_TANGENTSPACE
 roughnessFactor=clamp(roughnessFactor*texture2D(normalMap,vNormalMapUv).b,.04,1.);
 #endif`),U.dia&&($=`uniform sampler2D uMad;
`+$.replace("#include <map_fragment>",`#include <map_fragment>
 if(vWP.z<-1.40&&vWP.z>-1.47&&vWP.x<4.&&vWP.y>.0){float bk=(vWP.x+.38*vWP.y-3.5476)/.1295,bi=floor(bk),bf=bk-bi,bh=h21(vec2(bi,3.7));vec2 bu=vec2(bf*.2+bh*3.,(vWP.y*1.07-vWP.x*.1)/1.8+bh*7.);diffuseColor.rgb=diffuse*texture2D(uMad,bu).rgb*(.72+.5*bh)*mix(.16,1.,smoothstep(.002,.007,min(bf,1.-bf)*.12));}`)),U.macro&&($=$.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=${U.macro};`)),$=$.replace("#include <roughnessmap_fragment>",`float gz=smoothstep(-.12,.12,vWP.y-uGiz);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.37,.362,.35),gz);
#include <roughnessmap_fragment>`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-gz;roughnessFactor=mix(roughnessFactor,.96,gz);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=1.-gz;`),$=$.replace("#include <lights_fragment_maps>",`{
 vec3 wN=inverseTransformDirection(normal,viewMatrix),gN=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
 vec3 pc=(vWP+gN*.17-uGo)*${(1/de.s).toFixed(5)};vec3 pu=(pc+.5)/uGn;vec3 ed=min(pc,uGn-1.-pc);float ins=smoothstep(-1.,1.,min(ed.x,min(ed.y,ed.z)));
 vec4 a0=texture(uP0,pu);vec3 a1=texture(uP1,pu).xyz;vec3 op=uOpen*(.62+.38*wN.y);
 vec3 E=a0.rgb*max(1.+.6667*dot(a1,wN),.06);float vis=a0.a;E=mix(op,E,ins);vis=mix(.75,vis,ins);
 if(vLm.x>0.){vec4 l=texture2D(uLM,vLm);float k=mix(1.,clamp((1.+.6667*dot(a1,wN))/max(1.+.6667*dot(a1,gN),.15),.35,2.2),ins*.85);E=l.rgb*k;vis=l.a;}
 if(uCut>.5&&${e.chale?"true":"false"}&&vWP.x>0.&&vWP.x<7.&&vWP.z<-1.45&&vWP.z>-7.9&&vWP.y>-.05){float dp=-vWP.z-1.45;E+=uOpen*(.62+.38*wN.z)*.46*exp(-dp*.13);vis=max(vis,.3);}
 E+=uOpen*.025;
 ${U.leaf?"E*=1.05;":""}
 irradiance+=E*PI;
 #if defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)
 vec3 er=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);radiance+=mix(E*.8,er,smoothstep(.0,.75,vis));
 #ifdef USE_CLEARCOAT
 clearcoatRadiance+=mix(E*.8,getIBLRadiance(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness),smoothstep(.0,.75,vis));
 #endif
 #endif
 }`),U.edge&&($=$.replace("#include <lights_physical_fragment>",`if(uCut>.5&&vWP.x>.02&&vWP.x<6.98&&vWP.z>-1.575&&vWP.z<-1.3&&vWP.y>.02&&abs(inverseTransformDirection(nonPerturbedNormal,viewMatrix).z)>.7)diffuseColor.rgb*=.03;
#include <lights_physical_fragment>`)),U.leaf&&($=$.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 #if NUM_DIR_LIGHTS>0
 {float bk=max(dot(-geometryNormal,directionalLights[0].direction),0.)*.45+.12;reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.15,.6)*directLight.color*bk*${U.sh||".3183"};reflectedLight.directSpecular*=.12;reflectedLight.indirectSpecular*=.35;}
 #endif`)),$=$.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb+=vec3(1.,.55,.22)*exp(-abs(vWP.y-uGiz)*9.)*.9;
 if(uClip.y<90.&&dot(vNormal,vViewPosition)<0.&&(uClip.x-vWP.y<.6${e.tampaFrente?"||fre(vWP)-vWP.z<.45":""}))gl_FragColor=vec4(.016,.019,.028,1.);`),H.fragmentShader=$},R.customProgramCacheKey=()=>JSON.stringify(U),R}let W={tampa:[[.014,.014,.015],null,0,.7],aro:[[.85,.85,.84],null,0,.4],cedro:[[.5,.185,.062],"madeira",[.6,1.8],.95],beiral:[[.62,.225,.075],"reguas",[.8,2.4],.9],forrocedro:[[.6,.255,.1],"reguas",[.8,2.4],1],cedrom:[[.42,.155,.052],"madeira",[.6,1.8],.85],viga:[[.44,.165,.058],"madeira",[.6,1.8],1],deck:[[.6,.255,.115],"deck",[.98,2.94],1],forro:[[1.02,.8,.55],"pinus",[.8,2.4],1],pinho:[[1.02,.8,.55],"pinus",[.8,2.4],1],piso:[[.62,.415,.255],"piso",[1.08,3.6],1],carvalho:[[.7,.47,.265],"madeira",[.6,1.8],.9],cama:[[.42,.36,.3],"madeira",[.6,1.8],1],porta:[[.8,.76,.7],"reboco",[1.2,1.2],.55],portasotao:[[.8,.76,.7],"reboco",[1.2,1.2],.55],metalluz:[[.022,.022,.024],null,0,.42,.35],madeirapreta:[[.045,.04,.037],"madeira",[.6,1.8],1.1],ripapreta:[[.06,.06,.063],"reguas",[.8,2.4],1.05],metal:[[.022,.022,.024],null,0,.42,.35],azul:[[.018,.055,.3],null,0,.28,0,{clearcoat:.8,clearcoatRoughness:.12}],inox:[[.6,.605,.61],null,0,.3,1],solar:[[.012,.018,.055],null,0,.16,.2,{clearcoat:1,clearcoatRoughness:.05}],reboco:[[.86,.835,.785],"reboco",[1.2,1.2],1],estuque:[[.8,.765,.69],"reboco",[1.2,1.2],1],branco:[[.86,.85,.82],null,0,.45],betao:[[.42,.415,.4],"pedra",[1.2,1.2],1.1],cimento:[[.55,.545,.53],"cimento",[3,3],1],louca:[[.9,.9,.89],null,0,.12],marmore:[[.88,.88,.87],null,0,.16],veio:[[.55,.55,.56],null,0,.18],laca:[[.88,.88,.865],null,0,.32],granito:[[.018,.018,.02],null,0,.14],tijolo:[[.56,.225,.115],"pedra",[.6,.6],1.1],junta:[[.62,.56,.48],"reboco",[1.2,1.2],1],lenha:[[.3,.19,.105],"madeira",[.3,.9],1.2],corte:[[.66,.47,.27],null,0,.9],preto:[[.022,.022,.022],null,0,.55],pedraparede:[[.72,.655,.55],"pedra",[1.2,1.2],1.1],ceramica:[[.74,.7,.63],null,0,.5],vime:[[.62,.4,.18],"tecido",[.12,.12],1],cozinha:[[.2,.215,.225],null,0,.42],linho:[[.8,.755,.66],"tecido",[.25,.25],1],taupe:[[.36,.285,.215],"tecido",[.25,.25],1],azulmar:[[.035,.085,.135],"tecido",[.25,.25],1],edredom:[[.88,.85,.79],"tecido",[.35,.35],1],almofada:[[.88,.86,.82],"tecido",[.25,.25],1],tapete:[[.86,.8,.69],"tecido",[.18,.18],1],tapete2:[[.4,.36,.3],"tecido",[.18,.18],1],rede:[[.9,.84,.7],"tecido",[.1,.1],1],ecra:[[.006,.006,.008],null,0,.1],livro1:[[.33,.05,.035],null,0,.6],livro2:[[.03,.08,.17],null,0,.6],livro3:[[.62,.5,.29],null,0,.6],laje:[[.74,.615,.455],"pedra",[1.2,1.2],1.05],bordadura:[[.02,.02,.02],null,0,.7],terra:[[1.5,1.45,1.35],"terra",[1,1],1],pedra:[[.42,.405,.385],"pedra",[.5,.5],1.05],pedra2:[[.55,.515,.47],"pedra",[.5,.5],1.05],pedra3:[[.3,.285,.275],"pedra",[.5,.5],1.05],telha:[[.08,.077,.074],"telha",[1,.96],1],folha:[[.075,.17,.035],null,0,.5],chao:[[1,1,1],"cascalho",[1,1],1],cupula0:[[.85,.78,.66],"tecido",[.25,.25],1],cupula1:[[.85,.78,.66],"tecido",[.25,.25],1]};Object.assign(W,e.materiais||{});let te={cedro:"mix(vec3(.80,.78,.78),vec3(1.2,1.2,1.2),h21(floor(vec2(vWP.x*2.2-vWP.y*.9,vWP.z))))",cedrom:null},Q={},ne=[],ae=[],ye=R=>new ze(...R);function D(R){if(Q[R])return Q[R];let U=R.replace("_f","").replace(/^pp/,""),H=W[U]||[[.5,.5,.5],null,0,.6],$=H[5]?Yr:Fs,_e=new $({color:ye(H[0]),roughness:H[3],metalness:H[4]||0,side:Vn,...H[5]||{}});return H[1]&&(_e.map=b[H[1]][0],_e.normalMap=b[H[1]][1]),_e.shadowSide=Vn,Q[R]=Z(_e,{ground:U=="chao",edge:!!e.chale&&/^(reboco|branco|piso|porta|madeirapreta|carvalho|forro)$/.test(R),near:e.perto?e.perto.test(R):U=="porta"||R=="metal_f",dia:!!e.chale&&(U=="cedro"||U=="beiral"),...U=="forro"?{macro:"mix(vec3(1.),vec3(.61,.28,.136),step(-1.512,vWP.z))"}:{}})}let We=new Ji(1024,{type:Kt,generateMipmaps:!0,minFilter:ci}),we=new Ji(512,{type:Kt,generateMipmaps:!0,minFilter:ci}),Ue=new Ht({transparent:!0,depthWrite:!1,side:Vn,blending:mc,blendSrc:gc,blendDst:bo,uniforms:{e:{value:we.texture},p:L.uP0,go:L.uGo,gn:L.uGn,uClip:L.uClip,uClipX:L.uClipX,cor:{value:new Dt(0,0,0,.03)}},vertexShader:"varying vec3 w,n;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;n=normal;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`precision highp sampler3D;varying vec3 w,n;uniform samplerCube e;uniform sampler3D p;uniform vec3 go,gn;uniform vec4 uClip,cor;uniform vec2 uClipX;void main(){if(w.y>uClip.x||w.y<uClip.w||w.z>(w.x>(w.y>3.?uClipX.y:uClipX.x)?uClip.z:uClip.y))discard;vec3 v=normalize(w-cameraPosition),N=normalize(n);if(dot(N,v)>0.)N=-N;N=normalize(N+vec3(sin(w.y*1.7+w.x),0.,sin(w.x*2.1))*.004);float c=-dot(N,v);float F=.05+.95*pow(1.-c,5.);F=min(F*1.7,1.);vec3 r=reflect(v,N);vec4 q=texture(p,((w+N*.5-go)*${(1/de.s).toFixed(4)}+.5)/gn);float o=smoothstep(.05,.6,q.a);vec3 k=mix(q.rgb*.7,textureLod(e,vec3(-r.x,r.yz),0.).rgb,o);gl_FragColor=vec4(k*F+cor.rgb*q.rgb,F*.9+cor.a);}`}),fe=Ue.clone();fe.uniforms={...Ue.uniforms,cor:{value:new Dt(.1,.055,.025,.42)}},fe.userData.cor=[.62,.44,.28],await la("Montando a casa");let Ke=new Tn,Be=new Tn,Ee=new Tn;M.add(Ke,Be,Ee);let A=Mv(e),S=[];for(let R of A)for(let U of R.fol)Ee.add(U.g);let V=[],ge=new Set(e.solido?e.solido.split(" "):"reboco pinho estuque forro piso deck cimento chao carvalho cozinha laca marmore linho taupe cama tijolo pedraparede cedro cedro_f cedrom telha madeirapreta ripapreta beiral louca laje terra betao viga inox forrocedro".split(" ")),le=[],Ce=h.off||[14,2,22],De=h.esc||1400;for(let R of h.geo){let U=R.off,H=R.nv,$=new Uint16Array(d.slice(U,U+=H*10)),_e=new Float32Array(d.slice(U,U+=H*8)),Se=new Int8Array(d.slice(U,U+=H*4)),Ae=new Uint32Array(d.slice(U,U+=R.ni*4)),it=new Float32Array(H*3),vt=new Uint16Array(H*2);for(let wt=0;wt<H;wt++)it[wt*3]=$[wt*5]/De-Ce[0],it[wt*3+1]=$[wt*5+1]/De-Ce[1],it[wt*3+2]=$[wt*5+2]/De-Ce[2],vt[wt*2]=$[wt*5+3],vt[wt*2+1]=$[wt*5+4];let tt=R.m.replace("_f","").replace(/^pp/,""),ht=W[tt];if(ht&&ht[1]&&ht[2])for(let wt=0;wt<H;wt++)_e[wt*2]/=ht[2][0],_e[wt*2+1]/=ht[2][1];let[bt,It]=bv(A,R.m,it,Ae),qt=wt=>{let an=new Map,vn=new Uint32Array(wt.length),fi=0,zm=[];for(let Oi=0;Oi<wt.length;Oi++){let $s=an.get(wt[Oi]);$s===void 0&&(an.set(wt[Oi],$s=fi++),zm.push(wt[Oi])),vn[Oi]=$s}let km=new Float32Array(fi*3),Vm=new Int8Array(fi*4),Gm=new Float32Array(fi*2),Hm=new Uint16Array(fi*2);zm.forEach((Oi,$s)=>{for(let Hn=0;Hn<3;Hn++)km[$s*3+Hn]=it[Oi*3+Hn];for(let Hn=0;Hn<4;Hn++)Vm[$s*4+Hn]=Se[Oi*4+Hn];for(let Hn=0;Hn<2;Hn++)Gm[$s*2+Hn]=_e[Oi*2+Hn],Hm[$s*2+Hn]=vt[Oi*2+Hn]});let pa=new xt;return pa.setAttribute("position",new At(km,3)),pa.setAttribute("normal",new At(Vm,4,!0)),pa.setAttribute("uv",new At(Gm,2)),pa.setAttribute("lmuv",new At(Hm,2,!0)),pa.setIndex(new At(vn,1)),pa},cn=new xt;cn.setAttribute("position",new At(it,3)),cn.setAttribute("normal",new At(Se,4,!0)),cn.setAttribute("uv",new At(_e,2)),cn.setAttribute("lmuv",new At(vt,2,!0)),cn.setIndex(new At(bt,1));let On;if(tt.startsWith("vidro"))On=tt=="vidrob"?fe:Ue;else if(tt.startsWith("lamp")){let wt=+tt[4];ne[wt]||(On=ne[wt]=new ai({color:16777215}),On.onBeforeCompile=an=>{an.uniforms.uClip=L.uClip,an.uniforms.uClipX=L.uClipX,an.vertexShader=`varying vec3 vQ;
`+an.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),an.fragmentShader=`varying vec3 vQ;uniform vec4 uClip;uniform vec2 uClipX;
`+an.fragmentShader.replace("void main() {","void main() {if(vQ.y>uClip.x||vQ.y<uClip.w||vQ.z>(vQ.x>(vQ.y>3.?uClipX.y:uClipX.x)?uClip.z:uClip.y))discard;")}),On=ne[wt]}else On=D(R.m);let Si=new Ot(cn,On);Si.receiveShadow=!0,Si.castShadow=!tt.startsWith("vidro")&&!tt.startsWith("lamp")&&tt!="chao",tt.startsWith("vidro")&&(Si.renderOrder=5),tt.startsWith("cupula")&&(On.emissive=new ze(1,.72,.42),ae.push([+tt[6],On,1.5])),tt.startsWith("neon")&&(On.emissive=tt=="neonr"?new ze(1,.07,.22):new ze(.06,.34,1),ae.push([5,On,9])),(R.m.endsWith("_f")?Be:Ke).add(Si);for(let[wt,an]of It){let vn=new Ot(qt(an),On);vn.receiveShadow=Si.receiveShadow,vn.castShadow=Si.castShadow,vn.renderOrder=Si.renderOrder,vn.userData.f=R.m.endsWith("_f"),wt.g.add(vn)}if(ge.has(R.m)){let wt=bt,an=new Float32Array(wt.length*3);for(let vn=0;vn<wt.length;vn++)an[vn*3]=it[wt[vn]*3],an[vn*3+1]=it[wt[vn]*3+1],an[vn*3+2]=it[wt[vn]*3+2];V.push(an)}if(tt.startsWith("vidro"))for(let wt=0;wt<bt.length;wt+=3){let an=[0,1,2].map(fi=>bt[wt+fi]*3),vn=an.map(fi=>it[fi+1]);if(Math.max(...vn)-Math.min(...vn)>1.2)for(let fi of an)S.push(it[fi],it[fi+1],it[fi+2])}}if(e.chale){let R=(U,H,$,_e,Se,Ae)=>{let it=[U,Se,-H],vt=[$,Se,-_e],tt=[$,Ae,-_e],ht=[U,Ae,-H];V.push(new Float32Array([...it,...vt,...tt,...it,...tt,...ht]))};R(.1,1.42,1.2,1.42,0,2.7),R(2.2,1.42,6.9,1.42,0,2.7),R(1.2,1.42,2.2,1.42,2.15,2.7),R(.06,.08,1.06,.08,0,.9),R(2.3,.08,6.94,.08,0,.9),R(.06,.08,.06,1.42,0,.9),R(6.94,.08,6.94,1.42,0,.9)}let ce=V.reduce((R,U)=>R+U.length,0),pe=new Float32Array(ce);{let R=0;for(let U of V)pe.set(U,R),R+=U.length}let Pe=Mm(pe),je=S.length?Mm(new Float32Array(S)):null;await la("Plantando o jardim");let O=new Tn;M.add(O);let oe=(R,U)=>{let H=Math.max(n-R,0,R-r),$=Math.max(s-U,0,U-a),_e=Math.hypot(H,$),Se=Math.max(0,_e-10)**1.25*.012*(1+.5*Math.sin(R*.05)*Math.cos(U*.04));if(t.rua!=null){let Ae=Math.abs(R-t.rua);Se*=Math.min(1,Math.max(0,(Ae-6)/14)),Ae<4&&(Se-=.35)}return t.z-.008+Se},be=new Ot((()=>{let R=new Xr(t.furo,520,180,90),U=R.attributes.position;for(let H=0;H<U.count;H++){let $=U.getX(H),_e=U.getY(H),Se=Math.hypot($,_e),Ae=(Se-t.furo)/(520-t.furo),it=(t.furo+(520-t.furo)*Math.max(0,Ae)**2.5)/Se;U.setXY(H,$*it,_e*it)}return R})(),D("chao"));{let R=be.geometry.attributes.position;for(let U=0;U<R.count;U++){let H=R.getX(U)+o,$=R.getY(U)+l,_e=Math.max(n-H,0,H-r),Se=Math.max(s-$,0,$-a),Ae=Math.hypot(_e,Se);R.setXYZ(U,H,$,oe(H,$)-(H>n+2&&H<r-2&&$>s+2&&$<a-2?.3:0))}be.geometry.computeVertexNormals(),be.rotation.x=-Math.PI/2,be.geometry.deleteAttribute("uv")}be.receiveShadow=!0,be.geometry.setAttribute("uv",new At(new Float32Array(be.geometry.attributes.position.count*2),2)),O.add(be);let Re=new Ht({side:Vn,uniforms:{a:{value:new ze},b:{value:new ze},l:{value:1}},vertexShader:"varying vec3 w;varying float t;attribute float k;void main(){w=position;t=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 w;varying float t;uniform vec3 a,b;uniform float l;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec2 q=vec2(atan(w.z,w.x)*200.,w.y);float f=n(q*vec2(.55,.55))*.5+n(q*1.3)*.3+n(q*3.1)*.2;float r=n(q*vec2(.05,.03));vec3 c=a*(.45+1.1*f*f+.5*r);gl_FragColor=vec4(mix(c,b,t)*l,1.);}"});for(let[R,U,H,$]of[[430,62,.6,3.1],[300,33,.36,1.2],[200,15,.18,7.7]]){let Se=[],Ae=[],it=[];for(let ht=0;ht<=360;ht++){let bt=ht/360*6.28318,It=cn=>Math.sin(bt*cn+$*cn),qt=U*(.42+.26*It(3)+.18*It(5)+.1*It(11)+.05*It(23))+(Math.sin(ht*2.7)+Math.sin(ht*5.3+$))*.35+3;if(Se.push(R*Math.cos(bt)+8,-14,R*Math.sin(bt),R*Math.cos(bt)+8,Math.max(2,qt),R*Math.sin(bt)),Ae.push(H+.1,H),ht){let cn=ht*2;it.push(cn-2,cn,cn-1,cn-1,cn,cn+1)}}let vt=new xt;vt.setAttribute("position",new Xe(Se,3)),vt.setAttribute("k",new Xe(Ae,1)),vt.setIndex(it);let tt=new Ot(vt,Re);tt.frustumCulled=!1,O.add(tt)}let Fe=(R,U,H={})=>Z(new Fs({color:ye(R),vertexColors:!0,side:Vn,roughness:.72,...H}),{leaf:1,...U}),Ve=(R,U,H,$)=>{let _e=new kr(R,U,H.length),Se=new Bt;return H.forEach(([Ae,it,vt,tt,ht,bt],It)=>{Se.position.copy(ei(Ae,it,vt)),Se.scale.set(tt,tt*(bt||1),tt),Se.rotation.set(0,ht,0),Se.updateMatrix(),_e.setMatrixAt(It,Se.matrix)}),_e.castShadow=!!$,_e.receiveShadow=!!$,_e.frustumCulled=!1,_e};{let R=Qi(42),U=[[],[],[],[],[]],H=Fe([1,.95,.88],{},{map:C.pinho,alphaTest:.42,alphaToCoverage:!0,roughness:.85}),$=Fe([.8,.74,.62],{},{map:C.ramo,alphaTest:.42,alphaToCoverage:!0,roughness:.8}),_e=Fe([1,1,1],{},{roughness:1}),Se=0,Ae=0;for(;Se<380&&Ae++<9e3;){let tt=R()*6.283,ht=30+R()**.8*62,bt=o+ht*Math.cos(tt)*1.02,It=l+ht*Math.sin(tt)*.95;if(t.semMata(bt,It))continue;let qt=R()<.42?R()<.5?0:1:2+(R()*3|0);U[qt].push([bt,It,oe(bt,It)-.1,qt<2?.75+R()*.65:.95+R()*.7,R()*6.28,.9+R()*.25]),Se++}let it=[ym(1),ym(2),td(3),td(4),td(5)];it.forEach(([tt,ht],bt)=>{O.add(Ve(tt,bt<2?H:$,U[bt]),Ve(ht,_e,U[bt]))});let vt=[];for(let tt=0;tt<330;tt++){let ht=R()*6.283,bt=27+R()*20,It=o+bt*Math.cos(ht)*1.02,qt=l+bt*Math.sin(ht);t.semArbusto(It,qt)||vt.push([It,qt,oe(It,qt)-1.9-R()*.6,.45+R()*.3,R()*6.28,1])}O.add(Ve(it[3][0],$,vt))}let ut=new Tn;M.add(ut);{let R=Qi(9),U=t.z+.02,H=e.canteiros,$=(_e,Se,Ae,it=1)=>{let vt=Ve(_e,Se,Ae.map(tt=>[tt[0],tt[1],U,(tt[2]||1)*it*(.92+R()*.16),R()*6.28]),1);ut.add(vt)};$(av(1),Fe([1.25,1.25,1.1],{wind:.022}),H.capim),$(cv(2),Fe([.8,.8,.7],{},{roughness:.5}),H.buxo),$(ov(3),Fe([.95,.95,.9],{},{roughness:.45}),H.agave),$(lv(4),Fe([1.3,1.3,1.25],{wind:.02}),H.lavanda)}let Me;{let R=(r-n)*5,U=(a-s)*5,H=document.createElement("canvas");H.width=R,H.height=U;let $=H.getContext("2d");$.drawImage(P.image,0,0,R,U);let _e=$.getImageData(0,0,R,U).data,Se=Qi(77),Ae=[],[it,vt,tt,ht]=t.perto,bt=0;for(let[It,qt,cn,On,Si,wt]of e.gramados||[])for(let an=0;an<wt;an++)Ae.push([It+Se()*(cn-It),qt+Se()*(On-qt),Si,.5+Se()*.45,Se()*6.28]);for(;Ae.length<42e3&&bt++<4e5;){let It=n+Se()*(r-n),qt=s+Se()*(a-s),cn=Math.hypot(Math.max(it-It,0,It-tt),Math.max(vt-qt,0,qt-ht));Se()>Math.exp(-cn*.16)||t.semRelva&&t.semRelva(It,qt)||_e[(((a-qt)*5|0)*R+((It-n)*5|0))*4]>120||Ae.push([It,qt,t.z,.75+Se()*.6,Se()*6.28])}Me=Ve(uv(6),Fe([.85,.78,.62],{wind:1.2},{roughness:.8}),Ae),Me.receiveShadow=!0,M.add(Me)}if(e.fora)for(let[R,U,H,$,_e,Se]of e.fora){let Ae=new li($-U,_e-H,1,40);Ae.rotateX(-Math.PI/2),Ae.translate((U+$)/2,Se,-(H+_e)/2);let it=Ae.attributes.position,vt=W[R],tt=Ae.attributes.uv;for(let bt=0;bt<it.count;bt++)tt.setXY(bt,it.getX(bt)/(vt[2][0]||1),-it.getZ(bt)/(vt[2][1]||1));Ae.setAttribute("lmuv",new At(new Uint16Array(it.count*2),2,!0));let ht=new Ot(Ae,D(R));ht.receiveShadow=!0,ht.userData.chapa=R,O.add(ht)}let ot=new jr(16777215,1);ot.position.copy(w).multiplyScalar(40).add(ei(...e.sol.c)),ot.target.position.copy(ei(...e.sol.c)),M.add(ot,ot.target),ot.castShadow=!0;let lt=g?2048:4096;ot.shadow.mapSize.set(lt,lt),Object.assign(ot.shadow.camera,{left:-e.sol.l,right:e.sol.l,top:e.sol.a,bottom:-e.sol.a,near:5,far:75}),ot.shadow.bias=-4e-4,ot.shadow.normalBias=.018,ot.shadow.radius=2.2;let Ge=(R,U,H,$=1)=>[R*$,U*$,H*$],mt={dia:{m:0,sky:Ge(1,1,1),sun:Ge(1,.9,.76,11.5),wb:[.83,.98,1.42],lamp:2.4,bg:1,ha:[.075,.115,.035],hb:[.5,.62,.8],hl:1,e0:.62,lr:.82,min:.88,max:5,pw:.88},tarde:{m:1,sky:Ge(.74,.52,.5,.95),sun:Ge(0,0,0),wb:[.95,1,1.1],lamp:3.4,bg:.95,ha:[.03,.03,.018],hb:[.4,.26,.27],hl:.62,e0:1.3,lr:.24,min:.62,max:4,pw:.5},noite:{m:2,sky:Ge(.42,.6,1,.045),sun:Ge(.55,.72,1,.11),wb:[.92,1,1.18],lamp:4,bg:.9,ha:[.0035,.0045,.004],hb:[.016,.022,.038],hl:1,e0:1.55,lr:.11,min:.5,max:7,pw:.5}},ln=e.zonas,gt={tod:"dia",on:[1,1,1,1,1,1],lv:[1,1,1,1,1,1],cut:!1},ti=1,Ms=1;M.background=We.texture;let fa=new qi;fa.add(new Ot(new ur(50,64,32),ed));let qs=new Pi(.1,100,We),bs=new Pi(.5,900,we);bs.position.copy(ei(...e.reflexo)),M.add(bs);let bi=new aa(m),fn;function st(){let R=mt[gt.tod],U=[R.sky,R.sun];for(let H=0;H<6;H++){let $=R.lamp*gt.lv[H];U.push(R.wb.map(Se=>Se*$));let _e=gt.lv[H];ne[H]&&ne[H].color.setRGB(1,.8,.52).multiplyScalar(_e*(gt.tod=="dia"?5:7)+.05)}for(let[H,$,_e]of ae)$.emissiveIntensity=gt.lv[H]*_e;Te(U)}function Ft(){let R=mt[gt.tod];ed.uniforms.m.value=R.m,qs.update(m,fa);let U=[.78,.92,1.02];L.uOpen.value.setRGB(U[0]*R.sky[0],U[1]*R.sky[1],U[2]*R.sky[2]),Re.uniforms.a.value.setRGB(...R.ha),Re.uniforms.b.value.setRGB(...R.hb),Re.uniforms.l.value=R.hl,ot.color.setRGB(...R.sun.map(Ae=>Ae/Math.max(...R.sun,1e-6))),ot.intensity=Math.max(...R.sun),M.backgroundIntensity=R.bg,st();let H=tn,$=Ut,_e=L.uClip.value.clone(),Se=Qt;H&&ni(!1),Ke.visible=Be.visible=ut.visible=Me.visible=!1,bs.update(m,M),Ke.visible=!0,ut.visible=Me.visible=!tn,Be.visible=!gt.cut,fn&&fn.dispose(),fn=bi.fromCubemap(we.texture),M.environment=fn.texture,H&&(Ut=$,ni(!0),Ut=$,L.uClip.value.copy(_e),Qt=Se),m.shadowMap.needsUpdate=!0}let Nt=new Yt(4,4,{type:Kt,samples:4}),Vt=new cu(m,Nt);Vt.addPass(new Qf(M,y));for(let R of[Vt.renderTarget1,Vt.renderTarget2])R.depthTexture=new Ci(4,4,Qn);let Wt=new Yt(4,4,{depthBuffer:!1}),Tt={d:{value:null},pi:{value:new dt},pr:{value:new dt},r:{value:new xe}},bn="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",zt=new Ht({depthTest:!1,depthWrite:!1,uniforms:Tt,vertexShader:bn,fragmentShader:`varying vec2 v;uniform highp sampler2D d;uniform mat4 pi,pr;uniform vec2 r;vec3 P(vec2 u){vec4 q=pi*vec4(vec3(u,textureLod(d,u,0.).r)*2.-1.,1.);return q.xyz/q.w;}
void main(){float z=texture2D(d,v).r;if(z>.99999){gl_FragColor=vec4(1.);return;}vec3 p=P(v);vec2 e=1./r;vec3 a=P(v+vec2(e.x,0.))-p,b=p-P(v-vec2(e.x,0.)),c=P(v+vec2(0.,e.y))-p,f=p-P(v-vec2(0.,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(f.z)?c:f));
 float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),o=0.;const float R=.42;float s=R*pr[1][1]*.5/max(-p.z,.1);s=min(s,.25);for(int i=0;i<14;i++){float k=(float(i)+j+.3)/14.,t=float(i)*2.39996+j*6.2831853;vec2 u=v+vec2(cos(t)*r.y/r.x,sin(t))*s*k*k;vec3 q=P(u)-p;float l=length(q);o+=max(dot(n,q)/max(l,1e-4)-.12-.0006*-p.z,0.)*smoothstep(R,R*.35,l);}
 gl_FragColor=vec4(vec3(mix(clamp(1.-o/14.*2.3,.25,1.),1.,smoothstep(14.,30.,-p.z))),1.);}`}),Sn=new ks({uniforms:{tDiffuse:{value:null},a:{value:null},d:Tt.d,r:Tt.r,pi:Tt.pi},vertexShader:bn,fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse,a;uniform highp sampler2D d;uniform vec2 r;uniform mat4 pi;float Z(vec2 u){vec4 q=pi*vec4(vec3(u,texture2D(d,u).r)*2.-1.,1.);return -q.z/q.w;}
void main(){vec4 c=texture2D(tDiffuse,v);float z=Z(v),s=0.,w=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 u=v+vec2(x,y)*1.5/r;float k=exp(-abs(Z(u)-z)/(z*.012+.004));s+=k*texture2D(a,u).r;w+=k;}float o=s/w,l=dot(c.rgb,vec3(.3,.5,.2));gl_FragColor=vec4(c.rgb*mix(pow(vec3(o),vec3(.92,1.,1.06)),vec3(1.),smoothstep(1.5,5.,l)),1.);}`});{let R=Sn.render.bind(Sn);Sn.render=(U,H,$,..._e)=>{Tt.d.value=$.depthTexture,Tt.pi.value.copy(y.projectionMatrixInverse),Tt.pr.value.copy(y.projectionMatrix);let Se=se.material;se.material=zt,U.setRenderTarget(Wt),U.render(J,ue),se.material=Se,R(U,H,$,..._e)}}Sn.material.uniforms.a.value=Wt.texture,Sn.material.uniforms.d=Tt.d,Sn.material.uniforms.r=Tt.r,Sn.material.uniforms.pi=Tt.pi,Vt.addPass(Sn);let ns=new oa(new xe(4,4),.12,.55,1.6);Vt.addPass(ns);let ui=new ks({uniforms:{tDiffuse:{value:null},e:{value:1},s:{value:new xe},g:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;uniform float e,g;uniform vec2 s;
vec3 f(vec3 c){mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=a*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(b*c,0.,1.);}
void main(){vec3 c=texture2D(tDiffuse,v).rgb;vec3 n=(texture2D(tDiffuse,v+vec2(s.x,0.)).rgb+texture2D(tDiffuse,v-vec2(s.x,0.)).rgb+texture2D(tDiffuse,v+vec2(0.,s.y)).rgb+texture2D(tDiffuse,v-vec2(0.,s.y)).rgb)*.25;c=max(c+clamp((c-n)*.22,-.12*c,.12*c+.0),0.);vec2 q=v-.5;c*=e*1.55*(1.-dot(q,q)*.42);c=f(c);c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.12);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.06);c+=(fract(sin(dot(gl_FragCoord.xy+g,vec2(12.9898,78.233)))*43758.5453)-.5)/160.;gl_FragColor=vec4(c,1.);}`});Vt.addPass(ui);let is=new cu(m,new Yt(4,4,{type:Kt})),yr=new ks({uniforms:{t:{value:null}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,vec2(v.x,1.-v.y)).rgb,1.);}"}),E=new oa(new xe(4,4),.12,.55,1.6);is.addPass(yr),is.addPass(E);let G=new ks(ui.material.clone());is.addPass(G);let ie=null,Y=!1,j=null;function He(){is.setPixelRatio(_),is.setSize(innerWidth,innerHeight),E.threshold=1.5/ti,G.uniforms.e.value=ti,G.uniforms.s.value.copy(ui.uniforms.s.value),G.uniforms.g.value=0,is.render(0)}function Je(){Y&&(Y=!1,ie&&ie.parar(),j&&(j.dispose(),j=null),document.body.classList.remove("foto","pronta"),location.hash.includes("teste")||Om())}async function qe(R=64){if(Y)return;Y=!0,document.body.classList.remove("pronta"),document.body.classList.add("foto");let U=Gn("#fotoS"),H=Gn("#fotoB i");H.style.width="0",St.go=null;let $=Math.min(1,Math.sqrt(15e5/(innerWidth*innerHeight*_*_)))*_,_e=Math.round(innerWidth*$/8)*8,Se=Math.round(innerHeight*$/8)*8;y.updateMatrixWorld(),ie||(ie=_v({S:M,cam:y,R:m,house:Ke,facade:Be,folhas:Ee,bed:ut,lawn:Me,out:O,TX:b,mats:Q,mask:P,st:gt,TOD:mt,U:L,K:e,groundY:oe,sun:ot,SUN:w,lmRT:K,META:h,G:de,h0:Ie,h1:Ye,hillM:Re,luzes:h.luzes,livre:(Ae,it)=>{let vt=Pe([Ae,.5,-it],[0,-1,0],1.2);return!vt||.5-vt.t<t.z+.02}}));try{let Ae=await ie.foto({w:_e,h:Se,spp:R,aviso:it=>{Y&&(U.textContent=it)},quadro:(it,vt,tt,ht,bt)=>{Y&&(H.style.width=(vt*100).toFixed(1)+"%",vt<1&&(U.textContent="Revelando a foto, "+Math.floor(vt*100)+"%"),it&&(j?j.image.data=it:(j=new zn(it,ht,bt,Dn,En),j.minFilter=j.magFilter=Jt),j.needsUpdate=!0,yr.uniforms.t.value=j,He()))}});Y&&Ae&&(document.body.classList.add("pronta"),U.textContent="Foto pronta",window.__foto=Ae)}catch(Ae){console.error(Ae),Y&&(Je(),Gn("#dica").textContent=navigator.gpu?"N\xE3o consegui fazer a foto aqui. Feche outros programas pesados e tente de novo.":"A foto realista precisa do Chrome ou do Edge atualizado, num computador com placa de v\xEDdeo."),window.__foto={erro:String(Ae)}}}let Ne=null,Qe={x:0,y:0,tx:0,ty:0};function _t(R){if(Qe.x+=(Qe.tx-Qe.x)*R,Qe.y+=(Qe.ty-Qe.y)*R,Math.abs(Qe.x)+Math.abs(Qe.y)<5e-4)y.view&&y.clearViewOffset();else{let U=innerWidth,H=innerHeight;y.setViewOffset(U,H,Qe.x*U,Qe.y*H,U,H)}}let Pt=R=>y.aspect>16/9?Math.atan(Math.tan(R*Math.PI/360)*16/9/y.aspect)*360/Math.PI:R,ct=R=>{let U=hi[R],H=ei(...U.p),$=ei(...U.t),_e=new dt().lookAt(H,$,new I(0,1,0));return{p:H,q:new gn().setFromRotationMatrix(_e),f:Pt(U.f)}};function Ct(R){let U=Math.min(1,Math.max(0,(R-Ne.t0)/Ne.ms)),H=Ne.sai?1-(1-U)**3:U<.5?4*U*U*U:1-(-2*U+2)**3/2,$=1-H,{A:_e,B:Se,C:Ae}=Ne;if(y.position.set(0,0,0).addScaledVector(_e.p,$*$).addScaledVector(Ae,2*$*H).addScaledVector(Se.p,H*H),y.quaternion.slerpQuaternions(_e.q,Se.q,Ne.sai?H:Math.min(1,H*1.12)),y.fov=_e.f+(Se.f-_e.f)*H,y.updateProjectionMatrix(),Ne.quase&&U>(Ne.em||.72)&&(Ne.quase(),Ne.quase=null),U>=1){let it=Ne.fim;Ne=null,it&&it()}}let en=()=>({p:y.position.clone(),q:y.quaternion.clone(),f:y.fov});function jt(R,{ms:U=1900,quase:H,fim:$,em:_e}={}){let Se=en(),Ae=ct(R),it=Se.p.clone().lerp(Ae.p,.62);hi[R].p[2]>-.2&&!hi[R].o&&(it.y=Math.max(it.y,Ae.p.y+2.2)),Qe.tx=Qe.ty=0,Ys=Ae.f,Ne={t0:performance.now(),ms:U,A:Se,B:Ae,C:it,quase:H,fim:$,em:_e}}function $t(R,U,H=1700){Zs(R,!1);let $=hi[R];pt.a=pt.ta,ss();let _e=en(),Se=U?ct(U):en(),Ae=_e.p.clone().sub(ei(...$.t));U||(Se.p=ei(...$.t).addScaledVector(Ae,1.55),Se.p.y+=1);let it=Se.p.clone().lerp(_e.p,.4);it.y=Math.max(it.y,_e.p.y),Ne={t0:performance.now(),ms:H,A:Se,B:_e,C:it,sai:1}}let wn=(R,U)=>{let H=e.mesa,$=ei(...H.t),_e=new I(Math.cos(H.e)*Math.sin(R),Math.sin(H.e),Math.cos(H.e)*Math.cos(R)).multiplyScalar(H.r).add($);return{p:_e,q:new gn().setFromRotationMatrix(new dt().lookAt(_e,$,new I(0,1,0))),f:Math.atan(Math.tan(H.f*Math.PI/360)*innerHeight/U)*360/Math.PI}},et=null;function Fn(R,U,H=4200,$){Zs("casa",!1),Xs(!1),ss();let _e=en(),Se=wn(R,U),Ae=Se.p.clone().lerp(_e.p,.45);L.uGiz.value=-99,L.uClip.value.set(99,99,99,i.chao-.05),Qt=i.chao-.345,Ne={t0:performance.now()+500,ms:H-500,A:Se,B:_e,C:Ae},et={t0:performance.now()+350,ms:H-350,fim:$},y.position.copy(Se.p),y.quaternion.copy(Se.q),y.fov=Se.f,y.updateProjectionMatrix(),Qe.x=Qe.y=0,Fi(performance.now(),1)}function kt(R){let U=Math.max(0,Math.min(1,(R-et.t0)/et.ms)),H=(vt,tt)=>{let ht=Math.max(0,Math.min(1,(U-vt)/(tt-vt)));return ht*ht*(3-2*ht)},[$,_e]=e.mesa.z,Se=H(0,.58),Ae=e.frente,it=H(.6,1);if(L.uGiz.value=Se>=1?999:$+(_e-$)*Se,it>0&&(L.uClip.value.y=7+(Ae[0]-7)*it,L.uClip.value.z=7+((Ae[1]??Ae[0])-7)*it,it>.35&&Xs(!0),Qt=(i.motor.peAberta??i.chao)-.345),U>=1){let vt=et.fim;et=null,vt&&vt()}}let ss=()=>{Ss=1;let R=Qe.x,U=Qe.y;Fi(performance.now(),1)};function xn(){let R=innerWidth,U=innerHeight;m.setPixelRatio(_),m.setSize(R,U,!1),Vt.setPixelRatio(_),Vt.setSize(R,U),Wt.setSize(R*_,U*_),Tt.r.value.set(R*_,U*_),y.aspect=R/U,y.updateProjectionMatrix(),ui.uniforms.s.value.set(1/(R*_),1/(U*_))}addEventListener("resize",()=>{xn(),Je()},u);let hi={...e.passeio};Object.assign(hi,i.vistas);let Ni=new ze(i.fundo||"#0d1626"),In=new Tn;{let[R,U,H,$]=i.base,_e=new fs,Se=.5;_e.moveTo(R+Se,U),_e.lineTo(H-Se,U),_e.quadraticCurveTo(H,U,H,U+Se),_e.lineTo(H,$-Se),_e.quadraticCurveTo(H,$,H-Se,$),_e.lineTo(R+Se,$),_e.quadraticCurveTo(R,$,R,$-Se),_e.lineTo(R,U+Se),_e.quadraticCurveTo(R,U,R+Se,U);let Ae=new Ot(new Wr(_e,{depth:.3,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:3,curveSegments:10}),new Ht({vertexShader:"varying vec3 n,w;void main(){n=normal;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 n,w;uniform vec3 c;uniform vec4 b;uniform float e;void main(){vec2 q=max(max(b.xy-w.xy,w.xy-b.zw),0.);float s=1.-.55*exp(-dot(q,q)*1.4);gl_FragColor=vec4(c*(n.z>.5?2.5*s:1.3+.5*n.x)/e,1.);}",uniforms:{c:{value:Ni},b:{value:new Dt(...i.pe)},e:ui.uniforms.e}}));Ae.rotation.x=-Math.PI/2,In.add(Ae),In.position.y=i.chao-.345,In.visible=!1,M.add(In)}let Rt=new Ot(new li(2,2),new Ht({depthTest:!1,depthWrite:!1,uniforms:{c:{value:Ni},e:ui.uniforms.e,liso:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 v;uniform vec3 c;uniform float e,liso;void main(){vec2 q=(v-vec2(.42,.46))*vec2(1.3,1.);gl_FragColor=vec4(c*mix(.62+1.15*exp(-dot(q,q)*3.4),1.,liso)/e,1.);}"}));Rt.frustumCulled=!1,Rt.renderOrder=-9,Rt.visible=!1,M.add(Rt);let rn=new Tn;rn.position.y=i.chao-.045;for(let[R,U,H,$]of e.solo||[]){let _e=new Ot(new hs(H-R,1,$-U),In.children[0].material);_e.position.set((R+H)/2,-.5,-(U+$)/2),rn.add(_e)}rn.visible=!1,M.add(rn);let tn=!1,Ut=99,Qt=i.chao-.345;function ni(R){tn=R,In.visible=Rt.visible=R,m.shadowMap.needsUpdate=!0,R||(ot.intensity=Math.max(...mt[gt.tod].sun),rn.visible=!1,L.uClip.value.w=-99),Qt=i.chao-.345,O.visible=ut.visible=Me.visible=!R;for(let U of Ke.children)i.jardim.some(H=>U.material===Q[H])&&(U.visible=!R);M.background=R?null:We.texture;{let U=e.frente;L.uClip.value.y=R?U[0]:99,L.uClip.value.z=R?U[1]??U[0]:99,L.uClipX.value.set(U[2]??999,U[3]??999)}Ut=R?Ut:99,R||(L.uClip.value.x=99),Sn.enabled=!0}function Xs(R){if(e.chale||(R=!1),R!=gt.cut){gt.cut=R,L.uCut.value=R?1:0,Be.visible=!R;for(let U of Ee.children)for(let H of U.children)H.userData.f&&(H.visible=!R);m.shadowMap.needsUpdate=!0}}let Ui="o",Ys=50,pt={t:new I,r:14,a:0,e:0,tt:new I,tr:14,ta:0,te:0},St={p:new I,yaw:0,pit:0,ty:0,tp:0,go:null},on={},_T=null,t_=(R,U)=>new I(Math.cos(U)*Math.sin(R),Math.sin(U),-Math.cos(U)*Math.cos(R));function n_(R){document.querySelectorAll("[data-v]").forEach(U=>U.setAttribute("aria-pressed",U.dataset.v==R)),Gn("#dica").textContent=Ui=="o"?"Arraste para girar. Roda do mouse ou pin\xE7a para aproximar.":"Arraste para olhar. Clique no ch\xE3o para andar e nas portas para entrar."}function Zs(R,U=!0){Je();let H=hi[R];H.n!=null&&(R=R);let $=ei(...H.p),_e=ei(...H.t),Se=()=>{if(et=null,L.uGiz.value=999,Ui=H.o?"o":"w",L.uNear.value=0,rs&&rs.fecha(),on.v0=0,Ys=H.f,Ne=null,!!H.maq!=tn&&ni(!!H.maq),H.maq&&(Ut=H.topo,L.uClip.value.x=Ut),Xs(!!H.cut),H.o){let Ae=$.clone().sub(_e);pt.t.copy(_e),pt.tt.copy(_e),pt.r=pt.tr=Ae.length()*(H.maq?Math.max(1,(innerWidth<820?e.larguraCel||.72:1.62)/y.aspect):1),pt.a=pt.ta=Math.atan2(Ae.x,Ae.z),pt.e=pt.te=Math.asin(Ae.y/pt.r)}else{St.p.copy($),St.go=null,St.fy=null;let Ae=_e.sub($).normalize();St.yaw=St.ty=Math.atan2(Ae.x,-Ae.z),St.pit=St.tp=Math.asin(Ae.y)}n_(R),Ss=1,i.vista&&i.vista(R)};U?Lm(Se):Se()}let mu=new I,i_=(R,U,H)=>(mu.set(R,H,-U).project(y),[(mu.x+1)/2*innerWidth,(1-mu.y)/2*innerHeight,mu.z<1]),Ss=1;function Lm(R){let U=Gn("#veu");U.classList.add("on"),setTimeout(()=>{R(),setTimeout(()=>U.classList.remove("on"),90)},220)}let rs=null,fd=1.6;function dd(R){let U=Pe([R.x,R.y-.35,R.z],[0,-1,0],6);return U&&Math.abs(U.n[1])>.35?R.y-.35-U.t:null}function Dm(R,U,H){for(let $ of[-.35,-1.05]){let _e=Pe([R.x,R.y+$,R.z],[U.x,0,U.z],H+.2);if(_e&&Math.abs(_e.n[1])<.8)return _e;let Se=je&&je([R.x,R.y+$,R.z],[U.x,0,U.z],H+.2);if(Se)return Se}return null}function Nm(R,U){let H=Math.hypot(R,U);if(H<1e-6)return!1;let $=new I(R/H,0,U/H),_e=Dm(St.p,$,H),Se=H;if(_e){let It=new I(_e.n[0],0,_e.n[2]);if(It.lengthSq()<.01)return!1;It.normalize();let qt=$.dot(It);if($.addScaledVector(It,-qt),Se=H*$.length(),Se<1e-5||($.normalize(),Dm(St.p,$,Se)))return!1}let Ae=St.p.clone().addScaledVector($,Se);if(Pe([Ae.x,Ae.y-.5,Ae.z],[0,1,0],.62))return!1;let vt=dd(Ae),tt=St.fy!=null?St.fy-fd:St.p.y-fd,ht=vt===null?9:vt-tt,bt=-Ae.z;return ht>.45||ht<-.75||e.chale&&ht>.06&&bt>1.7&&bt<7.8&&(Ae.x>.2&&Ae.x<5.35||Ae.x>7.3&&Ae.x<12.3&&vt>2.9&&bt>3.5)&&(vt>3||Math.hypot(Ae.x-4.28,bt-3.1)>1.6)&&Math.hypot(Ae.x-3.53,bt-6.94)>1.05?!1:(St.p.x=Ae.x,St.p.z=Ae.z,St.fy=vt+fd,!0)}let da=new Map,pd=0,s_=0;v.addEventListener("pointerdown",R=>{if(!Ne){if(Y){Je();return}v.setPointerCapture(R.pointerId),da.set(R.pointerId,[R.clientX,R.clientY]),pd=0,s_=0,R.button==2&&R.preventDefault()}}),v.addEventListener("contextmenu",R=>R.preventDefault()),v.addEventListener("pointermove",R=>{let U=da.get(R.pointerId);if(!U){if(Ui=="w"&&R.pointerType=="mouse"&&!Y){let _e=v.getBoundingClientRect(),Se=new I((R.clientX-_e.left)/_e.width*2-1,1-(R.clientY-_e.top)/_e.height*2,.5).unproject(y).sub(y.position).normalize(),Ae=rs.acha(y.position,Se,9),it=Ae&&Pe(y.position.toArray(),Se.toArray(),Ae.t);v.style.cursor=Ae&&!it?"pointer":""}return}let H=R.clientX-U[0],$=R.clientY-U[1];if(pd+=Math.abs(H)+Math.abs($),da.size==2){let _e=[...da.values()],Se=Math.hypot(_e[0][0]-_e[1][0],_e[0][1]-_e[1][1]);U[0]=R.clientX,U[1]=R.clientY;let Ae=Math.hypot(_e[0][0]-_e[1][0],_e[0][1]-_e[1][1]);Ui=="o"?pt.tr*=Se/Ae:Ys=Math.max(35,Math.min(90,Ys*Se/Ae));return}if(U[0]=R.clientX,U[1]=R.clientY,Ui=="o")if(R.buttons&2||R.shiftKey){let _e=pt.r*.0011,Se=new I(Math.cos(pt.a),0,-Math.sin(pt.a));pt.tt.addScaledVector(Se,-H*_e),pt.tt.y+=$*_e,pt.tt.y=Math.max(0,Math.min(8,pt.tt.y))}else pt.ta-=H*.0052,pt.te+=$*.0042;else rs.olhou(),St.ty-=H*.0034,St.tp=Math.max(-1.35,Math.min(1.35,St.tp+$*.0034))});let Um=R=>{let U=da.size;if(da.delete(R.pointerId),R.type=="pointerup"&&pd<6&&U==1){let H=v.getBoundingClientRect(),$=new I((R.clientX-H.left)/H.width*2-1,1-(R.clientY-H.top)/H.height*2,.5).unproject(y).sub(y.position).normalize();Ui=="w"&&rs.clique(y.position.clone(),$)}};v.addEventListener("pointerup",Um),v.addEventListener("pointercancel",Um),v.addEventListener("wheel",R=>{R.preventDefault(),!Y&&(Ui=="o"?pt.tr*=Math.exp(R.deltaY*9e-4):Ys=Math.max(35,Math.min(90,Ys+R.deltaY*.02)))},{passive:!1}),addEventListener("keydown",R=>{if(!(R.ctrlKey||R.metaKey||R.altKey)){if(Y)if(R.key=="Escape"||/^(Arrow|[wasd]$)/i.test(R.key))Je();else return;on[R.key.toLowerCase()]=1,Mr&&R.key.startsWith("Arrow")&&document.activeElement.tagName!="BUTTON"&&R.preventDefault()}},u),addEventListener("keyup",R=>on[R.key.toLowerCase()]=0,u),addEventListener("blur",()=>{for(let R in on)on[R]=0},u);{let R=Gn("#vistas");R.replaceChildren();for(let[U,H]of e.botoes){if(!U){R.append(document.createElement("hr"));continue}let $=document.createElement("button");$.dataset.v=U,$.textContent=H,$.onclick=()=>Zs(U),R.append($)}}let gu=()=>{},md=Gn("#zonas");md.replaceChildren(),ln.forEach((R,U)=>{let H=document.createElement("button");H.className="z",H.innerHTML=`<span>${R}</span><i></i>`,H.setAttribute("role","switch"),H.onclick=()=>{Je(),gt.on[U]=gt.on[U]?0:1,ko()},md.append(H)});function ko(){[...md.children].forEach((U,H)=>U.setAttribute("aria-checked",!!gt.on[H]));let R=gt.on.some(Boolean);Gn("#todas").setAttribute("aria-checked",R),Gn("#todas span").textContent=R?"Apagar todas":"Acender todas"}Gn("#foto").onclick=()=>qe(),Gn("#fotoV").onclick=Je,Gn("#fotoG").onclick=()=>{He(),v.toBlob(R=>{let U=document.createElement("a");U.href=URL.createObjectURL(R),U.download=e.nome+" - foto.png",U.click(),setTimeout(()=>URL.revokeObjectURL(U.href),5e3)},"image/png")},Gn("#todas").onclick=()=>{Je();let R=gt.on.some(Boolean)?0:1;gt.on.fill(R),ko()},Gn("#mais").onclick=()=>{let R=Gn("#luzes");R.classList.toggle("aberto"),Gn("#mais").setAttribute("aria-expanded",R.classList.contains("aberto"))},ko(),gu();let gd=performance.now(),xu=0,xd=0,Fm=0,vd=new I,Mr=!1,vu=!1;function Om(){Mr=!0,!vu&&!Y&&(vu=!0,gd=performance.now(),requestAnimationFrame(Fi))}function r_(){Mr=!1}function Fi(R,U){if(!U&&(Y||!Mr)){vu=!1;return}let H=Math.min(.05,(R-gd)/1e3);gd=R,L.uTime.value=R/1e3,ui.uniforms.g.value=(R*.06|0)%97;let $=1-Math.exp(-H*9),_e=!1;for(let tt=0;tt<6;tt++){let ht=gt.on[tt]-gt.lv[tt];Math.abs(ht)>.002&&(gt.lv[tt]=U||Math.abs(ht)<.03?gt.on[tt]:gt.lv[tt]+Math.sign(ht)*Math.min(Math.abs(ht),H*4.5),_e=!0)}if(_e&&st(),Ui=="o"){pt.te=Math.max(.012,Math.min(1.45,pt.te)),pt.tr=Math.max(4,Math.min(tn?64:34,pt.tr)),gt.cut&&!tn&&(pt.ta=Math.max(-1.1,Math.min(1.1,pt.ta))),tn&&(pt.te=Math.max(.12,pt.te),L.uClip.value.x+=(Ut-L.uClip.value.x)*Math.min(1,H*(Ut>L.uClip.value.x?3.2:7))),pt.a+=(pt.ta-pt.a)*$,pt.e+=(pt.te-pt.e)*$,pt.r+=(pt.tr-pt.r)*$,pt.t.lerp(pt.tt,$),y.position.set(pt.t.x+pt.r*Math.cos(pt.e)*Math.sin(pt.a),pt.t.y+pt.r*Math.sin(pt.e),pt.t.z+pt.r*Math.cos(pt.e)*Math.cos(pt.a)),tn||(y.position.y=Math.max(y.position.y,.35));let tt=(on.w||on.arrowup?1:0)-(on.s||on.arrowdown?1:0),ht=(on.d||on.arrowright?1:0)-(on.a||on.arrowleft?1:0);pt.tr*=Math.exp(-tt*H*.8),pt.ta+=ht*H*.7,y.lookAt(pt.t)}else{let tt=(on.w||on.arrowup?1:0)-(on.s||on.arrowdown?1:0),ht=(on.d?1:0)-(on.a?1:0);St.ty+=((on.arrowright?1:0)-(on.arrowleft?1:0))*H*1.6;let bt=(on.shift?3.4:1.9)*H;if(tt||ht){rs.para(),i.vista&&on.v0!==1&&(i.vista(""),on.v0=1);let It=Math.sin(St.yaw)*tt+Math.cos(St.yaw)*ht,qt=-Math.cos(St.yaw)*tt+Math.sin(St.yaw)*ht;rs.barra(It,qt)||Nm((Math.sin(St.yaw)*tt+Math.cos(St.yaw)*ht)*bt,(-Math.cos(St.yaw)*tt+Math.sin(St.yaw)*ht)*bt)}rs.quadro(H,R),St.fy!=null&&(St.p.y+=(St.fy-St.p.y)*Math.min(1,H*10)),St.yaw+=(St.ty-St.yaw)*Math.min(1,$*2),St.pit+=(St.tp-St.pit)*Math.min(1,$*2),y.position.copy(St.p),y.lookAt(vd.copy(St.p).add(t_(St.yaw,St.pit)))}if(et&&kt(R),Ne&&Ct(R),tn){In.position.y+=(Qt-In.position.y)*(U?1:Math.min(1,H*4));let tt=i.chao-.345-In.position.y;ot.intensity=Math.max(...mt[gt.tod].sun)*(et?.36:e.solMaq??1),rn.visible=tt>.05&&Ut>1,L.uClip.value.w=In.position.y+.3,rn.scale.y=Math.max(tt,.01)}let Se=Ne?y.fov:y.aspect<1?Math.min(98,Ys*(Ui=="o"?tn?1.35:1.75:1.2)):Ys;Math.abs(y.fov-Se)>.01&&(y.fov+=(Se-y.fov)*(Ss?1:$),y.updateProjectionMatrix()),_t(U?1:Math.min(1,$*.7));let Ae=mt[gt.tod],it=0,vt=0;y.getWorldDirection(vd);for(let tt of[0,1.2,2.6]){let ht=N(y.position.clone().addScaledVector(vd,tt));ht!=null&&(it+=ht,vt++)}if((Ui=="o"&&!gt.cut||tn)&&(vt=0),Ms=Ae.e0*(vt?Math.max(Ae.min,Math.min(Ae.max,Math.pow(Ae.lr/(it/vt+1e-5),Ae.pw))):tn?gt.tod=="dia"?1.45:1.05:gt.cut&&gt.tod=="dia"?1.5:1),gt.tod!="dia"&&!vt&&!gt.on.some(Boolean)&&(Ms*=gt.tod=="noite"?2.2:1.35),ti+=(Ms-ti)*(Ss||U?1:Math.min(1,H*2.2)),Ss=0,ui.uniforms.e.value=ti,ns.threshold=1.5/ti,Vt.render(H),i.cada&&(tn||Ne)&&!U&&i.cada(i_),!U){if(Y||!Mr){vu=!1;return}if(xu+=H,xd++,xu>2){let tt=xd/xu;xu=xd=0,tt<28&&document.visibilityState=="visible"&&++Fm>=2&&(Fm=0,_>1?_=Math.max(1,_-.25):Me.count>14e3?Me.count=12e3:_>.7&&(_-=.15),xn())}requestAnimationFrame(Fi)}}let a_=R=>{gt.tod!=R&&(gt.tod=R,gu(),Ft(),Ss=1)};rs=Sv({K:e,D:A,cam:y,wk:St,ray:Pe,rayV:je,floorAt:dd,sombra:()=>m.shadowMap.needsUpdate=!0,fade:Lm,ui:()=>i.vista&&i.vista(""),ativo:()=>Ui=="w"&&!Y&&!Ne&&Mr}),await la("Acendendo as luzes",.86),xn(),gt.tod=i.hora(),gu(),Ft(),Zs("inicio",!1),Fi(performance.now(),1),await la("Preparando a maquete",.94),Zs("casa",!1),Fi(performance.now(),1),await la("Pronto",1);let Bm={go:Zs,entrar:Fn,gesso:(R,U)=>{Zs("casa",!1),Xs(!1),L.uGiz.value=-99,L.uClip.value.set(99,99,99,i.chao-.05),Qt=i.chao-.345,Rt.material.uniforms.liso.value=1;let H=wn(R,U);et={t0:performance.now()+1e9,ms:1},Ne={t0:performance.now()+1e9,ms:1,A:H,B:H,C:H.p},Ss=1,Fi(performance.now(),1)},hora:a_,voarPara:jt,chegar:$t,ligar:Om,desligar:r_,sairFoto:Je,ofs:Qe,st:gt,sw:ko,nivel:(R,U,H)=>{Ut=R,Xs(U),Qt=(H??i.chao)-.345;let $=e.frente;if(tn){let _e=e.frenteNivel??99;L.uClip.value.y=U||e.chale?$[0]:_e,L.uClip.value.z=U||e.chale?$[1]??$[0]:_e}m.shadowMap.needsUpdate=!0},fechar:()=>{Mr=!1,Je(),c.abort(),ie&&ie.fechar();let R=v.cloneNode();v.replaceWith(R),m.dispose(),m.forceContextLoss()},girar:(R,U,H,$)=>{let _e=hi.casa,Se=ei(..._e.p),Ae=ei(..._e.t);pt.ta=R,pt.te=U,pt.tt.copy(H?ei(...H):Ae),pt.tr=($||Se.distanceTo(Ae))*Math.max(1,(innerWidth<820?e.larguraCel||.72:1.62)/y.aspect)},quadro:()=>{Ss=1,Fi(performance.now(),1)},lados:(R,U)=>{Qe.tx=R,Qe.ty=U},get voando(){return!!Ne},get maq(){return tn}};return window.__c={api:Bm,K:e,PORTAS:rs,folhas:Ee,verFoto:He,aoP:Sn,revelar:qe,sairFoto:Je,S:M,house:Ke,facade:Be,bed:ut,lawn:Me,out:O,TX:b,leafT:C,mask:P,mats:Q,floorAt:dd,tods:gu,go:Zs,st:gt,setTod:Ft,frame:Fi,o:pt,wk:St,cam:y,TOD:mt,U:L,ray:Pe,V:hi,walk:Nm,key:on,T:xr,R:m,sw:ko,W:ei,fin:ui,expr:()=>ti,snap:()=>{Ss=1,Fi(performance.now(),1),Fi(performance.now(),1)}},Bm}var Av,Sm,Gn,ei,la,sd,Tv,id,Cv=un(()=>{Di();ev();tv();sv();vm();rv();fv();dv();yv();wv();Av=()=>{},Sm="",Gn=i=>document.querySelector(i),ei=(i,e,t)=>new I(i,t,-e),la=(i,e)=>(Av(i,e),new Promise(t=>setTimeout(t,16))),sd=i=>{let e=window.__D,t=e?e[Sm+i]||e[i]:(document.getElementById("d-"+Sm+i)||document.getElementById("d-"+i)).textContent,n=atob(t),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s},Tv=async i=>new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),id=(i,e=!0)=>createImageBitmap(new Blob([sd(i)]),{imageOrientation:e?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"})});var Pv,Rv=un(()=>{Pv={cimento:[[.47,.465,.455],"cimento",[3,3],.85],cobertura:[[.62,.61,.59],"pedra",[1.2,1.2],1.1],concreto:[[.4,.4,.395],"cimento",[3,3],1.5],asfalto:[[.075,.075,.078],"pedra",[.8,.8],1.15],passeio:[[.8,.78,.74],"placas",[2,2],1],guia:[[.5,.49,.47],"pedra",[1.2,1.2],1.1],reboco:[[.84,.815,.765],"reboco",[1.2,1.2],1],teto:[[.88,.87,.85],"reboco",[1.2,1.2],1],estuque:[[.8,.765,.7],"reboco",[1.2,1.2],1],branco:[[.84,.83,.8],null,0,.42],moldura:[[.16,.155,.135],null,0,.45],pingadeira:[[.72,.7,.65],null,0,.5],portac:[[.36,.325,.28],null,0,.45],tijoloesc:[[1.15,1.1,1.06],"tijolos",[1,.96],1],cedro:[[.6,.29,.125],"reguas",[.8,2.4],1],cedrot:[[.5,.24,.1],"madeira",[.6,1.8],1],forrocedro:[[.68,.36,.17],"reguas",[.8,2.4],1],porta:[[.44,.215,.085],"madeira",[.6,1.8],.85],portao:[[.44,.2,.08],"reguas",[1.2,2.4],1],piso:[[.62,.415,.255],"piso",[1.08,3.6],1],ladrilho:[[.66,.6,.49],"placas",[1.2,1.2],.5],teca:[[.46,.205,.085],"madeira",[.6,1.8],.85],teca2:[[.41,.175,.07],"madeira",[.6,1.8],.85],teca3:[[.52,.245,.105],"madeira",[.6,1.8],.8],tecaesc:[[.1,.045,.025],"madeira",[.6,1.8],1],carvalho:[[.7,.47,.265],"madeira",[.6,1.8],.9],nogueira:[[.2,.105,.055],"madeira",[.6,1.8],.75],armario:[[.4,.325,.245],"madeira",[.6,1.8],.9],armario2:[[.27,.215,.155],"madeira",[.6,1.8],.95],armario3:[[.5,.41,.315],"madeira",[.6,1.8],.9],deckc1:[[.3,.27,.235],"madeira",[.3,1.8],1.2],deckc2:[[.37,.33,.29],"madeira",[.3,1.8],1.2],deckc3:[[.24,.215,.19],"madeira",[.3,1.8],1.2],metal:[[.022,.022,.024],null,0,.42,.35],ferragem:[[.022,.022,.024],null,0,.38,.4],preto:[[.022,.022,.022],null,0,.5],inox:[[.6,.605,.61],null,0,.28,1],latao:[[.62,.42,.17],null,0,.28,1],espelho:[[.86,.88,.88],null,0,.03,1],ecra:[[.006,.006,.008],null,0,.1],laca:[[.86,.86,.845],null,0,.32],louca:[[.88,.88,.87],null,0,.14],ceramica:[[.7,.65,.56],null,0,.5],bancada:[[.64,.6,.53],"pedra",[1.2,1.2],.35],agua:[[.42,.58,.58],null,0,.04],lona:[[.86,.85,.81],"tecido",[.25,.25],1],edredom:[[.88,.86,.81],"tecido",[.35,.35],1],manta:[[.6,.44,.21],"tecido",[.25,.25],1],linho:[[.6,.525,.43],"tecido",[.25,.25],1],assento:[[.1,.235,.235],"tecido",[.25,.25],1],azulmar:[[.035,.075,.115],"tecido",[.25,.25],1],tapete:[[.8,.73,.62],"tecido",[.18,.18],1],feltro:[[.012,.18,.075],"tecido",[.06,.06],1],terno1:[[.028,.034,.055],"tecido",[.12,.12],1],terno2:[[.12,.12,.13],"tecido",[.12,.12],1],terno3:[[.012,.012,.015],"tecido",[.12,.12],1],terno4:[[.52,.5,.46],"tecido",[.12,.12],1],livro1:[[.33,.05,.035],null,0,.6],livro2:[[.03,.08,.17],null,0,.6],livro3:[[.62,.5,.29],null,0,.6],tinta1:[[.47,.055,.03],null,0,.6],tinta2:[[.012,.09,.04],null,0,.6],tinta3:[[.62,.44,.07],null,0,.6],garrafav:[[.02,.09,.03],null,0,.07],garrafam:[[.17,.05,.012],null,0,.07],bola1:[[.6,.02,.015],null,0,.08],bola2:[[.75,.43,.01],null,0,.08],bola3:[[.015,.04,.32],null,0,.08],neonr:[[.4,.05,.12],null,0,.5],neona:[[.05,.2,.5],null,0,.5],argamassa:[[.08,.07,.06],"reboco",[1.2,1.2],1.1],pedral1:[[.72,.62,.48],"pedra",[.7,.7],1.1],pedral2:[[.46,.42,.37],"pedra",[.7,.7],1.1],pedral3:[[.82,.76,.64],"pedra",[.7,.7],1.1],pedral4:[[.36,.265,.18],"pedra",[.7,.7],1.1],terra:[[1.5,1.45,1.35],"terra",[1,1],1],seixo:[[.2,.2,.21],"pedra",[.5,.5],.9],gramado:[[.75,.8,.62],"relva",[2,2],1],folha:[[.06,.17,.03],null,0,.42],folha2:[[.105,.235,.045],null,0,.42],folha3:[[.03,.1,.022],null,0,.4],chao:[[1,1,1],"cascalho",[1,1],1],cupula0:[[.85,.78,.66],"tecido",[.25,.25],1],cupula1:[[.85,.78,.66],"tecido",[.25,.25],1],cupula2:[[.85,.78,.66],"tecido",[.25,.25],1],cupula3:[[.85,.78,.66],"tecido",[.25,.25],1],tijolo:[[.56,.225,.115],"pedra",[.6,.6],1.1],junta:[[.62,.56,.48],"reboco",[1.2,1.2],1],lenha:[[.3,.19,.105],"madeira",[.3,.9],1.2],corte:[[.66,.47,.27],null,0,.9]}});var sT,rT,es,Iv=un(()=>{Rv();sT={id:"chale",pre:"",nome:"Chal\xE9 Futuro",arq:"c",lema:"O lugar onde o meu futuro come\xE7a.",obra:[["terr","Terreno","Um gramado plano, com a mata atr\xE1s."],["fund","Funda\xE7\xE3o","Base de concreto com 16 metros de ponta a ponta."],["estr","Estrutura","Madeira inclinada do ch\xE3o at\xE9 o alto do telhado."],["pare","Paredes","Pain\xE9is de madeira nos pisos e nas paredes, e a churrasqueira de tijolo."],["telh","Telhado e janelas","Telhado preto dos dois lados e vidro na frente."],["acab","Acabamento","Cedro na fachada, cozinha montada e guarda-corpo no terra\xE7o."],["jard","Jardim","Caminho de pedra, cascalho e a entrada do carro."],["pronta","Pronta","No fim da tarde, com as luzes acesas."]],area:"160 m\xB2 cobertos",quartos:"1 quarto e s\xF3t\xE3o com cama",texto:["S\xE3o tr\xEAs pisos debaixo de um telhado em A. Embaixo ficam a sala e a cozinha, no meio o quarto e o banheiro, e no alto o s\xF3t\xE3o, onde tamb\xE9m d\xE1 para dormir.","Ao lado tem uma \xE1rea coberta de 9 por 5 metros, com churrasqueira de tijolo, uma mesa grande e duas redes. O escrit\xF3rio e o terra\xE7o ficam em cima dela."],plantas:[["c0","T\xE9rreo"],["c1","1\xBA andar"],["c2","S\xF3t\xE3o"]],numeros:[["16,00 m","de largura"],["10,70 m","de altura"],["45 m\xB2","de lazer coberto"]],niveis:[{id:"casa",nome:"Inteira",topo:99,corte:1,a:.42,e:.36},{id:"n0",nome:"T\xE9rreo",topo:2.22,corte:0,a:.42,e:.92},{id:"n1",nome:"1\xBA andar",topo:4.95,corte:0,a:.42,e:.86},{id:"n2",nome:"S\xF3t\xE3o",topo:7.25,corte:0,a:.42,e:.8}],comodos:[{id:"sala",nome:"Sala",area:"41 m\xB2 com a cozinha",n:0,pino:[1.5,3.2,.9]},{id:"jantar",nome:"Cozinha",area:"com mesa de jantar",n:0,pino:[2.9,6.6,1.1]},{id:"gourmet",nome:"\xC1rea gourmet",area:"45 m\xB2 com as redes",n:0,pino:[12.6,3,1.1]},{id:"redes",nome:"Redes",area:"entre o chal\xE9 e o gourmet",n:0,pino:[8.5,3.4,.7]},{id:"quarto",nome:"Quarto",area:"8,5 m\xB2",n:1,pino:[2.3,2.9,3.7]},{id:"banho",nome:"Banheiro",area:"3,8 m\xB2",n:1,pino:[4.9,6.9,3.9]},{id:"escritorio",nome:"Escrit\xF3rio",area:"15,5 m\xB2",n:1,pino:[10.4,5.4,4.2]},{id:"deck",nome:"Terra\xE7o",area:"32 m\xB2",n:1,pino:[12.2,2.2,3.5]},{id:"sotao",nome:"S\xF3t\xE3o",area:"18 m\xB2",n:2,pino:[3.5,2.7,6.4]}],fora:[{id:"inicio",nome:"Fachada"},{id:"alto",nome:"Do alto"},{id:"fundos",nome:"Fundos"}],base:[-1.7,-3,17.7,10.4],pe:[0,-1,16,7.8],chao:-.45,frente:2.45,jardim:["chao","laje","pedra","pedra2","pedra3","bordadura","terra"],vistas:{inicio:{o:1,t:[7.1,4.9,2],p:[17.5,-17,2.4],f:46},inicioV:{o:1,t:[8.3,-1.6,2],p:[19.6,-27,3.6],f:36},perto:{o:1,t:[6.6,3.6,2.6],p:[12.6,-9.5,3.2],f:46},alto:{o:1,t:[7.6,1.8,1.5],p:[-5.5,-15.5,12],f:46},fundos:{o:1,t:[7.5,4,3.4],p:[17,20,4.4],f:50},casa:{o:1,maq:1,cut:1,topo:99,t:[7.9,3,3.1],p:[19.6,-22.6,14.2],f:38},sala:{p:[3.35,1.75,1.45],t:[1.55,5,1],f:60},jantar:{p:[1.7,3.5,1.45],t:[2.75,7.4,1.1],f:58},quarto:{p:[2,5.1,4.3],t:[2.2,2,3.6],f:66},banho:{p:[5.15,5.5,4.4],t:[4.8,7.6,3.55],f:74},sotao:{p:[3.42,5.35,7],t:[3.55,1.6,6.35],f:62},escritorio:{p:[12.1,4.1,4.7],t:[7.2,5.6,3.95],f:62},deck:{p:[15.4,1.2,4.8],t:[9.4,4.1,4.4],f:56},gourmet:{p:[15.3,.9,1.3],t:[11.3,4.9,.95],f:60},redes:{p:[11,2.7,1.35],t:[8.1,3.5,.65],f:58}},motor:{pre:"",nome:"Chal\xE9 Futuro",chale:!0,zonas:["Sala e cozinha","Quartos e banheiro","Escrit\xF3rio","\xC1rea gourmet","Fachada","Terra\xE7o"],frente:[2.45],mesa:{t:[7.9,3.4,4],r:44,f:27,a:.62,e:.3,z:[-1,11.6]},reflexo:[5,-6,1.6],sol:{c:[6.5,1,2],l:14,a:12},portas:[{b:[1.25,1.54,2.15,1.57,.01,2.1],nome:["Varanda","Sala"]},{b:[6.955,4.8,7,5.6,.01,2.1],nome:["Sala","Redes e gourmet"]},{b:[4.55,5.94,5.35,5.98,.01,2.1],nome:["Sala","Despensa"]},{b:[1.77,5.385,2.57,5.42,2.81,4.9],nome:["Quarto","Closet"]},{b:[3.22,4.42,3.26,5.22,2.81,4.9],nome:["Quarto","Corredor"]},{b:[4.44,5.475,5.24,5.515,2.81,4.9],nome:["Corredor","Banheiro"]},{b:[6.135,4.17,6.18,4.97,3.21,5.25],nome:["Corredor","Escrit\xF3rio"]},{b:[3.12,5.26,3.88,5.3,5.61,7.65],sempre:1,nome:["S\xF3t\xE3o","Escada"]},{tipo:"dobra",tudo:1,m:.05,b:[8.56,3.755,11.96,3.805,3.22,5.5],f:[[8.56,3.755,9.41,3.805,3.22,5.5],[9.41,3.755,10.26,3.805,3.22,5.5],[10.26,3.755,11.11,3.805,3.22,5.5],[11.11,3.755,11.96,3.805,3.22,5.5]],nome:["Terra\xE7o","Escrit\xF3rio"]}],escadas:[{nome:["Descer para a sala","Subir para os quartos"],p:[[3.4,1.9,0],[4.1,4.85,2.8]],pino:[4.9,3,1.3],pinos:[[4.9,2.6,1.3],[4.3,3.6,3.7]]},{nome:["Descer para o quarto","Subir para o s\xF3t\xE3o"],p:[[3.6,5.8,2.8],[3.5,5.75,5.6]],pino:[3.5,6.9,4],pinos:[[3.5,6.9,3.9],[3.5,6.7,6.5]]},{nome:["Descer para a \xE1rea gourmet","Subir para o terra\xE7o"],p:[[8.3,5.9,0],[13.2,5.2,3.2]],pino:[10.5,7.8,1.4],pinos:[[9.2,7.2,1.2],[12.6,6.9,4.1]]}],terreno:{b:[-13,-15,29,21],z:-.45,c:[8,3],furo:1,perto:[-3,-9,17,8],casa:[0,1.5,16,8],semMata:(i,e)=>i>-19&&i<35&&e>-34&&e<27||e<-20&&Math.abs(i-11)<9+(-e-20)*.35,semArbusto:(i,e)=>i>-16&&i<32&&e>-24&&e<24||e<-15&&Math.abs(i-11)<8},canteiros:{capim:[[-2.4,-4.2],[-1.7,-3.9,.9],[-2.9,-7.9],[-2.35,-8.6,.85],[-2.95,-5,.8]],buxo:[[-1.45,-.35],[-.55,-4.9],[-.2,-7.6],[-1.5,-8.7],[-1.35,1.05,.8]],agave:[[-.35,-6.2],[0,-6.8],[-1.2,-5.6],[-.4,-.55]],lavanda:[[-2.2,-6.9],[-1.7,-7.4],[-2.5,-5.4],[-1,-6.7],[-1.7,.3],[-.9,-8.3,.8],[-1,-4.4,.8],[-2.7,-6.2,.9],[-.1,-5.7,.7]]},botoes:[["frente","Frente"],["garagem","Garagem"],["alto","Do alto"],["fundos","Fundos"],["corte","Corte"],[],["sala","Sala"],["jantar","Cozinha"],["quarto","Quarto"],["banho","Banheiro"],["sotao","S\xF3t\xE3o"],["escritorio","Escrit\xF3rio"],["deck","Terra\xE7o"],["gourmet","Gourmet"],["redes","Redes"]],passeio:{frente:{o:1,t:[7.2,3,3.6],p:[3.2,-16.4,1.75],f:52},garagem:{o:1,t:[9.5,1,1.3],p:[15.5,-14.5,4.6],f:50},alto:{o:1,t:[7,1.5,1.5],p:[-7,-14,13],f:46},fundos:{o:1,t:[7.5,4,2.6],p:[16.5,19,4.2],f:50},corte:{o:1,cut:1,t:[3.5,3.6,4.35],p:[3.5,-11.2,3.6],f:52},sala:{p:[3.05,1.85,1.6],t:[.9,5.2,1],f:74},jantar:{p:[2.6,3.9,1.6],t:[2.5,7.6,1.05],f:76},quarto:{p:[1.95,5,4.35],t:[2.3,1.7,3.5],f:80},banho:{p:[5.05,5.65,4.4],t:[4.9,7.7,3.6],f:84},sotao:{p:[3.35,6.1,7.2],t:[3.55,1.6,6.55],f:80},escritorio:{p:[6.75,4.15,4.75],t:[10.9,5.7,4.05],f:76},deck:{p:[14.9,2.1,4.65],t:[9.4,4.2,4.2],f:70},gourmet:{p:[8.6,1.9,1.3],t:[14,5.2,.85],f:72},redes:{p:[11.3,1.9,1.35],t:[8,3.3,.6],f:74}}}},rT={id:"estreita",pre:"e-",nome:"Casa Estreita",arq:"e",lema:"Minimalista e luminosa.",obra:[["terr","Terreno","Lote de 8 metros de frente e 25 de fundo."],["esca","Escava\xE7\xE3o","O subsolo fica 3 metros abaixo do t\xE9rreo."],["fund","Funda\xE7\xE3o","Paredes de concreto no subsolo e base do resto da casa."],["estr","Estrutura","Pilares e lajes de concreto, com escoras de madeira."],["pare","Paredes","Tijolo no t\xE9rreo e no andar de cima."],["telh","Cobertura e reboco","Lajes cobertas e paredes rebocadas."],["acab","Acabamento","Muro claro e tijolo escuro no andar de cima."],["jard","Jardim","Plantas junto ao muro, cal\xE7ada e rua."],["pronta","Pronta","No fim da tarde, vista pela lateral."]],area:"260 m\xB2 cobertos",quartos:"3 quartos",texto:["O terreno tem 8 metros de frente e 25 de fundo. A garagem d\xE1 para a rua. Depois v\xEAm a sala com a cozinha, o p\xE1tio com churrasqueira e, l\xE1 atr\xE1s, o escrit\xF3rio e uma su\xEDte com closet.","Em cima h\xE1 mais dois quartos. A sala de jogos fica no subsolo, atr\xE1s de uma porta escondida na parede de pedra."],plantas:[["e1","T\xE9rreo"],["e2","Andar de cima"],["e0","Subsolo"]],numeros:[["8 \xD7 25 m","de terreno"],["3","quartos"],["1 vaga","na garagem"]],niveis:[{id:"casa",nome:"Inteira",topo:99,corte:1,pe:-3.12,a:-.38,e:.34},{id:"n0",nome:"Subsolo",topo:-.42,corte:0,pe:-3.12,a:-.5,e:.86,alvo:[8.6,4,-2.2],r:17},{id:"n1",nome:"T\xE9rreo",topo:2.25,corte:0,pe:-.2,a:-.3,e:.95,r:33},{id:"n2",nome:"Em cima",topo:5.35,corte:0,pe:-.2,a:-.3,e:.86,alvo:[8.6,3,3.6],r:24}],comodos:[{id:"jogos",nome:"Sala de jogos",area:"25 m\xB2",n:0,pino:[8.6,4.6,-1.7]},{id:"sala",nome:"Sala",area:"36 m\xB2 com a cozinha",n:1,pino:[10,4.2,.9]},{id:"cozinha",nome:"Cozinha",area:"com mesa para seis",n:1,pino:[5.2,3.2,1.2]},{id:"gourmet",nome:"Gourmet",area:"balc\xE3o, churrasqueira e pia",n:1,pino:[14.4,6.2,1.2]},{id:"patio",nome:"P\xE1tio",area:"deck e jardim",n:1,pino:[16.2,2.2,1.6]},{id:"escritorio",nome:"Escrit\xF3rio",area:"8 m\xB2",n:1,pino:[17.7,6.3,1.3]},{id:"suite",nome:"Su\xEDte do jardim",area:"20 m\xB2",n:1,pino:[21.4,2.2,1]},{id:"closet",nome:"Closet",area:"10 m\xB2",n:1,pino:[20.9,6.4,1.5]},{id:"banho",nome:"Banheiro da su\xEDte",area:"6 m\xB2",n:1,pino:[23.7,6.4,1.3]},{id:"quarto1",nome:"Quarto da rua",area:"16 m\xB2",n:2,pino:[4.2,2.6,4.2]},{id:"quarto2",nome:"Quarto do p\xE1tio",area:"14 m\xB2",n:2,pino:[12.7,3.6,4.2]}],fora:[{id:"inicio",nome:"Fachada"},{id:"alto",nome:"Do alto"},{id:"fundos",nome:"Fundos"}],base:[-1.3,-1.3,26.3,9.3],pe:[0,0,25,8],chao:-.2,jardim:["chao","asfalto","passeio","guia"],vistas:{inicio:{o:1,t:[4.6,3.9,2.7],p:[-8.4,-6.6,2.5],f:50},perto:{o:1,t:[4,3.6,2.8],p:[-6,-5,2.6],f:50},alto:{o:1,t:[12.8,3.2,.6],p:[27,-13.5,15.5],f:46},fundos:{o:1,t:[14,4,1.6],p:[31.5,-4.5,8.6],f:46},casa:{o:1,maq:1,cut:1,topo:99,t:[12.4,4,1.1],p:[4.6,-31.4,13.2],f:36},jogos:{p:[5.7,5.1,-1.5],t:[9.6,2.9,-2],f:64},sala:{p:[12.35,3.75,1.45],t:[7.4,2.75,1.05],f:64},cozinha:{p:[6.6,5,1.55],t:[4.2,2.2,1.1],f:70},gourmet:{p:[13.1,3.4,1.5],t:[15.6,7,1],f:66},patio:{p:[12.95,3.9,1.55],t:[17.6,1.9,.85],f:66},escritorio:{p:[16.55,5.1,1.5],t:[18.3,7.2,1.05],f:72},suite:{p:[19.5,4.35,1.5],t:[22,1.2,.85],f:68},closet:{p:[20.86,4.95,1.5],t:[20.86,7.4,1.2],f:78},banho:{p:[24.62,5.03,1.6],t:[23.15,7.3,.88],f:74},quarto1:{p:[3.1,4.6,4.75],t:[4.6,1,4],f:68},quarto2:{p:[11.2,1.7,4.75],t:[13.3,4.6,4],f:68}},motor:{pre:"e-",nome:"Casa Estreita",materiais:Pv,tampaFrente:!0,zonas:["Sala e cozinha","Quartos de cima","Su\xEDte e escrit\xF3rio","P\xE1tio e gourmet","Entrada e garagem","Sala de jogos"],mesa:{t:[12.6,4,1.3],r:52,f:27,a:-.58,e:.56,z:[-3.6,7]},solMaq:.5,larguraCel:.92,frenteNivel:-.26,peAberta:-3.12,solo:[[0,1.66,3.7,8],[12.6,.32,25,8]],frente:[-1.64,-.3,12.76,14.8],secao:[3.7,12.65,-3.1,0],reflexo:[-4,-3,1.8],sol:{c:[10.5,3,1],l:20,a:15},solido:"reboco teto estuque piso cimento concreto cobertura ladrilho tijoloesc cedro cedrot forrocedro argamassa tijolo junta portao pedral1 pedral2 pedral3 pedral4 teca teca2 teca3 carvalho nogueira armario armario2 armario3 deckc1 deckc2 deckc3 bancada laca louca linho azulmar edredom gramado terra passeio asfalto guia chao inox portao branco tapete",perto:/^(porta|ferragem|pp.*|moldura)$/,portas:[{b:[.155,3.72,.205,4.62,0,2.1],nome:["Rua","Entrada"]},{b:[1.66,3.75,1.7,4.65,.01,2.1],nome:["Entrada","Hall"]},{b:[1.78,1.215,2.58,1.255,.01,2.1],nome:["Despensa","Hall"]},{b:[3.59,3.93,3.63,4.73,.01,2.1],nome:["Hall","Cozinha"]},{b:[4.3,1.305,5.1,1.345,.01,2.1],nome:["Lavabo","Cozinha"]},{b:[5.43,1.305,6.44,1.36,.01,2.405],pedra:1,m:.1,ate:[[11.9,1.85,-3],null],nome:["Sala de jogos","Sala"]},{b:[5.4,2.3,5.445,3.1,-2.99,-.9],nome:["Dep\xF3sito","Sala de jogos"]},{b:[5.63,1.855,6.17,1.9,-2.99,-.9],nome:["Lavabo","Sala de jogos"]},{b:[5.61,5.96,5.67,6.86,.01,2.1],nome:["Garagem","Jardim"]},{tipo:"basc",tudo:1,b:[.135,5.02,.2,7.77,.01,2.4],m:.02,nome:["Rua","Garagem"]},{b:[5.905,1.4,5.945,2.2,3.21,5.3],nome:["Quarto da rua","Corredor"]},{b:[5.905,2.62,5.945,3.42,3.21,5.3],nome:["Quarto da rua","Banheiro"]},{b:[10.805,1.45,10.845,2.25,3.21,5.3],nome:["Corredor","Quarto do p\xE1tio"]},{b:[10.805,2.62,10.845,3.42,3.21,5.3],nome:["Banheiro","Quarto do p\xE1tio"]},{b:[11.58,1.145,12.42,1.185,3.21,5.32],so:1,nome:["o closet","o closet"]},{b:[22.8,4.805,23.53,4.845,.01,2.1],nome:["Su\xEDte","Banheiro da su\xEDte"]},{tipo:"corre",b:[20.26,4.64,21.42,4.69,.01,2.43],m:.05,d:[[1.14,0]],nome:["Su\xEDte","Closet"]},{tipo:"corre",b:[12.68,2.34,12.73,4.26,.02,2.6],f:[[12.675,2.34,12.735,3.3,.02,2.6],[12.675,3.3,12.735,4.26,.02,2.6]],d:[[0,-.9],[0,.9]],nome:["Sala","P\xE1tio"]},{tipo:"corre",b:[16.21,5.39,16.265,6.31,.02,2.3],d:[[0,.87]],nome:["Gourmet","Escrit\xF3rio"]},{tipo:"corre",b:[16.76,4.815,17.68,4.87,.02,2.3],d:[[.87,0]],nome:["P\xE1tio","Escrit\xF3rio"]},{tipo:"corre",b:[19.065,1.31,19.12,3.45,.02,2.6],f:[[19.065,1.31,19.12,2.38,.02,2.6],[19.065,2.38,19.12,3.45,.02,2.6]],d:[[0,-1],[0,1]],nome:["P\xE1tio","Su\xEDte"]}],escadas:[{nome:["Descer para a sala","Subir para os quartos"],p:[[12.15,1.75,0],[6.35,1.9,3.2]],pino:[11.6,.7,1.2],pinos:[[11.7,.7,1.2],[7.2,.7,3.9]]},{nome:["Descer para a sala de jogos","Subir para a sala"],p:[[11.9,1.85,-3],[5.95,2.1,0]],pino:[11,.7,-1.8],pinos:[[7,.7,.6],[11,.7,-1.7]]}],terreno:{b:[-14,-16,32,24],z:-.05,c:[12.5,4],furo:14,rua:-5.8,perto:[0,0,25,8],casa:[0,0,25,8],semRelva:(i,e)=>i>-9.3&&i<.05||i>-.05&&i<25.05&&e>-.05&&e<8.05,semMata:(i,e)=>i>-15&&i<36&&e>-15&&e<21||Math.abs(i+5.8)<8.5,semArbusto:(i,e)=>i>-13&&i<34&&e>-13&&e<19||Math.abs(i+5.8)<6},gramados:[[17.2,.95,18.78,3.35,-.118,900]],fora:[["asfalto",-9.2,-190,-2.45,-16,-.17],["asfalto",-9.2,24,-2.45,190,-.17],["passeio",-2.3,-190,0,-16,-.05],["passeio",-2.3,24,0,190,-.05],["guia",-2.45,-190,-2.3,-16,-.045],["guia",-2.45,24,-2.3,190,-.045]],canteiros:{capim:[[.9,-1.1],[4.2,-1.15,.9],[4.9,-1.4,.8],[8.8,-1.15],[13.6,-1.15,.9],[14.4,-1.05],[19.5,-1.15],[1.2,9.15,.9],[9,9.15],[26.2,2],[26.2,6,.9]],buxo:[[2.1,-1.15],[3.1,-1.05,.8],[6.4,-1.15],[7.4,-1.1,.85],[11.2,-1.15],[12.2,-1.05,.8],[16.5,-1.15],[17.6,-1.15,.9],[22,-1.15],[23.2,-1.05,.8],[3,9.15],[5,9.15,.8],[12,9.15],[16,9.15],[26.2,4]],agave:[[1.5,-1.7,.8],[5.7,-1.65,.8],[10,-1.55,.8],[15.5,-1.55,.8]],lavanda:[[2.6,-1.7],[3.6,-1.75,.9],[6.9,-1.7],[8,-1.75,.8],[11.7,-1.7],[13,-1.65,.9]]},botoes:[["inicio","Rua"],["alto","Do alto"],["fundos","Fundos"],[],["sala","Sala"],["cozinha","Cozinha"],["jogos","Sala de jogos"],["gourmet","Gourmet"],["patio","P\xE1tio"],["escritorio","Escrit\xF3rio"],["suite","Su\xEDte"],["closet","Closet"],["banho","Banheiro"],["quarto1","Quarto da rua"],["quarto2","Quarto do p\xE1tio"]],passeio:{}}},es={chale:sT,estreita:rT}});async function Lv(i,e,t){let n=i.getContext("webgl2",{alpha:!1,antialias:!1});if(!n)return null;let s={},r=t.length-1;await Promise.all([...t,"linhas","altura"].map(async p=>{let v=new Image;v.src=e[p],await v.decode(),s[p]=v})),i.width=s[t[0]].naturalWidth,i.height=s[t[0]].naturalHeight;let a=(p,v)=>{let m=n.createShader(p);if(n.shaderSource(m,v),n.compileShader(m),!n.getShaderParameter(m,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(m));return m},o=n.createProgram();n.attachShader(o,a(n.VERTEX_SHADER,`#version 300 es
out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q;gl_Position=vec4(q*2.-1.,0.,1.);}`)),n.attachShader(o,a(n.FRAGMENT_SHADER,aT)),n.linkProgram(o),n.useProgram(o),n.bindVertexArray(n.createVertexArray()),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE);let l={};for(let p in s){let v=l[p]=n.createTexture();n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,v),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,s[p]),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),p=="linhas"&&(n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR))}let c=p=>n.getUniformLocation(o,p),u=Object.fromEntries(["p","modo","L","viva"].map(p=>[p,c(p)]));["A","B","linhas","altura"].forEach((p,v)=>n.uniform1i(c(p),v));let f=(p,v)=>{n.activeTexture(n.TEXTURE0+p),n.bindTexture(n.TEXTURE_2D,l[v])};f(2,"linhas"),f(3,"altura");let h=!1,d=(p,v=1)=>{if(h)return;p=Math.max(0,Math.min(r,p));let m=Math.min(r-1,Math.floor(p)),g=p-m,_=t[m+1];f(0,t[m]),f(1,_),n.viewport(0,0,i.width,i.height),n.uniform1f(u.p,Math.max(0,Math.min(1,(g-.12)/.76))),n.uniform1f(u.modo,m==0||_=="esca"||_=="pronta"?0:_=="aberta"?3:_=="jard"?2:1),n.uniform1f(u.L,m==0?Math.min(v*1.4-.05,1.35-Math.max(0,g-.05)*1.75):-1),n.uniform1f(u.viva,m==0?1-Math.max(0,(g-.82)/.18):0),n.drawArrays(n.TRIANGLES,0,3)};return d(0,0),{pinta:d,N:r,larga(){h=!0;let p=n.getExtension("WEBGL_lose_context");p&&p.loseContext()}}}var aT,Dv=un(()=>{aT=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D A,B,linhas,altura;uniform float p,modo,L,viva,tempo;
float s(float a,float b,float x){return smoothstep(a,b,x);}
float cai(float a,float b,float x){return 1.-smoothstep(a,b,x);}
float h21(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
void main(){vec4 T=texture(altura,v);float m=T.g,h=T.r/max(m,.02);vec3 a=texture(A,v).rgb,b=texture(B,v).rgb;float w;
if(modo<.5)w=s(0.,1.,p);
else if(modo<1.5){float j=.05*(ns(v*vec2(90.,50.))-.5),F=p*1.22-.11,d=cai(F-.06,F+.02,h+j);w=mix(s(.15,.85,p),d,step(.02,m));}
else if(modo<2.5){float d=v.x*.55+(1.-v.y)*.45+.10*(ns(v*vec2(16.,9.))-.5);w=cai(p*1.4-.2-.12,p*1.4-.2+.02,d);}
else{w=s(-.08,.08,p*1.2-.1-(1.-v.y));}
vec3 c=mix(a,b,w);
if(modo>2.5)c+=vec3(1.,.8,.55)*exp(-abs(p*1.2-.1-(1.-v.y))*60.)*.16*m*s(0.,.1,p)*cai(.9,1.,p);
if(viva>0.){vec2 l=texture(linhas,v).rg,b1=textureLod(linhas,v,2.).rg,b2=textureLod(linhas,v,4.).rg;
float lh=l.g/max(l.r,.01)*.62,h1=b1.g/max(b1.r,.01)*.62,h2=b2.g/max(b2.r,.01)*.62;
#define V(q) (cai(L-.03,L+.03,q)*(1.+1.2*exp(-abs(q-L)*16.)*cai(.98,1.1,L)))
float g=l.r*.8*V(lh)+b1.r*.45*V(h1)+b2.r*.55*V(h2);g=1.4*(1.-exp(-g*.95));vec3 az=vec3(.36,.74,1.);
c=mix(c,az*.62,m*cai(L-.02,L+.02,h)*.12*viva);c=1.-(1.-c)*(1.-min(az*g*viva*1.05,1.));}
o=vec4(c,1.);}`});var Uv,Nv=un(()=>{Uv={c:{sala:[41.7,59.7],jantar:[48.1,56.3],gourmet:[73.4,62],redes:[60.9,62.4],quarto:[43.4,46.4],banho:[53.1,44.2],escritorio:[67.1,43.9],deck:[72.5,49.4],sotao:[46.4,32.8]},cm:{sala:[24.7,51.5],jantar:[35.2,50.1],gourmet:[74.8,52.2],redes:[55.7,52.5],quarto:[27.3,45.9],banho:[43.5,44.8],escritorio:[65.9,44.7],deck:[72.8,47.1],sotao:[32,40.2]},e:{jogos:[48.8,57.3],sala:[51.9,47.5],cozinha:[40.3,46.5],gourmet:[62.2,45.3],patio:[67.2,46.6],escritorio:[69.8,45.2],suite:[81.1,49.9],closet:[77.3,44.6],banho:[84.1,45.7],quarto1:[37.4,34],quarto2:[58.3,34]},em:{jogos:[38.3,49.7],sala:[42.5,46.1],cozinha:[26.3,45.8],gourmet:[57,45.2],patio:[62.7,45.7],escritorio:[67.5,45.1],suite:[80.6,46.8],closet:[77.7,44.8],banho:[86.7,45.2],quarto1:[22.2,41.3],quarto2:[51.1,41.3]}}});var wm,Fv=un(()=>{wm={chale:{papel:"#f4f3f3",noite:"#171012",tinta:"#21171a",acento:"#915b3b",cinza:"#675158"},estreita:{papel:"#f4f4f3",noite:"#171410",tinta:"#211d17",acento:"#8c5c3b",cinza:"#675f51"}}});var vT=l_(()=>{Cv();Iv();Dv();Nv();Fv();var Em=Object.values(es),rt=i=>document.querySelector(i),ua=i=>[...document.querySelectorAll(i)],Gs=document.body,cT=location.hash.includes("teste"),Tm={},uT="3fcccc4f",ad=i=>Tm[i]||(Tm[i]=new Promise((e,t)=>{let n=document.createElement("script");n.src=i+(location.protocol=="file:"?"":"?"+uT),n.onload=()=>{n.remove(),e()},n.onerror=()=>{n.remove(),delete Tm[i],t(Error("N\xE3o baixou "+i))},document.head.append(n)})),_r=matchMedia("(prefers-reduced-motion:reduce)").matches,Vv=i=>new Promise(e=>setTimeout(e,_r?Math.min(i,60):i)),Bo=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.innerHTML=t),n};function ha(i,e,t=!0){let n=i.querySelector("img.on");if(n&&n.dataset.s==e)return Promise.resolve();let s=i._n=(i._n||0)+1,r=new Image;return r.alt="",r.dataset.s=e,r.src=e,r.decode().catch(()=>{}).then(()=>{i._n==s&&(t||(r.style.transition="none"),i.append(r),r.getBoundingClientRect(),r.classList.add("on"),i.querySelectorAll("img").forEach(a=>{a!==r&&setTimeout(()=>a.remove(),t?700:0)}))})}var _s="tarde",Zt={e:""},rd=0,Mi={projetos:0,casa:1,foto:2,passeio:2},ld=()=>innerWidth/innerHeight<.8,fu=i=>i.arq+(ld()?"m":""),cd=i=>[...i.comodos,...i.fora],od=(i,e,t=_s)=>`fotos/${i.pre+e}_${t}.webp`;function Gv(i,e){let t=ld(),n=t?780/1688:16/9,s=i.parentElement,r=s.clientWidth,a=s.clientHeight;if(!r)return;let o=Math.max(r,a*n),l=o/n;return i.style.cssText=`width:${o}px;height:${l}px;left:${(r-o)*(t?.5:.72)}px;top:${(a-l)*(t?.36:e.arq=="c"?.2:.42)}px`,[o,l,i.offsetLeft,i.offsetTop,r,a]}var zo=new Set;try{performance.getEntriesByType("navigation")[0]?.type!="reload"&&JSON.parse(sessionStorage.obra||"[]").forEach(i=>zo.add(i))}catch{}var hT=i=>{zo.add(i.id);try{sessionStorage.obra=JSON.stringify([...zo])}catch{}},ud=i=>`casas/${fu(i.c)}_${i.fim}.webp`,fT=i=>{let e=wm[i.id]||wm.chale;for(let t in e)document.documentElement.style.setProperty("--"+t,e[t])},Ws=[Em[0]].map(i=>{let e=Bo("section","vez",`<div class="palco"><div class="fotos"></div></div><div class="som"></div><div class="tit"><h2>${i.nome}</h2><p>${i.area}</p><a class="bt" href="#${i.id}">Ver a casa</a></div>`),t=Bo("button","canto");e.append(t);let n={c:i,s:e,fim:"pronta",palco:e.querySelector(".palco"),base:e.querySelector(".fotos"),b:t,f:null};return t.onclick=()=>n.f?ys(n):rt("#galeria").scrollIntoView({behavior:_r?"auto":"smooth"}),n.rot=()=>{t.textContent=n.f?"Pular":"Projetos",t.classList.toggle("desce",!n.f)},e.querySelector("a").onclick=s=>{s.preventDefault(),vr({e:"casa",c:i.id})},n.rot(),rt("#p-projetos").prepend(e),n}),ts={c:null,s:rt("#hero"),fim:"aberta",palco:rt("#palco"),base:rt("#base"),b:rt("#pulaJ"),f:null,rot(){}};rt("#pulaJ").onclick=()=>ys(ts);rt("#grade").replaceChildren(...Em.map(i=>{let e=Bo("a","casa",`<img src="fotos/${i.pre}inicio_tarde.webp" alt="" width="1600" height="900"><div><h3>${i.nome}</h3><p>${i.area}, ${i.quartos}</p></div>`);return e.href="#"+i.id,e.onclick=t=>{t.preventDefault(),vr({e:"casa",c:i.id})},e}));async function Hv(i){if(i.f||zo.has(i.c.id)||_r)return;let e=i.c,t=fu(e),n=i.f={cv:document.createElement("canvas")};i.s.classList.add("toca"),i.rot();try{if(await ha(i.base,`casas/${t}_vazio.webp`,!1),await ad(`dados/abre-${t}.js`),i.f!=n)return;let s=["vazio",...e.obra.map(l=>l[0])];if(i.fim=="aberta"&&s.push("aberta"),n.m=await Lv(n.cv,window.__A[t],s),i.f!=n){n.m&&n.m.larga();return}if(!n.m)throw Error("sem webgl2");i.palco.append(n.cv);let r=0,a=0,o=l=>{if(i.f!=n)return;a&&!document.hidden&&(r+=Math.min(.05,(l-a)/1e3)),a=l;let c=Math.max(0,(r-2.1)/1.02);n.m.pinta(c,Math.min(1,r/1.8)),c>=n.m.N+.3?ys(i):requestAnimationFrame(o)};requestAnimationFrame(o)}catch(s){console.warn(s),i.f==n&&ys(i)}}function ys(i,e){let t=i.f;i.f=null,t&&hT(i.c),i.s.classList.remove("toca"),i.rot();let n=ha(i.base,ud(i),!1);t&&t.cv.isConnected&&(e?(t.cv.remove(),t.m.larga()):n.then(()=>{t.cv.classList.add("sai"),setTimeout(()=>{t.cv.remove(),t.m.larga()},700)}))}var Ov=new IntersectionObserver(i=>i.forEach(e=>{let t=Ws.find(n=>n.s==e.target);e.isIntersecting&&Zt.e=="projetos"&&!Mi[Zt.e]?Hv(t):!e.isIntersecting&&t.f&&ys(t,!0)}),{threshold:.55});function Wv(){Ws.forEach(i=>{Gv(i.palco,i.c),i.f||ha(i.base,zo.has(i.c.id)||_r?ud(i):`casas/${fu(i.c)}_vazio.webp`,!1)})}function dT(i){let e=["g","p","p"],t=["p","p","p"],n=["p a","g dir","p b"],s=[],r=[e,t,n,t],a=0,o=0;for(;a<i.length;){let l=i.length-a,c=l==1?["l"]:l==2?["m","m"]:l==4&&o%2?["m","m","m","m"]:r[o%4];o++,c.forEach(u=>s.push([i[a++],u]))}return s}var qv=new IntersectionObserver(i=>{let e=0;i.filter(t=>t.isIntersecting).sort((t,n)=>t.boundingClientRect.top-n.boundingClientRect.top||t.boundingClientRect.left-n.boundingClientRect.left).forEach(t=>{t.target.style.setProperty("--d",Math.min(e++,5)*.06+"s"),t.target.classList.add("viu"),qv.unobserve(t.target)})},{threshold:.08}),Bv=i=>i.forEach(e=>{e.classList.add("ent"),qv.observe(e)}),Hs=null;function pT(i){if(Hs==i)return;Hs=i,rt("#jNome").textContent=i.nome,rt("#jTexto").innerHTML=i.texto.map(n=>`<p>${n}</p>`).join(""),ts.c=i,rt("#base").replaceChildren(),ha(rt("#base"),zo.has(i.id)||_r?ud(ts):`casas/${fu(i)}_vazio.webp`,!1),rt("#ambs").replaceChildren(...i.comodos.map(n=>{let s=Bo("button","",`<span>${n.nome}</span>`);return s.dataset.c=n.id,s.onclick=()=>vr({e:"foto",c:i.id,id:n.id}),s})),rt("#faixa").replaceChildren(...dT(cd(i)).map(([n,s])=>{let r=Bo("button",s,`<img src="${od(i,n.id,"tarde")}" alt="" loading="lazy" width="1600" height="900"><b>${n.nome}</b>`);return r.dataset.c=n.id,r.onclick=()=>vr({e:"foto",c:i.id,id:n.id}),r})),Bv(ua("#faixa>*"));let e=rt("#volta video");e.poster=`casas/${i.arq}_volta.jpg`,e.src=`casas/${i.arq}_volta.mp4`;let t=rt("#plantas");t.dataset.n=i.id,t.replaceChildren(),ad("dados/plantas.js").then(()=>{Hs==i&&(t.replaceChildren(...i.plantas.map(([n,s])=>{let r=Bo("figure","",`<div class="rola">${window.__P[n]}</div><figcaption>${s}</figcaption>`);return r.querySelector("svg").viewBox.baseVal.width>1500&&r.classList.add("largo"),r})),Bv(ua("#plantas>*")),Cm())})}function Xv(){if(!Hs||Zt.e=="projetos")return;let i=Gv(rt("#palco"),Hs);if(!i)return;let[e,t,n,s,r]=i,a=Uv[fu(Hs)],o=[],l=rt("#hero .tit").getBoundingClientRect(),c=rt("#hero").getBoundingClientRect(),u=r>1e3;for(let f of rt("#ambs").children){let[h,d]=a[f.dataset.c],p=h/100*e+n,v=d/100*t+s;f.style.left=h+"%",f.style.top=d+"%";let m=p<l.right-c.left+24&&v>l.top-c.top-24;f.hidden=p<22||p>r-22||m||o.some(g=>Math.hypot(g[0]-p,g[1]-v)<(u?34:40)),f.hidden||o.push([p,v]),f.classList.toggle("esq",p>r-190)}}function Cm(){ua("#plantas svg").forEach(i=>{let e=i.getBoundingClientRect().width;e&&i.style.setProperty("--u",(i.viewBox.baseVal.width/e).toFixed(3)+"px")})}new IntersectionObserver(i=>i.forEach(e=>{let t=rt("#volta video");e.isIntersecting&&!_r&&!t.dataset.parou?t.play().catch(()=>{}):t.pause()}),{threshold:.2}).observe(rt("#volta"));rt("#volta").onclick=()=>{let i=rt("#volta video");i.paused?(delete i.dataset.parou,i.play().catch(()=>{})):(i.dataset.parou=1,i.pause()),rt("#volta").setAttribute("aria-label",i.paused?"Girar a casa":"Parar a casa")};function Yv(i=!0){let e=es[Zt.c],t=cd(e),n=t.findIndex(s=>s.id==Zt.id);rt("#fNome").textContent=t[n].nome,rt("#fConta").textContent=`${n+1} de ${t.length}`,rt("#andaAqui").hidden=n>=e.comodos.length,rt("#tela").classList.toggle("inteira",n>=e.comodos.length);for(let s of[1,-1]){let r=new Image;r.src=od(e,t[(n+s+t.length)%t.length].id)}return ha(rt("#tela"),od(e,Zt.id),i).then(Rm)}var Rm=()=>{let i=rt("#tela");i.scrollLeft=(i.scrollWidth-i.clientWidth)/2},hu=i=>{let e=cd(es[Zt.c]),t=e.findIndex(n=>n.id==Zt.id);vr({e:"foto",c:Zt.c,id:e[(t+i+e.length)%e.length].id})};rt("#ante").onclick=()=>hu(-1);rt("#prox").onclick=()=>hu(1);rt("#andaAqui").onclick=()=>vr({e:"passeio",c:Zt.c,id:Zt.id});rt("#anda").onclick=()=>vr({e:"passeio",c:Hs.id});{let i=null,e=rt("#fotoUI");e.addEventListener("touchstart",t=>{i=t.touches.length==1&&rt("#tela").scrollWidth<=rt("#tela").clientWidth+4?t.touches[0].clientX:null},{passive:!0}),e.addEventListener("touchend",t=>{if(i==null)return;let n=t.changedTouches[0].clientX-i;Math.abs(n)>60&&hu(n<0?1:-1)})}var Pn=null,uu=null,ca=null,Zv=0,Pm=(i,e)=>{Zv=e,rt("#carga b").textContent=i,rt("#carga i").style.transform=`scaleX(${e})`},mT=i=>({motor:i.motor,vistas:i.vistas,base:i.base,pe:i.pe,chao:i.chao,jardim:i.jardim,hora:()=>_s,aviso:(e,t)=>Pm("Abrindo a casa",t||Math.min(.82,Zv+.17)),cada:null,vista:e=>{let t=ua("#vistas [data-v]").find(n=>n.dataset.v==e);ua("#vistas [data-v]").forEach(n=>n.setAttribute("aria-pressed",n==t)),t&&(rt("#onde").textContent=t.textContent)}});function $v(i){if(ca==i&&uu)return uu;let e=uu;return ca=i,uu=(async()=>{if(e&&await e.catch(()=>{}),Pn&&(Pn.fechar(),Pn=null,await Vv(60)),ca!=i||(Pm("Baixando a casa",.04),await Promise.all([ad("dados/comum-3d.js"),ad(`dados/${i.id}-3d.js`)]),ca!=i))throw Error("trocou");let t=await Ev(mT(i));return Pn=t,rt("#mais").onclick=null,t.st.tod!=_s&&t.hora(_s),t})()}async function gT(i){let e=es[Zt.c],t=e.comodos.some(n=>n.id==Zt.id)?Zt.id:"sala";if(rt("#tela").classList.remove("inteira"),du(),rt("#onde").textContent=e.comodos.find(n=>n.id==t).nome,Gs.classList.remove("viu3d"),ha(rt("#tela"),od(e,t),!1).then(Rm),!(Pn&&ca==e)){Gs.classList.add("carregando");try{await $v(e)}catch(n){ca==e&&(uu=null,console.error(n),window.__erro=String(n.stack),i==rd&&Pm("O 3D n\xE3o abriu neste aparelho. As fotos continuam dispon\xEDveis.",0));return}finally{(Pn&&ca==e||i!=rd)&&Gs.classList.remove("carregando")}}i==rd&&(Pn.st.tod!=_s&&Pn.hora(_s),Pn.go(t,!1),Pn.lados(0,0),Pn.quadro(),Pn.ligar(),Gs.classList.add("viu3d"))}var Jv=[["#onde","#vistas"],["#mais","#luzes"]],du=()=>Jv.forEach(([i,e])=>{rt(e).classList.remove("aberto"),rt(i).setAttribute("aria-expanded",!1)});Jv.forEach(([i,e])=>rt(i).addEventListener("click",t=>{let n=!rt(e).classList.contains("aberto");du(),n&&(rt(e).classList.add("aberto"),rt(i).setAttribute("aria-expanded",!0))}));rt("#cena").addEventListener("pointerdown",du);rt("#vistas").addEventListener("click",du);var Kv=()=>ua("[data-t]").forEach(i=>i.setAttribute("aria-pressed",i.dataset.t==_s));ua("[data-t]").forEach(i=>i.onclick=async()=>{let e=i.dataset.t;e!=_s&&(_s=e,Kv(),Zt.e=="foto"&&Yv(),Zt.e=="passeio"&&Pn&&(rt("#veu").classList.add("on"),await Vv(230),Pn.hora(_s),setTimeout(()=>rt("#veu").classList.remove("on"),90)))});Kv();var xT=i=>i.e=="projetos"?"":"#"+i.c+(i.e=="foto"?"/"+i.id:i.e=="passeio"?"/andar"+(i.id?"/"+i.id:""):""),hd=i=>xT(i)||location.pathname+location.search;function jv(){let i=location.hash.slice(1).split("/"),e=es[i[0]];return e?i[1]=="andar"?{e:"passeio",c:e.id,id:e.comodos.some(t=>t.id==i[2])?i[2]:void 0}:cd(e).some(t=>t.id==i[1])?{e:"foto",c:e.id,id:i[1]}:{e:"casa",c:e.id}:{e:"projetos"}}var Qv=i=>Mi[i.e]==2?{e:"casa",c:i.c}:{e:"projetos"};function vr(i){let e=Mi[Zt.e],t=Mi[i.e];history[t>e?"pushState":"replaceState"]({n:(history.state?.n||0)+(t>e?1:0)},"",hd(i)),pu(i)}function Im(){if(Mi[Zt.e])if(history.state?.n>0)history.back();else{let i=Qv(Zt);history.replaceState({n:0},"",hd(i)),pu(i)}}var zv={},Am=[];function pu(i){let e=Zt,t=++rd,n=e.e?Mi[e.e]:-1,s=Mi[i.e];n>=0&&n<2&&(zv[n?e.c:"projetos"]=scrollY),s>n&&(Am[n]=document.activeElement),Zt=i,s&&pT(es[i.c]),fT(s?es[i.c]:Em[0]),Gs.dataset.estado=i.e,Gs.dataset.n=s,document.documentElement.classList.toggle("preso",s==2),rt("#pagina").inert=s==2,rt("#fotoUI").inert=i.e!="foto",rt("#passeio").inert=i.e!="passeio",rt("#voltar").setAttribute("aria-label",s==2?"Voltar para "+Hs.nome:"Voltar para os projetos"),document.title=s?es[i.c].nome+" | House Projects":"House Projects",e.e=="passeio"&&i.e!="passeio"&&(Gs.classList.remove("carregando","viu3d"),setTimeout(()=>{Zt.e!="passeio"&&Pn&&Pn.desligar()},500)),(n==-1&&s==2||n==1&&s==1&&e.c!=i.c)&&scrollTo(0,0),s<2&&(n!=2||s==0)&&scrollTo({top:(s<n||n==-1&&!s)&&zv[s?i.c:"projetos"]||0,behavior:"instant"}),s==0?(Wv(),Ws.forEach(r=>{Ov.unobserve(r.s),Ov.observe(r.s)})):Ws.forEach(r=>{r.f&&ys(r,!0)}),i.e=="casa"?Hv(ts):ts.f&&ys(ts,!0),s&&(Xv(),Cm()),i.e=="foto"&&Yv(e.e=="foto"),i.e=="passeio"&&gT(t),e_(),s<n&&Am[s]?.isConnected?Am[s].focus({preventScroll:!0}):s>n&&n>=0&&rt("#voltar").focus({preventScroll:!0})}addEventListener("popstate",()=>{history.state||history.replaceState({n:0},""),pu(jv())});rt("#voltar").onclick=Im;rt("#logo").onclick=i=>{if(i.preventDefault(),!Mi[Zt.e]){scrollTo({top:0,behavior:_r?"auto":"smooth"});return}let e=Mi[Zt.e];history.state?.n>=e?history.go(-e):(history.replaceState({n:0},"",hd({e:"projetos"})),pu({e:"projetos"}))};addEventListener("keydown",i=>{if(!(i.ctrlKey||i.metaKey||i.altKey))if(i.key=="Escape"){let e=Ws.find(t=>t.f);rt(".aberto")?du():ts.f?ys(ts):Mi[Zt.e]?Im():e&&ys(e)}else Zt.e=="foto"&&i.key=="ArrowRight"?hu(1):Zt.e=="foto"&&i.key=="ArrowLeft"&&hu(-1)});var e_=()=>{let i=Mi[Zt.e],e=scrollY;if(Gs.classList.toggle("claro",i<2&&e>innerHeight-64),_r||i>1)return;let t=i?rt("#palco"):Ws[0].palco,n=(i?ts:Ws[0]).s,s=Math.max(0,1-e/(innerHeight*.55));if(n.querySelectorAll(".tit,.canto").forEach(r=>{r.style.opacity=e>4?s:"",r.style.pointerEvents=s<.3?"none":""}),e<innerHeight*1.1&&(t.style.transform=`translate3d(0,${(e*.22).toFixed(1)}px,0)`),i){let r=rt("#volta"),a=r.getBoundingClientRect();a.bottom>0&&a.top<innerHeight&&(r.firstElementChild.style.transform=`translate3d(0,${(-(1-a.bottom/(innerHeight+a.height))*10.7).toFixed(2)}%,0)`)}};addEventListener("scroll",e_,{passive:!0});var kv=ld();addEventListener("resize",()=>{let i=ld();i!=kv&&(kv=i,[...Ws,ts].forEach(e=>e.f&&ys(e,!0)),Hs&&ha(rt("#base"),ud(ts),!1)),Zt.e=="projetos"&&Wv(),Xv(),Cm(),Rm(),Pn&&Pn.lados(0,0)});if(cT)Gs.classList.add("teste"),$v(location.hash.includes("teste-e")?es.estreita:es.chale).then(()=>window.__pronto=1).catch(i=>{window.__erro=String(i.stack)});else{history.scrollRestoration="manual";let i=jv();history.state?.n==null&&(Mi[i.e]==2?[{e:"projetos"},Qv(i),i]:Mi[i.e]?[{e:"projetos"},i]:[i]).forEach((t,n)=>history[n?"pushState":"replaceState"]({n},"",hd(t))),pu(i),window.__site={ir:vr,sobe:Im,get R(){return Zt},get motor(){return Pn},T0:Ws}}});vT();})();
