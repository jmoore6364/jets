(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Io="170",xd=0,hl=1,Sd=2,Hc=1,bd=2,gn=3,On=0,De=1,rn=2,Nn=0,Ni=1,ms=2,dl=3,ul=4,wd=5,Qn=100,Td=101,Ed=102,Ad=103,Rd=104,Cd=200,Pd=201,Id=202,Dd=203,Cr=204,Pr=205,Ld=206,Ud=207,Nd=208,kd=209,Fd=210,Od=211,Bd=212,zd=213,Gd=214,Ir=0,Dr=1,Lr=2,Bi=3,Ur=4,Nr=5,kr=6,Fr=7,Do=0,Hd=1,Vd=2,kn=0,Wd=1,$d=2,qd=3,Xd=4,Yd=5,Kd=6,jd=7,Vc=300,zi=301,Gi=302,Or=303,Br=304,Ea=306,zr=1e3,ii=1001,Gr=1002,nn=1003,Zd=1004,Rs=1005,on=1006,Ua=1007,si=1008,Sn=1009,Wc=1010,$c=1011,gs=1012,Lo=1013,ri=1014,_n=1015,xs=1016,Uo=1017,No=1018,Hi=1020,qc=35902,Xc=1021,Yc=1022,en=1023,Kc=1024,jc=1025,ki=1026,Vi=1027,Zc=1028,ko=1029,Jc=1030,Fo=1031,Oo=1033,ra=33776,oa=33777,la=33778,ca=33779,Hr=35840,Vr=35841,Wr=35842,$r=35843,qr=36196,Xr=37492,Yr=37496,Kr=37808,jr=37809,Zr=37810,Jr=37811,Qr=37812,to=37813,eo=37814,no=37815,io=37816,so=37817,ao=37818,ro=37819,oo=37820,lo=37821,ha=36492,co=36494,ho=36495,Qc=36283,uo=36284,fo=36285,po=36286,Jd=3200,Qd=3201,th=0,tu=1,Dn="",Ie="srgb",Xi="srgb-linear",Aa="linear",Zt="srgb",ci=7680,fl=519,eu=512,nu=513,iu=514,eh=515,su=516,au=517,ru=518,ou=519,mo=35044,pl="300 es",yn=2e3,fa=2001;class Yi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const _e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ml=1234567;const ds=Math.PI/180,vs=180/Math.PI;function Mn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_e[s&255]+_e[s>>8&255]+_e[s>>16&255]+_e[s>>24&255]+"-"+_e[t&255]+_e[t>>8&255]+"-"+_e[t>>16&15|64]+_e[t>>24&255]+"-"+_e[e&63|128]+_e[e>>8&255]+"-"+_e[e>>16&255]+_e[e>>24&255]+_e[n&255]+_e[n>>8&255]+_e[n>>16&255]+_e[n>>24&255]).toLowerCase()}function Re(s,t,e){return Math.max(t,Math.min(e,s))}function Bo(s,t){return(s%t+t)%t}function lu(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function cu(s,t,e){return s!==t?(e-s)/(t-s):0}function us(s,t,e){return(1-e)*s+e*t}function hu(s,t,e,n){return us(s,t,1-Math.exp(-e*n))}function du(s,t=1){return t-Math.abs(Bo(s,t*2)-t)}function uu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function fu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function pu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function mu(s,t){return s+Math.random()*(t-s)}function gu(s){return s*(.5-Math.random())}function vu(s){s!==void 0&&(ml=s);let t=ml+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _u(s){return s*ds}function yu(s){return s*vs}function Mu(s){return(s&s-1)===0&&s!==0}function xu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Su(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function bu(s,t,e,n,i){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),h=r((t+n)/2),d=a((t-n)/2),u=r((t-n)/2),p=a((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Kt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ot={DEG2RAD:ds,RAD2DEG:vs,generateUUID:Mn,clamp:Re,euclideanModulo:Bo,mapLinear:lu,inverseLerp:cu,lerp:us,damp:hu,pingpong:du,smoothstep:uu,smootherstep:fu,randInt:pu,randFloat:mu,randFloatSpread:gu,seededRandom:vu,degToRad:_u,radToDeg:yu,isPowerOfTwo:Mu,ceilPowerOfTwo:xu,floorPowerOfTwo:Su,setQuaternionFromProperEuler:bu,normalize:Kt,denormalize:tn};class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Lt{constructor(t,e,n,i,a,r,o,l,c){Lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],v=i[0],m=i[3],f=i[6],S=i[1],b=i[4],_=i[7],P=i[2],C=i[5],A=i[8];return a[0]=r*v+o*S+l*P,a[3]=r*m+o*b+l*C,a[6]=r*f+o*_+l*A,a[1]=c*v+h*S+d*P,a[4]=c*m+h*b+d*C,a[7]=c*f+h*_+d*A,a[2]=u*v+p*S+g*P,a[5]=u*m+p*b+g*C,a[8]=u*f+p*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,u=o*l-h*a,p=c*a-r*l,g=e*d+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*r)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*a-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Na.makeScale(t,e)),this}rotate(t){return this.premultiply(Na.makeRotation(-t)),this}translate(t,e){return this.premultiply(Na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Na=new Lt;function nh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wu(){const s=pa("canvas");return s.style.display="block",s}const gl={};function ls(s){s in gl||(gl[s]=!0,console.warn(s))}function Tu(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function Eu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Au(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Wt={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Zt&&(s.r=xn(s.r),s.g=xn(s.g),s.b=xn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Zt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?Aa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function xn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const vl=[.64,.33,.3,.6,.15,.06],_l=[.2126,.7152,.0722],yl=[.3127,.329],Ml=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt.define({[Xi]:{primaries:vl,whitePoint:yl,transfer:Aa,toXYZ:Ml,fromXYZ:xl,luminanceCoefficients:_l,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:vl,whitePoint:yl,transfer:Zt,toXYZ:Ml,fromXYZ:xl,luminanceCoefficients:_l,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});let hi;class Ru{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hi===void 0&&(hi=pa("canvas")),hi.width=t.width,hi.height=t.height;const n=hi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=hi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=pa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=xn(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xn(e[n]/255)*255):e[n]=xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Cu=0;class ih{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(ka(i[r].image)):a.push(ka(i[r]))}else a=ka(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function ka(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ru.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pu=0;class Ce extends Yi{constructor(t=Ce.DEFAULT_IMAGE,e=Ce.DEFAULT_MAPPING,n=ii,i=ii,a=on,r=si,o=en,l=Sn,c=Ce.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Mn(),this.name="",this.source=new ih(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zr:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Gr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zr:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Gr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=Vc;Ce.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,n=0,i=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,_=(p+1)/2,P=(f+1)/2,C=(h+u)/4,A=(d+v)/4,I=(g+m)/4;return b>_&&b>P?b<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(b),i=C/n,a=A/n):_>P?_<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(_),n=C/i,a=I/i):P<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(P),n=A/a,i=I/a),this.set(n,i,a,e),this}let S=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-v)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iu extends Yi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Ce(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ih(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends Iu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class sh extends Ce{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Du extends Ce{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ze{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=a[r+0],p=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==p||h!==g){let m=1-o;const f=l*u+c*p+h*g+d*v,S=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const P=Math.sqrt(b),C=Math.atan2(P,f*S);m=Math.sin(m*C)/P,o=Math.sin(o*C)/P}const _=o*S;if(l=l*m+u*_,c=c*m+p*_,h=h*m+g*_,d=d*m+v*_,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=a[r],u=a[r+1],p=a[r+2],g=a[r+3];return t[e]=o*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-o*p,t[e+2]=c*g+h*p+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(a/2),u=l(n/2),p=l(i/2),g=l(a/2);switch(r){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(r-i)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(a+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(a-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(r-i)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-a*i),d=2*(a*n-r*e);return this.x=e+l*c+r*d-o*h,this.y=n+l*h+o*c-a*d,this.z=i+l*d+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)}reflect(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fa=new R,Sl=new ze;class Ss{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ke):Ke.fromBufferAttribute(a,r),Ke.applyMatrix4(t.matrixWorld),this.expandByPoint(Ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cs.copy(n.boundingBox)),Cs.applyMatrix4(t.matrixWorld),this.union(Cs)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ke),Ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ji),Ps.subVectors(this.max,Ji),di.subVectors(t.a,Ji),ui.subVectors(t.b,Ji),fi.subVectors(t.c,Ji),Tn.subVectors(ui,di),En.subVectors(fi,ui),Vn.subVectors(di,fi);let e=[0,-Tn.z,Tn.y,0,-En.z,En.y,0,-Vn.z,Vn.y,Tn.z,0,-Tn.x,En.z,0,-En.x,Vn.z,0,-Vn.x,-Tn.y,Tn.x,0,-En.y,En.x,0,-Vn.y,Vn.x,0];return!Oa(e,di,ui,fi,Ps)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,di,ui,fi,Ps))?!1:(Is.crossVectors(Tn,En),e=[Is.x,Is.y,Is.z],Oa(e,di,ui,fi,Ps))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const dn=[new R,new R,new R,new R,new R,new R,new R,new R],Ke=new R,Cs=new Ss,di=new R,ui=new R,fi=new R,Tn=new R,En=new R,Vn=new R,Ji=new R,Ps=new R,Is=new R,Wn=new R;function Oa(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Wn.fromArray(s,a);const o=i.x*Math.abs(Wn.x)+i.y*Math.abs(Wn.y)+i.z*Math.abs(Wn.z),l=t.dot(Wn),c=e.dot(Wn),h=n.dot(Wn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Lu=new Ss,Qi=new R,Ba=new R;class bs{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Lu.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qi.subVectors(t,this.center);const e=Qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Qi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qi.copy(t.center).add(Ba)),this.expandByPoint(Qi.copy(t.center).sub(Ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const un=new R,za=new R,Ds=new R,An=new R,Ga=new R,Ls=new R,Ha=new R;class zo{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){za.copy(t).add(e).multiplyScalar(.5),Ds.copy(e).sub(t).normalize(),An.copy(this.origin).sub(za);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Ds),o=An.dot(this.direction),l=-An.dot(Ds),c=An.lengthSq(),h=Math.abs(1-r*r);let d,u,p,g;if(h>0)if(d=r*l-o,u=r*o-l,g=a*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,p=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+u*(u+2*l)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(za).addScaledVector(Ds,u),p}intersectSphere(t,e){un.subVectors(t.center,this.origin);const n=un.dot(this.direction),i=un.dot(un)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,n,i,a){Ga.subVectors(e,t),Ls.subVectors(n,t),Ha.crossVectors(Ga,Ls);let r=this.direction.dot(Ha),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;An.subVectors(this.origin,t);const l=o*this.direction.dot(Ls.crossVectors(An,Ls));if(l<0)return null;const c=o*this.direction.dot(Ga.cross(An));if(c<0||l+c>r)return null;const h=-o*An.dot(Ha);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,i,a,r,o,l,c,h,d,u,p,g,v,m){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,h,d,u,p,g,v,m)}set(t,e,n,i,a,r,o,l,c,h,d,u,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/pi.setFromMatrixColumn(t,0).length(),a=1/pi.setFromMatrixColumn(t,1).length(),r=1/pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=r*h,p=r*d,g=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,g=c*h,v=c*d;e[0]=u+v*o,e[4]=g*o-p,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=p*o-g,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,g=c*h,v=c*d;e[0]=u-v*o,e[4]=-r*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=r*h,e[9]=v-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,p=r*d,g=o*h,v=o*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,p=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+p,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*l,p=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=r*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uu,t,Nu)}lookAt(t,e,n){const i=this.elements;return Ne.subVectors(t,e),Ne.lengthSq()===0&&(Ne.z=1),Ne.normalize(),Rn.crossVectors(n,Ne),Rn.lengthSq()===0&&(Math.abs(n.z)===1?Ne.x+=1e-4:Ne.z+=1e-4,Ne.normalize(),Rn.crossVectors(n,Ne)),Rn.normalize(),Us.crossVectors(Ne,Rn),i[0]=Rn.x,i[4]=Us.x,i[8]=Ne.x,i[1]=Rn.y,i[5]=Us.y,i[9]=Ne.y,i[2]=Rn.z,i[6]=Us.z,i[10]=Ne.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],S=n[3],b=n[7],_=n[11],P=n[15],C=i[0],A=i[4],I=i[8],w=i[12],M=i[1],T=i[5],D=i[9],L=i[13],B=i[2],W=i[6],V=i[10],Y=i[14],O=i[3],J=i[7],Q=i[11],at=i[15];return a[0]=r*C+o*M+l*B+c*O,a[4]=r*A+o*T+l*W+c*J,a[8]=r*I+o*D+l*V+c*Q,a[12]=r*w+o*L+l*Y+c*at,a[1]=h*C+d*M+u*B+p*O,a[5]=h*A+d*T+u*W+p*J,a[9]=h*I+d*D+u*V+p*Q,a[13]=h*w+d*L+u*Y+p*at,a[2]=g*C+v*M+m*B+f*O,a[6]=g*A+v*T+m*W+f*J,a[10]=g*I+v*D+m*V+f*Q,a[14]=g*w+v*L+m*Y+f*at,a[3]=S*C+b*M+_*B+P*O,a[7]=S*A+b*T+_*W+P*J,a[11]=S*I+b*D+_*V+P*Q,a[15]=S*w+b*L+_*Y+P*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+a*l*d-i*c*d-a*o*u+n*c*u+i*o*p-n*l*p)+v*(+e*l*p-e*c*u+a*r*u-i*r*p+i*c*h-a*l*h)+m*(+e*c*d-e*o*p-a*r*d+n*r*p+a*o*h-n*c*h)+f*(-i*o*h-e*l*d+e*o*u+i*r*d-n*r*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],S=d*m*c-v*u*c+v*l*p-o*m*p-d*l*f+o*u*f,b=g*u*c-h*m*c-g*l*p+r*m*p+h*l*f-r*u*f,_=h*v*c-g*d*c+g*o*p-r*v*p-h*o*f+r*d*f,P=g*d*l-h*v*l-g*o*u+r*v*u+h*o*m-r*d*m,C=e*S+n*b+i*_+a*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return t[0]=S*A,t[1]=(v*u*a-d*m*a-v*i*p+n*m*p+d*i*f-n*u*f)*A,t[2]=(o*m*a-v*l*a+v*i*c-n*m*c-o*i*f+n*l*f)*A,t[3]=(d*l*a-o*u*a-d*i*c+n*u*c+o*i*p-n*l*p)*A,t[4]=b*A,t[5]=(h*m*a-g*u*a+g*i*p-e*m*p-h*i*f+e*u*f)*A,t[6]=(g*l*a-r*m*a-g*i*c+e*m*c+r*i*f-e*l*f)*A,t[7]=(r*u*a-h*l*a+h*i*c-e*u*c-r*i*p+e*l*p)*A,t[8]=_*A,t[9]=(g*d*a-h*v*a-g*n*p+e*v*p+h*n*f-e*d*f)*A,t[10]=(r*v*a-g*o*a+g*n*c-e*v*c-r*n*f+e*o*f)*A,t[11]=(h*o*a-r*d*a-h*n*c+e*d*c+r*n*p-e*o*p)*A,t[12]=P*A,t[13]=(h*v*i-g*d*i+g*n*u-e*v*u-h*n*m+e*d*m)*A,t[14]=(g*o*i-r*v*i-g*n*l+e*v*l+r*n*m-e*o*m)*A,t[15]=(r*d*i-h*o*i+h*n*l-e*d*l-r*n*u+e*o*u)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,d=o+o,u=a*c,p=a*h,g=a*d,v=r*h,m=r*d,f=o*d,S=l*c,b=l*h,_=l*d,P=n.x,C=n.y,A=n.z;return i[0]=(1-(v+f))*P,i[1]=(p+_)*P,i[2]=(g-b)*P,i[3]=0,i[4]=(p-_)*C,i[5]=(1-(u+f))*C,i[6]=(m+S)*C,i[7]=0,i[8]=(g+b)*A,i[9]=(m-S)*A,i[10]=(1-(u+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=pi.set(i[0],i[1],i[2]).length();const r=pi.set(i[4],i[5],i[6]).length(),o=pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],je.copy(this);const c=1/a,h=1/r,d=1/o;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=d,je.elements[9]*=d,je.elements[10]*=d,e.setFromRotationMatrix(je),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,a,r,o=yn){const l=this.elements,c=2*a/(e-t),h=2*a/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let p,g;if(o===yn)p=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===fa)p=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=yn){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(r-a),u=(e+t)*c,p=(n+i)*h;let g,v;if(o===yn)g=(r+a)*d,v=-2*d;else if(o===fa)g=a*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const pi=new R,je=new se,Uu=new R(0,0,0),Nu=new R(1,1,1),Rn=new R,Us=new R,Ne=new R,bl=new se,wl=new ze;class Le{constructor(t=0,e=0,n=0,i=Le.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Le.DEFAULT_ORDER="XYZ";class ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ku=0;const Tl=new R,mi=new ze,fn=new se,Ns=new R,ts=new R,Fu=new R,Ou=new ze,El=new R(1,0,0),Al=new R(0,1,0),Rl=new R(0,0,1),Cl={type:"added"},Bu={type:"removed"},gi={type:"childadded",child:null},Va={type:"childremoved",child:null};class he extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=he.DEFAULT_UP.clone();const t=new R,e=new Le,n=new ze,i=new R(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new Lt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=he.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mi.setFromAxisAngle(t,e),this.quaternion.multiply(mi),this}rotateOnWorldAxis(t,e){return mi.setFromAxisAngle(t,e),this.quaternion.premultiply(mi),this}rotateX(t){return this.rotateOnAxis(El,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(Rl,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(El,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(Rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ns.copy(t):Ns.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(ts,Ns,this.up):fn.lookAt(Ns,ts,this.up),this.quaternion.setFromRotationMatrix(fn),i&&(fn.extractRotation(i.matrixWorld),mi.setFromRotationMatrix(fn),this.quaternion.premultiply(mi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cl),gi.child=t,this.dispatchEvent(gi),gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bu),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cl),gi.child=t,this.dispatchEvent(gi),gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,t,Fu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,Ou,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}he.DEFAULT_UP=new R(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ze=new R,pn=new R,Wa=new R,mn=new R,vi=new R,_i=new R,Pl=new R,$a=new R,qa=new R,Xa=new R,Ya=new oe,Ka=new oe,ja=new oe;class $e{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ze.subVectors(t,e),i.cross(Ze);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){Ze.subVectors(i,e),pn.subVectors(n,e),Wa.subVectors(t,e);const r=Ze.dot(Ze),o=Ze.dot(pn),l=Ze.dot(Wa),c=pn.dot(pn),h=pn.dot(Wa),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,g=(r*h-o*l)*u;return a.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,mn.x),l.addScaledVector(r,mn.y),l.addScaledVector(o,mn.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return Ya.setScalar(0),Ka.setScalar(0),ja.setScalar(0),Ya.fromBufferAttribute(t,e),Ka.fromBufferAttribute(t,n),ja.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Ya,a.x),r.addScaledVector(Ka,a.y),r.addScaledVector(ja,a.z),r}static isFrontFacing(t,e,n,i){return Ze.subVectors(n,e),pn.subVectors(t,e),Ze.cross(pn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ze.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Ze.cross(pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return $e.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return $e.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return $e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;vi.subVectors(i,n),_i.subVectors(a,n),$a.subVectors(t,n);const l=vi.dot($a),c=_i.dot($a);if(l<=0&&c<=0)return e.copy(n);qa.subVectors(t,i);const h=vi.dot(qa),d=_i.dot(qa);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(vi,r);Xa.subVectors(t,a);const p=vi.dot(Xa),g=_i.dot(Xa);if(g>=0&&p<=g)return e.copy(a);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(_i,o);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Pl.subVectors(a,i),o=(d-h)/(d-h+(p-g)),e.copy(i).addScaledVector(Pl,o);const f=1/(m+v+u);return r=v*f,o=u*f,e.copy(n).addScaledVector(vi,r).addScaledVector(_i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Za(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Et{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Wt.workingColorSpace){if(t=Bo(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Za(r,a,t+1/3),this.g=Za(r,a,t),this.b=Za(r,a,t-1/3)}return Wt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ie){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const n=rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Wt.fromWorkingColorSpace(ye.copy(this),t),Math.round(Re(ye.r*255,0,255))*65536+Math.round(Re(ye.g*255,0,255))*256+Math.round(Re(ye.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(ye.copy(this),e);const n=ye.r,i=ye.g,a=ye.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case n:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-n)/d+2;break;case a:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(ye.copy(this),e),t.r=ye.r,t.g=ye.g,t.b=ye.b,t}getStyle(t=Ie){Wt.fromWorkingColorSpace(ye.copy(this),t);const e=ye.r,n=ye.g,i=ye.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(ks);const n=us(Cn.h,ks.h,e),i=us(Cn.s,ks.s,e),a=us(Cn.l,ks.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ye=new Et;Et.NAMES=rh;let zu=0;class zn extends Yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Mn(),this.name="",this.blending=Ni,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cr,this.blendDst=Pr,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cr&&(n.blendSrc=this.blendSrc),this.blendDst!==Pr&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fn extends zn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Le,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ce=new R,Fs=new Ft;class be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mo,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fs.fromBufferAttribute(this,e),Fs.applyMatrix3(t),this.setXY(e,Fs.x,Fs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix3(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix4(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyNormalMatrix(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.transformDirection(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Kt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array),a=Kt(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mo&&(t.usage=this.usage),t}}class oh extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class lh extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Gu=0;const He=new se,Ja=new he,yi=new R,ke=new Ss,es=new Ss,fe=new R;class ge extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nh(t)?lh:oh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Lt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return He.makeRotationFromQuaternion(t),this.applyMatrix4(He),this}rotateX(t){return He.makeRotationX(t),this.applyMatrix4(He),this}rotateY(t){return He.makeRotationY(t),this.applyMatrix4(He),this}rotateZ(t){return He.makeRotationZ(t),this.applyMatrix4(He),this}translate(t,e,n){return He.makeTranslation(t,e,n),this.applyMatrix4(He),this}scale(t,e,n){return He.makeScale(t,e,n),this.applyMatrix4(He),this}lookAt(t){return Ja.lookAt(t),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yi).negate(),this.translate(yi.x,yi.y,yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,i=e.count;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];ke.setFromBufferAttribute(a),this.morphTargetsRelative?(fe.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(fe),fe.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(fe)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];es.setFromBufferAttribute(o),this.morphTargetsRelative?(fe.addVectors(ke.min,es.min),ke.expandByPoint(fe),fe.addVectors(ke.max,es.max),ke.expandByPoint(fe)):(ke.expandByPoint(es.min),ke.expandByPoint(es.max))}ke.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)fe.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(fe));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fe.fromBufferAttribute(o,c),l&&(yi.fromBufferAttribute(t,c),fe.add(yi)),i=Math.max(i,n.distanceToSquared(fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new R,l[I]=new R;const c=new R,h=new R,d=new R,u=new Ft,p=new Ft,g=new Ft,v=new R,m=new R;function f(I,w,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,M),u.fromBufferAttribute(a,I),p.fromBufferAttribute(a,w),g.fromBufferAttribute(a,M),h.sub(c),d.sub(c),p.sub(u),g.sub(u);const T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(T),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(T),o[I].add(v),o[w].add(v),o[M].add(v),l[I].add(m),l[w].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,w=S.length;I<w;++I){const M=S[I],T=M.start,D=M.count;for(let L=T,B=T+D;L<B;L+=3)f(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const b=new R,_=new R,P=new R,C=new R;function A(I){P.fromBufferAttribute(i,I),C.copy(P);const w=o[I];b.copy(w),b.sub(P.multiplyScalar(P.dot(w))).normalize(),_.crossVectors(C,w);const T=_.dot(l[I])<0?-1:1;r.setXYZW(I,b.x,b.y,b.z,T)}for(let I=0,w=S.length;I<w;++I){const M=S[I],T=M.start,D=M.count;for(let L=T,B=T+D;L<B;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const i=new R,a=new R,r=new R,o=new R,l=new R,c=new R,h=new R,d=new R;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fe.fromBufferAttribute(t,e),fe.normalize(),t.setXYZ(e,fe.x,fe.y,fe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new be(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],d=a[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Il=new se,$n=new zo,Os=new bs,Dl=new R,Bs=new R,zs=new R,Gs=new R,Qa=new R,Hs=new R,Ll=new R,Vs=new R;class xt extends he{constructor(t=new ge,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){Hs.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],d=a[l];h!==0&&(Qa.fromBufferAttribute(d,t),r?Hs.addScaledVector(Qa,h):Hs.addScaledVector(Qa.sub(e),h))}e.add(Hs)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(a),$n.copy(t.ray).recast(t.near),!(Os.containsPoint($n.origin)===!1&&($n.intersectSphere(Os,Dl)===null||$n.origin.distanceToSquared(Dl)>(t.far-t.near)**2))&&(Il.copy(a).invert(),$n.copy(t.ray).applyMatrix4(Il),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=r[m.materialIndex],S=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,P=b;_<P;_+=3){const C=o.getX(_),A=o.getX(_+1),I=o.getX(_+2);i=Ws(this,f,t,n,c,h,d,C,A,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const S=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);i=Ws(this,r,t,n,c,h,d,S,b,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=r[m.materialIndex],S=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,P=b;_<P;_+=3){const C=_,A=_+1,I=_+2;i=Ws(this,f,t,n,c,h,d,C,A,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const S=m,b=m+1,_=m+2;i=Ws(this,r,t,n,c,h,d,S,b,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Hu(s,t,e,n,i,a,r,o){let l;if(t.side===De?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===On,o),l===null)return null;Vs.copy(o),Vs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Vs);return c<e.near||c>e.far?null:{distance:c,point:Vs.clone(),object:s}}function Ws(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,Bs),s.getVertexPosition(l,zs),s.getVertexPosition(c,Gs);const h=Hu(s,t,e,n,Bs,zs,Gs,Ll);if(h){const d=new R;$e.getBarycoord(Ll,Bs,zs,Gs,d),i&&(h.uv=$e.getInterpolatedAttribute(i,o,l,c,d,new Ft)),a&&(h.uv1=$e.getInterpolatedAttribute(a,o,l,c,d,new Ft)),r&&(h.normal=$e.getInterpolatedAttribute(r,o,l,c,d,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new R,materialIndex:0};$e.getNormal(Bs,zs,Gs,u.normal),h.face=u,h.barycoord=d}return h}class re extends ge{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,a,4),g("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(d,2));function g(v,m,f,S,b,_,P,C,A,I,w){const M=_/A,T=P/I,D=_/2,L=P/2,B=C/2,W=A+1,V=I+1;let Y=0,O=0;const J=new R;for(let Q=0;Q<V;Q++){const at=Q*T-L;for(let dt=0;dt<W;dt++){const Bt=dt*M-D;J[v]=Bt*S,J[m]=at*b,J[f]=B,c.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[f]=C>0?1:-1,h.push(J.x,J.y,J.z),d.push(dt/A),d.push(1-Q/I),Y+=1}}for(let Q=0;Q<I;Q++)for(let at=0;at<A;at++){const dt=u+at+W*Q,Bt=u+at+W*(Q+1),q=u+(at+1)+W*(Q+1),et=u+(at+1)+W*Q;l.push(dt,Bt,et),l.push(Bt,q,et),O+=6}o.addGroup(p,O,w),p+=O,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Wi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Te(s){const t={};for(let e=0;e<s.length;e++){const n=Wi(s[e]);for(const i in n)t[i]=n[i]}return t}function Vu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ch(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}const Wu={clone:Wi,merge:Te};var $u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends zn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$u,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wi(t.uniforms),this.uniformsGroups=Vu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class hh extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pn=new R,Ul=new Ft,Nl=new Ft;class We extends hh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z)}getViewSize(t,e){return this.getViewBounds(t,Ul,Nl),e.subVectors(Nl,Ul)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ds*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Mi=-90,xi=1;class Xu extends he{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new We(Mi,xi,t,e);i.layers=this.layers,this.add(i);const a=new We(Mi,xi,t,e);a.layers=this.layers,this.add(a);const r=new We(Mi,xi,t,e);r.layers=this.layers,this.add(r);const o=new We(Mi,xi,t,e);o.layers=this.layers,this.add(o);const l=new We(Mi,xi,t,e);l.layers=this.layers,this.add(l);const c=new We(Mi,xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class dh extends Ce{constructor(t,e,n,i,a,r,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zi,super(t,e,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yu extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new dh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new re(5,5,5),a=new Bn({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:Nn});a.uniforms.tEquirect.value=e;const r=new xt(i,a),o=e.minFilter;return e.minFilter===si&&(e.minFilter=on),new Xu(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}const tr=new R,Ku=new R,ju=new Lt;class Zn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=tr.subVectors(n,e).cross(Ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(tr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ju.getNormalMatrix(t),i=this.coplanarPoint(tr).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qn=new bs,$s=new R;class Go{constructor(t=new Zn,e=new Zn,n=new Zn,i=new Zn,a=new Zn,r=new Zn){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yn){const n=this.planes,i=t.elements,a=i[0],r=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],g=i[9],v=i[10],m=i[11],f=i[12],S=i[13],b=i[14],_=i[15];if(n[0].setComponents(l-a,u-c,m-p,_-f).normalize(),n[1].setComponents(l+a,u+c,m+p,_+f).normalize(),n[2].setComponents(l+r,u+h,m+g,_+S).normalize(),n[3].setComponents(l-r,u-h,m-g,_-S).normalize(),n[4].setComponents(l-o,u-d,m-v,_-b).normalize(),e===yn)n[5].setComponents(l+o,u+d,m+v,_+b).normalize();else if(e===fa)n[5].setComponents(o,d,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(t){return qn.center.set(0,0,0),qn.radius=.7071067811865476,qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if($s.x=i.normal.x>0?t.max.x:t.min.x,$s.y=i.normal.y>0?t.max.y:t.min.y,$s.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint($s)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function uh(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Zu(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const v=d[p];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}class ln extends ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const S=f*u-r;for(let b=0;b<c;b++){const _=b*d-a;g.push(_,-S,0),v.push(0,0,1),m.push(b/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){const b=S+c*f,_=S+c*(f+1),P=S+1+c*(f+1),C=S+1+c*f;p.push(b,_,C),p.push(_,P,C)}this.setIndex(p),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qu=`#ifdef USE_ALPHAHASH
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
#endif`,tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,af=`#ifdef USE_AOMAP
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
#endif`,rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,of=`#ifdef USE_BATCHING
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
#endif`,lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uf=`#ifdef USE_IRIDESCENCE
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
#endif`,ff=`#ifdef USE_BUMPMAP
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sf=`#define PI 3.141592653589793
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
} // validated`,bf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,If=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zf=`#ifdef USE_GRADIENTMAP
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
}`,Gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wf=`uniform bool receiveShadow;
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
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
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
#endif`,Zf=`struct PhysicalMaterial {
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
}`,Jf=`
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
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,np=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lp=`#if defined( USE_POINTS_UV )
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
#endif`,cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`#ifdef USE_MORPHTARGETS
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
#endif`,mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xp=`#ifdef USE_NORMALMAP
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
#endif`,Sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fp=`float getShadowMask() {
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
}`,Op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qp=`uniform sampler2D t2D;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,am=`#if DEPTH_PACKING == 3200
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
}`,rm=`#define DISTANCE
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
}`,om=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,vm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,Mm=`#define PHONG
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
}`,xm=`#define PHONG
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
}`,Sm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,wm=`#define TOON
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
}`,Tm=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,Pm=`uniform float rotation;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:Ju,alphahash_pars_fragment:Qu,alphamap_fragment:tf,alphamap_pars_fragment:ef,alphatest_fragment:nf,alphatest_pars_fragment:sf,aomap_fragment:af,aomap_pars_fragment:rf,batching_pars_vertex:of,batching_vertex:lf,begin_vertex:cf,beginnormal_vertex:hf,bsdfs:df,iridescence_fragment:uf,bumpmap_pars_fragment:ff,clipping_planes_fragment:pf,clipping_planes_pars_fragment:mf,clipping_planes_pars_vertex:gf,clipping_planes_vertex:vf,color_fragment:_f,color_pars_fragment:yf,color_pars_vertex:Mf,color_vertex:xf,common:Sf,cube_uv_reflection_fragment:bf,defaultnormal_vertex:wf,displacementmap_pars_vertex:Tf,displacementmap_vertex:Ef,emissivemap_fragment:Af,emissivemap_pars_fragment:Rf,colorspace_fragment:Cf,colorspace_pars_fragment:Pf,envmap_fragment:If,envmap_common_pars_fragment:Df,envmap_pars_fragment:Lf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:$f,envmap_vertex:Nf,fog_vertex:kf,fog_pars_vertex:Ff,fog_fragment:Of,fog_pars_fragment:Bf,gradientmap_pars_fragment:zf,lightmap_pars_fragment:Gf,lights_lambert_fragment:Hf,lights_lambert_pars_fragment:Vf,lights_pars_begin:Wf,lights_toon_fragment:qf,lights_toon_pars_fragment:Xf,lights_phong_fragment:Yf,lights_phong_pars_fragment:Kf,lights_physical_fragment:jf,lights_physical_pars_fragment:Zf,lights_fragment_begin:Jf,lights_fragment_maps:Qf,lights_fragment_end:tp,logdepthbuf_fragment:ep,logdepthbuf_pars_fragment:np,logdepthbuf_pars_vertex:ip,logdepthbuf_vertex:sp,map_fragment:ap,map_pars_fragment:rp,map_particle_fragment:op,map_particle_pars_fragment:lp,metalnessmap_fragment:cp,metalnessmap_pars_fragment:hp,morphinstance_vertex:dp,morphcolor_vertex:up,morphnormal_vertex:fp,morphtarget_pars_vertex:pp,morphtarget_vertex:mp,normal_fragment_begin:gp,normal_fragment_maps:vp,normal_pars_fragment:_p,normal_pars_vertex:yp,normal_vertex:Mp,normalmap_pars_fragment:xp,clearcoat_normal_fragment_begin:Sp,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:wp,iridescence_pars_fragment:Tp,opaque_fragment:Ep,packing:Ap,premultiplied_alpha_fragment:Rp,project_vertex:Cp,dithering_fragment:Pp,dithering_pars_fragment:Ip,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Np,shadowmap_vertex:kp,shadowmask_pars_fragment:Fp,skinbase_vertex:Op,skinning_pars_vertex:Bp,skinning_vertex:zp,skinnormal_vertex:Gp,specularmap_fragment:Hp,specularmap_pars_fragment:Vp,tonemapping_fragment:Wp,tonemapping_pars_fragment:$p,transmission_fragment:qp,transmission_pars_fragment:Xp,uv_pars_fragment:Yp,uv_pars_vertex:Kp,uv_vertex:jp,worldpos_vertex:Zp,background_vert:Jp,background_frag:Qp,backgroundCube_vert:tm,backgroundCube_frag:em,cube_vert:nm,cube_frag:im,depth_vert:sm,depth_frag:am,distanceRGBA_vert:rm,distanceRGBA_frag:om,equirect_vert:lm,equirect_frag:cm,linedashed_vert:hm,linedashed_frag:dm,meshbasic_vert:um,meshbasic_frag:fm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:vm,meshnormal_vert:_m,meshnormal_frag:ym,meshphong_vert:Mm,meshphong_frag:xm,meshphysical_vert:Sm,meshphysical_frag:bm,meshtoon_vert:wm,meshtoon_frag:Tm,points_vert:Em,points_frag:Am,shadow_vert:Rm,shadow_frag:Cm,sprite_vert:Pm,sprite_frag:Im},st={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},an={basic:{uniforms:Te([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Te([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Et(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Te([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Te([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Te([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Et(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Te([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Te([st.points,st.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Te([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Te([st.common,st.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Te([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Te([st.sprite,st.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:Te([st.common,st.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:Te([st.lights,st.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};an.physical={uniforms:Te([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};const qs={r:0,b:0,g:0},Xn=new Le,Dm=new se;function Lm(s,t,e,n,i,a,r){const o=new Et(0);let l=a===!0?0:1,c,h,d=null,u=0,p=null;function g(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?e:t).get(b)),b}function v(S){let b=!1;const _=g(S);_===null?f(o,l):_&&_.isColor&&(f(_,1),b=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,b){const _=g(b);_&&(_.isCubeTexture||_.mapping===Ea)?(h===void 0&&(h=new xt(new re(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Wi(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Xn.copy(b.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(Xn)),h.material.toneMapped=Wt.getTransfer(_.colorSpace)!==Zt,(d!==_||u!==_.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,p=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new xt(new ln(2,2),new Bn({name:"BackgroundMaterial",uniforms:Wi(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(_.colorSpace)!==Zt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,p=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,b){S.getRGB(qs,ch(s)),n.buffers.color.setClear(qs.r,qs.g,qs.b,b,r)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),l=b,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(o,l)},render:v,addToRenderList:m}}function Um(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let a=i,r=!1;function o(M,T,D,L,B){let W=!1;const V=d(L,D,T);a!==V&&(a=V,c(a.object)),W=p(M,L,D,B),W&&g(M,L,D,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,_(M,T,D,L),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function d(M,T,D){const L=D.wireframe===!0;let B=n[M.id];B===void 0&&(B={},n[M.id]=B);let W=B[T.id];W===void 0&&(W={},B[T.id]=W);let V=W[L];return V===void 0&&(V=u(l()),W[L]=V),V}function u(M){const T=[],D=[],L=[];for(let B=0;B<e;B++)T[B]=0,D[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:L,object:M,attributes:{},index:null}}function p(M,T,D,L){const B=a.attributes,W=T.attributes;let V=0;const Y=D.getAttributes();for(const O in Y)if(Y[O].location>=0){const Q=B[O];let at=W[O];if(at===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),Q===void 0||Q.attribute!==at||at&&Q.data!==at.data)return!0;V++}return a.attributesNum!==V||a.index!==L}function g(M,T,D,L){const B={},W=T.attributes;let V=0;const Y=D.getAttributes();for(const O in Y)if(Y[O].location>=0){let Q=W[O];Q===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor));const at={};at.attribute=Q,Q&&Q.data&&(at.data=Q.data),B[O]=at,V++}a.attributes=B,a.attributesNum=V,a.index=L}function v(){const M=a.newAttributes;for(let T=0,D=M.length;T<D;T++)M[T]=0}function m(M){f(M,0)}function f(M,T){const D=a.newAttributes,L=a.enabledAttributes,B=a.attributeDivisors;D[M]=1,L[M]===0&&(s.enableVertexAttribArray(M),L[M]=1),B[M]!==T&&(s.vertexAttribDivisor(M,T),B[M]=T)}function S(){const M=a.newAttributes,T=a.enabledAttributes;for(let D=0,L=T.length;D<L;D++)T[D]!==M[D]&&(s.disableVertexAttribArray(D),T[D]=0)}function b(M,T,D,L,B,W,V){V===!0?s.vertexAttribIPointer(M,T,D,B,W):s.vertexAttribPointer(M,T,D,L,B,W)}function _(M,T,D,L){v();const B=L.attributes,W=D.getAttributes(),V=T.defaultAttributeValues;for(const Y in W){const O=W[Y];if(O.location>=0){let J=B[Y];if(J===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){const Q=J.normalized,at=J.itemSize,dt=t.get(J);if(dt===void 0)continue;const Bt=dt.buffer,q=dt.type,et=dt.bytesPerElement,ft=q===s.INT||q===s.UNSIGNED_INT||J.gpuType===Lo;if(J.isInterleavedBufferAttribute){const it=J.data,bt=it.stride,Rt=J.offset;if(it.isInstancedInterleavedBuffer){for(let kt=0;kt<O.locationSize;kt++)f(O.location+kt,it.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let kt=0;kt<O.locationSize;kt++)m(O.location+kt);s.bindBuffer(s.ARRAY_BUFFER,Bt);for(let kt=0;kt<O.locationSize;kt++)b(O.location+kt,at/O.locationSize,q,Q,bt*et,(Rt+at/O.locationSize*kt)*et,ft)}else{if(J.isInstancedBufferAttribute){for(let it=0;it<O.locationSize;it++)f(O.location+it,J.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let it=0;it<O.locationSize;it++)m(O.location+it);s.bindBuffer(s.ARRAY_BUFFER,Bt);for(let it=0;it<O.locationSize;it++)b(O.location+it,at/O.locationSize,q,Q,at*et,at/O.locationSize*it*et,ft)}}else if(V!==void 0){const Q=V[Y];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(O.location,Q);break;case 3:s.vertexAttrib3fv(O.location,Q);break;case 4:s.vertexAttrib4fv(O.location,Q);break;default:s.vertexAttrib1fv(O.location,Q)}}}}S()}function P(){I();for(const M in n){const T=n[M];for(const D in T){const L=T[D];for(const B in L)h(L[B].object),delete L[B];delete T[D]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const T=n[M.id];for(const D in T){const L=T[D];for(const B in L)h(L[B].object),delete L[B];delete T[D]}delete n[M.id]}function A(M){for(const T in n){const D=n[T];if(D[M.id]===void 0)continue;const L=D[M.id];for(const B in L)h(L[B].object),delete L[B];delete D[M.id]}}function I(){w(),r=!0,a!==i&&(a=i,c(a.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function Nm(s,t,e){let n;function i(c){n=c}function a(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function l(c,h,d,u){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function km(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==en&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const I=A===xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Sn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==_n&&!I)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:P,maxSamples:C}}function Fm(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new Zn,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||i;return i=u,n=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=s.get(d);if(!i||g===null||g.length===0||a&&!m)a?h(null):c();else{const S=a?0:n,b=S*4;let _=f.clippingState||null;l.value=_,_=h(g,u,b,p);for(let P=0;P!==b;++P)_[P]=e[P];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,_=p;b!==v;++b,_+=4)r.copy(d[b]).applyMatrix4(S,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Om(s){let t=new WeakMap;function e(r,o){return o===Or?r.mapping=zi:o===Br&&(r.mapping=Gi),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Or||o===Br)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Yu(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class fh extends hh{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Di=4,kl=[.125,.215,.35,.446,.526,.582],ti=20,er=new fh,Fl=new Et;let nr=null,ir=0,sr=0,ar=!1;const Jn=(1+Math.sqrt(5))/2,Si=1/Jn,Ol=[new R(-Jn,Si,0),new R(Jn,Si,0),new R(-Si,0,Jn),new R(Si,0,Jn),new R(0,Jn,-Si),new R(0,Jn,Si),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Bl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),sr=this._renderer.getActiveMipmapLevel(),ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nr,ir,sr),this._renderer.xr.enabled=ar,t.scissorTest=!1,Xs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zi||t.mapping===Gi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),sr=this._renderer.getActiveMipmapLevel(),ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:xs,format:en,colorSpace:Xi,depthBuffer:!1},i=zl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zl(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bm(a)),this._blurMaterial=zm(a,t,e)}return i}_compileMaterial(t){const e=new xt(this._lodPlanes[0],t);this._renderer.compile(e,er)}_sceneToCubeUV(t,e,n,i){const o=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Fl),h.toneMapping=kn,h.autoClear=!1;const p=new Fn({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),g=new xt(new re,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Fl),v=!0);for(let f=0;f<6;f++){const S=f%3;S===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):S===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const b=this._cubeSize;Xs(i,S*b,f>2?b:0,b,b),h.setRenderTarget(i),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===zi||t.mapping===Gi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gl());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new xt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Xs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,er)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Ol[(i-a-1)%Ol.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new xt(this._lodPlanes[i],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*ti-1),v=a/g,m=isFinite(a)?1+Math.floor(h*v):ti;m>ti&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ti}`);const f=[];let S=0;for(let A=0;A<ti;++A){const I=A/v,w=Math.exp(-I*I/2);f.push(w),A===0?S+=w:A<m&&(S+=2*w)}for(let A=0;A<f.length;A++)f[A]=f[A]/S;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;const _=this._sizeLods[i],P=3*_*(i>b-Di?i-b+Di:0),C=4*(this._cubeSize-_);Xs(e,P,C,3*_,2*_),l.setRenderTarget(e),l.render(d,er)}}function Bm(s){const t=[],e=[],n=[];let i=s;const a=s-Di+1+kl.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>s-Di?l=kl[r-s+Di-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,f=1,S=new Float32Array(v*g*p),b=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let C=0;C<p;C++){const A=C%3*2/3-1,I=C>2?0:-1,w=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];S.set(w,v*g*C),b.set(u,m*g*C);const M=[C,C,C,C,C,C];_.set(M,f*g*C)}const P=new ge;P.setAttribute("position",new be(S,v)),P.setAttribute("uv",new be(b,m)),P.setAttribute("faceIndex",new be(_,f)),t.push(P),i>Di&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zl(s,t,e){const n=new oi(s,t,e);return n.texture.mapping=Ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function zm(s,t,e){const n=new Float32Array(ti),i=new R(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ho(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Gl(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ho(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Hl(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Ho(){return`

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
	`}function Gm(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Or||l===Br,h=l===zi||l===Gi;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Bl(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Bl(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Hm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Vm(s,t,e,n){const i={},a=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}u.removeEventListener("dispose",r),delete i[u.id];const p=a.get(u);p&&(t.remove(p),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],s.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],s.ARRAY_BUFFER)}}function c(d){const u=[],p=d.index,g=d.attributes.position;let v=0;if(p!==null){const S=p.array;v=p.version;for(let b=0,_=S.length;b<_;b+=3){const P=S[b+0],C=S[b+1],A=S[b+2];u.push(P,C,C,A,A,P)}}else if(g!==void 0){const S=g.array;v=g.version;for(let b=0,_=S.length/3-1;b<_;b+=3){const P=b+0,C=b+1,A=b+2;u.push(P,C,C,A,A,P)}}else return;const m=new(nh(u)?lh:oh)(u,1);m.version=v;const f=a.get(d);f&&t.remove(f),a.set(d,m)}function h(d){const u=a.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Wm(s,t,e){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,p){s.drawElements(n,p,a,u*r),e.update(p,n,1)}function c(u,p,g){g!==0&&(s.drawElementsInstanced(n,p,a,u*r,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/r,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,a,u,0,v,0,g);let f=0;for(let S=0;S<g;S++)f+=p[S]*v[S];e.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function $m(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function qm(s,t,e){const n=new WeakMap,i=new oe;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let M=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var p=M;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let P=o.attributes.position.count*_,C=1;P>t.maxTextureSize&&(C=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*C*4*d),I=new sh(A,P,C,d);I.type=_n,I.needsUpdate=!0;const w=_*4;for(let T=0;T<d;T++){const D=f[T],L=S[T],B=b[T],W=P*C*4*T;for(let V=0;V<D.count;V++){const Y=V*w;g===!0&&(i.fromBufferAttribute(D,V),A[W+Y+0]=i.x,A[W+Y+1]=i.y,A[W+Y+2]=i.z,A[W+Y+3]=0),v===!0&&(i.fromBufferAttribute(L,V),A[W+Y+4]=i.x,A[W+Y+5]=i.y,A[W+Y+6]=i.z,A[W+Y+7]=0),m===!0&&(i.fromBufferAttribute(B,V),A[W+Y+8]=i.x,A[W+Y+9]=i.y,A[W+Y+10]=i.z,A[W+Y+11]=B.itemSize===4?i.w:1)}}u={count:d,texture:I,size:new Ft(P,C)},n.set(o,u),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function Xm(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}class ph extends Ce{constructor(t,e,n,i,a,r,o,l,c,h=ki){if(h!==ki&&h!==Vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ki&&(n=ri),n===void 0&&h===Vi&&(n=Hi),super(null,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const mh=new Ce,Vl=new ph(1,1),gh=new sh,vh=new Du,_h=new dh,Wl=[],$l=[],ql=new Float32Array(16),Xl=new Float32Array(9),Yl=new Float32Array(4);function Ki(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=Wl[i];if(a===void 0&&(a=new Float32Array(i),Wl[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function de(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ra(s,t){let e=$l[t];e===void 0&&(e=new Int32Array(t),$l[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ym(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Km(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;s.uniform2fv(this.addr,t),ue(e,t)}}function jm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(de(e,t))return;s.uniform3fv(this.addr,t),ue(e,t)}}function Zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;s.uniform4fv(this.addr,t),ue(e,t)}}function Jm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ue(e,t)}else{if(de(e,n))return;Yl.set(n),s.uniformMatrix2fv(this.addr,!1,Yl),ue(e,n)}}function Qm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ue(e,t)}else{if(de(e,n))return;Xl.set(n),s.uniformMatrix3fv(this.addr,!1,Xl),ue(e,n)}}function t0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ue(e,t)}else{if(de(e,n))return;ql.set(n),s.uniformMatrix4fv(this.addr,!1,ql),ue(e,n)}}function e0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function n0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;s.uniform2iv(this.addr,t),ue(e,t)}}function i0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;s.uniform3iv(this.addr,t),ue(e,t)}}function s0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;s.uniform4iv(this.addr,t),ue(e,t)}}function a0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function r0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;s.uniform2uiv(this.addr,t),ue(e,t)}}function o0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;s.uniform3uiv(this.addr,t),ue(e,t)}}function l0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;s.uniform4uiv(this.addr,t),ue(e,t)}}function c0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Vl.compareFunction=eh,a=Vl):a=mh,e.setTexture2D(t||a,i)}function h0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vh,i)}function d0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||_h,i)}function u0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||gh,i)}function f0(s){switch(s){case 5126:return Ym;case 35664:return Km;case 35665:return jm;case 35666:return Zm;case 35674:return Jm;case 35675:return Qm;case 35676:return t0;case 5124:case 35670:return e0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return a0;case 36294:return r0;case 36295:return o0;case 36296:return l0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return u0}}function p0(s,t){s.uniform1fv(this.addr,t)}function m0(s,t){const e=Ki(t,this.size,2);s.uniform2fv(this.addr,e)}function g0(s,t){const e=Ki(t,this.size,3);s.uniform3fv(this.addr,e)}function v0(s,t){const e=Ki(t,this.size,4);s.uniform4fv(this.addr,e)}function _0(s,t){const e=Ki(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function y0(s,t){const e=Ki(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function M0(s,t){const e=Ki(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function x0(s,t){s.uniform1iv(this.addr,t)}function S0(s,t){s.uniform2iv(this.addr,t)}function b0(s,t){s.uniform3iv(this.addr,t)}function w0(s,t){s.uniform4iv(this.addr,t)}function T0(s,t){s.uniform1uiv(this.addr,t)}function E0(s,t){s.uniform2uiv(this.addr,t)}function A0(s,t){s.uniform3uiv(this.addr,t)}function R0(s,t){s.uniform4uiv(this.addr,t)}function C0(s,t,e){const n=this.cache,i=t.length,a=Ra(e,i);de(n,a)||(s.uniform1iv(this.addr,a),ue(n,a));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||mh,a[r])}function P0(s,t,e){const n=this.cache,i=t.length,a=Ra(e,i);de(n,a)||(s.uniform1iv(this.addr,a),ue(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||vh,a[r])}function I0(s,t,e){const n=this.cache,i=t.length,a=Ra(e,i);de(n,a)||(s.uniform1iv(this.addr,a),ue(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||_h,a[r])}function D0(s,t,e){const n=this.cache,i=t.length,a=Ra(e,i);de(n,a)||(s.uniform1iv(this.addr,a),ue(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||gh,a[r])}function L0(s){switch(s){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return v0;case 35674:return _0;case 35675:return y0;case 35676:return M0;case 5124:case 35670:return x0;case 35667:case 35671:return S0;case 35668:case 35672:return b0;case 35669:case 35673:return w0;case 5125:return T0;case 36294:return E0;case 36295:return A0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return D0}}class U0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=f0(e.type)}}class N0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L0(e.type)}}class k0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const rr=/(\w+)(\])?(\[|\.)?/g;function Kl(s,t){s.seq.push(t),s.map[t.id]=t}function F0(s,t,e){const n=s.name,i=n.length;for(rr.lastIndex=0;;){const a=rr.exec(n),r=rr.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Kl(e,c===void 0?new U0(o,s,t):new N0(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new k0(o),Kl(e,d)),e=d}}}class da{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),r=t.getUniformLocation(e,a.name);F0(a,r,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function jl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const O0=37297;let B0=0;function z0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Zl=new Lt;function G0(s){Wt._getMatrix(Zl,Wt.workingColorSpace,s);const t=`mat3( ${Zl.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(s)){case Aa:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Jl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+z0(s.getShaderSource(t),r)}else return i}function H0(s,t){const e=G0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function V0(s,t){let e;switch(t){case Wd:e="Linear";break;case $d:e="Reinhard";break;case qd:e="Cineon";break;case Xd:e="ACESFilmic";break;case Kd:e="AgX";break;case jd:e="Neutral";break;case Yd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ys=new R;function W0(){Wt.getLuminanceCoefficients(Ys);const s=Ys.x.toFixed(4),t=Ys.y.toFixed(4),e=Ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function q0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function cs(s){return s!==""}function Ql(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function go(s){return s.replace(Y0,j0)}const K0=new Map;function j0(s,t){let e=Nt[t];if(e===void 0){const n=K0.get(t);if(n!==void 0)e=Nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return go(e)}const Z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ec(s){return s.replace(Z0,J0)}function J0(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function nc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Q0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===bd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===gn&&(t="SHADOWMAP_TYPE_VSM"),t}function tg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case zi:case Gi:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function eg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Gi:t="ENVMAP_MODE_REFRACTION";break}return t}function ng(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Do:t="ENVMAP_BLENDING_MULTIPLY";break;case Hd:t="ENVMAP_BLENDING_MIX";break;case Vd:t="ENVMAP_BLENDING_ADD";break}return t}function ig(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sg(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Q0(e),c=tg(e),h=eg(e),d=ng(e),u=ig(e),p=$0(e),g=q0(a),v=i.createProgram();let m,f,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cs).join(`
`),f.length>0&&(f+=`
`)):(m=[nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),f=[nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?Nt.tonemapping_pars_fragment:"",e.toneMapping!==kn?V0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,H0("linearToOutputTexel",e.outputColorSpace),W0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cs).join(`
`)),r=go(r),r=Ql(r,e),r=tc(r,e),o=go(o),o=Ql(o,e),o=tc(o,e),r=ec(r),o=ec(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=S+m+r,_=S+f+o,P=jl(i,i.VERTEX_SHADER,b),C=jl(i,i.FRAGMENT_SHADER,_);i.attachShader(v,P),i.attachShader(v,C),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(T){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(v).trim(),L=i.getShaderInfoLog(P).trim(),B=i.getShaderInfoLog(C).trim();let W=!0,V=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,P,C);else{const Y=Jl(i,P,"vertex"),O=Jl(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+Y+`
`+O)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||B==="")&&(V=!1);V&&(T.diagnostics={runnable:W,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:B,prefix:f}})}i.deleteShader(P),i.deleteShader(C),I=new da(i,v),w=X0(i,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,O0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=C,this}let ag=0;class rg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new og(t),e.set(t,n)),n}}class og{constructor(t){this.id=ag++,this.code=t,this.usedTimes=0}}function lg(s,t,e,n,i,a,r){const o=new ah,l=new rg,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,T,D,L){const B=D.fog,W=L.geometry,V=w.isMeshStandardMaterial?D.environment:null,Y=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),O=Y&&Y.mapping===Ea?Y.image.height:null,J=g[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const Q=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,at=Q!==void 0?Q.length:0;let dt=0;W.morphAttributes.position!==void 0&&(dt=1),W.morphAttributes.normal!==void 0&&(dt=2),W.morphAttributes.color!==void 0&&(dt=3);let Bt,q,et,ft;if(J){const Yt=an[J];Bt=Yt.vertexShader,q=Yt.fragmentShader}else Bt=w.vertexShader,q=w.fragmentShader,l.update(w),et=l.getVertexShaderID(w),ft=l.getFragmentShaderID(w);const it=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),Rt=L.isInstancedMesh===!0,kt=L.isBatchedMesh===!0,jt=!!w.map,Ct=!!w.matcap,Jt=!!Y,N=!!w.aoMap,me=!!w.lightMap,zt=!!w.bumpMap,Gt=!!w.normalMap,wt=!!w.displacementMap,ee=!!w.emissiveMap,St=!!w.metalnessMap,E=!!w.roughnessMap,y=w.anisotropy>0,z=w.clearcoat>0,K=w.dispersion>0,Z=w.iridescence>0,X=w.sheen>0,yt=w.transmission>0,ot=y&&!!w.anisotropyMap,ut=z&&!!w.clearcoatMap,Vt=z&&!!w.clearcoatNormalMap,tt=z&&!!w.clearcoatRoughnessMap,pt=Z&&!!w.iridescenceMap,Tt=Z&&!!w.iridescenceThicknessMap,At=X&&!!w.sheenColorMap,mt=X&&!!w.sheenRoughnessMap,Ht=!!w.specularMap,Ut=!!w.specularColorMap,Qt=!!w.specularIntensityMap,U=yt&&!!w.transmissionMap,rt=yt&&!!w.thicknessMap,$=!!w.gradientMap,j=!!w.alphaMap,ht=w.alphaTest>0,lt=!!w.alphaHash,It=!!w.extensions;let ae=kn;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ae=s.toneMapping);const ve={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:Bt,fragmentShader:q,defines:w.defines,customVertexShaderID:et,customFragmentShaderID:ft,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:kt,batchingColor:kt&&L._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&L.instanceColor!==null,instancingMorph:Rt&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Xi,alphaToCoverage:!!w.alphaToCoverage,map:jt,matcap:Ct,envMap:Jt,envMapMode:Jt&&Y.mapping,envMapCubeUVHeight:O,aoMap:N,lightMap:me,bumpMap:zt,normalMap:Gt,displacementMap:u&&wt,emissiveMap:ee,normalMapObjectSpace:Gt&&w.normalMapType===tu,normalMapTangentSpace:Gt&&w.normalMapType===th,metalnessMap:St,roughnessMap:E,anisotropy:y,anisotropyMap:ot,clearcoat:z,clearcoatMap:ut,clearcoatNormalMap:Vt,clearcoatRoughnessMap:tt,dispersion:K,iridescence:Z,iridescenceMap:pt,iridescenceThicknessMap:Tt,sheen:X,sheenColorMap:At,sheenRoughnessMap:mt,specularMap:Ht,specularColorMap:Ut,specularIntensityMap:Qt,transmission:yt,transmissionMap:U,thicknessMap:rt,gradientMap:$,opaque:w.transparent===!1&&w.blending===Ni&&w.alphaToCoverage===!1,alphaMap:j,alphaTest:ht,alphaHash:lt,combine:w.combine,mapUv:jt&&v(w.map.channel),aoMapUv:N&&v(w.aoMap.channel),lightMapUv:me&&v(w.lightMap.channel),bumpMapUv:zt&&v(w.bumpMap.channel),normalMapUv:Gt&&v(w.normalMap.channel),displacementMapUv:wt&&v(w.displacementMap.channel),emissiveMapUv:ee&&v(w.emissiveMap.channel),metalnessMapUv:St&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:ot&&v(w.anisotropyMap.channel),clearcoatMapUv:ut&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:At&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:mt&&v(w.sheenRoughnessMap.channel),specularMapUv:Ht&&v(w.specularMap.channel),specularColorMapUv:Ut&&v(w.specularColorMap.channel),specularIntensityMapUv:Qt&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:rt&&v(w.thicknessMap.channel),alphaMapUv:j&&v(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Gt||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!W.attributes.uv&&(jt||j),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:bt,skinning:L.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:dt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:ae,decodeVideoTexture:jt&&w.map.isVideoTexture===!0&&Wt.getTransfer(w.map.colorSpace)===Zt,decodeVideoTextureEmissive:ee&&w.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(w.emissiveMap.colorSpace)===Zt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===rn,flipSided:w.side===De,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:It&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&w.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function f(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const T in w.defines)M.push(T),M.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(S(M,w),b(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function S(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function b(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const M=g[w.type];let T;if(M){const D=an[M];T=Wu.clone(D.uniforms)}else T=w.uniforms;return T}function P(w,M){let T;for(let D=0,L=h.length;D<L;D++){const B=h[D];if(B.cacheKey===M){T=B,++T.usedTimes;break}}return T===void 0&&(T=new sg(s,M,w,a),h.push(T)),T}function C(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:P,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:I}}function cg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function hg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function ic(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function sc(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(d,u,p,g,v,m){let f=s[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},s[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=m),t++,f}function o(d,u,p,g,v,m){const f=r(d,u,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(d,u,p,g,v,m){const f=r(d,u,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||hg),n.length>1&&n.sort(u||ic),i.length>1&&i.sort(u||ic)}function h(){for(let d=t,u=s.length;d<u;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:h,sort:c}}function dg(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new sc,s.set(n,[r])):i>=a.length?(r=new sc,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function ug(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Et};break;case"SpotLight":e={position:new R,direction:new R,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function fg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let pg=0;function mg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function gg(s){const t=new ug,e=fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,a=new se,r=new se;function o(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,S=0,b=0,_=0,P=0,C=0,A=0;c.sort(mg);for(let w=0,M=c.length;w<M;w++){const T=c[w],D=T.color,L=T.intensity,B=T.distance,W=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=D.r*L,d+=D.g*L,u+=D.b*L;else if(T.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(T.sh.coefficients[V],L);A++}else if(T.isDirectionalLight){const V=t.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const Y=T.shadow,O=e.get(T);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=T.shadow.matrix,S++}n.directional[p]=V,p++}else if(T.isSpotLight){const V=t.get(T);V.position.setFromMatrixPosition(T.matrixWorld),V.color.copy(D).multiplyScalar(L),V.distance=B,V.coneCos=Math.cos(T.angle),V.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),V.decay=T.decay,n.spot[v]=V;const Y=T.shadow;if(T.map&&(n.spotLightMap[P]=T.map,P++,Y.updateMatrices(T),T.castShadow&&C++),n.spotLightMatrix[v]=Y.matrix,T.castShadow){const O=e.get(T);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=W,_++}v++}else if(T.isRectAreaLight){const V=t.get(T);V.color.copy(D).multiplyScalar(L),V.halfWidth.set(T.width*.5,0,0),V.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=V,m++}else if(T.isPointLight){const V=t.get(T);if(V.color.copy(T.color).multiplyScalar(T.intensity),V.distance=T.distance,V.decay=T.decay,T.castShadow){const Y=T.shadow,O=e.get(T);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,O.shadowCameraNear=Y.camera.near,O.shadowCameraFar=Y.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=T.shadow.matrix,b++}n.point[g]=V,g++}else if(T.isHemisphereLight){const V=t.get(T);V.skyColor.copy(T.color).multiplyScalar(L),V.groundColor.copy(T.groundColor).multiplyScalar(L),n.hemi[f]=V,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==P||I.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+P-C,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=P,I.numLightProbes=A,n.version=pg++)}function l(c,h){let d=0,u=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,S=c.length;f<S;f++){const b=c[f];if(b.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(b.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),r.identity(),a.copy(b.matrixWorld),a.premultiply(m),r.extractRotation(a),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(b.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function ac(s){const t=new gg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function vg(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new ac(s),t.set(i,[o])):a>=r.length?(o=new ac(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class _g extends zn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class yg extends zn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
}`;function Sg(s,t,e){let n=new Go;const i=new Ft,a=new Ft,r=new oe,o=new _g({depthPacking:Qd}),l=new yg,c={},h=e.maxTextureSize,d={[On]:De,[De]:On,[rn]:rn},u=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Mg,fragmentShader:xg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new xt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let f=this.type;this.render=function(C,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const w=s.getRenderTarget(),M=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Nn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=f!==gn&&this.type===gn,B=f===gn&&this.type!==gn;for(let W=0,V=C.length;W<V;W++){const Y=C[W],O=Y.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const J=O.getFrameExtents();if(i.multiply(J),a.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/J.x),i.x=a.x*J.x,O.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/J.y),i.y=a.y*J.y,O.mapSize.y=a.y)),O.map===null||L===!0||B===!0){const at=this.type!==gn?{minFilter:nn,magFilter:nn}:{};O.map!==null&&O.map.dispose(),O.map=new oi(i.x,i.y,at),O.map.texture.name=Y.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();const Q=O.getViewportCount();for(let at=0;at<Q;at++){const dt=O.getViewport(at);r.set(a.x*dt.x,a.y*dt.y,a.x*dt.z,a.y*dt.w),D.viewport(r),O.updateMatrices(Y,at),n=O.getFrustum(),_(A,I,O.camera,Y,this.type)}O.isPointLightShadow!==!0&&this.type===gn&&S(O,I),O.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(w,M,T)};function S(C,A){const I=t.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new oi(i.x,i.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(A,null,I,u,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(A,null,I,p,v,null)}function b(C,A,I,w){let M=null;const T=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)M=T;else if(M=I.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const D=M.uuid,L=A.uuid;let B=c[D];B===void 0&&(B={},c[D]=B);let W=B[L];W===void 0&&(W=M.clone(),B[L]=W,A.addEventListener("dispose",P)),M=W}if(M.visible=A.visible,M.wireframe=A.wireframe,w===gn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const D=s.properties.get(M);D.light=I}return M}function _(C,A,I,w,M){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===gn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const L=t.update(C),B=C.material;if(Array.isArray(B)){const W=L.groups;for(let V=0,Y=W.length;V<Y;V++){const O=W[V],J=B[O.materialIndex];if(J&&J.visible){const Q=b(C,J,w,M);C.onBeforeShadow(s,C,A,I,L,Q,O),s.renderBufferDirect(I,null,L,Q,C,O),C.onAfterShadow(s,C,A,I,L,Q,O)}}}else if(B.visible){const W=b(C,B,w,M);C.onBeforeShadow(s,C,A,I,L,W,null),s.renderBufferDirect(I,null,L,W,C,null),C.onAfterShadow(s,C,A,I,L,W,null)}}const D=C.children;for(let L=0,B=D.length;L<B;L++)_(D[L],A,I,w,M)}function P(C){C.target.removeEventListener("dispose",P);for(const I in c){const w=c[I],M=C.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const bg={[Ir]:Dr,[Lr]:kr,[Ur]:Fr,[Bi]:Nr,[Dr]:Ir,[kr]:Lr,[Fr]:Ur,[Nr]:Bi};function wg(s,t){function e(){let U=!1;const rt=new oe;let $=null;const j=new oe(0,0,0,0);return{setMask:function(ht){$!==ht&&!U&&(s.colorMask(ht,ht,ht,ht),$=ht)},setLocked:function(ht){U=ht},setClear:function(ht,lt,It,ae,ve){ve===!0&&(ht*=ae,lt*=ae,It*=ae),rt.set(ht,lt,It,ae),j.equals(rt)===!1&&(s.clearColor(ht,lt,It,ae),j.copy(rt))},reset:function(){U=!1,$=null,j.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,$=null,j=null,ht=null;return{setReversed:function(lt){if(rt!==lt){const It=t.get("EXT_clip_control");rt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const ae=ht;ht=null,this.setClear(ae)}rt=lt},getReversed:function(){return rt},setTest:function(lt){lt?it(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(lt){$!==lt&&!U&&(s.depthMask(lt),$=lt)},setFunc:function(lt){if(rt&&(lt=bg[lt]),j!==lt){switch(lt){case Ir:s.depthFunc(s.NEVER);break;case Dr:s.depthFunc(s.ALWAYS);break;case Lr:s.depthFunc(s.LESS);break;case Bi:s.depthFunc(s.LEQUAL);break;case Ur:s.depthFunc(s.EQUAL);break;case Nr:s.depthFunc(s.GEQUAL);break;case kr:s.depthFunc(s.GREATER);break;case Fr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=lt}},setLocked:function(lt){U=lt},setClear:function(lt){ht!==lt&&(rt&&(lt=1-lt),s.clearDepth(lt),ht=lt)},reset:function(){U=!1,$=null,j=null,ht=null,rt=!1}}}function i(){let U=!1,rt=null,$=null,j=null,ht=null,lt=null,It=null,ae=null,ve=null;return{setTest:function(Yt){U||(Yt?it(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(Yt){rt!==Yt&&!U&&(s.stencilMask(Yt),rt=Yt)},setFunc:function(Yt,Xe,cn){($!==Yt||j!==Xe||ht!==cn)&&(s.stencilFunc(Yt,Xe,cn),$=Yt,j=Xe,ht=cn)},setOp:function(Yt,Xe,cn){(lt!==Yt||It!==Xe||ae!==cn)&&(s.stencilOp(Yt,Xe,cn),lt=Yt,It=Xe,ae=cn)},setLocked:function(Yt){U=Yt},setClear:function(Yt){ve!==Yt&&(s.clearStencil(Yt),ve=Yt)},reset:function(){U=!1,rt=null,$=null,j=null,ht=null,lt=null,It=null,ae=null,ve=null}}}const a=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,S=null,b=null,_=null,P=null,C=null,A=new Et(0,0,0),I=0,w=!1,M=null,T=null,D=null,L=null,B=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Y=0;const O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),V=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),V=Y>=2);let J=null,Q={};const at=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),Bt=new oe().fromArray(at),q=new oe().fromArray(dt);function et(U,rt,$,j){const ht=new Uint8Array(4),lt=s.createTexture();s.bindTexture(U,lt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<$;It++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(rt+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return lt}const ft={};ft[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),it(s.DEPTH_TEST),r.setFunc(Bi),zt(!1),Gt(hl),it(s.CULL_FACE),N(Nn);function it(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function bt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Rt(U,rt){return d[U]!==rt?(s.bindFramebuffer(U,rt),d[U]=rt,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=rt),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function kt(U,rt){let $=p,j=!1;if(U){$=u.get(rt),$===void 0&&($=[],u.set(rt,$));const ht=U.textures;if($.length!==ht.length||$[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,It=ht.length;lt<It;lt++)$[lt]=s.COLOR_ATTACHMENT0+lt;$.length=ht.length,j=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,j=!0);j&&s.drawBuffers($)}function jt(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const Ct={[Qn]:s.FUNC_ADD,[Td]:s.FUNC_SUBTRACT,[Ed]:s.FUNC_REVERSE_SUBTRACT};Ct[Ad]=s.MIN,Ct[Rd]=s.MAX;const Jt={[Cd]:s.ZERO,[Pd]:s.ONE,[Id]:s.SRC_COLOR,[Cr]:s.SRC_ALPHA,[Fd]:s.SRC_ALPHA_SATURATE,[Nd]:s.DST_COLOR,[Ld]:s.DST_ALPHA,[Dd]:s.ONE_MINUS_SRC_COLOR,[Pr]:s.ONE_MINUS_SRC_ALPHA,[kd]:s.ONE_MINUS_DST_COLOR,[Ud]:s.ONE_MINUS_DST_ALPHA,[Od]:s.CONSTANT_COLOR,[Bd]:s.ONE_MINUS_CONSTANT_COLOR,[zd]:s.CONSTANT_ALPHA,[Gd]:s.ONE_MINUS_CONSTANT_ALPHA};function N(U,rt,$,j,ht,lt,It,ae,ve,Yt){if(U===Nn){v===!0&&(bt(s.BLEND),v=!1);return}if(v===!1&&(it(s.BLEND),v=!0),U!==wd){if(U!==m||Yt!==w){if((f!==Qn||_!==Qn)&&(s.blendEquation(s.FUNC_ADD),f=Qn,_=Qn),Yt)switch(U){case Ni:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ms:s.blendFunc(s.ONE,s.ONE);break;case dl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ul:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ni:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ms:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case dl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ul:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,b=null,P=null,C=null,A.set(0,0,0),I=0,m=U,w=Yt}return}ht=ht||rt,lt=lt||$,It=It||j,(rt!==f||ht!==_)&&(s.blendEquationSeparate(Ct[rt],Ct[ht]),f=rt,_=ht),($!==S||j!==b||lt!==P||It!==C)&&(s.blendFuncSeparate(Jt[$],Jt[j],Jt[lt],Jt[It]),S=$,b=j,P=lt,C=It),(ae.equals(A)===!1||ve!==I)&&(s.blendColor(ae.r,ae.g,ae.b,ve),A.copy(ae),I=ve),m=U,w=!1}function me(U,rt){U.side===rn?bt(s.CULL_FACE):it(s.CULL_FACE);let $=U.side===De;rt&&($=!$),zt($),U.blending===Ni&&U.transparent===!1?N(Nn):N(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);const j=U.stencilWrite;o.setTest(j),j&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ee(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function zt(U){M!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),M=U)}function Gt(U){U!==xd?(it(s.CULL_FACE),U!==T&&(U===hl?s.cullFace(s.BACK):U===Sd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),T=U}function wt(U){U!==D&&(V&&s.lineWidth(U),D=U)}function ee(U,rt,$){U?(it(s.POLYGON_OFFSET_FILL),(L!==rt||B!==$)&&(s.polygonOffset(rt,$),L=rt,B=$)):bt(s.POLYGON_OFFSET_FILL)}function St(U){U?it(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function E(U){U===void 0&&(U=s.TEXTURE0+W-1),J!==U&&(s.activeTexture(U),J=U)}function y(U,rt,$){$===void 0&&(J===null?$=s.TEXTURE0+W-1:$=J);let j=Q[$];j===void 0&&(j={type:void 0,texture:void 0},Q[$]=j),(j.type!==U||j.texture!==rt)&&(J!==$&&(s.activeTexture($),J=$),s.bindTexture(U,rt||ft[U]),j.type=U,j.texture=rt)}function z(){const U=Q[J];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Vt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(U){Bt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Bt.copy(U))}function mt(U){q.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function Ht(U,rt){let $=c.get(rt);$===void 0&&($=new WeakMap,c.set(rt,$));let j=$.get(U);j===void 0&&(j=s.getUniformBlockIndex(rt,U.name),$.set(U,j))}function Ut(U,rt){const j=c.get(rt).get(U);l.get(rt)!==j&&(s.uniformBlockBinding(rt,j,U.__bindingPointIndex),l.set(rt,j))}function Qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},J=null,Q={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,S=null,b=null,_=null,P=null,C=null,A=new Et(0,0,0),I=0,w=!1,M=null,T=null,D=null,L=null,B=null,Bt.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:it,disable:bt,bindFramebuffer:Rt,drawBuffers:kt,useProgram:jt,setBlending:N,setMaterial:me,setFlipSided:zt,setCullFace:Gt,setLineWidth:wt,setPolygonOffset:ee,setScissorTest:St,activeTexture:E,bindTexture:y,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:Z,texImage2D:pt,texImage3D:Tt,updateUBOMapping:Ht,uniformBlockBinding:Ut,texStorage2D:Vt,texStorage3D:tt,texSubImage2D:X,texSubImage3D:yt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ut,scissor:At,viewport:mt,reset:Qt}}function rc(s,t,e,n){const i=Tg(n);switch(e){case Xc:return s*t;case Kc:return s*t;case jc:return s*t*2;case Zc:return s*t/i.components*i.byteLength;case ko:return s*t/i.components*i.byteLength;case Jc:return s*t*2/i.components*i.byteLength;case Fo:return s*t*2/i.components*i.byteLength;case Yc:return s*t*3/i.components*i.byteLength;case en:return s*t*4/i.components*i.byteLength;case Oo:return s*t*4/i.components*i.byteLength;case ra:case oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case la:case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vr:case $r:return Math.max(s,16)*Math.max(t,8)/4;case Hr:case Wr:return Math.max(s,8)*Math.max(t,8)/2;case qr:case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Zr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Jr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Qr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case to:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case eo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case no:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case io:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case so:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ao:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ro:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case oo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case lo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ha:case co:case ho:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Qc:case uo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case fo:case po:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tg(s){switch(s){case Sn:case Wc:return{byteLength:1,components:1};case gs:case $c:case xs:return{byteLength:2,components:1};case Uo:case No:return{byteLength:2,components:4};case ri:case Lo:case _n:return{byteLength:4,components:1};case qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Eg(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return p?new OffscreenCanvas(E,y):pa("canvas")}function v(E,y,z){let K=1;const Z=St(E);if((Z.width>z||Z.height>z)&&(K=z/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const X=Math.floor(K*Z.width),yt=Math.floor(K*Z.height);d===void 0&&(d=g(X,yt));const ot=y?g(X,yt):d;return ot.width=X,ot.height=yt,ot.getContext("2d").drawImage(E,0,0,X,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+yt+")."),ot}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){s.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(E,y,z,K,Z=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=y;if(y===s.RED&&(z===s.FLOAT&&(X=s.R32F),z===s.HALF_FLOAT&&(X=s.R16F),z===s.UNSIGNED_BYTE&&(X=s.R8)),y===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.R8UI),z===s.UNSIGNED_SHORT&&(X=s.R16UI),z===s.UNSIGNED_INT&&(X=s.R32UI),z===s.BYTE&&(X=s.R8I),z===s.SHORT&&(X=s.R16I),z===s.INT&&(X=s.R32I)),y===s.RG&&(z===s.FLOAT&&(X=s.RG32F),z===s.HALF_FLOAT&&(X=s.RG16F),z===s.UNSIGNED_BYTE&&(X=s.RG8)),y===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RG8UI),z===s.UNSIGNED_SHORT&&(X=s.RG16UI),z===s.UNSIGNED_INT&&(X=s.RG32UI),z===s.BYTE&&(X=s.RG8I),z===s.SHORT&&(X=s.RG16I),z===s.INT&&(X=s.RG32I)),y===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RGB8UI),z===s.UNSIGNED_SHORT&&(X=s.RGB16UI),z===s.UNSIGNED_INT&&(X=s.RGB32UI),z===s.BYTE&&(X=s.RGB8I),z===s.SHORT&&(X=s.RGB16I),z===s.INT&&(X=s.RGB32I)),y===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),z===s.UNSIGNED_INT&&(X=s.RGBA32UI),z===s.BYTE&&(X=s.RGBA8I),z===s.SHORT&&(X=s.RGBA16I),z===s.INT&&(X=s.RGBA32I)),y===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),y===s.RGBA){const yt=Z?Aa:Wt.getTransfer(K);z===s.FLOAT&&(X=s.RGBA32F),z===s.HALF_FLOAT&&(X=s.RGBA16F),z===s.UNSIGNED_BYTE&&(X=yt===Zt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(E,y){let z;return E?y===null||y===ri||y===Hi?z=s.DEPTH24_STENCIL8:y===_n?z=s.DEPTH32F_STENCIL8:y===gs&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ri||y===Hi?z=s.DEPTH_COMPONENT24:y===_n?z=s.DEPTH_COMPONENT32F:y===gs&&(z=s.DEPTH_COMPONENT16),z}function P(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==nn&&E.minFilter!==on?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function C(E){const y=E.target;y.removeEventListener("dispose",C),I(y),y.isVideoTexture&&h.delete(y)}function A(E){const y=E.target;y.removeEventListener("dispose",A),M(y)}function I(E){const y=n.get(E);if(y.__webglInit===void 0)return;const z=E.source,K=u.get(z);if(K){const Z=K[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(E),Object.keys(K).length===0&&u.delete(z)}n.remove(E)}function w(E){const y=n.get(E);s.deleteTexture(y.__webglTexture);const z=E.source,K=u.get(z);delete K[y.__cacheKey],r.memory.textures--}function M(E){const y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let Z=0;Z<y.__webglFramebuffer[K].length;Z++)s.deleteFramebuffer(y.__webglFramebuffer[K][Z]);else s.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)s.deleteFramebuffer(y.__webglFramebuffer[K]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const z=E.textures;for(let K=0,Z=z.length;K<Z;K++){const X=n.get(z[K]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),r.memory.textures--),n.remove(z[K])}n.remove(E)}let T=0;function D(){T=0}function L(){const E=T;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),T+=1,E}function B(E){const y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function W(E,y){const z=n.get(E);if(E.isVideoTexture&&wt(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){const K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,E,y);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+y)}function V(E,y){const z=n.get(E);if(E.version>0&&z.__version!==E.version){q(z,E,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+y)}function Y(E,y){const z=n.get(E);if(E.version>0&&z.__version!==E.version){q(z,E,y);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+y)}function O(E,y){const z=n.get(E);if(E.version>0&&z.__version!==E.version){et(z,E,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+y)}const J={[zr]:s.REPEAT,[ii]:s.CLAMP_TO_EDGE,[Gr]:s.MIRRORED_REPEAT},Q={[nn]:s.NEAREST,[Zd]:s.NEAREST_MIPMAP_NEAREST,[Rs]:s.NEAREST_MIPMAP_LINEAR,[on]:s.LINEAR,[Ua]:s.LINEAR_MIPMAP_NEAREST,[si]:s.LINEAR_MIPMAP_LINEAR},at={[eu]:s.NEVER,[ou]:s.ALWAYS,[nu]:s.LESS,[eh]:s.LEQUAL,[iu]:s.EQUAL,[ru]:s.GEQUAL,[su]:s.GREATER,[au]:s.NOTEQUAL};function dt(E,y){if(y.type===_n&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===on||y.magFilter===Ua||y.magFilter===Rs||y.magFilter===si||y.minFilter===on||y.minFilter===Ua||y.minFilter===Rs||y.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,J[y.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,J[y.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,J[y.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,Q[y.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,Q[y.minFilter]),y.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,at[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===nn||y.minFilter!==Rs&&y.minFilter!==si||y.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Bt(E,y){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",C));const K=y.source;let Z=u.get(K);Z===void 0&&(Z={},u.set(K,Z));const X=B(y);if(X!==E.__cacheKey){Z[X]===void 0&&(Z[X]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,z=!0),Z[X].usedTimes++;const yt=Z[E.__cacheKey];yt!==void 0&&(Z[E.__cacheKey].usedTimes--,yt.usedTimes===0&&w(y)),E.__cacheKey=X,E.__webglTexture=Z[X].texture}return z}function q(E,y,z){let K=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=s.TEXTURE_3D);const Z=Bt(E,y),X=y.source;e.bindTexture(K,E.__webglTexture,s.TEXTURE0+z);const yt=n.get(X);if(X.version!==yt.__version||Z===!0){e.activeTexture(s.TEXTURE0+z);const ot=Wt.getPrimaries(Wt.workingColorSpace),ut=y.colorSpace===Dn?null:Wt.getPrimaries(y.colorSpace),Vt=y.colorSpace===Dn||ot===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let tt=v(y.image,!1,i.maxTextureSize);tt=ee(y,tt);const pt=a.convert(y.format,y.colorSpace),Tt=a.convert(y.type);let At=b(y.internalFormat,pt,Tt,y.colorSpace,y.isVideoTexture);dt(K,y);let mt;const Ht=y.mipmaps,Ut=y.isVideoTexture!==!0,Qt=yt.__version===void 0||Z===!0,U=X.dataReady,rt=P(y,tt);if(y.isDepthTexture)At=_(y.format===Vi,y.type),Qt&&(Ut?e.texStorage2D(s.TEXTURE_2D,1,At,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,At,tt.width,tt.height,0,pt,Tt,null));else if(y.isDataTexture)if(Ht.length>0){Ut&&Qt&&e.texStorage2D(s.TEXTURE_2D,rt,At,Ht[0].width,Ht[0].height);for(let $=0,j=Ht.length;$<j;$++)mt=Ht[$],Ut?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,mt.width,mt.height,pt,Tt,mt.data):e.texImage2D(s.TEXTURE_2D,$,At,mt.width,mt.height,0,pt,Tt,mt.data);y.generateMipmaps=!1}else Ut?(Qt&&e.texStorage2D(s.TEXTURE_2D,rt,At,tt.width,tt.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,pt,Tt,tt.data)):e.texImage2D(s.TEXTURE_2D,0,At,tt.width,tt.height,0,pt,Tt,tt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ut&&Qt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,At,Ht[0].width,Ht[0].height,tt.depth);for(let $=0,j=Ht.length;$<j;$++)if(mt=Ht[$],y.format!==en)if(pt!==null)if(Ut){if(U)if(y.layerUpdates.size>0){const ht=rc(mt.width,mt.height,y.format,y.type);for(const lt of y.layerUpdates){const It=mt.data.subarray(lt*ht/mt.data.BYTES_PER_ELEMENT,(lt+1)*ht/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,lt,mt.width,mt.height,1,pt,It)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,mt.width,mt.height,tt.depth,pt,mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,At,mt.width,mt.height,tt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,mt.width,mt.height,tt.depth,pt,Tt,mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,At,mt.width,mt.height,tt.depth,0,pt,Tt,mt.data)}else{Ut&&Qt&&e.texStorage2D(s.TEXTURE_2D,rt,At,Ht[0].width,Ht[0].height);for(let $=0,j=Ht.length;$<j;$++)mt=Ht[$],y.format!==en?pt!==null?Ut?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,At,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,mt.width,mt.height,pt,Tt,mt.data):e.texImage2D(s.TEXTURE_2D,$,At,mt.width,mt.height,0,pt,Tt,mt.data)}else if(y.isDataArrayTexture)if(Ut){if(Qt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,At,tt.width,tt.height,tt.depth),U)if(y.layerUpdates.size>0){const $=rc(tt.width,tt.height,y.format,y.type);for(const j of y.layerUpdates){const ht=tt.data.subarray(j*$/tt.data.BYTES_PER_ELEMENT,(j+1)*$/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,tt.width,tt.height,1,pt,Tt,ht)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,pt,Tt,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,At,tt.width,tt.height,tt.depth,0,pt,Tt,tt.data);else if(y.isData3DTexture)Ut?(Qt&&e.texStorage3D(s.TEXTURE_3D,rt,At,tt.width,tt.height,tt.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,pt,Tt,tt.data)):e.texImage3D(s.TEXTURE_3D,0,At,tt.width,tt.height,tt.depth,0,pt,Tt,tt.data);else if(y.isFramebufferTexture){if(Qt)if(Ut)e.texStorage2D(s.TEXTURE_2D,rt,At,tt.width,tt.height);else{let $=tt.width,j=tt.height;for(let ht=0;ht<rt;ht++)e.texImage2D(s.TEXTURE_2D,ht,At,$,j,0,pt,Tt,null),$>>=1,j>>=1}}else if(Ht.length>0){if(Ut&&Qt){const $=St(Ht[0]);e.texStorage2D(s.TEXTURE_2D,rt,At,$.width,$.height)}for(let $=0,j=Ht.length;$<j;$++)mt=Ht[$],Ut?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,pt,Tt,mt):e.texImage2D(s.TEXTURE_2D,$,At,pt,Tt,mt);y.generateMipmaps=!1}else if(Ut){if(Qt){const $=St(tt);e.texStorage2D(s.TEXTURE_2D,rt,At,$.width,$.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,Tt,tt)}else e.texImage2D(s.TEXTURE_2D,0,At,pt,Tt,tt);m(y)&&f(K),yt.__version=X.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function et(E,y,z){if(y.image.length!==6)return;const K=Bt(E,y),Z=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+z);const X=n.get(Z);if(Z.version!==X.__version||K===!0){e.activeTexture(s.TEXTURE0+z);const yt=Wt.getPrimaries(Wt.workingColorSpace),ot=y.colorSpace===Dn?null:Wt.getPrimaries(y.colorSpace),ut=y.colorSpace===Dn||yt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const Vt=y.isCompressedTexture||y.image[0].isCompressedTexture,tt=y.image[0]&&y.image[0].isDataTexture,pt=[];for(let j=0;j<6;j++)!Vt&&!tt?pt[j]=v(y.image[j],!0,i.maxCubemapSize):pt[j]=tt?y.image[j].image:y.image[j],pt[j]=ee(y,pt[j]);const Tt=pt[0],At=a.convert(y.format,y.colorSpace),mt=a.convert(y.type),Ht=b(y.internalFormat,At,mt,y.colorSpace),Ut=y.isVideoTexture!==!0,Qt=X.__version===void 0||K===!0,U=Z.dataReady;let rt=P(y,Tt);dt(s.TEXTURE_CUBE_MAP,y);let $;if(Vt){Ut&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Ht,Tt.width,Tt.height);for(let j=0;j<6;j++){$=pt[j].mipmaps;for(let ht=0;ht<$.length;ht++){const lt=$[ht];y.format!==en?At!==null?Ut?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht,0,0,lt.width,lt.height,At,lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht,Ht,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht,0,0,lt.width,lt.height,At,mt,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht,Ht,lt.width,lt.height,0,At,mt,lt.data)}}}else{if($=y.mipmaps,Ut&&Qt){$.length>0&&rt++;const j=St(pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Ht,j.width,j.height)}for(let j=0;j<6;j++)if(tt){Ut?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,pt[j].width,pt[j].height,At,mt,pt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,pt[j].width,pt[j].height,0,At,mt,pt[j].data);for(let ht=0;ht<$.length;ht++){const It=$[ht].image[j].image;Ut?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht+1,0,0,It.width,It.height,At,mt,It.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht+1,Ht,It.width,It.height,0,At,mt,It.data)}}else{Ut?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,At,mt,pt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,At,mt,pt[j]);for(let ht=0;ht<$.length;ht++){const lt=$[ht];Ut?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht+1,0,0,At,mt,lt.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht+1,Ht,At,mt,lt.image[j])}}}m(y)&&f(s.TEXTURE_CUBE_MAP),X.__version=Z.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ft(E,y,z,K,Z,X){const yt=a.convert(z.format,z.colorSpace),ot=a.convert(z.type),ut=b(z.internalFormat,yt,ot,z.colorSpace),Vt=n.get(y),tt=n.get(z);if(tt.__renderTarget=y,!Vt.__hasExternalTextures){const pt=Math.max(1,y.width>>X),Tt=Math.max(1,y.height>>X);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,ut,pt,Tt,y.depth,0,yt,ot,null):e.texImage2D(Z,X,ut,pt,Tt,0,yt,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),Gt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,Z,tt.__webglTexture,0,zt(y)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,Z,tt.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function it(E,y,z){if(s.bindRenderbuffer(s.RENDERBUFFER,E),y.depthBuffer){const K=y.depthTexture,Z=K&&K.isDepthTexture?K.type:null,X=_(y.stencilBuffer,Z),yt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=zt(y);Gt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,X,y.width,y.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,X,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,X,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,E)}else{const K=y.textures;for(let Z=0;Z<K.length;Z++){const X=K[Z],yt=a.convert(X.format,X.colorSpace),ot=a.convert(X.type),ut=b(X.internalFormat,yt,ot,X.colorSpace),Vt=zt(y);z&&Gt(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,ut,y.width,y.height):Gt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Vt,ut,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ut,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function bt(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);const Z=K.__webglTexture,X=zt(y);if(y.depthTexture.format===ki)Gt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(y.depthTexture.format===Vi)Gt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Rt(E){const y=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){const K=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=K}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");bt(y.__webglFramebuffer,E)}else if(z){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=s.createRenderbuffer(),it(y.__webglDepthbuffer[K],E,!1);else{const Z=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,X)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),it(y.__webglDepthbuffer,E,!1);else{const K=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Z)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(E,y,z){const K=n.get(E);y!==void 0&&ft(K.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Rt(E)}function jt(E){const y=E.texture,z=n.get(E),K=n.get(y);E.addEventListener("dispose",A);const Z=E.textures,X=E.isWebGLCubeRenderTarget===!0,yt=Z.length>1;if(yt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=y.version,r.memory.textures++),X){z.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[ot]=[];for(let ut=0;ut<y.mipmaps.length;ut++)z.__webglFramebuffer[ot][ut]=s.createFramebuffer()}else z.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let ot=0;ot<y.mipmaps.length;ot++)z.__webglFramebuffer[ot]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(yt)for(let ot=0,ut=Z.length;ot<ut;ot++){const Vt=n.get(Z[ot]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=s.createTexture(),r.memory.textures++)}if(E.samples>0&&Gt(E)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ot=0;ot<Z.length;ot++){const ut=Z[ot];z.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ot]);const Vt=a.convert(ut.format,ut.colorSpace),tt=a.convert(ut.type),pt=b(ut.internalFormat,Vt,tt,ut.colorSpace,E.isXRRenderTarget===!0),Tt=zt(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,pt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,z.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),it(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),dt(s.TEXTURE_CUBE_MAP,y);for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0)for(let ut=0;ut<y.mipmaps.length;ut++)ft(z.__webglFramebuffer[ot][ut],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ut);else ft(z.__webglFramebuffer[ot],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(y)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ot=0,ut=Z.length;ot<ut;ot++){const Vt=Z[ot],tt=n.get(Vt);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),dt(s.TEXTURE_2D,Vt),ft(z.__webglFramebuffer,E,Vt,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,0),m(Vt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ot=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,K.__webglTexture),dt(ot,y),y.mipmaps&&y.mipmaps.length>0)for(let ut=0;ut<y.mipmaps.length;ut++)ft(z.__webglFramebuffer[ut],E,y,s.COLOR_ATTACHMENT0,ot,ut);else ft(z.__webglFramebuffer,E,y,s.COLOR_ATTACHMENT0,ot,0);m(y)&&f(ot),e.unbindTexture()}E.depthBuffer&&Rt(E)}function Ct(E){const y=E.textures;for(let z=0,K=y.length;z<K;z++){const Z=y[z];if(m(Z)){const X=S(E),yt=n.get(Z).__webglTexture;e.bindTexture(X,yt),f(X),e.unbindTexture()}}}const Jt=[],N=[];function me(E){if(E.samples>0){if(Gt(E)===!1){const y=E.textures,z=E.width,K=E.height;let Z=s.COLOR_BUFFER_BIT;const X=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(E),ot=y.length>1;if(ot)for(let ut=0;ut<y.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ut=0;ut<y.length;ut++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ut]);const Vt=n.get(y[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Vt,0)}s.blitFramebuffer(0,0,z,K,0,0,z,K,Z,s.NEAREST),l===!0&&(Jt.length=0,N.length=0,Jt.push(s.COLOR_ATTACHMENT0+ut),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Jt.push(X),N.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Jt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let ut=0;ut<y.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ut]);const Vt=n.get(y[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,Vt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function zt(E){return Math.min(i.maxSamples,E.samples)}function Gt(E){const y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function wt(E){const y=r.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function ee(E,y){const z=E.colorSpace,K=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Xi&&z!==Dn&&(Wt.getTransfer(z)===Zt?(K!==en||Z!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function St(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=Y,this.setTextureCube=O,this.rebindTextures=kt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Gt}function Ag(s,t){function e(n,i=Dn){let a;const r=Wt.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===Uo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===No)return s.UNSIGNED_SHORT_5_5_5_1;if(n===qc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return s.BYTE;if(n===$c)return s.SHORT;if(n===gs)return s.UNSIGNED_SHORT;if(n===Lo)return s.INT;if(n===ri)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===xs)return s.HALF_FLOAT;if(n===Xc)return s.ALPHA;if(n===Yc)return s.RGB;if(n===en)return s.RGBA;if(n===Kc)return s.LUMINANCE;if(n===jc)return s.LUMINANCE_ALPHA;if(n===ki)return s.DEPTH_COMPONENT;if(n===Vi)return s.DEPTH_STENCIL;if(n===Zc)return s.RED;if(n===ko)return s.RED_INTEGER;if(n===Jc)return s.RG;if(n===Fo)return s.RG_INTEGER;if(n===Oo)return s.RGBA_INTEGER;if(n===ra||n===oa||n===la||n===ca)if(r===Zt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ra)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ra)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hr||n===Vr||n===Wr||n===$r)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Hr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$r)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qr||n===Xr||n===Yr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===qr||n===Xr)return r===Zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Yr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kr||n===jr||n===Zr||n===Jr||n===Qr||n===to||n===eo||n===no||n===io||n===so||n===ao||n===ro||n===oo||n===lo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Kr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qr)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===to)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eo)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===no)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===io)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===so)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ao)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oo)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return r===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===co||n===ho)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===ha)return r===Zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===co)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ho)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===uo||n===fo||n===po)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===ha)return a.COMPRESSED_RED_RGTC1_EXT;if(n===uo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===po)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Rg extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Fe extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cg={type:"move"};class or{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`;class Dg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ce,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Bn({vertexShader:Pg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xt(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lg extends Yi{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null;const v=new Dg,m=e.getContextAttributes();let f=null,S=null;const b=[],_=[],P=new Ft;let C=null;const A=new We;A.viewport=new oe;const I=new We;I.viewport=new oe;const w=[A,I],M=new Rg;let T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=b[q];return et===void 0&&(et=new or,b[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=b[q];return et===void 0&&(et=new or,b[q]=et),et.getGripSpace()},this.getHand=function(q){let et=b[q];return et===void 0&&(et=new or,b[q]=et),et.getHandSpace()};function L(q){const et=_.indexOf(q.inputSource);if(et===-1)return;const ft=b[et];ft!==void 0&&(ft.update(q.inputSource,q.frame,c||r),ft.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",W);for(let q=0;q<b.length;q++){const et=_[q];et!==null&&(_[q]=null,b[q].disconnect(et))}T=null,D=null,v.reset(),t.setRenderTarget(f),p=null,u=null,d=null,i=null,S=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",B),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new oi(p.framebufferWidth,p.framebufferHeight,{format:en,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,ft=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Vi:ki,ft=m.stencil?Hi:ri);const bt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:a};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(bt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new oi(u.textureWidth,u.textureHeight,{format:en,type:Sn,depthTexture:new ph(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Bt.setContext(i),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(q){for(let et=0;et<q.removed.length;et++){const ft=q.removed[et],it=_.indexOf(ft);it>=0&&(_[it]=null,b[it].disconnect(ft))}for(let et=0;et<q.added.length;et++){const ft=q.added[et];let it=_.indexOf(ft);if(it===-1){for(let Rt=0;Rt<b.length;Rt++)if(Rt>=_.length){_.push(ft),it=Rt;break}else if(_[Rt]===null){_[Rt]=ft,it=Rt;break}if(it===-1)break}const bt=b[it];bt&&bt.connect(ft)}}const V=new R,Y=new R;function O(q,et,ft){V.setFromMatrixPosition(et.matrixWorld),Y.setFromMatrixPosition(ft.matrixWorld);const it=V.distanceTo(Y),bt=et.projectionMatrix.elements,Rt=ft.projectionMatrix.elements,kt=bt[14]/(bt[10]-1),jt=bt[14]/(bt[10]+1),Ct=(bt[9]+1)/bt[5],Jt=(bt[9]-1)/bt[5],N=(bt[8]-1)/bt[0],me=(Rt[8]+1)/Rt[0],zt=kt*N,Gt=kt*me,wt=it/(-N+me),ee=wt*-N;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ee),q.translateZ(wt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),bt[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const St=kt+wt,E=jt+wt,y=zt-ee,z=Gt+(it-ee),K=Ct*jt/E*St,Z=Jt*jt/E*St;q.projectionMatrix.makePerspective(y,z,K,Z,St,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function J(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let et=q.near,ft=q.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(ft=v.depthFar)),M.near=I.near=A.near=et,M.far=I.far=A.far=ft,(T!==M.near||D!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,D=M.far),A.layers.mask=q.layers.mask|2,I.layers.mask=q.layers.mask|4,M.layers.mask=A.layers.mask|I.layers.mask;const it=q.parent,bt=M.cameras;J(M,it);for(let Rt=0;Rt<bt.length;Rt++)J(bt[Rt],it);bt.length===2?O(M,A,I):M.projectionMatrix.copy(A.projectionMatrix),Q(q,M,it)};function Q(q,et,ft){ft===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(ft.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=vs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let at=null;function dt(q,et){if(h=et.getViewerPose(c||r),g=et,h!==null){const ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let it=!1;ft.length!==M.cameras.length&&(M.cameras.length=0,it=!0);for(let Rt=0;Rt<ft.length;Rt++){const kt=ft[Rt];let jt=null;if(p!==null)jt=p.getViewport(kt);else{const Jt=d.getViewSubImage(u,kt);jt=Jt.viewport,Rt===0&&(t.setRenderTargetTextures(S,Jt.colorTexture,u.ignoreDepthValues?void 0:Jt.depthStencilTexture),t.setRenderTarget(S))}let Ct=w[Rt];Ct===void 0&&(Ct=new We,Ct.layers.enable(Rt),Ct.viewport=new oe,w[Rt]=Ct),Ct.matrix.fromArray(kt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(kt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(jt.x,jt.y,jt.width,jt.height),Rt===0&&(M.matrix.copy(Ct.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),it===!0&&M.cameras.push(Ct)}const bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")){const Rt=d.getDepthInformation(ft[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,i.renderState)}}for(let ft=0;ft<b.length;ft++){const it=_[ft],bt=b[ft];it!==null&&bt!==void 0&&bt.update(it,et,c||r)}at&&at(q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const Bt=new uh;Bt.setAnimationLoop(dt),this.setAnimationLoop=function(q){at=q},this.dispose=function(){}}}const Yn=new Le,Ug=new se;function Ng(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ch(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,S,b,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),d(m,f)):f.isMeshPhongMaterial?(a(m,f),h(m,f)):f.isMeshStandardMaterial?(a(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(a(m,f),g(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),v(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,S,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===De&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===De&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const S=t.get(f),b=S.envMap,_=S.envMapRotation;b&&(m.envMap.value=b,Yn.copy(_),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),m.envMapRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(Yn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===De&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const S=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function kg(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,b){const _=b.program;n.uniformBlockBinding(S,_)}function c(S,b){let _=i[S.id];_===void 0&&(g(S),_=h(S),i[S.id]=_,S.addEventListener("dispose",m));const P=b.program;n.updateUBOMapping(S,P);const C=t.render.frame;a[S.id]!==C&&(u(S),a[S.id]=C)}function h(S){const b=d();S.__bindingPointIndex=b;const _=s.createBuffer(),P=S.__size,C=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,P,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,_),_}function d(){for(let S=0;S<o;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const b=i[S.id],_=S.uniforms,P=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let C=0,A=_.length;C<A;C++){const I=Array.isArray(_[C])?_[C]:[_[C]];for(let w=0,M=I.length;w<M;w++){const T=I[w];if(p(T,C,w,P)===!0){const D=T.__offset,L=Array.isArray(T.value)?T.value:[T.value];let B=0;for(let W=0;W<L.length;W++){const V=L[W],Y=v(V);typeof V=="number"||typeof V=="boolean"?(T.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,D+B,T.__data)):V.isMatrix3?(T.__data[0]=V.elements[0],T.__data[1]=V.elements[1],T.__data[2]=V.elements[2],T.__data[3]=0,T.__data[4]=V.elements[3],T.__data[5]=V.elements[4],T.__data[6]=V.elements[5],T.__data[7]=0,T.__data[8]=V.elements[6],T.__data[9]=V.elements[7],T.__data[10]=V.elements[8],T.__data[11]=0):(V.toArray(T.__data,B),B+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(S,b,_,P){const C=S.value,A=b+"_"+_;if(P[A]===void 0)return typeof C=="number"||typeof C=="boolean"?P[A]=C:P[A]=C.clone(),!0;{const I=P[A];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return P[A]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(S){const b=S.uniforms;let _=0;const P=16;for(let A=0,I=b.length;A<I;A++){const w=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,T=w.length;M<T;M++){const D=w[M],L=Array.isArray(D.value)?D.value:[D.value];for(let B=0,W=L.length;B<W;B++){const V=L[B],Y=v(V),O=_%P,J=O%Y.boundary,Q=O+J;_+=J,Q!==0&&P-Q<Y.storage&&(_+=P-Q),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Y.storage}}}const C=_%P;return C>0&&(_+=P-C),S.__size=_,S.__cache={},this}function v(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){const b=S.target;b.removeEventListener("dispose",m);const _=r.indexOf(b.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete a[b.id]}function f(){for(const S in i)s.deleteBuffer(i[S]);r=[],i={},a={}}return{bind:l,update:c,dispose:f}}class Fg{constructor(t={}){const{canvas:e=wu(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const S=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=kn,this.toneMappingExposure=1;const _=this;let P=!1,C=0,A=0,I=null,w=-1,M=null;const T=new oe,D=new oe;let L=null;const B=new Et(0);let W=0,V=e.width,Y=e.height,O=1,J=null,Q=null;const at=new oe(0,0,V,Y),dt=new oe(0,0,V,Y);let Bt=!1;const q=new Go;let et=!1,ft=!1;const it=new se,bt=new se,Rt=new R,kt=new oe,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function Jt(){return I===null?O:1}let N=n;function me(x,k){return e.getContext(x,k)}try{const x={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Io}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",lt,!1),N===null){const k="webgl2";if(N=me(k,x),N===null)throw me(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let zt,Gt,wt,ee,St,E,y,z,K,Z,X,yt,ot,ut,Vt,tt,pt,Tt,At,mt,Ht,Ut,Qt,U;function rt(){zt=new Hm(N),zt.init(),Ut=new Ag(N,zt),Gt=new km(N,zt,t,Ut),wt=new wg(N,zt),Gt.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),ee=new $m(N),St=new cg,E=new Eg(N,zt,wt,St,Gt,Ut,ee),y=new Om(_),z=new Gm(_),K=new Zu(N),Qt=new Um(N,K),Z=new Vm(N,K,ee,Qt),X=new Xm(N,Z,K,ee),At=new qm(N,Gt,E),tt=new Fm(St),yt=new lg(_,y,z,zt,Gt,Qt,tt),ot=new Ng(_,St),ut=new dg,Vt=new vg(zt),Tt=new Lm(_,y,z,wt,X,p,l),pt=new Sg(_,X,Gt),U=new kg(N,ee,Gt,wt),mt=new Nm(N,zt,ee),Ht=new Wm(N,zt,ee),ee.programs=yt.programs,_.capabilities=Gt,_.extensions=zt,_.properties=St,_.renderLists=ut,_.shadowMap=pt,_.state=wt,_.info=ee}rt();const $=new Lg(_,N);this.xr=$,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const x=zt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=zt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(x){x!==void 0&&(O=x,this.setSize(V,Y,!1))},this.getSize=function(x){return x.set(V,Y)},this.setSize=function(x,k,G=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=x,Y=k,e.width=Math.floor(x*O),e.height=Math.floor(k*O),G===!0&&(e.style.width=x+"px",e.style.height=k+"px"),this.setViewport(0,0,x,k)},this.getDrawingBufferSize=function(x){return x.set(V*O,Y*O).floor()},this.setDrawingBufferSize=function(x,k,G){V=x,Y=k,O=G,e.width=Math.floor(x*G),e.height=Math.floor(k*G),this.setViewport(0,0,x,k)},this.getCurrentViewport=function(x){return x.copy(T)},this.getViewport=function(x){return x.copy(at)},this.setViewport=function(x,k,G,H){x.isVector4?at.set(x.x,x.y,x.z,x.w):at.set(x,k,G,H),wt.viewport(T.copy(at).multiplyScalar(O).round())},this.getScissor=function(x){return x.copy(dt)},this.setScissor=function(x,k,G,H){x.isVector4?dt.set(x.x,x.y,x.z,x.w):dt.set(x,k,G,H),wt.scissor(D.copy(dt).multiplyScalar(O).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(x){wt.setScissorTest(Bt=x)},this.setOpaqueSort=function(x){J=x},this.setTransparentSort=function(x){Q=x},this.getClearColor=function(x){return x.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(x=!0,k=!0,G=!0){let H=0;if(x){let F=!1;if(I!==null){const nt=I.texture.format;F=nt===Oo||nt===Fo||nt===ko}if(F){const nt=I.texture.type,ct=nt===Sn||nt===ri||nt===gs||nt===Hi||nt===Uo||nt===No,gt=Tt.getClearColor(),vt=Tt.getClearAlpha(),Pt=gt.r,Dt=gt.g,_t=gt.b;ct?(g[0]=Pt,g[1]=Dt,g[2]=_t,g[3]=vt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Pt,v[1]=Dt,v[2]=_t,v[3]=vt,N.clearBufferiv(N.COLOR,0,v))}else H|=N.COLOR_BUFFER_BIT}k&&(H|=N.DEPTH_BUFFER_BIT),G&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ut.dispose(),Vt.dispose(),St.dispose(),y.dispose(),z.dispose(),X.dispose(),Qt.dispose(),U.dispose(),yt.dispose(),$.dispose(),$.removeEventListener("sessionstart",nl),$.removeEventListener("sessionend",il),Hn.stop()};function j(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const x=ee.autoReset,k=pt.enabled,G=pt.autoUpdate,H=pt.needsUpdate,F=pt.type;rt(),ee.autoReset=x,pt.enabled=k,pt.autoUpdate=G,pt.needsUpdate=H,pt.type=F}function lt(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function It(x){const k=x.target;k.removeEventListener("dispose",It),ae(k)}function ae(x){ve(x),St.remove(x)}function ve(x){const k=St.get(x).programs;k!==void 0&&(k.forEach(function(G){yt.releaseProgram(G)}),x.isShaderMaterial&&yt.releaseShaderCache(x))}this.renderBufferDirect=function(x,k,G,H,F,nt){k===null&&(k=jt);const ct=F.isMesh&&F.matrixWorld.determinant()<0,gt=_d(x,k,G,H,F);wt.setMaterial(H,ct);let vt=G.index,Pt=1;if(H.wireframe===!0){if(vt=Z.getWireframeAttribute(G),vt===void 0)return;Pt=2}const Dt=G.drawRange,_t=G.attributes.position;let $t=Dt.start*Pt,te=(Dt.start+Dt.count)*Pt;nt!==null&&($t=Math.max($t,nt.start*Pt),te=Math.min(te,(nt.start+nt.count)*Pt)),vt!==null?($t=Math.max($t,0),te=Math.min(te,vt.count)):_t!=null&&($t=Math.max($t,0),te=Math.min(te,_t.count));const ne=te-$t;if(ne<0||ne===1/0)return;Qt.setup(F,H,gt,G,vt);let Pe,qt=mt;if(vt!==null&&(Pe=K.get(vt),qt=Ht,qt.setIndex(Pe)),F.isMesh)H.wireframe===!0?(wt.setLineWidth(H.wireframeLinewidth*Jt()),qt.setMode(N.LINES)):qt.setMode(N.TRIANGLES);else if(F.isLine){let Mt=H.linewidth;Mt===void 0&&(Mt=1),wt.setLineWidth(Mt*Jt()),F.isLineSegments?qt.setMode(N.LINES):F.isLineLoop?qt.setMode(N.LINE_LOOP):qt.setMode(N.LINE_STRIP)}else F.isPoints?qt.setMode(N.POINTS):F.isSprite&&qt.setMode(N.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)qt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))qt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Mt=F._multiDrawStarts,hn=F._multiDrawCounts,Xt=F._multiDrawCount,Ye=vt?K.get(vt).bytesPerElement:1,li=St.get(H).currentProgram.getUniforms();for(let Ue=0;Ue<Xt;Ue++)li.setValue(N,"_gl_DrawID",Ue),qt.render(Mt[Ue]/Ye,hn[Ue])}else if(F.isInstancedMesh)qt.renderInstances($t,ne,F.count);else if(G.isInstancedBufferGeometry){const Mt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,hn=Math.min(G.instanceCount,Mt);qt.renderInstances($t,ne,hn)}else qt.render($t,ne)};function Yt(x,k,G){x.transparent===!0&&x.side===rn&&x.forceSinglePass===!1?(x.side=De,x.needsUpdate=!0,As(x,k,G),x.side=On,x.needsUpdate=!0,As(x,k,G),x.side=rn):As(x,k,G)}this.compile=function(x,k,G=null){G===null&&(G=x),f=Vt.get(G),f.init(k),b.push(f),G.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),x!==G&&x.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();const H=new Set;return x.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const nt=F.material;if(nt)if(Array.isArray(nt))for(let ct=0;ct<nt.length;ct++){const gt=nt[ct];Yt(gt,G,F),H.add(gt)}else Yt(nt,G,F),H.add(nt)}),b.pop(),f=null,H},this.compileAsync=function(x,k,G=null){const H=this.compile(x,k,G);return new Promise(F=>{function nt(){if(H.forEach(function(ct){St.get(ct).currentProgram.isReady()&&H.delete(ct)}),H.size===0){F(x);return}setTimeout(nt,10)}zt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Xe=null;function cn(x){Xe&&Xe(x)}function nl(){Hn.stop()}function il(){Hn.start()}const Hn=new uh;Hn.setAnimationLoop(cn),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(x){Xe=x,$.setAnimationLoop(x),x===null?Hn.stop():Hn.start()},$.addEventListener("sessionstart",nl),$.addEventListener("sessionend",il),this.render=function(x,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(k),k=$.getCamera()),x.isScene===!0&&x.onBeforeRender(_,x,k,I),f=Vt.get(x,b.length),f.init(k),b.push(f),bt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),q.setFromProjectionMatrix(bt),ft=this.localClippingEnabled,et=tt.init(this.clippingPlanes,ft),m=ut.get(x,S.length),m.init(),S.push(m),$.enabled===!0&&$.isPresenting===!0){const nt=_.xr.getDepthSensingMesh();nt!==null&&La(nt,k,-1/0,_.sortObjects)}La(x,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(J,Q),Ct=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ct&&Tt.addToRenderList(m,x),this.info.render.frame++,et===!0&&tt.beginShadows();const G=f.state.shadowsArray;pt.render(G,x,k),et===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,F=m.transmissive;if(f.setupLights(),k.isArrayCamera){const nt=k.cameras;if(F.length>0)for(let ct=0,gt=nt.length;ct<gt;ct++){const vt=nt[ct];al(H,F,x,vt)}Ct&&Tt.render(x);for(let ct=0,gt=nt.length;ct<gt;ct++){const vt=nt[ct];sl(m,x,vt,vt.viewport)}}else F.length>0&&al(H,F,x,k),Ct&&Tt.render(x),sl(m,x,k);I!==null&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),x.isScene===!0&&x.onAfterRender(_,x,k),Qt.resetDefaultState(),w=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],et===!0&&tt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function La(x,k,G,H){if(x.visible===!1)return;if(x.layers.test(k.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(k);else if(x.isLight)f.pushLight(x),x.castShadow&&f.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||q.intersectsSprite(x)){H&&kt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(bt);const ct=X.update(x),gt=x.material;gt.visible&&m.push(x,ct,gt,G,kt.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||q.intersectsObject(x))){const ct=X.update(x),gt=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),kt.copy(x.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),kt.copy(ct.boundingSphere.center)),kt.applyMatrix4(x.matrixWorld).applyMatrix4(bt)),Array.isArray(gt)){const vt=ct.groups;for(let Pt=0,Dt=vt.length;Pt<Dt;Pt++){const _t=vt[Pt],$t=gt[_t.materialIndex];$t&&$t.visible&&m.push(x,ct,$t,G,kt.z,_t)}}else gt.visible&&m.push(x,ct,gt,G,kt.z,null)}}const nt=x.children;for(let ct=0,gt=nt.length;ct<gt;ct++)La(nt[ct],k,G,H)}function sl(x,k,G,H){const F=x.opaque,nt=x.transmissive,ct=x.transparent;f.setupLightsView(G),et===!0&&tt.setGlobalState(_.clippingPlanes,G),H&&wt.viewport(T.copy(H)),F.length>0&&Es(F,k,G),nt.length>0&&Es(nt,k,G),ct.length>0&&Es(ct,k,G),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function al(x,k,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new oi(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?xs:Sn,minFilter:si,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));const nt=f.state.transmissionRenderTarget[H.id],ct=H.viewport||T;nt.setSize(ct.z,ct.w);const gt=_.getRenderTarget();_.setRenderTarget(nt),_.getClearColor(B),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),Ct&&Tt.render(G);const vt=_.toneMapping;_.toneMapping=kn;const Pt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),et===!0&&tt.setGlobalState(_.clippingPlanes,H),Es(x,G,H),E.updateMultisampleRenderTarget(nt),E.updateRenderTargetMipmap(nt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let _t=0,$t=k.length;_t<$t;_t++){const te=k[_t],ne=te.object,Pe=te.geometry,qt=te.material,Mt=te.group;if(qt.side===rn&&ne.layers.test(H.layers)){const hn=qt.side;qt.side=De,qt.needsUpdate=!0,rl(ne,G,H,Pe,qt,Mt),qt.side=hn,qt.needsUpdate=!0,Dt=!0}}Dt===!0&&(E.updateMultisampleRenderTarget(nt),E.updateRenderTargetMipmap(nt))}_.setRenderTarget(gt),_.setClearColor(B,W),Pt!==void 0&&(H.viewport=Pt),_.toneMapping=vt}function Es(x,k,G){const H=k.isScene===!0?k.overrideMaterial:null;for(let F=0,nt=x.length;F<nt;F++){const ct=x[F],gt=ct.object,vt=ct.geometry,Pt=H===null?ct.material:H,Dt=ct.group;gt.layers.test(G.layers)&&rl(gt,k,G,vt,Pt,Dt)}}function rl(x,k,G,H,F,nt){x.onBeforeRender(_,k,G,H,F,nt),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),F.onBeforeRender(_,k,G,H,x,nt),F.transparent===!0&&F.side===rn&&F.forceSinglePass===!1?(F.side=De,F.needsUpdate=!0,_.renderBufferDirect(G,k,H,F,x,nt),F.side=On,F.needsUpdate=!0,_.renderBufferDirect(G,k,H,F,x,nt),F.side=rn):_.renderBufferDirect(G,k,H,F,x,nt),x.onAfterRender(_,k,G,H,F,nt)}function As(x,k,G){k.isScene!==!0&&(k=jt);const H=St.get(x),F=f.state.lights,nt=f.state.shadowsArray,ct=F.state.version,gt=yt.getParameters(x,F.state,nt,k,G),vt=yt.getProgramCacheKey(gt);let Pt=H.programs;H.environment=x.isMeshStandardMaterial?k.environment:null,H.fog=k.fog,H.envMap=(x.isMeshStandardMaterial?z:y).get(x.envMap||H.environment),H.envMapRotation=H.environment!==null&&x.envMap===null?k.environmentRotation:x.envMapRotation,Pt===void 0&&(x.addEventListener("dispose",It),Pt=new Map,H.programs=Pt);let Dt=Pt.get(vt);if(Dt!==void 0){if(H.currentProgram===Dt&&H.lightsStateVersion===ct)return ll(x,gt),Dt}else gt.uniforms=yt.getUniforms(x),x.onBeforeCompile(gt,_),Dt=yt.acquireProgram(gt,vt),Pt.set(vt,Dt),H.uniforms=gt.uniforms;const _t=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(_t.clippingPlanes=tt.uniform),ll(x,gt),H.needsLights=Md(x),H.lightsStateVersion=ct,H.needsLights&&(_t.ambientLightColor.value=F.state.ambient,_t.lightProbe.value=F.state.probe,_t.directionalLights.value=F.state.directional,_t.directionalLightShadows.value=F.state.directionalShadow,_t.spotLights.value=F.state.spot,_t.spotLightShadows.value=F.state.spotShadow,_t.rectAreaLights.value=F.state.rectArea,_t.ltc_1.value=F.state.rectAreaLTC1,_t.ltc_2.value=F.state.rectAreaLTC2,_t.pointLights.value=F.state.point,_t.pointLightShadows.value=F.state.pointShadow,_t.hemisphereLights.value=F.state.hemi,_t.directionalShadowMap.value=F.state.directionalShadowMap,_t.directionalShadowMatrix.value=F.state.directionalShadowMatrix,_t.spotShadowMap.value=F.state.spotShadowMap,_t.spotLightMatrix.value=F.state.spotLightMatrix,_t.spotLightMap.value=F.state.spotLightMap,_t.pointShadowMap.value=F.state.pointShadowMap,_t.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Dt,H.uniformsList=null,Dt}function ol(x){if(x.uniformsList===null){const k=x.currentProgram.getUniforms();x.uniformsList=da.seqWithValue(k.seq,x.uniforms)}return x.uniformsList}function ll(x,k){const G=St.get(x);G.outputColorSpace=k.outputColorSpace,G.batching=k.batching,G.batchingColor=k.batchingColor,G.instancing=k.instancing,G.instancingColor=k.instancingColor,G.instancingMorph=k.instancingMorph,G.skinning=k.skinning,G.morphTargets=k.morphTargets,G.morphNormals=k.morphNormals,G.morphColors=k.morphColors,G.morphTargetsCount=k.morphTargetsCount,G.numClippingPlanes=k.numClippingPlanes,G.numIntersection=k.numClipIntersection,G.vertexAlphas=k.vertexAlphas,G.vertexTangents=k.vertexTangents,G.toneMapping=k.toneMapping}function _d(x,k,G,H,F){k.isScene!==!0&&(k=jt),E.resetTextureUnits();const nt=k.fog,ct=H.isMeshStandardMaterial?k.environment:null,gt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Xi,vt=(H.isMeshStandardMaterial?z:y).get(H.envMap||ct),Pt=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Dt=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),_t=!!G.morphAttributes.position,$t=!!G.morphAttributes.normal,te=!!G.morphAttributes.color;let ne=kn;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ne=_.toneMapping);const Pe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,qt=Pe!==void 0?Pe.length:0,Mt=St.get(H),hn=f.state.lights;if(et===!0&&(ft===!0||x!==M)){const Ge=x===M&&H.id===w;tt.setState(H,x,Ge)}let Xt=!1;H.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==hn.state.version||Mt.outputColorSpace!==gt||F.isBatchedMesh&&Mt.batching===!1||!F.isBatchedMesh&&Mt.batching===!0||F.isBatchedMesh&&Mt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Mt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Mt.instancing===!1||!F.isInstancedMesh&&Mt.instancing===!0||F.isSkinnedMesh&&Mt.skinning===!1||!F.isSkinnedMesh&&Mt.skinning===!0||F.isInstancedMesh&&Mt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Mt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Mt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Mt.instancingMorph===!1&&F.morphTexture!==null||Mt.envMap!==vt||H.fog===!0&&Mt.fog!==nt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==tt.numPlanes||Mt.numIntersection!==tt.numIntersection)||Mt.vertexAlphas!==Pt||Mt.vertexTangents!==Dt||Mt.morphTargets!==_t||Mt.morphNormals!==$t||Mt.morphColors!==te||Mt.toneMapping!==ne||Mt.morphTargetsCount!==qt)&&(Xt=!0):(Xt=!0,Mt.__version=H.version);let Ye=Mt.currentProgram;Xt===!0&&(Ye=As(H,k,F));let li=!1,Ue=!1,ji=!1;const ie=Ye.getUniforms(),sn=Mt.uniforms;if(wt.useProgram(Ye.program)&&(li=!0,Ue=!0,ji=!0),H.id!==w&&(w=H.id,Ue=!0),li||M!==x){wt.buffers.depth.getReversed()?(it.copy(x.projectionMatrix),Eu(it),Au(it),ie.setValue(N,"projectionMatrix",it)):ie.setValue(N,"projectionMatrix",x.projectionMatrix),ie.setValue(N,"viewMatrix",x.matrixWorldInverse);const bn=ie.map.cameraPosition;bn!==void 0&&bn.setValue(N,Rt.setFromMatrixPosition(x.matrixWorld)),Gt.logarithmicDepthBuffer&&ie.setValue(N,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ie.setValue(N,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,Ue=!0,ji=!0)}if(F.isSkinnedMesh){ie.setOptional(N,F,"bindMatrix"),ie.setOptional(N,F,"bindMatrixInverse");const Ge=F.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ie.setValue(N,"boneTexture",Ge.boneTexture,E))}F.isBatchedMesh&&(ie.setOptional(N,F,"batchingTexture"),ie.setValue(N,"batchingTexture",F._matricesTexture,E),ie.setOptional(N,F,"batchingIdTexture"),ie.setValue(N,"batchingIdTexture",F._indirectTexture,E),ie.setOptional(N,F,"batchingColorTexture"),F._colorsTexture!==null&&ie.setValue(N,"batchingColorTexture",F._colorsTexture,E));const Zi=G.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&At.update(F,G,Ye),(Ue||Mt.receiveShadow!==F.receiveShadow)&&(Mt.receiveShadow=F.receiveShadow,ie.setValue(N,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(sn.envMap.value=vt,sn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&k.environment!==null&&(sn.envMapIntensity.value=k.environmentIntensity),Ue&&(ie.setValue(N,"toneMappingExposure",_.toneMappingExposure),Mt.needsLights&&yd(sn,ji),nt&&H.fog===!0&&ot.refreshFogUniforms(sn,nt),ot.refreshMaterialUniforms(sn,H,O,Y,f.state.transmissionRenderTarget[x.id]),da.upload(N,ol(Mt),sn,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(da.upload(N,ol(Mt),sn,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ie.setValue(N,"center",F.center),ie.setValue(N,"modelViewMatrix",F.modelViewMatrix),ie.setValue(N,"normalMatrix",F.normalMatrix),ie.setValue(N,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Ge=H.uniformsGroups;for(let bn=0,wn=Ge.length;bn<wn;bn++){const cl=Ge[bn];U.update(cl,Ye),U.bind(cl,Ye)}}return Ye}function yd(x,k){x.ambientLightColor.needsUpdate=k,x.lightProbe.needsUpdate=k,x.directionalLights.needsUpdate=k,x.directionalLightShadows.needsUpdate=k,x.pointLights.needsUpdate=k,x.pointLightShadows.needsUpdate=k,x.spotLights.needsUpdate=k,x.spotLightShadows.needsUpdate=k,x.rectAreaLights.needsUpdate=k,x.hemisphereLights.needsUpdate=k}function Md(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(x,k,G){St.get(x.texture).__webglTexture=k,St.get(x.depthTexture).__webglTexture=G;const H=St.get(x);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,k){const G=St.get(x);G.__webglFramebuffer=k,G.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(x,k=0,G=0){I=x,C=k,A=G;let H=!0,F=null,nt=!1,ct=!1;if(x){const vt=St.get(x);if(vt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(N.FRAMEBUFFER,null),H=!1;else if(vt.__webglFramebuffer===void 0)E.setupRenderTarget(x);else if(vt.__hasExternalTextures)E.rebindTextures(x,St.get(x.texture).__webglTexture,St.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const _t=x.depthTexture;if(vt.__boundDepthTexture!==_t){if(_t!==null&&St.has(_t)&&(x.width!==_t.image.width||x.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(x)}}const Pt=x.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ct=!0);const Dt=St.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Dt[k])?F=Dt[k][G]:F=Dt[k],nt=!0):x.samples>0&&E.useMultisampledRTT(x)===!1?F=St.get(x).__webglMultisampledFramebuffer:Array.isArray(Dt)?F=Dt[G]:F=Dt,T.copy(x.viewport),D.copy(x.scissor),L=x.scissorTest}else T.copy(at).multiplyScalar(O).floor(),D.copy(dt).multiplyScalar(O).floor(),L=Bt;if(wt.bindFramebuffer(N.FRAMEBUFFER,F)&&H&&wt.drawBuffers(x,F),wt.viewport(T),wt.scissor(D),wt.setScissorTest(L),nt){const vt=St.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,vt.__webglTexture,G)}else if(ct){const vt=St.get(x.texture),Pt=k||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.__webglTexture,G||0,Pt)}w=-1},this.readRenderTargetPixels=function(x,k,G,H,F,nt,ct){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=St.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){wt.bindFramebuffer(N.FRAMEBUFFER,gt);try{const vt=x.texture,Pt=vt.format,Dt=vt.type;if(!Gt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=x.width-H&&G>=0&&G<=x.height-F&&N.readPixels(k,G,H,F,Ut.convert(Pt),Ut.convert(Dt),nt)}finally{const vt=I!==null?St.get(I).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(x,k,G,H,F,nt,ct){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=St.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){const vt=x.texture,Pt=vt.format,Dt=vt.type;if(!Gt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=x.width-H&&G>=0&&G<=x.height-F){wt.bindFramebuffer(N.FRAMEBUFFER,gt);const _t=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.bufferData(N.PIXEL_PACK_BUFFER,nt.byteLength,N.STREAM_READ),N.readPixels(k,G,H,F,Ut.convert(Pt),Ut.convert(Dt),0);const $t=I!==null?St.get(I).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,$t);const te=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Tu(N,te,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,nt),N.deleteBuffer(_t),N.deleteSync(te),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,k=null,G=0){x.isTexture!==!0&&(ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,x=arguments[1]);const H=Math.pow(2,-G),F=Math.floor(x.image.width*H),nt=Math.floor(x.image.height*H),ct=k!==null?k.x:0,gt=k!==null?k.y:0;E.setTexture2D(x,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,ct,gt,F,nt),wt.unbindTexture()},this.copyTextureToTexture=function(x,k,G=null,H=null,F=0){x.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,x=arguments[1],k=arguments[2],F=arguments[3]||0,G=null);let nt,ct,gt,vt,Pt,Dt,_t,$t,te;const ne=x.isCompressedTexture?x.mipmaps[F]:x.image;G!==null?(nt=G.max.x-G.min.x,ct=G.max.y-G.min.y,gt=G.isBox3?G.max.z-G.min.z:1,vt=G.min.x,Pt=G.min.y,Dt=G.isBox3?G.min.z:0):(nt=ne.width,ct=ne.height,gt=ne.depth||1,vt=0,Pt=0,Dt=0),H!==null?(_t=H.x,$t=H.y,te=H.z):(_t=0,$t=0,te=0);const Pe=Ut.convert(k.format),qt=Ut.convert(k.type);let Mt;k.isData3DTexture?(E.setTexture3D(k,0),Mt=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(E.setTexture2DArray(k,0),Mt=N.TEXTURE_2D_ARRAY):(E.setTexture2D(k,0),Mt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);const hn=N.getParameter(N.UNPACK_ROW_LENGTH),Xt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ye=N.getParameter(N.UNPACK_SKIP_PIXELS),li=N.getParameter(N.UNPACK_SKIP_ROWS),Ue=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ne.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ne.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,vt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Dt);const ji=x.isDataArrayTexture||x.isData3DTexture,ie=k.isDataArrayTexture||k.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){const sn=St.get(x),Zi=St.get(k),Ge=St.get(sn.__renderTarget),bn=St.get(Zi.__renderTarget);wt.bindFramebuffer(N.READ_FRAMEBUFFER,Ge.__webglFramebuffer),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,bn.__webglFramebuffer);for(let wn=0;wn<gt;wn++)ji&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.get(x).__webglTexture,F,Dt+wn),x.isDepthTexture?(ie&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.get(k).__webglTexture,F,te+wn),N.blitFramebuffer(vt,Pt,nt,ct,_t,$t,nt,ct,N.DEPTH_BUFFER_BIT,N.NEAREST)):ie?N.copyTexSubImage3D(Mt,F,_t,$t,te+wn,vt,Pt,nt,ct):N.copyTexSubImage2D(Mt,F,_t,$t,te+wn,vt,Pt,nt,ct);wt.bindFramebuffer(N.READ_FRAMEBUFFER,null),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ie?x.isDataTexture||x.isData3DTexture?N.texSubImage3D(Mt,F,_t,$t,te,nt,ct,gt,Pe,qt,ne.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Mt,F,_t,$t,te,nt,ct,gt,Pe,ne.data):N.texSubImage3D(Mt,F,_t,$t,te,nt,ct,gt,Pe,qt,ne):x.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,F,_t,$t,nt,ct,Pe,qt,ne.data):x.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,F,_t,$t,ne.width,ne.height,Pe,ne.data):N.texSubImage2D(N.TEXTURE_2D,F,_t,$t,nt,ct,Pe,qt,ne);N.pixelStorei(N.UNPACK_ROW_LENGTH,hn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Xt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ye),N.pixelStorei(N.UNPACK_SKIP_ROWS,li),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ue),F===0&&k.generateMipmaps&&N.generateMipmap(Mt),wt.unbindTexture()},this.copyTextureToTexture3D=function(x,k,G=null,H=null,F=0){return x.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,x=arguments[2],k=arguments[3],F=arguments[4]||0),ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,k,G,H,F)},this.initRenderTarget=function(x){St.get(x).__webglFramebuffer===void 0&&E.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?E.setTextureCube(x,0):x.isData3DTexture?E.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?E.setTexture2DArray(x,0):E.setTexture2D(x,0),wt.unbindTexture()},this.resetState=function(){C=0,A=0,I=null,wt.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}}class Vo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new Vo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Og extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Le,this.environmentIntensity=1,this.environmentRotation=new Le,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Bg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mo,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const we=new R;class ma{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Kt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array),a=Kt(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ma(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $i extends zn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let bi;const ns=new R,wi=new R,Ti=new R,Ei=new Ft,is=new Ft,yh=new se,Ks=new R,ss=new R,js=new R,oc=new Ft,lr=new Ft,lc=new Ft;class _s extends he{constructor(t=new $i){if(super(),this.isSprite=!0,this.type="Sprite",bi===void 0){bi=new ge;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bg(e,5);bi.setIndex([0,1,2,0,2,3]),bi.setAttribute("position",new ma(n,3,0,!1)),bi.setAttribute("uv",new ma(n,2,3,!1))}this.geometry=bi,this.material=t,this.center=new Ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wi.setFromMatrixScale(this.matrixWorld),yh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ti.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wi.multiplyScalar(-Ti.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const r=this.center;Zs(Ks.set(-.5,-.5,0),Ti,r,wi,i,a),Zs(ss.set(.5,-.5,0),Ti,r,wi,i,a),Zs(js.set(.5,.5,0),Ti,r,wi,i,a),oc.set(0,0),lr.set(1,0),lc.set(1,1);let o=t.ray.intersectTriangle(Ks,ss,js,!1,ns);if(o===null&&(Zs(ss.set(-.5,.5,0),Ti,r,wi,i,a),lr.set(0,1),o=t.ray.intersectTriangle(Ks,js,ss,!1,ns),o===null))return;const l=t.ray.origin.distanceTo(ns);l<t.near||l>t.far||e.push({distance:l,point:ns.clone(),uv:$e.getInterpolation(ns,Ks,ss,js,oc,lr,lc,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Zs(s,t,e,n,i,a){Ei.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(is.x=a*Ei.x-i*Ei.y,is.y=i*Ei.x+a*Ei.y):is.copy(Ei),s.copy(t),s.x+=is.x,s.y+=is.y,s.applyMatrix4(yh)}class Wo extends zn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ga=new R,va=new R,cc=new se,as=new zo,Js=new bs,cr=new R,hc=new R;class Mh extends he{constructor(t=new ge,e=new Wo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,a=e.count;i<a;i++)ga.fromBufferAttribute(e,i-1),va.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ga.distanceTo(va);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(i),Js.radius+=a,t.ray.intersectsSphere(Js)===!1)return;cc.copy(i).invert(),as.copy(t.ray).applyMatrix4(cc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=c){const f=h.getX(v),S=h.getX(v+1),b=Qs(this,t,as,l,f,S);b&&e.push(b)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(p),f=Qs(this,t,as,l,v,m);f&&e.push(f)}}else{const p=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=c){const f=Qs(this,t,as,l,v,v+1);f&&e.push(f)}if(this.isLineLoop){const v=Qs(this,t,as,l,g-1,p);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Qs(s,t,e,n,i,a){const r=s.geometry.attributes.position;if(ga.fromBufferAttribute(r,i),va.fromBufferAttribute(r,a),e.distanceSqToSegment(ga,va,cr,hc)>n)return;cr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(cr);if(!(l<t.near||l>t.far))return{distance:l,point:hc.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const dc=new R,uc=new R;class zg extends Mh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,a=e.count;i<a;i+=2)dc.fromBufferAttribute(e,i),uc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+dc.distanceTo(uc);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class xh extends zn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const fc=new se,vo=new zo,ta=new bs,ea=new R;class Gg extends he{constructor(t=new ge,e=new xh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(i),ta.radius+=a,t.ray.intersectsSphere(ta)===!1)return;fc.copy(i).invert(),vo.copy(t.ray).applyMatrix4(fc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=u,v=p;g<v;g++){const m=c.getX(g);ea.fromBufferAttribute(d,m),pc(ea,m,l,i,t,e,this)}}else{const u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=u,v=p;g<v;g++)ea.fromBufferAttribute(d,g),pc(ea,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function pc(s,t,e,n,i,a,r){const o=vo.distanceSqToPoint(s);if(o<e){const l=new R;vo.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Ca extends Ce{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Li extends ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new R,h=new Ft;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const p=n+d/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Oe extends ge{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],d=[],u=[],p=[];let g=0;const v=[],m=n/2;let f=0;S(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(p,2));function S(){const _=new R,P=new R;let C=0;const A=(e-t)/n;for(let I=0;I<=a;I++){const w=[],M=I/a,T=M*(e-t)+t;for(let D=0;D<=i;D++){const L=D/i,B=L*l+o,W=Math.sin(B),V=Math.cos(B);P.x=T*W,P.y=-M*n+m,P.z=T*V,d.push(P.x,P.y,P.z),_.set(W,A,V).normalize(),u.push(_.x,_.y,_.z),p.push(L,1-M),w.push(g++)}v.push(w)}for(let I=0;I<i;I++)for(let w=0;w<a;w++){const M=v[w][I],T=v[w+1][I],D=v[w+1][I+1],L=v[w][I+1];(t>0||w!==0)&&(h.push(M,T,L),C+=3),(e>0||w!==a-1)&&(h.push(T,D,L),C+=3)}c.addGroup(f,C,0),f+=C}function b(_){const P=g,C=new Ft,A=new R;let I=0;const w=_===!0?t:e,M=_===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),g++;const T=g;for(let D=0;D<=i;D++){const B=D/i*l+o,W=Math.cos(B),V=Math.sin(B);A.x=w*V,A.y=m*M,A.z=w*W,d.push(A.x,A.y,A.z),u.push(0,M,0),C.x=W*.5+.5,C.y=V*.5*M+.5,p.push(C.x,C.y),g++}for(let D=0;D<i;D++){const L=P+D,B=T+D;_===!0?h.push(B,B+1,L):h.push(B+1,B,L),I+=3}c.addGroup(f,I,_===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _a extends Oe{constructor(t=1,e=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new _a(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pa extends ge{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new R,u=new R,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const S=[],b=f/n;let _=0;f===0&&r===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){const C=P/e;d.x=-t*Math.cos(i+C*a)*Math.sin(r+b*o),d.y=t*Math.cos(r+b*o),d.z=t*Math.sin(i+C*a)*Math.sin(r+b*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(C+_,1-b),S.push(c++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<e;S++){const b=h[f][S+1],_=h[f][S],P=h[f+1][S],C=h[f+1][S+1];(f!==0||r>0)&&p.push(b,_,C),(f!==n-1||l<Math.PI)&&p.push(_,P,C)}this.setIndex(p),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pa(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $o extends ge{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],h=new R,d=new R,u=new R;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const v=g/i*a,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const v=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,S=(i+1)*p+g;r.push(v,m,S),r.push(m,f,S)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $o(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ee extends zn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Le,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sh extends he{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Hg extends Sh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const hr=new se,mc=new R,gc=new R;class Vg{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Go,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;mc.setFromMatrixPosition(t.matrixWorld),e.position.copy(mc),gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gc),e.updateMatrixWorld(),hr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Wg extends Vg{constructor(){super(new fh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $g extends Sh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new Wg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Io}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Io);function qi(){const s=window.visualViewport;return{w:Math.round(s?.width??window.innerWidth),h:Math.round(s?.height??window.innerHeight)}}function qg(s){window.addEventListener("resize",s),window.visualViewport?.addEventListener("resize",s)}class ei{touch=null;keys=new Set;smoothed={pitch:0,roll:0,yaw:0};throttle=.7;afterburner=!1;mouseFly=!1;mouseStick={x:0,y:0};mousePx={x:0,y:0};padButtonsPrev=[];padActivated=!1;firing=!1;mouseDown=!1;cameraToggleRequested=!1;padlock=!1;respawnRequested=!1;menuRequested=!1;weaponToggleRequested=!1;lockRequested=!1;flareRequested=!1;muteToggleRequested=!1;blackBoxRequested=!1;pauseRequested=!1;wingmanOrderRequested=!1;onKeyDown=t=>{if(!t.repeat&&(this.keys.add(t.code),t.code==="KeyC"&&(this.cameraToggleRequested=!0),t.code==="KeyL"&&(this.padlock=!0),t.code==="KeyR"&&(this.respawnRequested=!0),t.code==="Escape"&&(this.menuRequested=!0),t.code==="KeyM"&&(this.mouseFly=!this.mouseFly),t.code==="KeyF"&&(this.weaponToggleRequested=!0),t.code==="KeyT"&&(this.lockRequested=!0),t.code==="KeyX"&&(this.flareRequested=!0),t.code==="KeyV"&&(this.muteToggleRequested=!0),t.code==="KeyK"&&(this.blackBoxRequested=!0),t.code==="KeyP"&&(this.pauseRequested=!0),t.code==="KeyG"&&(this.wingmanOrderRequested=!0),t.code==="Tab"&&(this.afterburner=!this.afterburner,t.preventDefault()),t.code.startsWith("Digit"))){const e=Number(t.code.slice(5));this.throttle=e===0?1:e/10}};onKeyUp=t=>{this.keys.delete(t.code),t.code==="KeyL"&&(this.padlock=!1)};onMouseMove=t=>{this.mousePx.x=t.clientX,this.mousePx.y=t.clientY};onMouseDown=t=>{t.button===0&&(this.mouseDown=!0)};onMouseUp=t=>{t.button===0&&(this.mouseDown=!1)};attach(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("mousemove",this.onMouseMove),window.addEventListener("mousedown",this.onMouseDown),window.addEventListener("mouseup",this.onMouseUp)}detach(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("mousemove",this.onMouseMove),window.removeEventListener("mousedown",this.onMouseDown),window.removeEventListener("mouseup",this.onMouseUp),this.keys.clear(),this.mouseDown=!1}axis(t,e){let n=0;return t.some(i=>this.keys.has(i))&&(n-=1),e.some(i=>this.keys.has(i))&&(n+=1),n}static dead(t,e=.1){return Math.abs(t)<e?0:(t-Math.sign(t)*e)/(1-e)}update(t,e){const n=this.axis(["KeyW","ArrowUp"],["KeyS","ArrowDown"]),i=this.axis(["KeyA","ArrowLeft"],["KeyD","ArrowRight"]),a=this.axis(["KeyQ"],["KeyE"]),r=e/.18,o=(v,m)=>{const f=v+Math.sign(m-v)*Math.min(Math.abs(m-v),r);return Math.abs(m)<.01?f*Math.max(0,1-e/.05):f};this.smoothed.pitch=o(this.smoothed.pitch,n),this.smoothed.roll=o(this.smoothed.roll,i),this.smoothed.yaw=o(this.smoothed.yaw,a);let l=this.smoothed.pitch,c=this.smoothed.roll,h=this.smoothed.yaw,d=this.keys.has("KeyB"),u=!1;if(this.mouseFly){const v=qi(),m=.33*Math.min(v.w,v.h);this.mouseStick.x=Math.max(-1,Math.min(1,(this.mousePx.x-v.w/2)/m)),this.mouseStick.y=Math.max(-1,Math.min(1,(this.mousePx.y-v.h/2)/m));const f=ei.dead(this.mouseStick.x,.06),S=ei.dead(this.mouseStick.y,.06);Math.abs(f)>Math.abs(c)&&(c=f),Math.abs(S)>Math.abs(l)&&(l=S)}if(this.touch?.stick.active){const v=this.touch.stick;Math.abs(v.x)>Math.abs(c)&&(c=v.x),Math.abs(v.y)>Math.abs(l)&&(l=v.y),h=c*.3}this.touch?.brake&&(d=!0);const p=typeof navigator<"u"&&navigator.getGamepads?navigator.getGamepads():[],g=p&&Array.from(p).find(v=>v&&v.connected);if(g&&!this.padActivated&&(this.padActivated=g.axes.some(v=>Math.abs(v)>.35)||g.buttons.some(v=>v.pressed)),g&&this.padActivated){const v=ei.dead(g.axes[0]??0),m=ei.dead(g.axes[1]??0),f=ei.dead(g.axes[2]??0);Math.abs(v)>Math.abs(c)&&(c=v),Math.abs(m)>Math.abs(l)&&(l=m),Math.abs(f)>Math.abs(h)&&(h=f);const S=g.buttons[7]?.value??0,b=g.buttons[6]?.value??0;this.throttle=Math.max(0,Math.min(1,this.throttle+(S-b)*e*.6));const _=P=>!!g.buttons[P]?.pressed;_(0)&&!this.padButtonsPrev[0]&&(this.afterburner=!this.afterburner),_(1)&&!this.padButtonsPrev[1]&&(this.flareRequested=!0),_(2)&&(d=!0),_(3)&&!this.padButtonsPrev[3]&&(this.cameraToggleRequested=!0),_(5)&&(u=!0),_(4)&&!this.padButtonsPrev[4]&&(this.weaponToggleRequested=!0),this.padButtonsPrev=g.buttons.map(P=>P.pressed)}(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"))&&(this.throttle=Math.min(1,this.throttle+e*.5)),(this.keys.has("ControlLeft")||this.keys.has("ControlRight"))&&(this.throttle=Math.max(0,this.throttle-e*.5)),t.pitch=l,t.roll=c,t.yaw=h,t.throttle=this.throttle,t.afterburner=this.afterburner,t.brake=d,this.firing=this.keys.has("Space")||this.mouseFly&&this.mouseDown||u||!!this.touch?.firing}}function Se(s,t){let e=Math.imul(s|0,374761393)^Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function Xg(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,a=t-n,r=i*i*(3-2*i),o=a*a*(3-2*a),l=Se(e,n),c=Se(e+1,n),h=Se(e,n+1),d=Se(e+1,n+1);return(l+(c-l)*r)*(1-o)+(h+(d-h)*r)*o}function Yg(s,t,e){let n=0,i=.5,a=1;for(let r=0;r<e;r++)n+=i*Xg(s*a,t*a),i*=.5,a*=2.05;return n}function Kg(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.85)"),e.addColorStop(.7,"rgba(255,255,255,0.25)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new Ca(s);return n.colorSpace=Ie,n}function dr(s){const n=document.createElement("canvas");n.width=256,n.height=128;const i=n.getContext("2d"),a=11;for(let o=0;o<a;o++){const l=o/(a-1),c=256*(.14+.72*l)+(Se(s*31+o,5)-.5)*22,h=128*.62-Math.sin(l*Math.PI)*128*.22*(.6+Se(s,o)*.8),d=(128*.16+Se(s*7,o)*128*.2)*(.7+Math.sin(l*Math.PI)*.5),u=i.createRadialGradient(c,h,0,c,h,d);u.addColorStop(0,"rgba(255,255,255,0.85)"),u.addColorStop(.6,"rgba(255,255,255,0.4)"),u.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=u,i.fillRect(c-d,h-d,d*2,d*2)}const r=new Ca(n);return r.colorSpace=Ie,r}const bh={wwi:["flanders","coast"],modern:["desert","arctic","ocean"]};function jg(s){const t=bh[s];return t[Math.floor(Math.random()*t.length)]}function wh(){const s=["dawn","day","day","day","dusk","night"],t=["clear","clear","scattered","scattered","overcast"];return{time:s[Math.floor(Math.random()*s.length)],weather:t[Math.floor(Math.random()*t.length)]}}const Ai=16e3,vc=220;function Zg(s){const t=Math.min(Math.max(s,0),1);return t*t*(3-2*t)}function Jg(s,t,e){const n=t??(s==="modern"?"desert":"flanders"),i=e??{time:"day",weather:"scattered"},a=new Fe,r=s==="modern"?900:120,o=n==="ocean"?1/3e3:s==="modern"?1/4200:1/1600,l=n==="ocean"||n==="coast",c=(O,J)=>{const Q=Yg(O*o,J*o,5);if(n==="ocean")return Math.pow(Q,1.6)*800-300;let at=Math.pow(Q,s==="modern"?1.8:1.2)*r;return s==="modern"&&(at=Math.max(at-60,0)*1.1),n==="coast"&&(at-=Zg((-O-2200)/2e3)*260),at},h=(O,J)=>l?Math.max(c(O,J),0):c(O,J),d=new ln(Ai,Ai,vc,vc);d.rotateX(-Math.PI/2);const u=d.attributes.position,p=new Float32Array(u.count*3),g=new Et;for(let O=0;O<u.count;O++){const J=u.getX(O),Q=u.getZ(O),at=c(J,Q);u.setY(O,at);const dt=Math.max(at,0)/r,Bt=Se(Math.floor(J/90),Math.floor(Q/90));if(at<0){const q=Math.min(-at/220,1);g.setRGB(.55-q*.42,.55-q*.34,.42-q*.18)}else n==="flanders"||n==="coast"?(Bt>.82?g.setRGB(.32+dt*.1,.26,.16):g.setRGB(.24+dt*.15,.34+dt*.12,.16),Bt<.08&&g.multiplyScalar(.8),n==="coast"&&at<8&&g.setRGB(.72,.66,.5)):n==="arctic"?(dt<.05?g.setRGB(.8,.85,.9):dt<.45?g.setRGB(.44+dt*.2,.47+dt*.2,.52+dt*.2):g.setRGB(.88,.91,.96),Bt>.88&&g.multiplyScalar(.92)):n==="ocean"?(at<12?g.setRGB(.8,.72,.52):dt<.3?g.setRGB(.25+dt*.2,.45+dt*.1,.24):g.setRGB(.5+dt*.2,.5+dt*.18,.46+dt*.15),Bt>.9&&g.multiplyScalar(.9)):(dt<.05?g.setRGB(.78,.68,.5):dt<.5?g.setRGB(.62+dt*.15,.4+dt*.1,.28):g.setRGB(.7+dt*.15,.62+dt*.12,.55),Bt>.9&&g.multiplyScalar(.9));p[O*3]=g.r,p[O*3+1]=g.g,p[O*3+2]=g.b}d.setAttribute("color",new be(p,3)),d.computeVertexNormals();const v=new xt(d,new Ee({vertexColors:!0,flatShading:!0}));if(v.name="terrain",a.add(v),l){const O=new xt(new ln(Ai*4,Ai*4),new Ee({color:n==="ocean"?1990030:4025204,transparent:!0,opacity:.88}));O.rotation.x=-Math.PI/2,O.position.y=.2,a.add(O)}const m={dawn:{pos:[4500,1400,-1200],color:16756848,mult:.62},day:{pos:[-3e3,5e3,-2e3],color:16777215,mult:1},dusk:{pos:[-4800,1100,1600],color:16747088,mult:.55},night:{pos:[-2e3,4200,2500],color:11059199,mult:.13}}[i.time],f=i.weather==="overcast"?.75:1,S=new $g(m.color,(s==="modern"?2.6:1.9)*m.mult*f);S.position.set(m.pos[0],m.pos[1],m.pos[2]),a.add(S);const b=S.position.clone().normalize(),_=Kg(),P=(O,J,Q)=>{const at=new _s(new $i({map:_,color:Q,transparent:!0,opacity:J,blending:ms,depthWrite:!1,fog:!1}));return at.position.copy(b).multiplyScalar(18e3),at.scale.setScalar(O),at};if(i.time==="night"){a.add(P(1100,.85,15265535));const O=new Float32Array(450*3);for(let Q=0;Q<450;Q++){const at=Se(Q,11)*Math.PI*2,dt=.06+Se(Q,13)*1.4;O[Q*3]=Math.cos(dt)*Math.sin(at)*19e3,O[Q*3+1]=Math.sin(dt)*19e3,O[Q*3+2]=Math.cos(dt)*Math.cos(at)*19e3}const J=new ge;J.setAttribute("position",new be(O,3)),a.add(new Gg(J,new xh({color:14674175,size:42,sizeAttenuation:!0,fog:!1,transparent:!0,opacity:.9})))}else{const O=i.time!=="day";a.add(P(2600,.9,O?16756832:16774096),P(7e3,.28,O?16747088:s==="modern"?16771504:16115400))}const C=[dr(1),dr(2),dr(3)],A=i.weather==="clear"?7:i.weather==="scattered"?26:55,I=i.weather==="overcast"?1.6:1;let w=s==="modern"?2400:1100;i.weather==="overcast"&&(w*=.72);const M=i.time==="night"?2765896:i.time==="dawn"?16767160:i.time==="dusk"?16762016:16777215;for(let O=0;O<A;O++){const J=new _s(new $i({map:C[O%C.length],color:M,transparent:!0,depthWrite:!1,opacity:(i.weather==="overcast"?.66:.5)+Se(O,7)*.3}));J.position.set((Se(O,1)-.5)*Ai*.9,w+Se(O,2)*(i.weather==="overcast"?350:900),(Se(O,3)-.5)*Ai*.9),J.scale.set((500+Se(O,4)*700)*I,(130+Se(O,5)*160)*I,1),a.add(J)}const T=i.time==="night"?.22:i.time==="day"?1:.72,D=new Hg(i.time==="night"?2767448:s==="modern"?12572927:13621456,s==="modern"?9072463:4016687,(s==="modern"?.9:.8)*T*(i.weather==="overcast"?.85:1));a.add(D);const B={desert:{sky:8042216,fog:13621730,density:55e-6},arctic:{sky:10274024,fog:14871282,density:4e-5},ocean:{sky:7319784,fog:12901612,density:4e-5},flanders:{sky:10466493,fog:12174530,density:13e-5},coast:{sky:10335940,fog:12175564,density:1e-4}}[n],W=new Et(B.sky),V=new Et(B.fog);let Y=B.density;return i.time==="dawn"?(W.lerp(new Et(16751194),.28).multiplyScalar(.92),V.lerp(new Et(16756864),.35)):i.time==="dusk"?(W.lerp(new Et(13656122),.35).multiplyScalar(.82),V.lerp(new Et(13664352),.4).multiplyScalar(.88)):i.time==="night"&&(W.multiplyScalar(.1).lerp(new Et(660516),.7),V.multiplyScalar(.12).lerp(new Et(66e4),.6)),i.weather==="overcast"&&(W.lerp(V,i.time==="night"?.3:.55),Y*=1.7),{terrainHeight:h,theater:n,waterY:l?0:null,group:a,skyColor:W,fogColor:V,fogDensity:Y}}function Qg(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,30);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.6,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Ca(s)}const tv=96;class ev{puffs=[];texture=Qg();constructor(t){for(let e=0;e<tv;e++){const n=new $i({map:this.texture,transparent:!0,depthWrite:!1,opacity:0}),i=new _s(n);i.visible=!1,t.add(i),this.puffs.push({sprite:i,life:0,maxLife:1,growth:0,baseOpacity:1})}}spawn(t,e){const n=this.puffs.find(i=>i.life<=0);n&&(n.life=n.maxLife=e.life??1.6,n.growth=e.growth??3,n.baseOpacity=e.opacity??.55,n.sprite.visible=!0,n.sprite.position.copy(t),n.sprite.scale.setScalar(e.size),n.sprite.material.color.setHex(e.color??2236962))}explosion(t){this.spawn(t,{size:20,growth:55,life:.25,color:16777215,opacity:1}),this.spawn(t,{size:14,growth:30,life:.55,color:16752688,opacity:.95}),this.spawn(t,{size:8,growth:20,life:.9,color:16733456,opacity:.9}),this.spawn(t,{size:10,growth:130,life:.45,color:16769200,opacity:.35});for(let e=0;e<9;e++){const n=new R((Math.random()-.5)*16,Math.random()*12-2,(Math.random()-.5)*16);this.spawn(n.add(t),{size:4+Math.random()*5,growth:4+Math.random()*4,life:1.8+Math.random()*1.6,color:Math.random()<.3?5583650:1710618,opacity:.6})}}update(t){for(const e of this.puffs){if(e.life<=0)continue;if(e.life-=t,e.life<=0){e.sprite.visible=!1;continue}const n=e.life/e.maxLife;e.sprite.scale.addScalar(e.growth*t),e.sprite.material.opacity=e.baseOpacity*n}}dispose(){for(const t of this.puffs)t.sprite.material.dispose(),t.sprite.removeFromParent();this.texture.dispose()}}const Oi=new R;function nv(s,t,e){Oi.copy(e).sub(s);const n=Oi.length();return n<1e-6?0:Math.acos(Ot.clamp(Oi.dot(t)/(n*t.length()),-1,1))}function Th(s,t,e,n,i){return s.distanceTo(e)>i?!1:n>=Math.PI?!0:nv(s,t,e)<=n}function iv(s,t,e){const n=e.length();if(n<1)return 1;Oi.copy(t).sub(s);const i=Oi.length();if(i<1e-6)return 0;const a=Math.abs(Oi.dot(e))/(i*n);return 1-Ot.clamp(a,0,1)}const sv=Math.PI;function av(s,t){if(t.kind==="missile")return s.distanceTo(t.position)<=t.searchRangeM?"launch":null;const e=t.forward??new R(0,0,-1),n=t.forward?t.gimbalRad:sv;return Th(t.position,e,s,n,t.searchRangeM)?t.guidingAtMe?"launch":t.lockedOnMe?"lock":"search":null}function rv(s,t,e){let n=Math.atan2(e.x-s.x,-(e.z-s.z))-t;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n}function ov(s){return(Math.round(s/(Math.PI/6))%12+12-1)%12+1}const _c={launch:0,lock:1,search:2};function lv(s,t){const e=[];for(const n of t){const i=av(s.position,n);if(!i)continue;const a=rv(s.position,s.headingRad,n.position);e.push({id:n.id,symbol:n.symbol,kind:n.kind,state:i,bearingRad:a,clock:ov(a),d:s.position.distanceTo(n.position)})}return e.sort((n,i)=>_c[n.state]-_c[i.state]||+(i.kind==="missile")-+(n.kind==="missile")||n.d-i.d),e.map(({d:n,...i})=>i)}function cv(s){return s.length?s[0].state:"none"}function hv(s){const t=s[0];return!t||t.state==="search"?null:`${t.kind==="missile"?"ACTIVE":t.state==="launch"?"LAUNCH":"SPIKE"} ${t.symbol} — ${t.clock} O'CLOCK`}const yc=1.94384,dv=2.23694,ua=3.28084,vn=180/Math.PI;class Eh{constructor(t,e,n){this.container=t,this.model=e,this.input=n,this.canvas=document.createElement("canvas"),this.canvas.style.cssText="position:absolute;inset:0;pointer-events:none;",t.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize()}canvas;ctx;w=0;h=0;crashEl=null;resize(){const t=Math.min(window.devicePixelRatio||1,2),{w:e,h:n}=qi();this.w=e,this.h=n,this.canvas.style.width=`${e}px`,this.canvas.style.height=`${n}px`,this.canvas.width=e*t,this.canvas.height=n*t,this.ctx.setTransform(t,0,0,t,0,0)}showCrash(t="✝ CRASHED — press R to fly again"){if(this.crashEl)return;this.crashEl=document.createElement("div"),this.crashEl.className="crash-banner";const e=navigator.maxTouchPoints>0;this.crashEl.textContent=e?t.replace(/press R.*$/,"tap to fly again"):t,this.crashEl.addEventListener("pointerdown",()=>{this.input.respawnRequested=!0}),this.container.appendChild(this.crashEl)}clearCrash(){this.crashEl?.remove(),this.crashEl=null}dispose(){this.clearCrash(),this.canvas.remove()}}const Mc="rgba(255,210,80,0.95)",xc="rgba(255,70,55,0.98)",Me="rgba(80,255,130,0.95)",Ve="rgba(80,255,130,0.55)";class uv extends Eh{maxG=1;update(t,e,n){const i=this.ctx,a=this.model.sample,{w:r,h:o}=this,l=r/2,c=o/2,h=o/32;this.maxG=Math.max(this.maxG,a.gLoad),i.clearRect(0,0,r,o),i.strokeStyle=Me,i.fillStyle=Me,i.lineWidth=1.6,i.font="15px Consolas, Menlo, monospace",i.textBaseline="middle",i.shadowColor="rgba(60,255,110,0.6)",i.shadowBlur=4;const d=a.pitchRad*vn,u=a.bankRad;i.save(),i.translate(l,c),i.rotate(u),i.beginPath(),i.rect(-r*.24,-o*.34,r*.48,o*.68),i.clip();for(let T=-90;T<=90;T+=5){const D=(d-T)*h;if(Math.abs(D)>o*.36)continue;const L=T===0?r*.22:r*.085,B=T===0?r*.05:r*.03;i.beginPath(),T<0&&i.setLineDash([8,6]);for(const W of[-1,1])i.moveTo(W*B,D),i.lineTo(W*(B+L),D),T!==0&&i.lineTo(W*(B+L),D+Math.sign(T)*7);i.stroke(),i.setLineDash([]),T!==0&&T%10===0&&(i.textAlign="left",i.fillText(String(Math.abs(T)),B+L+6,D),i.textAlign="right",i.fillText(String(Math.abs(T)),-(B+L+6),D))}i.restore();const p=l+a.betaRad*vn*h,g=c+a.alphaRad*vn*h;i.beginPath(),i.arc(p,g,7,0,Math.PI*2),i.moveTo(p-7,g),i.lineTo(p-17,g),i.moveTo(p+7,g),i.lineTo(p+17,g),i.moveTo(p,g-7),i.lineTo(p,g-13),i.stroke(),i.beginPath(),i.moveTo(l-14,c),i.lineTo(l-5,c),i.lineTo(l,c+6),i.lineTo(l+5,c),i.lineTo(l+14,c),i.stroke();const v=(a.headingRad*vn+360)%360,m=Math.max(o*.075,42),f=r*.016;i.textAlign="center";for(let T=-25;T<=25;T++){const D=(Math.round(v)+T+360)%360;if(D%5!==0)continue;const L=(D-v+540)%360-180,B=l+L*f;i.beginPath(),i.moveTo(B,m),i.lineTo(B,m-(D%10===0?10:6)),i.stroke(),D%10===0&&i.fillText(String(D/10).padStart(2,"0"),B,m-20)}i.beginPath(),i.moveTo(l-6,m+10),i.lineTo(l,m+2),i.lineTo(l+6,m+10),i.stroke(),i.strokeRect(l-26,m+12,52,22),i.fillText(String(Math.round(v)).padStart(3,"0"),l,m+23);const S=Math.max(r*.2,290),b=Math.min(r*.8,r-160),_=c-12;i.textAlign="right",i.strokeRect(S-78,_,78,26),i.font="19px Consolas, Menlo, monospace",i.fillText(String(Math.round(a.speedMs*yc)),S-8,_+13),i.font="14px Consolas, Menlo, monospace",i.fillText(`M ${a.mach.toFixed(2)}`,S-8,_+42);const P=Math.round(this.model.controls.throttle*100);if(i.fillText(`THR ${P}${this.model.controls.afterburner?" AB":""}${this.model.controls.brake?" BRK":""}`,S-8,_+62),n.weapon){const T=n.weapon,D=T.kind==="gun"?`GUN ${n.ammo}`:`${T.name} ×${T.missiles}`;if(T.kind==="gun"&&n.ammo<120&&(i.fillStyle="rgba(255,120,60,0.95)"),i.fillText(D,S-8,_+82),i.fillStyle=Me,i.fillStyle=Ve,i.fillText(`FLR ${T.flares}${T.chaff!==void 0?`  CHF ${T.chaff}`:""}`,S-8,_+102),i.fillStyle=Me,(T.kind==="msl"||T.kind==="bvr")&&!T.locked&&i.fillText("NO LOCK",S-8,_+122),T.inFlight){const L=/TRASHED|NO LINK/.test(T.inFlight);i.fillStyle=L?"rgba(255,210,80,0.95)":Me,i.fillText(T.inFlight,S-8,_+142),i.fillStyle=Me}}else i.fillText(`GUN ${n.ammo}`,S-8,_+82);i.textAlign="left",i.strokeRect(b,_,92,26),i.font="19px Consolas, Menlo, monospace",i.fillText(String(Math.round(a.altitudeM*ua)),b+8,_+13),i.font="14px Consolas, Menlo, monospace",i.fillStyle=Ve,i.fillText(`R ${Math.max(0,Math.round(t*ua))}`,b+8,_+42),i.fillStyle=Me;const C=a.climbRateMs*ua*60;i.fillText(`${C>=0?"+":""}${Math.round(C/10)*10}`,b+8,_+62),i.textAlign="left",i.fillText(`G  ${a.gLoad.toFixed(1)}`,S-78,_-64),i.fillStyle=Ve,i.fillText(`MX ${this.maxG.toFixed(1)}`,S-78,_-44),i.fillStyle=Me,i.fillText(`α  ${(a.alphaRad*vn).toFixed(1)}`,S-78,_-24);const A=o*.17,I=c+o*.27;for(const T of[-60,-45,-30,-20,-10,0,10,20,30,45,60]){const D=(T-90)*Math.PI/180,L=T%30===0?12:7,B=l+Math.cos(D)*A,W=I+Math.sin(D)*A,V=l+Math.cos(D)*(A+L),Y=I+Math.sin(D)*(A+L);i.beginPath(),i.moveTo(B,W),i.lineTo(V,Y),i.stroke()}const w=(-u*vn-90)*Math.PI/180;i.beginPath(),i.moveTo(l+Math.cos(w)*(A-3),I+Math.sin(w)*(A-3)),i.lineTo(l+Math.cos(w)*(A-14),I+Math.sin(w)*(A-14)),i.stroke();const M=n.target;if(M)if(M.onScreen)i.strokeStyle=Me,i.strokeRect(M.sx-16,M.sy-16,32,32),M.locked&&(i.beginPath(),i.arc(M.sx,M.sy,26,0,Math.PI*2),i.stroke(),i.font="12px Consolas, Menlo, monospace",i.textAlign="center",i.fillText("LOCK",M.sx,M.sy-34)),i.font="13px Consolas, Menlo, monospace",i.textAlign="center",i.fillStyle=Me,i.fillText(`${Math.round(M.rangeM)}m`,M.sx,M.sy+30);else{let T=M.dirX,D=-M.dirY;M.behind&&(T=-T,D=-D);const L=Math.max(Math.abs(T),Math.abs(D),1e-4),B=l+T/L*r*.42,W=c+D/L*o*.4,V=Math.atan2(D,T);i.save(),i.translate(B,W),i.rotate(V),i.fillStyle=Ve,i.beginPath(),i.moveTo(12,0),i.lineTo(-6,-7),i.lineTo(-6,7),i.closePath(),i.fill(),i.restore()}if(n.mission){const T=n.mission;i.textAlign="center",i.font="14px Consolas, Menlo, monospace",i.fillStyle=T.state==="failed"?"rgba(255,90,60,0.95)":T.state==="complete"?Me:Ve;const D=(T.distanceM/1e3).toFixed(1),L=String(Math.round((T.bearingRad*vn%360+360)%360)).padStart(3,"0"),B=`${T.state==="running"?T.text:T.text.toUpperCase()} · BRG ${L} · ${D} KM`;i.fillText(B,l,m+52)}if(i.font="14px Consolas, Menlo, monospace",i.textAlign="right",i.fillStyle=Me,i.fillText(`KILLS ${n.kills}${n.best?` · BEST ${n.best}`:""}`,r-24,28),n.hpFrac<1&&(i.fillStyle=n.hpFrac>.5?Ve:"rgba(255,90,60,0.9)",i.fillText(`AIRFRAME ${Math.round(n.hpFrac*100)}%`,r-24,48)),n.wingman){const T=n.wingman.name?n.wingman.name.toUpperCase():"WM";i.fillStyle=n.wingman.alive?Ve:"rgba(255,90,60,0.75)",i.fillText(n.wingman.alive?`${T} ${n.wingman.mode.toUpperCase()} [G]`:`${T} DOWN`,r-24,n.hpFrac<1?68:48)}if(n.ccip?.onScreen&&(i.strokeStyle=Me,i.lineWidth=1.8,i.beginPath(),i.arc(n.ccip.sx,n.ccip.sy,9,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(n.ccip.sx,n.ccip.sy,1.6,0,Math.PI*2),i.fill(),i.save(),i.globalAlpha=.45,i.beginPath(),i.moveTo(p,g+10),i.lineTo(n.ccip.sx,n.ccip.sy-9),i.stroke(),i.restore()),n.contacts&&this.drawRadarScope(n),n.rwr&&this.drawRwr(n.rwr),n.approach){const T=n.approach,D=r-84,L=c,B=52;i.strokeStyle=Me,i.fillStyle=Me,i.lineWidth=1.4,i.beginPath(),i.moveTo(D-16,L),i.lineTo(D-5,L),i.moveTo(D+5,L),i.lineTo(D+16,L),i.stroke();for(const Y of[-1,-.5,.5,1])i.beginPath(),i.moveTo(D-4,L-Y*B),i.lineTo(D+4,L-Y*B),i.stroke();const W=L-Math.max(-1.4,Math.min(1.4,T.dev))*B,V=Math.abs(T.dev)<.25;i.fillStyle=V?"rgba(120,255,150,1)":Math.abs(T.dev)>.9?"rgba(255,90,60,0.95)":"rgba(255,210,80,0.95)",i.beginPath(),i.arc(D,W,5,0,Math.PI*2),i.fill(),i.font="12px Consolas, Menlo, monospace",i.textAlign="center",i.fillStyle=Ve,i.fillText("GS",D,L-B-16),i.fillStyle=T.speed==="ON SPD"?Me:"rgba(255,210,80,0.95)",i.fillText(T.speed,D,L+B+18),i.fillStyle=Ve,i.fillText(`${(T.distanceM/1e3).toFixed(1)}`,D,L+B+34)}if(i.textAlign="center",a.stalled&&(i.fillStyle="rgba(255,70,60,0.95)",i.font="bold 22px Consolas, Menlo, monospace",Math.floor(performance.now()/250)%2===0&&i.fillText("STALL",l,c-o*.2)),n.rwr){const T=hv(n.rwr);if(T){const D=n.rwr[0].state==="launch";(Math.floor(performance.now()/(D?160:420))%2===0||!D)&&(i.fillStyle=D?xc:Mc,i.font="bold 16px Consolas, Menlo, monospace",i.fillText(T,l,c+o*.115))}}if(n.threat){Math.floor(performance.now()/180)%2===0&&(i.fillStyle="rgba(255,60,50,0.95)",i.font="bold 24px Consolas, Menlo, monospace",i.fillText("MISSILE",l,c+o*.16));let D=n.threat.dirX,L=-n.threat.dirY;n.threat.behind&&(D=-D,L=-L);const B=Math.max(Math.abs(D),Math.abs(L),1e-4),W=l+D/B*r*.34,V=c+L/B*o*.32;i.save(),i.translate(W,V),i.rotate(Math.atan2(L,D)),i.fillStyle="rgba(255,70,50,0.9)",i.beginPath(),i.moveTo(14,0),i.lineTo(-7,-8),i.lineTo(-7,8),i.closePath(),i.fill(),i.restore()}if(this.input.mouseFly){i.fillStyle=Ve,i.font="12px Consolas, Menlo, monospace",i.fillText("MOUSE FLY",l,o-18);const T=.33*Math.min(r,o);i.beginPath(),i.arc(l+this.input.mouseStick.x*T,c+this.input.mouseStick.y*T,4,0,Math.PI*2),i.stroke()}}drawRwr(t){const e=this.ctx,{h:n}=this,i=Math.min(132,n*.24),a=i/2,r=20+i+26+a,o=n-26-a;e.save(),e.shadowBlur=0,e.lineWidth=1,e.fillStyle="rgba(0,12,4,0.35)",e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(60,255,110,0.55)",e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.stroke(),e.setLineDash([2,4]),e.beginPath(),e.arc(r,o,a*.55,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.beginPath(),e.moveTo(r,o-a),e.lineTo(r,o-a+7),e.moveTo(r-4,o),e.lineTo(r+4,o),e.moveTo(r,o-4),e.lineTo(r,o+4),e.stroke(),e.font="10px Consolas, Menlo, monospace",e.textAlign="left",e.fillStyle=Ve,e.fillText("RWR",r-a,o-a-7);const l=performance.now();e.textAlign="center",e.font="bold 12px Consolas, Menlo, monospace";for(let c=t.length-1;c>=0;c--){const h=t[c],d=h.kind==="missile"?.26:h.state==="launch"?.4:h.state==="lock"?.55:.82,u=r+Math.sin(h.bearingRad)*a*d,p=o-Math.cos(h.bearingRad)*a*d;if(h.state==="launch"&&Math.floor(l/160)%2===1)continue;const g=h.state==="launch"?xc:h.state==="lock"?Mc:"rgba(80,255,130,0.9)";e.fillStyle=g,e.strokeStyle=g,e.fillText(h.symbol,u,p+.5),h.state==="lock"?(e.beginPath(),e.moveTo(u,p-11),e.lineTo(u+12,p),e.lineTo(u,p+11),e.lineTo(u-12,p),e.closePath(),e.stroke()):h.state==="launch"&&(e.beginPath(),e.arc(u,p,10.5,0,Math.PI*2),e.stroke())}e.restore()}drawRadarScope(t){const e=this.ctx,{h:n}=this,i=Math.min(132,n*.24),a=20,r=n-26,o=r-i,l=Math.PI/3;e.save(),e.strokeStyle="rgba(60,255,110,0.55)",e.fillStyle=Ve,e.lineWidth=1,e.font="10px Consolas, Menlo, monospace",e.strokeRect(a,o,i,i),e.setLineDash([2,4]);for(const h of[1/3,2/3]){const d=r-i*h;e.beginPath(),e.moveTo(a,d),e.lineTo(a+i,d),e.stroke()}e.beginPath(),e.moveTo(a+i/2,o),e.lineTo(a+i/2,r),e.stroke(),e.setLineDash([]),e.textAlign="left",e.fillText("RDR 30",a+2,o-7);let c=null;for(const h of t.contacts){const d=a+i/2+h.bearingRad/l*(i/2),u=r-Math.min(h.rangeM/3e4,1)*i;h.hostile?(e.fillStyle=h.bugged?"rgba(120,255,150,1)":"rgba(60,255,110,0.85)",e.fillRect(d-2.5,u-1.5,5,3)):(e.fillStyle="rgba(120,180,255,0.8)",e.beginPath(),e.arc(d,u,2,0,Math.PI*2),e.fill()),h.bugged&&(c={x:d,y:u,rangeM:h.rangeM,closureMs:h.closureMs})}if(c&&(e.strokeStyle="rgba(120,255,150,0.95)",e.strokeRect(c.x-5.5,c.y-4.5,11,9),e.fillStyle="rgba(120,255,150,0.95)",e.textAlign="left",e.fillText(`${(c.rangeM/1e3).toFixed(1)} km`,a+2,r+10),c.closureMs!==void 0)){const h=Math.round(c.closureMs*yc);e.fillText(`${h>=0?"CLOSING":"OPENING"} ${Math.abs(h)} kt`,a+54,r+10)}e.restore()}}class fv extends Eh{update(t,e,n){const i=this.ctx,a=this.model.sample,{w:r,h:o}=this;i.clearRect(0,0,r,o);const l=a.speedMs*dv,c=a.altitudeM*ua,h=(a.headingRad*vn+360)%360,d=this.model.controls.brake,u=(d?.15:this.model.controls.throttle)*1250*(.85+.15*Math.random());if(!e){if(i.fillStyle="rgba(30,22,12,0.65)",i.fillRect(0,o-40,r,40),i.fillStyle="#f0dfae",i.font="16px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText(`ASI ${Math.round(l)} mph    ALT ${Math.round(c)} ft    CMP ${String(Math.round(h)).padStart(3,"0")}°    RPM ${Math.round(u)}    ROUNDS ${n.ammo}${a.stalled?"    ⚠ STALL":""}${d?"    BLIP":""}`,r/2,o-20),n.mission){const _=n.mission;i.font="15px Georgia, serif",i.fillStyle=_.state==="failed"?"#ff7a5a":_.state==="complete"?"#b8e6a0":"#f0e2c4",i.fillText(`${_.text} — ${(_.distanceM/1e3).toFixed(1)} km`,r/2,24)}if(n.approach){const _=n.approach;i.font="14px Georgia, serif",i.fillStyle=Math.abs(_.dev)<.25?"#b8e6a0":"#ffd98a",i.fillText(`Glide: ${_.dev>.25?"high":_.dev<-.25?"LOW":"good"} · ${_.speed==="ON SPD"?"speed good":_.speed.toLowerCase()}`,r/2,44)}this.drawBombsight(n),this.victories(n.kills);return}const p=r/2,g=o*.42;i.strokeStyle="rgba(25,25,25,0.9)",i.lineWidth=3,i.beginPath(),i.arc(p,g,34,0,Math.PI*2),i.stroke(),i.lineWidth=2;for(const[_,P,C,A]of[[-34,0,-14,0],[34,0,14,0],[0,-34,0,-14],[0,34,0,14]])i.beginPath(),i.moveTo(p+_,g+P),i.lineTo(p+C,g+A),i.stroke();i.fillStyle="rgba(200,170,60,0.95)",i.beginPath(),i.arc(p,g,3,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(48,34,18,0.95)",i.lineWidth=10,i.beginPath(),i.moveTo(r*.16,o*.72),i.lineTo(r*.3,o*.18),i.moveTo(r*.84,o*.72),i.lineTo(r*.7,o*.18),i.moveTo(r*.3,o*.185),i.quadraticCurveTo(r*.5,o*.13,r*.7,o*.185),i.stroke();const v=o*.74,m=i.createLinearGradient(0,v,0,o);m.addColorStop(0,"#3a2a16"),m.addColorStop(.15,"#57391c"),m.addColorStop(1,"#2a1c0e"),i.fillStyle=m,i.beginPath(),i.moveTo(r*.08,o),i.quadraticCurveTo(r*.1,v,r*.28,v-8),i.lineTo(r*.72,v-8),i.quadraticCurveTo(r*.9,v,r*.92,o),i.closePath(),i.fill();for(const _ of[-.075,.075]){const P=r/2+r*_;i.fillStyle="#1c1c1e",i.beginPath(),i.roundRect(P-13,o*.6,26,o*.16,6),i.fill(),i.fillStyle="#333338",i.fillRect(P-4,o*.575,8,o*.04)}const f=v+(o-v)*.44,S=Math.min(o*.085,r*.055),b=n.mission?n.mission.bearingRad*vn:void 0;if(this.gauge(r*.2,f,S,"M.P.H.",0,160,l,20),this.gauge(r*.36,f,S,"ALT ×1000",0,20,c/1e3,5),this.compass(r*.5,f+S*.15,S*.92,h,b),this.gauge(r*.64,f,S,"R.P.M. ×100",0,16,u/100,4),this.slipBall(r*.8,f,S,a.betaRad),n.mission){const _=n.mission;i.textAlign="center",i.font=`${Math.max(13,o*.022)}px Georgia, serif`,i.fillStyle=_.state==="failed"?"#ff7a5a":_.state==="complete"?"#b8e6a0":"#f0e2c4";const P=(_.distanceM/1e3).toFixed(1);i.fillText(`${_.text} — ${P} km`,r/2,o*.05)}if(n.approach){const _=n.approach;i.textAlign="center",i.font=`${Math.max(12,o*.019)}px Georgia, serif`,i.fillStyle=Math.abs(_.dev)<.25?"#b8e6a0":"#ffd98a",i.fillText(`Glide: ${_.dev>.25?"high":_.dev<-.25?"LOW":"good"} · ${_.speed==="ON SPD"?"speed good":_.speed.toLowerCase()}`,r/2,o*.05+22)}this.drawBombsight(n),a.stalled&&Math.floor(performance.now()/300)%2===0&&(i.fillStyle="rgba(255,80,60,0.9)",i.font="bold 20px Georgia, serif",i.textAlign="center",i.fillText("— STALL —",r/2,o*.3)),d&&(i.fillStyle="#ffd98a",i.font="15px Georgia, serif",i.textAlign="center",i.fillText("BLIP",r*.64,f+S+18)),this.input.mouseFly&&(i.fillStyle="rgba(240,223,174,0.6)",i.font="12px Georgia, serif",i.textAlign="center",i.fillText("MOUSE FLY",r/2,o-8)),i.fillStyle="#c9b98a",i.font=`${Math.max(11,o*.016)}px Georgia, serif`,i.textAlign="center",i.fillText(`ROUNDS ${n.ammo}`,r*.5,o*.985),n.hpFrac<1&&(i.fillStyle=n.hpFrac>.5?"#c9b98a":"#ff7a5a",i.fillText(n.hpFrac>.5?"AIRFRAME HOLED":"BADLY SHOT UP",r*.5,o*.755)),this.victories(n.kills)}drawBombsight(t){if(t.weapon?.kind!=="bomb")return;const e=this.ctx;if(e.textAlign="center",e.font="15px Georgia, serif",e.fillStyle=t.weapon.missiles>0?"#f0e2c4":"#a08a6a",e.fillText(`Cooper bombs: ${t.weapon.missiles} [F]`,this.w/2,this.h-28),t.ccip?.onScreen&&t.weapon.missiles>0){const{sx:n,sy:i}=t.ccip;e.strokeStyle="rgba(240,223,174,0.9)",e.lineWidth=2,e.beginPath(),e.moveTo(n-10,i),e.lineTo(n-3,i),e.moveTo(n+3,i),e.lineTo(n+10,i),e.moveTo(n,i-10),e.lineTo(n,i-3),e.moveTo(n,i+3),e.lineTo(n,i+10),e.stroke()}}victories(t){if(t<=0)return;const e=this.ctx;e.fillStyle="rgba(240,223,174,0.85)",e.font="16px Georgia, serif",e.textAlign="right",e.fillText(`VICTORIES  ${t}`,this.w-24,30)}gauge(t,e,n,i,a,r,o,l){const c=this.ctx,h=c.createRadialGradient(t-n*.3,e-n*.3,n*.2,t,e,n*1.15);h.addColorStop(0,"#d8b46a"),h.addColorStop(1,"#6d5423"),c.fillStyle=h,c.beginPath(),c.arc(t,e,n*1.12,0,Math.PI*2),c.fill(),c.fillStyle="#efe6cd",c.beginPath(),c.arc(t,e,n,0,Math.PI*2),c.fill();const d=Math.PI*.75,u=Math.PI*1.5;c.strokeStyle="#221a10",c.fillStyle="#221a10",c.textAlign="center",c.textBaseline="middle",c.font=`${Math.max(9,n*.22)}px Georgia, serif`;for(let g=a;g<=r;g+=l){const v=d+u*((g-a)/(r-a)),m=Math.cos(v),f=Math.sin(v);c.lineWidth=2,c.beginPath(),c.moveTo(t+m*n*.82,e+f*n*.82),c.lineTo(t+m*n*.95,e+f*n*.95),c.stroke(),c.fillText(String(g),t+m*n*.62,e+f*n*.62)}c.font=`${Math.max(8,n*.17)}px Georgia, serif`,c.fillText(i,t,e-n*.34);const p=d+u*Math.max(0,Math.min(1,(o-a)/(r-a)));c.strokeStyle="#101010",c.lineWidth=3,c.beginPath(),c.moveTo(t-Math.cos(p)*n*.15,e-Math.sin(p)*n*.15),c.lineTo(t+Math.cos(p)*n*.78,e+Math.sin(p)*n*.78),c.stroke(),c.fillStyle="#8a6d35",c.beginPath(),c.arc(t,e,n*.09,0,Math.PI*2),c.fill()}compass(t,e,n,i,a){const r=this.ctx,o=r.createRadialGradient(t-n*.3,e-n*.3,n*.2,t,e,n*1.15);o.addColorStop(0,"#d8b46a"),o.addColorStop(1,"#6d5423"),r.fillStyle=o,r.beginPath(),r.arc(t,e,n*1.12,0,Math.PI*2),r.fill(),r.fillStyle="#181614",r.beginPath(),r.arc(t,e,n,0,Math.PI*2),r.fill(),r.save(),r.translate(t,e),r.rotate(-i*Math.PI/180),r.fillStyle="#efe6cd",r.strokeStyle="#efe6cd",r.textAlign="center",r.textBaseline="middle",r.font=`${Math.max(10,n*.3)}px Georgia, serif`;const l=[["N",0],["E",90],["S",180],["W",270]];for(const[c,h]of l){const d=(h-90)*Math.PI/180;r.fillText(c,Math.cos(d)*n*.62,Math.sin(d)*n*.62)}for(let c=0;c<360;c+=30){const h=(c-90)*Math.PI/180;r.lineWidth=2,r.beginPath(),r.moveTo(Math.cos(h)*n*.82,Math.sin(h)*n*.82),r.lineTo(Math.cos(h)*n*.94,Math.sin(h)*n*.94),r.stroke()}if(r.restore(),r.strokeStyle="#ffd98a",r.lineWidth=3,r.beginPath(),r.moveTo(t,e-n*.98),r.lineTo(t,e-n*.72),r.stroke(),a!==void 0){const c=(a-i-90)*Math.PI/180;r.strokeStyle="#e8b64a",r.lineWidth=2.5,r.beginPath(),r.moveTo(t+Math.cos(c)*n*.2,e+Math.sin(c)*n*.2),r.lineTo(t+Math.cos(c)*n*.85,e+Math.sin(c)*n*.85),r.stroke(),r.fillStyle="#e8b64a",r.beginPath(),r.arc(t+Math.cos(c)*n*.85,e+Math.sin(c)*n*.85,2.5,0,Math.PI*2),r.fill()}}slipBall(t,e,n,i){const a=this.ctx;a.strokeStyle="#6d5423",a.lineWidth=n*.42,a.lineCap="round",a.beginPath(),a.arc(t,e-n*.9,n*1.5,Math.PI*.37,Math.PI*.63),a.stroke(),a.strokeStyle="#efe6cd",a.lineWidth=n*.32,a.beginPath(),a.arc(t,e-n*.9,n*1.5,Math.PI*.37,Math.PI*.63),a.stroke(),a.lineCap="butt";const r=Math.max(-1,Math.min(1,i*6)),o=Math.PI*.5+r*Math.PI*.1;a.fillStyle="#181614",a.beginPath(),a.arc(t+Math.cos(o)*n*1.5,e-n*.9+Math.sin(o)*n*1.5,n*.15,0,Math.PI*2),a.fill(),a.font=`${Math.max(8,n*.17)}px Georgia, serif`,a.fillStyle="#efe6cd",a.textAlign="center",a.fillText("SLIP",t,e+n*1.05)}}function pv(s,t,e){return t.spec.era==="modern"?new uv(s,t,e):new fv(s,t,e)}const mv={name:"Twin .303",rateHz:16,muzzleVelMs:745,dispersionRad:.01,magazine:500,damage:1,effectiveRangeM:280,tracerColor:16762995,muzzleOffsets:[-.35,.35]},gv={name:"M61A1",rateHz:100,muzzleVelMs:1035,dispersionRad:.004,magazine:511,damage:1,effectiveRangeM:1100,tracerColor:16746564,muzzleOffsets:[0]},ur=512,vv=9.80665,fr=.014;class _v{rounds=[];line;positions;colors;constructor(t){for(let n=0;n<ur;n++)this.rounds.push({active:!1,owner:-1,damage:0,life:0,color:new Et,pos:new R,prev:new R,vel:new R});this.positions=new Float32Array(ur*6),this.colors=new Float32Array(ur*6);const e=new ge;e.setAttribute("position",new be(this.positions,3)),e.setAttribute("color",new be(this.colors,3)),this.line=new zg(e,new Wo({vertexColors:!0,blending:ms,transparent:!0,depthWrite:!1})),this.line.frustumCulled=!1,t.add(this.line)}spawn(t,e,n,i,a){const r=this.rounds.find(l=>!l.active);if(!r)return;r.active=!0,r.owner=t,r.damage=e.damage,r.life=3,r.color.setHex(e.tracerColor),r.pos.copy(n),r.prev.copy(n);const o=i.clone().add(new R((Math.random()-.5)*2*e.dispersionRad,(Math.random()-.5)*2*e.dispersionRad,(Math.random()-.5)*2*e.dispersionRad)).normalize();r.vel.copy(a).addScaledVector(o,e.muzzleVelMs)}update(t,e,n){const i=new R,a=new R;for(const r of this.rounds)if(r.active){if(r.life-=t,r.prev.copy(r.pos),r.vel.y-=vv*t,r.pos.addScaledVector(r.vel,t),r.life<=0||r.pos.y<n(r.pos.x,r.pos.z)){r.active=!1;continue}for(const o of e){if(o.id===r.owner)continue;i.subVectors(r.pos,r.prev),a.subVectors(o.position,r.prev);const l=Math.max(i.lengthSq(),1e-6),c=Math.max(0,Math.min(1,a.dot(i)/l));if(a.addScaledVector(i,-c).lengthSq()<o.radiusM*o.radiusM){o.onHit(r.damage,r.owner),r.active=!1;break}}}this.rebuildGeometry()}rebuildGeometry(){let t=0;for(const n of this.rounds){if(!n.active)continue;const i=t*6;this.positions[i]=n.pos.x,this.positions[i+1]=n.pos.y,this.positions[i+2]=n.pos.z,this.positions[i+3]=n.pos.x-n.vel.x*fr,this.positions[i+4]=n.pos.y-n.vel.y*fr,this.positions[i+5]=n.pos.z-n.vel.z*fr,this.colors[i]=n.color.r,this.colors[i+1]=n.color.g,this.colors[i+2]=n.color.b,this.colors[i+3]=n.color.r*.25,this.colors[i+4]=n.color.g*.25,this.colors[i+5]=n.color.b*.25,t++}const e=this.line.geometry;e.setDrawRange(0,t*2),e.attributes.position.needsUpdate=!0,e.attributes.color.needsUpdate=!0}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.line.removeFromParent()}}class yv{constructor(t){this.spec=t,this.ammo=t.magazine}ammo;cooldown=0;muzzleIndex=0;reload(){this.ammo=this.spec.magazine,this.cooldown=0}regenFrac=0;regenerate(t,e){if(this.ammo>=this.spec.magazine)return;this.regenFrac+=e*t;const n=Math.floor(this.regenFrac);n>0&&(this.regenFrac-=n,this.ammo=Math.min(this.spec.magazine,this.ammo+n))}update(t,e,n,i,a,r,o){const l=1/this.spec.rateHz;if(this.cooldown=Math.max(this.cooldown-t,-l),!(!e||this.ammo<=0))for(;this.cooldown<=0&&this.ammo>0;){const c=this.spec.muzzleOffsets[this.muzzleIndex%this.spec.muzzleOffsets.length];this.muzzleIndex++;const h=new R(c,0,-2.5).applyQuaternion(a).add(i),d=new R(0,0,-1).applyQuaternion(a);o.spawn(n,this.spec,h,d,r),this.ammo--,this.cooldown+=l}}}function Mv(s,t){const e=1-s.decoyResistance;if(s.seeker!=="radar")return e;const n=s.notchGain??0,i=Ot.clamp(t,0,1);return Ot.clamp(e*(1-n+2*n*i),0,1)}const na={name:"AIM-9",seeker:"ir",guidance:"ir",accelMs2:230,burnS:5,maxSpeedMs:900,turnG:35,seekerConeRad:.7,lockRangeM:6e3,proxFuseM:9,damage:5,decoyResistance:.74},Sc={name:"R-73",seeker:"ir",guidance:"ir",accelMs2:240,burnS:4.6,maxSpeedMs:880,turnG:40,seekerConeRad:.85,lockRangeM:5500,proxFuseM:9,damage:5,decoyResistance:.5},pr={name:"AIM-120",seeker:"radar",guidance:"arh",accelMs2:300,burnS:6.5,maxSpeedMs:1250,turnG:30,seekerConeRad:1,lockRangeM:15e3,proxFuseM:12,damage:6,decoyResistance:.66,pitbullRangeM:5e3,notchGain:.5},xv={name:"R-77",seeker:"radar",guidance:"arh",accelMs2:280,burnS:6,maxSpeedMs:1150,turnG:28,seekerConeRad:1,lockRangeM:13e3,proxFuseM:12,damage:6,decoyResistance:.55,pitbullRangeM:4200,notchGain:.6},Sv={name:"R-27R",seeker:"radar",guidance:"sarh",accelMs2:290,burnS:6.5,maxSpeedMs:1200,turnG:24,seekerConeRad:.9,lockRangeM:14e3,proxFuseM:13,damage:7,decoyResistance:.6,supportGraceS:1.2,notchGain:.8},bv={name:"AIM-54",seeker:"radar",guidance:"arh",accelMs2:320,burnS:8,maxSpeedMs:1400,turnG:18,seekerConeRad:1,lockRangeM:24e3,proxFuseM:14,damage:8,decoyResistance:.7,pitbullRangeM:7e3,notchGain:.4},mr={name:"SA-8",seeker:"radar",guidance:"sarh",accelMs2:260,burnS:7,maxSpeedMs:950,turnG:22,seekerConeRad:1.2,lockRangeM:8e3,proxFuseM:15,damage:6,decoyResistance:.5,supportGraceS:.8,notchGain:.7},bc=9.80665,wv=18,gr=3.2;class Tv{constructor(t,e,n=Math.random){this.scene=t,this.fx=e,this.rng=n}missiles=[];flares=[];flareId=0;get activeMissiles(){return this.missiles.filter(t=>t.active).length}launch(t,e,n,i,a,r){const o=new xt(new Oe(.12,.12,2.4,6),new Fn({color:15921906}));o.geometry.rotateX(Math.PI/2),this.scene.add(o),this.missiles.push({active:!0,spec:t,ownerId:e,targetId:r,decoy:null,guided:!0,phase:t.guidance==="ir"?"heat":t.guidance==="sarh"?"illuminated":"datalink",seekerLive:t.guidance!=="arh",track:null,unsupportedS:0,pos:n.clone(),vel:a.clone().addScaledVector(i.clone().normalize(),30),age:0,smokeTimer:0,consideredFlares:new Set,mesh:o})}dropFlare(t,e,n,i="flare"){let a=null;a=new _s(new $i({color:i==="flare"?16765562:14211304,transparent:!0,opacity:i==="flare"?.95:.6})),a.scale.setScalar(i==="flare"?3.2:4.5),this.scene.add(a),this.flares.push({id:this.flareId++,ownerId:t,kind:i,pos:e.clone(),vel:n.clone().multiplyScalar(.55).add(new R((this.rng()-.5)*20,-22,(this.rng()-.5)*20)),life:gr,sprite:a})}inboundFor(t){for(const e of this.missiles)if(e.active&&e.guided&&!e.decoy&&e.targetId===t)return e;return null}views(){const t=[];for(const e of this.missiles)e.active&&t.push({ownerId:e.ownerId,targetId:e.targetId,spec:e.spec,position:e.pos,phase:e.phase});return t}update(t,e,n,i,a){for(const r of this.flares)r.life-=t,r.vel.y-=bc*.6*t,r.vel.multiplyScalar(1-.8*t),r.pos.addScaledVector(r.vel,t),r.sprite&&(r.sprite.position.copy(r.pos),r.sprite.material.opacity=Math.max(0,r.life/gr),r.life<=0&&(r.sprite.removeFromParent(),r.sprite.material.dispose()));this.flares=this.flares.filter(r=>r.life>0);for(const r of this.missiles){if(!r.active)continue;r.age+=t;const o=r.vel.length();r.age<r.spec.burnS&&o<r.spec.maxSpeedMs?r.vel.addScaledVector(r.vel.clone().normalize(),r.spec.accelMs2*t):r.vel.multiplyScalar(1-.05*t);const l=e.find(g=>g.id===r.targetId);let c=null;const h=r.spec.guidance,d=h==="ir"||!a||a(r.ownerId,r.targetId);if(r.decoy)c=r.decoy.life>0?r.decoy.pos:null,c||(r.guided=!1);else if(r.guided&&l?.alive){const g=r.vel.clone().normalize();let v=!0;if(h==="sarh")d?r.unsupportedS=0:(r.unsupportedS+=t,v=!1,r.unsupportedS>(r.spec.supportGraceS??1)&&(r.guided=!1));else if(h==="arh"&&!r.seekerLive){v=!1,r.track||(r.track={pos:l.position.clone(),vel:l.velocity.clone()}),d?(r.track.pos.copy(l.position),r.track.vel.copy(l.velocity)):r.track.pos.addScaledVector(r.track.vel,t);const m=r.spec.pitbullRangeM??4e3;if(r.pos.distanceTo(r.track.pos)<m){const f=l.position.clone().sub(r.pos),S=Math.acos(Ot.clamp(f.clone().normalize().dot(g),-1,1));f.length()<m*1.25&&S<=r.spec.seekerConeRad?(r.seekerLive=!0,v=!0):r.guided=!1}else{const f=r.pos.distanceTo(r.track.pos)/Math.max(o,150);c=r.track.pos.clone().addScaledVector(r.track.vel,f*.85)}}if(v&&r.guided){const m=l.position.clone().sub(r.pos),f=m.length();if(Math.acos(Ot.clamp(m.clone().normalize().dot(g),-1,1))>r.spec.seekerConeRad)r.guided=!1;else{const b=r.spec.seeker==="ir"?"flare":"chaff",_=1-Mv(r.spec,iv(r.pos,l.position,l.velocity));for(const P of this.flares){if(P.ownerId!==r.targetId||P.kind!==b||r.consideredFlares.has(P.id)||P.life<gr-1.2)continue;const C=P.pos.clone().sub(r.pos);if(!(C.length()>2500||Math.acos(Ot.clamp(C.normalize().dot(g),-1,1))>r.spec.seekerConeRad)&&(r.consideredFlares.add(P.id),this.rng()>_)){r.decoy=P;break}}if(r.decoy)c=r.decoy.pos;else{const P=f/Math.max(o,150);c=l.position.clone().addScaledVector(l.velocity,P*.85)}}}}else r.guided=!1;if(r.phase=r.decoy?"decoyed":r.guided?h==="ir"?"heat":h==="sarh"?"illuminated":r.seekerLive?"active":d?"datalink":"inertial":"lost",c){const g=r.vel.clone().normalize(),v=c.clone().sub(r.pos).normalize(),m=Math.acos(Ot.clamp(g.dot(v),-1,1)),f=r.spec.turnG*bc/Math.max(o,100)*t;if(m>1e-4){const S=new R().crossVectors(g,v).normalize();if(S.lengthSq()>.5){const b=new ze().setFromAxisAngle(S,Math.min(m,f));r.vel.applyQuaternion(b)}}}r.pos.addScaledVector(r.vel,t),r.mesh.position.copy(r.pos);const u=r.vel.clone().normalize();r.mesh.quaternion.setFromUnitVectors(new R(0,0,1),u),r.smokeTimer-=t,r.age<r.spec.burnS+1&&r.smokeTimer<=0&&(r.smokeTimer=.035,this.fx.spawn(r.pos.clone(),{size:1.3,growth:2.6,life:1.5,color:14211288,opacity:.45}));const p=r.decoy?r.decoy.pos:l?.alive?l.position:null;if(p&&r.pos.distanceTo(p)<r.spec.proxFuseM){this.detonate(r),!r.decoy&&l?.alive&&r.pos.distanceTo(l.position)<r.spec.proxFuseM*1.6&&i(l.id,r.spec.damage,r.ownerId);continue}(r.age>wv||r.pos.y<n(r.pos.x,r.pos.z))&&this.detonate(r)}}detonate(t){t.active=!1,this.fx.explosion(t.pos.clone()),t.mesh.removeFromParent();const e=t.mesh;e.geometry?.dispose(),e.material?.dispose()}dispose(){for(const t of this.missiles)t.active&&this.detonate(t);for(const t of this.flares)t.sprite&&(t.sprite.removeFromParent(),t.sprite.material.dispose());this.missiles=[],this.flares=[]}}const Kn=Math.PI/180,_o={f16:{name:"AN/APG-68",rwrSymbol:"16",searchRangeM:3e4,gimbalRad:60*Kn,canLock:!0},fa18:{name:"AN/APG-73",rwrSymbol:"18",searchRangeM:3e4,gimbalRad:60*Kn,canLock:!0},f14:{name:"AN/AWG-9",rwrSymbol:"14",searchRangeM:36e3,gimbalRad:65*Kn,canLock:!0},f22:{name:"AN/APG-77",rwrSymbol:"22",searchRangeM:36e3,gimbalRad:60*Kn,canLock:!0},mig29:{name:"N019",rwrSymbol:"29",searchRangeM:2e4,gimbalRad:55*Kn,canLock:!0},su27:{name:"N001",rwrSymbol:"27",searchRangeM:26e3,gimbalRad:60*Kn,canLock:!0},backfire:{name:"PN-AD",rwrSymbol:"B",searchRangeM:24e3,gimbalRad:45*Kn,canLock:!1},sa8:{name:"Land Roll",rwrSymbol:"8",searchRangeM:12e3,gimbalRad:Math.PI,canLock:!0}};function vr(s){return _o[s]??null}const Ev=45;class Av{constructor(t,e,n=Math.random){this.fx=t,this.era=e,this.rng=n}timer=2;update(t,e,n,i){if(!e)return this.timer=Math.min(this.timer,1.2),null;if(this.timer-=t,this.timer>0)return null;const a=this.era==="wwi";this.timer=a?1.1+this.rng()*1.5:.7+this.rng()*1.1;const r=a?130:90,o=n.position.clone().addScaledVector(n.velocity,.9+this.rng()*1).add(new R((this.rng()-.5)*2*r,(this.rng()-.5)*2*r*.7,(this.rng()-.5)*2*r));this.fx.spawn(o,{size:a?7:5,growth:a?4:6,life:a?2.2:1.4,color:a?1842204:3354668,opacity:.85}),this.fx.spawn(o,{size:2.5,growth:12,life:.25,color:16764006,opacity:.9});const l=o.distanceTo(n.position);return l<Ev&&i(1),l}}const Ri=90,Rv=.06;class Cv{lines=[];buffers=[];timer=0;material;constructor(t,e,n){this.material=new Wo({color:e,transparent:!0,opacity:n,depthWrite:!1});for(let i=0;i<2;i++){const a=new Float32Array(Ri*3),r=new ge;r.setAttribute("position",new be(a,3));const o=new Mh(r,this.material);o.frustumCulled=!1,o.visible=!1,t.add(o),this.buffers.push(a),this.lines.push(o)}}reset(t,e){for(const n of[0,1]){const i=new R(n===0?-e:e,0,.4).applyQuaternion(t.quaternion).add(t.position),a=this.buffers[n];for(let r=0;r<Ri;r++)a[r*3]=i.x,a[r*3+1]=i.y,a[r*3+2]=i.z}}update(t,e,n,i){if(this.timer-=t,this.timer>0)return;this.timer=Rv;let a=!1;for(const r of[0,1]){const o=this.buffers[r];o.copyWithin(3,0,(Ri-1)*3);const l=new R(r===0?-n:n,0,.4).applyQuaternion(e.quaternion).add(e.position);i?(o[0]=l.x,o[1]=l.y,o[2]=l.z):(o[0]=l.x,o[1]=l.y,o[2]=l.z,o[3]=l.x,o[4]=l.y,o[5]=l.z);const c=this.lines[r].geometry.getAttribute("position");c.needsUpdate=!0;const h=o[0]-o[(Ri-1)*3],d=o[1]-o[(Ri-1)*3+1],u=o[2]-o[(Ri-1)*3+2],p=h*h+d*d+u*u>25;this.lines[r].visible=i||p,a=a||this.lines[r].visible}}dispose(){for(const t of this.lines)t.removeFromParent(),t.geometry.dispose();this.material.dispose()}}function Pv(s){const t=s.sample;return s.spec.era==="modern"?t.altitudeM>5200||Math.abs(t.gLoad)>5.6:t.speedMs>s.spec.cruiseSpeedMs*1.22}const Ah=9.80665,Rh=.02,_r=20,wc=48,Iv=6;function Dv(s,t,e,n){const i=s.clone(),a=t.clone(),r=.1;for(let o=0;o<25;o+=r)if(a.y-=Ah*r,a.multiplyScalar(1-Rh*r),i.addScaledVector(a,r),i.y<=e(i.x,i.z))return n.copy(i),n.y=e(i.x,i.z),!0;return!1}class Lv{constructor(t,e){this.scene=t,this.fx=e}bombs=[];drop(t,e,n){const i=new xt(new Oe(.16,.1,1.6,6),new Ee({color:3817528}));i.geometry.rotateX(Math.PI/2),this.scene.add(i),this.bombs.push({active:!0,ownerId:t,pos:e.clone(),vel:n.clone(),mesh:i})}update(t,e,n,i){for(const a of this.bombs){if(!a.active)continue;a.vel.y-=Ah*t,a.vel.multiplyScalar(1-Rh*t),a.pos.addScaledVector(a.vel,t),a.mesh.position.copy(a.pos),a.vel.lengthSq()>1&&a.mesh.quaternion.setFromUnitVectors(new R(0,0,1),a.vel.clone().normalize());const r=e(a.pos.x,a.pos.z);if(!(a.pos.y>r)){a.active=!1,a.pos.y=r,a.mesh.removeFromParent(),a.mesh.geometry.dispose(),a.mesh.material.dispose(),this.fx.explosion(a.pos.clone()),this.fx.spawn(a.pos.clone(),{size:10,growth:26,life:1.2,color:7035456,opacity:.8}),i?.(a.pos);for(const o of n){const l=o.position.distanceTo(a.pos)-o.radiusM;if(l>wc)continue;const c=l<=_r?1:1-(l-_r)/(wc-_r);o.onHit(Math.max(1,Math.round(Iv*c)),a.ownerId)}}}this.bombs=this.bombs.filter(a=>a.active)}dispose(){for(const t of this.bombs)t.mesh.removeFromParent(),t.mesh.geometry.dispose(),t.mesh.material.dispose();this.bombs=[]}}const Ch=new R,ya=new ze;function Ia(s,t,e=1){const n=s.controls;ya.copy(s.quaternion).invert();const i=Ch.copy(t).sub(s.position).normalize().applyQuaternion(ya),a=Math.atan2(i.x,i.y),r=Math.hypot(i.x,i.y),o=Ot.clamp((r-.03)/.12,0,1),l=Math.cos(a);n.roll=Ot.clamp(a*1.6*e,-1,1)*o,n.pitch=Ot.clamp(Math.atan2(i.y,-i.z)*3.5*e*Math.max(.15,l),-1,1),n.yaw=Ot.clamp(i.x*.6,-.4,.4)}const Ci=new R,ia=new R;function Uv(s,t,e=new R){return Ci.copy(s.position).sub(t).setY(0),Ci.lengthSq()<1&&Ci.set(0,0,1),Ci.normalize(),ia.set(-Ci.z,0,Ci.x),ia.dot(s.velocity)<0&&ia.negate(),e.copy(s.position).addScaledVector(ia,2500)}class yr{constructor(t,e=.75){this.route=t,this.cruiseThrottle=e}wantsFire=!1;index=0;finished=!1;update(t,e,n,i){const a=e.controls;if(a.throttle=this.cruiseThrottle,a.afterburner=!1,a.brake=!1,i<150){a.roll=Ot.clamp(-e.sample.bankRad*2.5,-1,1),a.pitch=.8;return}if(this.finished){a.roll=Ot.clamp((.3-e.sample.bankRad)*1.5,-1,1),a.pitch=Ot.clamp((0-e.sample.pitchRad)*2+.06,-1,1);return}const r=this.route[this.index],o=r.clone().setY(e.position.y);Ia(e,o,.7),Math.hypot(r.x-e.position.x,r.z-e.position.z)<300&&(this.index++,this.index>=this.route.length&&(this.finished=!0))}}class Tc{constructor(t,e,n=.6){this.dest=t,this.ai=new ni(e,n)}wantsFire=!1;ai;set missileThreat(t){}update(t,e,n,i){if(n&&e.position.distanceTo(n.position)<3200){this.ai.update(t,e,n,i),this.wantsFire=this.ai.wantsFire;return}this.wantsFire=!1;const r=e.controls;if(r.throttle=1,r.afterburner=!0,r.brake=!1,i<200){r.roll=Ot.clamp(-e.sample.bankRad*2.5,-1,1),r.pitch=.9;return}const o=this.dest.clone().setY(e.position.y);Ia(e,o,.8)}}class Pi{constructor(t,e,n=.7,i=1){this.leader=e,this.slotSide=i,this.ai=new ni(t,n)}wantsFire=!1;mode="engage";ai;set missileThreat(t){this.ai.missileThreat=t}update(t,e,n,i){if(this.ai.missileThreat){this.ai.update(t,e,n,i),this.wantsFire=!1;return}const a=n?n.position.distanceTo(this.leader.position)<(this.mode==="cover"?3500:99999):!1;if(n&&a){this.ai.update(t,e,n,i),this.wantsFire=this.ai.wantsFire;return}this.wantsFire=!1;const r=e.controls,o=new R(60*this.slotSide,15,80).applyQuaternion(this.leader.quaternion).add(this.leader.position),l=e.position.distanceTo(o);if(i<200){r.roll=Ot.clamp(-e.sample.bankRad*2.5,-1,1),r.pitch=.8,r.throttle=1;return}Ia(e,o,l>400?.9:.45);const c=this.leader.sample.speedMs;r.throttle=Ot.clamp(c/Math.max(e.sample.speedMs,40)*.8+(l-120)/800,.35,1),r.afterburner=l>1500,r.brake=!1}}class ni{constructor(t,e=.7){this.gun=t,this.skill=e,this.maxPull=.55+.45*this.skill}wantsFire=!1;jinkSign=1;jinkTimer=0;aimWander=new R;wanderTimer=0;maxPull;missileThreat=null;update(t,e,n,i){const a=e.controls;this.wantsFire=!1,this.jinkTimer-=t,this.wanderTimer-=t;const r=e.sample.climbRateMs<0?-e.sample.climbRateMs:0,o=r>1?i/r:1/0;if(i<200||o<4){a.roll=Ot.clamp(-e.sample.bankRad*2.5,-1,1),a.pitch=1,a.yaw=0,a.throttle=1,a.afterburner=!0;return}if(this.missileThreat&&this.skill>=.5){Ia(e,Uv(e,this.missileThreat),1),a.pitch=Ot.clamp(a.pitch,-this.maxPull,this.maxPull),a.throttle=1,a.afterburner=!0,a.brake=!1;return}if(!n){a.roll=Ot.clamp((.35-e.sample.bankRad)*1.5,-1,1),a.pitch=Ot.clamp((0-e.sample.pitchRad)*2+.08,-1,1),a.throttle=.65,a.afterburner=!1;return}const l=e.position.distanceTo(n.position);if(this.wanderTimer<=0){this.wanderTimer=.7;const b=(1-this.skill)*60;this.aimWander.set((Math.random()-.5)*b,(Math.random()-.5)*b,(Math.random()-.5)*b)}const c=l/this.gun.muzzleVelMs,h=n.position.clone().addScaledVector(n.velocity,c).add(this.aimWander);ya.copy(e.quaternion).invert();const d=Ch.copy(h).sub(e.position).normalize().applyQuaternion(ya),u=Math.acos(Ot.clamp(-d.z,-1,1));if(-d.z<-.2&&l<700){this.jinkTimer<=0&&(this.jinkTimer=1.8+Math.random(),this.jinkSign=-this.jinkSign),a.roll=this.jinkSign,a.pitch=Math.min(.85,this.maxPull),a.yaw=0,a.throttle=1,a.afterburner=!0;return}const g=Math.atan2(d.x,d.y),v=Math.hypot(d.x,d.y),m=Ot.clamp((v-.03)/.12,0,1),f=Math.cos(g);a.roll=Ot.clamp(g*1.6,-1,1)*m,a.pitch=Ot.clamp(Math.atan2(d.y,-d.z)*3.5*Math.max(.15,f),-this.maxPull,this.maxPull),a.yaw=Ot.clamp(d.x*.6,-.4,.4);const S=l>this.gun.effectiveRangeM*1.5;a.throttle=S?1:.75,a.afterburner=S&&l>2e3,a.brake=!1,this.wantsFire=u<.05&&l<this.gun.effectiveRangeM}}const Ec=9.80665,Ph=1.225;function Ih(s){return Ph*Math.exp(-Math.max(0,s)/8500)}function xe(s,t,e){return s<t?t:s>e?e:s}function Nv(s,t,e){const n=xe((e-s)/(t-s),0,1);return n*n*(3-2*n)}function kv(s,t){const e=xe(s.cl0+s.clAlpha*t,-s.clMax,s.clMax),n=Nv(s.alphaStallRad,s.alphaStallRad+.15,Math.abs(t)),i=Math.sin(2*t)*.85,a=e*(1-n)+i*n,r=a*a/(Math.PI*s.aspectRatio*s.oswald),o=s.cd0+r+n*.18;return{cl:a,cd:o,stalled:n}}function Dh(s){const t=Math.max(216.65,288.15-.0065*Math.max(0,s));return 340.29*Math.sqrt(t/288.15)}const Fv=new R,Mr=new ze,Ov=new R;class Lh{spec;position=new R;quaternion=new ze;velocity=new R;angVelBody=new R;controls={pitch:0,roll:0,yaw:0,throttle:.7,afterburner:!1,brake:!1};lastSample={speedMs:0,altitudeM:0,alphaRad:0,betaRad:0,gLoad:1,headingRad:0,pitchRad:0,bankRad:0,mach:0,climbRateMs:0,stalled:!1,thrustN:0};gRate=0;alphaRate=0;prevAlpha=0;assists=!0;heldBank=null;heldPitch=null;constructor(t){this.spec=t}spawn(t,e,n,i,a=0){this.heldBank=null,this.heldPitch=null,this.gRate=0,this.alphaRate=0,this.prevAlpha=0,this.position.set(t,e,n),this.quaternion.setFromEuler(new Le(0,a,0,"YXZ"));const r=new R(0,0,-1).applyQuaternion(this.quaternion);this.velocity.copy(r.multiplyScalar(i)),this.angVelBody.set(0,0,0)}get sample(){return this.lastSample}step(t){const e=Math.max(1,Math.ceil(t/.004166666666666667)),n=t/e;for(let i=0;i<e;i++)this.substep(n)}substep(t){const e=this.spec,n=e.massKg,i=Ih(this.position.y),a=Math.max(this.velocity.length(),.5),o=.5*i*a*a*e.wingAreaM2;Mr.copy(this.quaternion).invert();const l=Fv.copy(this.velocity).applyQuaternion(Mr),c=Math.atan2(-l.y,-l.z),h=Math.asin(xe(l.x/a,-1,1));let d=this.controls.pitch,u=this.controls.roll,p=this.controls.yaw;const g=this.lastSample.gLoad;if(e.fbw){const ft=Math.abs(d)<.05&&this.assists;if(ft){const Ct=Math.abs(this.lastSample.bankRad)<1.75&&Math.abs(this.lastSample.pitchRad)<1.3;if(this.heldPitch===null||!Ct)d=xe(-this.angVelBody.x*.8,-.5,.5),Ct&&Math.abs(this.angVelBody.x)<.15&&(this.heldPitch=this.lastSample.pitchRad);else{const Jt=this.angVelBody.clone().applyQuaternion(this.quaternion),N=new R(0,Jt.y,0).applyQuaternion(Mr.copy(this.quaternion).invert()).x,me=xe((this.heldPitch-this.lastSample.pitchRad)*1.5,-.8,.8)+xe(N,-.6,.6);d=xe((me-this.angVelBody.x)*.9,-.6,.6)}}else this.heldPitch=null;const it=c+this.alphaRate*.16,bt=Math.max(0,it-e.fbw.alphaLimitRad)/.07,Rt=g+this.gRate*.18,kt=Math.max(0,Rt-(e.fbw.gLimit-.5))/.8;d=xe(d-bt-kt-(ft?0:this.angVelBody.x*.15),-1,1);let jt;if(Math.abs(u)<.05&&this.assists){if(this.controls.pitch>.1&&this.heldBank!==null){const Ct=this.lastSample.bankRad;if(Math.abs(Ct)>.26&&Math.abs(this.heldBank)<1.45){const Jt=Math.acos(xe(1/Math.max(g,1.05),.05,1)),N=Math.sign(Ct)*Math.min(Math.max(Math.abs(this.heldBank),Jt),1.45),me=1.1*t;this.heldBank+=xe(N-this.heldBank,-me,me)}}if(this.heldBank===null)jt=0,Math.abs(this.angVelBody.z)<.12&&(this.heldBank=this.lastSample.bankRad);else{let Ct=this.heldBank-this.lastSample.bankRad;Ct=Math.atan2(Math.sin(Ct),Math.cos(Ct)),jt=Math.abs(this.lastSample.pitchRad)<1.2?xe(-Ct*2.2,-1.5,1.5):0}}else this.heldBank=null,jt=-u*4.6;u=xe((this.angVelBody.z-jt)*.6,-1,1),p=xe(p+1*h+1.5*this.angVelBody.y-.6*this.angVelBody.z*c,-1,1)}let{cl:v,cd:m,stalled:f}=kv(e,c);this.controls.brake&&e.brakeDrag&&(m+=e.brakeDrag);const S=l.clone().divideScalar(a),b=new R(1,0,0).cross(S);b.lengthSq()>1e-8?b.normalize():b.set(0,1,0);const _=Ov.set(0,0,0);_.addScaledVector(b,o*v),_.addScaledVector(S,-o*m),_.x+=-o*.3*h;let P=0;const C=e.propulsion;if(C.kind==="prop"){const it=e.blipSwitch&&this.controls.brake?0:this.controls.throttle;P=Math.min(C.maxStaticThrustN,C.maxPowerW*C.propEfficiency*it/Math.max(a,8))}else P=C.milThrustN*this.controls.throttle,this.controls.afterburner&&C.abThrustN>0&&(P=C.abThrustN),P*=i/Ph;_.z-=P;const A=_.y/(n*Ec),I=_.applyQuaternion(this.quaternion);I.y-=n*Ec,this.velocity.addScaledVector(I,t/n),this.position.addScaledVector(this.velocity,t);const w=this.angVelBody,M=o*e.chordM,T=o*e.wingSpanM,D=2*a,L=1-.55*f;let B=M*(e.cm0+e.cmAlpha*c+e.cmDe*L*d);B-=M*e.pitchDamp*(w.x*e.chordM/D);let W=-T*(e.cnDr*p+e.cnBeta*h);W+=T*e.adverseYaw*u,W-=T*e.yawDamp*(w.y*e.wingSpanM/D);let V=-T*e.clDa*u;if(V+=T*e.dihedralEffect*h,V-=T*e.rollDamp*(w.z*e.wingSpanM/D),e.engineAngularMomentum!==0&&this.controls.throttle>.05){const ft=new R(0,0,-e.engineAngularMomentum),it=new R().crossVectors(w,ft).multiplyScalar(-1);B+=it.x,W+=it.y,V+=it.z}const Y=e.inertia,O=new R(w.x*Y.pitch,w.y*Y.yaw,w.z*Y.roll),J=new R().crossVectors(w,O);B-=J.x,W-=J.y,V-=J.z,w.x+=B/Y.pitch*t,w.y+=W/Y.yaw*t,w.z+=V/Y.roll*t;const Q=new ze(w.x*.5*t,w.y*.5*t,w.z*.5*t,0);Q.multiplyQuaternions(this.quaternion,Q),this.quaternion.x+=Q.x,this.quaternion.y+=Q.y,this.quaternion.z+=Q.z,this.quaternion.w+=Q.w,this.quaternion.normalize();const at=xe((A-this.lastSample.gLoad)/t,-60,60);this.gRate+=(at-this.gRate)*Math.min(1,t/.06);const dt=xe((c-this.prevAlpha)/t,-8,8);this.prevAlpha=c,this.alphaRate+=(dt-this.alphaRate)*Math.min(1,t/.05);const Bt=new R(0,0,-1).applyQuaternion(this.quaternion),q=new R(1,0,0).applyQuaternion(this.quaternion),et=new R(0,1,0).applyQuaternion(this.quaternion);this.lastSample={speedMs:this.velocity.length(),altitudeM:this.position.y,alphaRad:c,betaRad:h,gLoad:A,headingRad:Math.atan2(Bt.x,-Bt.z),pitchRad:Math.asin(xe(Bt.y,-1,1)),bankRad:Math.atan2(-q.y,et.y),mach:this.velocity.length()/Dh(this.position.y),climbRateMs:this.velocity.y,stalled:f>.4,thrustN:P}}}const rs=9.80665;function Bv(s){const t=s.era==="modern"?{pitchRate:1.15,rollRate:3.1,yawRate:.45,gMax:9,vMax:290,vMaxAb:390,vCorner:130,vMin:75}:{pitchRate:.95,rollRate:2,yawRate:.5,gMax:4.5,vMax:s.cruiseSpeedMs*1.25,vMaxAb:s.cruiseSpeedMs*1.25,vCorner:30,vMin:17},e={f16:{rollRate:3.4},fa18:{pitchRate:1.3,rollRate:2.7,gMax:7.5,vMax:265,vMaxAb:350,vCorner:110,vMin:66},f22:{pitchRate:1.2,rollRate:2.4,vMax:330,vMaxAb:470,vCorner:150,vMin:80},f14:{pitchRate:.9,rollRate:2.1,gMax:7.5,vMax:305,vMaxAb:430,vCorner:145,vMin:85},"sopwith-camel":{rollRate:2.4,pitchRate:1.05},"fokker-dr1":{pitchRate:1.12,rollRate:2.2,vMax:s.cruiseSpeedMs*1.18},spad13:{rollRate:1.7,gMax:5,vMax:s.cruiseSpeedMs*1.35,vCorner:36},"fokker-d7":{pitchRate:1.05,vMin:14,vCorner:26},se5a:{rollRate:1.8,vMax:s.cruiseSpeedMs*1.32,vCorner:34},albatros:{rollRate:1.9,vMax:s.cruiseSpeedMs*1.3}};return{...t,...e[s.id]}}const zv=new R,xr=new R,sa=new ze,Gv=new R(0,1,0);class Hv{spec;position=new R;quaternion=new ze;velocity=new R;controls={pitch:0,roll:0,yaw:0,throttle:.7,afterburner:!1,brake:!1};tuning;rates=new R;lastSample={speedMs:0,altitudeM:0,alphaRad:0,betaRad:0,gLoad:1,headingRad:0,pitchRad:0,bankRad:0,mach:0,climbRateMs:0,stalled:!1,thrustN:0};constructor(t){this.spec=t,this.tuning=Bv(t)}get sample(){return this.lastSample}spawn(t,e,n,i,a=0){this.position.set(t,e,n),this.quaternion.setFromEuler(new Le(0,a,0,"YXZ"));const r=new R(0,0,-1).applyQuaternion(this.quaternion);this.velocity.copy(r.multiplyScalar(i)),this.rates.set(0,0,0)}step(t){const e=this.tuning,n=this.controls,i=Math.max(this.velocity.length(),5),a=Ot.clamp((i-e.vMin*.6)/(e.vCorner-e.vMin*.6),.25,1),r=this.lastSample.bankRad,o=Math.sin(r),l=Math.max(0,n.pitch)*Math.abs(o);if(Math.abs(r)>.09&&i>e.vMin*.8){const L=Math.tan(Ot.clamp(r,-1.42,1.42)),B=1+2.2*l,W=e.gMax*rs/i*1.05,V=Ot.clamp(-2.2*(rs*L/i)*B*a,-W,W);sa.setFromAxisAngle(Gv,V*t),this.quaternion.premultiply(sa)}const c=a*(1-.62*l),h=1-Math.exp(-t/.09);this.rates.x+=(n.pitch*e.pitchRate*c-this.rates.x)*h,this.rates.z+=(-n.roll*e.rollRate*a-this.rates.z)*h,this.rates.y+=(-n.yaw*e.yawRate*a-this.rates.y)*h;const d=new ze(this.rates.x*.5*t,this.rates.y*.5*t,this.rates.z*.5*t,0);d.multiplyQuaternions(this.quaternion,d),this.quaternion.x+=d.x,this.quaternion.y+=d.y,this.quaternion.z+=d.z,this.quaternion.w+=d.w,this.quaternion.normalize();const u=new R(0,0,-1).applyQuaternion(this.quaternion),p=zv.copy(this.velocity).divideScalar(i),g=Math.acos(Ot.clamp(p.dot(u),-1,1));let v=0;if(g>1e-4){const L=e.gMax*rs/i*a;v=Math.min(g*6,L),xr.crossVectors(p,u).normalize(),xr.lengthSq()>.5&&(sa.setFromAxisAngle(xr,v*t),p.applyQuaternion(sa))}const m=Math.asin(Ot.clamp(p.y,-1,1));if(i<e.vMin*1.15&&m>-.5){const L=(1-i/(e.vMin*1.15))*.45;p.y-=L*t,p.normalize()}const f=Ih(this.position.y)/1.225;let S=0;const b=this.spec.propulsion;b.kind==="prop"?S=this.spec.blipSwitch&&n.brake?0:b.maxStaticThrustN*n.throttle:S=(n.afterburner?b.abThrustN:b.milThrustN*n.throttle)*f;const _=b.kind==="jet"&&n.afterburner?e.vMaxAb:e.vMax,C=(b.kind==="jet"?n.afterburner?b.abThrustN:b.milThrustN:b.maxStaticThrustN)/(_*_),A=1+v*i/rs;let I=C*i*i*(1+.12*Math.max(0,A-1.5));n.brake&&this.spec.brakeDrag&&(I*=2.2);const w=(S-I)/this.spec.massKg-rs*Math.sin(m),M=Math.max(i+w*t,e.vMin*.55);this.velocity.copy(p).multiplyScalar(M),this.position.addScaledVector(this.velocity,t);const T=new R(1,0,0).applyQuaternion(this.quaternion),D=new R(0,1,0).applyQuaternion(this.quaternion);this.lastSample={speedMs:M,altitudeM:this.position.y,alphaRad:g*Ot.clamp(u.y-p.y>=0?1:-1,-1,1),betaRad:0,gLoad:A,headingRad:Math.atan2(u.x,-u.z),pitchRad:Math.asin(Ot.clamp(u.y,-1,1)),bankRad:Math.atan2(-T.y,D.y),mach:M/Dh(this.position.y),climbRateMs:this.velocity.y,stalled:M<e.vMin,thrustN:S}}}function Ae(s){return new Ee({color:s,flatShading:!0})}function In(s,t,e,n){return new xt(new re(s,t,e),Ae(n))}function Sr(s,t,e,n,i){const a=new re(s,t,e),r=a.attributes.position;for(let o=0;o<r.count;o++){r.setZ(o,r.getZ(o)+Math.abs(r.getX(o))*n);const l=1-Math.abs(r.getX(o))/(s/2)*.45;r.setZ(o,r.getZ(o)*Math.max(l,.4)+Math.abs(r.getX(o))*n*.25)}return a.computeVertexNormals(),new xt(a,Ae(i))}function Uh(){const s=new _s(new $i({color:16768392,transparent:!0,opacity:.95,blending:ms,depthWrite:!1}));return s.scale.setScalar(1.6),s.visible=!1,s.name="muzzleFlash",s}function Ac(s){const t=new Fe,e=s.id==="fokker-dr1",n=s.id==="spad13",i=s.id==="fokker-d7",a=s.id==="se5a",r=s.id==="albatros",o=e?11542560:n?11573858:i?5597262:a?7039812:r?10257492:10126409,l=e?3:2,c=s.id==="sopwith-camel"||n||a,h=s.wingSpanM,d=In(.95,1,2.4,o);d.position.set(0,0,-1.2),t.add(d);const u=new re(.9,.95,3.6),p=u.attributes.position;for(let A=0;A<p.count;A++)p.getZ(A)>1&&(p.setX(A,p.getX(A)*.35),p.setY(A,p.getY(A)*.45));u.computeVertexNormals();const g=new xt(u,Ae(o));g.position.set(0,.02,1.8),t.add(g);for(let A=0;A<l;A++){const I=In(h-A*.5,.13,1.45,o);if(I.position.set(0,-.35+A*.85,-.7-A*.18),t.add(I),c&&A===l-1)for(const w of[-h*.32,h*.32]){const M=new xt(new Li(.5,16),Ae(1718922));M.rotation.x=-Math.PI/2,M.position.set(w,.075,-.7-A*.18);const T=new xt(new Li(.32,16),Ae(15790320));T.rotation.x=-Math.PI/2,T.position.set(w,.078,M.position.z);const D=new xt(new Li(.15,16),Ae(11542560));D.rotation.x=-Math.PI/2,D.position.set(w,.081,M.position.z),t.add(M,T,D)}}for(const A of[-h*.34,h*.34]){const I=In(.07,(l-1)*.85+.2,.07,4864808);I.position.set(A,-.35+(l-1)*.425,-.7),t.add(I)}const v=In(2.5,.09,1.05,o);v.position.set(0,.12,3.1),t.add(v);const m=new re(.09,1,1.05),f=m.attributes.position;for(let A=0;A<f.count;A++)f.setZ(A,f.getZ(A)+Math.max(0,f.getY(A))*.5);m.computeVertexNormals();const S=new xt(m,Ae(e?15790320:o));S.name="fin",S.position.set(0,.6,3.2),t.add(S);const b=n||i||a||r?new xt(new re(.95,.9,.6),Ae(7237234)):new xt(new Oe(.58,.52,.7,12),Ae(7237234));b.rotation.x=Math.PI/2,b.position.set(0,0,-2.65),t.add(b);const _=new xt(new Li(1.35,24),new Fn({color:3355443,transparent:!0,opacity:.22,side:rn}));_.position.set(0,0,-3.05),_.name="propDisc",t.add(_);for(const A of[-.55,.55]){const I=In(.06,.7,.06,4864808);I.position.set(A,-.8,-1),t.add(I)}const P=In(1.4,.08,.5,o);P.position.set(0,-1.12,-1),t.add(P);const C=Uh();return C.position.set(0,.45,-2.2),t.add(C),t}function Rc(s){const t=new Fe,e=s.id==="mig29"||s.id==="su27",n=s.id==="su27",i=s.id==="fa18",a=s.id==="f22",r=s.id==="f14",o=n?8230061:e?6122357:i?10134701:a?7569031:r?9344930:9147809,l=n?6256272:e?4608603:i?8358290:a?6187121:r?7765898:7831692,c=new Oe(.62,.55,9.6,10);c.rotateX(Math.PI/2);const h=new xt(c,Ae(o));h.position.z=.4,t.add(h);const d=new xt(new _a(.6,2.8,10),Ae(o));d.rotation.x=-Math.PI/2,d.position.z=-5.7,t.add(d);const u=new xt(new Pa(.58,12,8),new Ee({color:2768213}));if(u.scale.set(.85,.75,2),u.position.set(0,.55,-2.9),t.add(u),e||i||a||r)for(const b of e?[-.75,.75]:r?[-.85,.85]:[-.58,.58]){const _=new Oe(e?.42:.38,e?.4:.36,6.2,8);_.rotateX(Math.PI/2);const P=new xt(_,Ae(l));P.position.set(b,-.25,2),t.add(P)}else{const b=new Oe(.42,.46,2.6,8);b.rotateX(Math.PI/2);const _=new xt(b,Ae(l));_.position.set(0,-.55,-1),t.add(_)}if(r)for(const b of[-1,1]){const _=Sr(9,.16,3.1,.4,o);_.position.x=b*4.2;const P=new Fe;P.name=b<0?"swingL":"swingR",P.add(_),P.position.set(b*.9,-.05,.9),t.add(P)}else{const b=Sr(9.6,.16,3.6,.55,o);b.position.set(0,-.08,.6),t.add(b)}for(const b of[-4.7,4.7]){const _=new Oe(.09,.09,2.6,6);_.rotateX(Math.PI/2);const P=new xt(_,Ae(15263976));P.position.set(b,-.08,1),t.add(P)}const p=Sr(4.6,.12,1.8,.5,o);p.position.set(0,-.05,4.7),t.add(p);const g=(b,_)=>{const P=new re(.12,2.5,2.1),C=P.attributes.position;for(let I=0;I<C.count;I++)C.setZ(I,C.getZ(I)+Math.max(0,C.getY(I))*.85);P.computeVertexNormals();const A=new xt(P,Ae(l));return A.name="fin",A.position.set(b,1.3,3.9),A.rotation.z=_,A};e?t.add(g(-.75,.16),g(.75,-.16)):i?t.add(g(-.62,.35),g(.62,-.35)):a?t.add(g(-.7,.42),g(.7,-.42)):r?t.add(g(-.85,.06),g(.85,-.06)):t.add(g(0,0)),a&&t.scale.setScalar(1.15),r&&t.scale.setScalar(1.3),n&&t.scale.setScalar(1.2);const v=new xt(new _a(.45,2.4,8),new Fn({color:16742178,transparent:!0,opacity:.85}));v.rotation.x=Math.PI/2,v.position.set(0,0,6.7),v.visible=!1,v.name="abFlame",t.add(v);const m=new Fe;m.name="gear";const f=(b,_)=>{const P=In(.1,1,.1,9080726);P.position.set(b,-1,_);const C=In(.22,.5,.5,1842204);C.position.set(b,-1.55,_),m.add(P,C)};f(0,-3.4),f(-1.15,1.3),f(1.15,1.3),m.visible=!1,t.add(m);const S=Uh();return S.position.set(-.45,.1,-4.6),t.add(S),t}function Vv(s){if(s.id==="gotha"||s.id==="backfire"){const t=s.era==="wwi"?2.4:2.1,e={...s,wingSpanM:s.wingSpanM/t},n=s.era==="wwi"?Ac(e):Rc(e);return n.scale.setScalar(t),n}return s.era==="wwi"?Ac(s):Rc(s)}function Je(s){return s.era==="wwi"?mv:gv}function Cc(s){return s.id==="gotha"?24:s.id==="backfire"?16:s.id==="su27"?9:s.era==="wwi"?14:7}const Wv={f16:{ir:na,irCount:4,bvr:pr,bvrCount:2,bombs:4,decoys:30},fa18:{ir:na,irCount:2,bvr:pr,bvrCount:4,bombs:6,decoys:30},f22:{ir:na,irCount:2,bvr:pr,bvrCount:6,bombs:2,decoys:24},f14:{ir:na,irCount:4,bvr:bv,bvrCount:4,bombs:4,decoys:30},mig29:{ir:Sc,irCount:4,bvr:xv,bvrCount:2,bombs:0,decoys:30},su27:{ir:Sc,irCount:6,bvr:Sv,bvrCount:4,bombs:0,decoys:40},backfire:{ir:null,irCount:0,bvr:null,bvrCount:0,bombs:0,decoys:30}};function $v(s){const t=Wv[s.id];return t||{ir:null,irCount:0,bvr:null,bvrCount:0,bombs:4,decoys:0}}class qv{constructor(t,e,n,i,a=1,r=!1){this.id=t,this.effects=i,this.side=a,this.model=r?new Hv(n):new Lh(n),this.mesh=Vv(n),e.add(this.mesh),this.gun=new yv(Je(n)),this.maxHp=Cc(n),this.hp=this.maxHp;const o=$v(n);this.missileSpec=o.ir,this.bvrSpec=o.bvr,this.missileCap=o.irCount,this.bvrCap=o.bvrCount,this.bombCap=o.bombs,this.decoyCap=o.decoys,this.rearm()}model;mesh;gun;maxHp;hp;alive=!0;lastHitBy=-1;missileSpec;bvrSpec;missiles=0;bvrMissiles=0;flares=0;chaff=0;missileCap=4;bvrCap=2;decoyCap=30;bombs=0;bombCap=4;smokeTimer=0;rearm(){this.bombs=this.bombCap,this.missileSpec&&(this.missiles=this.missileCap,this.bvrMissiles=this.bvrCap,this.flares=this.decoyCap,this.chaff=this.decoyCap)}applyPerks(t){this.maxHp=Math.round(Cc(this.spec)*t.hpMult),this.hp=this.maxHp,this.missileSpec&&(this.missileCap+=t.missileBonus),this.bvrSpec&&(this.bvrCap+=t.bvrBonus),this.decoyCap>0&&(this.decoyCap+=t.decoyBonus),this.rearm()}get spec(){return this.model.spec}get radiusM(){return this.spec.wingSpanM*.55}hit(t,e){this.alive&&(this.hp-=t,this.lastHitBy=e,this.effects.spawn(this.model.position.clone(),{size:2.5,growth:4,life:.5,color:16768392,opacity:.8}),this.hp<=0&&this.kill())}kill(){if(!this.alive)return;this.alive=!1;const t=this.model.controls;t.pitch=0,t.roll=.3,t.yaw=0,t.throttle=0,t.afterburner=!1,t.brake=!1,this.effects.explosion(this.model.position.clone())}respawn(t,e,n,i,a){this.alive=!0,this.hp=this.maxHp,this.lastHitBy=-1,this.gun.reload(),this.rearm(),this.model.spawn(t,e,n,i,a),this.mesh.visible=!0}updateEffects(t){if(this.smokeTimer-=t,(this.hp<=this.maxHp*.5||!this.alive)&&this.smokeTimer<=0){this.smokeTimer=this.alive?.09:.05;const n=this.model.position.clone();this.alive||this.effects.spawn(n,{size:3,growth:6,life:1.2,color:16740384,opacity:.75}),this.effects.spawn(n,{size:this.alive?2.2:4,growth:5,life:1.8,color:1842204,opacity:.55})}}dispose(){this.mesh.removeFromParent(),this.mesh.traverse(t=>{const e=t;e.geometry&&e.geometry.dispose();const n=e.material;Array.isArray(n)?n.forEach(i=>i.dispose()):n?.dispose()})}}const qo={id:"fokker-dr1",name:"Fokker Dr.I",era:"wwi",massKg:585,inertia:{pitch:1700,yaw:2600,roll:1400},wingAreaM2:18.7,wingSpanM:7.2,chordM:2.6,aspectRatio:2.77,oswald:.7,cl0:.15,clAlpha:4,clMax:1.5,alphaStallRad:.29,cd0:.046,cmDe:.15,clDa:.05,cnDr:.07,adverseYaw:.015,cmAlpha:-.3,cm0:.013,cnBeta:.1,dihedralEffect:.06,pitchDamp:8,rollDamp:.5,yawDamp:.35,engineAngularMomentum:1300,blipSwitch:!0,propulsion:{kind:"prop",maxPowerW:82e3,propEfficiency:.75,maxStaticThrustN:2600},cruiseSpeedMs:38},Xo={id:"sopwith-camel",name:"Sopwith Camel",era:"wwi",massKg:660,inertia:{pitch:1900,yaw:2900,roll:1700},wingAreaM2:21.5,wingSpanM:8.5,chordM:2.5,aspectRatio:3.36,oswald:.72,cl0:.14,clAlpha:4.2,clMax:1.4,alphaStallRad:.27,cd0:.045,cmDe:.14,clDa:.055,cnDr:.07,adverseYaw:.018,cmAlpha:-.26,cm0:.012,cnBeta:.09,dihedralEffect:.05,pitchDamp:6.5,rollDamp:.5,yawDamp:.32,engineAngularMomentum:1550,blipSwitch:!0,propulsion:{kind:"prop",maxPowerW:97e3,propEfficiency:.75,maxStaticThrustN:2900},cruiseSpeedMs:42},Yo={id:"spad13",name:"SPAD S.XIII",era:"wwi",massKg:845,inertia:{pitch:2300,yaw:3400,roll:2e3},wingAreaM2:21.1,wingSpanM:8.1,chordM:2.4,aspectRatio:3.1,oswald:.72,cl0:.13,clAlpha:4.3,clMax:1.35,alphaStallRad:.26,cd0:.04,cmDe:.15,clDa:.05,cnDr:.07,adverseYaw:.012,cmAlpha:-.32,cm0:.012,cnBeta:.1,dihedralEffect:.045,pitchDamp:8,rollDamp:.55,yawDamp:.35,engineAngularMomentum:260,propulsion:{kind:"prop",maxPowerW:164e3,propEfficiency:.76,maxStaticThrustN:3400},cruiseSpeedMs:50},Ko={id:"fokker-d7",name:"Fokker D.VII",era:"wwi",massKg:700,inertia:{pitch:2e3,yaw:3e3,roll:1700},wingAreaM2:20.5,wingSpanM:8.9,chordM:2.3,aspectRatio:3.86,oswald:.74,cl0:.18,clAlpha:4.4,clMax:1.65,alphaStallRad:.31,cd0:.044,cmDe:.16,clDa:.052,cnDr:.07,adverseYaw:.013,cmAlpha:-.24,cm0:.013,cnBeta:.1,dihedralEffect:.05,pitchDamp:8.5,rollDamp:.52,yawDamp:.34,engineAngularMomentum:350,propulsion:{kind:"prop",maxPowerW:138e3,propEfficiency:.75,maxStaticThrustN:3100},cruiseSpeedMs:46},jo={id:"se5a",name:"S.E.5a",era:"wwi",massKg:880,inertia:{pitch:2500,yaw:3600,roll:2100},wingAreaM2:22.7,wingSpanM:8.1,chordM:2.5,aspectRatio:3.24,oswald:.73,cl0:.14,clAlpha:4.3,clMax:1.4,alphaStallRad:.27,cd0:.041,cmDe:.15,clDa:.05,cnDr:.07,adverseYaw:.011,cmAlpha:-.34,cm0:.012,cnBeta:.11,dihedralEffect:.05,pitchDamp:8.5,rollDamp:.55,yawDamp:.36,engineAngularMomentum:240,propulsion:{kind:"prop",maxPowerW:149e3,propEfficiency:.76,maxStaticThrustN:3200},cruiseSpeedMs:49},Ma={id:"albatros",name:"Albatros D.Va",era:"wwi",massKg:730,inertia:{pitch:2100,yaw:3100,roll:1800},wingAreaM2:21.2,wingSpanM:9,chordM:2.4,aspectRatio:3.75,oswald:.73,cl0:.15,clAlpha:4.3,clMax:1.45,alphaStallRad:.28,cd0:.042,cmDe:.15,clDa:.05,cnDr:.07,adverseYaw:.013,cmAlpha:-.28,cm0:.012,cnBeta:.1,dihedralEffect:.05,pitchDamp:8,rollDamp:.53,yawDamp:.34,engineAngularMomentum:320,propulsion:{kind:"prop",maxPowerW:134e3,propEfficiency:.75,maxStaticThrustN:3e3},cruiseSpeedMs:47},Nh={id:"gotha",name:"Gotha G.V",era:"wwi",massKg:3600,inertia:{pitch:26e3,yaw:38e3,roll:3e4},wingAreaM2:89.5,wingSpanM:23.7,chordM:3.9,aspectRatio:6.3,oswald:.75,cl0:.2,clAlpha:4.6,clMax:1.4,alphaStallRad:.24,cd0:.05,cmDe:.1,clDa:.02,cnDr:.05,adverseYaw:.01,cmAlpha:-.4,cm0:.015,cnBeta:.12,dihedralEffect:.06,pitchDamp:12,rollDamp:.8,yawDamp:.5,engineAngularMomentum:0,propulsion:{kind:"prop",maxPowerW:388e3,propEfficiency:.72,maxStaticThrustN:9200},cruiseSpeedMs:32},kh=[qo,Xo,Yo,Ko,jo,Ma],Gn={id:"f16",name:"F-16C Viper",era:"modern",massKg:12e3,inertia:{pitch:75674,yaw:85552,roll:12875},wingAreaM2:27.9,wingSpanM:9.45,chordM:3.45,aspectRatio:3.2,oswald:.85,cl0:.05,clAlpha:3.7,clMax:1.6,alphaStallRad:.52,cd0:.018,cmDe:.5,clDa:.06,cnDr:.06,adverseYaw:.002,cmAlpha:-.08,cm0:.004,cnBeta:.12,dihedralEffect:.01,pitchDamp:7,rollDamp:.4,yawDamp:.35,engineAngularMomentum:0,fbw:{alphaLimitRad:.44,gLimit:9},brakeDrag:.055,propulsion:{kind:"jet",milThrustN:76e3,abThrustN:129e3},cruiseSpeedMs:180},Fh={...Gn,id:"fa18",name:"F/A-18C Hornet",massKg:16800,inertia:{pitch:11e4,yaw:125e3,roll:22e3},wingAreaM2:37.2,wingSpanM:11.4,chordM:3.5,aspectRatio:3.5,cd0:.02,clMax:1.8,alphaStallRad:.61,fbw:{alphaLimitRad:.56,gLimit:7.5},brakeDrag:.05,propulsion:{kind:"jet",milThrustN:97e3,abThrustN:158e3},cruiseSpeedMs:170},xa={...Gn,id:"mig29",name:"MiG-29 Fulcrum",massKg:12500,inertia:{pitch:79e3,yaw:89e3,roll:14500},wingAreaM2:38,wingSpanM:11.36,chordM:3.35,aspectRatio:3.4,cd0:.021,fbw:{alphaLimitRad:.42,gLimit:9},propulsion:{kind:"jet",milThrustN:99e3,abThrustN:163e3},cruiseSpeedMs:175},Oh={...Gn,id:"f22",name:"F-22A Raptor",massKg:19700,inertia:{pitch:165e3,yaw:19e4,roll:38e3},wingAreaM2:78,wingSpanM:13.6,chordM:5.1,aspectRatio:2.36,cd0:.015,clMax:1.7,alphaStallRad:.6,fbw:{alphaLimitRad:.6,gLimit:9},brakeDrag:.05,propulsion:{kind:"jet",milThrustN:232e3,abThrustN:312e3},cruiseSpeedMs:220},Bh={...Gn,id:"f14",name:"F-14B Tomcat",massKg:27700,inertia:{pitch:31e4,yaw:36e4,roll:82e3},wingAreaM2:94,wingSpanM:19.5,chordM:4.9,aspectRatio:4.05,cd0:.021,clMax:1.5,alphaStallRad:.42,fbw:{alphaLimitRad:.38,gLimit:7.5},brakeDrag:.06,propulsion:{kind:"jet",milThrustN:13e4,abThrustN:214e3},cruiseSpeedMs:210},Zo={...Gn,id:"su27",name:"Su-27 Flanker",massKg:23e3,inertia:{pitch:23e4,yaw:27e4,roll:52e3},wingAreaM2:62,wingSpanM:14.7,chordM:4.6,aspectRatio:3.5,cd0:.019,clMax:1.7,alphaStallRad:.52,fbw:{alphaLimitRad:.5,gLimit:9},brakeDrag:.05,propulsion:{kind:"jet",milThrustN:15e4,abThrustN:245e3},cruiseSpeedMs:200},zh={...Gn,id:"backfire",name:"Tu-22M Backfire",massKg:58e3,inertia:{pitch:9e5,yaw:11e5,roll:4e5},wingAreaM2:175,wingSpanM:23.3,chordM:7.5,aspectRatio:3.1,cd0:.024,clMax:1.4,alphaStallRad:.3,fbw:{alphaLimitRad:.26,gLimit:2.5},brakeDrag:.04,propulsion:{kind:"jet",milThrustN:49e4,abThrustN:49e4},cruiseSpeedMs:235},Gh=[Gn,Fh,Bh,Oh];function Jo(){return typeof window<"u"&&(navigator.maxTouchPoints>0||"ontouchstart"in window)}const aa=56,br=84;class Xv{constructor(t,e){this.input=e,this.root=document.createElement("div"),this.root.className="touch-ui",this.root.innerHTML=`
      <div class="tstick-zone"></div>
      <div class="tstick-base"></div>
      <div class="tstick-knob"></div>
      <div class="tthrottle"><div class="tthrottle-fill"></div><span>THR</span></div>
      <button class="tbtn tfire">FIRE</button>
      <button class="tbtn tab">AB</button>
      <button class="tbtn tbrk">BRK</button>
      <button class="tbtn twpn">WPN</button>
      <button class="tbtn tflr">FLR</button>
      <button class="tbtn tlck">LCK</button>
      <button class="tbtn twm">WM</button>
      <button class="tbtn tmenu">☰</button>
      <button class="tbtn tcam">CAM</button>`,t.appendChild(this.root);const n=i=>this.root.querySelector(i);this.base=n(".tstick-base"),this.knob=n(".tstick-knob"),this.fill=n(".tthrottle-fill"),this.abBtn=n(".tab"),this.bindStick(n(".tstick-zone")),this.bindThrottle(n(".tthrottle")),this.bindHold(n(".tfire"),i=>{this.firing=i}),this.bindHold(n(".tbrk"),i=>{this.brake=i}),n(".tab").addEventListener("pointerdown",i=>{i.preventDefault(),this.input.afterburner=!this.input.afterburner}),n(".twpn").addEventListener("pointerdown",i=>{i.preventDefault(),this.input.weaponToggleRequested=!0,this.input.lockRequested=!0}),n(".tflr").addEventListener("pointerdown",i=>{i.preventDefault(),this.input.flareRequested=!0}),n(".tlck").addEventListener("pointerdown",i=>{i.preventDefault(),this.input.lockRequested=!0}),n(".twm").addEventListener("pointerdown",i=>{i.preventDefault(),this.input.wingmanOrderRequested=!0}),n(".tmenu").addEventListener("pointerdown",i=>{i.preventDefault(),this.input.menuRequested=!0}),n(".tcam").addEventListener("pointerdown",i=>{i.preventDefault(),this.input.cameraToggleRequested=!0})}stick={active:!1,x:0,y:0};firing=!1;brake=!1;root;base;knob;fill;abBtn;anchor={x:0,y:0};stickPointer=-1;bindStick(t){t.addEventListener("pointerdown",n=>{this.stickPointer===-1&&(n.preventDefault(),this.stickPointer=n.pointerId,t.setPointerCapture(n.pointerId),this.anchor.x=Math.min(n.clientX,window.innerWidth-br),this.anchor.y=Math.max(Math.min(n.clientY,window.innerHeight-br),br*.7),this.stick.active=!0,this.base.style.display=this.knob.style.display="block",this.applyStick(n.clientX,n.clientY))}),t.addEventListener("pointermove",n=>{n.pointerId===this.stickPointer&&this.applyStick(n.clientX,n.clientY)});const e=n=>{n.pointerId===this.stickPointer&&(this.stickPointer=-1,this.stick.active=!1,this.stick.x=0,this.stick.y=0,this.base.style.display=this.knob.style.display="none")};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}applyStick(t,e){let n=t-this.anchor.x,i=e-this.anchor.y;const a=Math.hypot(n,i);if(a>aa){const r=a-aa;this.anchor.x+=n/a*r,this.anchor.y+=i/a*r,n=t-this.anchor.x,i=e-this.anchor.y}this.stick.x=Math.max(-1,Math.min(1,n/aa)),this.stick.y=Math.max(-1,Math.min(1,i/aa)),this.placeStickVisuals(this.anchor.x+n,this.anchor.y+i)}placeStickVisuals(t,e){this.base.style.left=`${this.anchor.x-60}px`,this.base.style.top=`${this.anchor.y-60}px`,this.knob.style.left=`${t-26}px`,this.knob.style.top=`${e-26}px`}bindThrottle(t){const e=n=>{const i=t.getBoundingClientRect(),a=1-(n.clientY-i.top)/i.height;this.input.throttle=Math.max(0,Math.min(1,a))};t.addEventListener("pointerdown",n=>{n.preventDefault(),t.setPointerCapture(n.pointerId),e(n)}),t.addEventListener("pointermove",n=>{t.hasPointerCapture(n.pointerId)&&e(n)})}bindHold(t,e){t.addEventListener("pointerdown",i=>{i.preventDefault(),t.setPointerCapture(i.pointerId),t.classList.add("active"),e(!0)});const n=()=>{t.classList.remove("active"),e(!1)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}sync(){this.fill.style.height=`${Math.round(this.input.throttle*100)}%`,this.abBtn.classList.toggle("active",this.input.afterburner)}dispose(){this.root.remove()}}const Hh="jets.handling";function fs(){try{return localStorage.getItem(Hh)==="sim"?"sim":"arcade"}catch{return"arcade"}}function Yv(s){try{localStorage.setItem(Hh,s)}catch{}}const Vh="jets.skirmish.v1",Pc={count:2,foe:"mixed"};function ps(){try{const s=localStorage.getItem(Vh);if(!s)return{...Pc};const t=JSON.parse(s);return{count:t.count===1||t.count===4?t.count:2,foe:t.foe==="mig29"||t.foe==="su27"?t.foe:"mixed"}}catch{return{...Pc}}}function Ic(s){try{localStorage.setItem(Vh,JSON.stringify(s))}catch{}}const Kv={rookie:{skill:.35,hpMult:.7,flareBurstCooldown:6,flareCount:8,missileCadence:[14,22]},pilot:{skill:.6,hpMult:1,flareBurstCooldown:3.5,flareCount:16,missileCadence:[8,14]},ace:{skill:.85,hpMult:1.2,flareBurstCooldown:2.2,flareCount:30,missileCadence:[5,9]}},Wh="jets.difficulty";function yo(){try{const s=localStorage.getItem(Wh);return s==="rookie"||s==="ace"?s:"pilot"}catch{return"pilot"}}function jv(s){try{localStorage.setItem(Wh,s)}catch{}}function jn(){return Kv[yo()]}const Dc=250;function Zv(s,t){s.chronicle=s.chronicle??[],s.chronicle.push(t),s.chronicle.length>Dc&&s.chronicle.splice(0,s.chronicle.length-Dc),Un(s)}const Lc={entente:["2nd Lieutenant","Lieutenant","Captain","Major"],central:["Leutnant","Oberleutnant","Hauptmann","Major"],nato:["2nd Lieutenant","1st Lieutenant","Captain","Major"]},Qo={entente:"No. 46 Squadron RFC",central:"Jagdstaffel 11",nato:"555th Fighter Squadron"},Jv={entente:[{at:1,id:"mid",name:"Mentioned in Dispatches"},{at:5,id:"mc",name:"Military Cross"},{at:10,id:"dso",name:"Distinguished Service Order"},{at:20,id:"vc",name:"Victoria Cross"}],central:[{at:1,id:"ek2",name:"Iron Cross 2nd Class"},{at:5,id:"ek1",name:"Iron Cross 1st Class"},{at:15,id:"plm",name:"Pour le Mérite"}],nato:[{at:1,id:"am",name:"Air Medal"},{at:5,id:"dfc",name:"Distinguished Flying Cross"},{at:10,id:"ss",name:"Silver Star"},{at:20,id:"moh",name:"Medal of Honor"}]},Qv={wwi:"1917-04-01",modern:"2026-07-01"},$h="jets.dynasty.v1";function ys(){try{const s=localStorage.getItem($h);return s?JSON.parse(s):null}catch{return null}}function Un(s){try{localStorage.setItem($h,JSON.stringify(s))}catch{}}function t_(s){return{surname:s,createdISO:new Date().toISOString(),pilots:[],unlocks:[]}}function e_(s,t,e,n="wwi"){const i=s.pilots.length+1,a=[...s.pilots].reverse().find(o=>o.era===n),r={id:`p${i}-${Math.random().toString(36).slice(2,8)}`,firstName:t,era:n,side:e,generation:i,rankIndex:0,squadron:Qo[e],sorties:0,victories:0,medals:[],status:"active",legacy:0,dateISO:a?a.dateISO:Qv[n]};return s.pilots.push(r),r}function Ii(s,t){return s.pilots.find(e=>e.status==="active"&&(!t||e.era===t))??null}function qh(s){return s.pilots.reduce((t,e)=>t+e.legacy,0)}function Sa(s){const t=s.pilots.filter(e=>e.era==="wwi"&&e.victories>=5);return t.length?t.reduce((e,n)=>n.victories>e.victories?n:e):null}function Ln(s){return Lc[s.side][Math.min(s.rankIndex,Lc[s.side].length-1)]}function n_(s,t,e){const n=t.victories>=5;t.sorties+=1,t.victories+=e.victories,t.legacy+=e.victories*10+(e.missionComplete?5:0);const i=new Date(t.dateISO+"T12:00:00Z");i.setUTCDate(i.getUTCDate()+1+Math.floor(Math.random()*3)),t.dateISO=i.toISOString().slice(0,10);const a={newMedals:[],promotedTo:null,becameAce:!1,kia:!1};for(const o of Jv[t.side])if(t.victories>=o.at&&!t.medals.some(l=>l.id===o.id)){const l={id:o.id,name:o.name,dateISO:t.dateISO};t.medals.push(l),a.newMedals.push(l)}const r=t.sorties>=25||t.victories>=15?3:t.sorties>=12||t.victories>=8?2:t.sorties>=5||t.victories>=3?1:0;return r>t.rankIndex&&(t.rankIndex=r,a.promotedTo=Ln(t)),a.becameAce=!n&&t.victories>=5,e.survived||(t.status="kia",a.kia=!0),Un(s),a}function Qe(s){return new Date(s+"T12:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}const Xh=[{id:"dispensers",name:"Deep Countermeasure Bins",desc:"Flare and chaff capacity 30 → 45. The family knows a loadmaster.",cost:30,era:"modern"},{id:"armorer",name:"Armorer's Favor",desc:"Belts refill 60% faster between bursts (arcade handling). Your guns are never waiting on the depot.",cost:40,era:"both"},{id:"rails",name:"Extra Rails",desc:"+2 IR missiles and +1 radar missile over any airframe's standard load. Somebody signed for the extra pylons; nobody asks who.",cost:60,era:"modern"},{id:"airframe",name:"Veteran Airframe",desc:"Your mount absorbs 30% more damage. A century of family notes on what breaks first.",cost:80,era:"both"},{id:"late-birds",name:"Late-War Fighters",desc:"The SPAD S.XIII (heavy, fast, dives like an anvil) and the Fokker D.VII (hangs on its prop) join the family stable.",cost:100,era:"wwi"},{id:"fa18",name:"F/A-18C Hornet",desc:"A second modern mount: slower than the Viper, but it turns like a knife fight and holds alpha the Viper's limiter won't allow. Six-bomb rack.",cost:120,era:"modern"},{id:"aces-birds",name:"The Aces' Mounts",desc:"The S.E.5a (fast, steady, forgiving) and the Albatros D.Va (the Jastas' plywood shark) join the stable.",cost:80,era:"wwi"},{id:"f14",name:"F-14B Tomcat",desc:"The fleet interceptor: heavy and mushy up close, but four AIM-54 Phoenix kill from 24 km — twice any other missile.",cost:150,era:"modern"},{id:"f22",name:"F-22A Raptor",desc:"Speed, altitude, six internal AMRAAMs, and a radar return the size of a bird — enemies engage you at half range. The Viper still out-rolls it.",cost:200,era:"modern"}],Yh=[{id:"callsign",name:"The Family Callsign",desc:"The squadron hangs the founder's name on you. Controllers and wingmen use it on the radio, and it goes on the pilot card.",cost:15,era:"modern",needsFounder:!0},{id:"nose-art",name:"Founder's Nose Art",desc:"The family emblem — shield, initial, and one tally mark for every five of the founder's victories — painted under the cockpit of every mount, both wars.",cost:25,era:"both",needsFounder:!0},{id:"museum-piece",name:"The Museum Piece",desc:"The founder's own type, restored to flying condition and kept in a hangar at the 2026 base. Opens the Heritage Flight set piece: a hundred-knot scout in a five-hundred-knot world.",cost:60,era:"modern",needsFounder:!0}],Kh=[...Xh,...Yh];function pe(s,t){return!!s?.unlocks.includes(t)}function Be(s){if(!s)return null;const t=s.pilots.filter(e=>e.era==="wwi");return t.length?t.reduce((e,n)=>n.generation<e.generation?n:e):null}function jh(s,t){return s.unlocks.includes(t.id)?"Already owned.":t.needsFounder&&!Be(s)?"Needs a Great War founder — fly the 1917 career first.":ba(s)<t.cost?`Needs ${t.cost-ba(s)} more legacy.`:null}function Mo(s){if(!pe(s,"callsign"))return null;const t=Be(s);return t?t.firstName.toUpperCase():null}function Zh(s){const t=Be(s);return t?Math.max(1,Math.min(8,Math.floor(t.victories/5))):0}function i_(s){return Kh.filter(t=>s.unlocks.includes(t.id)).reduce((t,e)=>t+e.cost,0)}function ba(s){return qh(s)-i_(s)}function s_(s,t){const e=Kh.find(n=>n.id===t);return!e||jh(s,e)?!1:(s.unlocks.push(t),Un(s),!0)}function a_(s){return{hpMult:pe(s,"airframe")?1.3:1,gunRegenMult:pe(s,"armorer")?1.6:1,missileBonus:pe(s,"rails")?2:0,bvrBonus:pe(s,"rails")?1:0,decoyBonus:pe(s,"dispensers")?15:0}}function r_(s){let t=Math.floor(s*2147483646)+1;return()=>(t=t*48271%2147483647,(t-1)/2147483646)}const Ui="#2b2118",Uc="#6b5740",o_="#cdb992",l_="#e7d7b4";function wr(s,t,e,n,i,a=Ui){s.save(),s.translate(t,e),s.scale(n,n),s.fillStyle=a,s.strokeStyle=a,s.lineWidth=1.2,s.beginPath(),s.moveTo(26,-5),s.lineTo(30,0),s.lineTo(26,6),s.lineTo(-30,2),s.lineTo(-34,-2),s.lineTo(-8,-6),s.closePath(),s.fill(),s.beginPath(),s.moveTo(-34,-2),s.lineTo(-38,-13),s.lineTo(-28,-4),s.closePath(),s.fill(),s.fillRect(-40,-2,12,2);const r=i===3?[-20,-9,3]:[-18,3];for(const o of r)s.fillRect(-2,o,24,2.6);s.beginPath(),s.moveTo(2,r[0]),s.lineTo(4,4),s.moveTo(18,r[0]),s.lineTo(16,4),s.stroke(),s.beginPath(),s.moveTo(8,5),s.lineTo(12,15),s.moveTo(18,5),s.lineTo(13,15),s.stroke(),s.beginPath(),s.arc(12.5,16,4.2,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(-30,2),s.lineTo(-33,10),s.stroke(),s.fillRect(30,-15,1.8,30),s.restore()}function Nc(s,t,e,n,i=Ui){s.fillStyle=i;const a=n*.24;s.fillRect(t-a/2,e-n*.82,a,n*.5),s.fillRect(t-a/2,e-n*.34,a*.42,n*.34),s.fillRect(t+a*.08,e-n*.34,a*.42,n*.34),s.beginPath(),s.arc(t,e-n*.9,n*.085,0,Math.PI*2),s.fill(),s.fillRect(t-n*.1,e-n*1,n*.2,n*.035)}function c_(s,t,e){const n=s.createLinearGradient(0,0,0,e);n.addColorStop(0,"#bfa97f"),n.addColorStop(1,l_),s.fillStyle=n,s.fillRect(0,0,t,e)}function h_(s,t,e,n,i){const a=s.createLinearGradient(0,n,0,e);a.addColorStop(0,"#9c8862"),a.addColorStop(1,"#6f5d42"),s.fillStyle=a,s.fillRect(0,n,t,e-n),s.fillStyle="rgba(43,33,24,0.25)";for(let r=0;r<160;r++)s.fillRect(i()*t,n+i()*(e-n),1+i()*5,1)}function d_(s,t,e,n){for(let a=0;a<900;a++)s.fillStyle=n()<.5?"rgba(255,244,214,0.10)":"rgba(30,22,12,0.10)",s.fillRect(n()*t,n()*e,1.4,1.4);s.strokeStyle="rgba(255,244,214,0.22)",s.lineWidth=.6;for(let a=0;a<4;a++){const r=n()*t;s.beginPath(),s.moveTo(r,n()*e),s.lineTo(r+(n()-.5)*14,n()*e),s.stroke()}const i=s.createRadialGradient(t/2,e/2,e*.35,t/2,e/2,e*.85);i.addColorStop(0,"rgba(30,20,10,0)"),i.addColorStop(1,"rgba(30,20,10,0.55)"),s.fillStyle=i,s.fillRect(0,0,t,e)}function u_(s,t,e,n){const i=s.getContext("2d");if(!i)return;const a=s.width,r=s.height,o=r_(n*.9+.05);if(i.clearRect(0,0,a,r),t==="portrait"){i.fillStyle="#8d7a58",i.fillRect(0,0,a,r),i.fillStyle=o_,i.beginPath(),i.ellipse(a/2,r*.52,a*.3,r*.46,0,0,Math.PI*2),i.fill(),i.save(),i.beginPath(),i.ellipse(a/2,r*.52,a*.3,r*.46,0,0,Math.PI*2),i.clip(),i.fillStyle=Ui,i.beginPath(),i.moveTo(a*.22,r),i.quadraticCurveTo(a*.26,r*.66,a*.43,r*.62),i.lineTo(a*.57,r*.62),i.quadraticCurveTo(a*.74,r*.66,a*.78,r),i.closePath(),i.fill(),i.fillStyle=Uc,i.fillRect(a*.455,r*.6,a*.09,r*.05);for(let l=0;l<3;l++)i.beginPath(),i.arc(a/2,r*(.72+l*.08),2.4,0,Math.PI*2),i.fill();i.fillRect(a*.38,r*.74,a*.06,r*.022),i.fillStyle="#b9a47c",i.beginPath(),i.ellipse(a/2,r*.44,a*.075,r*.14,0,0,Math.PI*2),i.fill(),i.fillStyle=Ui,i.beginPath(),i.ellipse(a/2,r*.325,a*.1,r*.05,0,0,Math.PI*2),i.fill(),i.fillRect(a*.41,r*.33,a*.18,r*.028),i.fillStyle="rgba(43,33,24,0.55)",i.fillRect(a*.468,r*.43,a*.018,r*.012),i.fillRect(a*.514,r*.43,a*.018,r*.012),i.fillRect(a*.485,r*.5,a*.03,r*.008),i.restore()}else{const l=t==="the-field"?r*.56:r*.62;c_(i,a,l),i.fillStyle="rgba(107,87,64,0.55)";for(let c=0;c<a;c+=9){const h=4+o()*9;i.fillRect(c,l-h,9,h)}if(h_(i,a,r,l,o),t==="flight-line"){for(let c=0;c<4;c++)wr(i,a*(.17+c*.22),l+r*.03+c*2,1.05+c*.05,e);for(let c=0;c<5;c++)Nc(i,a*(.24+c*.13)+(o()-.5)*8,r*.93,r*(.25+o()*.03))}else if(t==="the-mount")wr(i,a*.52,r*.6,3.2,e),Nc(i,a*.14,r*.9,r*.36),i.fillStyle="rgba(43,33,24,0.3)",i.beginPath(),i.ellipse(a*.52,r*.82,a*.3,r*.025,0,0,Math.PI*2),i.fill();else{for(let c=0;c<4;c++){const h=a*(.1+c*.16);i.fillStyle=c%2?"#8a7654":"#7b6848",i.beginPath(),i.moveTo(h,l+2),i.lineTo(h+a*.07,l-r*.11),i.lineTo(h+a*.14,l+2),i.closePath(),i.fill(),i.fillStyle=Ui,i.fillRect(h+a*.055,l-r*.035,a*.03,r*.04)}i.strokeStyle=Ui,i.lineWidth=1.5,i.beginPath(),i.moveTo(a*.82,l+2),i.lineTo(a*.82,l-r*.2),i.stroke(),i.fillStyle=Uc,i.beginPath(),i.moveTo(a*.82,l-r*.2),i.lineTo(a*.9,l-r*.17),i.lineTo(a*.82,l-r*.15),i.closePath(),i.fill(),i.save(),i.translate(a*.62,r*.24),i.rotate(.12),wr(i,0,0,.7,e),i.restore(),i.fillStyle="rgba(205,185,146,0.5)",i.beginPath(),i.moveTo(a*.3,r),i.lineTo(a*.52,l+4),i.lineTo(a*.56,l+4),i.lineTo(a*.52,r),i.closePath(),i.fill()}}d_(i,a,r,o)}function Jh(s,t,e,n={field:"#8e1f1f",trim:"#e8c66a"}){const i=s.getContext("2d");if(!i)return;const a=s.width,r=s.height;i.clearRect(0,0,a,r),i.beginPath(),i.moveTo(a*.14,r*.08),i.lineTo(a*.86,r*.08),i.lineTo(a*.86,r*.5),i.quadraticCurveTo(a*.84,r*.82,a*.5,r*.95),i.quadraticCurveTo(a*.16,r*.82,a*.14,r*.5),i.closePath(),i.fillStyle=n.field,i.fill(),i.lineWidth=Math.max(2,a*.05),i.strokeStyle=n.trim,i.stroke(),i.beginPath(),i.moveTo(a*.26,r*.34),i.lineTo(a*.5,r*.22),i.lineTo(a*.74,r*.34),i.lineWidth=Math.max(2,a*.045),i.stroke(),i.fillStyle=n.trim,i.font=`bold ${Math.round(r*.36)}px Georgia, serif`,i.textAlign="center",i.textBaseline="middle",i.fillText((t.trim()[0]??"J").toUpperCase(),a/2,r*.53);const o=Math.max(0,Math.min(8,e)),l=a*.055;i.lineWidth=Math.max(1.5,a*.022);for(let c=0;c<o;c++){const h=a/2+(c-(o-1)/2)*l;i.beginPath(),i.moveTo(h,r*.72),i.lineTo(h,r*.81),i.stroke()}}function Qh(s){return s==="central"?{field:"#8e1f1f",trim:"#ecebe4"}:{field:"#1f3f73",trim:"#e8c66a"}}const f_=new Set(["defend-zone","stay-below","hard-deck"]);function hs(s){return f_.has(s.kind)}class p_{slots;verdict="running";lastTime=0;constructor(t){this.slots=t.map(e=>({spec:e,status:"pending",n:0}))}get state(){return this.verdict}isDone(t){return this.slots.some(e=>e.spec.id===t&&e.status==="done")}update(t){const e=Math.max(0,t.timeS-this.lastTime);this.lastTime=t.timeS;const n=[],i=(a,r)=>{a.status=r,n.push({id:a.spec.id,label:a.spec.label,status:r,optional:!!a.spec.optional})};for(const a of this.slots){if(a.status!=="pending")continue;const r=a.spec;if(this.verdict==="failed")break;switch(r.kind){case"airborne-within":t.airborne?i(a,"done"):t.timeS>r.seconds&&i(a,"failed");break;case"gates":{const o=r.gates[a.n];o&&Math.hypot(t.player.x-o.x,t.player.z-o.z)<=r.radiusM&&(r.maxAglM===void 0||t.player.aglM<=r.maxAglM)&&a.n++,a.n>=r.gates.length&&i(a,"done");break}case"destroy-ground":{const o=t.groundTotal(r.target),l=Math.min(r.count??o,o);a.n=o-t.groundAlive(r.target),o>0&&a.n>=l&&i(a,"done");break}case"destroy-air":t.airTotal(r.group)>0&&t.airAlive(r.group)===0&&i(a,"done");break;case"land":t.landed&&i(a,"done");break;case"defend-zone":t.airPositions(r.group).some(o=>Math.hypot(o.x-r.zone.x,o.z-r.zone.z)<r.radiusM)&&i(a,"failed");break;case"stay-below":t.airborne&&t.player.aglM>r.aglM&&(a.n+=e),a.n>r.graceS&&i(a,"failed");break;case"hard-deck":t.airborne&&t.player.altM<r.altM&&(a.n+=e),a.n>r.graceS&&i(a,"failed");break}}if(this.verdict==="running"){const a=this.slots.filter(r=>!r.spec.optional);if(a.some(r=>r.status==="failed"))this.verdict="failed";else if(a.filter(r=>!hs(r.spec)).every(r=>r.status==="done")){this.verdict="complete";for(const r of this.slots)r.status==="pending"&&hs(r.spec)&&i(r,"done")}}return n}current(){const t=this.slots.filter(e=>e.status==="pending"&&!hs(e.spec));return(t.find(e=>!e.spec.optional)??t[0])?.spec??null}currentText(t){const e=this.current();if(!e)return null;const n=this.slots.find(i=>i.spec===e);switch(e.kind){case"gates":return`${e.label} (gate ${Math.min(n.n+1,e.gates.length)}/${e.gates.length})`;case"destroy-ground":{const i=t.groundTotal(e.target);return`${e.label} (${n.n}/${Math.min(e.count??i,i)})`}case"destroy-air":return`${e.label} (${t.airAlive(e.group)} left)`;case"airborne-within":return`${e.label} (${Math.max(0,Math.ceil(e.seconds-t.timeS))} s)`;default:return e.label}}navPoint(t){const e=this.current();if(!e)return null;if(e.kind==="gates"){const n=this.slots.find(i=>i.spec===e);return e.gates[n.n]??null}if(e.kind==="destroy-air"){const n=t.airPositions(e.group);return n.length?n.reduce((i,a)=>Math.hypot(a.x-t.player.x,a.z-t.player.z)<Math.hypot(i.x-t.player.x,i.z-t.player.z)?a:i):null}return null}gateIndex(t){return this.slots.find(e=>e.spec.id===t&&e.spec.kind==="gates")?.n??0}warnings(t){const e=[];for(const n of this.slots){if(n.status!=="pending"||!t.airborne)continue;const i=n.spec;i.kind==="hard-deck"&&t.player.altM<i.altM?e.push(`BELOW HARD DECK — ${Math.max(0,i.graceS-n.n).toFixed(1)} s`):i.kind==="stay-below"&&t.player.aglM>i.aglM&&e.push(`ABOVE THE RADAR FLOOR — ${Math.max(0,i.graceS-n.n).toFixed(1)} s`)}return e}report(){return this.slots.map(t=>({id:t.spec.id,kind:t.spec.kind,label:t.spec.label,status:t.status,optional:!!t.spec.optional,constraint:hs(t.spec)}))}}const m_=[...kh,Nh,...Gh,xa,Zo,zh],g_=Object.fromEntries(m_.map(s=>[s.id,s]));function xo(s){return g_[s]??null}const Tr=1/120,Er={name:"Tail gun",rateHz:10,muzzleVelMs:720,dispersionRad:.045,magazine:1e5,damage:1,effectiveRangeM:640,tracerColor:16752720,muzzleOffsets:[0]},kc={wwi:600,modern:1500},v_=["fokker-dr1","fokker-d7","albatros"],__=[xa,xa,Zo],y_=[Ma,Ma,qo,Ko],M_=[Xo,jo,Yo];function So(s){return s[Math.floor(Math.random()*s.length)]}function td(s){return s.era==="modern"?__:v_.includes(s.id)?M_:y_}function x_(s){if(s.era==="modern"){const t=ps().foe;if(t==="mig29")return xa;if(t==="su27")return Zo}return So(td(s))}class ed{constructor(t,e,n,i=null,a=null){this.renderer=t,this.mission=i,this.audio=a;const r=new URLSearchParams(window.location.search),o=r.get("theater"),l=o&&bh[n.era].includes(o)?o:i?.theater??jg(n.era),c=i?.conditions??wh(),h=r.get("time"),d=r.get("weather");if(h&&["dawn","day","dusk","night"].includes(h)&&(c.time=h),d&&["clear","scattered","overcast"].includes(d)&&(c.weather=d),this.env=Jg(n.era,l,c),this.scene.add(this.env.group),this.scene.background=this.env.skyColor,this.scene.fog=new Vo(this.env.fogColor,this.env.fogDensity),this.camera=new We(70,window.innerWidth/window.innerHeight,.5,4e4),this.effects=new ev(this.scene),this.projectiles=new _v(this.scene),n.era==="modern"){const g={spawn:this.effects.spawn.bind(this.effects),explosion:v=>{this.effects.explosion(v),this.audio?.explosionAt(v.distanceTo(this.player.model.position))}};this.missileSystem=new Tv(this.scene,g)}this.flak=new Av({spawn:this.effects.spawn.bind(this.effects),explosion:this.effects.explosion.bind(this.effects)},n.era),this.bombSystem=new Lv(this.scene,{spawn:this.effects.spawn.bind(this.effects),explosion:this.effects.explosion.bind(this.effects)}),this.buildAirfield(n.era),this.player=this.addCombatant(n,0,fs()==="arcade");const u=ys();this.perks=a_(u),this.player.applyPerks(this.perks),this.callsign=Mo(u),pe(u,"nose-art")&&Be(u)&&this.paintNoseArt(u.surname,Zh(u),Be(u).side);const p=i?.script?.rules.airStart;if(i&&p)this.player.respawn(0,this.env.terrainHeight(0,0)+p.aglM,0,p.speedMs,-p.headingRad);else if(i)this.startGroundRoll();else{const g=this.env.terrainHeight(0,0)+kc[n.era];this.player.respawn(0,g,0,n.cruiseSpeedMs*1.1,0)}if(this.spawnWingman(),i)this.missionState="running",this.setupMission(i);else{const g=ps();this.furball=g.count>=4;for(let v=0;v<g.count;v++)this.spawnSkirmishBandit();this.furball&&this.spawnWingman()}try{this.bestStreak=Number(localStorage.getItem(`jets.best.${n.era}`))||0}catch{}this.hud=pv(e,this.player.model,this.input),this.input.attach(),this.input.throttle=this.groundRoll?0:n.propulsion.kind==="jet"?.85:.8,Jo()&&(this.touch=new Xv(e,this.input),this.input.touch=this.touch)}scene=new Og;camera;env;effects;projectiles;combatants=[];pilots=new Map;trails=new Map;player;wingman=null;wingman2=null;wingman3=null;furball=!1;raidBombers=new Set;tailGunTimers=new Map;radioBox=null;vectorTimer=14;wingmanEngaged=new Map;radioCooldown=0;prevInbound=!1;killCam=null;escortee=null;respawnTimers=new Map;nextId=0;balloon=null;groundTargets=[];nextGroundId=990;flak;homeField=null;homeDeckY=null;groundRoll=!1;groundSpeed=0;hud;input=new ei;touch=null;accumulator=0;cameraMode="cockpit";flybyPos=new R;blackBox=[];blackBoxTimer=0;gunRegenDelay=0;missileRegenTimer=20;bvrRegenTimer=30;flareRegenTimer=6;paused=!1;bestStreak=0;perks;chasePos=new R;playerDown="flying";kills=0;wingmanKills=0;wingman2Kills=0;aceCombatant=null;aceKilled=!1;missileSystem=null;selectedWeapon="gun";bombSystem;bombCooldown=0;bombRegenTimer=25;lockedTarget=null;launchCooldown=0;prevFiring=!1;flareCooldown=0;aiMissileCooldown=new Map;aiFlareCooldown=new Map;missionState="none";callsign=null;script=null;tracker=null;groups=new Map;pendingSpawns=[];missionTime=0;calledOut=new Set;trainingDefeat=!1;hardDeckAltM=null;gateRings=[];completeAnnounced=!1;onExit=null;addCombatant(t,e,n=!1){const i=this.combatants.length===0,a=new qv(this.nextId++,this.scene,t,this.effects,e,n);return!i&&a.model instanceof Lh&&(a.model.assists=!1),this.combatants.push(a),this.trails.set(a,new Cv(this.scene,t.era==="modern"?15922938:15261896,t.era==="modern"?.34:.28)),a}applyDifficulty(t){const e=jn();t.maxHp=Math.max(2,Math.round(t.maxHp*e.hpMult)),t.hp=t.maxHp,t.flares=e.flareCount,t.chaff=Math.min(t.chaff,e.flareCount)}setupMission(t){const e=this.player.spec.era==="modern",n=td(this.player.spec),i=this.env.terrainHeight(t.zone.x,t.zone.z),a=new R(t.zone.x,i,t.zone.z),r=e?1500:500;if(t.heritage&&e){const o=this.player.mesh.getObjectByName("fin");o&&o.material.color.setHex(11542560)}if(t.script){this.setupScript(t.script);return}if(t.type==="intercept"){const o=e?zh:Nh,l=a.clone().sub(this.player.model.position).normalize(),c=e?9e3:3800;for(let h=0;h<2;h++){const d=this.addCombatant(o,1),u=t.zone.x+l.x*c+(Math.random()-.5)*1200,p=t.zone.z+l.z*c+(Math.random()-.5)*1200;d.respawn(u,this.env.terrainHeight(u,p)+(e?900:700)+h*120,p,o.cruiseSpeedMs,0),this.pilots.set(d,new Tc(a.clone().setY(i+400),Je(o),.4)),this.applyDifficulty(d),this.raidBombers.add(d)}for(let h=0;h<t.enemyCount;h++){const d=So(n),u=this.addCombatant(d,1),p=t.zone.x+l.x*(c+700)+(Math.random()-.5)*1800,g=t.zone.z+l.z*(c+700)+(Math.random()-.5)*1800;u.respawn(p,this.env.terrainHeight(p,g)+(e?1300:900),g,d.cruiseSpeedMs,0),this.pilots.set(u,new ni(Je(d),jn().skill+Math.random()*.1)),this.applyDifficulty(u)}}else for(let o=0;o<t.enemyCount;o++){const l=So(n),c=this.addCombatant(l,1),h=(Math.random()-.5)*800,d=(Math.random()-.5)*800;c.respawn(t.zone.x+h,i+r+Math.random()*300,t.zone.z+d,l.cruiseSpeedMs,Math.random()*Math.PI*2),this.pilots.set(c,new ni(Je(l),jn().skill+Math.random()*.1)),this.applyDifficulty(c)}if(t.ace){const o=this.combatants.find(l=>l.side===1&&l.alive);o&&(this.aceCombatant=o,this.pilots.set(o,new ni(Je(o.spec),.95)),o.maxHp+=2,o.hp=o.maxHp,this.paintAce(o),this.toast(`⚠ ${t.ace.name.toUpperCase()} IS AIRBORNE — ${t.ace.kills} KILLS`,3200))}if(t.type==="balloon"&&t.balloonAltM&&(this.balloon={mesh:this.buildBalloonMesh(),pos:new R(t.zone.x,i+t.balloonAltM,t.zone.z),hp:8,alive:!0},this.balloon.mesh.position.copy(this.balloon.pos),this.scene.add(this.balloon.mesh)),t.type==="strike"&&(this.addGroundTarget("bunker",t.zone.x,t.zone.z),this.addGroundTarget("sam",t.zone.x+900,t.zone.z-700)),t.type==="sead")for(const[o,l]of[[0,0],[1400,-900],[-1100,1100]])this.addGroundTarget("sam",t.zone.x+o,t.zone.z+l);if(t.type==="convoy"){const o=new R(Math.sin(Math.random()*Math.PI*2),0,Math.cos(Math.random()*Math.PI*2)).normalize();for(let l=0;l<4;l++){const c=this.addGroundTarget("truck",t.zone.x-o.x*l*60,t.zone.z-o.z*l*60);c.vel=o.clone().multiplyScalar(8)}}if(t.type==="strafe")for(let o=0;o<4;o++)this.addGroundTarget("mg",t.zone.x+(o-1.5)*130,t.zone.z+o%2*80);if(t.type==="escort"&&t.route){const o=this.player.spec,l=e?1400:450,c=this.addCombatant(o,0);c.respawn(-300,this.env.terrainHeight(-300,200)+l,200,o.cruiseSpeedMs*.95,0);const h=t.route.map(d=>new R(d.x,this.env.terrainHeight(d.x,d.z)+l,d.z));this.pilots.set(c,new yr(h,e?.8:.7)),this.escortee=c}}setupScript(t){this.script=t,this.tracker=new p_(t.objectives);for(const e of t.ground)this.addGroundTarget(e.kind,e.x,e.z);for(const e of t.objectives)e.kind==="hard-deck"&&(this.hardDeckAltM=e.altM),e.kind==="gates"&&this.buildGateRings(e.id,e.gates,e.radiusM);if(t.rules.gunsOnly){for(const e of this.combatants)this.stripStores(e);this.selectedWeapon="gun"}for(const e of t.air)e.afterObjective?this.pendingSpawns.push(e):this.spawnGroup(e)}stripStores(t){t.missileCap=0,t.bvrCap=0,t.bombCap=0,t.missiles=0,t.bvrMissiles=0,t.bombs=0}spawnGroup(t){const e=xo(t.aircraft);if(!e)return;const n=!!this.script?.rules.training,i=new R(Math.cos(t.headingRad),0,Math.sin(t.headingRad)),a=this.groups.get(t.group)??[];this.groups.set(t.group,a);for(let r=0;r<t.count;r++){const o=(r-(t.count-1)/2)*(t.spacingM??300),l=t.at.x+i.x*o,c=t.at.z+i.z*o,h=this.addCombatant(e,t.side);h.respawn(l,this.env.terrainHeight(l,c)+t.aglM+r*60,c,e.cruiseSpeedMs,-t.headingRad);const d=t.skill??jn().skill+Math.random()*.1,u=t.behavior;if(u.kind==="strike"){const p=new R(u.dest.x,this.env.terrainHeight(u.dest.x,u.dest.z)+400,u.dest.z);this.pilots.set(h,new Tc(p,Je(e),d)),(e.id==="backfire"||e.id==="gotha")&&this.raidBombers.add(h)}else if(u.kind==="route"){const p=u.route.map(g=>new R(g.x,this.env.terrainHeight(g.x,g.z)+t.aglM,g.z));this.pilots.set(h,new yr(p,.8))}else this.pilots.set(h,new ni(Je(e),d));t.side===1&&!n&&this.applyDifficulty(h),this.script?.rules.gunsOnly&&this.stripStores(h),t.paint==="aggressor"&&this.paintAggressor(h),this.resetTrail(h),a.push(h)}}paintNoseArt(t,e,n){const i=document.createElement("canvas");i.width=i.height=128,Jh(i,t,e,Qh(n));const a=new Ca(i),r=this.player.spec.era==="modern",o=r?.95:.62;for(const l of[-1,1]){const c=new xt(new ln(o,o),new Fn({map:a,transparent:!0}));c.position.set(l*(r?.66:.49),r?.12:.05,r?-2.7:-1.5),c.rotation.y=l*Math.PI/2,c.name="noseArt",this.player.mesh.add(c)}}paintAggressor(t){const e=new Et(10124111);t.mesh.traverse(n=>{const i=n.material;!i?.color||n.name==="abFlame"||n.name==="muzzleFlash"||(n.name==="fin"?i.color.setHex(4863268):i.color.lerp(e,.7))})}buildGateRings(t,e,n){const i=[];e.forEach((a,r)=>{const o=r===0?{x:0,z:0}:e[r-1],l=Math.min(n*.45,140),c=new xt(new $o(l,6,6,28),new Fn({color:16760896,transparent:!0,opacity:.35,fog:!1}));c.position.set(a.x,this.env.terrainHeight(a.x,a.z)+l*.75+30,a.z),c.rotation.y=Math.atan2(a.x-o.x,a.z-o.z);const h=new xt(new Oe(5,5,1400,6),new Fn({color:16760896,transparent:!0,opacity:.3,fog:!1}));h.position.y=l+700,h.name="gateBeam",c.add(h),this.scene.add(c),i.push(c)}),this.gateRings.push({id:t,rings:i})}objectiveWorld(){const t=this.player.model.position,e=n=>(this.groups.get(n)??[]).filter(i=>i.alive&&!this.calledOut.has(i));return{timeS:this.missionTime,player:{x:t.x,z:t.z,altM:t.y,aglM:t.y-this.env.terrainHeight(t.x,t.z)},airborne:this.playerDown==="flying"&&!this.groundRoll,landed:this.playerDown==="landed",groundAlive:n=>this.groundTargets.filter(i=>i.kind===n&&i.alive).length,groundTotal:n=>this.groundTargets.filter(i=>i.kind===n).length,airAlive:n=>e(n).length,airTotal:n=>(this.groups.get(n)??[]).length,airPositions:n=>e(n).map(i=>({x:i.model.position.x,z:i.model.position.z}))}}evaluateScript(){const t=this.tracker,e=t.update(this.objectiveWorld());for(const i of e)i.status==="done"?this.toast(`✔ ${i.label.toUpperCase()}`,2600):i.optional&&this.toast(`BONUS LOST — ${i.label}`,2600);const n=this.pendingSpawns.filter(i=>t.isDone(i.afterObjective));if(n.length){this.pendingSpawns=this.pendingSpawns.filter(i=>!n.includes(i));for(const i of n)this.spawnGroup(i);n.some(i=>i.side===1)&&this.radio("OVERLORD: heads up — bandits airborne, coming your way.")}for(const i of this.gateRings){const a=t.gateIndex(i.id);i.rings.forEach((r,o)=>{r.visible=o>=a,r.material.opacity=o===a?.95:.3;const l=r.getObjectByName("gateBeam");l&&(l.visible=o===a)})}if(this.missionState==="running"){if(t.state==="complete"&&!this.trainingDefeat)this.missionState="complete",this.completeAnnounced=!0,this.hud.clearCrash(),this.hud.showCrash(this.playerDown==="landed"?"✔ MISSION COMPLETE — press Esc":"✔ MISSION COMPLETE — land for the bonus, or press Esc"),this.audio?.sting("victory");else if(this.playerDown!=="flying"||this.trainingDefeat)this.missionState="failed";else if(t.state==="failed"){this.missionState="failed";const i=e.find(r=>r.status==="failed"&&!r.optional),a=i?.id&&this.script.objectives.find(r=>r.id===i.id)?.kind==="hard-deck"?"KNOCK IT OFF — HARD DECK":`FAILED: ${(i?.label??"objective").toUpperCase()}`;this.hud.showCrash(`✘ ${a} — press Esc`)}}}callKill(t){if(this.calledOut.add(t),t===this.player){this.trainingDefeat=!0,this.hud.showCrash("✘ KNOCK IT OFF — he gunned you. Press Esc"),this.radio("Range: guns kill on the student. Knock it off, knock it off."),this.audio?.sting("defeat");return}this.pilots.set(t,new yr([new R(0,t.model.position.y,-200)],.7)),this.toast("GUNS, GUNS, GUNS — KILL CALLED",2800),this.radio("Range: good kill, good kill. Knock it off — fight's over.")}addGroundTarget(t,e,n){const i=this.env.terrainHeight(e,n),a=new Fe,r=h=>new Ee({color:h,flatShading:!0});let o=6,l=3;if(t==="bunker"){const h=new xt(new re(14,5,14),r(7830898));h.position.y=2.5;const d=new xt(new re(8,3,8),r(6449246));d.position.y=6.5,a.add(h,d),o=10,l=4}else if(t==="sam"){const h=new xt(new re(6,2.5,6),r(5923154));h.position.y=1.25;const d=new xt(new Oe(2.4,2.4,.5,10),r(9081218));d.rotation.z=Math.PI/3,d.position.y=4,d.name="samDish",a.add(h,d),o=6,l=3}else if(t==="truck"){const h=new xt(new re(2.4,2.2,6.5),r(5200452));h.position.y=1.6;const d=new xt(new re(2.4,1.6,1.8),r(4081718));d.position.set(0,1.3,-4),a.add(h,d),o=2,l=1.5}else{const h=new xt(new Oe(2.6,2.8,1.2,8),r(6970432));h.position.y=.6;const d=new xt(new re(.3,.3,2.4),r(3355443));d.position.set(0,1.4,-.8),d.rotation.x=-.3,a.add(h,d),o=3,l=1}a.position.set(e,i,n),this.scene.add(a);const c={id:this.nextGroundId++,kind:t,mesh:a,pos:new R(e,i+l,n),hp:o,alive:!0,cooldown:6+Math.random()*4};return this.groundTargets.push(c),c}buildAirfield(t){if(this.env.theater==="ocean"){this.buildCarrier();return}const e=this.env.terrainHeight(0,-200)+.4,n=new Fe,i=new xt(new ln(t==="modern"?44:36,1200),new Ee({color:t==="modern"?3816768:7038272}));if(i.rotation.x=-Math.PI/2,i.position.set(0,e,-200),n.add(i),t==="modern")for(let a=-740;a<=320;a+=90){const r=new xt(new ln(1.4,30),new Ee({color:13619918}));r.rotation.x=-Math.PI/2,r.position.set(0,e+.1,a),n.add(r)}for(const a of[-380,-180]){const r=new xt(new re(26,9,34),new Ee({color:t==="modern"?6054495:6049592,flatShading:!0}));r.position.set(-58,this.env.terrainHeight(-58,a)+4.5,a),n.add(r)}this.scene.add(n),this.homeField={xMin:-26,xMax:26,zMin:-820,zMax:420}}buildCarrier(){const t=new Fe,e=20,n=new xt(new re(34,18,300),new Ee({color:6120555,flatShading:!0}));n.position.y=e-9.8,t.add(n);const i=new xt(new re(46,1.6,312),new Ee({color:3948613,flatShading:!0}));i.position.y=e-.8,t.add(i);for(let r=-140;r<=140;r+=34){const o=new xt(new ln(1.2,16),new Ee({color:14211278}));o.rotation.x=-Math.PI/2,o.position.set(0,e+.05,r),t.add(o)}const a=new xt(new re(9,16,24),new Ee({color:5330781,flatShading:!0}));a.position.set(19,e+8,42),t.add(a),t.position.set(0,0,-200),this.scene.add(t),this.homeDeckY=e,this.homeField={xMin:-23,xMax:23,zMin:-356,zMax:-44}}groundHeightAt(t,e,n=1/0){const i=this.env.terrainHeight(t,e),a=this.homeField;return this.homeDeckY!==null&&a&&n>this.homeDeckY-2&&t>a.xMin&&t<a.xMax&&e>a.zMin&&e<a.zMax?Math.max(i,this.homeDeckY):i}rotateSpeed(){const t=this.player.spec.id;return this.player.spec.era==="modern"?t==="f14"||t==="f22"?86:72:this.player.spec.cruiseSpeedMs*.75}startGroundRoll(){const t=this.homeDeckY!==null,e=t?-70:380,n=this.groundHeightAt(0,e)+1.5;this.player.model.spawn(0,n,e,0,0),this.groundRoll=!0,this.groundSpeed=0;const i=Math.round(this.rotateSpeed()*1.94384);this.toast(t?`ON THE CAT — burner up, rotate at ${i} kt`:this.player.spec.era==="modern"?`CLEARED FOR TAKEOFF — rotate at ${i} kt`:"CLEARED FOR TAKEOFF — full throttle, ease back when she's light",4500)}stepGroundRoll(t){const e=this.player.model,n=e.controls,i=this.player.spec,a=i.propulsion,r=this.homeDeckY!==null;let o=a.kind==="jet"?n.afterburner?a.abThrustN:a.milThrustN*n.throttle:a.maxStaticThrustN*n.throttle;r&&this.groundSpeed<65&&(o+=i.massKg*9);const l=.03*i.massKg*9.81,c=.5*1.225*this.groundSpeed*this.groundSpeed*i.wingAreaM2*.06;this.groundSpeed=Math.max(0,this.groundSpeed+(o-l-c)/i.massKg*t);const h=new Le().setFromQuaternion(e.quaternion,"YXZ");h.y+=-n.yaw*.25*t*Math.min(this.groundSpeed/10,1),e.quaternion.setFromEuler(new Le(0,h.y,0,"YXZ"));const d=new R(0,0,-1).applyQuaternion(e.quaternion);e.velocity.copy(d).multiplyScalar(this.groundSpeed),e.position.addScaledVector(e.velocity,t),e.position.y=this.groundHeightAt(e.position.x,e.position.z)+1.5;const u=e.lastSample;u.speedMs=this.groundSpeed,u.altitudeM=e.position.y,u.headingRad=Math.atan2(d.x,-d.z);const p=this.rotateSpeed();if(this.groundSpeed>p&&n.pitch>.15){this.liftOff();return}const g=this.homeField;g&&(e.position.x<g.xMin||e.position.x>g.xMax||e.position.z<g.zMin||e.position.z>g.zMax)&&(this.groundRoll=!1,this.groundSpeed>p*.85&&this.liftOff())}liftOff(){this.groundRoll=!1,this.player.model.velocity.y=3,this.toast("AIRBORNE",2e3)}updateFlak(t){const e=this.player.model.position;let n=!1;if(this.mission&&this.missionState==="running"&&this.playerDown==="flying"&&e.y-this.env.terrainHeight(e.x,e.z)<2600)if(this.player.spec.era==="wwi"){const r=this.mission;n=Math.hypot(e.x-r.zone.x,e.z-r.zone.z)<2600}else for(const r of this.groundTargets)r.alive&&Math.hypot(e.x-r.pos.x,e.z-r.pos.z)<2400&&(n=!0);const i=this.flak.update(t,n,{position:this.player.model.position,velocity:this.player.model.velocity},a=>this.onCombatantHit(this.player,a,-1));i!==null&&this.audio?.explosionAt(i)}buildBalloonMesh(){const t=new Fe,e=new xt(new Pa(9,12,10),new Ee({color:12103824,flatShading:!0}));e.scale.set(1,.75,1.4),t.add(e);const n=new xt(new re(1.6,1.2,1.6),new Ee({color:4864808}));return n.position.y=-10,t.add(n),t}noteAceDown(t){t!==this.aceCombatant||this.aceKilled||!this.mission?.ace||(this.aceKilled=!0,this.toast(`★ ${this.mission.ace.name.toUpperCase()} GOES DOWN ★`,3600),this.audio?.sting("ace"))}paintAce(t){const e=new Et(11542560);t.spec.era==="wwi"?t.mesh.traverse(n=>{const a=n.material;a?.color&&a.color.lerp(e,.7)}):t.mesh.traverse(n=>{if(n.name!=="fin")return;const i=n.material;i?.color&&i.color.setHex(11542560)})}spawnWingman(){if(this.mission?.script?.rules.wingmen===!1)return;const t=this.player.spec;this.wingman||(this.wingman=this.addCombatant(t,0),this.pilots.set(this.wingman,new Pi(Je(t),this.player.model,this.mission?.wingman?.skill??.75)));const e=this.player.model.position,n=new R(70,12,90).applyQuaternion(this.player.model.quaternion);if(this.wingman.respawn(e.x+n.x,Math.max(e.y+n.y,this.env.terrainHeight(e.x+n.x,e.z+n.z)+200),e.z+n.z,t.cruiseSpeedMs*1.1,this.player.model.sample.headingRad),this.resetTrail(this.wingman),this.mission?.wingman2||this.furball){this.wingman2||(this.wingman2=this.addCombatant(t,0),this.pilots.set(this.wingman2,new Pi(Je(t),this.player.model,this.mission?.wingman2?.skill??.7,-1)));const i=new R(-70,12,90).applyQuaternion(this.player.model.quaternion);this.wingman2.respawn(e.x+i.x,Math.max(e.y+i.y,this.env.terrainHeight(e.x+i.x,e.z+i.z)+220),e.z+i.z,t.cruiseSpeedMs*1.1,this.player.model.sample.headingRad),this.resetTrail(this.wingman2)}if(this.furball){this.wingman3||(this.wingman3=this.addCombatant(t,0),this.pilots.set(this.wingman3,new Pi(Je(t),this.player.model,.7,1)));const i=new R(130,24,170).applyQuaternion(this.player.model.quaternion);this.wingman3.respawn(e.x+i.x,Math.max(e.y+i.y,this.env.terrainHeight(e.x+i.x,e.z+i.z)+240),e.z+i.z,t.cruiseSpeedMs*1.1,this.player.model.sample.headingRad),this.resetTrail(this.wingman3)}}resetTrail(t){this.trails.get(t)?.reset(t.model,t.spec.wingSpanM/2)}spawnSkirmishBandit(t){const e=x_(this.player.spec);let n=t;n||(n=this.addCombatant(e,1),this.pilots.set(n,new ni(Je(e),jn().skill)));const i=e.era==="modern"?4e3:1200,a=this.player.model.position,r=Math.random()*Math.PI*2,o=a.x+Math.sin(r)*i,l=a.z-Math.cos(r)*i,c=Math.max(a.y+(Math.random()-.3)*400,this.env.terrainHeight(o,l)+400);n.respawn(o,c,l,e.cruiseSpeedMs,Math.random()*Math.PI*2),this.resetTrail(n),this.applyDifficulty(n)}respawnAll(){const t=this.env.terrainHeight(0,0)+kc[this.player.spec.era];if(this.player.respawn(0,t,0,this.player.spec.cruiseSpeedMs*1.1,0),this.playerDown="flying",this.spawnWingman(),!this.mission){for(const e of this.combatants)e.side===1&&this.spawnSkirmishBandit(e);this.respawnTimers.clear()}}getResult(){const t=!!this.script?.rules.training;return{objectives:this.tracker?.report(),training:t,kills:t?0:this.kills,survived:this.playerDown==="flying"||this.playerDown==="landed",missionComplete:this.mission?this.missionState==="complete":null,wingmanKills:this.wingmanKills,wingmanLost:!!this.wingman&&!this.wingman.alive,wingman2Kills:this.wingman2Kills,wingman2Lost:!!this.wingman2&&!this.wingman2.alive,aceKilled:this.aceKilled,landed:this.playerDown==="landed"}}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.hud.resize()}update(t){if(this.input.menuRequested)return this.input.menuRequested=!1,!1;if(this.input.cameraToggleRequested&&(this.input.cameraToggleRequested=!1,this.cameraMode=this.cameraMode==="cockpit"?"chase":this.cameraMode==="chase"?"flyby":"cockpit"),this.input.respawnRequested&&(this.input.respawnRequested=!1,this.mission||(this.hud.clearCrash(),this.respawnAll())),this.input.muteToggleRequested&&(this.input.muteToggleRequested=!1,this.audio?.toggleMute()),this.input.blackBoxRequested&&(this.input.blackBoxRequested=!1,this.dumpBlackBox()),this.input.wingmanOrderRequested){this.input.wingmanOrderRequested=!1;const a=this.wingman?this.pilots.get(this.wingman):null;if(a instanceof Pi){a.mode=a.mode==="engage"?"cover":"engage";const r=this.wingman2?this.pilots.get(this.wingman2):null;r instanceof Pi&&(r.mode=a.mode),this.toast(a.mode==="engage"?"WINGMEN: ENGAGE — cleared to hunt":"WINGMEN: COVER — on your wing",1800)}}if(this.input.pauseRequested&&(this.input.pauseRequested=!1,this.paused=!this.paused,this.toast(this.paused?"⏸ PAUSED — P to resume":"▶ RESUMED",this.paused?6e4:1200)),this.paused)return this.renderer.render(this.scene,this.camera),!0;for(this.recordBlackBox(t),this.killCam&&(this.killCam.t-=t,this.killCam.t<=0?this.killCam=null:t*=.35),this.updateArcadeResupply(t),this.handleWeaponInputs(t),this.playerDown==="flying"&&this.input.update(this.player.model.controls,t),this.accumulator+=Math.min(t,.1);this.accumulator>=Tr;)this.stepPhysics(Tr),this.accumulator-=Tr;if(!this.mission)for(const a of this.combatants){if(a===this.player||a.alive){this.respawnTimers.delete(a);continue}const r=a===this.wingman||a===this.wingman2||a===this.wingman3,o=(this.respawnTimers.get(a)??(r?15:7))-t;o<=0?(this.respawnTimers.delete(a),r?this.spawnWingman():this.spawnSkirmishBandit(a)):this.respawnTimers.set(a,o)}this.missionTime+=t,this.updateFlak(t),this.updateRadio(t);const e=this.missionState;this.evaluateMission(),e==="running"&&this.missionState==="failed"&&this.audio?.sting("defeat");for(const a of this.combatants)a.updateEffects(t);for(const[a,r]of this.trails)r.update(t,a.model,a.spec.wingSpanM/2,a.alive&&Pv(a.model)&&!this.groundRoll);this.effects.update(t);for(const a of this.combatants){a.mesh.position.copy(a.model.position),a.mesh.quaternion.copy(a.model.quaternion);const r=a.mesh.getObjectByName("abFlame");r&&(r.visible=a.model.controls.afterburner&&a.alive);const o=a.mesh.getObjectByName("propDisc"),l=a.spec.blipSwitch&&a.model.controls.brake;o&&(o.rotation.z+=t*40*(l?.05:a.model.controls.throttle));const c=a.mesh.getObjectByName("muzzleFlash");if(c){const h=a===this.player?this.playerDown==="flying"&&this.input.firing&&this.selectedWeapon==="gun"&&a.gun.ammo>0:!!this.pilots.get(a)?.wantsFire&&a.alive&&a.gun.ammo>0;c.visible=h&&Math.random()>.35,c.visible&&c.scale.setScalar(1.2+Math.random()*1.2)}if(a.spec.id==="f14"){const h=Ot.clamp((a.model.sample.speedMs-130)/170,0,1)*.55,d=a.mesh.getObjectByName("swingL"),u=a.mesh.getObjectByName("swingR");d&&(d.rotation.y=h),u&&(u.rotation.y=-h)}}{const a=this.player.mesh.getObjectByName("gear");if(a){const r=this.player.model.position.y-this.env.terrainHeight(this.player.model.position.x,this.player.model.position.z);a.visible=this.groundRoll||this.playerDown==="landed"||r<250&&this.player.model.sample.speedMs<130}}if(this.updateCamera(t),this.touch?.sync(),this.audio){const a=this.player.model.controls,r=this.playerDown==="flying";this.audio.update(t,{era:this.player.spec.era,throttle:r?a.throttle:0,speedMs:this.player.model.sample.speedMs,afterburner:a.afterburner&&r,firingGun:r&&this.input.firing&&this.selectedWeapon==="gun"&&this.player.gun.ammo>0,gunRateHz:this.player.gun.spec.rateHz,growl:this.player.missileSpec&&this.selectedWeapon==="msl"?this.lockedTarget?"lock":"seek":"off",inbound:!!this.missileSystem?.inboundFor(this.player.id),rwr:this.rwrAudio(),combat:(()=>{const o=this.pickTarget(this.player);if(!o||this.playerDown!=="flying")return 0;const l=o.model.position.distanceTo(this.player.model.position);return Ot.clamp(1-l/4500,0,1)})()})}const n=this.player.model.position,i=n.y-this.env.terrainHeight(n.x,n.z);return this.hud.update(i,this.cameraMode==="cockpit",this.combatInfo()),this.renderer.render(this.scene,this.camera),!0}toastEl=null;toast(t,e=2200){this.toastEl?.remove();const n=document.createElement("div");n.className="kill-toast",n.textContent=t,document.getElementById("ui")?.appendChild(n),this.toastEl=n,setTimeout(()=>{this.toastEl===n&&(n.remove(),this.toastEl=null)},e)}announceKill(){const e=this.player.spec.era==="wwi"?["VICTORY!","HE GOES DOWN!","GOT HIM!"]:["SPLASH ONE!","GOOD KILL!","BANDIT DOWN!"];if(this.toast(e[Math.min(e.length-1,Math.floor(Math.random()*e.length))]),this.kills>this.bestStreak){this.bestStreak=this.kills;try{localStorage.setItem(`jets.best.${this.player.spec.era}`,String(this.bestStreak))}catch{}}}recordBlackBox(t){if(this.blackBoxTimer-=t,this.blackBoxTimer>0)return;this.blackBoxTimer=.1;const e=this.player.model,n=e.sample,i=navigator.getGamepads?navigator.getGamepads():[],a=i&&Array.from(i).find(r=>r&&r.connected);this.blackBox.push({pad:a?a.axes.slice(0,4).map(r=>+r.toFixed(2)):null,t:+performance.now().toFixed(0),inP:+e.controls.pitch.toFixed(2),inR:+e.controls.roll.toFixed(2),inY:+e.controls.yaw.toFixed(2),thr:+e.controls.throttle.toFixed(2),bank:Math.round(n.bankRad*57.3),pitch:Math.round(n.pitchRad*57.3),hdg:Math.round((n.headingRad*57.3+360)%360),g:+n.gLoad.toFixed(1),aoa:+(n.alphaRad*57.3).toFixed(1),beta:+(n.betaRad*57.3).toFixed(1),spd:Math.round(n.speedMs),alt:Math.round(n.altitudeM),cam:this.cameraMode}),this.blackBox.length>300&&this.blackBox.shift()}dumpBlackBox(){const t=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(o=>o&&o.connected):[],e={build:"2026-12-26 20:47Z",aircraft:this.player.spec.id,handling:fs(),mouseFly:this.input.mouseFly,touch:!!this.touch,gamepads:t.map(o=>({id:o.id,axes:o.axes.map(l=>+l.toFixed(3))})),samples:this.blackBox},n=JSON.stringify(e);navigator.clipboard?.writeText(n).catch(()=>{});const i=new Blob([n],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(i),a.download="flight-data.json",a.click(),URL.revokeObjectURL(a.href);const r=document.createElement("div");r.className="crash-banner",r.style.borderColor="#7ec8ff",r.style.color="#7ec8ff",r.textContent="FLIGHT DATA SAVED (copied + downloaded) — paste it to Claude",document.getElementById("ui")?.appendChild(r),setTimeout(()=>r.remove(),3500)}updateArcadeResupply(t){if(fs()!=="arcade"||this.playerDown!=="flying")return;const e=this.input.firing&&this.selectedWeapon==="gun";this.gunRegenDelay=e?1.2:Math.max(0,this.gunRegenDelay-t),!e&&this.gunRegenDelay<=0&&this.player.gun.regenerate(t,(this.player.spec.era==="modern"?35:12)*this.perks.gunRegenMult);const n=this.player;n.missileSpec&&n.missiles<n.missileCap&&(this.missileRegenTimer-=t,this.missileRegenTimer<=0&&(this.missileRegenTimer=20,n.missiles++)),n.bvrSpec&&n.bvrMissiles<n.bvrCap&&(this.bvrRegenTimer-=t,this.bvrRegenTimer<=0&&(this.bvrRegenTimer=30,n.bvrMissiles++)),n.bombs<n.bombCap&&(this.bombRegenTimer-=t,this.bombRegenTimer<=0&&(this.bombRegenTimer=25,n.bombs++)),n.missileSpec&&(n.flares<n.decoyCap||n.chaff<n.decoyCap)&&(this.flareRegenTimer-=t,this.flareRegenTimer<=0&&(this.flareRegenTimer=6,n.flares<n.decoyCap&&n.flares++,n.chaff<n.decoyCap&&n.chaff++))}handleWeaponInputs(t){if(this.launchCooldown-=t,this.flareCooldown-=t,this.input.weaponToggleRequested){this.input.weaponToggleRequested=!1;const r=this.script?.rules.gunsOnly?["gun"]:this.player.missileSpec?["gun","msl","bvr","bomb"]:["gun","bomb"];this.selectedWeapon=r[(r.indexOf(this.selectedWeapon)+1)%r.length],this.lockedTarget=null}this.input.lockRequested&&(this.input.lockRequested=!1,this.tryLock()),this.input.flareRequested&&(this.input.flareRequested=!1,this.missileSystem&&this.flareCooldown<=0&&this.playerDown==="flying"&&(this.flareCooldown=.25,this.player.flares>0&&(this.player.flares--,this.missileSystem.dropFlare(this.player.id,this.player.model.position,this.player.model.velocity,"flare")),this.player.chaff>0&&(this.player.chaff--,this.missileSystem.dropFlare(this.player.id,this.player.model.position,this.player.model.velocity,"chaff"))));const e=this.selectedWeapon==="bvr",n=e?(this.player.bvrSpec?.lockRangeM??16e3)*1.05:9e3,i=e?vr(this.player.spec.id)?.gimbalRad??1:1;this.lockedTarget&&(!this.lockedTarget.alive||!this.inSeekerEnvelope(this.lockedTarget,i,n))&&(this.lockedTarget=null),(this.selectedWeapon==="msl"||this.selectedWeapon==="bvr")&&!this.lockedTarget&&this.tryLock();const a=this.playerDown==="flying"&&this.input.firing;if(this.bombCooldown-=t,this.selectedWeapon==="bomb"&&a&&this.bombCooldown<=0&&this.player.bombs>0&&!this.groundRoll){this.bombCooldown=.45,this.player.bombs--;const r=this.player.model,o=new R(0,-1.6,0).applyQuaternion(r.quaternion).add(r.position);this.bombSystem.drop(this.player.id,o,r.velocity),this.audio?.launch()}if(a&&!this.prevFiring&&(this.selectedWeapon==="msl"||this.selectedWeapon==="bvr")&&this.missileSystem){const r=this.selectedWeapon==="bvr",o=r?this.player.bvrSpec:this.player.missileSpec,l=r?this.player.bvrMissiles:this.player.missiles;if(this.lockedTarget&&o&&l>0&&this.launchCooldown<=0){this.launchCooldown=1,r?this.player.bvrMissiles--:this.player.missiles--;const c=this.player.model,h=new R(0,0,-1).applyQuaternion(c.quaternion);this.missileSystem.launch(o,this.player.id,c.position.clone().addScaledVector(h,3),h,c.velocity,this.lockedTarget.id),this.audio?.launch()}}this.prevFiring=a}inSeekerEnvelope(t,e,n){const i=this.player.model,a=t.model.position.clone().sub(i.position);if(a.length()>n)return!1;const o=new R(0,0,-1).applyQuaternion(i.quaternion);return a.normalize().dot(o)>Math.cos(e)}tryLock(){const t=this.selectedWeapon==="bvr"?this.player.bvrSpec:this.player.missileSpec;if(!t)return;let e=null,n=1/0;for(const i of this.combatants){if(!i.alive||i.side===this.player.side||this.calledOut.has(i)||!this.inSeekerEnvelope(i,Math.min(t.seekerConeRad*.7,.5),t.lockRangeM))continue;const a=i.model.position.distanceToSquared(this.player.model.position);a<n&&(n=a,e=i)}this.lockedTarget=e}updateAiWeapons(t){if(!this.missileSystem)return;const e=new Map;for(const n of this.missileSystem.views()){if(n.phase==="lost"||n.phase==="decoyed")continue;const i=e.get(n.targetId);i?i.push(n):e.set(n.targetId,[n])}for(const n of this.combatants){if(n===this.player||!n.alive||!n.missileSpec)continue;const i=(this.aiMissileCooldown.get(n)??3)-t;this.aiMissileCooldown.set(n,i);const a=this.pickTarget(n);if(i<=0&&a&&n.missiles>0){const d=a.model.position.clone().sub(n.model.position),u=d.length(),p=new R(0,0,-1).applyQuaternion(n.model.quaternion),g=Math.acos(Ot.clamp(d.normalize().dot(p),-1,1)),v=this.signatureOf(a),m=n.bvrSpec&&n.bvrMissiles>0&&u>4500*v&&u<9500*v&&g<.25&&this.aiRadarLock(n)===a,f=u>1200&&u<5500&&g<.35&&n.missiles>0;if(m||f){const S=m?n.bvrSpec:n.missileSpec;m?n.bvrMissiles--:n.missiles--;const[b,_]=jn().missileCadence;this.aiMissileCooldown.set(n,b+Math.random()*(_-b)),this.missileSystem.launch(S,n.id,n.model.position.clone().addScaledVector(p,3),p,n.model.velocity,a.id),n.model.position.distanceTo(this.player.model.position)<4e3&&this.audio?.launch()}}const r=e.get(n.id),o=!!r?.some(d=>d.spec.seeker==="radar"),l=!!r?.some(d=>d.spec.seeker==="ir"),c=(this.aiFlareCooldown.get(n)??0)-t;if(this.aiFlareCooldown.set(n,c),c<=0&&(l&&n.flares>0||o&&n.chaff>0)){this.aiFlareCooldown.set(n,jn().flareBurstCooldown);for(let d=0;d<2;d++)l&&n.flares>0&&(n.flares--,this.missileSystem.dropFlare(n.id,n.model.position,n.model.velocity,"flare")),o&&n.chaff>0&&(n.chaff--,this.missileSystem.dropFlare(n.id,n.model.position,n.model.velocity,"chaff"))}const h=this.pilots.get(n);if(h&&"missileThreat"in h){let d=null,u=1/0;for(const p of r??[]){const g=p.position.distanceTo(n.model.position);(p.spec.seeker==="radar"?(p.phase==="illuminated"||p.phase==="active")&&g<9e3:g<2200)&&g<u&&(u=g,d=p.position)}h.missileThreat=d}}}radarSupport=(t,e)=>{const n=this.combatants.find(r=>r.id===e);if(!n?.alive)return!1;if(t===this.player.id)return this.playerDown==="flying"&&this.lockedTarget===n&&this.selectedWeapon==="bvr";const i=this.groundTargets.find(r=>r.id===t);if(i)return this.samTracks(i,n);const a=this.combatants.find(r=>r.id===t);return!a?.alive||!a.bvrSpec?!1:this.aiRadarLock(a)===n};aiRadarLock(t){const e=vr(t.spec.id);if(!e?.canLock||!t.bvrSpec||!t.alive)return null;const n=this.pickTarget(t);if(!n)return null;const i=new R(0,0,-1).applyQuaternion(t.model.quaternion),a=t.bvrSpec.lockRangeM*this.signatureOf(n);return Th(t.model.position,i,n.model.position,e.gimbalRad,a)?n:null}signatureOf(t){return t.spec.id==="f22"?.55:1}samTracks(t,e){if(t.kind!=="sam"||!t.alive||!e.alive)return!1;const n=this.script?.rules.samFloorAglM;if(n!==void 0){const i=e.model.position;if(i.y-this.env.terrainHeight(i.x,i.z)<n)return!1}return t.pos.distanceTo(e.model.position)<mr.lockRangeM*1.15*this.signatureOf(e)}stepPhysics(t){for(const a of this.combatants){const r=this.pilots.get(a);if(!r||!a.alive)continue;const o=a.model.position;let l=o.y-this.env.terrainHeight(o.x,o.z);this.hardDeckAltM!==null&&(l=Math.min(l,o.y-this.hardDeckAltM)),r.update(t,a.model,this.pickTarget(a)?.model??null,l)}for(const a of this.combatants){if(a===this.player&&this.groundRoll){this.stepGroundRoll(t);continue}a.model.step(t)}for(const a of this.combatants){const r=this.pilots.get(a),o=a===this.player?this.playerDown==="flying"&&this.input.firing&&this.selectedWeapon==="gun":!!r&&a.alive&&r.wantsFire,l=a.model;a.gun.update(t,o,a.id,l.position,l.quaternion,l.velocity,this.projectiles)}for(const a of this.raidBombers){if(!a.alive)continue;const r=(this.tailGunTimers.get(a)??.5)-t;if(r>0){this.tailGunTimers.set(a,r);continue}let o=null,l=Er.effectiveRangeM;for(const u of this.combatants){if(!u.alive||u.side===a.side||u===this.player&&this.playerDown!=="flying")continue;const p=u.model.position.distanceTo(a.model.position);p<l&&(l=p,o=u)}if(!o){this.tailGunTimers.set(a,.3);continue}this.tailGunTimers.set(a,.2+Math.random()*.25);const c=a.model.position.clone().add(new R(0,1.5,7).applyQuaternion(a.model.quaternion)),d=o.model.position.clone().addScaledVector(o.model.velocity,l/Er.muzzleVelMs).sub(c).normalize();this.projectiles.spawn(a.id,Er,c,d,a.model.velocity)}if(this.missileSystem){this.updateAiWeapons(t);for(const r of this.groundTargets){if(r.kind!=="sam"||!r.alive||this.playerDown!=="flying")continue;r.cooldown-=t;const o=r.mesh.getObjectByName("samDish");o&&(o.rotation.y+=t*1.5);const l=r.pos.distanceTo(this.player.model.position),c=this.signatureOf(this.player);if(r.cooldown<=0&&l<mr.lockRangeM*c&&this.samTracks(r,this.player)){r.cooldown=13+Math.random()*6;const h=this.player.model.position.clone().sub(r.pos).normalize().add(new R(0,.6,0)).normalize();this.missileSystem.launch(mr,r.id,r.pos.clone().addScaledVector(h,4),h,new R,this.player.id),this.audio?.launch(),this.toast("⚠ SAM LAUNCH",1600)}}const a=this.combatants.map(r=>({id:r.id,alive:r.alive,position:r.model.position,velocity:r.model.velocity}));this.missileSystem.update(t,a,this.env.terrainHeight,(r,o,l)=>{const c=this.combatants.find(h=>h.id===r);c&&this.onCombatantHit(c,o,l)},this.radarSupport)}const e=[];for(const a of this.combatants)a.alive&&e.push({id:a.id,position:a.model.position,radiusM:a.radiusM,onHit:(r,o)=>this.onCombatantHit(a,r,o)});const n={bunker:10,sam:7,truck:4,mg:3.5},i={bunker:"TARGET DESTROYED",sam:"SAM DESTROYED",truck:"TRUCK DESTROYED",mg:"MG POST SILENCED"};for(const a of this.groundTargets)a.alive&&e.push({id:a.id,position:a.pos,radiusM:n[a.kind],onHit:r=>{a.hp-=r,this.effects.spawn(a.pos.clone(),{size:3.5,growth:6,life:.6,color:16764006,opacity:.8}),a.hp<=0&&a.alive&&(a.alive=!1,this.effects.explosion(a.pos.clone()),this.audio?.explosionAt(a.pos.distanceTo(this.player.model.position)),a.mesh.visible=!1,a.kind!=="bunker"&&this.kills++,this.toast(i[a.kind]))}});if(this.balloon?.alive){const a=this.balloon;e.push({id:999,position:a.pos,radiusM:11,onHit:r=>{a.hp-=r,this.effects.spawn(a.pos.clone(),{size:3,growth:5,life:.5,color:16764006,opacity:.8}),a.hp<=0&&a.alive&&(a.alive=!1,this.effects.explosion(a.pos.clone()),this.effects.spawn(a.pos.clone(),{size:20,growth:25,life:1.4,color:16738832,opacity:.9}),a.mesh.visible=!1,this.kills++)}})}for(const a of this.groundTargets)a.kind!=="truck"||!a.alive||!a.vel||(a.pos.addScaledVector(a.vel,t),a.pos.y=this.env.terrainHeight(a.pos.x,a.pos.z)+1.5,a.mesh.position.set(a.pos.x,a.pos.y-1.5,a.pos.z),a.mesh.quaternion.setFromUnitVectors(new R(0,0,-1),a.vel.clone().normalize()));this.projectiles.update(t,e,this.env.terrainHeight),this.bombSystem.update(t,this.env.terrainHeight,e,a=>this.audio?.explosionAt(a.distanceTo(this.player.model.position)));for(const a of this.combatants)this.groundCheck(a)}pickTarget(t){let e=null,n=1/0;if(this.calledOut.has(t))return null;for(const i of this.combatants){if(i===t||!i.alive||i.side===t.side||this.calledOut.has(i)||i===this.player&&this.playerDown!=="flying")continue;const a=t.model.position.distanceToSquared(i.model.position);a<n&&(n=a,e=i)}return e}onCombatantHit(t,e,n){if(this.calledOut.has(t))return;if(this.script?.rules.training&&t.alive&&t.hp-e<=0){this.callKill(t);return}const i=t.alive;if(t.hit(e,n),i&&!t.alive&&this.audio?.explosionAt(t.model.position.distanceTo(this.player.model.position)),t===this.player){this.audio?.hitThud(),!this.player.alive&&this.playerDown==="flying"&&(this.playerDown="shot-down",this.hud.showCrash(this.mission?"✝ SHOT DOWN — press Esc":"✝ SHOT DOWN — press R"),this.startKillCam(this.player));return}if(i&&!t.alive&&t.side!==this.player.side){if(t.lastHitBy===this.player.id){if(this.kills++,this.announceKill(),this.startKillCam(t),this.wingman?.alive&&Math.random()<.45){const a=this.mission?.wingman?.name??(this.player.spec.era==="wwi"?"Wingman":"Two");this.radio(this.player.spec.era==="wwi"?`${a}: Oh, well done!`:`${a}: good kill, good kill.`)}}else if(this.wingman&&t.lastHitBy===this.wingman.id){this.wingmanKills++;const a=this.mission?.wingman?.name;this.toast(this.player.spec.era==="wwi"?`${a?a.toUpperCase():"YOUR WINGMAN"} GETS ONE!`:`${a?a.toUpperCase():"WINGMAN"}: SPLASH ONE`)}else if(this.wingman2&&t.lastHitBy===this.wingman2.id){this.wingman2Kills++;const a=this.mission?.wingman2?.name;this.toast(this.player.spec.era==="wwi"?`${a?a.toUpperCase():"YOUR WINGMAN"} GETS ONE!`:`${a?a.toUpperCase():"WINGMAN"}: SPLASH ONE`)}}if(i&&!t.alive&&t===this.wingman2){const a=this.mission?.wingman2?.name;this.toast(`${a?a.toUpperCase():"YOUR SECOND WINGMAN"} IS DOWN`,2600)}if(i&&!t.alive&&t===this.wingman){const a=this.mission?.wingman?.name;this.toast(this.player.spec.era==="wwi"?`${a?a.toUpperCase():"YOUR WINGMAN"} GOES DOWN`:`${a?a.toUpperCase():"WINGMAN"} IS DOWN`,2600)}i&&!t.alive&&this.noteAceDown(t)}groundCheck(t){if(t===this.player&&this.groundRoll)return;const e=t.model.position,n=t===this.player?this.groundHeightAt(e.x,e.z,e.y):this.env.terrainHeight(e.x,e.z);if(!(e.y>=n+1.5))if(t===this.player){if(this.playerDown==="landed"){e.y=n+1.5,t.model.velocity.setScalar(0);return}if(this.playerDown==="flying"){const i=this.homeField,a=t.model.sample,r=!!i&&e.x>i.xMin&&e.x<i.xMax&&e.z>i.zMin&&e.z<i.zMax,o=t.model.velocity.y>-4.5&&a.speedMs<(t.spec.era==="modern"?105:34)&&Math.abs(a.bankRad)<.35;if(r&&o){this.playerDown="landed",e.y=n+1.5,t.model.velocity.setScalar(0);const l=this.homeDeckY!==null;this.toast(l?"TRAP — GOOD WIRE":"WHEELS DOWN",2400),this.hud.showCrash(this.missionState==="complete"?l?"✔ GOOD TRAP — welcome aboard, press Esc":"✔ WHEELS DOWN — home safe, press Esc":this.mission?"LANDED — objective incomplete, press Esc":"✔ LANDED — press R to fly again");return}this.playerDown="crashed",this.player.kill(),this.audio?.explosionAt(0),this.hud.showCrash(this.mission?"✝ CRASHED — press Esc":"✝ CRASHED — press R to fly again")}e.y=n+1.5,t.model.velocity.setScalar(0)}else t.alive&&this.audio?.explosionAt(e.distanceTo(this.player.model.position)),t.alive&&(t.kill(),t.side!==this.player.side&&(this.kills++,this.announceKill()),this.noteAceDown(t)),this.effects.explosion(e.clone()),t.mesh.visible=!1,e.y=n-100,t.model.velocity.setScalar(0)}evaluateMission(){if(this.tracker){this.evaluateScript();return}if(!this.mission||this.missionState!=="running")return;const t=this.mission;if(this.playerDown!=="flying"){this.missionState="failed";return}const e=this.combatants.filter(i=>i.side===1).every(i=>!i.alive);let n=!1;if(t.type==="patrol")n=e;else if(t.type==="balloon")n=!!this.balloon&&!this.balloon.alive;else if(t.type==="strike"){const i=this.groundTargets.find(a=>a.kind==="bunker");n=!!i&&!i.alive}else if(t.type==="sead"){const i=this.groundTargets.filter(a=>a.kind==="sam");n=i.length>0&&i.every(a=>!a.alive)}else if(t.type==="convoy"){const i=this.groundTargets.filter(a=>a.kind==="truck");n=i.filter(a=>!a.alive).length>=3;for(const a of i)if(a.alive&&Math.hypot(a.pos.x-t.zone.x,a.pos.z-t.zone.z)>6e3&&!n){this.missionState="failed",this.hud.showCrash("THE CONVOY GOT THROUGH — press Esc");return}}else if(t.type==="strafe"){const i=this.groundTargets.filter(a=>a.kind==="mg");n=i.length>0&&i.every(a=>!a.alive)}else if(t.type==="intercept"){for(const i of this.raidBombers.size?this.raidBombers:this.combatants){if(i.side!==1||!i.alive)continue;if(Math.hypot(i.model.position.x-t.zone.x,i.model.position.z-t.zone.z)<1200){this.missionState="failed",this.hud.showCrash("THE BOMBERS GOT THROUGH — press Esc");return}}n=this.raidBombers.size?[...this.raidBombers].every(i=>!i.alive):e}else if(t.type==="escort"){if(this.escortee&&!this.escortee.alive){this.missionState="failed",this.hud.showCrash("THE TWO-SEATER IS DOWN — press Esc");return}n=!!(this.escortee?this.pilots.get(this.escortee):null)?.finished}n&&(this.missionState="complete",this.completeAnnounced||(this.completeAnnounced=!0,this.hud.showCrash("✔ MISSION COMPLETE — press Esc to return"),this.audio?.sting("victory")))}combatInfo(){const t={ammo:this.player.gun.ammo,kills:this.kills,best:this.bestStreak,hpFrac:Math.max(0,this.player.hp/this.player.maxHp)},e=this.lockedTarget??this.pickTarget(this.player);if(e){const n=qi(),i=e.model.position.clone().project(this.camera),a=i.z<1&&Math.abs(i.x)<1&&Math.abs(i.y)<1;t.target={onScreen:a,sx:(i.x+1)/2*n.w,sy:(1-i.y)/2*n.h,dirX:i.x,dirY:i.y,behind:i.z>=1,rangeM:e.model.position.distanceTo(this.player.model.position),locked:e===this.lockedTarget}}if(this.wingman){const n=this.pilots.get(this.wingman),i=this.wingman2?.alive?this.mission?.wingman2?.name:void 0;t.wingman={alive:this.wingman.alive,mode:n instanceof Pi?n.mode:"engage",name:this.mission?.wingman?.name?`${this.mission.wingman.name}${i?` + ${i}`:""}`:void 0}}if(this.player.missileSpec){const n=this.player.model.position,i=this.player.model.sample.headingRad,a=[];for(const r of this.combatants){if(r===this.player||!r.alive)continue;const o=r.model.position.distanceTo(n);if(o>3e4)continue;const l=r.model.position.x-n.x,c=r.model.position.z-n.z;let h=Math.atan2(l,-c)-i;if(h>Math.PI&&(h-=2*Math.PI),h<-Math.PI&&(h+=2*Math.PI),Math.abs(h)>Math.PI/3)continue;const d=r===this.lockedTarget;let u;if(d){const p=r.model.position.clone().sub(n).normalize();u=this.player.model.velocity.clone().sub(r.model.velocity).dot(p)}a.push({bearingRad:h,rangeM:o,hostile:r.side!==0,bugged:d,closureMs:u})}t.contacts=a}if(this.player.missileSpec){t.weapon={kind:this.selectedWeapon,name:this.selectedWeapon==="gun"?"GUN":this.selectedWeapon==="bomb"?"MK-82":this.selectedWeapon==="bvr"?this.player.bvrSpec.name:this.player.missileSpec.name,missiles:this.selectedWeapon==="bomb"?this.player.bombs:this.selectedWeapon==="bvr"?this.player.bvrMissiles:this.player.missiles,flares:this.player.flares,chaff:this.player.chaff,locked:!!this.lockedTarget,inFlight:this.ownRadarMissileStatus()};const n=this.missileSystem?.inboundFor(this.player.id);if(n){const i=n.pos.clone().project(this.camera);t.threat={dirX:i.x,dirY:i.y,behind:i.z>=1}}t.rwr=this.rwrContacts()}if(!this.player.missileSpec&&this.selectedWeapon==="bomb"&&(t.weapon={kind:"bomb",name:"COOPER",missiles:this.player.bombs,flares:0,locked:!1}),this.selectedWeapon==="bomb"&&this.player.bombs>0&&this.playerDown==="flying"&&!this.groundRoll){const n=this.player.model,i=new R;if(Dv(n.position,n.velocity,this.env.terrainHeight,i)){const a=i.project(this.camera),r=qi();t.ccip={onScreen:a.z<1&&Math.abs(a.x)<1&&Math.abs(a.y)<1,sx:(a.x+1)/2*r.w,sy:(1-a.y)/2*r.h}}}if(this.mission){const n=this.mission,i=this.player.model.position,a=this.missionState==="complete"||this.missionState==="failed",r=this.tracker?this.objectiveWorld():null,o=this.tracker?.current()??null,l=o?.kind==="land";let c=!a&&r?this.tracker.navPoint(r):null;if(!a&&o?.kind==="destroy-ground"){let S=1/0;for(const b of this.groundTargets){const _=Math.hypot(b.pos.x-i.x,b.pos.z-i.z);b.alive&&b.kind===o.target&&_<S&&(S=_,c={x:b.pos.x,z:b.pos.z})}}const h=a||l?0:c?c.x:n.type==="escort"&&this.escortee?.alive?this.escortee.model.position.x:n.zone.x,d=a||l?-200:c?c.z:n.type==="escort"&&this.escortee?.alive?this.escortee.model.position.z:n.zone.z,u=Math.atan2(h-i.x,-(d-i.z)),p=Math.hypot(h-i.x,d-i.z),g=this.combatants.filter(S=>S.side===1&&S.alive).length,v=this.player.spec.era==="modern",m=this.homeDeckY!==null?"the boat":"home plate",f=this.missionState==="complete"?`Mission complete — RTB ${m}`:this.missionState==="failed"?`Mission failed — RTB ${m}`:r?this.tracker.warnings(r)[0]?`⚠ ${this.tracker.warnings(r)[0]}`:this.tracker.currentText(r)??"":n.type==="patrol"?`${v?"CAP":"Patrol"}: clear the sector (${g} hostile)`:n.type==="balloon"?"Destroy the observation balloon":n.type==="strike"?`Strike: destroy the bunker${this.groundTargets.some(S=>S.kind==="sam"&&S.alive)?" (SAM active)":""}`:n.type==="sead"?`SEAD: kill the SAM ring (${this.groundTargets.filter(S=>S.kind==="sam"&&S.alive).length} up)`:n.type==="convoy"?`Convoy: stop the trucks (${this.groundTargets.filter(S=>S.kind==="truck"&&S.alive).length} rolling)`:n.type==="strafe"?`Silence the machine-gun line (${this.groundTargets.filter(S=>S.kind==="mg"&&S.alive).length} firing)`:n.type==="intercept"?`Intercept: stop the bombers (${g} inbound)`:v?"Protect the strike package":"Escort the two-seater";t.mission={text:f,bearingRad:u,distanceM:p,state:this.missionState}}if(this.homeField&&this.playerDown==="flying"&&(!this.mission||this.missionState!=="running")){const n=this.player.model.position,i=this.homeDeckY!==null?-90:240,a=this.groundHeightAt(0,i)+2,r=Math.hypot(n.x,n.z-i);if(r<6e3&&r>120&&n.y-a<900){const o=a+r*.0612,l=Ot.clamp((n.y-o)/Math.max(r*.05,25),-1.5,1.5),c=this.player.model.sample.speedMs,h=this.player.spec.era==="modern"?this.homeDeckY!==null?78:88:this.player.spec.cruiseSpeedMs*.8;t.approach={dev:l,speed:c>h*1.12?"FAST":c<h*.85?"SLOW":"ON SPD",distanceM:r}}}return t}rwrHeard=new Set;rwrAudio(){const t=this.rwrContacts(),e=new Set(t.map(n=>n.id));for(const n of e)this.rwrHeard.has(n)||this.audio?.rwrNewContact();return this.rwrHeard=e,cv(t)}rwrContacts(){if(!this.missileSystem||this.playerDown!=="flying")return[];const t=this.player,e=this.missileSystem.views().filter(a=>a.targetId===t.id),n=a=>e.some(r=>r.ownerId===a&&r.phase==="illuminated"),i=[];for(const a of this.combatants){if(!a.alive||a.side===t.side)continue;const r=vr(a.spec.id);r&&i.push({id:a.id,symbol:r.rwrSymbol,kind:"air",position:a.model.position,forward:new R(0,0,-1).applyQuaternion(a.model.quaternion),gimbalRad:r.gimbalRad,searchRangeM:r.searchRangeM,lockedOnMe:(a.bvrMissiles>0||n(a.id))&&this.aiRadarLock(a)===t,guidingAtMe:n(a.id)})}for(const a of this.groundTargets)a.kind!=="sam"||!a.alive||i.push({id:a.id,symbol:_o.sa8.rwrSymbol,kind:"ground",position:a.pos,forward:null,gimbalRad:Math.PI,searchRangeM:_o.sa8.searchRangeM,lockedOnMe:this.samTracks(a,t),guidingAtMe:n(a.id)});return e.forEach((a,r)=>{a.phase==="active"&&i.push({id:5e3+r,symbol:"M",kind:"missile",position:a.position,forward:null,gimbalRad:Math.PI,searchRangeM:(a.spec.pitbullRangeM??4e3)*1.5,lockedOnMe:!0,guidingAtMe:!0})}),lv({position:t.model.position,headingRad:t.model.sample.headingRad},i)}ownRadarMissileStatus(){const t=this.missileSystem?.views().filter(i=>i.ownerId===this.player.id&&i.spec.seeker==="radar"),e=t?.[t.length-1];if(!e)return;const n={heat:"",illuminated:"HOLD LOCK",datalink:"DATALINK",inertial:"NO LINK",active:"PITBULL",decoyed:"TRASHED",lost:"TRASHED"}[e.phase];return`${e.spec.name} ${n}`}radio(t){this.radioBox||(this.radioBox=document.createElement("div"),this.radioBox.className=`radio-box ${this.player.spec.era}`,document.getElementById("ui")?.appendChild(this.radioBox)),this.audio?.radioSquelch();const e=document.createElement("div");for(e.className="radio-line",e.textContent=t,this.radioBox.appendChild(e);this.radioBox.children.length>3;)this.radioBox.firstChild?.remove();setTimeout(()=>{e.classList.add("fade"),setTimeout(()=>e.remove(),900)},4500)}clockOf(t){const e=this.player.model,n=t.model.position.clone().sub(e.position);let i=Math.atan2(n.x,-n.z)-e.sample.headingRad;for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return`${(Math.round(i/(Math.PI/6))+12-1+12)%12+1} o'clock`}updateRadio(t){if(this.playerDown!=="flying")return;this.radioCooldown-=t;const e=this.player.spec.era==="wwi";for(const[i,a]of[[this.wingman,this.mission?.wingman?.name],[this.wingman2,this.mission?.wingman2?.name]]){if(!i?.alive)continue;const r=this.pickTarget(i),o=!!r&&r.model.position.distanceTo(i.model.position)<2600,l=this.wingmanEngaged.get(i)??!1;if(o&&!l&&this.radioCooldown<=0&&r){this.radioCooldown=6;const c=a??(e?"Wingman":"Two");this.radio(e?`${c}: Tally-ho! Going in — ${this.clockOf(r)}.`:`${c}: engaged, bandit ${this.clockOf(r)}.`)}this.wingmanEngaged.set(i,o)}const n=!!this.missileSystem?.inboundFor(this.player.id);if(n&&!this.prevInbound){const i=this.wingman?.alive?this.mission?.wingman?.name:null,a=this.callsign?`${this.callsign}, `:"";this.radio(i?`${i}: ${a}BREAK — missile inbound!`:"RWR: MISSILE — defend!")}if(this.prevInbound=n,this.vectorTimer-=t,this.vectorTimer<=0){this.vectorTimer=24+Math.random()*10;const i=this.pickTarget(this.player);if(i){const a=this.player.model.position,r=i.model.position.clone().sub(a),o=String(Math.round((Math.atan2(r.x,-r.z)*180/Math.PI%360+360)%360)).padStart(3,"0"),l=r.length()/1e3;if(e){const c=i.model.position.y>a.y+150?", above you":i.model.position.y<a.y-150?", below":"";this.radio(`Flight: enemy machines about, ${this.clockOf(i)}${c}.`)}else this.radio(`OVERLORD: ${this.callsign?`${this.callsign}, `:""}bandits bearing ${o}, ${(l*.539957).toFixed(0)} miles.`)}}}startKillCam(t){this.killCam||this.mission?.type==="balloon"||(this.killCam={victim:t,t:2.4})}updateCamera(t){if(this.killCam){const i=this.killCam.victim.model.position,a=performance.now()*5e-4,r=Math.max(this.killCam.victim.spec.wingSpanM*3.2,34);this.camera.position.set(i.x+Math.cos(a)*r,i.y+r*.35,i.z+Math.sin(a)*r),this.camera.up.set(0,1,0),this.camera.lookAt(i.x,i.y,i.z),this.player.mesh.visible=!0;return}const e=this.player.model,n=e.quaternion;if(this.cameraMode==="flyby"){this.player.mesh.visible=!0;const i=this.flybyPos.clone().sub(e.position),a=new R(0,0,-1).applyQuaternion(n),r=-i.dot(a);if(this.flybyPos.lengthSq()===0||r<-240||r>950||i.length()>1300){const o=e.velocity.lengthSq()>1?e.velocity.clone().normalize():a;this.flybyPos.copy(e.position).addScaledVector(o,430).add(new R((Math.random()-.5)*180,18+Math.random()*45,(Math.random()-.5)*180)),this.flybyPos.y=Math.max(this.flybyPos.y,this.env.terrainHeight(this.flybyPos.x,this.flybyPos.z)+10)}this.camera.position.copy(this.flybyPos),this.camera.up.set(0,1,0),this.camera.lookAt(e.position);return}if(this.cameraMode==="cockpit"){const i=new R(0,.65,-.8).applyQuaternion(n).add(e.position);if(this.input.padlock){const a=this.lockedTarget?.alive?this.lockedTarget:this.pickTarget(this.player);if(a){this.camera.position.copy(i),this.camera.up.copy(new R(0,1,0).applyQuaternion(n)),this.camera.lookAt(a.model.position),this.player.mesh.visible=!1;return}}this.camera.position.copy(i),this.camera.quaternion.copy(n),this.player.mesh.visible=!1}else{this.player.mesh.visible=!0;const i=e.spec.era==="modern"?26:14,a=new R(0,i*.22,i).applyQuaternion(n).add(e.position),r=1-Math.exp(-t*5);this.chasePos.lerp(a,this.chasePos.lengthSq()===0?1:r),this.camera.position.copy(this.chasePos);const o=new R(0,1,0).applyQuaternion(n).lerp(new R(0,1,0),.1).normalize();this.camera.up.copy(o),this.camera.lookAt(e.position)}}dispose(){this.input.detach(),this.touch?.dispose(),this.hud.dispose(),this.missileSystem?.dispose(),this.bombSystem.dispose(),this.radioBox?.remove();for(const t of this.trails.values())t.dispose();this.projectiles.dispose(),this.effects.dispose();for(const t of this.combatants)t.dispose();this.scene.traverse(t=>{const e=t;e.geometry&&e.geometry.dispose();const n=e.material;Array.isArray(n)?n.forEach(i=>i.dispose()):n?.dispose()})}}const bo="jets.mount.v1",S_={fa18:"fa18",f14:"f14",f22:"f22",spad13:"late-birds","fokker-d7":"late-birds",se5a:"aces-birds",albatros:"aces-birds"};function nd(s){const t=ys();if(s==="nato"){const n=[Gn];return pe(t,"fa18")&&n.push(Fh),pe(t,"f14")&&n.push(Bh),pe(t,"f22")&&n.push(Oh),n}if(s==="entente"){const n=[Xo];return pe(t,"late-birds")&&n.push(Yo),pe(t,"aces-birds")&&n.push(jo),n}const e=[qo];return pe(t,"late-birds")&&e.push(Ko),pe(t,"aces-birds")&&e.push(Ma),e}function Fc(s){const t=nd(s);try{const e=JSON.parse(localStorage.getItem(bo)??"{}");return t.find(n=>n.id===e[s])??t[0]}catch{return t[0]}}function b_(s,t){try{const e=JSON.parse(localStorage.getItem(bo)??"{}");e[s]=t,localStorage.setItem(bo,JSON.stringify(e))}catch{}}class w_{root;constructor(t,e,n){this.root=document.createElement("div"),this.root.className="menu",this.root.innerHTML=`
      <h1>PROJECT&nbsp;JETS</h1>
      <p class="tagline">A CENTURY OF AIR COMBAT — ONE BLOODLINE</p>
      <div class="eras">
        <section class="era era-wwi">
          <h2>1917 · THE GREAT WAR</h2>
          <div class="planes"></div>
          <button class="career-btn" data-era="wwi">CAREER — THE DYNASTY BEGINS</button>
        </section>
        <section class="era era-modern">
          <h2>2026 · MODERN ERA</h2>
          <div class="planes"></div>
          <button class="career-btn" data-era="modern">CAREER — THE LINE CONTINUES</button>
        </section>
      </div>
      <div class="settings-row">
        <button class="handling-btn"></button>
        <button class="handling-btn difficulty-btn"></button>
        <button class="handling-btn skirmish-count-btn"></button>
        <button class="handling-btn skirmish-foe-btn"></button>
      </div>
      <p class="controls-hint">${Jo()?"Right thumb: stick · Left edge: throttle · FIRE / AB / BRK buttons · ☰ menu · a bandit patrols each map":"W/S pitch · A/D roll · Q/E rudder · Space fire · F weapon · T lock · X flare · G wingman orders · Shift/Ctrl throttle · Tab afterburner · B brake/blip · P pause · M mouse-fly · V sound · C camera · R respawn · Esc menu"}</p>
      <p class="build-stamp">build 2026-12-26 20:47Z</p>`;const i=this.root.querySelectorAll(".planes"),a=ys(),r=(v,m)=>{for(const f of m){const S=document.createElement("button"),b=S_[f.id];b&&!pe(a,b)?(S.textContent=`🔒 ${f.name} — LEGACY SHOP`,S.disabled=!0,S.classList.add("locked")):(S.textContent=`SKIRMISH — ${f.name}`,S.addEventListener("click",()=>e(f))),v.appendChild(S)}};r(i[0],kh),r(i[1],Gh),this.root.querySelectorAll(".career-btn").forEach(v=>{v.addEventListener("click",()=>n(v.dataset.era))});const o=this.root.querySelector(".handling-btn"),l=()=>{const v=fs();o.innerHTML=v==="arcade"?"HANDLING: <b>ARCADE</b> — direct control, no hidden assists <small>(click for SIM)</small>":"HANDLING: <b>SIM</b> — full aerodynamics + FCS <small>(click for ARCADE)</small>"};l(),o.addEventListener("click",()=>{Yv(fs()==="arcade"?"sim":"arcade"),l()});const c=this.root.querySelector(".difficulty-btn"),h={rookie:"ENEMIES: <b>ROOKIE</b> — forgiving foes <small>(click to change)</small>",pilot:"ENEMIES: <b>PILOT</b> — a fair fight <small>(click to change)</small>",ace:"ENEMIES: <b>ACE</b> — they want you dead <small>(click to change)</small>"},d=()=>{c.innerHTML=h[yo()]};d(),c.addEventListener("click",()=>{const v=["rookie","pilot","ace"];jv(v[(v.indexOf(yo())+1)%v.length]),d()});const u=this.root.querySelector(".skirmish-count-btn"),p=this.root.querySelector(".skirmish-foe-btn"),g=()=>{const v=ps();u.innerHTML=`SKIRMISH: <b>${v.count===1?"1v1":v.count===2?"2v2":"4v4 FURBALL"}</b> <small>(click to change)</small>`,p.innerHTML=`FOES: <b>${v.foe==="mixed"?"MIXED":v.foe==="mig29"?"FULCRUMS":"FLANKERS"}</b> <small>(modern skirmish)</small>`};g(),u.addEventListener("click",()=>{const v=ps();v.count=v.count===1?2:v.count===2?4:1,Ic(v),g()}),p.addEventListener("click",()=>{const v=ps();v.foe=v.foe==="mixed"?"mig29":v.foe==="mig29"?"su27":"mixed",Ic(v),g()}),t.appendChild(this.root)}dispose(){this.root.remove()}}function T_(s){const t=s.pilots.filter(e=>e.era==="modern");return{sorties:t.reduce((e,n)=>e+n.sorties,0),victories:t.reduce((e,n)=>e+n.victories,0),medals:t.reduce((e,n)=>e+n.medals.length,0),setpieces:s.setPiecesDone?.length??0}}function E_(s,t){return s[t.stat]>=t.at}function A_(s){const t=s.at;switch(s.stat){case"sorties":return`${t} modern-era ${t===1?"sortie":"sorties"} flown`;case"victories":return`${t} modern-era ${t===1?"victory":"victories"}`;case"medals":return`${t} modern-era ${t===1?"decoration":"decorations"}`;case"setpieces":return`${t} set-piece ${t===1?"mission":"missions"} completed`}}const R_=[{id:"letter-first-week",kind:"letter",title:"A letter home, the first week",dayOffset:6,key:{stat:"sorties",at:1},body:{entente:`Dear Mother,

I am arrived and assigned: {squadron}. They have given me a {mount}, which is a small brown thing that smells of castor oil and wants to turn right whatever I ask of it. The Major says a man either learns that in his first week or does not have a second. I have had my first week.

The others are kind in the way of people who have decided not to learn your name yet. I do not blame them. There are four empty pegs in the hut and nobody has told me whose they were.

Do not worry about me. I am careful, and I am told I have good hands.

Your loving son,
{first}`,central:`Dear Mother,

I am arrived and assigned: {squadron}. My machine is a {mount} — three wings, one above the other like shelves, and an engine that drags the whole aeroplane round after it. The Staffel leader says it will out-turn anything in the sky provided the pilot is still conscious. I think he was joking.

The men here are quiet at table. There are places laid that nobody sits at, and I have learned not to ask.

Do not worry about me. I am careful, and I am told I have good hands.

Your loving son,
{first}`}},{id:"photo-flight-line",kind:"photo",title:"The flight line",scene:"flight-line",key:{stat:"sorties",at:2},caption:"{squadron}, spring 1917. {first} is second from the left. He wrote the names of the others on the back, and then, later, crossed most of them out."},{id:"sortie-1",kind:"sortie",title:"From the logbook: the best day",slot:0,key:{stat:"sorties",at:3}},{id:"letter-first-victory",kind:"letter",title:"The first one",dayOffset:19,key:{stat:"victories",at:1},body:{entente:`Dear Father,

You asked me to tell you honestly, so I shall. I shot down an {foe} on Tuesday. He did not see me. I came out of the sun as I was taught and held the trigger for perhaps two seconds, and his machine simply stopped being an aeroplane.

They stood me a drink. I have the confirmation from the battery that watched it fall. Everyone says the first is the hard one. What nobody says is that it is not hard at all, and that is the part I cannot get past.

I am quite well. Tell Mother the socks arrived.

{first}`,central:`Dear Father,

You asked me to tell you honestly, so I shall. I shot down a {foe} on Tuesday. He did not see me. I came out of the sun as I was taught and held the trigger for perhaps two seconds, and his machine simply stopped being an aeroplane.

There was a cup for me in the mess that evening, with the date on it. Everyone says the first is the hard one. What nobody says is that it is not hard at all, and that is the part I cannot get past.

I am quite well. Tell Mother the parcel arrived.

{first}`}},{id:"photo-the-mount",kind:"photo",title:"The machine",scene:"the-mount",key:{stat:"victories",at:2},caption:'His {mount}, with the rigger who kept it flying. "She is not mine," he wrote, "I am hers until further notice."'},{id:"letter-the-machine",kind:"letter",title:"About the machine",dayOffset:40,key:{stat:"sorties",at:5},body:{entente:`Dear Tom,

You want to know what it is like, so here is the truth of the {mount}. The whole engine spins — cylinders and all — and it is a great heavy flywheel bolted to your nose. Turn left and she lifts her nose and tries to stall. Turn right and she drops it and goes round like a dropped plate. So you learn to go right when it matters. The Hun knows this too, which makes for an odd sort of chess.

There is no throttle to speak of. You have a button on the stick that cuts the spark, and you play it like a telegraph key all the way down to the grass.

If you are ever tempted: be a sailor.

{first}`,central:`Dear Karl,

You want to know what it is like, so here is the truth of the {mount}. The whole engine spins — cylinders and all — and it is a great heavy flywheel bolted to your nose. Turn one way and she lifts her nose and tries to stall. Turn the other and she drops it and goes round like a dropped plate. So you learn which way to go when it matters. The English know this too, which makes for an odd sort of chess.

There is no throttle to speak of. You have a button on the stick that cuts the spark, and you play it like a telegraph key all the way down to the grass.

If you are ever tempted: be a sailor.

{first}`}},{id:"sortie-2",kind:"sortie",title:"From the logbook: the one they talked about",slot:1,key:{stat:"victories",at:3}},{id:"letter-empty-chair",kind:"letter",title:"The empty chair",dayOffset:71,key:{stat:"medals",at:1},body:{entente:`Dear Mother,

They have given me a ribbon and I am to wear it. I would rather not write about why. {tally}

We lost the boy who shared my hut on Thursday. He had been with us eleven days. I packed his kit myself because I did not want a stranger to do it, and found he had been keeping a diary, and that I was in it, and that he thought I was not afraid of anything.

I am afraid of everything. I simply go anyway. I think that is all the ribbon means.

Your son,
{first}`,central:`Dear Mother,

They have given me a cross and I am to wear it. I would rather not write about why. {tally}

We lost the boy who shared my room on Thursday. He had been with us eleven days. I packed his things myself because I did not want a stranger to do it, and found he had been keeping a diary, and that I was in it, and that he thought I was not afraid of anything.

I am afraid of everything. I simply go anyway. I think that is all the cross means.

Your son,
{first}`}},{id:"photo-portrait",kind:"photo",title:"The portrait",scene:"portrait",key:{stat:"setpieces",at:1},caption:"{rank} {first} {surname}. Taken on leave, in a studio, in a uniform that had been pressed for the purpose. He looks about nineteen. He was."},{id:"sortie-3",kind:"sortie",title:"From the logbook: the last page",slot:2,key:{stat:"setpieces",at:2}},{id:"photo-the-field",kind:"photo",title:"The field",scene:"the-field",key:{stat:"sorties",at:8},caption:"The aerodrome, taken from the road. A row of canvas hangars, a windsock, one machine coming in. Nothing marks the place now."},{id:"letter-whoever-flies-next",kind:"letter",title:"To whoever flies next",dayOffset:120,key:{stat:"victories",at:5},body:{entente:`To be opened by whichever of mine takes it up after me.

I do not know who you are. A son, a grand-daughter, somebody a hundred years on with my nose and my bad temper. I know only that you fly, because we do, and that somebody has told you about me, and made it sound finer than it was.

Here is what I would have you know. Height is life. Speed is life. Look behind you. The machine does not love you and the sky does not care, and you will go up anyway, and that is the family failing and I am sorry for passing it on.

Come home. That is the only victory they do not have to confirm.

{first} {surname}
{squadron}`,central:`To be opened by whichever of mine takes it up after me.

I do not know who you are. A son, a grand-daughter, somebody a hundred years on with my nose and my bad temper. I know only that you fly, because we do, and that somebody has told you about me, and made it sound finer than it was.

Here is what I would have you know. Height is life. Speed is life. Look behind you. The machine does not love you and the sky does not care, and you will go up anyway, and that is the family failing and I am sorry for passing it on.

Come home. That is the only victory they do not have to confirm.

{first} {surname}
{squadron}`}}];function id(s){if(!Be(s))return[];const t=T_(s);return R_.map(e=>({item:e,unlocked:E_(t,e.key),hint:A_(e.key)}))}function Ar(s){const t=id(s);return{open:t.filter(e=>e.unlocked).length,total:t.length}}const C_={entente:"Sopwith Camel",central:"Fokker Dr.I",nato:"Viper"},P_={entente:"Albatros",central:"Sopwith",nato:"bandit"};function tl(s,t){const e=new Date(s+"T12:00:00Z");return e.setUTCDate(e.getUTCDate()+t),e.toISOString().slice(0,10)}function sd(s,t){const e=(s.chronicle??[]).find(n=>n.pilotId===t.id);return e?tl(e.dateISO,-2):"1917-04-01"}function ad(s,t,e){const n=e.victories>=5?`It is ${e.victories} now, if you are counting. I have stopped.`:e.victories>0?`It is ${e.victories} now, if you are counting. I try not to.`:"I have not yet brought anything down, and they gave it to me anyway, which tells you how things are here.",i={first:e.firstName,surname:t.surname,squadron:Qo[e.side],mount:C_[e.side],foe:P_[e.side],rank:Ln(e),victories:String(e.victories),tally:n};return s.replace(/\{(\w+)\}/g,(a,r)=>i[r]??a)}function I_(s,t){const e=Be(s);if(!e)return null;const n=e.side==="central"?"central":"entente";return{title:t.title,dateLine:`${Qo[e.side]} · ${Qe(tl(sd(s,e),t.dayOffset))}`,body:ad(t.body[n],s,e)}}function D_(s,t){const e=Be(s);return e?ad(t.caption,s,e):t.caption}const L_=[[/balloon/i,"balloon"],[/escort/i,"escort"],[/bomber|raid/i,"intercept"],[/strafe|trench/i,"strafe"]];function U_(s){const t=["patrol","balloon","escort","intercept","strafe"];if(s.missionType&&t.includes(s.missionType))return s.missionType;for(const[e,n]of L_)if(e.test(s.title))return n;return"patrol"}const N_={entente:[{title:"Dawn Patrol — Arras",type:"patrol",dayOffset:9,enemyCount:2},{title:"Balloon Attack — Douai",type:"balloon",dayOffset:23,enemyCount:1},{title:"Bomber Raid — Lens",type:"intercept",dayOffset:58,enemyCount:1}],central:[{title:"Dawn Patrol — Ypres",type:"patrol",dayOffset:9,enemyCount:2},{title:"Balloon Attack — Messines",type:"balloon",dayOffset:23,enemyCount:1},{title:"Escort Duty — the Scarpe",type:"escort",dayOffset:58,enemyCount:2}]};function k_(s){const t=Be(s);if(!t)return[];const e=(s.chronicle??[]).filter(a=>a.pilotId===t.id&&a.outcome!=="kia"&&F_(a)).sort((a,r)=>r.kills-a.kills||+!!r.note-+!!a.note||+(r.outcome==="complete")-+(a.outcome==="complete")||a.dateISO.localeCompare(r.dateISO)).slice(0,3).map(a=>({title:a.title,dateISO:a.dateISO,kills:a.kills,type:U_(a),enemyCount:Math.max(1,Math.min(3,a.enemyCount??Math.max(a.kills,1))),outcome:a.outcome,note:a.note,legend:!1})),n=t.side==="central"?"central":"entente",i=sd(s,t);for(let a=e.length;a<3;a++){const r=N_[n][a];e.push({title:r.title,dateISO:tl(i,r.dayOffset),kills:0,type:r.type,enemyCount:r.enemyCount,outcome:"complete",legend:!0})}return e}function F_(s){return s.era==="wwi"}function rd(s){let t=2166136261;for(const e of`${s.title}|${s.dateISO}`)t^=e.charCodeAt(0),t=Math.imul(t,16777619);return(t>>>0)%1e5/1e5}const od={entente:["Willoughby","Hart","Baker","Chapman","Ellis","Pryce","Whitmore","Dunn","Cole","Farrell"],central:["Vogel","Brandt","Keller","Sachs","Lehmann","Falk","Winter","Roth","Krause","Adler"],nato:["Duke","Static","Torch","Gypsy","Havoc","Reaper","Frost","Mongoose","Saber","Tex"]},O_={entente:["Manfred von Richthofen","Werner Voss","Ernst Udet","Lothar von Richthofen","Kurt Wolff"],central:["Albert Ball","James McCudden","Mick Mannock","Billy Bishop","Georges Guynemer"],nato:['Col. V. "DRAKON" Baranov','Maj. I. "WRAITH" Sorokin','Col. A. "KHAN" Nazarov','Maj. R. "VULTURE" Petrov','Col. D. "TEMPEST" Volkov']};function el(s,t,e,n){const i=O_[s].filter(r=>!t.includes(r));return{name:i.length?i[Math.floor(e()*i.length)]:`The New ${n==="wwi"?"Baron":"Colonel"}`,kills:n==="wwi"?8+Math.floor(e()*18):2+Math.floor(e()*5),alive:!0,sinceDeath:0}}const B_=12,ld="jets.campaign.v1";function cd(){try{const s=localStorage.getItem(ld);return s?JSON.parse(s):{}}catch{return{}}}function wo(s){try{const t=cd();t[s.era]=s,localStorage.setItem(ld,JSON.stringify(t))}catch{}}function z_(s,t){const e=[...od[s]],n=[];for(let i=0;i<6;i++){const a=Math.floor(t()*e.length);n.push({name:e.splice(a,1)[0],skill:.55+t()*.3,kills:0,status:"active"})}return n}function G_(s,t,e=Math.random){return{era:s,side:t,front:0,missionsFlown:0,aircraft:10,roster:z_(t,e),ace:el(t,[],e,s),deadAces:[],over:null}}function os(s,t){const e=cd()[s];if(e&&e.side===t&&!e.over)return e.ace||(e.ace=el(t,[],Math.random,s),e.deadAces=e.deadAces??[],wo(e)),e;const n=G_(s,t);return wo(n),n}function hd(s,t=Math.random){const e=s.roster.filter(n=>n.status==="active");return e.length?e[Math.floor(t()*e.length)]:null}function H_(s,t,e=Math.random){const n={frontDelta:0,wingmanFate:null,wingman2Fate:null,replacement:null,newAce:null,ended:null};if(s.over)return n;s.ace.alive&&t.aceKilled?(s.ace.alive=!1,s.ace.sinceDeath=0,s.deadAces.push(s.ace.name),n.frontDelta+=4):s.ace.alive?s.ace.kills+=e()<.5?1:0:++s.ace.sinceDeath>=2&&(s.ace=el(s.side,s.deadAces,e,s.era),n.newAce=s.ace.name);const i=(e()-.45)*4,a=t.missionComplete?7+e()*5:-(5+e()*4);n.frontDelta+=Math.round(a+i),s.front=Math.max(-100,Math.min(100,s.front+n.frontDelta)),t.playerPlaneLost&&s.aircraft--,t.wingmanLost&&s.aircraft--,t.wingman2Lost&&s.aircraft--,s.missionsFlown++,s.missionsFlown%2===0&&s.aircraft<B_&&s.aircraft++;const r=[{name:t.wingmanName,kills:t.wingmanKills,lost:t.wingmanLost,fate:"wingmanFate"},{name:t.wingman2Name??null,kills:t.wingman2Kills??0,lost:t.wingman2Lost??!1,fate:"wingman2Fate"}];for(const l of r){const c=l.name?s.roster.find(h=>h.name===l.name&&h.status==="active"):null;c&&(c.kills+=l.kills,l.lost&&(e()<.55?(c.status="kia",n[l.fate]="kia"):n[l.fate]="down"))}if(s.roster.filter(l=>l.status==="active").length<4){const l=new Set(s.roster.map(d=>d.name)),c=od[s.side].filter(d=>!l.has(d)),h=c.length?c[Math.floor(e()*c.length)]:`Rookie ${s.missionsFlown}`;s.roster.push({name:h,skill:.5+e()*.2,kills:0,status:"active"}),n.replacement=h}return s.front>=100?s.over="won":(s.front<=-100||s.aircraft<=0)&&(s.over="lost"),n.ended=s.over,wo(s),n}function To(s){const t=s.front;return t>=70?"The enemy is in full retreat. One more push.":t>=35?"The front is moving our way. Keep the pressure on.":t>=10?"We hold a slight edge, sector by sector.":t>-10?"The war is deadlocked. Every sortie counts.":t>-35?"We are losing ground. The squadron feels it.":t>-70?"The front is buckling. It gets worse every day.":"Collapse is near. Fly like everything depends on it — it does."}const dd=["jets.dynasty.v1","jets.campaign.v1","jets.mount.v1","jets.best.wwi","jets.best.modern","jets.handling","jets.difficulty"],Eo="JETS1.";function V_(){const s={};for(const e of dd)try{const n=localStorage.getItem(e);n!==null&&(s[e]=n)}catch{}const t=JSON.stringify(s);return Eo+btoa(unescape(encodeURIComponent(t)))}function W_(s){const t=s.trim();if(!t.startsWith(Eo))return"That does not look like a JETS save code.";let e;try{e=JSON.parse(decodeURIComponent(escape(atob(t.slice(Eo.length)))))}catch{return"Code is damaged — check that the whole thing was copied."}if(typeof e!="object"||e===null||!e["jets.dynasty.v1"])return"Code decodes, but there is no dynasty inside it.";try{JSON.parse(e["jets.dynasty.v1"])}catch{return"The dynasty in this code is corrupted."}try{for(const n of dd)e[n]!==void 0&&localStorage.setItem(n,e[n])}catch{return"Could not write the save (private browsing?)."}return null}const Oc={entente:["Arras","Vimy Ridge","Douai","Cambrai","Lens"],central:["Ypres","Messines","Armentières","the Scarpe","Monchy"]},$_=["Red Canyon","the Dagger Range","Sector Bravo","the Rift Valley","Point Mugu East"];function ai(s){return s[Math.floor(Math.random()*s.length)]}function q_(s){const t=ai(["patrol","patrol","balloon","escort","intercept","strafe"]),e=ai(["flanders","flanders","coast"]),n=ai(Oc[s.side]??Oc.entente),i=Qe(s.dateISO),a=Math.random()*Math.PI*2,r=2800+Math.random()*1800,o={x:Math.sin(a)*r,z:-Math.cos(a)*r},l=Math.min(2,1+Math.floor(s.victories/6));if(t==="balloon")return{era:"wwi",type:t,theater:e,side:s.side,zone:o,enemyCount:1,balloonAltM:500+Math.random()*200,title:`Balloon Attack — ${n}`,briefing:`${i}. An enemy observation balloon near ${n} has been directing artillery onto our trenches all week. Fly to the marked position and burn it down. Expect a defending scout — balloons are never left alone.`};if(t==="strafe")return{era:"wwi",type:t,theater:e,side:s.side,zone:o,enemyCount:1,title:`Trench Strafe — ${n}`,briefing:`${i}. A machine-gun line near ${n} has our infantry pinned and the push stalls tomorrow unless it goes quiet tonight. Four posts, dug in along the trench. Cooper bombs or guns — come in low along the line, not across it, and mind the archie.`};if(t==="intercept")return{era:"wwi",type:t,theater:e,side:s.side,zone:o,enemyCount:l,title:`Bomber Raid — ${n}`,briefing:`${i}. Observers report Gothas crossing the lines, heading for the aerodrome at ${n} with a scout escort. They are slow, they are huge, and they carry more guns than you'd like. Get above them, watch the gunners, and bring them down before they reach the field.`};if(t==="escort"){const c=[{x:o.x*.25,z:o.z*.25},{x:o.x*.55+600,z:o.z*.55},o];return{era:"wwi",type:t,theater:e,side:s.side,zone:o,enemyCount:l,route:c,title:`Escort Duty — ${n}`,briefing:`${i}. A reconnaissance two-seater is photographing the lines near ${n}. Stay with it until the camera run is complete. If the enemy scouts get through to it, the whole show is wasted — and the crew won't be coming home.`}}return{era:"wwi",type:"patrol",theater:e,side:s.side,zone:o,enemyCount:l,title:`Dawn Patrol — ${n}`,briefing:`${i}. Offensive patrol over ${n}. Enemy scouts have been working our side of the lines at first light. Sweep the marked sector and clear it. Watch the sun — that's where they'll come from.`}}function X_(s,t){const e=ai(["patrol","patrol","escort","intercept","strike","sead","convoy"]),n=ai(e==="strike"||e==="intercept"||e==="sead"||e==="convoy"?["desert","arctic"]:["desert","arctic","ocean"]),i=ai($_),a=Qe(s.dateISO),r=Math.random()*Math.PI*2,o=7e3+Math.random()*5e3,l={x:Math.sin(r)*o,z:-Math.cos(r)*o},c=Math.min(2,1+Math.floor(s.victories/5)),h=t?Sa(t):null,d=h?{name:`${h.firstName} ${t.surname}`,victories:h.victories}:void 0,u=d?` The red tail flash is your family's: ${d.name} scored ${d.victories} over the trenches a century ago. Fly like it.`:"";if(e==="escort"){const p=[{x:l.x*.3,z:l.z*.3},{x:l.x*.65-1200,z:l.z*.65},l];return{era:"modern",type:e,theater:n,side:"nato",zone:l,enemyCount:c,route:p,heritage:d,title:`Strike Escort — ${i}`,briefing:`${a}. A strike package is going through ${i} at medium level and hostile CAPs are up. You are the sweep: keep the Fulcrums off the package until it is off target. Lose the strikers, lose the war that day.`+u}}return e==="strike"?{era:"modern",type:e,theater:n,side:"nato",zone:l,enemyCount:1,heritage:d,title:`Deep Strike — ${i}`,briefing:`${a}. A hardened command bunker in ${i} is coordinating everything hostile in this sector, and it is defended: an SA-8 ring sits 900 meters east, and a CAP is up. Kill the radar or stay low and fast; either way the bunker dies today. Guns and missiles both work on soft structures.`+u}:e==="sead"?{era:"modern",type:e,theater:n,side:"nato",zone:l,enemyCount:1,heritage:d,title:`SEAD — ${i}`,briefing:`${a}. Three SA-8 sites went active in ${i} overnight and the whole strike schedule is grounded until they're dirt. This is Weasel work: make them launch, make them miss, kill the radars. Chaff is life. All three sites, no survivors.`+u}:e==="convoy"?{era:"modern",type:e,theater:n,side:"nato",zone:l,enemyCount:1,heritage:d,title:`Convoy Hunt — ${i}`,briefing:`${a}. A resupply convoy is running the road through ${i} under AAA escort — four trucks carrying enough materiel to matter. Stop at least three before they clear the sector. Bombs work; the gun works; sitting at altitude does not.`+u}:e==="intercept"?{era:"modern",type:e,theater:n,side:"nato",zone:l,enemyCount:c,heritage:d,title:`Alert Scramble — ${i}`,briefing:`${a}. A pair of Backfires with fighter escort is inbound toward the forward base at ${i}, coming in fast. You are the alert bird. The bombers are the mission — splash them before they reach the field. Burner is authorized, fuel is not your problem today.`+u}:{era:"modern",type:"patrol",theater:n,side:"nato",zone:l,enemyCount:c,heritage:d,title:`Combat Air Patrol — ${i}`,briefing:`${a}. Establish CAP over ${i}. Intel says Fulcrums have been probing the sector at random intervals. Sanitize the airspace: nothing hostile flies home.`+u}}function Y_(s,t=null,e=null){const n=s.era==="modern"?X_(s,t):q_(s);n.conditions=wh();const i={dawn:"Time on target: first light.",day:"",dusk:"Time on target: last light — the sun will be in somebody's eyes.",night:"A night sortie. Navigation lights off, eyes open."}[n.conditions.time],a={clear:"",scattered:"",overcast:" A solid deck sits over the sector; the fight happens under it."}[n.conditions.weather];if((i||a)&&(n.briefing+=` ${i}${a}`),n.theater==="ocean"&&(n.briefing+=" You launch from the carrier — full burner off the deck, and the wire is waiting when it's done."),e){n.briefing+=` ${To(e)}`,e.front<=-35&&(n.enemyCount=Math.min(3,n.enemyCount+1));const r=hd(e);r&&(n.wingman={name:r.name,skill:r.skill,kills:r.kills});const o=e.roster.filter(l=>l.status==="active"&&l.name!==r?.name);if(r&&o.length>=4){const l=o[Math.floor(Math.random()*o.length)];n.wingman2={name:l.name,skill:l.skill,kills:l.kills}}e.ace.alive&&n.type!=="balloon"&&Math.random()<.35&&(n.ace={name:e.ace.name,kills:e.ace.kills},n.briefing+=n.era==="wwi"?` One more thing: ${e.ace.name} hunts this sector — ${e.ace.kills} of ours went down to him. You'll know the aircraft when you see it.`:` Intel flags ${e.ace.name} airborne in the sector — ${e.ace.kills} allied losses to his name. Watch for the red-finned aircraft.`)}return n}function K_(s,t,e=null,n=null){const i=e?Sa(e):null,a={era:t.era,type:"setpiece",title:s.title,briefing:s.briefing.replace("{date}",Qe(t.dateISO)),side:t.side,theater:s.theater,conditions:{...s.conditions},zone:{...s.zone},enemyCount:0,script:s.script,setPieceId:s.id,mountId:s.heritageMount?ud(e):void 0,heritage:i&&e?{name:`${i.firstName} ${e.surname}`,victories:i.victories}:void 0};if(n&&s.script.rules.wingmen!==!1){const r=hd(n);r&&(a.wingman={name:r.name,skill:r.skill,kills:r.kills});const o=n.roster.filter(l=>l.status==="active"&&l.name!==r?.name);if(r&&o.length>=4){const l=o[Math.floor(Math.random()*o.length)];a.wingman2={name:l.name,skill:l.skill,kills:l.kills}}}return a}function ud(s){return Be(s)?.side==="central"?"fokker-dr1":"sopwith-camel"}const j_={patrol:"Sweep the sector and clear it of enemy scouts.",balloon:"Burn the observation balloon at the marked position.",escort:"Stay with the two-seater until its camera run is done.",intercept:"Bring the bombers down before they reach the aerodrome.",strafe:"Silence the machine-gun line along the trench."};function Z_(s,t,e){const n=rd(e),i=n*Math.PI*2,a=2800+n*7919%1*1800,r={x:Math.sin(i)*a,z:-Math.cos(i)*a},o=`${t.firstName} ${s.surname}`,l=e.legend?"There is no page for this one in the logbook — only the story as the family tells it.":`The logbook says: ${e.kills} ${e.kills===1?"victory":"victories"}, ${e.outcome==="complete"?"objective achieved":"objective not achieved"}${e.note?` — ${e.note}`:""}.`,c={era:"wwi",type:e.type,title:e.title,side:t.side,theater:n<.7?"flanders":"coast",conditions:{time:/dawn/i.test(e.title)?"dawn":n<.5?"day":"dusk",weather:n<.4?"clear":"scattered"},zone:r,enemyCount:e.enemyCount,mountId:ud(s),replay:{pilotName:o,dateISO:e.dateISO,kills:e.kills,legend:e.legend},briefing:`From the family archive. ${Qe(e.dateISO)} — ${Ln(t)} ${o}, ${t.squadron}. ${l} ${j_[e.type]} The machine is the one he flew; the sky is the one he flew it in. Nothing you do here changes what happened.`};return e.type==="balloon"&&(c.balloonAltM=500+n*200),e.type==="escort"&&(c.route=[{x:r.x*.25,z:r.z*.25},{x:r.x*.55+600,z:r.z*.55},r]),c}const J_=[{x:-1500,z:-2500},{x:-3500,z:-4200},{x:-4500,z:-5500},{x:-2500,z:-6200},{x:-200,z:-7e3},{x:1500,z:-7600}],Bc={x:2300,z:-8100},Rr=180,zc=[{id:"wadi-run",title:"The Low Road",tagline:"Canyon run — under the radar, down the wadi, one bunker at the end.",theater:"desert",conditions:{time:"dawn",weather:"clear"},zone:Bc,briefing:`{date}. A relay bunker at the head of the Serpent Wadi is the brain of the air-defence net in this sector, and three SA-8 vehicles sit around it with nothing to do but wait for you. Their radars cannot see below ${Math.round(Rr*3.28084/10)*10} feet over the ground. So you go in under that: six gates along the wadi floor, single ship, at first light. Watch the RWR — an 8 on the outer ring is a radar that is looking and not finding. Climb, and it finds. You will have to pop up to put bombs on the bunker; make it one pass. When the bunker goes, expect their alert fighters.`,script:{rules:{wingmen:!1,samFloorAglM:Rr},ground:[{kind:"bunker",...Bc},{kind:"sam",x:3400,z:-7300},{kind:"sam",x:-3300,z:-6900},{kind:"sam",x:-1200,z:-4200}],air:[{group:"alert",aircraft:"mig29",side:1,count:2,at:{x:7500,z:-13500},aglM:1400,headingRad:Math.PI*1.25,spacingM:400,behavior:{kind:"hunt"},afterObjective:"bunker"}],objectives:[{id:"gates",kind:"gates",label:"Fly the wadi",gates:J_,radiusM:320,maxAglM:320},{id:"bunker",kind:"destroy-ground",label:"Destroy the relay bunker",target:"bunker"},{id:"floor",kind:"stay-below",label:"Stay under the radar floor until the bunker is hit",aglM:Rr,graceS:4,optional:!0},{id:"home",kind:"land",label:"Bring it home",optional:!0}]}},{id:"alert-five",title:"Alert Five",tagline:"Carrier alert launch — two bombers inbound, you are on the catapult.",theater:"ocean",conditions:{time:"dusk",weather:"scattered"},zone:{x:0,z:-200},briefing:"{date}. You are strapped in on the catapult with the engine turning when the call comes: two Backfires with a Flanker escort, north-west, descending, coming for the boat. There is no time for a brief. Burner, salute, go — you have forty seconds to be off the deck. Then north-west and up. The bombers are the mission: neither of them gets within two and a half kilometres of the ship. The Flankers carry semi-active missiles — they must keep their noses on you to guide them, so make them choose between you and their own skins. If you have fuel and a deck afterwards, the wire is waiting.",script:{rules:{},ground:[],air:[{group:"bombers",aircraft:"backfire",side:1,count:2,at:{x:-28e3,z:-28200},aglM:1100,headingRad:Math.PI*.75,spacingM:900,behavior:{kind:"strike",dest:{x:0,z:-200}},skill:.4},{group:"escort",aircraft:"su27",side:1,count:2,at:{x:-26e3,z:-26200},aglM:1700,headingRad:Math.PI*.75,spacingM:600,behavior:{kind:"hunt"}}],objectives:[{id:"launch",kind:"airborne-within",label:"Get off the deck",seconds:40},{id:"bombers",kind:"destroy-air",label:"Splash both bombers",group:"bombers"},{id:"boat",kind:"defend-zone",label:"No bomber reaches the ship",group:"bombers",zone:{x:0,z:-200},radiusM:2500},{id:"escort",kind:"destroy-air",label:"Splash the escort",group:"escort",optional:!0},{id:"trap",kind:"land",label:"Trap back aboard",optional:!0}]}},{id:"hard-deck",title:"Knock It Off",tagline:"Hard-deck training duel — guns only, one instructor, one rule.",theater:"desert",conditions:{time:"day",weather:"clear"},zone:{x:0,z:-4e3},briefing:"{date}. Dagger Range, basic fighter manoeuvres, one versus one. Your opponent is the squadron's aggressor instructor in a brown-and-tan Viper, and he has been doing this since before you could drive. Guns only: nothing comes off the rails today. You meet head-on at eleven thousand feet; the fight is on at the merge. One rule above all the others — the hard deck is 5,000 feet on the altimeter. The ground is assumed to start there. Go below it for more than a moment and the fight is over, and so is your afternoon. Track him and hold the pipper on for a kill call. Nobody dies on the range; reputations do.",script:{rules:{wingmen:!1,gunsOnly:!0,training:!0,airStart:{aglM:3300,speedMs:230,headingRad:0}},ground:[],air:[{group:"aggressor",aircraft:"f16",side:1,count:1,at:{x:0,z:-7500},aglM:3300,headingRad:Math.PI,behavior:{kind:"hunt"},skill:.82,paint:"aggressor"}],objectives:[{id:"guns",kind:"destroy-air",label:"Gun the aggressor",group:"aggressor"},{id:"deck",kind:"hard-deck",label:"Stay above the 5,000 ft hard deck",altM:1524,graceS:2},{id:"home",kind:"land",label:"Full-stop landing",optional:!0}]}},{id:"heritage-flight",title:"Heritage Flight",tagline:"The museum piece — the founder's own type, flown over the 2026 base.",theater:"desert",conditions:{time:"day",weather:"clear"},zone:{x:0,z:-200},requiresUnlock:"museum-piece",heritageMount:!0,briefing:"{date}. Open day at the base, and the family's restored scout is on the programme. It weighs less than a Viper's fuel load and has no brakes, no radio, no flaps and no sense of humour. Take off from the grass beside the runway, fly the four gates of the display line low enough for the crowd to see the rigging, and put it back down in one piece — a pair of the squadron's jets will go over the top while you do. Everything you have learned about energy at five hundred knots is true here too. It just happens at ninety, and there is a rotary engine arguing with you about it.",script:{rules:{wingmen:!1,training:!0},ground:[],air:[{group:"flypast",aircraft:"f16",side:0,count:2,at:{x:-7e3,z:-900},aglM:320,headingRad:Math.PI/2,spacingM:60,behavior:{kind:"route",route:[{x:7e3,z:-900},{x:7e3,z:2500},{x:-7e3,z:2500},{x:-7e3,z:-900},{x:7e3,z:-900}]}}],objectives:[{id:"display",kind:"gates",label:"Fly the display line",radiusM:220,maxAglM:160,gates:[{x:0,z:-1500},{x:1300,z:-900},{x:1300,z:500},{x:300,z:1300}]},{id:"down",kind:"land",label:"Land it in one piece"}]}}],Ao=15,Ro=5;function Co(s,t){return!!s?.setPiecesDone?.includes(t)}function Q_(s,t,e,n,i){const a={legacy:0,firstCompletion:!1,bonusesEarned:0};return n&&(a.bonusesEarned=i.filter(r=>r.optional&&r.status==="done"&&r.kind!=="land").length,a.legacy+=a.bonusesEarned*Ro,Co(s,e)||(s.setPiecesDone=[...s.setPiecesDone??[],e],a.firstCompletion=!0,a.legacy+=Ao),t.legacy+=a.legacy,Un(s)),a}class fd{constructor(t,e,n){this.era=e,this.opts=n,this.root=document.createElement("div"),this.root.className="menu career",t.appendChild(this.root),this.dynasty=ys(),this.showHome()}root;dynasty;pendingMission=null;showDebrief(t,e){const n=this.dynasty;if(n&&t.replay){this.showReplayDebrief(t,e);return}const i=n?Ii(n,this.era):null;if(!n||!i){this.showHome();return}let a=e.survived,r="";!a&&Math.random()<.4&&(a=!0,r=this.era==="wwi"?"Pulled from the wreckage alive — bruised, lucky, and flying again within the week.":"Good chute. Combat search and rescue had you back on base by nightfall.");const o=n_(n,i,{victories:e.kills,survived:a,missionComplete:e.missionComplete===!0}),l=!!e.training,c=os(this.era,i.side),d=l?{frontDelta:0,wingmanFate:null,wingman2Fate:null,replacement:null,newAce:null,ended:null}:H_(c,{missionComplete:e.missionComplete===!0,playerPlaneLost:!e.survived,wingmanName:t.wingman?.name??null,wingmanKills:e.wingmanKills,wingmanLost:e.wingmanLost,wingman2Name:t.wingman2?.name??null,wingman2Kills:e.wingman2Kills,wingman2Lost:e.wingman2Lost,aceKilled:e.aceKilled});t.ace&&e.aceKilled&&(i.legacy+=25,Un(n)),e.landed&&e.missionComplete&&(i.legacy+=5,Un(n));const u=[];if(u.push(e.missionComplete?"Mission accomplished.":a?"Mission failed.":this.era==="wwi"?"The patrol did not return.":"Aircraft lost, pilot with it."),e.objectives&&t.setPieceId){for(const m of e.objectives){const f=m.status==="done"?"✔":m.status==="failed"?"✘":"–",S=m.status==="pending"?m.optional?" (bonus not earned)":" (not achieved)":m.optional?" (bonus)":"";u.push(`<span class="obj obj-${m.status}">${f} ${m.label}${S}</span>`)}const v=Q_(n,i,t.setPieceId,e.missionComplete===!0,e.objectives);v.firstCompletion&&u.push(`First time the family has flown this one through. +${Ao} legacy.`),v.bonusesEarned&&u.push(`${v.bonusesEarned} bonus objective${v.bonusesEarned===1?"":"s"}: +${v.bonusesEarned*Ro} legacy.`),l&&u.push("Training sortie: nothing was shot down and the front did not move.")}e.kills>0&&u.push(`${e.kills} ${e.kills===1?"victory":"victories"} confirmed.`),e.landed&&e.missionComplete&&u.push("Wheels down on the home strip, airframe intact. +5 legacy."),r&&u.push(r);for(const[v,m,f]of[[t.wingman,e.wingmanKills,d.wingmanFate],[t.wingman2,e.wingman2Kills,d.wingman2Fate]])v&&(m>0&&u.push(`${v.name} claimed ${m} — buy him a drink.`),f==="kia"?u.push(`${v.name} did not come back. His bunk is empty tonight.`):f==="down"&&u.push(`${v.name} went down but walked away. He'll fly again.`));t.ace&&e.aceKilled?u.push(`${t.ace.name} — ${t.ace.kills} victories — will never fly again. The whole front knows by nightfall. +25 legacy.`):t.ace&&!e.aceKilled&&u.push(`${t.ace.name} slipped away. His score keeps growing.`),d.newAce&&u.push(`Word from across the lines: a new champion rises — ${d.newAce}.`),d.replacement&&u.push(`A replacement pilot joined the squadron: ${d.replacement}.`),l||u.push(`The front ${d.frontDelta>=0?"moved our way":"slipped"} (${d.frontDelta>=0?"+":""}${d.frontDelta}). ${To(c)}`);for(const v of o.newMedals)u.push(`Awarded the ${v.name}.`);o.promotedTo&&u.push(`Promoted to ${o.promotedTo}.`),o.becameAce&&u.push(`${i.firstName} ${n.surname} is now an ACE.`),o.kia&&u.push(`${Ln(i)} ${i.firstName} ${n.surname} — killed in action, ${Qe(i.dateISO)}. The line endures.`);const p=[];t.ace&&e.aceKilled&&p.push(`Downed ${t.ace.name}`);for(const v of o.newMedals)p.push(`Awarded the ${v.name}`);o.promotedTo&&p.push(`Promoted to ${o.promotedTo}`),d.ended==="won"?p.push("CAMPAIGN VICTORY"):d.ended==="lost"&&p.push("The campaign was lost"),d.ended==="won"&&(n.warsWon=(n.warsWon??0)+1),Zv(n,{dateISO:i.dateISO,pilotId:i.id,era:this.era,title:t.title,kills:e.kills,outcome:o.kia?"kia":e.missionComplete?"complete":"failed",note:p.length?p.join(" · "):void 0,missionType:t.type,enemyCount:t.enemyCount});let g="";d.ended==="won"?(i.legacy+=50,Un(n),g=`<div class="war-end won">CAMPAIGN VICTORY — the ${this.era==="wwi"?"front":"theater"} is ours. +50 legacy.</div>`):d.ended==="lost"&&(g=`<div class="war-end lost">CAMPAIGN LOST — ${c.aircraft<=0?"the squadron has no aircraft left to fly":"the front collapsed"}. A new war begins.</div>`),this.root.innerHTML=`
      <h2 class="career-h">${t.title}</h2>
      ${g}
      <div class="debrief ${o.kia?"kia":e.missionComplete?"ok":""}">
        ${u.map(v=>`<p>${v}</p>`).join("")}
      </div>
      <div class="career-actions">
        <button data-act="home">${o.kia?"THE NEXT OF KIN":"CONTINUE"}</button>
      </div>`,this.bind()}showHome(){const t=this.dynasty,e=t?Ii(t,this.era):null;if(!t||!e){this.showCreation(!t);return}const n=e.medals.length?e.medals.map(c=>`<span class="medal">${c.name}</span>`).join(""):'<span class="medal none">No decorations yet</span>',i=t.pilots.filter(c=>c.status==="kia"),a=i.length?`<div class="fallen">In memoriam: ${i.map(c=>`${c.firstName} ${t.surname} (${c.era==="wwi"?"1917":"2026"}, ${c.victories} victories)`).join(" · ")}</div>`:"",r=Sa(t),o=this.era==="modern"&&r?`<div class="heritage">Heritage: ${r.firstName} ${t.surname}, ${r.victories} victories over the
         Western Front. Your Viper wears the family's red tail.</div>`:"",l=this.buildWarPanel(os(this.era,e.side));this.root.innerHTML=`
      <h2 class="career-h">${t.surname.toUpperCase()} DYNASTY · ${this.era==="wwi"?"1917":"2026"}</h2>
      ${l}
      <div class="pilot-card">
        <div class="pilot-name">${Ln(e)} ${e.firstName} ${this.era==="modern"&&Mo(t)?`"${Mo(t)}" `:""}${t.surname}</div>
        <div class="pilot-sub">${e.squadron} · ${Qe(e.dateISO)} · Generation ${e.generation}</div>
        <div class="pilot-stats">
          <span><b>${e.victories}</b> victories${e.victories>=5?" — ACE":""}</span>
          <span><b>${e.sorties}</b> sorties</span>
          <span><b>${qh(t)}</b> dynasty legacy</span>
        </div>
        <div class="pilot-medals">${n}</div>
      </div>
      ${o}
      ${a}
      <div class="career-actions">
        <button data-act="fly" class="primary">FLY NEXT MISSION</button>
        ${this.era==="modern"?'<button data-act="setpieces">SET PIECES</button>':""}
        <button data-act="shop">LEGACY · ${ba(t)} PTS</button>
        <button data-act="chronicle">CHRONICLE</button>
        <button data-act="archive">ARCHIVE${Be(t)?` · ${Ar(t).open}/${Ar(t).total}`:""}</button>
        <button data-act="backup">SAVE CODE</button>
        <button data-act="exit">MAIN MENU</button>
      </div>`,this.bind(),this.drawWarMap(os(this.era,e.side))}drawWarMap(t){const e=this.root.querySelector(".war-map");if(!e)return;const n=e.getContext("2d"),i=e.width,a=e.height,r=this.era==="wwi";n.fillStyle=r?"#4a5236":"#8a744e",n.fillRect(0,0,i,a);for(let c=0;c<240;c++){const h=c*127.1%1*0+(Math.sin(c*12.9898)*43758.5453%1+1)%1*i,d=(Math.sin(c*78.233)*12543.123%1+1)%1*a;n.fillStyle=r?"rgba(30,36,20,0.35)":"rgba(60,48,30,0.3)",n.fillRect(h,d,2.2,2.2)}const o=i*(.5-t.front/200*.9);n.fillStyle="rgba(160,40,30,0.18)",n.fillRect(0,0,o,a),n.fillStyle=r?"rgba(90,110,60,0.15)":"rgba(60,110,160,0.14)",n.fillRect(o,0,i-o,a),n.strokeStyle=r?"#e0d6b0":"#ffd98a",n.lineWidth=2,n.beginPath();for(let c=0;c<=a;c+=6){const h=o+Math.sin(c*.09+t.missionsFlown)*9+Math.sin(c*.031)*14;c===0?n.moveTo(h,c):n.lineTo(h,c)}if(n.stroke(),r){n.strokeStyle="rgba(30,30,24,0.5)",n.lineWidth=1;for(const c of[-14,14]){n.beginPath();for(let h=0;h<=a;h+=6){const d=o+c+Math.sin(h*.09+t.missionsFlown)*9+Math.sin(h*.031)*14;h===0?n.moveTo(d,h):n.lineTo(d,h)}n.stroke()}}const l=r?t.side==="central"?["Ypres","Messines","the Scarpe"]:["Arras","Cambrai","Lens"]:["Red Canyon","Sector Bravo","the Rift"];n.font="10px Georgia, serif",n.fillStyle="rgba(240,226,196,0.55)",l.forEach((c,h)=>{n.fillText(c,i*.12+h*i*.3,a*(.2+h%2*.55))}),n.fillStyle="#b8e6a0",n.fillRect(i-26,a/2-3,14,6),n.font="9px Consolas, monospace",n.fillText("HOME",i-40,a/2+16),t.ace.alive&&(n.fillStyle="#ff8a70",n.font="13px Georgia, serif",n.fillText("✠",Math.max(14,o*.35),a*.32),n.font="9px Georgia, serif",n.fillText(t.ace.name.split(" ").pop()??"",Math.max(6,o*.35-12),a*.32+13))}buildWarPanel(t){const e=t.roster.map(a=>`<span class="roster-pilot ${a.status==="kia"?"kia":""}">${a.name}${a.kills>0?` (${a.kills})`:""}</span>`).join(""),n=t.ace.alive?`<div class="ace-line">Their champion: <b>${t.ace.name}</b> — ${t.ace.kills} kills and counting.</div>`:'<div class="ace-line fallen">Their champion has fallen. The enemy flies leaderless — for now.</div>',i=t.deadAces.length?`<div class="ace-trophies">Aces downed: ${t.deadAces.join(" · ")}</div>`:"";return`
      <div class="war-panel">
        <div class="war-line">${To(t)}</div>
        ${n}
        ${i}
        <canvas class="war-map" width="520" height="190"></canvas>
        <div class="war-meta">
          <span>THEIR GROUND</span>
          <span>${t.aircraft} aircraft · mission ${t.missionsFlown+1}</span>
          <span>OURS</span>
        </div>
        <div class="roster">${e}</div>
      </div>`}showBackup(){const t=V_();this.root.innerHTML=`
      <h2 class="career-h">DYNASTY SAVE CODE</h2>
      <p class="career-sub">Your whole family history lives in this browser. Copy this code somewhere
        safe — paste it back on any device to restore the dynasty, campaigns, and unlocks.</p>
      <textarea class="save-code" readonly>${t}</textarea>
      <div class="career-actions"><button data-act="copy-code" class="primary">COPY CODE</button></div>
      <p class="career-sub">Restore from a code:</p>
      <textarea class="save-code restore" placeholder="Paste a JETS save code here..."></textarea>
      <div class="save-msg"></div>
      <div class="career-actions">
        <button data-act="restore-code">RESTORE</button>
        <button data-act="home">BACK</button>
      </div>`;const e=this.root.querySelector(".save-msg");this.root.querySelector('button[data-act="copy-code"]')?.addEventListener("click",()=>{navigator.clipboard?.writeText(t).catch(()=>{}),e.textContent="Copied to clipboard.",e.className="save-msg ok"}),this.root.querySelector('button[data-act="restore-code"]')?.addEventListener("click",()=>{const n=this.root.querySelector(".save-code.restore").value,i=W_(n);i?(e.textContent=i,e.className="save-msg bad"):(this.dynasty=ys(),e.textContent="Restored. Welcome back.",e.className="save-msg ok",setTimeout(()=>this.showHome(),900))}),this.bind()}showChronicle(){const t=this.dynasty,e=t.chronicle??[],n=e.filter(o=>o.note?.includes("Downed ")).length,i=t.pilots.reduce((o,l)=>o+l.victories,0),a=t.pilots.reduce((o,l)=>o+l.sorties,0),r=[...t.pilots].reverse().map(o=>{const c=e.filter(d=>d.pilotId===o.id).slice(-10).reverse().map(d=>`
        <div class="chron-entry ${d.outcome}">
          <span class="chron-date">${Qe(d.dateISO)}</span>
          <span class="chron-title">${d.title}</span>
          ${d.kills>0?`<span class="chron-kills">${d.kills} ✕</span>`:""}
          ${d.note?`<div class="chron-note">${d.note}</div>`:""}
        </div>`).join(""),h=o.medals.map(d=>`<span class="medal">${d.name}</span>`).join("");return`
        <div class="chron-pilot ${o.status}">
          <div class="chron-head">
            <span>Generation ${o.generation} · ${Ln(o)} ${o.firstName} ${t.surname} · ${o.era==="wwi"?"1917":"2026"}</span>
            <span class="chron-stat">${o.victories} victories · ${o.sorties} sorties${o.status==="kia"?" · ✝ fell in action":o.status==="active"?" · flying":""}</span>
          </div>
          ${h?`<div class="pilot-medals chron-medals">${h}</div>`:""}
          ${c||'<div class="chron-note none">No sorties recorded yet.</div>'}
        </div>`}).join("");this.root.innerHTML=`
      <h2 class="career-h">THE ${t.surname.toUpperCase()} CHRONICLE</h2>
      <div class="pilot-stats chron-totals">
        <span><b>${i}</b> family victories</span>
        <span><b>${a}</b> sorties flown</span>
        <span><b>${t.warsWon??0}</b> wars won</span>
        <span><b>${n}</b> enemy aces downed</span>
      </div>
      <div class="chronicle">${r||'<p class="career-sub">The book is empty. Go write it.</p>'}</div>
      <div class="career-actions"><button data-act="home">BACK</button></div>`,this.bind()}showShop(){const t=this.dynasty,e=ba(t),n=i=>{const a=pe(t,i.id),r=jh(t,i),o=i.era==="modern"?"2026":i.era==="wwi"?"1917":"1917 + 2026",l=a?'<span class="shop-owned">OWNED</span>':`<button data-buy="${i.id}" ${r?`disabled title="${r}"`:""}>${i.cost} PTS</button>`,c=!a&&r&&i.needsFounder&&!Be(t)?`<div class="shop-desc shop-blocked">${r}</div>`:"";return`
        <div class="shop-item ${a?"owned":""}">
          <div class="shop-info">
            <div class="shop-name">${i.name} <small>· ${o}</small></div>
            <div class="shop-desc">${i.desc}</div>
            ${c}
          </div>
          <div class="shop-buy">${l}</div>
        </div>`};this.root.innerHTML=`
      <h2 class="career-h">THE FAMILY LEGACY</h2>
      <p class="career-sub">Every victory and every mission flown by the ${t.surname} line earns legacy.
        Spend it on advantages that pass down the generations — both wars, forever.</p>
      <div class="pilot-stats shop-balance"><span><b>${e}</b> legacy available</span></div>
      <h3 class="shop-section">SQUADRON HERITAGE</h3>
      <div class="shop-list">${Yh.map(n).join("")}</div>
      <h3 class="shop-section">AIRCRAFT &amp; ADVANTAGES</h3>
      <div class="shop-list">${Xh.map(n).join("")}</div>
      <div class="career-actions"><button data-act="home">BACK</button></div>`,this.root.querySelectorAll("button[data-buy]").forEach(i=>{i.addEventListener("click",()=>{s_(t,i.dataset.buy)&&this.showShop()})}),this.bind()}showArchive(t=null){const e=this.dynasty,n=Be(e);if(!n){this.root.innerHTML=`
        <h2 class="career-h">THE ${e.surname.toUpperCase()} ARCHIVE</h2>
        <p class="career-sub">The trunk in the attic is empty. This family has no Great War founder yet —
          start the 1917 career, and whoever flies it will leave something behind for the ones who come after.</p>
        <div class="career-actions"><button data-act="home">BACK</button></div>`,this.bind();return}const i=id(e),a=Ar(e),r=n.side==="central"?3:2,o=k_(e),l=p=>`<div class="archive-sealed">Sealed — opens at ${p}.</div>`,c=i.filter(p=>p.item.kind==="letter").map(p=>{if(p.item.kind!=="letter")return"";if(!p.unlocked)return`<div class="archive-card locked"><div class="archive-title">A folded letter</div>${l(p.hint)}</div>`;const g=I_(e,p.item),v=t===p.item.id;return`
        <div class="archive-card letter ${v?"open":""}">
          <button class="archive-title-btn" data-letter="${p.item.id}">${g.title}<small>${g.dateLine}</small></button>
          ${v?`<div class="letter-body">${g.body.split(`

`).map(m=>`<p>${m.replace(/\n/g,"<br>")}</p>`).join("")}</div>`:""}
        </div>`}).join(""),h=i.filter(p=>p.item.kind==="photo").map(p=>p.item.kind!=="photo"?"":p.unlocked?`
        <div class="archive-card photo">
          <canvas class="photo-print" width="360" height="240" data-scene="${p.item.scene}" data-id="${p.item.id}"></canvas>
          <div class="archive-title">${p.item.title}</div>
          <div class="photo-caption">${D_(e,p.item)}</div>
        </div>`:`<div class="archive-card photo locked"><div class="photo-blank"></div>${l(p.hint)}</div>`).join(""),d=i.filter(p=>p.item.kind==="sortie").map(p=>{if(p.item.kind!=="sortie")return"";const g=o[p.item.slot];if(!p.unlocked||!g)return`<div class="archive-card locked"><div class="archive-title">A page of the logbook</div>${l(p.hint)}</div>`;const v=g.legend?"No logbook page survives — flown as the family tells it.":`${g.kills} ${g.kills===1?"victory":"victories"} · ${g.outcome==="complete"?"objective achieved":"objective not achieved"}${g.note?` · ${g.note}`:""}`;return`
        <div class="archive-card sortie">
          <div class="archive-title">${g.title}<small>${Qe(g.dateISO)} · ${p.item.title}</small></div>
          <div class="photo-caption">${v}</div>
          <div class="shop-buy"><button data-refly="${p.item.slot}">RE-FLY THIS SORTIE</button></div>
        </div>`}).join("");this.root.innerHTML=`
      <h2 class="career-h">THE ${e.surname.toUpperCase()} ARCHIVE</h2>
      <div class="archive-head">
        ${pe(e,"nose-art")?'<canvas class="archive-emblem" width="96" height="96"></canvas>':""}
        <p class="career-sub">What ${Ln(n)} ${n.firstName} ${e.surname} left behind — ${n.victories}
          ${n.victories===1?"victory":"victories"} over the Western Front, ${n.sorties} sorties${n.status==="kia"?", and he did not come home":""}.
          The trunk opens as the family flies in 2026: <b>${a.open}</b> of <b>${a.total}</b> items found.</p>
      </div>
      <h3 class="shop-section">LETTERS</h3>
      <div class="archive-list">${c}</div>
      <h3 class="shop-section">PHOTOGRAPHS</h3>
      <div class="archive-grid">${h}</div>
      <h3 class="shop-section">THE LOGBOOK — FOUNDER'S SORTIES</h3>
      <div class="archive-list">${d}</div>
      <div class="career-actions"><button data-act="home">BACK</button></div>`,this.root.querySelectorAll("canvas.photo-print").forEach(p=>{u_(p,p.dataset.scene,r,rd({title:e.surname+p.dataset.id,dateISO:e.createdISO.slice(0,4)}))});const u=this.root.querySelector("canvas.archive-emblem");u&&Jh(u,e.surname,Zh(e),Qh(n.side)),this.root.querySelectorAll("button[data-letter]").forEach(p=>{p.addEventListener("click",()=>this.showArchive(t===p.dataset.letter?null:p.dataset.letter))}),this.root.querySelectorAll("button[data-refly]").forEach(p=>{p.addEventListener("click",()=>{const g=o[Number(p.dataset.refly)];g&&(this.pendingMission=Z_(e,n,g),this.renderBriefing())})}),this.bind()}showReplayDebrief(t,e){const n=t.replay,i=[];i.push(e.missionComplete?"You flew it through.":e.survived?"It got away from you.":"You did not come back from this one."),i.push(`You: ${e.kills} ${e.kills===1?"victory":"victories"}${e.landed?", and a landing on the home field":""}.`),i.push(n.legend?`${n.pilotName}, ${Qe(n.dateISO)}: the logbook is silent, and the family has never agreed on the number.`:`${n.pilotName}, ${Qe(n.dateISO)}: ${n.kills} ${n.kills===1?"victory":"victories"}, and he did it without knowing how it ended.`),e.survived||i.push("He survived that day. It is only an archive; close the book and try again."),i.push("Nothing here was added to the record. It already happened."),this.root.innerHTML=`
      <h2 class="career-h">${t.title}</h2>
      <div class="debrief ${e.missionComplete?"ok":""}">${i.map(a=>`<p>${a}</p>`).join("")}</div>
      <div class="career-actions">
        <button data-act="archive" class="primary">BACK TO THE ARCHIVE</button>
        <button data-act="home">CAREER</button>
      </div>`,this.bind()}showCreation(t){const e=this.dynasty,n=this.era==="modern",i=e?Sa(e):null,a=t?n?"Every dynasty starts somewhere. Yours starts in a Viper, 2026.":"One family of aviators, a century of war. It begins over the trenches, 1917.":n?i?`A century after ${i.firstName} ${e.surname} ruled the skies over the trenches, the family name reports to a fighter squadron once more.`:`The ${e.surname} line answers the call again — this time at Mach 1.`:`The ${e.surname} family sends another of its own to the front.`,r=n?'<button data-side="nato" class="side-btn">REPORT FOR DUTY<br><small>F-16C Viper · 555th FS</small></button>':`<button data-side="entente" class="side-btn">ROYAL FLYING CORPS<br><small>Sopwith Camel</small></button>
         <button data-side="central" class="side-btn">LUFTSTREITKRÄFTE<br><small>Fokker Dr.I</small></button>`;this.root.innerHTML=`
      <h2 class="career-h">${t?"FOUND YOUR DYNASTY":"THE LINE CONTINUES"}</h2>
      <p class="career-sub">${a}</p>
      <div class="create-form">
        ${t?'<input id="cf-surname" placeholder="Family name" maxlength="16" autocomplete="off">':""}
        <input id="cf-first" placeholder="Pilot first name" maxlength="16" autocomplete="off">
        <div class="side-pick">${r}</div>
      </div>
      <div class="career-actions"><button data-act="exit">BACK</button></div>`,this.root.querySelectorAll(".side-btn").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.side,c=this.root.querySelector("#cf-first")?.value.trim()||"Jack";if(t){const h=this.root.querySelector("#cf-surname")?.value.trim()||"Moore";this.dynasty=t_(h)}e_(this.dynasty,c,l,this.era),Un(this.dynasty),this.showHome()})}),this.bind()}showSetPieces(){const t=this.dynasty,e=zc.filter(n=>!n.requiresUnlock||pe(t,n.requiresUnlock)).map(n=>`
      <div class="shop-item ${Co(t,n.id)?"owned":""}">
        <div class="shop-info">
          <div class="shop-name">${n.title} <small>· ${n.theater}, ${n.conditions.time}</small></div>
          <div class="shop-desc">${n.tagline}</div>
        </div>
        <div class="shop-buy">
          ${Co(t,n.id)?'<span class="shop-owned">FLOWN ✔</span>':""}
          <button data-setpiece="${n.id}">BRIEF</button>
        </div>
      </div>`).join("");this.root.innerHTML=`
      <h2 class="career-h">SET PIECES</h2>
      <p class="career-sub">Scripted sorties with their own rules and objectives. Each counts as a career
        mission — the first clean run of each is worth +${Ao} legacy, bonus objectives +${Ro} apiece.</p>
      <div class="shop-list">${e}</div>
      <div class="career-actions"><button data-act="home">BACK</button></div>`,this.root.querySelectorAll("button[data-setpiece]").forEach(n=>{n.addEventListener("click",()=>{const i=zc.find(r=>r.id===n.dataset.setpiece),a=Ii(t,this.era);!i||!a||(this.pendingMission=K_(i,a,t,os(this.era,a.side)),this.renderBriefing())})}),this.bind()}showBriefing(){const t=this.dynasty,e=Ii(t,this.era);this.pendingMission=Y_(e,t,os(this.era,e.side)),this.renderBriefing()}renderBriefing(){const t=this.dynasty,e=Ii(t,this.era),n=this.pendingMission,i=[n.wingman,n.wingman2].filter(Boolean).map(d=>`${d.name}${d.kills>0?` (${d.kills} kills)`:""}`).join(" and "),a=i?`<p class="briefing-meta">On your wing: ${i}.</p>`:"",r=n.mountId?xo(n.mountId):null,o=r?[r]:nd(e.side),l=r??Fc(e.side),c=o.length>1?`<div class="mount-pick">${o.map(d=>`<button data-mount="${d.id}" class="${d.id===l.id?"active":""}">${d.name}</button>`).join("")}</div>`:"",h=n.script?`<ul class="objective-list">${n.script.objectives.map(d=>`<li class="${d.optional?"bonus":""}">${d.label}${d.optional?" <small>(bonus)</small>":hs(d)?" <small>(throughout)</small>":""}</li>`).join("")}</ul>`:"";this.root.innerHTML=`
      <h2 class="career-h">${n.title}</h2>
      <div class="briefing">
        <p>${n.briefing}</p>
        ${h}
        ${a}
        <p class="briefing-meta">${Ln(e)} ${e.firstName} ${t.surname} · ${e.squadron} ·
          mount: ${l.name}</p>
      </div>
      ${c}
      <div class="career-actions">
        <button data-act="takeoff" class="primary">TAKE OFF</button>
        <button data-act="${n.replay?"archive":"home"}">${n.replay?"CLOSE THE BOOK":"STAND DOWN"}</button>
      </div>`,this.root.querySelectorAll("button[data-mount]").forEach(d=>{d.addEventListener("click",()=>{b_(e.side,d.dataset.mount),this.renderBriefing()})}),this.bind()}bind(){this.root.querySelectorAll("button[data-act]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.act;if(e==="exit")this.opts.onExit();else if(e==="home")this.showHome();else if(e==="shop")this.showShop();else if(e==="chronicle")this.showChronicle();else if(e==="backup")this.showBackup();else if(e==="fly")this.showBriefing();else if(e==="setpieces")this.showSetPieces();else if(e==="archive")this.showArchive();else if(e==="takeoff"&&this.pendingMission){const n=Ii(this.dynasty,this.era),i=this.pendingMission.mountId?xo(this.pendingMission.mountId):null;this.opts.onFly(this.pendingMission,i??Fc(n.side))}})})}dispose(){this.root.remove()}}class ty{ctx=null;master=null;noiseBuf=null;muted=!1;engGain=null;engOscA=null;engOscB=null;engFilter=null;engLfo=null;turbGain=null;turbFilter=null;windGain=null;growlOsc=null;growlLfo=null;growlGain=null;warnGain=null;rwrOsc=null;rwrGate=null;rwrGain=null;gunTimer=0;padOscs=[];padGain=null;tensionGain=null;chordTimer=0;chordIdx=0;constructor(){const t=()=>this.ensure();window.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("keydown",t)}ensure(){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume(),!0;const t=window.AudioContext??window.webkitAudioContext;if(!t)return!1;const e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.muted?0:.55,this.master.connect(e.destination);const n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),i=n.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;return this.noiseBuf=n,this.buildContinuousLayers(),!0}noiseSource(t=!1){const e=this.ctx.createBufferSource();return e.buffer=this.noiseBuf,e.loop=t,e}buildContinuousLayers(){const t=this.ctx;this.engFilter=t.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=350,this.engGain=t.createGain(),this.engGain.gain.value=0,this.engOscA=t.createOscillator(),this.engOscA.type="sawtooth",this.engOscA.frequency.value=60,this.engOscB=t.createOscillator(),this.engOscB.type="square",this.engOscB.frequency.value=121;const e=t.createGain();e.gain.value=.35,this.engOscA.connect(this.engFilter),this.engOscB.connect(e).connect(this.engFilter),this.engFilter.connect(this.engGain).connect(this.master),this.engLfo=t.createOscillator(),this.engLfo.frequency.value=11;const n=t.createGain();n.gain.value=.35,this.engLfo.connect(n).connect(this.engGain.gain),this.engOscA.start(),this.engOscB.start(),this.engLfo.start(),this.turbFilter=t.createBiquadFilter(),this.turbFilter.type="bandpass",this.turbFilter.frequency.value=400,this.turbFilter.Q.value=.8,this.turbGain=t.createGain(),this.turbGain.gain.value=0,this.turbFilter.connect(this.turbGain).connect(this.master);const i=this.noiseSource(!0);i.connect(this.turbFilter),i.start();const a=t.createBiquadFilter();a.type="highpass",a.frequency.value=900,this.windGain=t.createGain(),this.windGain.gain.value=0;const r=this.noiseSource(!0);r.connect(a).connect(this.windGain).connect(this.master),r.start(),this.growlOsc=t.createOscillator(),this.growlOsc.type="square",this.growlOsc.frequency.value=750,this.growlLfo=t.createOscillator(),this.growlLfo.frequency.value=14;const o=t.createGain();o.gain.value=120,this.growlLfo.connect(o).connect(this.growlOsc.frequency),this.growlGain=t.createGain(),this.growlGain.gain.value=0,this.growlOsc.connect(this.growlGain).connect(this.master),this.growlOsc.start(),this.growlLfo.start();const l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=750,this.padGain=t.createGain(),this.padGain.gain.value=0,l.connect(this.padGain).connect(this.master);for(let b=0;b<3;b++){const _=t.createOscillator();_.type="triangle",_.frequency.value=[110,165,220][b],_.connect(l),_.start(),this.padOscs.push(_)}const c=t.createOscillator();c.type="square",c.frequency.value=55;const h=t.createOscillator();h.type="square",h.frequency.value=2.4;const d=t.createGain();d.gain.value=.5;const u=t.createGain();u.gain.value=0,h.connect(d).connect(u.gain),this.tensionGain=t.createGain(),this.tensionGain.gain.value=0,c.connect(u).connect(this.tensionGain).connect(this.master),c.start(),h.start();const p=t.createOscillator();p.type="square",p.frequency.value=1350;const g=t.createOscillator();g.type="square",g.frequency.value=7;const v=t.createGain();v.gain.value=.5,this.warnGain=t.createGain(),this.warnGain.gain.value=0,g.connect(v);const m=t.createGain();m.gain.value=0,v.connect(m.gain),p.connect(m).connect(this.warnGain).connect(this.master),p.start(),g.start(),this.rwrOsc=t.createOscillator(),this.rwrOsc.type="triangle",this.rwrOsc.frequency.value=520,this.rwrGate=t.createOscillator(),this.rwrGate.type="square",this.rwrGate.frequency.value=2.2;const f=t.createGain();f.gain.value=.5;const S=t.createGain();S.gain.value=0,this.rwrGate.connect(f).connect(S.gain),this.rwrGain=t.createGain(),this.rwrGain.gain.value=0,this.rwrOsc.connect(S).connect(this.rwrGain).connect(this.master),this.rwrOsc.start(),this.rwrGate.start()}toggleMute(){this.muted=!this.muted,this.master&&(this.master.gain.value=this.muted?0:.55)}update(t,e){if(!this.ctx||!this.master)return;const n=this.ctx.currentTime,i=(r,o)=>r.setTargetAtTime(o,n,.08);if(e.era==="wwi"){const r=45+e.throttle*75;i(this.engOscA.frequency,r),i(this.engOscB.frequency,r*2.02),i(this.engGain.gain,.05+e.throttle*.1),i(this.turbGain.gain,0)}else i(this.engGain.gain,.015+e.throttle*.02),i(this.engOscA.frequency,70+e.throttle*60),i(this.engOscB.frequency,141+e.throttle*130),i(this.turbFilter.frequency,300+e.throttle*900+e.speedMs*1.2),i(this.turbGain.gain,.05+e.throttle*.09+(e.afterburner?.1:0));i(this.windGain.gain,Math.min(Math.max((e.speedMs-40)/400,0),1)*.1),e.growl==="off"?i(this.growlGain.gain,0):(i(this.growlGain.gain,.028),i(this.growlLfo.frequency,e.growl==="lock"?38:12),i(this.growlOsc.frequency,e.growl==="lock"?950:720)),i(this.warnGain.gain,e.inbound?.06:0);const a=e.rwr??"none";if(a==="lock"?(i(this.rwrOsc.frequency,520),i(this.rwrGate.frequency,2.2),i(this.rwrGain.gain,.05)):a==="launch"?(i(this.rwrOsc.frequency,2100),i(this.rwrGate.frequency,13),i(this.rwrGain.gain,.06)):i(this.rwrGain.gain,0),this.chordTimer-=t,this.chordTimer<=0){this.chordTimer=8+Math.random()*4,this.chordIdx++;const r=e.era==="wwi"?[[110,165,220],[98,147,196],[87.3,130.8,174.6],[104,156,196]]:[[82.4,123.5,164.8],[73.4,110,146.8],[65.4,98,130.8],[92.5,138.6,185]],o=r[this.chordIdx%r.length];this.padOscs.forEach((l,c)=>l.frequency.setTargetAtTime(o[c],n,1.2))}if(i(this.padGain.gain,(e.era==="wwi"?.024:.03)+e.combat*.014),i(this.tensionGain.gain,e.combat*.05),this.gunTimer-=t,e.firingGun&&this.gunTimer<=0){const r=Math.min(e.gunRateHz,28);this.gunTimer=1/r,this.gunShot(e.era)}}gunShot(t){if(!this.ctx)return;const e=this.ctx,n=this.noiseSource(),i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=t==="wwi"?850:480,i.Q.value=.7;const a=e.createGain(),r=e.currentTime;a.gain.setValueAtTime(t==="wwi"?.3:.22,r),a.gain.exponentialRampToValueAtTime(.001,r+(t==="wwi"?.07:.05)),n.connect(i).connect(a).connect(this.master),n.start(r,Math.random()),n.stop(r+.09)}launch(){if(!this.ensure())return;const t=this.ctx,e=this.noiseSource(),n=t.createBiquadFilter();n.type="lowpass";const i=t.currentTime;n.frequency.setValueAtTime(3200,i),n.frequency.exponentialRampToValueAtTime(280,i+1.3);const a=t.createGain();a.gain.setValueAtTime(.4,i),a.gain.exponentialRampToValueAtTime(.001,i+1.4),e.connect(n).connect(a).connect(this.master),e.start(i,Math.random()),e.stop(i+1.5)}explosionAt(t){if(!this.ctx)return;const e=Math.min(.6,90/Math.max(t,30));if(e<.01)return;const n=this.ctx,i=this.noiseSource(),a=n.createBiquadFilter();a.type="lowpass";const r=n.currentTime;a.frequency.setValueAtTime(400,r),a.frequency.exponentialRampToValueAtTime(60,r+.9);const o=n.createGain();o.gain.setValueAtTime(e,r),o.gain.exponentialRampToValueAtTime(.001,r+1.1),i.connect(a).connect(o).connect(this.master),i.start(r,Math.random()),i.stop(r+1.2)}rwrNewContact(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.value=880;const i=t.createGain();i.gain.setValueAtTime(.05,e),i.gain.exponentialRampToValueAtTime(.001,e+.12),n.connect(i).connect(this.master),n.start(e),n.stop(e+.14)}radioSquelch(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=this.noiseSource(),i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=1900,i.Q.value=1.5;const a=t.createGain();a.gain.setValueAtTime(.09,e),a.gain.exponentialRampToValueAtTime(.001,e+.07),n.connect(i).connect(a).connect(this.master),n.start(e,Math.random()),n.stop(e+.09)}sting(t){if(!this.ensure())return;const e=this.ctx,n=e.currentTime,i=t==="victory"?[523.3,659.3,784,1046.5]:t==="ace"?[587.3,880,1174.7]:[392,349.2,311.1,261.6],a=t==="defeat"?.22:.12;i.forEach((r,o)=>{const l=e.createOscillator();l.type="triangle",l.frequency.value=r;const c=e.createGain(),h=n+o*a;c.gain.setValueAtTime(1e-4,h),c.gain.exponentialRampToValueAtTime(.12,h+.02),c.gain.exponentialRampToValueAtTime(.001,h+.5),l.connect(c).connect(this.master),l.start(h),l.stop(h+.55)})}hitThud(){if(!this.ctx)return;const t=this.ctx,e=this.noiseSource(),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=250;const i=t.createGain(),a=t.currentTime;i.gain.setValueAtTime(.35,a),i.gain.exponentialRampToValueAtTime(.001,a+.12),e.connect(n).connect(i).connect(this.master),e.start(a,Math.random()),e.stop(a+.15)}}const ey=document.getElementById("scene"),ws=document.getElementById("ui");if(Jo()){document.body.classList.add("touch");const s=document.createElement("div");s.className="rotate-hint",s.textContent="↻ Rotate to landscape for the best cockpit",document.body.appendChild(s)}const Ts=new Fg({canvas:ey,antialias:!0});Ts.setPixelRatio(Math.min(window.devicePixelRatio,2));{const{w:s,h:t}=qi();Ts.setSize(s,t)}const pd=new ty;let qe=null,Po=null,Ms=null,wa=null,md="wwi";function Da(){Po?.dispose(),Po=null,Ms?.dispose(),Ms=null}function Ta(){Da(),qe?.dispose(),qe=null,document.body.classList.add("in-menu"),Po=new w_(ws,iy,ny)}function ny(s){Da(),document.body.classList.add("in-menu"),md=s,Ms=new fd(ws,s,{onFly:gd,onExit:Ta})}function iy(s){Da(),document.body.classList.remove("in-menu"),wa=null,qe=new ed(Ts,ws,s,null,pd)}function gd(s,t){Da(),document.body.classList.remove("in-menu"),wa=s,qe=new ed(Ts,ws,t,s,pd)}function sy(){if(!qe)return;const s=qe.getResult(),t=wa;wa=null,qe.dispose(),qe=null,t?(document.body.classList.add("in-menu"),Ms=new fd(ws,md,{onFly:gd,onExit:Ta}),Ms.showDebrief(t,s)):Ta()}qg(()=>{const{w:s,h:t}=qi();Ts.setSize(s,t),qe?.resize(s,t)});let Gc=performance.now();function vd(s){const t=Math.min((s-Gc)/1e3,.25);Gc=s,qe&&!qe.update(t)&&sy(),window.__jets={session:qe},requestAnimationFrame(vd)}Ta();requestAnimationFrame(vd);
