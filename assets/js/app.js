(()=>{var fu=0,sl=1,pu=2;var mh=1,mu=2,pn=3,On=0,Le=1,ke=2,Nn=0,Oi=1,Dr=2,rl=3,ol=4,gu=5,Qn=100,_u=101,xu=102,vu=103,yu=104,Mu=200,Su=201,bu=202,Eu=203,ea=204,na=205,wu=206,Tu=207,Au=208,Ru=209,Cu=210,Iu=211,Pu=212,Du=213,Lu=214,ia=0,sa=1,ra=2,Hi=3,oa=4,aa=5,ca=6,la=7,gh=0,Uu=1,Nu=2,Fn=0,Fu=1,Ou=2,Bu=3,zu=4,ku=5,Hu=6,Tc=7;var _h=300,Vi=301,Gi=302,ha=303,ua=304,so=306,da=1e3,ti=1001,fa=1002,Oe=1003,Vu=1004;var Qs=1005;var je=1006,Mo=1007;var ei=1008;var xn=1009,xh=1010,vh=1011,As=1012,Ac=1013,ni=1014,tn=1015,Gs=1016,Rc=1017,Cc=1018,Wi=1020,yh=35902,Mh=1021,Sh=1022,$e=1023,bh=1024,Eh=1025,Bi=1026,Xi=1027,Ic=1028,Pc=1029,wh=1030,Dc=1031;var Lc=1033,Ar=33776,Rr=33777,Cr=33778,Ir=33779,pa=35840,ma=35841,ga=35842,_a=35843,xa=36196,va=37492,ya=37496,Ma=37808,Sa=37809,ba=37810,Ea=37811,wa=37812,Ta=37813,Aa=37814,Ra=37815,Ca=37816,Ia=37817,Pa=37818,Da=37819,La=37820,Ua=37821,Pr=36492,Na=36494,Fa=36495,Th=36283,Oa=36284,Ba=36285,za=36286;var Lr=2300,ka=2301,So=2302,al=2400,cl=2401,ll=2402;var Gu=3200,Wu=3201;var Ah=0,Xu=1,Ln="",Ce="srgb",Qi="srgb-linear",ro="linear",ne="srgb";var gi=7680;var hl=519,qu=512,Yu=513,$u=514,Rh=515,Zu=516,Ju=517,Ku=518,Qu=519,Ha=35044;var ul="300 es",gn=2e3,Ur=2001,Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dl=1234567,Ms=Math.PI/180,Rs=180/Math.PI;function en(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Se[i&255]+Se[i>>8&255]+Se[i>>16&255]+Se[i>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Uc(i,t){return(i%t+t)%t}function ju(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function td(i,t,e){return i!==t?(e-i)/(t-i):0}function Ss(i,t,e){return(1-e)*i+e*t}function ed(i,t,e,n){return Ss(i,t,1-Math.exp(-e*n))}function nd(i,t=1){return t-Math.abs(Uc(i,t*2)-t)}function id(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function sd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function rd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function od(i,t){return i+Math.random()*(t-i)}function ad(i){return i*(.5-Math.random())}function cd(i){i!==void 0&&(dl=i);let t=dl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ld(i){return i*Ms}function hd(i){return i*Rs}function ud(i){return(i&i-1)===0&&i!==0}function dd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function te(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ch={DEG2RAD:Ms,RAD2DEG:Rs,generateUUID:en,clamp:_e,euclideanModulo:Uc,mapLinear:ju,inverseLerp:td,lerp:Ss,damp:ed,pingpong:nd,smoothstep:id,smootherstep:sd,randInt:rd,randFloat:od,randFloatSpread:ad,seededRandom:cd,degToRad:ld,radToDeg:hd,isPowerOfTwo:ud,ceilPowerOfTwo:dd,floorPowerOfTwo:fd,setQuaternionFromProperEuler:pd,normalize:te,denormalize:Ye},ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],w=s[1],b=s[4],v=s[7],D=s[2],R=s[5],I=s[8];return r[0]=o*_+a*w+c*D,r[3]=o*m+a*b+c*R,r[6]=o*f+a*v+c*I,r[1]=l*_+h*w+u*D,r[4]=l*m+h*b+u*R,r[7]=l*f+h*v+u*I,r[2]=d*_+p*w+g*D,r[5]=d*m+p*b+g*R,r[8]=d*f+p*v+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bo.makeScale(t,e)),this}rotate(t){return this.premultiply(bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bo=new Wt;function Ih(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){let i=Cs("canvas");return i.style.display="block",i}var fl={};function vs(i){i in fl||(fl[i]=!0,console.warn(i))}function gd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _d(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var $t={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(i.r=_n(i.r),i.g=_n(i.g),i.b=_n(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ln?ro:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pl=[.64,.33,.3,.6,.15,.06],ml=[.2126,.7152,.0722],gl=[.3127,.329],_l=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[Qi]:{primaries:pl,whitePoint:gl,transfer:ro,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:ml,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:pl,whitePoint:gl,transfer:ne,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:ml,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});var _i,Va=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_i===void 0&&(_i=Cs("canvas")),_i.width=t.width,_i.height=t.height;let n=_i.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_i}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_n(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_n(e[n]/255)*255):e[n]=_n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vd=0,Nr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=en(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Eo(s[o].image)):r.push(Eo(s[o]))}else r=Eo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Eo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yd=0,Ie=class i extends Bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=je,o=ei,a=$e,c=xn,l=i.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=en(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case da:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case da:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=_h;Ie.DEFAULT_ANISOTROPY=1;var ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(p+1)/2,D=(f+1)/2,R=(h+d)/4,I=(u+_)/4,P=(g+m)/4;return b>v&&b>D?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=I/n):v>D?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=P/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=I/r,s=P/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Bn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ie(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Nr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fr=class extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==p||h!==g){let m=1-a,f=c*d+l*p+h*g+u*_,w=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let D=Math.sqrt(b),R=Math.atan2(D,f*w);m=Math.sin(m*R)/D,a=Math.sin(a*R)/D}let v=a*w;if(c=c*m+d*v,l=l*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-a*p,t[e+2]=l*g+h*p+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wo.copy(this).projectOnVector(t),this.sub(wo)}reflect(t){return this.sub(wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wo=new A,vl=new nn,yn=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(We.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(We.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=We.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,We):We.fromBufferAttribute(r,o),We.applyMatrix4(t.matrixWorld),this.expandByPoint(We);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),js.copy(n.boundingBox)),js.applyMatrix4(t.matrixWorld),this.union(js)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,We),We.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),tr.subVectors(this.max,ls),xi.subVectors(t.a,ls),vi.subVectors(t.b,ls),yi.subVectors(t.c,ls),An.subVectors(vi,xi),Rn.subVectors(yi,vi),Xn.subVectors(xi,yi);let e=[0,-An.z,An.y,0,-Rn.z,Rn.y,0,-Xn.z,Xn.y,An.z,0,-An.x,Rn.z,0,-Rn.x,Xn.z,0,-Xn.x,-An.y,An.x,0,-Rn.y,Rn.x,0,-Xn.y,Xn.x,0];return!To(e,xi,vi,yi,tr)||(e=[1,0,0,0,1,0,0,0,1],!To(e,xi,vi,yi,tr))?!1:(er.crossVectors(An,Rn),e=[er.x,er.y,er.z],To(e,xi,vi,yi,tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,We).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(We).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ln=[new A,new A,new A,new A,new A,new A,new A,new A],We=new A,js=new yn,xi=new A,vi=new A,yi=new A,An=new A,Rn=new A,Xn=new A,ls=new A,tr=new A,er=new A,qn=new A;function To(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qn.fromArray(i,r);let a=s.x*Math.abs(qn.x)+s.y*Math.abs(qn.y)+s.z*Math.abs(qn.z),c=t.dot(qn),l=e.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Md=new yn,hs=new A,Ao=new A,ii=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);let e=hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(Ao)),this.expandByPoint(hs.copy(t.center).sub(Ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hn=new A,Ro=new A,nr=new A,Cn=new A,Co=new A,ir=new A,Io=new A,Xa=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hn.copy(this.origin).addScaledVector(this.direction,e),hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ro.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(Ro);let r=t.distanceTo(e)*.5,o=-this.direction.dot(nr),a=Cn.dot(this.direction),c=-Cn.dot(nr),l=Cn.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ro).addScaledVector(nr,d),p}intersectSphere(t,e){hn.subVectors(t.center,this.origin);let n=hn.dot(this.direction),s=hn.dot(hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hn)!==null}intersectTriangle(t,e,n,s,r){Co.subVectors(e,t),ir.subVectors(n,t),Io.crossVectors(Co,ir);let o=this.direction.dot(Io),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cn.subVectors(this.origin,t);let c=a*this.direction.dot(ir.crossVectors(Cn,ir));if(c<0)return null;let l=a*this.direction.dot(Co.cross(Cn));if(l<0||c+l>o)return null;let h=-a*Cn.dot(Io);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Mi.setFromMatrixColumn(t,0).length(),r=1/Mi.setFromMatrixColumn(t,1).length(),o=1/Mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sd,t,bd)}lookAt(t,e,n){let s=this.elements;return Ne.subVectors(t,e),Ne.lengthSq()===0&&(Ne.z=1),Ne.normalize(),In.crossVectors(n,Ne),In.lengthSq()===0&&(Math.abs(n.z)===1?Ne.x+=1e-4:Ne.z+=1e-4,Ne.normalize(),In.crossVectors(n,Ne)),In.normalize(),sr.crossVectors(Ne,In),s[0]=In.x,s[4]=sr.x,s[8]=Ne.x,s[1]=In.y,s[5]=sr.y,s[9]=Ne.y,s[2]=In.z,s[6]=sr.z,s[10]=Ne.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],w=n[3],b=n[7],v=n[11],D=n[15],R=s[0],I=s[4],P=s[8],E=s[12],y=s[1],C=s[5],W=s[9],B=s[13],z=s[2],K=s[6],k=s[10],it=s[14],G=s[3],st=s[7],dt=s[11],vt=s[15];return r[0]=o*R+a*y+c*z+l*G,r[4]=o*I+a*C+c*K+l*st,r[8]=o*P+a*W+c*k+l*dt,r[12]=o*E+a*B+c*it+l*vt,r[1]=h*R+u*y+d*z+p*G,r[5]=h*I+u*C+d*K+p*st,r[9]=h*P+u*W+d*k+p*dt,r[13]=h*E+u*B+d*it+p*vt,r[2]=g*R+_*y+m*z+f*G,r[6]=g*I+_*C+m*K+f*st,r[10]=g*P+_*W+m*k+f*dt,r[14]=g*E+_*B+m*it+f*vt,r[3]=w*R+b*y+v*z+D*G,r[7]=w*I+b*C+v*K+D*st,r[11]=w*P+b*W+v*k+D*dt,r[15]=w*E+b*B+v*it+D*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+_*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],w=u*m*l-_*d*l+_*c*p-a*m*p-u*c*f+a*d*f,b=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,v=h*_*l-g*u*l+g*a*p-o*_*p-h*a*f+o*u*f,D=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,R=e*w+n*b+s*v+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=w*I,t[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*I,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*f+n*c*f)*I,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*I,t[4]=b*I,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*I,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*f-e*c*f)*I,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*I,t[8]=v*I,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*f-e*u*f)*I,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*f+e*a*f)*I,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*I,t[12]=D*I,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*I,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,_=o*h,m=o*u,f=a*u,w=c*l,b=c*h,v=c*u,D=n.x,R=n.y,I=n.z;return s[0]=(1-(_+f))*D,s[1]=(p+v)*D,s[2]=(g-b)*D,s[3]=0,s[4]=(p-v)*R,s[5]=(1-(d+f))*R,s[6]=(m+w)*R,s[7]=0,s[8]=(g+b)*I,s[9]=(m-w)*I,s[10]=(1-(d+_))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Mi.set(s[0],s[1],s[2]).length(),o=Mi.set(s[4],s[5],s[6]).length(),a=Mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xe.copy(this);let l=1/r,h=1/o,u=1/a;return Xe.elements[0]*=l,Xe.elements[1]*=l,Xe.elements[2]*=l,Xe.elements[4]*=h,Xe.elements[5]*=h,Xe.elements[6]*=h,Xe.elements[8]*=u,Xe.elements[9]*=u,Xe.elements[10]*=u,e.setFromRotationMatrix(Xe),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=gn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(a===gn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ur)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=gn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,p=(n+s)*h,g,_;if(a===gn)g=(o+r)*u,_=-2*u;else if(a===Ur)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Mi=new A,Xe=new ee,Sd=new A(0,0,0),bd=new A(1,1,1),In=new A,sr=new A,Ne=new A,yl=new ee,Ml=new nn,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ed=0,Sl=new A,Si=new nn,un=new ee,rr=new A,us=new A,wd=new A,Td=new nn,bl=new A(1,0,0),El=new A(0,1,0),wl=new A(0,0,1),Tl={type:"added"},Ad={type:"removed"},bi={type:"childadded",child:null},Po={type:"childremoved",child:null},Pe=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=en(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new A,e=new sn,n=new nn,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Wt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.multiply(Si),this}rotateOnWorldAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.premultiply(Si),this}rotateX(t){return this.rotateOnAxis(bl,t)}rotateY(t){return this.rotateOnAxis(El,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return Sl.copy(t).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bl,t)}translateY(t){return this.translateOnAxis(El,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(us,rr,this.up):un.lookAt(rr,us,this.up),this.quaternion.setFromRotationMatrix(un),s&&(un.extractRotation(s.matrixWorld),Si.setFromRotationMatrix(un),this.quaternion.premultiply(Si.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tl),bi.child=t,this.dispatchEvent(bi),bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ad),Po.child=t,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tl),bi.child=t,this.dispatchEvent(bi),bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Td,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Pe.DEFAULT_UP=new A(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=new A,dn=new A,Do=new A,fn=new A,Ei=new A,wi=new A,Al=new A,Lo=new A,Uo=new A,No=new A,Fo=new ie,Oo=new ie,Bo=new ie,Un=class i{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qe.subVectors(t,e),s.cross(qe);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qe.subVectors(s,e),dn.subVectors(n,e),Do.subVectors(t,e);let o=qe.dot(qe),a=qe.dot(dn),c=qe.dot(Do),l=dn.dot(dn),h=dn.dot(Do),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fn.x),c.addScaledVector(o,fn.y),c.addScaledVector(a,fn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Fo.setScalar(0),Oo.setScalar(0),Bo.setScalar(0),Fo.fromBufferAttribute(t,e),Oo.fromBufferAttribute(t,n),Bo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fo,r.x),o.addScaledVector(Oo,r.y),o.addScaledVector(Bo,r.z),o}static isFrontFacing(t,e,n,s){return qe.subVectors(n,e),dn.subVectors(t,e),qe.cross(dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),qe.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ei.subVectors(s,n),wi.subVectors(r,n),Lo.subVectors(t,n);let c=Ei.dot(Lo),l=wi.dot(Lo);if(c<=0&&l<=0)return e.copy(n);Uo.subVectors(t,s);let h=Ei.dot(Uo),u=wi.dot(Uo);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ei,o);No.subVectors(t,r);let p=Ei.dot(No),g=wi.dot(No);if(g>=0&&p<=g)return e.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(wi,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Al.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Al,a);let f=1/(m+_+d);return o=_*f,a=d*f,e.copy(n).addScaledVector(Ei,o).addScaledVector(wi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},or={h:0,s:0,l:0};function zo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=Uc(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zo(o,r,t+1/3),this.g=zo(o,r,t),this.b=zo(o,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Ph[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_n(t.r),this.g=_n(t.g),this.b=_n(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return $t.fromWorkingColorSpace(be.copy(this),t),Math.round(_e(be.r*255,0,255))*65536+Math.round(_e(be.g*255,0,255))*256+Math.round(_e(be.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(be.copy(this),e);let n=be.r,s=be.g,r=be.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(be.copy(this),e),t.r=be.r,t.g=be.g,t.b=be.b,t}getStyle(t=Ce){$t.fromWorkingColorSpace(be.copy(this),t);let e=be.r,n=be.g,s=be.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(or);let n=Ss(Pn.h,or.h,e),s=Ss(Pn.s,or.s,e),r=Ss(Pn.l,or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},be=new Ot;Ot.NAMES=Ph;var Rd=0,zn=class extends Bn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=en(),this.name="",this.blending=Oi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=na,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ze=class extends zn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var fe=new A,ar=new ot,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ha,this.updateRanges=[],this.gpuType=tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ye(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ye(e,this.array)),e}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ye(e,this.array)),e}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ye(e,this.array)),e}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ye(e,this.array)),e}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array),r=te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ha&&(t.usage=this.usage),t}};var Br=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zr=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cd=0,ze=new ee,ko=new Pe,Ti=new A,Fe=new yn,ds=new yn,ge=new A,ve=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=en(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ih(t)?zr:Br)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,n){return ze.makeTranslation(t,e,n),this.applyMatrix4(ze),this}scale(t,e,n){return ze.makeScale(t,e,n),this.applyMatrix4(ze),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fe.setFromBufferAttribute(r),this.morphTargetsRelative?(ge.addVectors(this.boundingBox.min,Fe.min),this.boundingBox.expandByPoint(ge),ge.addVectors(this.boundingBox.max,Fe.max),this.boundingBox.expandByPoint(ge)):(this.boundingBox.expandByPoint(Fe.min),this.boundingBox.expandByPoint(Fe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(Fe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ds.setFromBufferAttribute(a),this.morphTargetsRelative?(ge.addVectors(Fe.min,ds.min),Fe.expandByPoint(ge),ge.addVectors(Fe.max,ds.max),Fe.expandByPoint(ge)):(Fe.expandByPoint(ds.min),Fe.expandByPoint(ds.max))}Fe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ge.fromBufferAttribute(a,l),c&&(Ti.fromBufferAttribute(t,l),ge.add(Ti)),s=Math.max(s,n.distanceToSquared(ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new A,c[P]=new A;let l=new A,h=new A,u=new A,d=new ot,p=new ot,g=new ot,_=new A,m=new A;function f(P,E,y){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[P].add(_),a[E].add(_),a[y].add(_),c[P].add(m),c[E].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,E=w.length;P<E;++P){let y=w[P],C=y.start,W=y.count;for(let B=C,z=C+W;B<z;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let b=new A,v=new A,D=new A,R=new A;function I(P){D.fromBufferAttribute(s,P),R.copy(D);let E=a[P];b.copy(E),b.sub(D.multiplyScalar(D.dot(E))).normalize(),v.crossVectors(R,E);let C=v.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,C)}for(let P=0,E=w.length;P<E;++P){let y=w[P],C=y.start,W=y.count;for(let B=C,z=C+W;B<z;B+=3)I(t.getX(B+0)),I(t.getX(B+1)),I(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new A,r=new A,o=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ge.fromBufferAttribute(t,e),ge.normalize(),t.setXYZ(e,ge.x,ge.y,ge.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new we(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rl=new ee,Yn=new Xa,cr=new ii,Cl=new A,lr=new A,hr=new A,ur=new A,Ho=new A,dr=new A,Il=new A,fr=new A,Yt=class extends Pe{constructor(t=new ve,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ho.fromBufferAttribute(u,t),o?dr.addScaledVector(Ho,h):dr.addScaledVector(Ho.sub(e),h))}e.add(dr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(cr.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(cr,Cl)===null||Yn.origin.distanceToSquared(Cl)>(t.far-t.near)**2))&&(Rl.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,D=b;v<D;v+=3){let R=a.getX(v),I=a.getX(v+1),P=a.getX(v+2);s=pr(this,f,t,n,l,h,u,R,I,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let w=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);s=pr(this,o,t,n,l,h,u,w,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,D=b;v<D;v+=3){let R=v,I=v+1,P=v+2;s=pr(this,f,t,n,l,h,u,R,I,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let w=m,b=m+1,v=m+2;s=pr(this,o,t,n,l,h,u,w,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Id(i,t,e,n,s,r,o,a){let c;if(t.side===Le?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===On,a),c===null)return null;fr.copy(a),fr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fr);return l<e.near||l>e.far?null:{distance:l,point:fr.clone(),object:i}}function pr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,lr),i.getVertexPosition(c,hr),i.getVertexPosition(l,ur);let h=Id(i,t,e,n,lr,hr,ur,Il);if(h){let u=new A;Un.getBarycoord(Il,lr,hr,ur,u),s&&(h.uv=Un.getInterpolatedAttribute(s,a,c,l,u,new ot)),r&&(h.uv1=Un.getInterpolatedAttribute(r,a,c,l,u,new ot)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new A,materialIndex:0};Un.getNormal(lr,hr,ur,d.normal),h.face=d,h.barycoord=u}return h}var kn=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function g(_,m,f,w,b,v,D,R,I,P,E){let y=v/I,C=D/P,W=v/2,B=D/2,z=R/2,K=I+1,k=P+1,it=0,G=0,st=new A;for(let dt=0;dt<k;dt++){let vt=dt*C-B;for(let Lt=0;Lt<K;Lt++){let wt=Lt*y-W;st[_]=wt*w,st[m]=vt*b,st[f]=z,l.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[f]=R>0?1:-1,h.push(st.x,st.y,st.z),u.push(Lt/I),u.push(1-dt/P),it+=1}}for(let dt=0;dt<P;dt++)for(let vt=0;vt<I;vt++){let Lt=d+vt+K*dt,wt=d+vt+K*(dt+1),O=d+(vt+1)+K*(dt+1),nt=d+(vt+1)+K*dt;c.push(Lt,wt,nt),c.push(wt,O,nt),G+=6}a.addGroup(p,G,E),p+=G,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Re(i){let t={};for(let e=0;e<i.length;e++){let n=qi(i[e]);for(let s in n)t[s]=n[s]}return t}function Pd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var Dd={clone:qi,merge:Re},Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends zn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=Pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},kr=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Dn=new A,Pl=new ot,Dl=new ot,Ee=class extends kr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z)}getViewSize(t,e){return this.getViewBounds(t,Pl,Dl),e.subVectors(Dl,Pl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ai=-90,Ri=1,qa=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ee(Ai,Ri,t,e);s.layers=this.layers,this.add(s);let r=new Ee(Ai,Ri,t,e);r.layers=this.layers,this.add(r);let o=new Ee(Ai,Ri,t,e);o.layers=this.layers,this.add(o);let a=new Ee(Ai,Ri,t,e);a.layers=this.layers,this.add(a);let c=new Ee(Ai,Ri,t,e);c.layers=this.layers,this.add(c);let l=new Ee(Ai,Ri,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Hr=class extends Ie{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Vi,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ya=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Nn});r.uniforms.tEquirect.value=e;let o=new Yt(s,r),a=e.minFilter;return e.minFilter===ei&&(e.minFilter=je),new qa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Vo=new A,Nd=new A,Fd=new Wt,mn=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vo.subVectors(n,e).cross(Nd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fd.getNormalMatrix(t),s=this.coplanarPoint(Vo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$n=new ii,mr=new A,Is=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,o=new mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],w=s[13],b=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,m-p,v-f).normalize(),n[1].setComponents(c+r,d+l,m+p,v+f).normalize(),n[2].setComponents(c+o,d+h,m+g,v+w).normalize(),n[3].setComponents(c-o,d-h,m-g,v-w).normalize(),n[4].setComponents(c-a,d-u,m-_,v-b).normalize(),e===gn)n[5].setComponents(c+a,d+u,m+_,v+b).normalize();else if(e===Ur)n[5].setComponents(a,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(t){return $n.center.set(0,0,0),$n.radius=.7071067811865476,$n.applyMatrix4(t.matrixWorld),this.intersectsSphere($n)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mr.x=s.normal.x>0?t.max.x:t.min.x,mr.y=s.normal.y>0?t.max.y:t.min.y,mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Od(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var si=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let w=f*d-o;for(let b=0;b<l;b++){let v=b*u-r;g.push(v,-w,0),_.push(0,0,1),m.push(b/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let b=w+l*f,v=w+l*(f+1),D=w+1+l*(f+1),R=w+1+l*f;p.push(b,v,R),p.push(v,D,R)}this.setIndex(p),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zd=`#ifdef USE_ALPHAHASH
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
#endif`,kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Qd=`#ifdef USE_BUMPMAP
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,cf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,lf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,hf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_f=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,If=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Pf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ff=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Of=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$f=`#if defined( USE_POINTS_UV )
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
#endif`,Zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`#ifdef USE_MORPHTARGETS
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
#endif`,ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ap=`#ifdef USE_NORMALMAP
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
#endif`,cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,bp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`#include <common>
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
}`,Xp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qp=`#define DISTANCE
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
}`,Yp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,jp=`uniform vec3 diffuse;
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
}`,tm=`#define LAMBERT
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
}`,em=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,nm=`#define MATCAP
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
}`,im=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,om=`#define PHONG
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
}`,am=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cm=`#define STANDARD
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
}`,lm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,hm=`#define TOON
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
}`,um=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dm=`uniform float size;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,gm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Bd,alphahash_pars_fragment:zd,alphamap_fragment:kd,alphamap_pars_fragment:Hd,alphatest_fragment:Vd,alphatest_pars_fragment:Gd,aomap_fragment:Wd,aomap_pars_fragment:Xd,batching_pars_vertex:qd,batching_vertex:Yd,begin_vertex:$d,beginnormal_vertex:Zd,bsdfs:Jd,iridescence_fragment:Kd,bumpmap_pars_fragment:Qd,clipping_planes_fragment:jd,clipping_planes_pars_fragment:tf,clipping_planes_pars_vertex:ef,clipping_planes_vertex:nf,color_fragment:sf,color_pars_fragment:rf,color_pars_vertex:of,color_vertex:af,common:cf,cube_uv_reflection_fragment:lf,defaultnormal_vertex:hf,displacementmap_pars_vertex:uf,displacementmap_vertex:df,emissivemap_fragment:ff,emissivemap_pars_fragment:pf,colorspace_fragment:mf,colorspace_pars_fragment:gf,envmap_fragment:_f,envmap_common_pars_fragment:xf,envmap_pars_fragment:vf,envmap_pars_vertex:yf,envmap_physical_pars_fragment:Pf,envmap_vertex:Mf,fog_vertex:Sf,fog_pars_vertex:bf,fog_fragment:Ef,fog_pars_fragment:wf,gradientmap_pars_fragment:Tf,lightmap_pars_fragment:Af,lights_lambert_fragment:Rf,lights_lambert_pars_fragment:Cf,lights_pars_begin:If,lights_toon_fragment:Df,lights_toon_pars_fragment:Lf,lights_phong_fragment:Uf,lights_phong_pars_fragment:Nf,lights_physical_fragment:Ff,lights_physical_pars_fragment:Of,lights_fragment_begin:Bf,lights_fragment_maps:zf,lights_fragment_end:kf,logdepthbuf_fragment:Hf,logdepthbuf_pars_fragment:Vf,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:Wf,map_fragment:Xf,map_pars_fragment:qf,map_particle_fragment:Yf,map_particle_pars_fragment:$f,metalnessmap_fragment:Zf,metalnessmap_pars_fragment:Jf,morphinstance_vertex:Kf,morphcolor_vertex:Qf,morphnormal_vertex:jf,morphtarget_pars_vertex:tp,morphtarget_vertex:ep,normal_fragment_begin:np,normal_fragment_maps:ip,normal_pars_fragment:sp,normal_pars_vertex:rp,normal_vertex:op,normalmap_pars_fragment:ap,clearcoat_normal_fragment_begin:cp,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:hp,iridescence_pars_fragment:up,opaque_fragment:dp,packing:fp,premultiplied_alpha_fragment:pp,project_vertex:mp,dithering_fragment:gp,dithering_pars_fragment:_p,roughnessmap_fragment:xp,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:Mp,shadowmap_vertex:Sp,shadowmask_pars_fragment:bp,skinbase_vertex:Ep,skinning_pars_vertex:wp,skinning_vertex:Tp,skinnormal_vertex:Ap,specularmap_fragment:Rp,specularmap_pars_fragment:Cp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Pp,transmission_fragment:Dp,transmission_pars_fragment:Lp,uv_pars_fragment:Up,uv_pars_vertex:Np,uv_vertex:Fp,worldpos_vertex:Op,background_vert:Bp,background_frag:zp,backgroundCube_vert:kp,backgroundCube_frag:Hp,cube_vert:Vp,cube_frag:Gp,depth_vert:Wp,depth_frag:Xp,distanceRGBA_vert:qp,distanceRGBA_frag:Yp,equirect_vert:$p,equirect_frag:Zp,linedashed_vert:Jp,linedashed_frag:Kp,meshbasic_vert:Qp,meshbasic_frag:jp,meshlambert_vert:tm,meshlambert_frag:em,meshmatcap_vert:nm,meshmatcap_frag:im,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:om,meshphong_frag:am,meshphysical_vert:cm,meshphysical_frag:lm,meshtoon_vert:hm,meshtoon_frag:um,points_vert:dm,points_frag:fm,shadow_vert:pm,shadow_frag:mm,sprite_vert:gm,sprite_frag:_m},gt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Qe={basic:{uniforms:Re([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Re([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Re([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Re([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Re([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Re([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Re([gt.points,gt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Re([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Re([gt.common,gt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Re([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Re([gt.sprite,gt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Re([gt.common,gt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Re([gt.lights,gt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Qe.physical={uniforms:Re([Qe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var gr={r:0,b:0,g:0},Zn=new sn,xm=new ee;function vm(i,t,e,n,s,r,o){let a=new Ot(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function _(w){let b=!1,v=g(w);v===null?f(a,c):v&&v.isColor&&(f(v,1),b=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,b){let v=g(b);v&&(v.isCubeTexture||v.mapping===so)?(h===void 0&&(h=new Yt(new kn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:qi(Qe.backgroundCube.uniforms),vertexShader:Qe.backgroundCube.vertexShader,fragmentShader:Qe.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zn.copy(b.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(Zn)),h.material.toneMapped=$t.getTransfer(v.colorSpace)!==ne,(u!==v||d!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Yt(new si(2,2),new rn({name:"BackgroundMaterial",uniforms:qi(Qe.background.uniforms),vertexShader:Qe.background.vertexShader,fragmentShader:Qe.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=$t.getTransfer(v.colorSpace)!==ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,b){w.getRGB(gr,Dh(i)),n.buffers.color.setClear(gr.r,gr.g,gr.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),c=b,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(a,c)},render:_,addToRenderList:m}}function ym(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,C,W,B,z){let K=!1,k=u(B,W,C);r!==k&&(r=k,l(r.object)),K=p(y,B,W,z),K&&g(y,B,W,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(y,C,W,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,C,W){let B=W.wireframe===!0,z=n[y.id];z===void 0&&(z={},n[y.id]=z);let K=z[C.id];K===void 0&&(K={},z[C.id]=K);let k=K[B];return k===void 0&&(k=d(c()),K[B]=k),k}function d(y){let C=[],W=[],B=[];for(let z=0;z<e;z++)C[z]=0,W[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:W,attributeDivisors:B,object:y,attributes:{},index:null}}function p(y,C,W,B){let z=r.attributes,K=C.attributes,k=0,it=W.getAttributes();for(let G in it)if(it[G].location>=0){let dt=z[G],vt=K[G];if(vt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor)),dt===void 0||dt.attribute!==vt||vt&&dt.data!==vt.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function g(y,C,W,B){let z={},K=C.attributes,k=0,it=W.getAttributes();for(let G in it)if(it[G].location>=0){let dt=K[G];dt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(dt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(dt=y.instanceColor));let vt={};vt.attribute=dt,dt&&dt.data&&(vt.data=dt.data),z[G]=vt,k++}r.attributes=z,r.attributesNum=k,r.index=B}function _(){let y=r.newAttributes;for(let C=0,W=y.length;C<W;C++)y[C]=0}function m(y){f(y,0)}function f(y,C){let W=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;W[y]=1,B[y]===0&&(i.enableVertexAttribArray(y),B[y]=1),z[y]!==C&&(i.vertexAttribDivisor(y,C),z[y]=C)}function w(){let y=r.newAttributes,C=r.enabledAttributes;for(let W=0,B=C.length;W<B;W++)C[W]!==y[W]&&(i.disableVertexAttribArray(W),C[W]=0)}function b(y,C,W,B,z,K,k){k===!0?i.vertexAttribIPointer(y,C,W,z,K):i.vertexAttribPointer(y,C,W,B,z,K)}function v(y,C,W,B){_();let z=B.attributes,K=W.getAttributes(),k=C.defaultAttributeValues;for(let it in K){let G=K[it];if(G.location>=0){let st=z[it];if(st===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){let dt=st.normalized,vt=st.itemSize,Lt=t.get(st);if(Lt===void 0)continue;let wt=Lt.buffer,O=Lt.type,nt=Lt.bytesPerElement,St=O===i.INT||O===i.UNSIGNED_INT||st.gpuType===Ac;if(st.isInterleavedBufferAttribute){let at=st.data,It=at.stride,Nt=st.offset;if(at.isInstancedInterleavedBuffer){for(let Tt=0;Tt<G.locationSize;Tt++)f(G.location+Tt,at.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Tt=0;Tt<G.locationSize;Tt++)m(G.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let Tt=0;Tt<G.locationSize;Tt++)b(G.location+Tt,vt/G.locationSize,O,dt,It*nt,(Nt+vt/G.locationSize*Tt)*nt,St)}else{if(st.isInstancedBufferAttribute){for(let at=0;at<G.locationSize;at++)f(G.location+at,st.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let at=0;at<G.locationSize;at++)m(G.location+at);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let at=0;at<G.locationSize;at++)b(G.location+at,vt/G.locationSize,O,dt,vt*nt,vt/G.locationSize*at*nt,St)}}else if(k!==void 0){let dt=k[it];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(G.location,dt);break;case 3:i.vertexAttrib3fv(G.location,dt);break;case 4:i.vertexAttrib4fv(G.location,dt);break;default:i.vertexAttrib1fv(G.location,dt)}}}}w()}function D(){P();for(let y in n){let C=n[y];for(let W in C){let B=C[W];for(let z in B)h(B[z].object),delete B[z];delete C[W]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let W in C){let B=C[W];for(let z in B)h(B[z].object),delete B[z];delete C[W]}delete n[y.id]}function I(y){for(let C in n){let W=n[C];if(W[y.id]===void 0)continue;let B=W[y.id];for(let z in B)h(B[z].object),delete B[z];delete W[y.id]}}function P(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Mm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Sm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==$e&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let P=I===Gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==xn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==tn&&!P)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:D,maxSamples:R}}function bm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mn,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,b=w*4,v=f.clippingState||null;c.value=v,v=h(g,d,b,p);for(let D=0;D!==b;++D)v[D]=e[D];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let f=p+_*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=p;b!==_;++b,v+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Em(i){let t=new WeakMap;function e(o,a){return a===ha?o.mapping=Vi:a===ua&&(o.mapping=Gi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ha||a===ua)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ya(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Vr=class extends kr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ni=4,Ll=[.125,.215,.35,.446,.526,.582],jn=20,Go=new Vr,Ul=new Ot,Wo=null,Xo=0,qo=0,Yo=!1,Kn=(1+Math.sqrt(5))/2,Ci=1/Kn,Nl=[new A(-Kn,Ci,0),new A(Kn,Ci,0),new A(-Ci,0,Kn),new A(Ci,0,Kn),new A(0,Kn,-Ci),new A(0,Kn,Ci),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Yi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wo,Xo,qo),this._renderer.xr.enabled=Yo,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vi||t.mapping===Gi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:Gs,format:$e,colorSpace:Qi,depthBuffer:!1},s=Fl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wm(r)),this._blurMaterial=Tm(r,t,e)}return s}_compileMaterial(t){let e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,Go)}_sceneToCubeUV(t,e,n,s){let a=new Ee(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ul),h.toneMapping=Fn,h.autoClear=!1;let p=new Ze({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),g=new Yt(new kn,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Ul),_=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):w===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let b=this._cubeSize;_r(s,w*b,f>2?b:0,b,b),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Vi||t.mapping===Gi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ol());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;_r(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Go)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nl[(s-r-1)%Nl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Yt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*jn-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):jn;m>jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${jn}`);let f=[],w=0;for(let I=0;I<jn;++I){let P=I/_,E=Math.exp(-P*P/2);f.push(E),I===0?w+=E:I<m&&(w+=2*E)}for(let I=0;I<f.length;I++)f[I]=f[I]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let v=this._sizeLods[s],D=3*v*(s>b-Ni?s-b+Ni:0),R=4*(this._cubeSize-v);_r(e,D,R,3*v,2*v),c.setRenderTarget(e),c.render(u,Go)}};function wm(i){let t=[],e=[],n=[],s=i,r=i-Ni+1+Ll.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ni?c=Ll[o-i+Ni-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,w=new Float32Array(_*g*p),b=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let R=0;R<p;R++){let I=R%3*2/3-1,P=R>2?0:-1,E=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];w.set(E,_*g*R),b.set(d,m*g*R);let y=[R,R,R,R,R,R];v.set(y,f*g*R)}let D=new ve;D.setAttribute("position",new we(w,_)),D.setAttribute("uv",new we(b,m)),D.setAttribute("faceIndex",new we(v,f)),t.push(D),s>Ni&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fl(i,t,e){let n=new vn(i,t,e);return n.texture.mapping=so,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Tm(i,t,e){let n=new Float32Array(jn),s=new A(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Ol(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Bl(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Nc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Am(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ha||c===ua,h=c===Vi||c===Gi;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Yi(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Yi(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Rm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cm(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let w=p.array;_=p.version;for(let b=0,v=w.length;b<v;b+=3){let D=w[b+0],R=w[b+1],I=w[b+2];d.push(D,R,R,I,I,D)}}else if(g!==void 0){let w=g.array;_=g.version;for(let b=0,v=w.length/3-1;b<v;b+=3){let D=b+0,R=b+1,I=b+2;d.push(D,R,R,I,I,D)}}else return;let m=new(Ih(d)?zr:Br)(d,1);m.version=_;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Im(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*_[w];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Pm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dm(i,t,e){let n=new WeakMap,s=new ie;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*D*4*u),I=new Fr(R,v,D,u);I.type=tn,I.needsUpdate=!0;let P=b*4;for(let y=0;y<u;y++){let C=m[y],W=f[y],B=w[y],z=v*D*4*y;for(let K=0;K<C.count;K++){let k=K*P;p===!0&&(s.fromBufferAttribute(C,K),R[z+k+0]=s.x,R[z+k+1]=s.y,R[z+k+2]=s.z,R[z+k+3]=0),g===!0&&(s.fromBufferAttribute(W,K),R[z+k+4]=s.x,R[z+k+5]=s.y,R[z+k+6]=s.z,R[z+k+7]=0),_===!0&&(s.fromBufferAttribute(B,K),R[z+k+8]=s.x,R[z+k+9]=s.y,R[z+k+10]=s.z,R[z+k+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new ot(v,D)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Lm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Gr=class extends Ie{constructor(t,e,n,s,r,o,a,c,l,h=Bi){if(h!==Bi&&h!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Bi&&(n=ni),n===void 0&&h===Xi&&(n=Wi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Oe,this.minFilter=c!==void 0?c:Oe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Uh=new Ie,zl=new Gr(1,1),Nh=new Fr,Fh=new Wa,Oh=new Hr,kl=[],Hl=[],Vl=new Float32Array(16),Gl=new Float32Array(9),Wl=new Float32Array(4);function ji(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kl[s];if(r===void 0&&(r=new Float32Array(s),kl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oo(i,t){let e=Hl[t];e===void 0&&(e=new Int32Array(t),Hl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function Bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Wl.set(n),i.uniformMatrix2fv(this.addr,!1,Wl),me(e,n)}}function zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Gl.set(n),i.uniformMatrix3fv(this.addr,!1,Gl),me(e,n)}}function km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Vl.set(n),i.uniformMatrix4fv(this.addr,!1,Vl),me(e,n)}}function Hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function Xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zl.compareFunction=Rh,r=zl):r=Uh,e.setTexture2D(t||r,s)}function Jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fh,s)}function Km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Oh,s)}function Qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nh,s)}function jm(i){switch(i){case 5126:return Um;case 35664:return Nm;case 35665:return Fm;case 35666:return Om;case 35674:return Bm;case 35675:return zm;case 35676:return km;case 5124:case 35670:return Hm;case 35667:case 35671:return Vm;case 35668:case 35672:return Gm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Qm}}function tg(i,t){i.uniform1fv(this.addr,t)}function eg(i,t){let e=ji(t,this.size,2);i.uniform2fv(this.addr,e)}function ng(i,t){let e=ji(t,this.size,3);i.uniform3fv(this.addr,e)}function ig(i,t){let e=ji(t,this.size,4);i.uniform4fv(this.addr,e)}function sg(i,t){let e=ji(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rg(i,t){let e=ji(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function og(i,t){let e=ji(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ag(i,t){i.uniform1iv(this.addr,t)}function cg(i,t){i.uniform2iv(this.addr,t)}function lg(i,t){i.uniform3iv(this.addr,t)}function hg(i,t){i.uniform4iv(this.addr,t)}function ug(i,t){i.uniform1uiv(this.addr,t)}function dg(i,t){i.uniform2uiv(this.addr,t)}function fg(i,t){i.uniform3uiv(this.addr,t)}function pg(i,t){i.uniform4uiv(this.addr,t)}function mg(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Uh,r[o])}function gg(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Fh,r[o])}function _g(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Oh,r[o])}function xg(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Nh,r[o])}function vg(i){switch(i){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return og;case 5124:case 35670:return ag;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return xg}}var $a=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jm(e.type)}},Za=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vg(e.type)}},Ja=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},$o=/(\w+)(\])?(\[|\.)?/g;function Xl(i,t){i.seq.push(t),i.map[t.id]=t}function yg(i,t,e){let n=i.name,s=n.length;for($o.lastIndex=0;;){let r=$o.exec(n),o=$o.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xl(e,l===void 0?new $a(a,i,t):new Za(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ja(a),Xl(e,u)),e=u}}}var ki=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);yg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ql(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mg=37297,Sg=0;function bg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yl=new Wt;function Eg(i){$t._getMatrix(Yl,$t.workingColorSpace,i);let t=`mat3( ${Yl.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case ro:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $l(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+bg(i.getShaderSource(t),o)}else return s}function wg(i,t){let e=Eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tg(i,t){let e;switch(t){case Fu:e="Linear";break;case Ou:e="Reinhard";break;case Bu:e="Cineon";break;case zu:e="ACESFilmic";break;case Hu:e="AgX";break;case Tc:e="Neutral";break;case ku:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xr=new A;function Ag(){$t.getLuminanceCoefficients(xr);let i=xr.x.toFixed(4),t=xr.y.toFixed(4),e=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Cg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ig(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ys(i){return i!==""}function Zl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ka(i){return i.replace(Pg,Lg)}var Dg=new Map;function Lg(i,t){let e=qt[t];if(e===void 0){let n=Dg.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ka(e)}var Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kl(i){return i.replace(Ug,Ng)}function Ng(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ql(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Fg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===mu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Og(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vi:case Gi:t="ENVMAP_TYPE_CUBE";break;case so:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Gi&&(t="ENVMAP_MODE_REFRACTION"),t}function zg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gh:t="ENVMAP_BLENDING_MULTIPLY";break;case Uu:t="ENVMAP_BLENDING_MIX";break;case Nu:t="ENVMAP_BLENDING_ADD";break}return t}function kg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Hg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Fg(e),l=Og(e),h=Bg(e),u=zg(e),d=kg(e),p=Rg(e),g=Cg(r),_=s.createProgram(),m,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),f.length>0&&(f+=`
`)):(m=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),f=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,wg("linearToOutputTexel",e.outputColorSpace),Ag(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),o=Ka(o),o=Zl(o,e),o=Jl(o,e),a=Ka(a),a=Zl(a,e),a=Jl(a,e),o=Kl(o),a=Kl(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=w+m+o,v=w+f+a,D=ql(s,s.VERTEX_SHADER,b),R=ql(s,s.FRAGMENT_SHADER,v);s.attachShader(_,D),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(C){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(D).trim(),z=s.getShaderInfoLog(R).trim(),K=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,R);else{let it=$l(s,D,"vertex"),G=$l(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+it+`
`+G)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(B===""||z==="")&&(k=!1);k&&(C.diagnostics={runnable:K,programLog:W,vertexShader:{log:B,prefix:m},fragmentShader:{log:z,prefix:f}})}s.deleteShader(D),s.deleteShader(R),P=new ki(s,_),E=Ig(s,_)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Mg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=R,this}var Vg=0,Qa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ja(t),e.set(t,n)),n}},ja=class{constructor(t){this.id=Vg++,this.code=t,this.usedTimes=0}};function Gg(i,t,e,n,s,r,o){let a=new Or,c=new Qa,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,y,C,W,B){let z=W.fog,K=B.geometry,k=E.isMeshStandardMaterial?W.environment:null,it=(E.isMeshStandardMaterial?e:t).get(E.envMap||k),G=it&&it.mapping===so?it.image.height:null,st=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,vt=dt!==void 0?dt.length:0,Lt=0;K.morphAttributes.position!==void 0&&(Lt=1),K.morphAttributes.normal!==void 0&&(Lt=2),K.morphAttributes.color!==void 0&&(Lt=3);let wt,O,nt,St;if(st){let jt=Qe[st];wt=jt.vertexShader,O=jt.fragmentShader}else wt=E.vertexShader,O=E.fragmentShader,c.update(E),nt=c.getVertexShaderID(E),St=c.getFragmentShaderID(E);let at=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),Nt=B.isInstancedMesh===!0,Tt=B.isBatchedMesh===!0,kt=!!E.map,$=!!E.matcap,tt=!!it,T=!!E.aoMap,Et=!!E.lightMap,et=!!E.bumpMap,pt=!!E.normalMap,Z=!!E.displacementMap,ht=!!E.emissiveMap,Q=!!E.metalnessMap,S=!!E.roughnessMap,x=E.anisotropy>0,U=E.clearcoat>0,q=E.dispersion>0,J=E.iridescence>0,Y=E.sheen>0,ft=E.transmission>0,ct=x&&!!E.anisotropyMap,_t=U&&!!E.clearcoatMap,Xt=U&&!!E.clearcoatNormalMap,rt=U&&!!E.clearcoatRoughnessMap,xt=J&&!!E.iridescenceMap,Dt=J&&!!E.iridescenceThicknessMap,Ut=Y&&!!E.sheenColorMap,mt=Y&&!!E.sheenRoughnessMap,Ht=!!E.specularMap,Bt=!!E.specularColorMap,Ft=!!E.specularIntensityMap,L=ft&&!!E.transmissionMap,ut=ft&&!!E.thicknessMap,X=!!E.gradientMap,j=!!E.alphaMap,bt=E.alphaTest>0,yt=!!E.alphaHash,Vt=!!E.extensions,le=Fn;E.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(le=i.toneMapping);let Me={shaderID:st,shaderType:E.type,shaderName:E.name,vertexShader:wt,fragmentShader:O,defines:E.defines,customVertexShaderID:nt,customFragmentShaderID:St,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Tt,batchingColor:Tt&&B._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&B.instanceColor!==null,instancingMorph:Nt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Qi,alphaToCoverage:!!E.alphaToCoverage,map:kt,matcap:$,envMap:tt,envMapMode:tt&&it.mapping,envMapCubeUVHeight:G,aoMap:T,lightMap:Et,bumpMap:et,normalMap:pt,displacementMap:d&&Z,emissiveMap:ht,normalMapObjectSpace:pt&&E.normalMapType===Xu,normalMapTangentSpace:pt&&E.normalMapType===Ah,metalnessMap:Q,roughnessMap:S,anisotropy:x,anisotropyMap:ct,clearcoat:U,clearcoatMap:_t,clearcoatNormalMap:Xt,clearcoatRoughnessMap:rt,dispersion:q,iridescence:J,iridescenceMap:xt,iridescenceThicknessMap:Dt,sheen:Y,sheenColorMap:Ut,sheenRoughnessMap:mt,specularMap:Ht,specularColorMap:Bt,specularIntensityMap:Ft,transmission:ft,transmissionMap:L,thicknessMap:ut,gradientMap:X,opaque:E.transparent===!1&&E.blending===Oi&&E.alphaToCoverage===!1,alphaMap:j,alphaTest:bt,alphaHash:yt,combine:E.combine,mapUv:kt&&_(E.map.channel),aoMapUv:T&&_(E.aoMap.channel),lightMapUv:Et&&_(E.lightMap.channel),bumpMapUv:et&&_(E.bumpMap.channel),normalMapUv:pt&&_(E.normalMap.channel),displacementMapUv:Z&&_(E.displacementMap.channel),emissiveMapUv:ht&&_(E.emissiveMap.channel),metalnessMapUv:Q&&_(E.metalnessMap.channel),roughnessMapUv:S&&_(E.roughnessMap.channel),anisotropyMapUv:ct&&_(E.anisotropyMap.channel),clearcoatMapUv:_t&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:mt&&_(E.sheenRoughnessMap.channel),specularMapUv:Ht&&_(E.specularMap.channel),specularColorMapUv:Bt&&_(E.specularColorMap.channel),specularIntensityMapUv:Ft&&_(E.specularIntensityMap.channel),transmissionMapUv:L&&_(E.transmissionMap.channel),thicknessMapUv:ut&&_(E.thicknessMap.channel),alphaMapUv:j&&_(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(pt||x),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(kt||j),fog:!!z,useFog:E.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:It,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:kt&&E.map.isVideoTexture===!0&&$t.getTransfer(E.map.colorSpace)===ne,decodeVideoTextureEmissive:ht&&E.emissiveMap.isVideoTexture===!0&&$t.getTransfer(E.emissiveMap.colorSpace)===ne,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ke,flipSided:E.side===Le,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Vt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&E.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function f(E){let y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(let C in E.defines)y.push(C),y.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(w(y,E),b(y,E),y.push(i.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function w(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function b(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let y=g[E.type],C;if(y){let W=Qe[y];C=Dd.clone(W.uniforms)}else C=E.uniforms;return C}function D(E,y){let C;for(let W=0,B=h.length;W<B;W++){let z=h[W];if(z.cacheKey===y){C=z,++C.usedTimes;break}}return C===void 0&&(C=new Hg(i,y,E,r),h.push(C)),C}function R(E){if(--E.usedTimes===0){let y=h.indexOf(E);h[y]=h[h.length-1],h.pop(),E.destroy()}}function I(E){c.remove(E)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:D,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:P}}function Wg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function jl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function th(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,g,_,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function a(u,d,p,g,_,m){let f=o(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,_,m){let f=o(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||Xg),n.length>1&&n.sort(d||jl),s.length>1&&s.sort(d||jl)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function qg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new th,i.set(n,[o])):s>=r.length?(o=new th,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Ot};break;case"SpotLight":e={position:new A,direction:new A,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function $g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zg=0;function Jg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kg(i){let t=new Yg,e=$g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,r=new ee,o=new ee;function a(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,w=0,b=0,v=0,D=0,R=0,I=0;l.sort(Jg);for(let E=0,y=l.length;E<y;E++){let C=l[E],W=C.color,B=C.intensity,z=C.distance,K=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=W.r*B,u+=W.g*B,d+=W.b*B;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],B);I++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let it=C.shadow,G=e.get(C);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=C.shadow.matrix,w++}n.directional[p]=k,p++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(W).multiplyScalar(B),k.distance=z,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[_]=k;let it=C.shadow;if(C.map&&(n.spotLightMap[D]=C.map,D++,it.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[_]=it.matrix,C.castShadow){let G=e.get(C);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=K,v++}_++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(W).multiplyScalar(B),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let it=C.shadow,G=e.get(C);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,G.shadowCameraNear=it.camera.near,G.shadowCameraFar=it.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=k,g++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(B),k.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[f]=k,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==w||P.numPointShadows!==b||P.numSpotShadows!==v||P.numSpotMaps!==D||P.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=w,P.numPointShadows=b,P.numSpotShadows=v,P.numSpotMaps=D,P.numLightProbes=I,n.version=Zg++)}function c(l,h){let u=0,d=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let b=l[f];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function eh(i){let t=new Kg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Qg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new eh(i),t.set(s,[a])):r>=o.length?(a=new eh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var tc=class extends zn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ec=class extends zn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function e0(i,t,e){let n=new Is,s=new ot,r=new ot,o=new ie,a=new tc({depthPacking:Wu}),c=new ec,l={},h=e.maxTextureSize,u={[On]:Le,[Le]:On,[ke]:ke},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:jg,fragmentShader:t0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ve;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Yt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mh;let f=this.type;this.render=function(R,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let E=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Nn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let B=f!==pn&&this.type===pn,z=f===pn&&this.type!==pn;for(let K=0,k=R.length;K<k;K++){let it=R[K],G=it.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let st=G.getFrameExtents();if(s.multiply(st),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,G.mapSize.y=r.y)),G.map===null||B===!0||z===!0){let vt=this.type!==pn?{minFilter:Oe,magFilter:Oe}:{};G.map!==null&&G.map.dispose(),G.map=new vn(s.x,s.y,vt),G.map.texture.name=it.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let dt=G.getViewportCount();for(let vt=0;vt<dt;vt++){let Lt=G.getViewport(vt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),W.viewport(o),G.updateMatrices(it,vt),n=G.getFrustum(),v(I,P,G.camera,it,this.type)}G.isPointLightShadow!==!0&&this.type===pn&&w(G,P),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,y,C)};function w(R,I){let P=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new vn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,P,d,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,P,p,_,null)}function b(R,I,P,E){let y=null,C=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)y=C;else if(y=P.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let W=y.uuid,B=I.uuid,z=l[W];z===void 0&&(z={},l[W]=z);let K=z[B];K===void 0&&(K=y.clone(),z[B]=K,I.addEventListener("dispose",D)),y=K}if(y.visible=I.visible,y.wireframe=I.wireframe,E===pn?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let W=i.properties.get(y);W.light=P}return y}function v(R,I,P,E,y){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===pn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);let B=t.update(R),z=R.material;if(Array.isArray(z)){let K=B.groups;for(let k=0,it=K.length;k<it;k++){let G=K[k],st=z[G.materialIndex];if(st&&st.visible){let dt=b(R,st,E,y);R.onBeforeShadow(i,R,I,P,B,dt,G),i.renderBufferDirect(P,null,B,dt,R,G),R.onAfterShadow(i,R,I,P,B,dt,G)}}}else if(z.visible){let K=b(R,z,E,y);R.onBeforeShadow(i,R,I,P,B,K,null),i.renderBufferDirect(P,null,B,K,R,null),R.onAfterShadow(i,R,I,P,B,K,null)}}let W=R.children;for(let B=0,z=W.length;B<z;B++)v(W[B],I,P,E,y)}function D(R){R.target.removeEventListener("dispose",D);for(let P in l){let E=l[P],y=R.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}var n0={[ia]:sa,[ra]:ca,[oa]:la,[Hi]:aa,[sa]:ia,[ca]:ra,[la]:oa,[aa]:Hi};function i0(i,t){function e(){let L=!1,ut=new ie,X=null,j=new ie(0,0,0,0);return{setMask:function(bt){X!==bt&&!L&&(i.colorMask(bt,bt,bt,bt),X=bt)},setLocked:function(bt){L=bt},setClear:function(bt,yt,Vt,le,Me){Me===!0&&(bt*=le,yt*=le,Vt*=le),ut.set(bt,yt,Vt,le),j.equals(ut)===!1&&(i.clearColor(bt,yt,Vt,le),j.copy(ut))},reset:function(){L=!1,X=null,j.set(-1,0,0,0)}}}function n(){let L=!1,ut=!1,X=null,j=null,bt=null;return{setReversed:function(yt){if(ut!==yt){let Vt=t.get("EXT_clip_control");ut?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let le=bt;bt=null,this.setClear(le)}ut=yt},getReversed:function(){return ut},setTest:function(yt){yt?at(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(yt){X!==yt&&!L&&(i.depthMask(yt),X=yt)},setFunc:function(yt){if(ut&&(yt=n0[yt]),j!==yt){switch(yt){case ia:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case ra:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case oa:i.depthFunc(i.EQUAL);break;case aa:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=yt}},setLocked:function(yt){L=yt},setClear:function(yt){bt!==yt&&(ut&&(yt=1-yt),i.clearDepth(yt),bt=yt)},reset:function(){L=!1,X=null,j=null,bt=null,ut=!1}}}function s(){let L=!1,ut=null,X=null,j=null,bt=null,yt=null,Vt=null,le=null,Me=null;return{setTest:function(jt){L||(jt?at(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(jt){ut!==jt&&!L&&(i.stencilMask(jt),ut=jt)},setFunc:function(jt,Ve,an){(X!==jt||j!==Ve||bt!==an)&&(i.stencilFunc(jt,Ve,an),X=jt,j=Ve,bt=an)},setOp:function(jt,Ve,an){(yt!==jt||Vt!==Ve||le!==an)&&(i.stencilOp(jt,Ve,an),yt=jt,Vt=Ve,le=an)},setLocked:function(jt){L=jt},setClear:function(jt){Me!==jt&&(i.clearStencil(jt),Me=jt)},reset:function(){L=!1,ut=null,X=null,j=null,bt=null,yt=null,Vt=null,le=null,Me=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,b=null,v=null,D=null,R=null,I=new Ot(0,0,0),P=0,E=!1,y=null,C=null,W=null,B=null,z=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,it=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=it>=1):G.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=it>=2);let st=null,dt={},vt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),wt=new ie().fromArray(vt),O=new ie().fromArray(Lt);function nt(L,ut,X,j){let bt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(L,yt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<X;Vt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(ut+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return yt}let St={};St[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(Hi),et(!1),pt(sl),at(i.CULL_FACE),T(Nn);function at(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function It(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Nt(L,ut){return u[L]!==ut?(i.bindFramebuffer(L,ut),u[L]=ut,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Tt(L,ut){let X=p,j=!1;if(L){X=d.get(ut),X===void 0&&(X=[],d.set(ut,X));let bt=L.textures;if(X.length!==bt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Vt=bt.length;yt<Vt;yt++)X[yt]=i.COLOR_ATTACHMENT0+yt;X.length=bt.length,j=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,j=!0);j&&i.drawBuffers(X)}function kt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let $={[Qn]:i.FUNC_ADD,[_u]:i.FUNC_SUBTRACT,[xu]:i.FUNC_REVERSE_SUBTRACT};$[vu]=i.MIN,$[yu]=i.MAX;let tt={[Mu]:i.ZERO,[Su]:i.ONE,[bu]:i.SRC_COLOR,[ea]:i.SRC_ALPHA,[Cu]:i.SRC_ALPHA_SATURATE,[Au]:i.DST_COLOR,[wu]:i.DST_ALPHA,[Eu]:i.ONE_MINUS_SRC_COLOR,[na]:i.ONE_MINUS_SRC_ALPHA,[Ru]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Iu]:i.CONSTANT_COLOR,[Pu]:i.ONE_MINUS_CONSTANT_COLOR,[Du]:i.CONSTANT_ALPHA,[Lu]:i.ONE_MINUS_CONSTANT_ALPHA};function T(L,ut,X,j,bt,yt,Vt,le,Me,jt){if(L===Nn){_===!0&&(It(i.BLEND),_=!1);return}if(_===!1&&(at(i.BLEND),_=!0),L!==gu){if(L!==m||jt!==E){if((f!==Qn||v!==Qn)&&(i.blendEquation(i.FUNC_ADD),f=Qn,v=Qn),jt)switch(L){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFunc(i.ONE,i.ONE);break;case rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,b=null,D=null,R=null,I.set(0,0,0),P=0,m=L,E=jt}return}bt=bt||ut,yt=yt||X,Vt=Vt||j,(ut!==f||bt!==v)&&(i.blendEquationSeparate($[ut],$[bt]),f=ut,v=bt),(X!==w||j!==b||yt!==D||Vt!==R)&&(i.blendFuncSeparate(tt[X],tt[j],tt[yt],tt[Vt]),w=X,b=j,D=yt,R=Vt),(le.equals(I)===!1||Me!==P)&&(i.blendColor(le.r,le.g,le.b,Me),I.copy(le),P=Me),m=L,E=!1}function Et(L,ut){L.side===ke?It(i.CULL_FACE):at(i.CULL_FACE);let X=L.side===Le;ut&&(X=!X),et(X),L.blending===Oi&&L.transparent===!1?T(Nn):T(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let j=L.stencilWrite;a.setTest(j),j&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ht(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(L){y!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),y=L)}function pt(L){L!==fu?(at(i.CULL_FACE),L!==C&&(L===sl?i.cullFace(i.BACK):L===pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),C=L}function Z(L){L!==W&&(k&&i.lineWidth(L),W=L)}function ht(L,ut,X){L?(at(i.POLYGON_OFFSET_FILL),(B!==ut||z!==X)&&(i.polygonOffset(ut,X),B=ut,z=X)):It(i.POLYGON_OFFSET_FILL)}function Q(L){L?at(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function S(L){L===void 0&&(L=i.TEXTURE0+K-1),st!==L&&(i.activeTexture(L),st=L)}function x(L,ut,X){X===void 0&&(st===null?X=i.TEXTURE0+K-1:X=st);let j=dt[X];j===void 0&&(j={type:void 0,texture:void 0},dt[X]=j),(j.type!==L||j.texture!==ut)&&(st!==X&&(i.activeTexture(X),st=X),i.bindTexture(L,ut||St[L]),j.type=L,j.texture=ut)}function U(){let L=dt[st];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Xt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ut(L){wt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),wt.copy(L))}function mt(L){O.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),O.copy(L))}function Ht(L,ut){let X=l.get(ut);X===void 0&&(X=new WeakMap,l.set(ut,X));let j=X.get(L);j===void 0&&(j=i.getUniformBlockIndex(ut,L.name),X.set(L,j))}function Bt(L,ut){let j=l.get(ut).get(L);c.get(ut)!==j&&(i.uniformBlockBinding(ut,j,L.__bindingPointIndex),c.set(ut,j))}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,dt={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,b=null,v=null,D=null,R=null,I=new Ot(0,0,0),P=0,E=!1,y=null,C=null,W=null,B=null,z=null,wt.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:It,bindFramebuffer:Nt,drawBuffers:Tt,useProgram:kt,setBlending:T,setMaterial:Et,setFlipSided:et,setCullFace:pt,setLineWidth:Z,setPolygonOffset:ht,setScissorTest:Q,activeTexture:S,bindTexture:x,unbindTexture:U,compressedTexImage2D:q,compressedTexImage3D:J,texImage2D:xt,texImage3D:Dt,updateUBOMapping:Ht,uniformBlockBinding:Bt,texStorage2D:Xt,texStorage3D:rt,texSubImage2D:Y,texSubImage3D:ft,compressedTexSubImage2D:ct,compressedTexSubImage3D:_t,scissor:Ut,viewport:mt,reset:Ft}}function nh(i,t,e,n){let s=s0(n);switch(e){case Mh:return i*t;case bh:return i*t;case Eh:return i*t*2;case Ic:return i*t/s.components*s.byteLength;case Pc:return i*t/s.components*s.byteLength;case wh:return i*t*2/s.components*s.byteLength;case Dc:return i*t*2/s.components*s.byteLength;case Sh:return i*t*3/s.components*s.byteLength;case $e:return i*t*4/s.components*s.byteLength;case Lc:return i*t*4/s.components*s.byteLength;case Ar:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:case _a:return Math.max(i,16)*Math.max(t,8)/4;case pa:case ga:return Math.max(i,8)*Math.max(t,8)/2;case xa:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pr:case Na:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Th:case Oa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ba:case za:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s0(i){switch(i){case xn:case xh:return{byteLength:1,components:1};case As:case vh:case Gs:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case ni:case Ac:case tn:return{byteLength:4,components:1};case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function r0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,x){return p?new OffscreenCanvas(S,x):Cs("canvas")}function _(S,x,U){let q=1,J=Q(S);if((J.width>U||J.height>U)&&(q=U/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Y=Math.floor(q*J.width),ft=Math.floor(q*J.height);u===void 0&&(u=g(Y,ft));let ct=x?g(Y,ft):u;return ct.width=Y,ct.height=ft,ct.getContext("2d").drawImage(S,0,0,Y,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+ft+")."),ct}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),S;return S}function m(S){return S.generateMipmaps}function f(S){i.generateMipmap(S)}function w(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(S,x,U,q,J=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Y=x;if(x===i.RED&&(U===i.FLOAT&&(Y=i.R32F),U===i.HALF_FLOAT&&(Y=i.R16F),U===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.R8UI),U===i.UNSIGNED_SHORT&&(Y=i.R16UI),U===i.UNSIGNED_INT&&(Y=i.R32UI),U===i.BYTE&&(Y=i.R8I),U===i.SHORT&&(Y=i.R16I),U===i.INT&&(Y=i.R32I)),x===i.RG&&(U===i.FLOAT&&(Y=i.RG32F),U===i.HALF_FLOAT&&(Y=i.RG16F),U===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RG8UI),U===i.UNSIGNED_SHORT&&(Y=i.RG16UI),U===i.UNSIGNED_INT&&(Y=i.RG32UI),U===i.BYTE&&(Y=i.RG8I),U===i.SHORT&&(Y=i.RG16I),U===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),U===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),U===i.UNSIGNED_INT&&(Y=i.RGB32UI),U===i.BYTE&&(Y=i.RGB8I),U===i.SHORT&&(Y=i.RGB16I),U===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),U===i.UNSIGNED_INT&&(Y=i.RGBA32UI),U===i.BYTE&&(Y=i.RGBA8I),U===i.SHORT&&(Y=i.RGBA16I),U===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),x===i.RGBA){let ft=J?ro:$t.getTransfer(q);U===i.FLOAT&&(Y=i.RGBA32F),U===i.HALF_FLOAT&&(Y=i.RGBA16F),U===i.UNSIGNED_BYTE&&(Y=ft===ne?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(S,x){let U;return S?x===null||x===ni||x===Wi?U=i.DEPTH24_STENCIL8:x===tn?U=i.DEPTH32F_STENCIL8:x===As&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ni||x===Wi?U=i.DEPTH_COMPONENT24:x===tn?U=i.DEPTH_COMPONENT32F:x===As&&(U=i.DEPTH_COMPONENT16),U}function D(S,x){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Oe&&S.minFilter!==je?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function R(S){let x=S.target;x.removeEventListener("dispose",R),P(x),x.isVideoTexture&&h.delete(x)}function I(S){let x=S.target;x.removeEventListener("dispose",I),y(x)}function P(S){let x=n.get(S);if(x.__webglInit===void 0)return;let U=S.source,q=d.get(U);if(q){let J=q[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&E(S),Object.keys(q).length===0&&d.delete(U)}n.remove(S)}function E(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let U=S.source,q=d.get(U);delete q[x.__cacheKey],o.memory.textures--}function y(S){let x=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let J=0;J<x.__webglFramebuffer[q].length;J++)i.deleteFramebuffer(x.__webglFramebuffer[q][J]);else i.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)i.deleteFramebuffer(x.__webglFramebuffer[q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let U=S.textures;for(let q=0,J=U.length;q<J;q++){let Y=n.get(U[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(U[q])}n.remove(S)}let C=0;function W(){C=0}function B(){let S=C;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),C+=1,S}function z(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function K(S,x){let U=n.get(S);if(S.isVideoTexture&&Z(S),S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){let q=S.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(U,S,x);return}}e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+x)}function k(S,x){let U=n.get(S);if(S.version>0&&U.__version!==S.version){O(U,S,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+x)}function it(S,x){let U=n.get(S);if(S.version>0&&U.__version!==S.version){O(U,S,x);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+x)}function G(S,x){let U=n.get(S);if(S.version>0&&U.__version!==S.version){nt(U,S,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+x)}let st={[da]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},dt={[Oe]:i.NEAREST,[Vu]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[Mo]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},vt={[qu]:i.NEVER,[Qu]:i.ALWAYS,[Yu]:i.LESS,[Rh]:i.LEQUAL,[$u]:i.EQUAL,[Ku]:i.GEQUAL,[Zu]:i.GREATER,[Ju]:i.NOTEQUAL};function Lt(S,x){if(x.type===tn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===je||x.magFilter===Mo||x.magFilter===Qs||x.magFilter===ei||x.minFilter===je||x.minFilter===Mo||x.minFilter===Qs||x.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,st[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,st[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,st[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,dt[x.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,dt[x.minFilter]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,vt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Oe||x.minFilter!==Qs&&x.minFilter!==ei||x.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function wt(S,x){let U=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",R));let q=x.source,J=d.get(q);J===void 0&&(J={},d.set(q,J));let Y=z(x);if(Y!==S.__cacheKey){J[Y]===void 0&&(J[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),J[Y].usedTimes++;let ft=J[S.__cacheKey];ft!==void 0&&(J[S.__cacheKey].usedTimes--,ft.usedTimes===0&&E(x)),S.__cacheKey=Y,S.__webglTexture=J[Y].texture}return U}function O(S,x,U){let q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=i.TEXTURE_3D);let J=wt(S,x),Y=x.source;e.bindTexture(q,S.__webglTexture,i.TEXTURE0+U);let ft=n.get(Y);if(Y.version!==ft.__version||J===!0){e.activeTexture(i.TEXTURE0+U);let ct=$t.getPrimaries($t.workingColorSpace),_t=x.colorSpace===Ln?null:$t.getPrimaries(x.colorSpace),Xt=x.colorSpace===Ln||ct===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let rt=_(x.image,!1,s.maxTextureSize);rt=ht(x,rt);let xt=r.convert(x.format,x.colorSpace),Dt=r.convert(x.type),Ut=b(x.internalFormat,xt,Dt,x.colorSpace,x.isVideoTexture);Lt(q,x);let mt,Ht=x.mipmaps,Bt=x.isVideoTexture!==!0,Ft=ft.__version===void 0||J===!0,L=Y.dataReady,ut=D(x,rt);if(x.isDepthTexture)Ut=v(x.format===Xi,x.type),Ft&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Ut,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,rt.width,rt.height,0,xt,Dt,null));else if(x.isDataTexture)if(Ht.length>0){Bt&&Ft&&e.texStorage2D(i.TEXTURE_2D,ut,Ut,Ht[0].width,Ht[0].height);for(let X=0,j=Ht.length;X<j;X++)mt=Ht[X],Bt?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,mt.width,mt.height,xt,Dt,mt.data):e.texImage2D(i.TEXTURE_2D,X,Ut,mt.width,mt.height,0,xt,Dt,mt.data);x.generateMipmaps=!1}else Bt?(Ft&&e.texStorage2D(i.TEXTURE_2D,ut,Ut,rt.width,rt.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,xt,Dt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,rt.width,rt.height,0,xt,Dt,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Bt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Ut,Ht[0].width,Ht[0].height,rt.depth);for(let X=0,j=Ht.length;X<j;X++)if(mt=Ht[X],x.format!==$e)if(xt!==null)if(Bt){if(L)if(x.layerUpdates.size>0){let bt=nh(mt.width,mt.height,x.format,x.type);for(let yt of x.layerUpdates){let Vt=mt.data.subarray(yt*bt/mt.data.BYTES_PER_ELEMENT,(yt+1)*bt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,yt,mt.width,mt.height,1,xt,Vt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,mt.width,mt.height,rt.depth,xt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Ut,mt.width,mt.height,rt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,mt.width,mt.height,rt.depth,xt,Dt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Ut,mt.width,mt.height,rt.depth,0,xt,Dt,mt.data)}else{Bt&&Ft&&e.texStorage2D(i.TEXTURE_2D,ut,Ut,Ht[0].width,Ht[0].height);for(let X=0,j=Ht.length;X<j;X++)mt=Ht[X],x.format!==$e?xt!==null?Bt?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,mt.width,mt.height,xt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Ut,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,mt.width,mt.height,xt,Dt,mt.data):e.texImage2D(i.TEXTURE_2D,X,Ut,mt.width,mt.height,0,xt,Dt,mt.data)}else if(x.isDataArrayTexture)if(Bt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Ut,rt.width,rt.height,rt.depth),L)if(x.layerUpdates.size>0){let X=nh(rt.width,rt.height,x.format,x.type);for(let j of x.layerUpdates){let bt=rt.data.subarray(j*X/rt.data.BYTES_PER_ELEMENT,(j+1)*X/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,rt.width,rt.height,1,xt,Dt,bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,xt,Dt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,rt.width,rt.height,rt.depth,0,xt,Dt,rt.data);else if(x.isData3DTexture)Bt?(Ft&&e.texStorage3D(i.TEXTURE_3D,ut,Ut,rt.width,rt.height,rt.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,xt,Dt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,rt.width,rt.height,rt.depth,0,xt,Dt,rt.data);else if(x.isFramebufferTexture){if(Ft)if(Bt)e.texStorage2D(i.TEXTURE_2D,ut,Ut,rt.width,rt.height);else{let X=rt.width,j=rt.height;for(let bt=0;bt<ut;bt++)e.texImage2D(i.TEXTURE_2D,bt,Ut,X,j,0,xt,Dt,null),X>>=1,j>>=1}}else if(Ht.length>0){if(Bt&&Ft){let X=Q(Ht[0]);e.texStorage2D(i.TEXTURE_2D,ut,Ut,X.width,X.height)}for(let X=0,j=Ht.length;X<j;X++)mt=Ht[X],Bt?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,xt,Dt,mt):e.texImage2D(i.TEXTURE_2D,X,Ut,xt,Dt,mt);x.generateMipmaps=!1}else if(Bt){if(Ft){let X=Q(rt);e.texStorage2D(i.TEXTURE_2D,ut,Ut,X.width,X.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Dt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,xt,Dt,rt);m(x)&&f(q),ft.__version=Y.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function nt(S,x,U){if(x.image.length!==6)return;let q=wt(S,x),J=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+U);let Y=n.get(J);if(J.version!==Y.__version||q===!0){e.activeTexture(i.TEXTURE0+U);let ft=$t.getPrimaries($t.workingColorSpace),ct=x.colorSpace===Ln?null:$t.getPrimaries(x.colorSpace),_t=x.colorSpace===Ln||ft===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Xt=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,xt=[];for(let j=0;j<6;j++)!Xt&&!rt?xt[j]=_(x.image[j],!0,s.maxCubemapSize):xt[j]=rt?x.image[j].image:x.image[j],xt[j]=ht(x,xt[j]);let Dt=xt[0],Ut=r.convert(x.format,x.colorSpace),mt=r.convert(x.type),Ht=b(x.internalFormat,Ut,mt,x.colorSpace),Bt=x.isVideoTexture!==!0,Ft=Y.__version===void 0||q===!0,L=J.dataReady,ut=D(x,Dt);Lt(i.TEXTURE_CUBE_MAP,x);let X;if(Xt){Bt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ht,Dt.width,Dt.height);for(let j=0;j<6;j++){X=xt[j].mipmaps;for(let bt=0;bt<X.length;bt++){let yt=X[bt];x.format!==$e?Ut!==null?Bt?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt,0,0,yt.width,yt.height,Ut,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt,Ht,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt,0,0,yt.width,yt.height,Ut,mt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt,Ht,yt.width,yt.height,0,Ut,mt,yt.data)}}}else{if(X=x.mipmaps,Bt&&Ft){X.length>0&&ut++;let j=Q(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ht,j.width,j.height)}for(let j=0;j<6;j++)if(rt){Bt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,xt[j].width,xt[j].height,Ut,mt,xt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,xt[j].width,xt[j].height,0,Ut,mt,xt[j].data);for(let bt=0;bt<X.length;bt++){let Vt=X[bt].image[j].image;Bt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt+1,0,0,Vt.width,Vt.height,Ut,mt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt+1,Ht,Vt.width,Vt.height,0,Ut,mt,Vt.data)}}else{Bt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ut,mt,xt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,Ut,mt,xt[j]);for(let bt=0;bt<X.length;bt++){let yt=X[bt];Bt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt+1,0,0,Ut,mt,yt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,bt+1,Ht,Ut,mt,yt.image[j])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),Y.__version=J.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function St(S,x,U,q,J,Y){let ft=r.convert(U.format,U.colorSpace),ct=r.convert(U.type),_t=b(U.internalFormat,ft,ct,U.colorSpace),Xt=n.get(x),rt=n.get(U);if(rt.__renderTarget=x,!Xt.__hasExternalTextures){let xt=Math.max(1,x.width>>Y),Dt=Math.max(1,x.height>>Y);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,Y,_t,xt,Dt,x.depth,0,ft,ct,null):e.texImage2D(J,Y,_t,xt,Dt,0,ft,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),pt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,J,rt.__webglTexture,0,et(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,J,rt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(S,x,U){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let q=x.depthTexture,J=q&&q.isDepthTexture?q.type:null,Y=v(x.stencilBuffer,J),ft=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=et(x);pt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,Y,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,S)}else{let q=x.textures;for(let J=0;J<q.length;J++){let Y=q[J],ft=r.convert(Y.format,Y.colorSpace),ct=r.convert(Y.type),_t=b(Y.internalFormat,ft,ct,Y.colorSpace),Xt=et(x);U&&pt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,_t,x.width,x.height):pt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt,_t,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,_t,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(x.depthTexture);q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);let J=q.__webglTexture,Y=et(x);if(x.depthTexture.format===Bi)pt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(x.depthTexture.format===Xi)pt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Nt(S){let x=n.get(S),U=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let q=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=q}if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");It(x.__webglFramebuffer,S)}else if(U){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=i.createRenderbuffer(),at(x.__webglDepthbuffer[q],S,!1);else{let J=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),at(x.__webglDepthbuffer,S,!1);else{let q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(S,x,U){let q=n.get(S);x!==void 0&&St(q.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Nt(S)}function kt(S){let x=S.texture,U=n.get(S),q=n.get(x);S.addEventListener("dispose",I);let J=S.textures,Y=S.isWebGLCubeRenderTarget===!0,ft=J.length>1;if(ft||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=x.version,o.memory.textures++),Y){U.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer[ct]=[];for(let _t=0;_t<x.mipmaps.length;_t++)U.__webglFramebuffer[ct][_t]=i.createFramebuffer()}else U.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer=[];for(let ct=0;ct<x.mipmaps.length;ct++)U.__webglFramebuffer[ct]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ft)for(let ct=0,_t=J.length;ct<_t;ct++){let Xt=n.get(J[ct]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&pt(S)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ct=0;ct<J.length;ct++){let _t=J[ct];U.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[ct]);let Xt=r.convert(_t.format,_t.colorSpace),rt=r.convert(_t.type),xt=b(_t.internalFormat,Xt,rt,_t.colorSpace,S.isXRRenderTarget===!0),Dt=et(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,xt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,U.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),at(U.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,x);for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0)for(let _t=0;_t<x.mipmaps.length;_t++)St(U.__webglFramebuffer[ct][_t],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t);else St(U.__webglFramebuffer[ct],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let ct=0,_t=J.length;ct<_t;ct++){let Xt=J[ct],rt=n.get(Xt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Lt(i.TEXTURE_2D,Xt),St(U.__webglFramebuffer,S,Xt,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,0),m(Xt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ct=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,q.__webglTexture),Lt(ct,x),x.mipmaps&&x.mipmaps.length>0)for(let _t=0;_t<x.mipmaps.length;_t++)St(U.__webglFramebuffer[_t],S,x,i.COLOR_ATTACHMENT0,ct,_t);else St(U.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,ct,0);m(x)&&f(ct),e.unbindTexture()}S.depthBuffer&&Nt(S)}function $(S){let x=S.textures;for(let U=0,q=x.length;U<q;U++){let J=x[U];if(m(J)){let Y=w(S),ft=n.get(J).__webglTexture;e.bindTexture(Y,ft),f(Y),e.unbindTexture()}}}let tt=[],T=[];function Et(S){if(S.samples>0){if(pt(S)===!1){let x=S.textures,U=S.width,q=S.height,J=i.COLOR_BUFFER_BIT,Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(S),ct=x.length>1;if(ct)for(let _t=0;_t<x.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let _t=0;_t<x.length;_t++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[_t]);let Xt=n.get(x[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,U,q,0,0,U,q,J,i.NEAREST),c===!0&&(tt.length=0,T.length=0,tt.push(i.COLOR_ATTACHMENT0+_t),S.depthBuffer&&S.resolveDepthBuffer===!1&&(tt.push(Y),T.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let _t=0;_t<x.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,ft.__webglColorRenderbuffer[_t]);let Xt=n.get(x[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function et(S){return Math.min(s.maxSamples,S.samples)}function pt(S){let x=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Z(S){let x=o.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function ht(S,x){let U=S.colorSpace,q=S.format,J=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||U!==Qi&&U!==Ln&&($t.getTransfer(U)===ne?(q!==$e||J!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),x}function Q(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=W,this.setTexture2D=K,this.setTexture2DArray=k,this.setTexture3D=it,this.setTextureCube=G,this.rebindTextures=Tt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=pt}function o0(i,t){function e(n,s=Ln){let r,o=$t.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.BYTE;if(n===vh)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===Ac)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===Gs)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===Sh)return i.RGB;if(n===$e)return i.RGBA;if(n===bh)return i.LUMINANCE;if(n===Eh)return i.LUMINANCE_ALPHA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===wh)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===Ar||n===Rr||n===Cr||n===Ir)if(o===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===_a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===va||n===ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xa||n===va)return o===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ya)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ma||n===Sa||n===ba||n===Ea||n===wa||n===Ta||n===Aa||n===Ra||n===Ca||n===Ia||n===Pa||n===Da||n===La||n===Ua)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ma)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ia)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ua)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pr||n===Na||n===Fa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pr)return o===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Th||n===Oa||n===Ba||n===za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var nc=class extends Ee{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},he=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},a0={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},c0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l0=`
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

}`,ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ie,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:c0,fragmentShader:l0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sc=class extends Bn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,_=new ic,m=e.getContextAttributes(),f=null,w=null,b=[],v=[],D=new ot,R=null,I=new Ee;I.viewport=new ie;let P=new Ee;P.viewport=new ie;let E=[I,P],y=new nc,C=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let nt=b[O];return nt===void 0&&(nt=new bs,b[O]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(O){let nt=b[O];return nt===void 0&&(nt=new bs,b[O]=nt),nt.getGripSpace()},this.getHand=function(O){let nt=b[O];return nt===void 0&&(nt=new bs,b[O]=nt),nt.getHandSpace()};function B(O){let nt=v.indexOf(O.inputSource);if(nt===-1)return;let St=b[nt];St!==void 0&&(St.update(O.inputSource,O.frame,l||o),St.dispatchEvent({type:O.type,data:O.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let O=0;O<b.length;O++){let nt=v[O];nt!==null&&(v[O]=null,b[O].disconnect(nt))}C=null,W=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,w=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new vn(p.framebufferWidth,p.framebufferHeight,{format:$e,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,St=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?Xi:Bi,St=m.stencil?Wi:ni);let It={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(It),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new vn(d.textureWidth,d.textureHeight,{format:$e,type:xn,depthTexture:new Gr(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(O){for(let nt=0;nt<O.removed.length;nt++){let St=O.removed[nt],at=v.indexOf(St);at>=0&&(v[at]=null,b[at].disconnect(St))}for(let nt=0;nt<O.added.length;nt++){let St=O.added[nt],at=v.indexOf(St);if(at===-1){for(let Nt=0;Nt<b.length;Nt++)if(Nt>=v.length){v.push(St),at=Nt;break}else if(v[Nt]===null){v[Nt]=St,at=Nt;break}if(at===-1)break}let It=b[at];It&&It.connect(St)}}let k=new A,it=new A;function G(O,nt,St){k.setFromMatrixPosition(nt.matrixWorld),it.setFromMatrixPosition(St.matrixWorld);let at=k.distanceTo(it),It=nt.projectionMatrix.elements,Nt=St.projectionMatrix.elements,Tt=It[14]/(It[10]-1),kt=It[14]/(It[10]+1),$=(It[9]+1)/It[5],tt=(It[9]-1)/It[5],T=(It[8]-1)/It[0],Et=(Nt[8]+1)/Nt[0],et=Tt*T,pt=Tt*Et,Z=at/(-T+Et),ht=Z*-T;if(nt.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(ht),O.translateZ(Z),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),It[10]===-1)O.projectionMatrix.copy(nt.projectionMatrix),O.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Q=Tt+Z,S=kt+Z,x=et-ht,U=pt+(at-ht),q=$*kt/S*Q,J=tt*kt/S*Q;O.projectionMatrix.makePerspective(x,U,q,J,Q,S),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function st(O,nt){nt===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(nt.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let nt=O.near,St=O.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(St=_.depthFar)),y.near=P.near=I.near=nt,y.far=P.far=I.far=St,(C!==y.near||W!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,W=y.far),I.layers.mask=O.layers.mask|2,P.layers.mask=O.layers.mask|4,y.layers.mask=I.layers.mask|P.layers.mask;let at=O.parent,It=y.cameras;st(y,at);for(let Nt=0;Nt<It.length;Nt++)st(It[Nt],at);It.length===2?G(y,I,P):y.projectionMatrix.copy(I.projectionMatrix),dt(O,y,at)};function dt(O,nt,St){St===null?O.matrix.copy(nt.matrixWorld):(O.matrix.copy(St.matrixWorld),O.matrix.invert(),O.matrix.multiply(nt.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(nt.projectionMatrix),O.projectionMatrixInverse.copy(nt.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Rs*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(O){c=O,d!==null&&(d.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let vt=null;function Lt(O,nt){if(h=nt.getViewerPose(l||o),g=nt,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let at=!1;St.length!==y.cameras.length&&(y.cameras.length=0,at=!0);for(let Nt=0;Nt<St.length;Nt++){let Tt=St[Nt],kt=null;if(p!==null)kt=p.getViewport(Tt);else{let tt=u.getViewSubImage(d,Tt);kt=tt.viewport,Nt===0&&(t.setRenderTargetTextures(w,tt.colorTexture,d.ignoreDepthValues?void 0:tt.depthStencilTexture),t.setRenderTarget(w))}let $=E[Nt];$===void 0&&($=new Ee,$.layers.enable(Nt),$.viewport=new ie,E[Nt]=$),$.matrix.fromArray(Tt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Tt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(kt.x,kt.y,kt.width,kt.height),Nt===0&&(y.matrix.copy($.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),at===!0&&y.cameras.push($)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){let Nt=u.getDepthInformation(St[0]);Nt&&Nt.isValid&&Nt.texture&&_.init(t,Nt,s.renderState)}}for(let St=0;St<b.length;St++){let at=v[St],It=b[St];at!==null&&It!==void 0&&It.update(at,nt,l||o)}vt&&vt(O,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let wt=new Lh;wt.setAnimationLoop(Lt),this.setAnimationLoop=function(O){vt=O},this.dispose=function(){}}},Jn=new sn,h0=new ee;function u0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Dh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Le&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Le&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=t.get(f),b=w.envMap,v=w.envMapRotation;b&&(m.envMap.value=b,Jn.copy(v),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),m.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(Jn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Le&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){let v=b.program;n.uniformBlockBinding(w,v)}function l(w,b){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",m));let D=b.program;n.updateUBOMapping(w,D);let R=t.render.frame;r[w.id]!==R&&(d(w),r[w.id]=R)}function h(w){let b=u();w.__bindingPointIndex=b;let v=i.createBuffer(),D=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let b=s[w.id],v=w.uniforms,D=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,I=v.length;R<I;R++){let P=Array.isArray(v[R])?v[R]:[v[R]];for(let E=0,y=P.length;E<y;E++){let C=P[E];if(p(C,R,E,D)===!0){let W=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],z=0;for(let K=0;K<B.length;K++){let k=B[K],it=_(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,W+z,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,z),z+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,b,v,D){let R=w.value,I=b+"_"+v;if(D[I]===void 0)return typeof R=="number"||typeof R=="boolean"?D[I]=R:D[I]=R.clone(),!0;{let P=D[I];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return D[I]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(w){let b=w.uniforms,v=0,D=16;for(let I=0,P=b.length;I<P;I++){let E=Array.isArray(b[I])?b[I]:[b[I]];for(let y=0,C=E.length;y<C;y++){let W=E[y],B=Array.isArray(W.value)?W.value:[W.value];for(let z=0,K=B.length;z<K;z++){let k=B[z],it=_(k),G=v%D,st=G%it.boundary,dt=G+st;v+=st,dt!==0&&D-dt<it.storage&&(v+=D-dt),W.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=v,v+=it.storage}}}let R=v%D;return R>0&&(v+=D-R),w.__size=v,w.__cache={},this}function _(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Wr=class{constructor(t={}){let{canvas:e=md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=Fn,this.toneMappingExposure=1;let v=this,D=!1,R=0,I=0,P=null,E=-1,y=null,C=new ie,W=new ie,B=null,z=new Ot(0),K=0,k=e.width,it=e.height,G=1,st=null,dt=null,vt=new ie(0,0,k,it),Lt=new ie(0,0,k,it),wt=!1,O=new Is,nt=!1,St=!1,at=new ee,It=new ee,Nt=new A,Tt=new ie,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function tt(){return P===null?G:1}let T=n;function Et(M,N){return e.getContext(M,N)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),T===null){let N="webgl2";if(T=Et(N,M),T===null)throw Et(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let et,pt,Z,ht,Q,S,x,U,q,J,Y,ft,ct,_t,Xt,rt,xt,Dt,Ut,mt,Ht,Bt,Ft,L;function ut(){et=new Rm(T),et.init(),Bt=new o0(T,et),pt=new Sm(T,et,t,Bt),Z=new i0(T,et),pt.reverseDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),ht=new Pm(T),Q=new Wg,S=new r0(T,et,Z,Q,pt,Bt,ht),x=new Em(v),U=new Am(v),q=new Od(T),Ft=new ym(T,q),J=new Cm(T,q,ht,Ft),Y=new Lm(T,J,q,ht),Ut=new Dm(T,pt,S),rt=new bm(Q),ft=new Gg(v,x,U,et,pt,Ft,rt),ct=new u0(v,Q),_t=new qg,Xt=new Qg(et),Dt=new vm(v,x,U,Z,Y,p,c),xt=new e0(v,Y,pt),L=new d0(T,ht,pt,Z),mt=new Mm(T,et,ht),Ht=new Im(T,et,ht),ht.programs=ft.programs,v.capabilities=pt,v.extensions=et,v.properties=Q,v.renderLists=_t,v.shadowMap=xt,v.state=Z,v.info=ht}ut();let X=new sc(v,T);this.xr=X,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let M=et.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=et.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize(k,it,!1))},this.getSize=function(M){return M.set(k,it)},this.setSize=function(M,N,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=M,it=N,e.width=Math.floor(M*G),e.height=Math.floor(N*G),H===!0&&(e.style.width=M+"px",e.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(k*G,it*G).floor()},this.setDrawingBufferSize=function(M,N,H){k=M,it=N,G=H,e.width=Math.floor(M*H),e.height=Math.floor(N*H),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(C)},this.getViewport=function(M){return M.copy(vt)},this.setViewport=function(M,N,H,V){M.isVector4?vt.set(M.x,M.y,M.z,M.w):vt.set(M,N,H,V),Z.viewport(C.copy(vt).multiplyScalar(G).round())},this.getScissor=function(M){return M.copy(Lt)},this.setScissor=function(M,N,H,V){M.isVector4?Lt.set(M.x,M.y,M.z,M.w):Lt.set(M,N,H,V),Z.scissor(W.copy(Lt).multiplyScalar(G).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(M){Z.setScissorTest(wt=M)},this.setOpaqueSort=function(M){st=M},this.setTransparentSort=function(M){dt=M},this.getClearColor=function(M){return M.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(M=!0,N=!0,H=!0){let V=0;if(M){let F=!1;if(P!==null){let lt=P.texture.format;F=lt===Lc||lt===Dc||lt===Pc}if(F){let lt=P.texture.type,Mt=lt===xn||lt===ni||lt===As||lt===Wi||lt===Rc||lt===Cc,At=Dt.getClearColor(),Rt=Dt.getClearAlpha(),zt=At.r,Gt=At.g,Ct=At.b;Mt?(g[0]=zt,g[1]=Gt,g[2]=Ct,g[3]=Rt,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=zt,_[1]=Gt,_[2]=Ct,_[3]=Rt,T.clearBufferiv(T.COLOR,0,_))}else V|=T.COLOR_BUFFER_BIT}N&&(V|=T.DEPTH_BUFFER_BIT),H&&(V|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),_t.dispose(),Xt.dispose(),Q.dispose(),x.dispose(),U.dispose(),Y.dispose(),Ft.dispose(),L.dispose(),ft.dispose(),X.dispose(),X.removeEventListener("sessionstart",Jc),X.removeEventListener("sessionend",Kc),Wn.stop()};function j(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let M=ht.autoReset,N=xt.enabled,H=xt.autoUpdate,V=xt.needsUpdate,F=xt.type;ut(),ht.autoReset=M,xt.enabled=N,xt.autoUpdate=H,xt.needsUpdate=V,xt.type=F}function yt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Vt(M){let N=M.target;N.removeEventListener("dispose",Vt),le(N)}function le(M){Me(M),Q.remove(M)}function Me(M){let N=Q.get(M).programs;N!==void 0&&(N.forEach(function(H){ft.releaseProgram(H)}),M.isShaderMaterial&&ft.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,H,V,F,lt){N===null&&(N=kt);let Mt=F.isMesh&&F.matrixWorld.determinant()<0,At=hu(M,N,H,V,F);Z.setMaterial(V,Mt);let Rt=H.index,zt=1;if(V.wireframe===!0){if(Rt=J.getWireframeAttribute(H),Rt===void 0)return;zt=2}let Gt=H.drawRange,Ct=H.attributes.position,Jt=Gt.start*zt,se=(Gt.start+Gt.count)*zt;lt!==null&&(Jt=Math.max(Jt,lt.start*zt),se=Math.min(se,(lt.start+lt.count)*zt)),Rt!==null?(Jt=Math.max(Jt,0),se=Math.min(se,Rt.count)):Ct!=null&&(Jt=Math.max(Jt,0),se=Math.min(se,Ct.count));let re=se-Jt;if(re<0||re===1/0)return;Ft.setup(F,V,At,H,Rt);let De,Kt=mt;if(Rt!==null&&(De=q.get(Rt),Kt=Ht,Kt.setIndex(De)),F.isMesh)V.wireframe===!0?(Z.setLineWidth(V.wireframeLinewidth*tt()),Kt.setMode(T.LINES)):Kt.setMode(T.TRIANGLES);else if(F.isLine){let Pt=V.linewidth;Pt===void 0&&(Pt=1),Z.setLineWidth(Pt*tt()),F.isLineSegments?Kt.setMode(T.LINES):F.isLineLoop?Kt.setMode(T.LINE_LOOP):Kt.setMode(T.LINE_STRIP)}else F.isPoints?Kt.setMode(T.POINTS):F.isSprite&&Kt.setMode(T.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Kt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))Kt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Pt=F._multiDrawStarts,cn=F._multiDrawCounts,Qt=F._multiDrawCount,Ge=Rt?q.get(Rt).bytesPerElement:1,mi=Q.get(V).currentProgram.getUniforms();for(let Ue=0;Ue<Qt;Ue++)mi.setValue(T,"_gl_DrawID",Ue),Kt.render(Pt[Ue]/Ge,cn[Ue])}else if(F.isInstancedMesh)Kt.renderInstances(Jt,re,F.count);else if(H.isInstancedBufferGeometry){let Pt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,cn=Math.min(H.instanceCount,Pt);Kt.renderInstances(Jt,re,cn)}else Kt.render(Jt,re)};function jt(M,N,H){M.transparent===!0&&M.side===ke&&M.forceSinglePass===!1?(M.side=Le,M.needsUpdate=!0,Ks(M,N,H),M.side=On,M.needsUpdate=!0,Ks(M,N,H),M.side=ke):Ks(M,N,H)}this.compile=function(M,N,H=null){H===null&&(H=M),f=Xt.get(H),f.init(N),b.push(f),H.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),M!==H&&M.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let V=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let lt=F.material;if(lt)if(Array.isArray(lt))for(let Mt=0;Mt<lt.length;Mt++){let At=lt[Mt];jt(At,H,F),V.add(At)}else jt(lt,H,F),V.add(lt)}),b.pop(),f=null,V},this.compileAsync=function(M,N,H=null){let V=this.compile(M,N,H);return new Promise(F=>{function lt(){if(V.forEach(function(Mt){Q.get(Mt).currentProgram.isReady()&&V.delete(Mt)}),V.size===0){F(M);return}setTimeout(lt,10)}et.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Ve=null;function an(M){Ve&&Ve(M)}function Jc(){Wn.stop()}function Kc(){Wn.start()}let Wn=new Lh;Wn.setAnimationLoop(an),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(M){Ve=M,X.setAnimationLoop(M),M===null?Wn.stop():Wn.start()},X.addEventListener("sessionstart",Jc),X.addEventListener("sessionend",Kc),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,N,P),f=Xt.get(M,b.length),f.init(N),b.push(f),It.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),O.setFromProjectionMatrix(It),St=this.localClippingEnabled,nt=rt.init(this.clippingPlanes,St),m=_t.get(M,w.length),m.init(),w.push(m),X.enabled===!0&&X.isPresenting===!0){let lt=v.xr.getDepthSensingMesh();lt!==null&&yo(lt,N,-1/0,v.sortObjects)}yo(M,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(st,dt),$=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,$&&Dt.addToRenderList(m,M),this.info.render.frame++,nt===!0&&rt.beginShadows();let H=f.state.shadowsArray;xt.render(H,M,N),nt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){let lt=N.cameras;if(F.length>0)for(let Mt=0,At=lt.length;Mt<At;Mt++){let Rt=lt[Mt];jc(V,F,M,Rt)}$&&Dt.render(M);for(let Mt=0,At=lt.length;Mt<At;Mt++){let Rt=lt[Mt];Qc(m,M,Rt,Rt.viewport)}}else F.length>0&&jc(V,F,M,N),$&&Dt.render(M),Qc(m,M,N);P!==null&&(S.updateMultisampleRenderTarget(P),S.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(v,M,N),Ft.resetDefaultState(),E=-1,y=null,b.pop(),b.length>0?(f=b[b.length-1],nt===!0&&rt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function yo(M,N,H,V){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||O.intersectsSprite(M)){V&&Tt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(It);let Mt=Y.update(M),At=M.material;At.visible&&m.push(M,Mt,At,H,Tt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||O.intersectsObject(M))){let Mt=Y.update(M),At=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Tt.copy(M.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Tt.copy(Mt.boundingSphere.center)),Tt.applyMatrix4(M.matrixWorld).applyMatrix4(It)),Array.isArray(At)){let Rt=Mt.groups;for(let zt=0,Gt=Rt.length;zt<Gt;zt++){let Ct=Rt[zt],Jt=At[Ct.materialIndex];Jt&&Jt.visible&&m.push(M,Mt,Jt,H,Tt.z,Ct)}}else At.visible&&m.push(M,Mt,At,H,Tt.z,null)}}let lt=M.children;for(let Mt=0,At=lt.length;Mt<At;Mt++)yo(lt[Mt],N,H,V)}function Qc(M,N,H,V){let F=M.opaque,lt=M.transmissive,Mt=M.transparent;f.setupLightsView(H),nt===!0&&rt.setGlobalState(v.clippingPlanes,H),V&&Z.viewport(C.copy(V)),F.length>0&&Js(F,N,H),lt.length>0&&Js(lt,N,H),Mt.length>0&&Js(Mt,N,H),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function jc(M,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new vn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Gs:xn,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let lt=f.state.transmissionRenderTarget[V.id],Mt=V.viewport||C;lt.setSize(Mt.z,Mt.w);let At=v.getRenderTarget();v.setRenderTarget(lt),v.getClearColor(z),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),$&&Dt.render(H);let Rt=v.toneMapping;v.toneMapping=Fn;let zt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),nt===!0&&rt.setGlobalState(v.clippingPlanes,V),Js(M,H,V),S.updateMultisampleRenderTarget(lt),S.updateRenderTargetMipmap(lt),et.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Ct=0,Jt=N.length;Ct<Jt;Ct++){let se=N[Ct],re=se.object,De=se.geometry,Kt=se.material,Pt=se.group;if(Kt.side===ke&&re.layers.test(V.layers)){let cn=Kt.side;Kt.side=Le,Kt.needsUpdate=!0,tl(re,H,V,De,Kt,Pt),Kt.side=cn,Kt.needsUpdate=!0,Gt=!0}}Gt===!0&&(S.updateMultisampleRenderTarget(lt),S.updateRenderTargetMipmap(lt))}v.setRenderTarget(At),v.setClearColor(z,K),zt!==void 0&&(V.viewport=zt),v.toneMapping=Rt}function Js(M,N,H){let V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,lt=M.length;F<lt;F++){let Mt=M[F],At=Mt.object,Rt=Mt.geometry,zt=V===null?Mt.material:V,Gt=Mt.group;At.layers.test(H.layers)&&tl(At,N,H,Rt,zt,Gt)}}function tl(M,N,H,V,F,lt){M.onBeforeRender(v,N,H,V,F,lt),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(v,N,H,V,M,lt),F.transparent===!0&&F.side===ke&&F.forceSinglePass===!1?(F.side=Le,F.needsUpdate=!0,v.renderBufferDirect(H,N,V,F,M,lt),F.side=On,F.needsUpdate=!0,v.renderBufferDirect(H,N,V,F,M,lt),F.side=ke):v.renderBufferDirect(H,N,V,F,M,lt),M.onAfterRender(v,N,H,V,F,lt)}function Ks(M,N,H){N.isScene!==!0&&(N=kt);let V=Q.get(M),F=f.state.lights,lt=f.state.shadowsArray,Mt=F.state.version,At=ft.getParameters(M,F.state,lt,N,H),Rt=ft.getProgramCacheKey(At),zt=V.programs;V.environment=M.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(M.isMeshStandardMaterial?U:x).get(M.envMap||V.environment),V.envMapRotation=V.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,zt===void 0&&(M.addEventListener("dispose",Vt),zt=new Map,V.programs=zt);let Gt=zt.get(Rt);if(Gt!==void 0){if(V.currentProgram===Gt&&V.lightsStateVersion===Mt)return nl(M,At),Gt}else At.uniforms=ft.getUniforms(M),M.onBeforeCompile(At,v),Gt=ft.acquireProgram(At,Rt),zt.set(Rt,Gt),V.uniforms=At.uniforms;let Ct=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ct.clippingPlanes=rt.uniform),nl(M,At),V.needsLights=du(M),V.lightsStateVersion=Mt,V.needsLights&&(Ct.ambientLightColor.value=F.state.ambient,Ct.lightProbe.value=F.state.probe,Ct.directionalLights.value=F.state.directional,Ct.directionalLightShadows.value=F.state.directionalShadow,Ct.spotLights.value=F.state.spot,Ct.spotLightShadows.value=F.state.spotShadow,Ct.rectAreaLights.value=F.state.rectArea,Ct.ltc_1.value=F.state.rectAreaLTC1,Ct.ltc_2.value=F.state.rectAreaLTC2,Ct.pointLights.value=F.state.point,Ct.pointLightShadows.value=F.state.pointShadow,Ct.hemisphereLights.value=F.state.hemi,Ct.directionalShadowMap.value=F.state.directionalShadowMap,Ct.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ct.spotShadowMap.value=F.state.spotShadowMap,Ct.spotLightMatrix.value=F.state.spotLightMatrix,Ct.spotLightMap.value=F.state.spotLightMap,Ct.pointShadowMap.value=F.state.pointShadowMap,Ct.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Gt,V.uniformsList=null,Gt}function el(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=ki.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function nl(M,N){let H=Q.get(M);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function hu(M,N,H,V,F){N.isScene!==!0&&(N=kt),S.resetTextureUnits();let lt=N.fog,Mt=V.isMeshStandardMaterial?N.environment:null,At=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Qi,Rt=(V.isMeshStandardMaterial?U:x).get(V.envMap||Mt),zt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Gt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ct=!!H.morphAttributes.position,Jt=!!H.morphAttributes.normal,se=!!H.morphAttributes.color,re=Fn;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(re=v.toneMapping);let De=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Kt=De!==void 0?De.length:0,Pt=Q.get(V),cn=f.state.lights;if(nt===!0&&(St===!0||M!==y)){let Be=M===y&&V.id===E;rt.setState(V,M,Be)}let Qt=!1;V.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==cn.state.version||Pt.outputColorSpace!==At||F.isBatchedMesh&&Pt.batching===!1||!F.isBatchedMesh&&Pt.batching===!0||F.isBatchedMesh&&Pt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Pt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Pt.instancing===!1||!F.isInstancedMesh&&Pt.instancing===!0||F.isSkinnedMesh&&Pt.skinning===!1||!F.isSkinnedMesh&&Pt.skinning===!0||F.isInstancedMesh&&Pt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Pt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Pt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Pt.instancingMorph===!1&&F.morphTexture!==null||Pt.envMap!==Rt||V.fog===!0&&Pt.fog!==lt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==zt||Pt.vertexTangents!==Gt||Pt.morphTargets!==Ct||Pt.morphNormals!==Jt||Pt.morphColors!==se||Pt.toneMapping!==re||Pt.morphTargetsCount!==Kt)&&(Qt=!0):(Qt=!0,Pt.__version=V.version);let Ge=Pt.currentProgram;Qt===!0&&(Ge=Ks(V,N,F));let mi=!1,Ue=!1,as=!1,oe=Ge.getUniforms(),Ke=Pt.uniforms;if(Z.useProgram(Ge.program)&&(mi=!0,Ue=!0,as=!0),V.id!==E&&(E=V.id,Ue=!0),mi||y!==M){Z.buffers.depth.getReversed()?(at.copy(M.projectionMatrix),_d(at),xd(at),oe.setValue(T,"projectionMatrix",at)):oe.setValue(T,"projectionMatrix",M.projectionMatrix),oe.setValue(T,"viewMatrix",M.matrixWorldInverse);let wn=oe.map.cameraPosition;wn!==void 0&&wn.setValue(T,Nt.setFromMatrixPosition(M.matrixWorld)),pt.logarithmicDepthBuffer&&oe.setValue(T,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&oe.setValue(T,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Ue=!0,as=!0)}if(F.isSkinnedMesh){oe.setOptional(T,F,"bindMatrix"),oe.setOptional(T,F,"bindMatrixInverse");let Be=F.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),oe.setValue(T,"boneTexture",Be.boneTexture,S))}F.isBatchedMesh&&(oe.setOptional(T,F,"batchingTexture"),oe.setValue(T,"batchingTexture",F._matricesTexture,S),oe.setOptional(T,F,"batchingIdTexture"),oe.setValue(T,"batchingIdTexture",F._indirectTexture,S),oe.setOptional(T,F,"batchingColorTexture"),F._colorsTexture!==null&&oe.setValue(T,"batchingColorTexture",F._colorsTexture,S));let cs=H.morphAttributes;if((cs.position!==void 0||cs.normal!==void 0||cs.color!==void 0)&&Ut.update(F,H,Ge),(Ue||Pt.receiveShadow!==F.receiveShadow)&&(Pt.receiveShadow=F.receiveShadow,oe.setValue(T,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Ke.envMap.value=Rt,Ke.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Ke.envMapIntensity.value=N.environmentIntensity),Ue&&(oe.setValue(T,"toneMappingExposure",v.toneMappingExposure),Pt.needsLights&&uu(Ke,as),lt&&V.fog===!0&&ct.refreshFogUniforms(Ke,lt),ct.refreshMaterialUniforms(Ke,V,G,it,f.state.transmissionRenderTarget[M.id]),ki.upload(T,el(Pt),Ke,S)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ki.upload(T,el(Pt),Ke,S),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&oe.setValue(T,"center",F.center),oe.setValue(T,"modelViewMatrix",F.modelViewMatrix),oe.setValue(T,"normalMatrix",F.normalMatrix),oe.setValue(T,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Be=V.uniformsGroups;for(let wn=0,Tn=Be.length;wn<Tn;wn++){let il=Be[wn];L.update(il,Ge),L.bind(il,Ge)}}return Ge}function uu(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function du(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,N,H){Q.get(M.texture).__webglTexture=N,Q.get(M.depthTexture).__webglTexture=H;let V=Q.get(M);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,N){let H=Q.get(M);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,H=0){P=M,R=N,I=H;let V=!0,F=null,lt=!1,Mt=!1;if(M){let Rt=Q.get(M);if(Rt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(T.FRAMEBUFFER,null),V=!1;else if(Rt.__webglFramebuffer===void 0)S.setupRenderTarget(M);else if(Rt.__hasExternalTextures)S.rebindTextures(M,Q.get(M.texture).__webglTexture,Q.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ct=M.depthTexture;if(Rt.__boundDepthTexture!==Ct){if(Ct!==null&&Q.has(Ct)&&(M.width!==Ct.image.width||M.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(M)}}let zt=M.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Mt=!0);let Gt=Q.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Gt[N])?F=Gt[N][H]:F=Gt[N],lt=!0):M.samples>0&&S.useMultisampledRTT(M)===!1?F=Q.get(M).__webglMultisampledFramebuffer:Array.isArray(Gt)?F=Gt[H]:F=Gt,C.copy(M.viewport),W.copy(M.scissor),B=M.scissorTest}else C.copy(vt).multiplyScalar(G).floor(),W.copy(Lt).multiplyScalar(G).floor(),B=wt;if(Z.bindFramebuffer(T.FRAMEBUFFER,F)&&V&&Z.drawBuffers(M,F),Z.viewport(C),Z.scissor(W),Z.setScissorTest(B),lt){let Rt=Q.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+N,Rt.__webglTexture,H)}else if(Mt){let Rt=Q.get(M.texture),zt=N||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Rt.__webglTexture,H||0,zt)}E=-1},this.readRenderTargetPixels=function(M,N,H,V,F,lt,Mt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Q.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At){Z.bindFramebuffer(T.FRAMEBUFFER,At);try{let Rt=M.texture,zt=Rt.format,Gt=Rt.type;if(!pt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-V&&H>=0&&H<=M.height-F&&T.readPixels(N,H,V,F,Bt.convert(zt),Bt.convert(Gt),lt)}finally{let Rt=P!==null?Q.get(P).__webglFramebuffer:null;Z.bindFramebuffer(T.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(M,N,H,V,F,lt,Mt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Q.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At){let Rt=M.texture,zt=Rt.format,Gt=Rt.type;if(!pt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=M.width-V&&H>=0&&H<=M.height-F){Z.bindFramebuffer(T.FRAMEBUFFER,At);let Ct=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ct),T.bufferData(T.PIXEL_PACK_BUFFER,lt.byteLength,T.STREAM_READ),T.readPixels(N,H,V,F,Bt.convert(zt),Bt.convert(Gt),0);let Jt=P!==null?Q.get(P).__webglFramebuffer:null;Z.bindFramebuffer(T.FRAMEBUFFER,Jt);let se=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await gd(T,se,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ct),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,lt),T.deleteBuffer(Ct),T.deleteSync(se),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,N=null,H=0){M.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,M=arguments[1]);let V=Math.pow(2,-H),F=Math.floor(M.image.width*V),lt=Math.floor(M.image.height*V),Mt=N!==null?N.x:0,At=N!==null?N.y:0;S.setTexture2D(M,0),T.copyTexSubImage2D(T.TEXTURE_2D,H,0,0,Mt,At,F,lt),Z.unbindTexture()},this.copyTextureToTexture=function(M,N,H=null,V=null,F=0){M.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,M=arguments[1],N=arguments[2],F=arguments[3]||0,H=null);let lt,Mt,At,Rt,zt,Gt,Ct,Jt,se,re=M.isCompressedTexture?M.mipmaps[F]:M.image;H!==null?(lt=H.max.x-H.min.x,Mt=H.max.y-H.min.y,At=H.isBox3?H.max.z-H.min.z:1,Rt=H.min.x,zt=H.min.y,Gt=H.isBox3?H.min.z:0):(lt=re.width,Mt=re.height,At=re.depth||1,Rt=0,zt=0,Gt=0),V!==null?(Ct=V.x,Jt=V.y,se=V.z):(Ct=0,Jt=0,se=0);let De=Bt.convert(N.format),Kt=Bt.convert(N.type),Pt;N.isData3DTexture?(S.setTexture3D(N,0),Pt=T.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(S.setTexture2DArray(N,0),Pt=T.TEXTURE_2D_ARRAY):(S.setTexture2D(N,0),Pt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,N.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,N.unpackAlignment);let cn=T.getParameter(T.UNPACK_ROW_LENGTH),Qt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Ge=T.getParameter(T.UNPACK_SKIP_PIXELS),mi=T.getParameter(T.UNPACK_SKIP_ROWS),Ue=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,re.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,re.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Rt),T.pixelStorei(T.UNPACK_SKIP_ROWS,zt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Gt);let as=M.isDataArrayTexture||M.isData3DTexture,oe=N.isDataArrayTexture||N.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Ke=Q.get(M),cs=Q.get(N),Be=Q.get(Ke.__renderTarget),wn=Q.get(cs.__renderTarget);Z.bindFramebuffer(T.READ_FRAMEBUFFER,Be.__webglFramebuffer),Z.bindFramebuffer(T.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let Tn=0;Tn<At;Tn++)as&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Q.get(M).__webglTexture,F,Gt+Tn),M.isDepthTexture?(oe&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Q.get(N).__webglTexture,F,se+Tn),T.blitFramebuffer(Rt,zt,lt,Mt,Ct,Jt,lt,Mt,T.DEPTH_BUFFER_BIT,T.NEAREST)):oe?T.copyTexSubImage3D(Pt,F,Ct,Jt,se+Tn,Rt,zt,lt,Mt):T.copyTexSubImage2D(Pt,F,Ct,Jt,se+Tn,Rt,zt,lt,Mt);Z.bindFramebuffer(T.READ_FRAMEBUFFER,null),Z.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else oe?M.isDataTexture||M.isData3DTexture?T.texSubImage3D(Pt,F,Ct,Jt,se,lt,Mt,At,De,Kt,re.data):N.isCompressedArrayTexture?T.compressedTexSubImage3D(Pt,F,Ct,Jt,se,lt,Mt,At,De,re.data):T.texSubImage3D(Pt,F,Ct,Jt,se,lt,Mt,At,De,Kt,re):M.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,F,Ct,Jt,lt,Mt,De,Kt,re.data):M.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,F,Ct,Jt,re.width,re.height,De,re.data):T.texSubImage2D(T.TEXTURE_2D,F,Ct,Jt,lt,Mt,De,Kt,re);T.pixelStorei(T.UNPACK_ROW_LENGTH,cn),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Qt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ge),T.pixelStorei(T.UNPACK_SKIP_ROWS,mi),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ue),F===0&&N.generateMipmaps&&T.generateMipmap(Pt),Z.unbindTexture()},this.copyTextureToTexture3D=function(M,N,H=null,V=null,F=0){return M.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,M=arguments[2],N=arguments[3],F=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,N,H,V,F)},this.initRenderTarget=function(M){Q.get(M).__webglFramebuffer===void 0&&S.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?S.setTextureCube(M,0):M.isData3DTexture?S.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?S.setTexture2DArray(M,0):S.setTexture2D(M,0),Z.unbindTexture()},this.resetState=function(){R=0,I=0,P=null,Z.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var $i=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ha,this.updateRanges=[],this.version=0,this.uuid=en()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=en()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=en()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ae=new A,Ps=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ye(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ye(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ye(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ye(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ye(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array),r=te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ds=class extends zn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ii,fs=new A,Pi=new A,Di=new A,Li=new ot,ps=new ot,Bh=new ee,vr=new A,ms=new A,yr=new A,ih=new ot,Zo=new ot,sh=new ot,Mn=class extends Pe{constructor(t=new Ds){if(super(),this.isSprite=!0,this.type="Sprite",Ii===void 0){Ii=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xr(e,5);Ii.setIndex([0,1,2,0,2,3]),Ii.setAttribute("position",new Ps(n,3,0,!1)),Ii.setAttribute("uv",new Ps(n,2,3,!1))}this.geometry=Ii,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pi.setFromMatrixScale(this.matrixWorld),Bh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Di.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pi.multiplyScalar(-Di.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Mr(vr.set(-.5,-.5,0),Di,o,Pi,s,r),Mr(ms.set(.5,-.5,0),Di,o,Pi,s,r),Mr(yr.set(.5,.5,0),Di,o,Pi,s,r),ih.set(0,0),Zo.set(1,0),sh.set(1,1);let a=t.ray.intersectTriangle(vr,ms,yr,!1,fs);if(a===null&&(Mr(ms.set(-.5,.5,0),Di,o,Pi,s,r),Zo.set(0,1),a=t.ray.intersectTriangle(vr,yr,ms,!1,fs),a===null))return;let c=t.ray.origin.distanceTo(fs);c<t.near||c>t.far||e.push({distance:c,point:fs.clone(),uv:Un.getInterpolation(fs,vr,ms,yr,ih,Zo,sh,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Mr(i,t,e,n,s,r){Li.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ps.x=r*Li.x-s*Li.y,ps.y=s*Li.x+r*Li.y):ps.copy(Li),i.copy(t),i.x+=ps.x,i.y+=ps.y,i.applyMatrix4(Bh)}var rc=class extends Ie{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Oe,h=Oe,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ls=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ui=new ee,rh=new ee,Sr=[],oh=new yn,f0=new ee,gs=new Yt,_s=new ii,Us=class extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,f0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ui),oh.copy(t.boundingBox).applyMatrix4(Ui),this.boundingBox.union(oh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ui),_s.copy(t.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ui),rh.multiplyMatrices(n,Ui),gs.matrixWorld=rh,gs.raycast(t,Sr);for(let o=0,a=Sr.length;o<a;o++){let c=Sr[o];c.instanceId=r,c.object=this,e.push(c)}Sr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rc(new Float32Array(s*this.count),s,this.count,Ic,tn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ns=class extends Ie{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},He=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new A,s=[],r=[],o=[],a=new A,c=new ee;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(_e(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(_e(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fs=class extends He{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oc=class extends Fs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var br=new A,Jo=new Fc,Ko=new Fc,Qo=new Fc,Os=class extends He{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(br.subVectors(s[0],s[1]).add(s[0]),l=br);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(br.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=br),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Jo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),Ko.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),Qo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ko.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Qo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Jo.calc(c),Ko.calc(c),Qo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ah(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function p0(i,t){let e=1-i;return e*e*t}function m0(i,t){return 2*(1-i)*i*t}function g0(i,t){return i*i*t}function Es(i,t,e,n){return p0(i,t)+m0(i,e)+g0(i,n)}function _0(i,t){let e=1-i;return e*e*e*t}function x0(i,t){let e=1-i;return 3*e*e*i*t}function v0(i,t){return 3*(1-i)*i*i*t}function y0(i,t){return i*i*i*t}function ws(i,t,e,n,s){return _0(i,t)+x0(i,e)+v0(i,n)+y0(i,s)}var qr=class extends He{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ws(t,s.x,r.x,o.x,a.x),ws(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ac=class extends He{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ws(t,s.x,r.x,o.x,a.x),ws(t,s.y,r.y,o.y,a.y),ws(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yr=class extends He{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends He{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends He{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Es(t,s.x,r.x,o.x),Es(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends He{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Es(t,s.x,r.x,o.x),Es(t,s.y,r.y,o.y),Es(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends He{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ah(a,c.x,l.x,h.x,u.x),ah(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},hc=Object.freeze({__proto__:null,ArcCurve:oc,CatmullRomCurve3:Os,CubicBezierCurve:qr,CubicBezierCurve3:ac,EllipseCurve:Fs,LineCurve:Yr,LineCurve3:cc,QuadraticBezierCurve:$r,QuadraticBezierCurve3:lc,SplineCurve:Zr}),uc=class extends He{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new hc[s.type]().fromJSON(s))}return this}},Hn=class extends uc{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Yr(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new $r(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new qr(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Zr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Fs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Zi=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new A,h=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ri=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,_=[],m=n/2,f=0;w(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(p,2));function w(){let v=new A,D=new A,R=0,I=(e-t)/n;for(let P=0;P<=r;P++){let E=[],y=P/r,C=y*(e-t)+t;for(let W=0;W<=s;W++){let B=W/s,z=B*c+a,K=Math.sin(z),k=Math.cos(z);D.x=C*K,D.y=-y*n+m,D.z=C*k,u.push(D.x,D.y,D.z),v.set(K,I,k).normalize(),d.push(v.x,v.y,v.z),p.push(B,1-y),E.push(g++)}_.push(E)}for(let P=0;P<s;P++)for(let E=0;E<r;E++){let y=_[E][P],C=_[E+1][P],W=_[E+1][P+1],B=_[E][P+1];(t>0||E!==0)&&(h.push(y,C,B),R+=3),(e>0||E!==r-1)&&(h.push(C,W,B),R+=3)}l.addGroup(f,R,0),f+=R}function b(v){let D=g,R=new ot,I=new A,P=0,E=v===!0?t:e,y=v===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;let C=g;for(let W=0;W<=s;W++){let z=W/s*c+a,K=Math.cos(z),k=Math.sin(z);I.x=E*k,I.y=m*y,I.z=E*K,u.push(I.x,I.y,I.z),d.push(0,y,0),R.x=K*.5+.5,R.y=k*.5*y+.5,p.push(R.x,R.y),g++}for(let W=0;W<s;W++){let B=D+W,z=C+W;v===!0?h.push(z,z+1,B):h.push(z+1,z,B),P+=3}l.addGroup(f,P,v===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sn=class extends Hn{constructor(t){super(t),this.uuid=en(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Hn().fromJSON(s))}return this}},M0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,p;if(n&&(r=T0(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return Bs(r,o,e,a,c,p,0),o}};function zh(i,t,e,n,s){let r,o;if(s===O0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=ch(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=ch(r,i[r],i[r+1],o);return o&&ao(o,o.next)&&(ks(o),o=o.next),o}function oi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ao(e,e.next)||ce(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Bs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&P0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?b0(i,n,s,r):S0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ks(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=E0(oi(i),t,e),Bs(i,t,e,n,s,r,2)):o===2&&w0(i,t,e,n,s,r):Bs(oi(i),t,e,n,s,r,1);break}}}function S0(i){let t=i.prev,e=i,n=i.next;if(ce(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Fi(s,a,r,c,o,l,g.x,g.y)&&ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function b0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ce(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=dc(p,g,t,e,n),w=dc(_,m,t,e,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=f&&v&&v.z<=w;){if(b.x>=p&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Fi(a,h,c,u,l,d,b.x,b.y)&&ce(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Fi(a,h,c,u,l,d,v.x,v.y)&&ce(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=f;){if(b.x>=p&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Fi(a,h,c,u,l,d,b.x,b.y)&&ce(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=w;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Fi(a,h,c,u,l,d,v.x,v.y)&&ce(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function E0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ao(s,r)&&kh(s,n,n.next,r)&&zs(s,r)&&zs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ks(n),ks(n.next),n=i=r),n=n.next}while(n!==i);return oi(n)}function w0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&U0(o,a)){let c=Hh(o,a);o=oi(o,o.next),c=oi(c,c.next),Bs(o,t,e,n,s,r,0),Bs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function T0(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=zh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(L0(l));for(s.sort(A0),r=0;r<s.length;r++)e=R0(s[r],e);return e}function A0(i,t){return i.x-t.x}function R0(i,t){let e=C0(i,t);if(!e)return t;let n=Hh(e,i);return oi(n,n.next),oi(e,e.next)}function C0(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Fi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),zs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&I0(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function I0(i,t){return ce(i.prev,i,t.prev)<0&&ce(t.next,i,i.next)<0}function P0(i,t,e,n){let s=i;do s.z===0&&(s.z=dc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,D0(s)}function D0(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function dc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function L0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function U0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!N0(i,t)&&(zs(i,t)&&zs(t,i)&&F0(i,t)&&(ce(i.prev,i,t.prev)||ce(i,t.prev,t))||ao(i,t)&&ce(i.prev,i,i.next)>0&&ce(t.prev,t,t.next)>0)}function ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ao(i,t){return i.x===t.x&&i.y===t.y}function kh(i,t,e,n){let s=wr(ce(i,t,e)),r=wr(ce(i,t,n)),o=wr(ce(e,n,i)),a=wr(ce(e,n,t));return!!(s!==r&&o!==a||s===0&&Er(i,e,t)||r===0&&Er(i,n,t)||o===0&&Er(e,i,n)||a===0&&Er(e,t,n))}function Er(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wr(i){return i>0?1:i<0?-1:0}function N0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&kh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zs(i,t){return ce(i.prev,i,i.next)<0?ce(i,t,i.next)>=0&&ce(i,i.prev,t)>=0:ce(i,t,i.prev)<0||ce(i,i.next,t)<0}function F0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hh(i,t){let e=new fc(i.i,i.x,i.y),n=new fc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ch(i,t,e,n){let s=new fc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function O0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ts=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lh(t),hh(n,t);let o=t.length;e.forEach(lh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,hh(n,e[c]);let a=M0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function lh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ji=class i extends ve{constructor(t=new Sn([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:B0,b,v=!1,D,R,I,P;f&&(b=f.getSpacedPoints(h),v=!0,d=!1,D=f.computeFrenetFrames(h,!1),R=new A,I=new A,P=new A),d||(m=0,p=0,g=0,_=0);let E=a.extractPoints(l),y=E.shape,C=E.holes;if(!Ts.isClockWise(y)){y=y.reverse();for(let $=0,tt=C.length;$<tt;$++){let T=C[$];Ts.isClockWise(T)&&(C[$]=T.reverse())}}let B=Ts.triangulateShape(y,C),z=y;for(let $=0,tt=C.length;$<tt;$++){let T=C[$];y=y.concat(T)}function K($,tt,T){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(tt,T)}let k=y.length,it=B.length;function G($,tt,T){let Et,et,pt,Z=$.x-tt.x,ht=$.y-tt.y,Q=T.x-$.x,S=T.y-$.y,x=Z*Z+ht*ht,U=Z*S-ht*Q;if(Math.abs(U)>Number.EPSILON){let q=Math.sqrt(x),J=Math.sqrt(Q*Q+S*S),Y=tt.x-ht/q,ft=tt.y+Z/q,ct=T.x-S/J,_t=T.y+Q/J,Xt=((ct-Y)*S-(_t-ft)*Q)/(Z*S-ht*Q);Et=Y+Z*Xt-$.x,et=ft+ht*Xt-$.y;let rt=Et*Et+et*et;if(rt<=2)return new ot(Et,et);pt=Math.sqrt(rt/2)}else{let q=!1;Z>Number.EPSILON?Q>Number.EPSILON&&(q=!0):Z<-Number.EPSILON?Q<-Number.EPSILON&&(q=!0):Math.sign(ht)===Math.sign(S)&&(q=!0),q?(Et=-ht,et=Z,pt=Math.sqrt(x)):(Et=Z,et=ht,pt=Math.sqrt(x/2))}return new ot(Et/pt,et/pt)}let st=[];for(let $=0,tt=z.length,T=tt-1,Et=$+1;$<tt;$++,T++,Et++)T===tt&&(T=0),Et===tt&&(Et=0),st[$]=G(z[$],z[T],z[Et]);let dt=[],vt,Lt=st.concat();for(let $=0,tt=C.length;$<tt;$++){let T=C[$];vt=[];for(let Et=0,et=T.length,pt=et-1,Z=Et+1;Et<et;Et++,pt++,Z++)pt===et&&(pt=0),Z===et&&(Z=0),vt[Et]=G(T[Et],T[pt],T[Z]);dt.push(vt),Lt=Lt.concat(vt)}for(let $=0;$<m;$++){let tt=$/m,T=p*Math.cos(tt*Math.PI/2),Et=g*Math.sin(tt*Math.PI/2)+_;for(let et=0,pt=z.length;et<pt;et++){let Z=K(z[et],st[et],Et);at(Z.x,Z.y,-T)}for(let et=0,pt=C.length;et<pt;et++){let Z=C[et];vt=dt[et];for(let ht=0,Q=Z.length;ht<Q;ht++){let S=K(Z[ht],vt[ht],Et);at(S.x,S.y,-T)}}}let wt=g+_;for(let $=0;$<k;$++){let tt=d?K(y[$],Lt[$],wt):y[$];v?(I.copy(D.normals[0]).multiplyScalar(tt.x),R.copy(D.binormals[0]).multiplyScalar(tt.y),P.copy(b[0]).add(I).add(R),at(P.x,P.y,P.z)):at(tt.x,tt.y,0)}for(let $=1;$<=h;$++)for(let tt=0;tt<k;tt++){let T=d?K(y[tt],Lt[tt],wt):y[tt];v?(I.copy(D.normals[$]).multiplyScalar(T.x),R.copy(D.binormals[$]).multiplyScalar(T.y),P.copy(b[$]).add(I).add(R),at(P.x,P.y,P.z)):at(T.x,T.y,u/h*$)}for(let $=m-1;$>=0;$--){let tt=$/m,T=p*Math.cos(tt*Math.PI/2),Et=g*Math.sin(tt*Math.PI/2)+_;for(let et=0,pt=z.length;et<pt;et++){let Z=K(z[et],st[et],Et);at(Z.x,Z.y,u+T)}for(let et=0,pt=C.length;et<pt;et++){let Z=C[et];vt=dt[et];for(let ht=0,Q=Z.length;ht<Q;ht++){let S=K(Z[ht],vt[ht],Et);v?at(S.x,S.y+b[h-1].y,b[h-1].x+T):at(S.x,S.y,u+T)}}}O(),nt();function O(){let $=s.length/3;if(d){let tt=0,T=k*tt;for(let Et=0;Et<it;Et++){let et=B[Et];It(et[2]+T,et[1]+T,et[0]+T)}tt=h+m*2,T=k*tt;for(let Et=0;Et<it;Et++){let et=B[Et];It(et[0]+T,et[1]+T,et[2]+T)}}else{for(let tt=0;tt<it;tt++){let T=B[tt];It(T[2],T[1],T[0])}for(let tt=0;tt<it;tt++){let T=B[tt];It(T[0]+k*h,T[1]+k*h,T[2]+k*h)}}n.addGroup($,s.length/3-$,0)}function nt(){let $=s.length/3,tt=0;St(z,tt),tt+=z.length;for(let T=0,Et=C.length;T<Et;T++){let et=C[T];St(et,tt),tt+=et.length}n.addGroup($,s.length/3-$,1)}function St($,tt){let T=$.length;for(;--T>=0;){let Et=T,et=T-1;et<0&&(et=$.length-1);for(let pt=0,Z=h+m*2;pt<Z;pt++){let ht=k*pt,Q=k*(pt+1),S=tt+Et+ht,x=tt+et+ht,U=tt+et+Q,q=tt+Et+Q;Nt(S,x,U,q)}}}function at($,tt,T){c.push($),c.push(tt),c.push(T)}function It($,tt,T){Tt($),Tt(tt),Tt(T);let Et=s.length/3,et=w.generateTopUV(n,s,Et-3,Et-2,Et-1);kt(et[0]),kt(et[1]),kt(et[2])}function Nt($,tt,T,Et){Tt($),Tt(tt),Tt(Et),Tt(tt),Tt(T),Tt(Et);let et=s.length/3,pt=w.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);kt(pt[0]),kt(pt[1]),kt(pt[3]),kt(pt[1]),kt(pt[2]),kt(pt[3])}function Tt($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function kt($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return z0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hc[s.type]().fromJSON(s)),new i(n,t.options)}},B0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-u),new ot(d,1-g),new ot(_,1-f)]:[new ot(a,1-c),new ot(h,1-u),new ot(p,1-g),new ot(m,1-f)]}};function z0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Jr=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,p=new A,g=new ot;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let f=r+m/n*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let f=0;f<n;f++){let w=f+m,b=w,v=w+n+1,D=w+n+2,R=w+1;a.push(b,v,R),a.push(v,D,R)}}this.setIndex(a),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Hs=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new A,d=new A,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let w=[],b=f/n,v=0;f===0&&o===0?v=.5/e:f===n&&c===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){let R=D/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(R+v,1-b),w.push(l++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<e;w++){let b=h[f][w+1],v=h[f][w],D=h[f+1][w],R=h[f+1][w+1];(f!==0||o>0)&&p.push(b,v,R),(f!==n-1||c<Math.PI)&&p.push(v,D,R)}this.setIndex(p),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var on=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new A,u=new A,d=new A;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,w=(s+1)*p+g;o.push(_,m,w),o.push(m,f,w)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Vn=class extends zn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Kr=class extends Vn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Tr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function k0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pc=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cl:r=t,a=2*e-n;break;case ll:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cl:o=t,c=2*n-e;break;case ll:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,w=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let D=0;D!==a;++D)r[D]=f*o[h+D]+w*o[l+D]+b*o[c+D]+v*o[u+D];return r}},mc=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},gc=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case ka:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return So}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&k0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Je.prototype.TimeBufferType=Float32Array;Je.prototype.ValueBufferType=Float32Array;Je.prototype.DefaultInterpolation=ka;var ai=class extends Je{constructor(t,e,n){super(t,e,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Lr;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Je{};_c.prototype.ValueTypeName="color";var xc=class extends Je{};xc.prototype.ValueTypeName="number";var vc=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Qr=class extends Je{InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends Je{constructor(t,e,n){super(t,e,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Lr;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Je{};yc.prototype.ValueTypeName="vector";var uh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Mc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},H0=new Mc,Vs=class{constructor(t){this.manager=t!==void 0?t:H0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sc=class extends Vs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=uh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Cs("img");function c(){h(),uh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var jr=class extends Vs{constructor(t){super(t)}load(t,e,n,s){let r=new Ie,o=new Sc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},to=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var jo=new ee,dh=new A,fh=new A,eo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fh),e.updateMatrixWorld(),jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ph=new ee,xs=new A,ta=new A,bc=class extends eo{constructor(){super(new Ee(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(xs),ta.copy(n.position),ta.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ta),n.updateMatrixWorld(),s.makeTranslation(-xs.x,-xs.y,-xs.z),ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph)}},no=class extends to{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ec=class extends eo{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Ec}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oc="\\[\\]\\.:\\/",V0=new RegExp("["+Oc+"]","g"),Bc="[^"+Oc+"]",G0="[^"+Oc.replace("\\.","")+"]",W0=/((?:WC+[\/:])*)/.source.replace("WC",Bc),X0=/(WCOD+)?/.source.replace("WCOD",G0),q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),Y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),$0=new RegExp("^"+W0+X0+q0+Y0+"$"),Z0=["material","materials","bones","map"],wc=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V0,"")}static parseTrackName(t){let e=$0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=wc;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var __=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var co=class{constructor(t=.1,e=6){this.maxEdgeLength=t,this.maxIterations=e}modify(t){t.index!==null&&(t=t.toNonIndexed());let e=this.maxIterations,n=this.maxEdgeLength*this.maxEdgeLength,s=new A,r=new A,o=new A,a=new A,c=[s,r,o,a],l=new A,h=new A,u=new A,d=new A,p=[l,h,u,d],g=new Ot,_=new Ot,m=new Ot,f=new Ot,w=[g,_,m,f],b=new ot,v=new ot,D=new ot,R=new ot,I=[b,v,D,R],P=new ot,E=new ot,y=new ot,C=new ot,W=[P,E,y,C],B=t.attributes,z=B.normal!==void 0,K=B.color!==void 0,k=B.uv!==void 0,it=B.uv1!==void 0,G=B.position.array,st=z?B.normal.array:null,dt=K?B.color.array:null,vt=k?B.uv.array:null,Lt=it?B.uv1.array:null,wt=G,O=st,nt=dt,St=vt,at=Lt,It=0,Nt=!0;function Tt($,tt,T){let Et=c[$],et=c[tt],pt=c[T];if(wt.push(Et.x,Et.y,Et.z),wt.push(et.x,et.y,et.z),wt.push(pt.x,pt.y,pt.z),z){let Z=p[$],ht=p[tt],Q=p[T];O.push(Z.x,Z.y,Z.z),O.push(ht.x,ht.y,ht.z),O.push(Q.x,Q.y,Q.z)}if(K){let Z=w[$],ht=w[tt],Q=w[T];nt.push(Z.r,Z.g,Z.b),nt.push(ht.r,ht.g,ht.b),nt.push(Q.r,Q.g,Q.b)}if(k){let Z=I[$],ht=I[tt],Q=I[T];St.push(Z.x,Z.y),St.push(ht.x,ht.y),St.push(Q.x,Q.y)}if(it){let Z=W[$],ht=W[tt],Q=W[T];at.push(Z.x,Z.y),at.push(ht.x,ht.y),at.push(Q.x,Q.y)}}for(;Nt&&It<e;){It++,Nt=!1,G=wt,wt=[],z&&(st=O,O=[]),K&&(dt=nt,nt=[]),k&&(vt=St,St=[]),it&&(Lt=at,at=[]);for(let $=0,tt=0,T=G.length;$<T;$+=9,tt+=6){s.fromArray(G,$+0),r.fromArray(G,$+3),o.fromArray(G,$+6),z&&(l.fromArray(st,$+0),h.fromArray(st,$+3),u.fromArray(st,$+6)),K&&(g.fromArray(dt,$+0),_.fromArray(dt,$+3),m.fromArray(dt,$+6)),k&&(b.fromArray(vt,tt+0),v.fromArray(vt,tt+2),D.fromArray(vt,tt+4)),it&&(P.fromArray(Lt,tt+0),E.fromArray(Lt,tt+2),y.fromArray(Lt,tt+4));let Et=s.distanceToSquared(r),et=r.distanceToSquared(o),pt=s.distanceToSquared(o);Et>n||et>n||pt>n?(Nt=!0,Et>=et&&Et>=pt?(a.lerpVectors(s,r,.5),z&&d.lerpVectors(l,h,.5),K&&f.lerpColors(g,_,.5),k&&R.lerpVectors(b,v,.5),it&&C.lerpVectors(P,E,.5),Tt(0,3,2),Tt(3,1,2)):et>=Et&&et>=pt?(a.lerpVectors(r,o,.5),z&&d.lerpVectors(h,u,.5),K&&f.lerpColors(_,m,.5),k&&R.lerpVectors(v,D,.5),it&&C.lerpVectors(E,y,.5),Tt(0,1,3),Tt(3,2,0)):(a.lerpVectors(s,o,.5),z&&d.lerpVectors(l,u,.5),K&&f.lerpColors(g,m,.5),k&&R.lerpVectors(b,D,.5),it&&C.lerpVectors(P,y,.5),Tt(0,1,3),Tt(3,1,2))):Tt(0,1,2)}}let kt=new ve;return kt.setAttribute("position",new Zt(wt,3)),z&&kt.setAttribute("normal",new Zt(O,3)),K&&kt.setAttribute("color",new Zt(nt,3)),k&&kt.setAttribute("uv",new Zt(St,2)),it&&kt.setAttribute("uv1",new Zt(at,2)),kt}};function Vh(i,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,s=[new A,new A,new A],r=new A,o=new A,a=new A,c=new A;function l(_){let m=~~(_.x*n),f=~~(_.y*n),w=~~(_.z*n);return`${m},${f},${w}`}let h=i.index?i.toNonIndexed():i,u=h.attributes.position,d={};for(let _=0,m=u.count/3;_<m;_++){let f=3*_,w=s[0].fromBufferAttribute(u,f+0),b=s[1].fromBufferAttribute(u,f+1),v=s[2].fromBufferAttribute(u,f+2);r.subVectors(v,b),o.subVectors(w,b);let D=new A().crossVectors(r,o).normalize();for(let R=0;R<3;R++){let I=s[R],P=l(I);P in d||(d[P]=[]),d[P].push(D)}}let p=new Float32Array(u.count*3),g=new we(p,3,!1);for(let _=0,m=u.count/3;_<m;_++){let f=3*_,w=s[0].fromBufferAttribute(u,f+0),b=s[1].fromBufferAttribute(u,f+1),v=s[2].fromBufferAttribute(u,f+2);r.subVectors(v,b),o.subVectors(w,b),a.crossVectors(r,o).normalize();for(let D=0;D<3;D++){let R=s[D],I=l(R),P=d[I];c.set(0,0,0);for(let E=0,y=P.length;E<y;E++){let C=P[E];a.dot(C)>e&&c.add(C)}c.normalize(),g.setXYZ(f+D,c.x,c.y,c.z)}}return h.setAttribute("normal",g),h}var ts=(i,t)=>Math.exp(-(i*i)/(t*t)),J0=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},kc=2.4,Hc=3.4,Ws=16;function K0(i,t,e){let n=Math.abs(i),s=t<0?-t:0,r=t>0?t:0,o=n/.84*(1+.36*s*s),a=e>0?e/1.08:-e/1.1*(1+.5*s*s),c=Math.pow(Math.pow(o,kc)+Math.pow(a,kc),1/kc),l=Math.pow(Math.pow(c,Hc)+Math.pow(r/1.35,Hc),1/Hc),h=Math.pow(l,Ws);return s&&(h+=Math.pow((n+s)/1.62,Ws)+Math.pow(Math.max(0,e+.5*s)/1.55,Ws)+Math.pow(s/1.35,Ws)),Math.pow(h,-1/Ws)}function Q0(i,t,e){if(e<=0)return 0;let n=Math.abs(i),s=0;return s-=.05*ts(n-.42,.26)*ts(t+.06,.1),s-=.05*ts(n-.6,.2)*ts(t+.62,.3),s+=.035*ts(i,.34)*ts(t+.95,.22),s*J0(0,.4,e)}function bn(i,t,e,n){let s=Math.hypot(i,t),r=s<1e-6?1:Math.sin(s)/s,o=i*r,a=t*r,c=Math.cos(s),l=K0(o,a,c);return l+=Q0(o*l,a*l,c)+e,n.set(o*l,a*l,c*l)}var li=new A,Vc=new A,Gc=new A;function Yh([i,t]){let e=(947-i)/504,n=(994-t)/504,s=e*1.02,r=n*.95;for(let o=0;o<30;o++){bn(s,r,0,li);let a=e-li.x,c=n-li.y;if(Math.abs(a)+Math.abs(c)<1e-5)break;let l=.001;bn(s+l,r,0,Vc),bn(s,r+l,0,Gc);let h=(Vc.x-li.x)/l,u=(Gc.x-li.x)/l,d=(Vc.y-li.y)/l,p=(Gc.y-li.y)/l,g=h*p-u*d,_=Math.abs(g)<.03?.25:.8,m=(p*a-u*c)/(g||.001),f=(h*c-d*a)/(g||.001),w=Math.min(1,.2/(Math.hypot(m,f)||1));s+=m*_*w,r+=f*_*w}return[s,r]}var ue=(i,t=6)=>i.length<3?i:new Os(i.map(([n,s])=>new A(n,s,0)),!1,"centripetal").getPoints((i.length-1)*t).map(n=>[n.x,n.y]),fo=(...i)=>i.flat().filter((t,e,n)=>!e||Math.hypot(t[0]-n[e-1][0],t[1]-n[e-1][1])>1e-4),hi=i=>{let t=i.map(([e,n])=>[Math.abs(e)<.002?0:e,n]);return[...t,...t.slice().reverse().filter(([e])=>e).map(([e,n])=>[-e,n])]},Te=(...i)=>fo(...i).map(Yh),En=new A,lo=new A,Wc=new A,ho=new A,uo=new A,es=new A,Xs=new A;function j0(i,t){let e=i.attributes.position,n=i.attributes.normal,s=.004,r=new Map;for(let o=0;o<e.count;o++){let a=e.getX(o),c=e.getY(o),l=e.getZ(o)+t,h=(Math.round(a*8192)+65536)*262144+Math.round(c*8192)+65536,u=r.get(h);u||(u=[new A,new A,new A],bn(a,c,0,u[0]),u[1].copy(bn(a+s,c,0,lo)).sub(bn(a-s,c,0,Wc)).divideScalar(2*s),u[2].copy(bn(a,c+s,0,lo)).sub(bn(a,c-s,0,Wc)).divideScalar(2*s),r.set(h,u)),En.copy(u[0]),ho.copy(u[1]),uo.copy(u[2]),es.crossVectors(ho,uo).normalize();let d=n.getX(o),p=n.getY(o),g=n.getZ(o);Xs.set(0,0,0).addScaledVector(lo.crossVectors(uo,es),d).addScaledVector(Wc.crossVectors(es,ho),p);let _=ho.dot(lo.crossVectors(uo,es))||1;Xs.divideScalar(_).addScaledVector(es,g).normalize(),n.setXYZ(o,Xs.x,Xs.y,Xs.z),En.addScaledVector(es,l),e.setXYZ(o,En.x,En.y,En.z)}}var Gh=i=>i.map(([t,e])=>new ot(t,e));function Wh(i,{holes:t=[],depth:e=.05,bevel:n=.014,lift:s=0,edge:r=.09}={}){let o=new Sn(Gh(i));for(let l of t)o.holes.push(new Hn(Gh(l)));let a=new Ji(o,{depth:e,steps:1,bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:2});a.deleteAttribute("uv"),a=Vh(a,.9),a=new co(r,40).modify(a),j0(a,s),a.computeBoundingBox();let c=a.boundingBox.getCenter(new A);return a.translate(-c.x,-c.y,-c.z),{geo:a,centre:c}}function Xh({geo:i,centre:t}){let e=i.clone();for(let n of["position","normal"]){let s=e.attributes[n].array;for(let r=0;r<s.length;r+=9)for(let o=0;o<3;o++)s[r+o*3]*=-1;for(let r=0;r<s.length;r+=9)for(let o=0;o<3;o++){let a=s[r+3+o];s[r+3+o]=s[r+6+o],s[r+6+o]=a}}return{geo:e,centre:new A(-t.x,t.y,t.z)}}var qh=i=>ue([[947,736+i],[905,728+i],[862,698+i],[815,645+i],[768,588+i],[728,543+i],[692,517+i],[655,505+i],[618,503+i]],3),t_=()=>Te(ue([[632,962],[700,984],[775,1006],[846,1022]],3),ue([[840,1048],[822,1066],[770,1064],[712,1054],[664,1035],[636,1002]],3));function e_(){let i=hi(Te(qh(0),ue([[618,503],[597,590],[587,690],[590,790],[603,862],[622,908],[642,934]],3),ue([[642,934],[700,966],[780,994],[862,1011],[947,1016]],3))),t=a=>hi(Te(ue([[947,768+a],[898,757+a],[845,722+a],[796,666+a],[750,610+a],[712,568+a],[680,546+a],[646+a,534+a]],3),ue([[646+a,534+a],[626+a,610],[615+a,700],[618+a,785],[632+a,850],[652+a,892],[672+a,910-a]],3),ue([[672+a,910-a],[725,936-a],[795,961-a],[868,978-a],[947,985-a]],3))),[e,n]=Yh([608,494]),s=(a,c)=>a.map(([l,h])=>[l+c,h]),r=Te(ue([[618,503],[597,590],[587,690],[590,790],[603,862],[622,908]],3)),o=Te(ue([[556,850],[549,930],[554,1010],[572,1084]],3));return[{mat:"trim",lift:.035,holes:[t(0)],pts:i,to:[-.74,.86,.9],spin:[-.5,-.5,.45]},{mat:"under",lift:-.02,depth:.02,bevel:0,edge:.16,pts:i,to:[0,0,0],spin:[0,0,0],with:!0},{mat:"trim",lift:.018,edge:.07,pts:t(3),to:[-.74,.86,.9],spin:[-.5,-.5,.45],with:!0},{mat:"trim",edge:.065,pts:hi(Te([[947,1022],[853,1022],[846,1052]],ue([[827,1071],[770,1070],[710,1060],[660,1041],[629,1006],[622,962]],3),ue([[600,925],[580,880],[570,836]],3),ue([[556,850],[549,930],[554,1010],[572,1084],[612,1152],[662,1228],[715,1310],[760,1380],[798,1438]],3),[[947,1438]])),to:[.8,-.62,1],spin:[.35,.6,-.5]},{mat:"paint",lift:.012,edge:.1,pts:hi(fo(Te(qh(-9),[[608,494]]),ue([[e,n],[e+.13,n+.32],[1.02,1.75],[.62,2.35],[0,2.55]],6))),to:[.62,1.12,-.4],spin:[-.35,.3,-.35]},{mat:"paint",pair:!0,edge:.13,pts:fo(s(r,.035),Te([[604,916],[580,872],[570,828]]),s(o,.035),[[1.32,-.2],[1.75,-.37],[2.5,-.45]],ue([[2.55,.3],[2.15,1.25],[1.2,1.98],[e+.17,n+.3]],6)),to:[.98,.3,-.6],spin:[0,.5,.2]},{mat:"paint",pair:!0,pts:fo(Te(ue([[557,1080],[600,1152],[640,1215]],4),ue([[630,1262],[640,1322],[668,1390],[706,1444],[738,1474]],4),[[714,1500],[720,1584],[764,1622],[806,1668]]),ue([[.62,-1.5],[1.2,-1.62],[1.9,-1.5],[2.4,-.95],[2.48,-.5]],5),[[1.76,-.42],[1.33,-.25]]),to:[.88,-.5,.5],spin:[.4,.5,-.4]},{mat:"steel",pair:!0,lift:-.03,pts:Te(ue([[646,1226],[700,1306],[748,1380],[790,1442]],3),[[752,1470]],ue([[712,1440],[672,1386],[645,1318],[636,1262]],3)),holes:[Te(ue([[667,1290],[694,1330],[724,1386],[744,1436]],3),ue([[724,1428],[692,1384],[668,1330]],3))],to:[.62,-.92,.9],spin:[.6,.3,.6]},{mat:"trim",pair:!0,lift:.014,pts:Te([[790,1446],[804,1446],[834,1503],[768,1614],[730,1584],[722,1501],[756,1468]]),to:[.7,.6,.3],spin:[.2,.5,.5]},{mat:"trim",lift:.012,pts:hi(Te([[947,1446],[812,1446],[839,1496],[947,1496]])),to:[.2,-1,1.1],spin:[.8,0,.3]},{mat:"paint",pts:hi(Te([[947,1504],[843,1504],[868,1572],[947,1572]])),to:[-.24,-1.02,1],spin:[.9,0,-.3]},{mat:"paint",pair:!0,pts:Te([[836,1514],[860,1577],[814,1664],[772,1617]]),to:[.46,-.98,.7],spin:[.8,.4,.4]},{mat:"paint",lift:-.012,pts:hi(Te([[947,1580],[867,1580],[820,1668],[947,1669]])),to:[0,-.99,.6],spin:[.9,0,0]}]}function $h(i){let t=new he,e=[],n,s=(a,c)=>{n=c?Xh(n):Wh(a.pts,a);let{geo:l,centre:h}=n,u=new he;if(u.add(new Yt(l,i[a.mat])),a.with){let p=e[e.length-1];u.position.copy(h).sub(p.home),p.g.add(u);return}u.position.copy(h),t.add(u);let d=c?-1:1;e.push({g:u,home:h.clone(),to:new A(a.to[0]*d,a.to[1],a.to[2]),spin:new A(a.spin[0],a.spin[1]*d,a.spin[2]*d),seed:e.length*1.7,delay:Math.min(.32,Math.abs(h.z-1)*.16+(h.y+1.2)*.06)})},r={root:t,plates:e,inner:null,eyes:null};return r.done=(async()=>{let a=()=>new Promise(c=>setTimeout(c));await a();for(let c of e_())s(c,!1),c.pair&&s(c,!0),await a();o()})(),r;function o(){let a=new Hs(1,40,28).scale(.34,.43,.13);for(let _ of[-1,1]){let m=new he,f=new Yt(new on(.19,.022,12,48).scale(1,1.25,1),i.trim),w=new Yt(new ri(.17,.19,.05,40).rotateX(Math.PI/2).scale(1,1.25,1),i.steel),b=new Yt(new Zi(.06,32),i.glow);f.position.z=.1,w.position.z=.1,b.position.z=.13,m.add(new Yt(a,i.paint),f,w,b),m.position.set(_*.82,.2,-.06);let v=_*Math.PI/2;m.rotation.y=v,t.add(m),e.push({g:m,home:m.position.clone(),baseY:v,to:new A(_*.84,.02,1.2),spin:new A(.3,-_*1.1,.2),seed:40+_,delay:.05})}let c=new he,l=new Hs(1,72,48),h=l.attributes.position,u=new A;for(let _=0;_<h.count;_++){u.fromBufferAttribute(h,_).normalize();let m=Math.acos(Math.min(1,Math.max(-1,u.z))),f=Math.hypot(u.x,u.y)||1;bn(u.x/f*m,u.y/f*m,-.03,En),h.setXYZ(_,En.x,En.y,En.z)}l.computeVertexNormals(),c.add(new Yt(l,i.under));let d=new he,p=t_(),g=Wh(p,{depth:.012,bevel:0,edge:.12});for(let{geo:_,centre:m}of[g,Xh(g)]){let f=new Yt(_,i.glow);f.position.copy(m);let w=new Mn(i.halo);w.position.copy(m),w.position.z+=.16,w.scale.set(.85,.42,1),d.add(f,w)}c.add(d),t.add(c),r.inner=c,r.eyes=d}}var ui=Math.PI*2;function po(i,t,e=0,n=.08){let s=new Sn,r=160;for(let o=0;o<=r;o++){let a=o/r*ui,c=i;if(e){let l=a/ui*e%1;l>.42&&l<.58&&(c-=n)}s[o?"lineTo":"moveTo"](Math.cos(a)*c,Math.sin(a)*c)}return s.holes.push(new Hn().absarc(0,0,t,0,ui,!0)),s}var ns=(i,t,e=.02)=>{let n=new Ji(i,{depth:t,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:2,curveSegments:72});return n.translate(0,0,-t/2),n};function n_(i=1){let t=new Sn;return[[0,.52],[.5,-.4],[.24,-.4],[0,.06],[-.24,-.4],[-.5,-.4]].forEach(([e,n],s)=>t[s?"lineTo":"moveTo"](e*i,n*i)),t.closePath(),t}function Zh(i){let t=new he,e=new he,n=new he,s=new he,r=new ee,o=new nn,a=new A(1,1,1),c=new A(0,0,1);e.add(new Yt(ns(po(1.72,1.28,12,.09),.34,.035),i.back.paint)),e.add(new Yt(ns(po(1.3,1.2),.42,.02),i.back.trim));let l=new Yt(new ri(1.24,1.24,.1,80).rotateX(Math.PI/2),i.back.steel);l.position.z=-.14,e.add(l);let h=new Us(new ri(.06,.06,.08,6).rotateX(Math.PI/2),i.back.trim,12);for(let v=0;v<12;v++){let D=v/12*ui;h.setMatrixAt(v,r.compose(new A(Math.cos(D)*1.5,Math.sin(D)*1.5,.21),o.identity(),a))}e.add(h);let u=10,d=new Sn,p=ui/u*.33;d.absarc(0,0,1.13,-p,p,!1),d.absarc(0,0,.77,p,-p,!0);let g=ns(d,.2,.025),_=[];for(let v=0;v<u;v++){let D=new he;D.add(new Yt(g,i.mid.steel));let R=new Us(new on(.2,.021,8,28).rotateX(Math.PI/2).scale(1.02,1,.78),i.mid.copper,7);for(let y=0;y<7;y++){let C=-p*.78+p*1.56*y/6;R.setMatrixAt(y,r.compose(new A(Math.cos(C)*.95,Math.sin(C)*.95,0),o.setFromAxisAngle(c,C),a))}D.add(R);let I=i.mid.lamp.clone(),P=new Yt(new kn(.3,.055,.12),I),E=p*1.51;P.position.set(Math.cos(E)*.95,Math.sin(E)*.95,0),P.rotation.z=E,D.add(P),D.rotation.z=Math.PI/2-v/u*ui,n.add(D),_.push(I)}let m=new Yt(new on(.69,.045,16,96),i.mid.glow);n.add(m);let f=new Mn(i.mid.halo.clone());f.scale.setScalar(3.4),n.add(f),s.add(new Yt(ns(po(.66,.56),.12,.02),i.front.trim)),s.add(new Yt(ns(po(1.22,1.12,24,.035),.08,.018),i.front.trim));for(let v=0;v<3;v++){let D=new Yt(new kn(.1,.5,.07),i.front.trim),R=Math.PI/2+v/3*ui+Math.PI;D.position.set(Math.cos(R)*.89,Math.sin(R)*.89,0),D.rotation.z=R-Math.PI/2,s.add(D)}let w=new Yt(ns(n_(.86),.09,.015),i.front.glow);w.position.set(0,-.03,.02),s.add(w);let b=new Mn(i.front.halo.clone());return b.scale.setScalar(1.9),b.position.z=.1,s.add(b),t.add(e,n,s),{root:t,back:e,mid:n,front:s,coils:_,light:m,mark:w,ringHalo:f,markHalo:b}}var di={red:{paint:"#9c0a14",trim:"#e6b94f",steel:"#5a5d69",copper:"#d9793c",glow:"#e9fbff",halo:"#7fdcff",disc:["#ffd06a","#e58a1c"],rim:"#ff5a3c"},black:{paint:"#15131c",trim:"#b9bfd2",steel:"#5b5675",copper:"#8a5cff",glow:"#f1e8ff",halo:"#9a66ff",disc:["#c3a4ff","#6a35e8"],rim:"#8a5cff"}},Kh=28,Jh=Math.tan(Ch.degToRad(Kh/2)),fi=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),qs=(i,t,e)=>{let n=fi((e-i)/(t-i));return n*n*(3-2*n)},xe=(i,t,e)=>i+(t-i)*e,Gn=(i,t,e,n)=>xe(i,t,1-Math.exp(-e*n)),Xc=i=>1+(1.35+1)*Math.pow(i-1,3)+1.35*Math.pow(i-1,2);function i_(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.55)"),e.addColorStop(.45,"rgba(255,255,255,.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Ns(i)}function s_(i){let t=new $i;t.background=new Ot(657417);let e=(r,o,a,c,l,h,u=16777215)=>{let d=new Yt(new si(r,o),new Ze({color:new Ot(u).multiplyScalar(h),side:ke}));d.position.set(a,c,l),d.lookAt(0,0,0),t.add(d)};e(7,3,0,9,3,7),e(1.6,9,-8,1.5,3.5,9),e(1.6,9,8,1.5,2.5,7,16773600),e(1,8,-5,0,-8,8),e(1,8,5,0,-8,8),e(8,3,0,1.4,10,1.7),e(1,9,.4,.5,9,13),e(2.2,2.2,-4.5,4.5,8,5),e(14,6,0,-9,2,.4,16770778);let n=new Yi(i),s=n.fromScene(t,.025).texture;return n.dispose(),s}function Qh({photo:i,reduced:t,onSlow:e}){let n=new Wr({antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setClearColor(0,0),n.toneMapping=Tc,n.toneMappingExposure=1.05;let s=matchMedia("(pointer: coarse)").matches,r=Math.min(devicePixelRatio||1,s?2:1.75),o=s_(n),a=i_(),c=[],l=(Z,ht,Q)=>{let S=new ht({...Q,color:di.red[Z]});return c.push([S,Z]),S},h=()=>({paint:l("paint",Kr,{metalness:.62,roughness:.34,clearcoat:1,clearcoatRoughness:.06}),trim:l("trim",Vn,{metalness:1,roughness:.27}),steel:l("steel",Vn,{metalness:1,roughness:.4}),copper:l("copper",Vn,{metalness:1,roughness:.3}),under:new Vn({color:"#09080a",metalness:.5,roughness:.62}),glow:l("glow",Ze,{toneMapped:!1}),lamp:new Ze({color:"#1b1a1e",toneMapped:!1}),halo:l("halo",Ds,{map:a,blending:Dr,depthWrite:!1,transparent:!0,toneMapped:!1})}),u={};for(let Z of["paint","trim","steel","copper","glow","halo","rim"])u[Z]=new Ot(di.red[Z]);let d=new $i;d.environment=o;let p=h(),g=$h(p),_=new he;_.add(g.root),d.add(_);let m=new io(16777215,1.6);m.position.set(-2,4,5),d.add(m);let f=new no(di.red.rim,26,12);f.position.set(-3,-1.5,-1.5),d.add(f);let w=f.clone();w.position.x=3,d.add(w);let b=3.9,v=b/.7053,D=b/2,R=.05+(.44-.6471)*v,I=new he;_.add(I);let P=document.createElement("canvas");P.width=P.height=256;let E=new Ns(P);E.colorSpace=Ce;let y=([Z,ht])=>{let Q=P.getContext("2d"),S=Q.createRadialGradient(128,96,10,128,128,140);S.addColorStop(0,Z),S.addColorStop(1,ht),Q.fillStyle=S,Q.fillRect(0,0,256,256),E.needsUpdate=!0};y(di.red.disc);let C=new Yt(new Zi(D*1.04,96),new Ze({map:E,toneMapped:!1}));C.position.set(0,R,-.16);let W=new Yt(new on(D+.08,.1,18,140),p.steel);W.position.set(0,R,-.12);let B=new Yt(new on(D+.24,.022,10,140),p.glow);B.position.copy(W.position);let z=new Yt(new si(b,v),new Ze({transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));z.position.set(0,.05+(.44-.5)*v,0),I.add(C,W,B,z);let K=new jr().loadAsync(i).then(Z=>{Z.colorSpace=Ce,Z.anisotropy=8,z.material.map=Z,z.material.needsUpdate=!0}),k=new Mn(p.halo.clone());c.push([k.material,"halo"]),k.position.z=1.3,_.add(k);let it=new $i;it.environment=o;let G={back:h(),mid:h(),front:h()},st=Zh(G),dt=new he;dt.add(st.root),it.add(dt);let vt=m.clone();it.add(vt);for(let Z of[st.ringHalo,st.markHalo])c.push([Z.material,"halo"]);let Lt=new Yt(new Jr(.93,1,96),l("glow",Ze,{transparent:!0,opacity:0,depthWrite:!1,side:ke,toneMapped:!1}));dt.add(Lt);let wt={open:0,layers:0,focus:-1,power:0,black:!1,px:0,py:0,shutTop:.8,openTop:.68,cardTop:.56,nameMid:.2},O={open:0,layers:0,power:1,black:0,px:0,py:0,focus:[0,0,0],intro:t?0:1,fire:0,discBlack:!1},nt=new Ee(Kh,1,.1,80);function St(Z){let ht=wt.black?1:0;if(!(Math.abs(O.black-ht)<.001&&O.discBlack===wt.black)){O.black=t?ht:Gn(O.black,ht,5,Z),Math.abs(O.black-ht)<.002&&(O.black=ht);for(let Q in u)u[Q].set(di.red[Q]).lerp(new Ot(di.black[Q]),O.black);for(let[Q,S]of c)Q.color.copy(u[S]);f.color.copy(u.rim),w.color.copy(u.rim),O.discBlack!==wt.black&&(O.discBlack=wt.black,y(di[wt.black?"black":"red"].disc))}}function at(Z,ht,Q,S){let x=Z/ht,U=x<.85;O.open=t?wt.open:Gn(O.open,wt.open,7,S),O.intro>0&&(O.intro=Math.max(0,O.intro-S/1.7));let q=fi(O.open),J=O.intro,Y=Math.max(3/x,U?Math.max(5.8,2.75/(wt.shutTop-wt.nameMid)):4.5),ft=Math.max(4.55/x,U?5.75/(wt.openTop-.01):6.5),ct=qs(0,.85,q),_t=xe(Y,ft,ct);nt.aspect=x,nt.position.set(0,0,_t/(2*Jh)),nt.lookAt(0,0,0),nt.updateProjectionMatrix();let Xt=(.5-(U?Math.min(.475,wt.shutTop-1.42/Y):.575))*Y,rt=(.5-(U?wt.openTop/2+.005:.515))*ft+.33;_.position.set(U?0:xe(0,ft*x*.225,ct),xe(Xt,rt,ct),0);let xt=t?0:1;_.rotation.y=xe(O.px*.5+Math.sin(Q*.55)*.16*xt,O.px*.14+Math.sin(Q*.5)*.03*xt,ct)+J*J*1.1,_.rotation.x=xe(.07+O.py*.26+Math.sin(Q*.8)*.03*xt,O.py*.08,ct);let Dt=U?ft*x*.47:2.95,Ut=2.75;for(let Ft of g.plates){let L=fi((q-Ft.delay*.55)/.72),ut=fi((J-(.32-Ft.delay)*.6)/.72),X=Math.max(L?Xc(qs(0,1,L)):0,ut?ut*ut*1.8:0),j=fi(X)*xt;Ft.g.position.set(xe(Ft.home.x,Ft.to.x*Dt,X)+Math.sin(Q*.7+Ft.seed)*.05*j,xe(Ft.home.y,Ft.to.y*Ut-.33,X)+Math.cos(Q*.6+Ft.seed*2)*.07*j,xe(Ft.home.z,Ft.to.z,X)),Ft.g.rotation.set(Ft.spin.x*X+Math.sin(Q*.5+Ft.seed)*.08*j,(Ft.baseY||0)+Ft.spin.y*X+Math.cos(Q*.45+Ft.seed)*.1*j,Ft.spin.z*X)}g.inner.visible=q<.27&&J<.42;let mt=t?1:J>.02?Math.sin(J*90)>.2?.25:0:1;g.eyes.visible=mt>0,p.halo.opacity=(.75+Math.sin(Q*2.2)*.12*xt)*mt*(1+q*2);let Ht=Math.exp(-Math.pow((q-.27)/.1,2));k.visible=Ht>.01,k.material.opacity=fi(Ht*1.4),k.scale.setScalar(2+Ht*8);let Bt=qs(.2,.36,q);I.visible=Bt>0,z.material.opacity=Bt,I.scale.setScalar(xe(.8,1,Xc(qs(.2,.75,q)))),C.scale.setScalar(Math.max(.001,Xc(qs(.24,.7,q)))),n.render(d,nt)}let It=["front","mid","back"];function Nt(Z,ht,Q,S,x){let U=Z/ht,q=U<.85;O.layers=t?wt.layers:Gn(O.layers,x?0:wt.layers,6,S),O.power=Gn(O.power,x?wt.power:1,4,S),O.fire=Math.max(0,O.fire-S/1.1);let J=O.layers,Y=t?0:1,ft=O.power,ct=x?Math.max(4.1/U,4.4):Math.max(xe(4,4.7,J)/U,q?3.95/wt.cardTop:5.4);nt.aspect=U,nt.position.set(0,0,ct/(2*Jh)),nt.lookAt(0,0,0),nt.updateProjectionMatrix(),dt.position.set(x||q?0:ct*U*.2,x?0:q?ct*(.5-(wt.cardTop===1?.5:Math.min(.33,wt.cardTop/2+.01))):0,0),dt.rotation.set(xe(0,.3,J)+O.py*.18,xe(0,-.86,J)+O.px*.28+Math.sin(Q*.5)*.09*Y,0),It.forEach((Ut,mt)=>{let Ht=!x&&wt.focus===mt?1:0;O.focus[mt]=t?Ht:Gn(O.focus[mt],Ht,6,S);let Bt=O.focus[mt],Ft=st[Ut],L=x||wt.focus<0?1:xe(.32,1.12,Bt);Ft.position.z=[.2,.05,-.16][mt]+[1.55,.15,-1.35][mt]*J,Ft.scale.setScalar(1+Bt*.09*J);let ut=G[Ut];for(let X of[ut.paint,ut.trim,ut.steel,ut.copper])X.envMapIntensity=Gn(X.envMapIntensity,L,7,S)});let _t=Q*(x?.12+ft*.5:.16)*Y;st.mid.rotation.z=_t,st.back.rotation.z=-_t*.25;let Xt=ft*st.coils.length;st.coils.forEach((Ut,mt)=>Ut.color.set("#201d24").lerp(u.glow,fi(Xt-mt)));let rt=1+Math.sin(Q*2.4)*.06*Y,xt=xe(.16,1,ft);G.mid.glow.color.copy(u.glow).multiplyScalar(xt),G.front.glow.color.copy(u.glow).multiplyScalar(xe(.22,1,ft)),st.ringHalo.material.opacity=.5*ft*rt*(x?1:xe(1,.35+O.focus[1]*.5,J)),st.markHalo.material.opacity=(.1+.62*ft)*rt*(x?1:xe(1,.35+O.focus[0]*.6,J))+O.fire,st.markHalo.scale.setScalar(1.9+O.fire*7);let Dt=O.fire;st.root.position.z=Math.sin(Dt*Math.PI)*.5,Lt.visible=Dt>0,Lt.scale.setScalar(1+(1-Dt)*5),Lt.material.opacity=Dt*.9,Lt.position.z=.4,n.render(it,nt)}let Tt=[...document.querySelectorAll("canvas[data-stage]")].map(Z=>({el:Z,kind:Z.dataset.stage,ctx:Z.getContext("2d"),on:!1})),kt=new IntersectionObserver(Z=>Z.forEach(ht=>{Tt.find(Q=>Q.el===ht.target).on=ht.isIntersecting}),{rootMargin:"80px"});Tt.forEach(Z=>kt.observe(Z.el));let $=performance.now(),tt=0,T=0,Et=$;function et(Z){if(requestAnimationFrame(et),document.hidden){$=Z;return}let ht=(Z-$)/1e3,Q=Math.min(.05,ht),S=(Z-Et)/1e3;$=Z;let x=Tt.filter(U=>U.on&&U.el.clientWidth);if(x.length){O.px=Gn(O.px,wt.px,5,Q),O.py=Gn(O.py,wt.py,5,Q),St(Q);for(let U of x){let q=U.el.clientWidth,J=U.el.clientHeight,Y=Math.round(q*r),ft=Math.round(J*r),ct=n.domElement;(ct.width!==Y||ct.height!==ft)&&(n.setPixelRatio(1),n.setSize(Y,ft,!1)),(U.el.width!==Y||U.el.height!==ft)&&(U.el.width=Y,U.el.height=ft),U.kind==="hero"?at(q,J,S,Q):Nt(q,J,S,Q,U.kind==="contact"),U.ctx.clearRect(0,0,Y,ft),U.ctx.drawImage(ct,0,0)}++T>40&&(tt=tt*.95+ht*.05,tt>.03&&r>1&&(r=Math.max(1,r-.35),tt=.016,T=0,e?.(r)))}}let pt=async()=>{await g.done,$=performance.now(),requestAnimationFrame(et)};return K.then(pt,pt),{state:wt,live:O,ready:K,fire(){O.fire=1},info:()=>({tris:n.info.render.triangles,calls:n.info.render.calls,ratio:r})}}var jh="data:image/webp;base64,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";var de=(i,t=document)=>t.querySelector(i),ss=(i,t=document)=>[...t.querySelectorAll(i)],$s=document.documentElement,mo=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),tu=(i,t,e)=>{let n=mo((e-i)/(t-i));return n*n*(3-2*n)},rs=matchMedia("(prefers-reduced-motion: reduce)").matches;rs&&$s.classList.add("calm");var eu={whatsapp:"919777887178",email:"aryanprof2308@gmail.com"},pi=null;try{pi=Qh({photo:jh,reduced:rs})}catch(i){console.warn("3D is off, showing the still version.",i),$s.classList.add("no-3d")}var ye=pi?pi.state:{open:0,layers:0,focus:-1,power:0,black:!1,px:0,py:0},$c=de("#paint"),o_=de('meta[name="theme-color"]');function su(i){$s.dataset.paint=i?"black":"red",ye.black=i,$c.setAttribute("aria-pressed",i),$c.setAttribute("aria-label",i?"Switch the armour to red and gold":"Switch the armour to black and violet"),o_.content=i?"#17131f":"#a50d18";try{localStorage.setItem("aerin-paint",i?"black":"red")}catch{}}su($s.dataset.paint==="black");$c.addEventListener("click",()=>su(!ye.black));var a_=de(".hero"),go=de(".hero-pin"),_o=de("#hero-shut"),xo=de("#hero-open"),Ys=null,c_=$s.classList.contains("no-3d");function ru(){Ys=ye.open>.5?0:1,os()}de("#mask-hit").addEventListener("click",ru);ss("[data-mask]").forEach(i=>i.addEventListener("click",()=>{ru();let t=de("[data-mask]",ye.open>.5?xo:_o);requestAnimationFrame(()=>t.focus({preventScroll:!0}))}));var qc=de(".services"),ou=ss(".layer"),is=ss(".build"),l_=de("#dock"),h_=de("#contact");is.forEach((i,t)=>i.style.setProperty("--i",t));var au=ss(".dock a"),u_=au.map(i=>de(i.hash)),d_=de(".services-pin");function vo(){let i=go.offsetHeight;ye.shutTop=_o.offsetTop/i,ye.openTop=xo.offsetTop/i,go.style.setProperty("--shut-top",_o.offsetTop+"px"),ye.cardTop=rs?1:Math.min(...ou.map(e=>e.offsetTop))/d_.offsetHeight,ye.nameMid=(62+innerWidth*.276)/i,is.forEach(e=>e.style.removeProperty("--h"));let t=Math.max(...is.map(e=>e.offsetHeight));is.forEach(e=>e.style.setProperty("--h",t+"px"))}vo();document.fonts?.ready.then(vo);new ResizeObserver(vo).observe(document.body);function os(){let i=innerHeight,t=a_.getBoundingClientRect(),e=Math.max(1,t.height-go.offsetHeight),n=rs?0:mo(-t.top/e),s=tu(.06,.66,n);(t.bottom<0||Ys===1&&s>.98||Ys===0&&s<.02)&&(Ys=null),ye.open=c_?0:Ys??s;let r=qc.getBoundingClientRect();if(r.top<i&&r.bottom>0){let a=mo(-r.top/(r.height-i)),c=a<.16?-1:a<.44?0:a<.72?1:2;ye.focus=c,ye.layers=tu(.03,.2,a),qc.dataset.on!==String(c)&&(qc.dataset.on=c,ou.forEach((l,h)=>{l.dataset.at=h===c?"now":h<c?"past":"next"}))}for(let a of is){let c=a.getBoundingClientRect();c.top<i&&c.bottom>0&&a.style.setProperty("--p",mo(1-(c.top-60)/(i*.85)).toFixed(3))}l_.classList.toggle("on",t.bottom<i*.72&&h_.getBoundingClientRect().top>i*.45&&!document.body.classList.contains("typing"));let o=-1;u_.forEach((a,c)=>{a.getBoundingClientRect().top<i*.5&&(o=c)}),au.forEach((a,c)=>c===o?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))}var Yc=!1;addEventListener("scroll",()=>{Yc||(Yc=!0,requestAnimationFrame(()=>{Yc=!1,os()}))},{passive:!0});addEventListener("resize",()=>{vo(),os()});os();var nu=-1;(function i(){requestAnimationFrame(i);let t=pi?pi.live.open:0;Math.abs(t-nu)<.002||(nu=t,go.style.setProperty("--open",t.toFixed(3)),_o.inert=t>.4,xo.inert=t<.62)})();xo.inert=!0;if(!rs)if(addEventListener("pointermove",i=>{ye.px=i.clientX/innerWidth*2-1,ye.py=i.clientY/innerHeight*2-1},{passive:!0}),matchMedia("(hover: hover)").matches)for(let i of is)i.addEventListener("pointermove",t=>{let e=i.getBoundingClientRect();i.style.setProperty("--tx",((t.clientX-e.left)/e.width*2-1).toFixed(2)),i.style.setProperty("--ty",((t.clientY-e.top)/e.height*2-1).toFixed(2))}),i.addEventListener("pointerleave",()=>{i.style.setProperty("--tx",0),i.style.setProperty("--ty",0)});else addEventListener("touchend",()=>{ye.px=0,ye.py=0},{passive:!0});for(let i of ss("[data-tape]")){let t=i.dataset.tape.split("|").map(e=>`<span>${e}<svg><use href="#mark"/></svg></span>`).join("");i.innerHTML=t.repeat(6)}var f_=de("#paper");new IntersectionObserver(([i],t)=>{i.isIntersecting&&(f_.classList.add("out"),t.disconnect())},{threshold:0,rootMargin:"0px 0px -30% 0px"}).observe(de(".slot"));var Zs=de("#charge"),p_=de("#who"),m_=de("#idea"),iu=de("#meter"),g_=de("#meter-text"),Zc=de("#fire"),cu=de("#mail");function lu(){let i=Zs.need.value,t=p_.value.trim(),e=m_.value.trim(),n=[i,t,e].filter(Boolean).length,s=[0,34,67,100][n];ye.power=n/3,ss("i",iu).forEach((o,a)=>o.classList.toggle("lit",a<n)),iu.setAttribute("aria-valuenow",s),g_.textContent=n===3?"Core at 100%. Send it.":`Core at ${s}%`;let r=[`Hi Aryan!${t?` I'm ${t}.`:""}`,i?`I need ${i}.`:"I have a project for you.",e].filter(Boolean).join(`
`);Zc.href=`https://wa.me/${eu.whatsapp}?text=${encodeURIComponent(r)}`,cu.href=`mailto:${eu.email}?subject=${encodeURIComponent("A project for aerin")}&body=${encodeURIComponent(r)}`}Zs.addEventListener("input",lu);Zs.addEventListener("submit",i=>{i.preventDefault(),Zc.click()});for(let i of[Zc,cu])i.addEventListener("click",()=>{rs||pi?.fire()});lu();Zs.addEventListener("focusin",i=>{i.target.matches("input[type=text], textarea")&&(document.body.classList.add("typing"),os())});Zs.addEventListener("focusout",()=>{document.body.classList.remove("typing"),os()});window.__aerin={stages:pi,state:ye};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
