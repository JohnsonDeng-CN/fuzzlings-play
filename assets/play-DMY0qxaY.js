import{A as s,B as e,C as w,D as M,E as i,F as a,I as o,L as t,M as c,N as l,O as u,P as d,R as f,S as p,T as m,_ as h,a as g,b as _,c as v,d as y,f as b,g as x,h as S,i as C,j as n,k as T,l as E,m as D,n as O,o as k,p as A,r as j,s as ee,t as r,u as te,v as N,w as ne,x as re,y as ie,z as ae}from"./index-chnK_6Rf.js";var oe=e(f(),1),se=e(f()),ce=1e3,le=1001,ue=1002,de=1003,fe=1004,pe=1005,me=1006,he=1007,ge=1008,_e=1009,ve=1010,ye=1011,be=1012,xe=1013,Se=1014,Ce=1015,we=1016,Te=1017,Ee=1018,et=1020,tt=35902,nt=35899,rt=1021,it=1022,at=1023,ot=1026,st=1027,P=1028,ct=1029,lt=1030,ut=1031,dt=1033,ft=33776,pt=33777,mt=33778,F=33779,ht=35840,I=35841,L=35842,gt=35843,_t=36196,vt=37492,yt=37496,bt=37488,xt=37489,St=37490,Ct=37491,wt=37808,Tt=37809,Et=37810,en=37811,tn=37812,nn=37813,rn=37814,an=37815,on=37816,sn=37817,cn=37818,ln=37819,un=37820,dn=37821,fn=36492,pn=36494,mn=36495,hn=36283,gn=36284,_n=36285,vn=36286,yn=2300,bn=2301,xn=2302,Sn=2303,Cn=2400,wn=2401,Tn=2402,En=3200,er=`srgb`,tr=`srgb-linear`,nr=`linear`,rr=`srgb`,ir=7680,ar=35044,or=35048,sr=2e3;function cr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var lr={};function ur(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function dr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=dr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=dr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function fr(...e){let t=e.join(` `);t in lr||(lr[t]=!0,R(...e))}var pr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},mr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},hr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gr=Math.PI/180,_r=180/Math.PI;function vr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(hr[e&255]+hr[e>>8&255]+hr[e>>16&255]+hr[e>>24&255]+`-`+hr[t&255]+hr[t>>8&255]+`-`+hr[t>>16&15|64]+hr[t>>24&255]+`-`+hr[n&63|128]+hr[n>>8&255]+`-`+hr[n>>16&255]+hr[n>>24&255]+hr[r&255]+hr[r>>8&255]+hr[r>>16&255]+hr[r>>24&255]).toLowerCase()}function yr(e,t,n){return Math.max(t,Math.min(n,e))}function br(e,t,n){return(1-n)*e+n*t}function xr(e){return 2**Math.floor(Math.log2(e))}function Sr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yr(this.x,e.x,t.x),this.y=yr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yr(this.x,e,t),this.y=yr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yr(this.x,e.x,t.x),this.y=yr(this.y,e.y,t.y),this.z=yr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yr(this.x,e,t),this.y=yr(this.y,e,t),this.z=yr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wr.copy(this).projectOnVector(e),this.sub(wr)}reflect(e){return this.sub(wr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wr=new V,Tr=new Cr,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return fr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Er.makeScale(e,t)),this}rotate(e){return fr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Er.makeRotation(-e)),this}translate(e,t){return fr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Er=new H,ei=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ti=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ni=function(){let e={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ri(e.r),e.g=ri(e.g),e.b=ri(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ii(e.r),e.g=ii(e.g),e.b=ii(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?nr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[tr]:{primaries:t,whitePoint:r,transfer:nr,toXYZ:ei,fromXYZ:ti,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:er},outputColorSpaceConfig:{drawingBufferColorSpace:er}},[er]:{primaries:t,whitePoint:r,transfer:rr,toXYZ:ei,fromXYZ:ti,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:er}}}),e}();function ri(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ii(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ai,oi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ai===void 0&&(ai=cr(`canvas`)),ai.width=e.width,ai.height=e.height;let t=ai.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ai}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=cr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ri(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ri(t[e]/255)*255):t[e]=ri(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},si=0,ci=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:si++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(li(r[t].image)):e.push(li(r[t]))}else e=li(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function li(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?oi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var ui=0,di=new V,fi=class e extends mr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=le,i=le,a=me,o=ge,s=at,c=_e,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ui++}),this.uuid=vr(),this.name=``,this.source=new ci(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(di).x}get height(){return this.source.getSize(di).y}get depth(){return this.source.getSize(di).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ce:e.x-=Math.floor(e.x);break;case le:e.x=e.x<0?0:1;break;case ue:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ce:e.y-=Math.floor(e.y);break;case le:e.y=e.y<0?0:1;break;case ue:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null,fi.DEFAULT_MAPPING=300,fi.DEFAULT_ANISOTROPY=1;var pi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yr(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yr(this.x,e.x,t.x),this.y=yr(this.y,e.y,t.y),this.z=yr(this.z,e.z,t.z),this.w=yr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yr(this.x,e,t),this.y=yr(this.y,e,t),this.z=yr(this.z,e,t),this.w=yr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mi=class extends mr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pi(0,0,e,t),this.scissorTest=!1,this.viewport=new pi(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new fi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:me,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ci(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},hi=class extends mi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gi=class extends fi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=de,this.minFilter=de,this.wrapR=le,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_i=class extends fi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=de,this.minFilter=de,this.wrapR=le,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},vi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/yi.setFromMatrixColumn(e,0).length(),i=1/yi.setFromMatrixColumn(e,1).length(),a=1/yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xi,e,Si)}lookAt(e,t,n){let r=this.elements;return Ti.subVectors(e,t),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),Ci.crossVectors(n,Ti),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),Ci.crossVectors(n,Ti)),Ci.normalize(),wi.crossVectors(Ti,Ci),r[0]=Ci.x,r[4]=wi.x,r[8]=Ti.x,r[1]=Ci.y,r[5]=wi.y,r[9]=Ti.y,r[2]=Ci.z,r[6]=wi.z,r[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=yi.set(r[0],r[1],r[2]).length(),o=yi.set(r[4],r[5],r[6]).length(),s=yi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),bi.copy(this);let c=1/a,l=1/o,u=1/s;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=l,bi.elements[5]*=l,bi.elements[6]*=l,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=sr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=sr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yi=new V,bi=new vi,xi=new V(0,0,0),Si=new V(1,1,1),Ci=new V,wi=new V,Ti=new V,Ei=new vi,ea=new Cr,ta=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(yr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-yr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(yr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-yr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(yr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-yr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ei.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ei,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ea.setFromEuler(this),this.setFromQuaternion(ea,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ta.DEFAULT_ORDER=`XYZ`;var na=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ra=0,ia=new V,aa=new Cr,oa=new vi,sa=new V,ca=new V,la=new V,ua=new Cr,da=new V(1,0,0),fa=new V(0,1,0),pa=new V(0,0,1),ma={type:`added`},ha={type:`removed`},ga={type:`childadded`,child:null},_a={type:`childremoved`,child:null},va=!0,ya=!0,ba=class e extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ra++}),this.uuid=vr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new ta,r=new Cr,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new vi},normalMatrix:{value:new H}}),this.matrix=new vi,this.matrixWorld=new vi,this.matrixAutoUpdate=va,this.matrixWorldAutoUpdate=ya,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(da,e)}rotateY(e){return this.rotateOnAxis(fa,e)}rotateZ(e){return this.rotateOnAxis(pa,e)}translateOnAxis(e,t){return ia.copy(e).applyQuaternion(this.quaternion),this.position.add(ia.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(da,e)}translateY(e){return this.translateOnAxis(fa,e)}translateZ(e){return this.translateOnAxis(pa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sa.copy(e):sa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oa.lookAt(ca,sa,this.up):oa.lookAt(sa,ca,this.up),this.quaternion.setFromRotationMatrix(oa),r&&(oa.extractRotation(r.matrixWorld),aa.setFromRotationMatrix(oa),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ma),ga.child=e,this.dispatchEvent(ga),ga.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ha),_a.child=e,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oa.multiply(e.parent.matrixWorld)),e.applyMatrix4(oa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ma),ga.child=e,this.dispatchEvent(ga),ga.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,la),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,ua,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),va}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),va=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ya}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ya=e}};ba.DEFAULT_UP=new V(0,1,0);var xa=class extends ba{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Sa={type:`move`},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sa)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ta={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function eo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=er){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ni.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ni.workingColorSpace){return this.r=e,this.g=t,this.b=n,ni.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ni.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=yr(t,0,1),n=yr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=eo(i,r,e+1/3),this.g=eo(i,r,e),this.b=eo(i,r,e-1/3)}return ni.colorSpaceToWorking(this,r),this}setStyle(e,t=er){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=er){let n=wa[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=er){return ni.workingToColorSpace(to.copy(this),e),Math.round(yr(to.r*255,0,255))*65536+Math.round(yr(to.g*255,0,255))*256+Math.round(yr(to.b*255,0,255))}getHexString(e=er){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ni.workingColorSpace){ni.workingToColorSpace(to.copy(this),t);let n=to.r,r=to.g,i=to.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ni.workingColorSpace){return ni.workingToColorSpace(to.copy(this),t),e.r=to.r,e.g=to.g,e.b=to.b,e}getStyle(e=er){ni.workingToColorSpace(to.copy(this),e);let t=to.r,n=to.g,r=to.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ta),this.setHSL(Ta.h+e,Ta.s+t,Ta.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ta),e.getHSL(Ea),Ta.s===0&&(Ta.h=Ea.h),Ea.s===0&&(Ea.h=Ta.h);let n=br(Ta.h,Ea.h,t),r=br(Ta.s,Ea.s,t),i=br(Ta.l,Ea.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},to=new U;U.NAMES=wa;var no=class extends ba{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ro=new V,io=new V,ao=new V,oo=new V,so=new V,co=new V,lo=new V,uo=new V,fo=new V,po=new V,mo=new pi,ho=new pi,go=new pi,_o=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ro.subVectors(e,t),r.cross(ro);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ro.subVectors(r,t),io.subVectors(n,t),ao.subVectors(e,t);let a=ro.dot(ro),o=ro.dot(io),s=ro.dot(ao),c=io.dot(io),l=io.dot(ao),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oo)!==null&&oo.x>=0&&oo.y>=0&&oo.x+oo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,oo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,oo.x),s.addScaledVector(a,oo.y),s.addScaledVector(o,oo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return mo.setScalar(0),ho.setScalar(0),go.setScalar(0),mo.fromBufferAttribute(e,t),ho.fromBufferAttribute(e,n),go.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(mo,i.x),a.addScaledVector(ho,i.y),a.addScaledVector(go,i.z),a}static isFrontFacing(e,t,n,r){return ro.subVectors(n,t),io.subVectors(e,t),ro.cross(io).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ro.subVectors(this.c,this.b),io.subVectors(this.a,this.b),ro.cross(io).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;so.subVectors(r,n),co.subVectors(i,n),uo.subVectors(e,n);let s=so.dot(uo),c=co.dot(uo);if(s<=0&&c<=0)return t.copy(n);fo.subVectors(e,r);let l=so.dot(fo),u=co.dot(fo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(so,a);po.subVectors(e,i);let f=so.dot(po),p=co.dot(po);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(co,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return lo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(lo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(so,a).addScaledVector(co,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vo=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,bo):bo.fromBufferAttribute(r,t),bo.applyMatrix4(e.matrixWorld),this.expandByPoint(bo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,bo),bo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ts),ns.subVectors(this.max,ts),So.subVectors(e.a,ts),Co.subVectors(e.b,ts),wo.subVectors(e.c,ts),!os(as,So,Co,wo,ns)))return!1;To.subVectors(Co,So),Eo.subVectors(wo,Co),es.subVectors(So,wo);let t=[0,-To.z,To.y,0,-Eo.z,Eo.y,0,-es.z,es.y,To.z,0,-To.x,Eo.z,0,-Eo.x,es.z,0,-es.x,-To.y,To.x,0,-Eo.y,Eo.x,0,-es.y,es.x,0];return os(t,So,Co,wo,ns)?(rs.crossVectors(To,Eo),t=[rs.x,rs.y,rs.z],os(t,So,Co,wo,ns)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(yo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yo=[new V,new V,new V,new V,new V,new V,new V,new V],bo=new V,xo=new vo,So=new V,Co=new V,wo=new V,To=new V,Eo=new V,es=new V,ts=new V,ns=new V,rs=new V,is=new V,as=[1,0,0,0,1,0,0,0,1];function os(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){is.fromArray(e,a);let o=i.x*Math.abs(is.x)+i.y*Math.abs(is.y)+i.z*Math.abs(is.z),s=t.dot(is),c=n.dot(is),l=r.dot(is);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ss=new V,cs=new B,ls=0,us=class extends mr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ls++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ar,this.updateRanges=[],this.gpuType=Ce,this.version=0,this._normalizationScale=e===void 0?void 0:Sr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.applyMatrix3(e),this.setXY(t,cs.x,cs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ss.fromBufferAttribute(this,t),ss.applyMatrix3(e),this.setXYZ(t,ss.x,ss.y,ss.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ss.fromBufferAttribute(this,t),ss.applyMatrix4(e),this.setXYZ(t,ss.x,ss.y,ss.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ss.fromBufferAttribute(this,t),ss.applyNormalMatrix(e),this.setXYZ(t,ss.x,ss.y,ss.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ss.fromBufferAttribute(this,t),ss.transformDirection(e),this.setXYZ(t,ss.x,ss.y,ss.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Sr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Sr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ds=class extends us{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fs=class extends us{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ps=class extends us{constructor(e,t,n){super(new Float32Array(e),t,n)}},ms=new vo,hs=new V,gs=new V,_s=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ms.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);let t=hs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(hs,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(gs)),this.expandByPoint(hs.copy(e.center).sub(gs)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vs=0,ys=new vi,bs=new ba,xs=new V,Ss=new vo,Cs=new vo,ws=new V,Ts=new V,Es=new V,ec=class e extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vs++}),this.uuid=vr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?fs:ds)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ys.makeRotationFromQuaternion(e),this.applyMatrix4(ys),this}rotateX(e){return ys.makeRotationX(e),this.applyMatrix4(ys),this}rotateY(e){return ys.makeRotationY(e),this.applyMatrix4(ys),this}rotateZ(e){return ys.makeRotationZ(e),this.applyMatrix4(ys),this}translate(e,t,n){return ys.makeTranslation(e,t,n),this.applyMatrix4(ys),this}scale(e,t,n){return ys.makeScale(e,t,n),this.applyMatrix4(ys),this}lookAt(e){return bs.lookAt(e),bs.updateMatrix(),this.applyMatrix4(bs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ps(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ss.setFromBufferAttribute(n),this.morphTargetsRelative?(Ts.addVectors(this.boundingBox.min,Ss.min),Es.addVectors(this.boundingBox.max,Ss.max),this.boundingBox.expandByPoint(Ts),this.boundingBox.expandByPoint(Es)):(this.boundingBox.expandByPoint(Ss.min),this.boundingBox.expandByPoint(Ss.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Ss.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Cs.setFromBufferAttribute(n),this.morphTargetsRelative?(Ts.addVectors(Ss.min,Cs.min),Es.addVectors(Ss.max,Cs.max),Ss.expandByPoint(Ts),Ss.expandByPoint(Es)):(Ss.expandByPoint(Cs.min),Ss.expandByPoint(Cs.max))}Ss.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ws.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ws));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ws.fromBufferAttribute(a,t),o&&(xs.fromBufferAttribute(e,t),ws.add(xs)),r=Math.max(r,n.distanceToSquared(ws))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new us(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new us(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ws.fromBufferAttribute(e,t),ws.normalize(),e.setXYZ(t,ws.x,ws.y,ws.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new us(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},tc=new V,nc=new V,rc=new H,ic=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=tc.subVectors(n,t).cross(nc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(tc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rc.getNormalMatrix(e),r=this.coplanarPoint(tc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ac=0,oc=class extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ac++}),this.uuid=vr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ic().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},sc=new V,cc=new V,lc=new V,uc=new V,dc=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sc.copy(this.origin).addScaledVector(this.direction,t),sc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cc.copy(e).add(t).multiplyScalar(.5),lc.copy(t).sub(e).normalize(),uc.copy(this.origin).sub(cc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(lc),o=uc.dot(this.direction),s=-uc.dot(lc),c=uc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cc).addScaledVector(lc,d),f}intersectSphere(e,t){if(e.radius<0)return null;sc.subVectors(e.center,this.origin);let n=sc.dot(this.direction),r=sc.dot(sc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,sc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*A,oe=k-N*A,se=j-te*M,ce=ee-N*M,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fc=class extends oc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pc=new vi,mc=new dc,hc=new _s,gc=new V,_c=new V,vc=new V,yc=new V,bc=new V,xc=new V,Sc=new V,Cc=new B,wc=new B,Tc=new B,Ec=new pi,el=new pi,tl=new V,nl=new V,W=class extends ba{constructor(e=new ec,t=new fc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){el.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ec.fromBufferAttribute(a[e],t),o?el.addScaledVector(Ec,r):el.addScaledVector(Ec.sub(n),r))}n.add(el)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(i),mc.copy(e.ray).recast(e.near),hc.containsPoint(mc.origin)===!1&&(mc.intersectSphere(hc,gc)===null||mc.origin.distanceToSquared(gc)>(e.far-e.near)**2)||(pc.copy(i).invert(),mc.copy(e.ray).applyMatrix4(pc),(n.boundingBox===null||mc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,mc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,_c),e.getVertexAttribute(`position`,c,vc),e.getVertexAttribute(`position`,l,yc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nl.copy(s),nl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nl);return c<n.near||c>n.far?null:{distance:c,point:nl.clone(),object:e}}(e,t,n,r,_c,vc,yc,tl);if(u){let t=new V;_o.getBarycoord(tl,_c,vc,yc,t),i&&(e.getVertexAttribute(`uv`,s,Cc),e.getVertexAttribute(`uv`,c,wc),e.getVertexAttribute(`uv`,l,Tc),u.uv=new B().addScaledVector(Cc,t.x).addScaledVector(wc,t.y).addScaledVector(Tc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Cc),e.getVertexAttribute(`uv1`,c,wc),e.getVertexAttribute(`uv1`,l,Tc),u.uv1=new B().addScaledVector(Cc,t.x).addScaledVector(wc,t.y).addScaledVector(Tc,t.z)),o&&(e.getVertexAttribute(`normal`,s,bc),e.getVertexAttribute(`normal`,c,xc),e.getVertexAttribute(`normal`,l,Sc),u.normal=new V().addScaledVector(bc,t.x).addScaledVector(xc,t.y).addScaledVector(Sc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};_o.getNormal(_c,vc,yc,n.normal),u.face=n,u.barycoord=t}return u}var il=class extends fi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=de,l=de,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},al=class extends us{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ol=new _s,sl=new B(.5,.5),cl=new V,ll=class{constructor(e=new ic,t=new ic,n=new ic,r=new ic,i=new ic,a=new ic){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ol.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ol.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ol)}intersectsSprite(e){return ol.center.set(0,0,0),ol.radius=.7071067811865476+sl.distanceTo(e.center),ol.applyMatrix4(e.matrixWorld),this.intersectsSphere(ol)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cl.x=r.normal.x>0?e.max.x:e.min.x,cl.y=r.normal.y>0?e.max.y:e.min.y,cl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ul=new vi,dl=class e{constructor(){this.coordinateSystem=sr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ul.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ll),n[e].setFromProjectionMatrix(ul,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ll),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fl=class extends fi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pl=class extends fi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ml=class extends fi{constructor(e,t,n=Se,r,i,a,o=de,s=de,c,l=ot,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ci(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},hl=class extends ml{constructor(e,t=Se,n=301,r,i,a=de,o=de,s,c=ot){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gl=class extends fi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_l=class e extends ec{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ps(c,3)),this.setAttribute(`normal`,new ps(l,3)),this.setAttribute(`uv`,new ps(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vl=class e extends ec{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ps(a,3)),this.setAttribute(`normal`,new ps(o,3)),this.setAttribute(`uv`,new ps(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yl=class e extends ec{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ps(u,3)),this.setAttribute(`normal`,new ps(d,3)),this.setAttribute(`uv`,new ps(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class e extends ec{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ps(p,3)),this.setAttribute(`normal`,new ps(m,3)),this.setAttribute(`uv`,new ps(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},xl=class e extends ec{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ps(p,3)),this.setAttribute(`normal`,new ps(m,3)),this.setAttribute(`uv`,new ps(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Sl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(wl(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(wl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Cl(e){let t={};for(let n=0;n<e.length;n++){let r=Sl(e[n]);for(let e in r)t[e]=r[e]}return t}function wl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Tl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ni.workingColorSpace}var El={clone:Sl,merge:Cl},eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nu=class extends oc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eu,this.fragmentShader=tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new pi().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new vi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ru=class extends nu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},iu=class extends oc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=En,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},au=class extends oc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ou(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function su(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lu=class extends cu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cn,endingEnd:Cn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case wn:i=e,o=2*t-n;break;case Tn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case wn:a=e,s=2*n-t;break;case Tn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},uu=class extends cu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},du=class extends cu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fu=class extends cu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hu(n,t,g,y,r);i[p]=pu(x,o,_,b,m)}return i}};function pu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ou(t,this.TimeBufferType),this.values=ou(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ou(e.times,Array),values:ou(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),su(e.settings)&&(n.settings={inTangents:ou(e.settings.inTangents,Array),outTangents:ou(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yn:t=this.InterpolantFactoryMethodDiscrete;break;case bn:t=this.InterpolantFactoryMethodLinear;break;case xn:t=this.InterpolantFactoryMethodSmooth;break;case Sn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yn;case this.InterpolantFactoryMethodLinear:return bn;case this.InterpolantFactoryMethodSmooth:return xn;case this.InterpolantFactoryMethodBezier:return Sn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;su(this.settings)&&(_u(this.settings.inTangents,e),_u(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;su(this.settings)&&(vu(this.settings.inTangents,e),vu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,su(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _u(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gu.prototype.ValueTypeName=``,gu.prototype.TimeBufferType=Float32Array,gu.prototype.ValueBufferType=Float32Array,gu.prototype.DefaultInterpolation=bn;var yu=class extends gu{constructor(e,t,n){super(e,t,n)}};yu.prototype.ValueTypeName=`bool`,yu.prototype.ValueBufferType=Array,yu.prototype.DefaultInterpolation=yn,yu.prototype.InterpolantFactoryMethodLinear=void 0,yu.prototype.InterpolantFactoryMethodSmooth=void 0;var bu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}};bu.prototype.ValueTypeName=`color`;var xu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}};xu.prototype.ValueTypeName=`number`;var Su=class extends cu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Cr.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Su(this.times,this.values,this.getValueSize(),e)}};Cu.prototype.ValueTypeName=`quaternion`,Cu.prototype.InterpolantFactoryMethodSmooth=void 0;var wu=class extends gu{constructor(e,t,n){super(e,t,n)}};wu.prototype.ValueTypeName=`string`,wu.prototype.ValueBufferType=Array,wu.prototype.DefaultInterpolation=yn,wu.prototype.InterpolantFactoryMethodLinear=void 0,wu.prototype.InterpolantFactoryMethodSmooth=void 0;var Tu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}};Tu.prototype.ValueTypeName=`vector`;var Eu=new V,ed=new Cr,td=new V,nd=class extends ba{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new vi,this.projectionMatrix=new vi,this.projectionMatrixInverse=new vi,this.coordinateSystem=sr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eu,ed,td),td.x===1&&td.y===1&&td.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eu,ed,td.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Eu,ed,td),td.x===1&&td.y===1&&td.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eu,ed,td.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},rd=new V,id=new B,ad=new B,od=class extends nd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rd.x,rd.y).multiplyScalar(-e/rd.z),rd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rd.x,rd.y).multiplyScalar(-e/rd.z)}getViewSize(e,t){return this.getViewBounds(e,id,ad),t.subVectors(ad,id)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sd=class extends nd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cd=class extends ec{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ld=-90,ud=1,dd=class extends ba{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new od(ld,ud,e,t);r.layers=this.layers,this.add(r);let i=new od(ld,ud,e,t);i.layers=this.layers,this.add(i);let a=new od(ld,ud,e,t);a.layers=this.layers,this.add(a);let o=new od(ld,ud,e,t);o.layers=this.layers,this.add(o);let s=new od(ld,ud,e,t);s.layers=this.layers,this.add(s);let c=new od(ld,ud,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fd=class extends od{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pd=RegExp(`[\\[\\]\\.:\\/]`,`g`),md=`[^\\[\\]\\.:\\/]`,hd=`((?:WC+[\\/:])*)`.replace(`WC`,md),gd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,md),_d=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,md),vd=RegExp(`^`+hd+`([^\\[\\]:\\/]+)?`+gd+_d+`$`),yd=[`material`,`materials`,`bones`,`map`],bd=[`__proto__`,`constructor`,`prototype`],xd=class{constructor(e,t,n){let r=n||Sd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Sd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pd,``)}static parseTrackName(e){let t=vd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);yd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(bd.includes(r)||bd.includes(n.objectIndex)||bd.includes(i)||bd.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sd.Composite=xd,Sd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Sd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Sd.prototype.GetterByBindingType=[Sd.prototype._getValue_direct,Sd.prototype._getValue_array,Sd.prototype._getValue_arrayElement,Sd.prototype._getValue_toArray],Sd.prototype.SetterByBindingTypeAndVersioning=[[Sd.prototype._setValue_direct,Sd.prototype._setValue_direct_setNeedsUpdate,Sd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sd.prototype._setValue_array,Sd.prototype._setValue_array_setNeedsUpdate,Sd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sd.prototype._setValue_arrayElement,Sd.prototype._setValue_arrayElement_setNeedsUpdate,Sd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sd.prototype._setValue_fromArray,Sd.prototype._setValue_fromArray_setNeedsUpdate,Sd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cd=new vi,wd=class{constructor(e,t,n=0,r=1/0){this.ray=new dc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Cd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cd),this}intersectObject(e,t=!0,n=[]){return Ed(e,this,n,t),n.sort(Td),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Ed(e[r],this,n,t);return n.sort(Td),n}};function Td(e,t){return e.distance-t.distance}function Ed(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Ed(r[e],t,n,!0)}}var ef=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,R(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function tf(e,t,n,r){let i=function(e){switch(e){case _e:case ve:return{byteLength:1,components:1};case be:case ye:case we:return{byteLength:2,components:1};case Te:case Ee:return{byteLength:2,components:4};case Se:case xe:case Ce:return{byteLength:4,components:1};case tt:case nt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case rt:return e*t;case P:case ct:return e*t/i.components*i.byteLength;case lt:case ut:return e*t*2/i.components*i.byteLength;case it:return e*t*3/i.components*i.byteLength;case at:case dt:return e*t*4/i.components*i.byteLength;case ft:case pt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mt:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case gt:return Math.max(e,16)*Math.max(t,8)/4;case ht:case L:return Math.max(e,8)*Math.max(t,8)/2;case _t:case vt:case bt:case xt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yt:case St:case Ct:case wt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Tt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Et:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case en:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case tn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case nn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case rn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case an:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case on:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case sn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case cn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ln:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case un:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case dn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case fn:case pn:case mn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case hn:case gn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _n:case vn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function nf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function rf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},af=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _l(5,5,5),i=new nu({name:`CubemapFromEquirect`,uniforms:Sl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=me),new dd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},of=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new dd(1,10,null),this._boxMesh=new W(new _l(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sf(e,t,n){return new af(e,{minFilter:ge,generateMipmaps:t,type:we,colorSpace:tr,depthBuffer:n})}function cf(e,t,n){return new nu({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function lf(e){return cf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function uf(e){return cf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var df=256,ff=256,pf=512,mf=class{constructor(e){this._cubeMapGenerator=new of(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(xr(6/i),16),df),o=Math.min(2*a,ff),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sf(a,!1,!1),n.texture.minFilter=me);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xr(n),ff),pf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},K={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},hf={basic:{uniforms:Cl([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:Cl([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:Cl([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:Cl([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:Cl([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:Cl([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:Cl([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:Cl([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:Cl([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:Cl([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:Cl([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:Cl([K.common,K.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:Cl([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};hf.physical={uniforms:Cl([hf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var gf={r:0,b:0,g:0},_f=new vi,vf=new H;vf.set(-1,0,0,0,1,0,0,0,1);function yf(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new mf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(gf,Tl(e)),n.buffers.color.setClear(gf.r,gf.g,gf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new _l(1,1,1),new nu({name:`BackgroundCubeMaterial`,uniforms:Sl(hf.backgroundCube.uniforms),vertexShader:hf.backgroundCube.vertexShader,fragmentShader:hf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_f.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vf),l.material.toneMapped=ni.getTransfer(i.colorSpace)!==rr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new bl(2,2),new nu({name:`BackgroundMaterial`,uniforms:Sl(hf.background.uniforms),vertexShader:hf.background.vertexShader,fragmentShader:hf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ni.getTransfer(i.colorSpace)!==rr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function bf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function xf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Sf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Cf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ic,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var wf=256,Tf=3,Ef=20,ep=256,tp=16,q=3,np=new V,rp=new U,ip=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new of(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=np}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(rp));let h=new dd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wf,xr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?wf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sf(e,!1,!1),n=Math.log2(e)-Tf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ep}u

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
	`),this._integrationMaterial=cf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tp}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/tp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-q)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ep*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ef}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ap(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ip(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ip(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new af(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function op(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?fs:ds)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function cp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function lp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function up(e,t,n){let r=new WeakMap,i=new pi;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new gi(h,p,m,u);g.type=Ce,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function dp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var fp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function pp(e,t,n,r,i,a){let o=new hi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ec;u.setAttribute(`position`,new ps([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ps([0,2,0,0,2,0],2));let d=new ru({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new sd(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new hi(t,n,{type:we,depthBuffer:!1,stencilBuffer:!1}),c=new hi(t,n,{type:we,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ml(t,n),a===!0&&(l.format=st,l.type=et)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ni.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var mp=new fi,hp=new ml(1,1),gp=new hl(1),_p=new gi,vp=new _i,yp=new fl,bp=[],xp=[],Sp=new Float32Array(16),Cp=new Float32Array(9),wp=new Float32Array(4);function Tp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bp[i];if(a===void 0&&(a=new Float32Array(i),bp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ep(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function em(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tm(e,t){let n=xp[t];n===void 0&&(n=new Int32Array(t),xp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function nm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ep(n,t))return;e.uniform2fv(this.addr,t),em(n,t)}}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ep(n,t))return;e.uniform3fv(this.addr,t),em(n,t)}}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ep(n,t))return;e.uniform4fv(this.addr,t),em(n,t)}}function om(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ep(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),em(n,t)}else{if(Ep(n,r))return;wp.set(r),e.uniformMatrix2fv(this.addr,!1,wp),em(n,r)}}function sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ep(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),em(n,t)}else{if(Ep(n,r))return;Cp.set(r),e.uniformMatrix3fv(this.addr,!1,Cp),em(n,r)}}function cm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ep(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),em(n,t)}else{if(Ep(n,r))return;Sp.set(r),e.uniformMatrix4fv(this.addr,!1,Sp),em(n,r)}}function lm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ep(n,t))return;e.uniform2iv(this.addr,t),em(n,t)}}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ep(n,t))return;e.uniform3iv(this.addr,t),em(n,t)}}function fm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ep(n,t))return;e.uniform4iv(this.addr,t),em(n,t)}}function pm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function mm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ep(n,t))return;e.uniform2uiv(this.addr,t),em(n,t)}}function hm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ep(n,t))return;e.uniform3uiv(this.addr,t),em(n,t)}}function gm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ep(n,t))return;e.uniform4uiv(this.addr,t),em(n,t)}}function _m(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function vm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_m(hp):mp,n.setTexture2D(t||a,i)}function ym(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vp,i)}function bm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_m(gp):yp,n.setTextureCube(t||a,i)}function xm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_p,i)}function Sm(e,t){e.uniform1fv(this.addr,t)}function Cm(e,t){let n=Tp(t,this.size,2);e.uniform2fv(this.addr,n)}function wm(e,t){let n=Tp(t,this.size,3);e.uniform3fv(this.addr,n)}function Tm(e,t){let n=Tp(t,this.size,4);e.uniform4fv(this.addr,n)}function Em(e,t){let n=Tp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function eh(e,t){let n=Tp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function th(e,t){let n=Tp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function nh(e,t){e.uniform1iv(this.addr,t)}function rh(e,t){e.uniform2iv(this.addr,t)}function ih(e,t){e.uniform3iv(this.addr,t)}function ah(e,t){e.uniform4iv(this.addr,t)}function oh(e,t){e.uniform1uiv(this.addr,t)}function sh(e,t){e.uniform2uiv(this.addr,t)}function ch(e,t){e.uniform3uiv(this.addr,t)}function lh(e,t){e.uniform4uiv(this.addr,t)}function uh(e,t,n){let r=this.cache,i=t.length,a=tm(n,i),o;Ep(r,a)||(e.uniform1iv(this.addr,a),em(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_m(hp):mp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function dh(e,t,n){let r=this.cache,i=t.length,a=tm(n,i);Ep(r,a)||(e.uniform1iv(this.addr,a),em(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vp,a[e])}function fh(e,t,n){let r=this.cache,i=t.length,a=tm(n,i),o;Ep(r,a)||(e.uniform1iv(this.addr,a),em(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_m(gp):yp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ph(e,t,n){let r=this.cache,i=t.length,a=tm(n,i);Ep(r,a)||(e.uniform1iv(this.addr,a),em(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_p,a[e])}var mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return nm;case 35664:return rm;case 35665:return im;case 35666:return am;case 35674:return om;case 35675:return sm;case 35676:return cm;case 5124:case 35670:return lm;case 35667:case 35671:return um;case 35668:case 35672:return dm;case 35669:case 35673:return fm;case 5125:return pm;case 36294:return mm;case 36295:return hm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return xm}}(t.type)}},hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Sm;case 35664:return Cm;case 35665:return wm;case 35666:return Tm;case 35674:return Em;case 35675:return eh;case 35676:return th;case 5124:case 35670:return nh;case 35667:case 35671:return rh;case 35668:case 35672:return ih;case 35669:case 35673:return ah;case 5125:return oh;case 36294:return sh;case 36295:return ch;case 36296:return lh;case 35678:case 36198:case 36298:case 36306:case 35682:return uh;case 35679:case 36299:case 36307:return dh;case 35680:case 36300:case 36308:case 36293:return fh;case 36289:case 36303:case 36311:case 36292:return ph}}(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function vh(e,t){e.seq.push(t),e.map[t.id]=t}function yh(e,t,n){let r=e.name,i=r.length;for(_h.lastIndex=0;;){let a=_h.exec(r),o=_h.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vh(n,l===void 0?new mh(s,e,t):new hh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gh(s),vh(n,e)),n=e}}}var bh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);yh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sh=37297,Ch=0,wh=new H;function Th(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var Eh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},eg=new V;function tg(e){return e!==``}function ng(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function ag(e){return e.replace(ig,og)}function og(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ag(n)}var sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cg(e){return e.replace(sg,lg)}function lg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ug(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var dg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},fg={302:`ENVMAP_MODE_REFRACTION`},pg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function mg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return dg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:fg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:pg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(tg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tg).join(`
`)).length>0&&(g+=`
`)):(h=[ug(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(tg).join(`
`),g=[ug(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Eh[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=function(e){ni._getMatrix(wh,ni.workingColorSpace,e);let t=`mat3( ${wh.elements.map(e=>e.toFixed(4))} )`;switch(ni.getTransfer(e)){case nr:return[t,`LinearTransferOETF`];case rr:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ni.getLuminanceCoefficients(eg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${eg.x.toFixed(4)}, ${eg.y.toFixed(4)}, ${eg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(tg).join(`
`)),o=ag(o),o=ng(o,n),o=rg(o,n),s=ag(s),s=ng(s,n),s=rg(s,n),o=cg(o),s=cg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=xh(i,i.VERTEX_SHADER,v),x=xh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Th(i,b,`vertex`),n=Th(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new bh(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Sh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ch++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var hg=0,gg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _g(e),t.set(e,n)),n}},_g=class{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}};function vg(e,t,n,r,i,a){let o=new na,s=new gg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=hf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,P=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ni.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?pt.length-1:null,envMapSize:ie?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:P,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(N||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&ni.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&ni.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=hf[t];n=El.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new mg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function yg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function bg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||bg),r.length>1&&r.sort(t||xg),i.length>1&&i.sort(t||xg)}}}function Cg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Sg,e.set(t,[i])):n>=r.length?(i=new Sg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function wg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var Tg=0;function Eg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function e_(e){let t=new wg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new vi,o=new vi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Eg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Tg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function t_(e){let t=new e_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function n_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new t_(e),t.set(n,[a])):r>=i.length?(a=new t_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`,a_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],o_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],s_=new vi,c_=new V,l_=new V;function u_(e,t,n){let r=new ll,i=new B,a=new B,o=new pi,s=new iu,c=new au,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new nu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:r_,fragmentShader:i_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ec;m.setAttribute(`position`,new us(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new W(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new hi(i.x,i.y,{format:lt,type:we,minFilter:me,magFilter:me,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ml(i.x,i.y,Ce),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ot,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=de,d.map.depthTexture.magFilter=de}else l.isPointLight?(d.map=new af(i.x),d.map.depthTexture=new hl(i.x,Se)):(d.map=new hi(i.x,i.y),d.map.depthTexture=new ml(i.x,i.y,Se)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ot,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=me,d.map.depthTexture.magFilter=me):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=de,d.map.depthTexture.magFilter=de);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),c_.setFromMatrixPosition(l.matrixWorld),e.position.copy(c_),l_.copy(e.position),l_.add(a_[t]),e.up.copy(o_[t]),e.lookAt(l_),e.updateMatrixWorld(),n.makeTranslation(-c_.x,-c_.y,-c_.z),s_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(s_,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new hi(i.x,i.y,{format:lt,type:we}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function d_(e,t){let n=new function(){let t=!1,n=new pi,r=null,i=new pi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},N=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new pi().fromArray(N),ie=new pi().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function f_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):cr(`canvas`)}function v(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?nr:ni.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ni.getPrimaries(ni.workingColorSpace),r=o.colorSpace===``?null:ni.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===st,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let N={[ce]:e.REPEAT,[le]:e.CLAMP_TO_EDGE,[ue]:e.MIRRORED_REPEAT},ne={[de]:e.NEAREST,[fe]:e.NEAREST_MIPMAP_NEAREST,[pe]:e.NEAREST_MIPMAP_LINEAR,[me]:e.LINEAR,[he]:e.LINEAR_MIPMAP_NEAREST,[ge]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&fr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=de,s=s!==1003&&s!==1006&&a.mipmaps.length>0?fe:de),e.texParameteri(n,e.TEXTURE_WRAP_S,N[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,N[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,N[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ni.getPrimaries(ni.workingColorSpace),r=o.colorSpace===``?null:ni.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=we(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===st,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=tf(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=tf(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Te(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ni.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function p_(e,t){return{convert:function(n,r=``){let i,a=ni.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`,g_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nu({vertexShader:m_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new bl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},__=class extends mr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new g_,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new od;T.viewport=new pi;let E=new od;E.viewport=new pi;let D=[T,E],O=new fd,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ca,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ca,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ca,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?st:ot,a=_.stencil?et:Se);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new hi(d.textureWidth,d.textureHeight,{format:at,type:_e,depthTexture:new ml(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hi(f.framebufferWidth,f.framebufferHeight,{format:at,type:_e,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_r*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let N=null,ne=new nf;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new od,o.layers.enable(n),o.viewport=new pi,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new gl,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}N&&N(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}},v_=new vi,y_=new H;y_.set(-1,0,0,0,1,0,0,0,1);function b_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(v_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(y_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Tl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function x_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var S_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),C_=null,w_=class{constructor(e={}){let{canvas:t=function(){let e=cr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_e}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([dt,ut,ct]),g=new Set([_e,Se,be,et,Te,Ee]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=er;let j=0,ee=0,M=null,te=-1,N=null,ne=new pi,re=new pi,ie=null,ae=new U(0),oe=0,se=t.width,ce=t.height,ue=1,de=null,fe=null,pe=new pi(0,0,se,ce),he=new pi(0,0,se,ce),ve=!1,ye=new ll,xe=new dl,Ce=!1,tt=!1,nt=new vi,rt=new V,it=new pi,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return M===null?ue:1}let P=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,F,ht,I,L,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),P===null){let t=`webgl2`;if((P=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),z(`WebGLRenderer: `+e.message),e}function sn(){pt=new op(P),pt.init(),rn=new p_(P,pt),mt=new Sf(P,pt,e,rn),F=new d_(P,pt),mt.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),ht=new lp(P),I=new yg,L=new f_(P,pt,F,I,mt,rn,ht),gt=new ap(T),_t=new rf(P),an=new bf(P,_t),vt=new sp(P,_t,ht,an),yt=new dp(P,vt,_t,an,ht),en=new up(P,mt,L),wt=new Cf(I),bt=new vg(T,gt,pt,mt,an,wt),xt=new b_(T,I),St=new Cg,Ct=new n_(pt),Et=new yf(T,gt,F,yt,p,s),Tt=new u_(T,yt,mt),on=new x_(P,ht,mt,F),tn=new xf(P,pt,ht),nn=new cp(P,pt,ht),ht.programs=bt.programs,T.capabilities=mt,T.extensions=pt,T.properties=I,T.renderLists=St,T.shadowMap=Tt,T.state=F,T.info=ht}m!==1009&&(w=new pp(m,t.width,t.height,o,r,i));let cn=new __(T,P);function ln(e){e.preventDefault(),ur(`WebGLRenderer: Context Lost.`),E=!0}function un(){ur(`WebGLRenderer: Context Restored.`),E=!1;let e=ht.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;sn(),ht.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function dn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function pn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),Ce===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.xr=cn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&e!==ue&&(ue=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){cn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*ue,ce*ue).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.viewport(ne.copy(pe).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),F.scissor(re.copy(he).multiplyScalar(st()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){F.setScissorTest(ve=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),w!==null&&w.dispose(),Et.dispose(),St.dispose(),Ct.dispose(),L.dispose(),I.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),an.dispose(),on.dispose(),bt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,hn),cn.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=at),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ni.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(Ce===!0&&(tt===!0||e!==N)){let t=e===N&&r.id===te;wt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):wn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||N!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,rt.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),N!==e&&(N=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&en.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(C_===null&&(C_=new il(S_,16,16,lt,we),C_.name=`DFG_LUT`,C_.minFilter=me,C_.magFilter=me,C_.wrapS=le,C_.wrapT=le,C_.generateMipmaps=!1,C_.needsUpdate=!0),C_)),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&xt.refreshFogUniforms(j,a),xt.refreshMaterialUniforms(j,r,ue,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}bh.upload(P,Tn(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(bh.upload(P,Tn(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=_t.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*st()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*st()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ct.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),tt=this.localClippingEnabled,(Ce=wt.init(this.clippingPlanes,tt))===!0&&wt.setGlobalState(this.clippingPlanes,t),D!==null&&Tt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new nf;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=yt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,it.z,s,t)}}else a.visible&&b.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Ce===!0&&wt.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ne.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new hi(1,1,{generateMipmaps:!0,type:e?we:_e,minFilter:ge,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ni.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ot&&Et.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Ce===!0&&wt.setGlobalState(T.clippingPlanes,r),xn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=at);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=bt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=bh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?_n.stop():_n.start()},cn.addEventListener(`sessionstart`,hn),cn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Ct.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):ye.setFromProjectionMatrix(nt,sr,t.reversedDepth),tt=this.localClippingEnabled,Ce=wt.init(this.clippingPlanes,tt),b=St.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,T.sortObjects)}vn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),(ot=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Et.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&wt.beginShadows();let i=x.state.shadowsArray;if(Tt.render(i,e,t),Ce===!0&&wt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);ot&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(b,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),ot&&Et.render(e),yn(b,e,t)}M!==null&&ee===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),an.resetDefaultState(),te=-1,N=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),Ce===!0&&wt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(ne),F.scissor(re),F.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(pe).multiplyScalar(ue).round(),re.copy(he).multiplyScalar(ue).round(),ie=ve;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ne),F.scissor(re),F.setScissorTest(ie),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ni._getDrawingBufferColorSpace(e),t.unpackColorSpace=ni._getUnpackColorSpace()}},T_=ae((e=>{var t=f(),n=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t},r=t.useState,i=t.useEffect,a=t.useLayoutEffect,o=t.useDebugValue;function s(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!n(e,r)}catch{return!0}}var c=typeof window>`u`||window.document===void 0||window.document.createElement===void 0?function(e,t){return t()}:function(e,t){var n=t(),c=r({inst:{value:n,getSnapshot:t}}),l=c[0].inst,u=c[1];return a(function(){l.value=n,l.getSnapshot=t,s(l)&&u({inst:l})},[e,n,t]),i(function(){return s(l)&&u({inst:l}),e(function(){s(l)&&u({inst:l})})},[e]),o(n),n};e.useSyncExternalStore=t.useSyncExternalStore===void 0?c:t.useSyncExternalStore})),E_=ae(((e,t)=>{t.exports=T_()})),e1=ae((e=>{var t=f(),n=E_(),r=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t},i=n.useSyncExternalStore,a=t.useRef,o=t.useEffect,s=t.useMemo,c=t.useDebugValue;e.useSyncExternalStoreWithSelector=function(e,t,n,l,u){var d=a(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=s(function(){function e(e){if(!i){if(i=!0,a=e,e=l(e),u!==void 0&&f.hasValue){var t=f.value;if(u(t,e))return o=t}return o=e}if(t=o,r(a,e))return t;var n=l(e);return u!==void 0&&u(t,n)?(a=e,t):(a=e,o=n)}var i=!1,a,o,s=n===void 0?null:n;return[function(){return e(t())},s===null?void 0:function(){return e(s())}]},[t,n,l,u]);var p=i(e,d[0],d[1]);return o(function(){f.hasValue=!0,f.value=p},[p]),c(p),p}})),{useSyncExternalStoreWithSelector:t1}=e(ae(((e,t)=>{t.exports=e1()}))(),1).default,n1=e=>e;function r1(e,t=n1,n){let r=t1(e.subscribe,e.getState,e.getInitialState,t,n);return oe.useDebugValue(r),r}var i1=(e,t)=>{let n=h(e),r=(e,r=t)=>r1(n,e,r);return Object.assign(r,n),r},a1=r(),o1=e(t()),s1=typeof window<`u`&&(window.document?.createElement||window.navigator?.product===`ReactNative`)?se.useLayoutEffect:se.useEffect;function c1(e){let t=e.root;for(;t.getState().previousRoot;)t=t.getState().previousRoot;return t}var l1=e=>e&&e.isOrthographicCamera,u1=e=>e!=null&&(typeof e==`string`||typeof e==`number`||e.isColor),d1=()=>{};function f1(e){let t=typeof window<`u`?window.devicePixelRatio??2:1;return Array.isArray(e)?Math.min(Math.max(e[0],t),e[1]):e}var p1={obj:e=>e===Object(e)&&!p1.arr(e)&&typeof e!=`function`,fun:e=>typeof e==`function`,str:e=>typeof e==`string`,num:e=>typeof e==`number`,boo:e=>typeof e==`boolean`,und:e=>e===void 0,nul:e=>e===null,arr:e=>Array.isArray(e),equ(e,t,{arrays:n=`shallow`,objects:r=`reference`,strict:i=!0}={}){if(typeof e!=typeof t||!!e!=!!t)return!1;if(p1.str(e)||p1.num(e)||p1.boo(e))return e===t;let a=p1.obj(e);if(a&&r===`reference`)return e===t;let o=p1.arr(e),s;if(o&&n===`reference`)return e===t;if((o||a)&&e===t)return!0;for(s in e)if(!(s in t))return!1;if(a&&n===`shallow`&&r===`shallow`){for(s in i?t:e)if(!p1.equ(e[s],t[s],{strict:i,objects:`reference`}))return!1}else for(s in i?t:e)if(e[s]!==t[s])return!1;if(p1.und(s)){if(o&&e.length===0&&t.length===0||a&&Object.keys(e).length===0&&Object.keys(t).length===0)return!0;if(e!==t)return!1}return!0}};function m1(e){e.type!==`Scene`&&(e.dispose==null||e.dispose());for(let t in e){let n=e[t];n?.type!==`Scene`&&(n==null||n.dispose==null||n.dispose())}}var h1=[`children`,`key`,`ref`];function g1(e){let t={};for(let n in e)h1.includes(n)||(t[n]=e[n]);return t}function _1(e,t,n,r){let i=e?.__r3f;return i||(i={root:t,type:n,parent:null,children:[],props:g1(r),object:e,eventCount:0,handlers:{},previousVisible:void 0,isHidden:!1},e&&(e.__r3f=i)),i}function v1(e,t){if(!t.includes(`-`)||t in e)return{root:e,key:t,target:e[t]};let n=e,r=t.split(`-`);for(let i of r){if(typeof n!=`object`||!n){if(n!==void 0){let e=r.slice(r.indexOf(i)).join(`-`);return{root:n,key:e,target:void 0}}return{root:e,key:t,target:void 0}}t=i,e=n,n=n[t]}return{root:e,key:t,target:n}}var y1=/-\d+$/;function b1(e,t){if(p1.str(t.props.attach)){if(y1.test(t.props.attach)){let n=t.props.attach.replace(y1,``),{root:r,key:i}=v1(e.object,n);Array.isArray(r[i])||(r[i]=[])}let{root:n,key:r}=v1(e.object,t.props.attach);t.previousAttach=n[r],n[r]=t.object}else p1.fun(t.props.attach)&&(t.previousAttach=t.props.attach(e.object,t.object))}function x1(e,t){if(p1.str(t.props.attach)){let{root:n,key:r}=v1(e.object,t.props.attach),i=t.previousAttach;i===void 0?delete n[r]:n[r]=i}else t.previousAttach==null||t.previousAttach(e.object,t.object);delete t.previousAttach}var S1=[...h1,`args`,`dispose`,`attach`,`object`,`onUpdate`,`dispose`],C1=new Map;function w1(e){let t=C1.get(e.constructor);try{t||(t=new e.constructor,C1.set(e.constructor,t))}catch{}return t}var T1=[`map`,`emissiveMap`,`sheenColorMap`,`specularColorMap`,`envMap`],E1=/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;function e0(e,t){var n;let r=e.__r3f,i=r&&c1(r).getState(),a=r?.eventCount;for(let n in t){let a=t[n];if(S1.includes(n))continue;if(r&&E1.test(n)){typeof a==`function`?r.handlers[n]=a:delete r.handlers[n],r.eventCount=Object.keys(r.handlers).length;continue}if(a===void 0)continue;if(n===`visible`&&r!=null&&r.isHidden&&r.previousVisible!==void 0){r.previousVisible=a;continue}let{root:s,key:c,target:l}=v1(e,n);if(l===void 0&&(typeof s!=`object`||!s))throw Error(`R3F: Cannot set "${n}". Ensure it is an object before setting "${c}".`);if(l instanceof na&&a instanceof na)l.mask=a.mask;else if(l instanceof U&&u1(a))l.set(a);else if(typeof l==`object`&&l&&typeof l.set==`function`&&typeof l.copy==`function`&&a!=null&&a.constructor&&l.constructor===a.constructor)l.copy(a);else if(typeof l==`object`&&l&&typeof l.set==`function`&&Array.isArray(a))typeof l.fromArray==`function`?l.fromArray(a):l.set(...a);else if(typeof l==`object`&&l&&typeof l.set==`function`&&typeof a==`number`)typeof l.setScalar==`function`?l.setScalar(a):l.set(a);else if(s instanceof nu&&c===`uniforms`&&p1.obj(a)){p1.obj(s.uniforms)||(s.uniforms={});let e=s.uniforms;for(let t in a){let n=a[t],r=e[t];r?Object.assign(r,n):e[t]={...n}}}else{var o;s[c]=a,i&&!i.linear&&T1.includes(c)&&(o=s[c])!=null&&o.isTexture&&s[c].format===1023&&s[c].type===1009&&(s[c].colorSpace=er)}}if(r!=null&&r.parent&&i!=null&&i.internal&&(n=r.object)!=null&&n.isObject3D&&a!==r.eventCount){let e=r.object,t=i.internal.interaction.indexOf(e);t>-1&&i.internal.interaction.splice(t,1),r.eventCount&&e.raycast!==null&&i.internal.interaction.push(e)}return r&&r.props.attach===void 0&&(r.object.isBufferGeometry?r.props.attach=`geometry`:r.object.isMaterial&&(r.props.attach=`material`)),r&&t0(r),e}function t0(e){var t;if(!e.parent)return;e.props.onUpdate==null||e.props.onUpdate(e.object);let n=(t=e.root)==null||t.getState==null?void 0:t.getState();n&&n.internal.frames===0&&n.invalidate()}var n0=e=>e?.isObject3D;function r0(e,t,n){let{internal:r}=e.getState();for(let e=0;e<r.interaction.length;e++)r.interaction[e]===t&&(r.interaction[e]=n);for(let e=0;e<r.initialHits.length;e++)r.initialHits[e]===t&&(r.initialHits[e]=n);r.hovered.forEach((e,i)=>{if(e.eventObject===t||e.object===t){r.hovered.delete(i);let a={...e,eventObject:e.eventObject===t?n:e.eventObject,object:e.object===t?n:e.object};r.hovered.set(function(e){return(e.eventObject||e.object).uuid+`/`+e.index+e.instanceId}(a),a)}}),r.capturedMap.forEach(e=>{for(let[r,i]of Array.from(e)){let{intersection:a}=i;(r===t||a.object===t||a.eventObject===t)&&(r===t&&e.delete(r),e.set(r===t?n:r,{...i,intersection:{...a,object:a.object===t?n:a.object,eventObject:a.eventObject===t?n:a.eventObject}}))}})}var i0=e=>typeof e?.then==`function`,a0=e=>Object.assign(Promise.resolve(e),{status:`fulfilled`,value:e}),o0=e=>{let t=Promise.reject(e);return t.catch(()=>{}),Object.assign(t,{status:`rejected`,reason:e})},s0=()=>{let e,t,n=new Promise((r,i)=>{e=e=>{Object.assign(n,{status:`fulfilled`,value:e}),r(e)},t=e=>{Object.assign(n,{status:`rejected`,reason:e}),i(e)}});return n.status=`pending`,n.catch(()=>{}),{promise:n,resolve:e,reject:t}},c0=e=>!!(e!=null&&e.render);function l0(e,t){let n={canvas:e,powerPreference:`high-performance`,antialias:!0,alpha:!0};return typeof t==`function`?t(n):c0(t)?t:new w_({...n,...t})}function u0(e,t){if(e){if(t)return function(e){if((e.hasInitialized==null?void 0:e.hasInitialized())===!1)return;let t=d0(()=>{var t;return e.dispose?e.dispose():(t=e.renderLists)==null||t.dispose==null?void 0:t.dispose()});if(i0(t))return Promise.resolve(t).catch(e=>console.warn(`[R3F] Error disposing renderer`,e)).then(()=>d0(()=>e.forceContextLoss==null?void 0:e.forceContextLoss()));d0(()=>e.forceContextLoss==null?void 0:e.forceContextLoss())}(e);d0(()=>{var t;return(t=e.renderLists)==null||t.dispose==null?void 0:t.dispose()}),d0(()=>e.forceContextLoss==null?void 0:e.forceContextLoss())}}function d0(e){try{return e()}catch(e){console.warn(`[R3F] Error while unmounting root; teardown may be incomplete:`,e)}}var f0=se.createContext(null),p0=(e,t)=>{let n=((e,t)=>e?i1(e,t):i1)((n,r)=>{let i=new V,a=new V,o=new V;function s(e=r().camera,t=a,n=r().size){let{width:s,height:c,top:l,left:u}=n,d=s/c;t.isVector3?o.copy(t):o.set(...t);let f=e.getWorldPosition(i).distanceTo(o);if(l1(e))return{width:s/e.zoom,height:c/e.zoom,top:l,left:u,factor:1,distance:f,aspect:d};{let t=e.fov*Math.PI/180,n=2*Math.tan(t/2)*f,r=s/c*n;return{width:r,height:n,top:l,left:u,factor:s/r,distance:f,aspect:d}}}let c,l=e=>n(t=>({performance:{...t.performance,current:e}})),u=new B;return{set:n,get:r,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},scene:null,xr:null,invalidate:(t=1)=>e(r(),t),advance:(e,n)=>t(e,n,r()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new ef,pointer:u,mouse:u,frameloop:`always`,onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{let e=r();c&&clearTimeout(c),e.performance.current!==e.performance.min&&l(e.performance.min),c=setTimeout(()=>l(r().performance.max),e.performance.debounce)}},size:{width:0,height:0,top:0,left:0},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:s},setEvents:e=>n(t=>({...t,events:{...t.events,...e}})),setSize:(e,t,i=0,o=0)=>{let c=r().camera,l={width:e,height:t,top:i,left:o};n(e=>({size:l,viewport:{...e.viewport,...s(c,a,l)}}))},setDpr:e=>n(t=>{let n=f1(e);return{viewport:{...t.viewport,dpr:n,initialDpr:t.viewport.initialDpr||n}}}),setFrameloop:(e=`always`)=>{let t=r().clock;t.stop(),t.elapsedTime=0,e!==`never`&&(t.start(),t.elapsedTime=0),n(()=>({frameloop:e}))},previousRoot:void 0,internal:{interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,lastEvent:se.createRef(),active:!1,frames:0,priority:0,subscribe:(e,t,n)=>{let i=r().internal;return i.priority+=+(t>0),i.subscribers.push({ref:e,priority:t,store:n}),i.subscribers=i.subscribers.sort((e,t)=>e.priority-t.priority),()=>{let n=r().internal;n!=null&&n.subscribers&&(n.priority-=+(t>0),n.subscribers=n.subscribers.filter(t=>t.ref!==e))}}}}}),r=n.getState(),i=r.size,a=r.viewport.dpr,o=r.camera;return n.subscribe(()=>{let{camera:e,size:t,viewport:r,gl:s,set:c}=n.getState();if(t.width!==i.width||t.height!==i.height||r.dpr!==a){i=t,a=r.dpr,function(e,t){e.manual||(l1(e)?(e.left=t.width/-2,e.right=t.width/2,e.top=t.height/2,e.bottom=t.height/-2):e.aspect=t.width/t.height,e.updateProjectionMatrix())}(e,t),r.dpr>0&&s.setPixelRatio(r.dpr);let n=typeof HTMLCanvasElement<`u`&&s.domElement instanceof HTMLCanvasElement;s.setSize(t.width,t.height,n)}e!==o&&(o=e,c(t=>({viewport:{...t.viewport,...t.viewport.getCurrentViewport(e)}})))}),n.subscribe(t=>e(t)),n};function m0(){let e=se.useContext(f0);if(!e)throw Error(`R3F: Hooks can only be used within the Canvas component!`);return e}function h0(e=e=>e,t){return m0()(e,t)}function g0(e,t=0){let n=m0(),r=n.getState().internal.subscribe,i=function(e){let t=se.useRef(e);return s1(()=>void(t.current=e),[e]),t}(e);return s1(()=>r(i,t,n),[t,r,n]),null}var _0=1,v0=8,y0=32,b0=2,x0=268435456,S0={objects:`shallow`};function C0({store:e,configuration:t},n,r){let{gl:i,scene:a,camera:o,shadows:s=!1,linear:c=!1,flat:l=!1,legacy:u=!1,frameloop:d=`always`,dpr:f=[1,2],performance:p,onPointerMissed:m}=r,h=function(e,t){if(!t&&typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement&&e.parentElement){let{width:t,height:n,top:r,left:i}=e.parentElement.getBoundingClientRect();return{width:t,height:n,top:r,left:i}}return!t&&typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas?{width:e.width,height:e.height,top:0,left:0}:{width:0,height:0,top:0,left:0,...t}}(n,r.size),g={...r,shadows:s,linear:c,flat:l,legacy:u,frameloop:d,size:h},_=e.getState(),v=_.gl,y=t.previous,b=e=>!y||!p1.equ(g[e],y[e],S0);t.previous=void 0;let x=_.raycaster;if(x||_.set({raycaster:x=new wd}),b(`raycaster`)){let{params:e,...t}=r.raycaster??{};e0(x,{...t,params:{...x.params,...e}})}if(!_.camera||_.camera===t.camera&&b(`camera`)){t.camera=o;let e=o?.isCamera,n=e?o:r.orthographic?new sd(0,0,0,0,.1,1e3):new od(75,0,.1,1e3);e||(n.position.z=5,o&&(e0(n,o),n.manual||(`aspect`in o||`left`in o||`right`in o||`bottom`in o||`top`in o)&&(n.manual=!0,n.updateProjectionMatrix())),!_.camera&&!(o!=null&&o.rotation)&&n.lookAt(0,0,0)),_.set({camera:n}),x.camera=n}if(!_.scene){let t;a!=null&&a.isScene?(t=a,_1(t,e,``,{})):(t=new no,_1(t,e,``,{}),a&&e0(t,a)),_.set({scene:t})}if(r.events&&!_.events.handlers&&_.set({events:r.events(e)}),b(`size`)&&_.setSize(h.width,h.height,h.top,h.left),_.viewport.dpr!==f1(f)&&_.setDpr(f),b(`frameloop`)&&_.setFrameloop(d),b(`onPointerMissed`)&&_.set({onPointerMissed:m}),p&&b(`performance`)&&_.set(e=>({performance:{...e.performance,...p}})),!_.xr){let t=(t,n)=>{let r=e.getState();r.frameloop!==`never`&&fy(t,!0,r,n)},n=()=>{let n=e.getState();n.gl.xr.enabled=n.gl.xr.isPresenting,n.gl.xr.setAnimationLoop(n.gl.xr.isPresenting?t:null),n.gl.xr.isPresenting||dy(n)},r={connect(){let t=e.getState().gl;t.xr.addEventListener(`sessionstart`,n),t.xr.addEventListener(`sessionend`,n)},disconnect(){let t=e.getState().gl;t.xr.removeEventListener(`sessionstart`,n),t.xr.removeEventListener(`sessionend`,n)}};typeof v.xr?.addEventListener==`function`&&r.connect(),_.set({xr:r})}if(v.shadowMap&&b(`shadows`)){let e=v.shadowMap.enabled,t=v.shadowMap.type;if(v.shadowMap.enabled=!!s,p1.boo(s))v.shadowMap.type=2;else if(p1.str(s)){let e={basic:0,percentage:1,soft:2,variance:3};v.shadowMap.type=e[s]??2}else p1.obj(s)&&Object.assign(v.shadowMap,s);(e!==v.shadowMap.enabled||t!==v.shadowMap.type)&&(v.shadowMap.needsUpdate=!0)}let S=i&&!p1.fun(i)&&!c0(i)?i:void 0;b(`legacy`)&&(ni.enabled=!u,_.set({legacy:u})),b(`linear`)&&(S?.outputColorSpace===void 0&&(v.outputColorSpace=c?tr:er),_.set({linear:c})),b(`flat`)&&(S?.toneMapping===void 0&&(v.toneMapping=l?0:4),_.set({flat:l})),S&&b(`gl`)&&e0(v,S),t.previous=g}var w0={exports:{}},T0={exports:{}};T0.exports;var E0,ev,tv=function(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,`default`)?e.default:e}((ev||(ev=1,w0.exports=(E0||(E0=1,function(e){e.exports=function(e){function t(e,t,n,r){return new hd(e,t,n,r)}function n(){}function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function a(e){if(i(e)!==e)throw Error(r(188))}function o(e){var t=e.alternate;if(!t){if((t=i(e))===null)throw Error(r(188));return t===e?e:null}for(var n=e,o=t;;){var s=n.return;if(s===null)break;var c=s.alternate;if(c===null){if((o=s.return)!==null){n=o;continue}break}if(s.child===c.child){for(c=s.child;c;){if(c===n)return a(s),e;if(c===o)return a(s),t;c=c.sibling}throw Error(r(188))}if(n.return!==o.return)n=s,o=c;else{for(var l=!1,u=s.child;u;){if(u===n){l=!0,n=s,o=c;break}if(u===o){l=!0,o=s,n=c;break}u=u.sibling}if(!l){for(u=c.child;u;){if(u===n){l=!0,n=c,o=s;break}if(u===o){l=!0,o=c,n=s;break}u=u.sibling}if(!l)throw Error(r(189))}}if(n.alternate!==o)throw Error(r(190))}if(n.tag!==3)throw Error(r(188));return n.stateNode.current===n?e:t}function s(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=s(e))!==null)return t;e=e.sibling}return null}function c(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(e.tag!==4&&(t=c(e))!==null)return t;e=e.sibling}return null}function l(e){return typeof e!=`object`||!e?null:typeof(e=Tf&&e[Tf]||e[`@@iterator`])==`function`?e:null}function u(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ep?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case df:return`Fragment`;case pf:return`Profiler`;case ff:return`StrictMode`;case gf:return`Suspense`;case _f:return`SuspenseList`;case bf:return`Activity`;case Cf:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case uf:return`Portal`;case K:return e.displayName||`Context`;case mf:return(e._context.displayName||`Context`)+`.Consumer`;case hf:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case vf:return(t=e.displayName||null)===null?u(e.type)||`Memo`:t;case yf:t=e._payload,e=e._init;try{return u(e(t))}catch{}}return null}function d(e){return{current:e}}function f(e){0>p1||(e.current=f1[p1],f1[p1]=null,p1--)}function p(e,t){p1++,f1[p1]=e.current,e.current=t}function m(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function h(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=m(n)):i=m(o):i=m(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=m(n)):i=m(o):i=m(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function g(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-h1(n),i=1<<r;t|=e[r],n&=~i}return t}function v(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function y(){var e=b1;return!((b1<<=1)&62914560)&&(b1=4194304),e}function b(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function x(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function S(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-h1(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function C(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-h1(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function w(e,t){var n=t&-t;return((n=n&42?1:T(n))&(e.suspendedLanes|t))===0?n:0}function T(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function E(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function D(e){if(typeof r0==`function`&&i0(e),o0&&typeof o0.setStrictMode==`function`)try{o0.setStrictMode(a0,e)}catch{}}function O(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=r3.identifierPrefix;var n=s0++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function k(e){if(e==null||typeof e==`string`)return e;var t=null,n=d3;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function A(e,t){return e=k(e),(t=k(t))==null?e===`auto`?null:e:t===`auto`?null:t}function j(e){if(d0===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);d0=t&&t[1]||``,f0=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+d0+e+f0}function ee(e,t){if(!e||p0)return``;p0=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{p0=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?j(n):``}function M(e,t){switch(e.tag){case 26:case 27:case 5:return j(e.type);case 16:return j(`Lazy`);case 13:return e.child!==t&&t!==null?j(`Suspense Fallback`):j(`Suspense`);case 19:return j(`SuspenseList`);case 0:case 15:return ee(e.type,!1);case 11:return ee(e.type.render,!1);case 1:return ee(e.type,!0);case 31:return j(`Activity`);case 30:return j(`ViewTransition`);default:return``}}function te(e){try{var t=``,n=null;do t+=M(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}function N(e,t){if(typeof e==`object`&&e){var n=m0.get(e);return n===void 0?(t={value:e,source:t,stack:te(t)},m0.set(e,t),t):n}return{value:e,source:t,stack:te(t)}}function ne(e,t){h0[g0++]=v0,h0[g0++]=_0,_0=e,v0=t}function re(e,t,n){y0[b0++]=S0,y0[b0++]=C0,y0[b0++]=x0,x0=e;var r=S0;e=C0;var i=32-h1(r)-1;r&=~(1<<i),n+=1;var a=32-h1(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,S0=1<<32-h1(t)+i|n<<i|r,C0=a+e}else S0=1<<a|n<<i|r,C0=e}function ie(e){e.return!==null&&(ne(e,1),re(e,1,0))}function ae(e){for(;e===_0;)_0=h0[--g0],h0[g0]=null,v0=h0[--g0],h0[g0]=null;for(;e===x0;)x0=y0[--b0],y0[b0]=null,C0=y0[--b0],y0[b0]=null,S0=y0[--b0],y0[b0]=null}function oe(e,t){y0[b0++]=S0,y0[b0++]=C0,y0[b0++]=x0,S0=t.id,C0=t.overflow,x0=e}function ce(e,t){p(E0,t),p(T0,e),p(w0,null),e=op(t),f(w0),p(w0,e)}function le(){f(w0),f(T0),f(E0)}function ue(e){var t=e.memoizedState;t!==null&&(t=t.memoizedState,vp?dm._currentValue=t:dm._currentValue2=t,p(ev,e)),t=w0.current;var n=sp(t,e.type);t!==n&&(p(T0,e),p(w0,n))}function de(e){T0.current===e&&(f(w0),f(T0)),ev.current===e&&(f(ev),vp?dm._currentValue=um:dm._currentValue2=um)}function fe(e){throw ve(N(Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),av}function pe(e,t){if(!xp)throw Error(r(175));Eg(e.stateNode,e.type,e.memoizedProps,t,e)||fe(e,!0)}function me(e){for(tv=e.return;tv;)switch(tv.tag){case 5:case 31:case 13:iv=!1;return;case 27:case 3:iv=!0;return;default:tv=tv.return}}function he(e){if(!xp||e!==tv)return!1;if(!J)return me(e),J=!0,!1;var t=e.tag;if(a1?t!==3&&t!==27&&(t!==5||h_(e.type)&&!pp(e.type,e.memoizedProps))&&nv&&fe(e):t!==3&&(t!==5||h_(e.type)&&!pp(e.type,e.memoizedProps))&&nv&&fe(e),me(e),t===13){if(!xp)throw Error(r(316));if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(r(317));nv=i_(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(r(317));nv=r_(e)}else nv=a1&&t===27?gg(e.type,nv):tv?hg(e.stateNode):null;return!0}function ge(){xp&&(nv=tv=null,J=!1)}function _e(){var e=rv;return e!==null&&(C4===null?C4=e:C4.push.apply(C4,e),rv=null),e}function ve(e){rv===null?rv=[e]:rv.push(e)}function ye(e,t,n){vp?(p(ov,t._currentValue),t._currentValue=n):(p(ov,t._currentValue2),t._currentValue2=n)}function be(e){var t=ov.current;vp?e._currentValue=t:e._currentValue2=t,f(ov)}function xe(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Se(e,t,n,i){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),xe(o.return,n,e),i||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(r(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),xe(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),xe(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Ce(e,t,n,i){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(r(387));if((s=s.memoizedProps)!==null){var c=a.type;c0(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ev.current){if((s=a.alternate)===null)throw Error(r(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[dm]:e.push(dm))}a=a.return}return e!==null&&Se(t,e,n,i),t.flags|=262144,e!==null}function we(e){for(e=e.firstContext;e!==null;){var t=e.context;if(!c0(vp?t._currentValue:t._currentValue2,e.memoizedValue))return!0;e=e.next}return!1}function Te(e){sv=e,cv=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function Ee(e){return tt(sv,e)}function et(e,t){return sv===null&&Te(e),tt(e,t)}function tt(e,t){var n=vp?t._currentValue:t._currentValue2;if(t={context:t,memoizedValue:n,next:null},cv===null){if(e===null)throw Error(r(308));cv=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else cv=cv.next=t;return n}function nt(){return{controller:new lv,data:new Map,refCount:0}}function rt(e){e.refCount--,e.refCount===0&&uv(dv,function(){e.controller.abort()})}function it(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}function at(){}function ot(e){e!==hv&&e.next===null&&(hv===null?mv=hv=e:hv=hv.next=e),_v=!0,gv||(gv=!0,pm?mm(function(){s4&6?x1(E1,P):ct()}):x1(E1,P))}function st(e,t){if(!vv&&_v){vv=!0;do for(var n=!1,r=mv;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-h1(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,dt(r,a))}else a=u4,!((a=h(r,r===c4?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==_p))&3)||g(r,a)||(n=!0,dt(r,a))}r=r.next}while(n);vv=!1}}function P(){ct()}function ct(){_v=gv=!1;var e=0;yv!==0&&em()&&(e=yv);for(var t=T1(),n=null,r=mv;r!==null;){var i=r.next,a=lt(r,t);a===0?(r.next=null,n===null?mv=i:n.next=i,i===null&&(hv=n)):(n=r,(e!==0||a&3)&&(_v=!0)),r=i}n3!==0&&n3!==5||st(e,!1),yv!==0&&(yv=0)}function lt(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-h1(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=v(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=c4,n=u4,n=h(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==_p),r=e.callbackNode,n===0||e===t&&(d4===2||d4===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&S1(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||g(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&S1(r),E(n)){case 2:case 8:n=e0;break;case 32:n=t0;break;case 268435456:n=n0;break;default:n=t0}return r=ut.bind(null,e),n=x1(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&S1(r),e.callbackPriority=2,e.callbackNode=null,2}function ut(e,t){if(n3!==0&&n3!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(od()&&e.callbackNode!==n)return null;var r=u4;return(r=h(e,e===c4?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==_p))===0?null:(ou(e,r,t),lt(e,T1()),e.callbackNode!=null&&e.callbackNode===n?ut.bind(null,e):null)}function dt(e,t){if(od())return null;ou(e,t,!0)}function ft(){if(yv===0){var e=Sv;e===0&&(e=v1,!((v1<<=1)&261888)&&(v1=256)),yv=e}return yv}function pt(){if(--xv===0&&(pv=null,bv!==null)){Cv!==null&&(Cv.status=`fulfilled`);var e=bv;bv=null,Sv=0,Cv=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function mt(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}function F(){var e=Tv.current;return e===null?c4.pooledCache:e}function ht(e,t){t===null?p(Tv,Tv.current):p(Tv,t.pool)}function I(){var e=F();return e===null?null:{parent:vp?fv._currentValue:fv._currentValue2,pool:e}}function L(e,t){if(c0(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!u0.call(t,i)||!c0(e[i],t[i]))return!1}return!0}function gt(e){return(e=e.status)===`fulfilled`||e===`rejected`}function _t(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(at,at),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,bt(e),e===void 0&&!(`reason`in t)?Error(r(600)):e;default:if(typeof t.status==`string`)t.then(at,at);else{if((e=c4)!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,bt(e),e}throw ry=t,Ev}}function vt(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ry=e,Ev):e}}function yt(){if(ry===null)throw Error(r(459));var e=ry;return ry=null,e}function bt(e){if(e===Ev||e===ty)throw Error(r(483))}function xt(e){var t=ay;return ay+=1,iy===null&&(iy=[]),_t(iy,e,t)}function St(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Ct(e,t){throw t.$$typeof===cf?Error(r(525)):(e=Object.prototype.toString.call(t),Error(r(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function wt(e){function n(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function i(t,r){if(!e)return null;for(;r!==null;)n(t,r),r=r.sibling;return null}function a(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function o(e,t){return e=_d(e,t),e.index=0,e.sibling=null,e}function s(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function c(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function u(e,t,n,r){return t=t===null||t.tag!==6?xd(n,e.mode,r):o(t,n),t.return=e,t}function d(e,t,n,r){var i=n.type;return i===df?(e=p(e,t,n.props.children,r,n.key),St(e,n),e):(t=t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===yf&&vt(i)===t.type)?o(t,n.props):yd(n.type,n.key,n.props,null,e.mode,r),St(t,n),t.return=e,t)}function f(e,t,n,r){return t=t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?Cd(n,e.mode,r):o(t,n.children||[]),t.return=e,t}function p(e,t,n,r,i){return t=t===null||t.tag!==7?bd(n,e.mode,r,i):o(t,n),t.return=e,t}function m(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=xd(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case lf:return n=yd(t.type,t.key,t.props,null,e.mode,n),St(n,t),n.return=e,n;case uf:return t=Cd(t,e.mode,n),t.return=e,t;case yf:return t=vt(t),m(e,t,n)}if(tp(t)||l(t))return t=bd(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return m(e,xt(t),n);if(t.$$typeof===K)return m(e,et(e,t),n);Ct(e,t)}return null}function h(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?u(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case lf:return n.key===i?d(e,t,n,r):null;case uf:return n.key===i?f(e,t,n,r):null;case yf:return n=vt(n),h(e,t,n,r)}if(tp(n)||l(n))return i===null?p(e,t,n,r,null):null;if(typeof n.then==`function`)return h(e,t,xt(n),r);if(n.$$typeof===K)return h(e,t,et(e,n),r);Ct(e,n)}return null}function g(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,u(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case lf:return e=e.get(r.key===null?n:r.key)||null,d(t,e,r,i);case uf:return e=e.get(r.key===null?n:r.key)||null,f(t,e,r,i);case yf:return r=vt(r),g(e,t,n,r,i)}if(tp(r)||l(r))return e=e.get(n)||null,p(t,e,r,i,null);if(typeof r.then==`function`)return g(e,t,n,xt(r),i);if(r.$$typeof===K)return g(e,t,n,et(t,r),i);Ct(t,r)}return null}function _(t,u,d,f){if(typeof d==`object`&&d&&d.type===df&&d.key===null&&d.props.ref===void 0&&(d=d.props.children),typeof d==`object`&&d){switch(d.$$typeof){case lf:e:{for(var p=d.key;u!==null;){if(u.key===p){if((p=d.type)===df){if(u.tag===7){i(t,u.sibling),f=o(u,d.props.children),St(f,d),f.return=t,t=f;break e}}else if(u.elementType===p||typeof p==`object`&&p&&p.$$typeof===yf&&vt(p)===u.type){i(t,u.sibling),f=o(u,d.props),St(f,d),f.return=t,t=f;break e}i(t,u);break}n(t,u),u=u.sibling}f=d.type===df?bd(d.props.children,t.mode,f,d.key):yd(d.type,d.key,d.props,null,t.mode,f),St(f,d),f.return=t,t=f}return c(t);case uf:e:{for(p=d.key;u!==null;){if(u.key===p){if(u.tag===4&&u.stateNode.containerInfo===d.containerInfo&&u.stateNode.implementation===d.implementation){i(t,u.sibling),f=o(u,d.children||[]),f.return=t,t=f;break e}i(t,u);break}n(t,u),u=u.sibling}f=Cd(d,t.mode,f),f.return=t,t=f}return c(t);case yf:return d=vt(d),_(t,u,d,f)}if(tp(d))return function(t,r,o,c){for(var l=null,u=null,d=r,f=r=0,p=null;d!==null&&f<o.length;f++){d.index>f?(p=d,d=null):p=d.sibling;var _=h(t,d,o[f],c);if(_===null){d===null&&(d=p);break}e&&d&&_.alternate===null&&n(t,d),r=s(_,r,f),u===null?l=_:u.sibling=_,u=_,d=p}if(f===o.length)return i(t,d),J&&ne(t,f),l;if(d===null){for(;f<o.length;f++)(d=m(t,o[f],c))!==null&&(r=s(d,r,f),u===null?l=d:u.sibling=d,u=d);return J&&ne(t,f),l}for(d=a(d);f<o.length;f++)(p=g(d,t,f,o[f],c))!==null&&(e&&(_=p.alternate)!==null&&d.delete(_.key===null?f:_.key),r=s(p,r,f),u===null?l=p:u.sibling=p,u=p);return e&&d.forEach(function(e){return n(t,e)}),J&&ne(t,f),l}(t,u,d,f);if(l(d)){if(typeof(p=l(d))!=`function`)throw Error(r(150));return d=p.call(d),function(t,o,c,l){if(c==null)throw Error(r(151));for(var u=null,d=null,f=o,p=o=0,_=null,v=c.next();f!==null&&!v.done;p++,v=c.next()){f.index>p?(_=f,f=null):_=f.sibling;var y=h(t,f,v.value,l);if(y===null){f===null&&(f=_);break}e&&f&&y.alternate===null&&n(t,f),o=s(y,o,p),d===null?u=y:d.sibling=y,d=y,f=_}if(v.done)return i(t,f),J&&ne(t,p),u;if(f===null){for(;!v.done;p++,v=c.next())(v=m(t,v.value,l))!==null&&(o=s(v,o,p),d===null?u=v:d.sibling=v,d=v);return J&&ne(t,p),u}for(f=a(f);!v.done;p++,v=c.next())(v=g(f,t,p,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&f.delete(_.key===null?p:_.key),o=s(v,o,p),d===null?u=v:d.sibling=v,d=v);return e&&f.forEach(function(e){return n(t,e)}),J&&ne(t,p),u}(t,u,d,f)}if(typeof d.then==`function`)return _(t,u,xt(d),f);if(d.$$typeof===K)return _(t,u,et(t,d),f);Ct(t,d)}return typeof d==`string`&&d!==``||typeof d==`number`||typeof d==`bigint`?(d=``+d,u!==null&&u.tag===6?(i(t,u.sibling),f=o(u,d)):(i(t,u),f=xd(d,t.mode,f)),f.return=t,t=f,c(t)):i(t,u)}return function(e,n,r,i){try{ay=0;var a=_(e,n,r,i);return iy=null,a}catch(n){if(n===Ev||n===ty)throw n;var o=t(29,n,null,e.mode);return o.lanes=i,o.return=e,o}}}function Tt(){for(var e=ly,t=uy=ly=0;t<e;){var n=cy[t];cy[t++]=null;var r=cy[t];cy[t++]=null;var i=cy[t];cy[t++]=null;var a=cy[t];if(cy[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&nn(n,i,a)}}function Et(e,t,n,r){cy[ly++]=e,cy[ly++]=t,cy[ly++]=n,cy[ly++]=r,uy|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function en(e,t,n,r){return Et(e,t,n,r),rn(e)}function tn(e,t){return Et(e,null,null,t),rn(e)}function nn(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-h1(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function rn(e){if(50<f3)throw f3=0,p3=null,Error(r(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}function an(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function on(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function sn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function cn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,s4&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=rn(e),nn(e,null,n),t}return Et(e,r,t,n),rn(e)}function ln(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,C(e,n)}}function un(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function dn(){if(fy){var e=Cv;if(e!==null)throw e}}function fn(e,t,n,r){fy=!1;var i=e.updateQueue;dy=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(u4&f)===f:(r&f)===f){f!==0&&f===Sv&&(fy=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=sf({},d,f);break e;case 2:dy=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),v4|=o,e.lanes=o,e.memoizedState=d}}function pn(e,t){if(typeof e!=`function`)throw Error(r(191,e));e.call(t)}function mn(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)pn(n[e],t)}function hn(e,t){e=g4,p(my,e),p(py,t),g4=e|t.baseLanes}function gn(){p(my,g4),p(py,py.current)}function _n(){g4=my.current,f(py),f(my)}function vn(e){var t=e.alternate;p(_y,_y.current&1),p(hy,e),gy===null&&(t===null||py.current!==null||t.memoizedState!==null)&&(gy=e)}function yn(e){p(_y,_y.current),p(hy,e),gy===null&&(gy=e)}function bn(e){e.tag===22?(p(_y,_y.current),p(hy,e),gy===null&&(gy=e)):xn()}function xn(){p(_y,_y.current),p(hy,hy.current)}function Sn(e){f(hy),gy===e&&(gy=null),f(_y)}function Cn(e,t){p(hy,hy.current),p(_y,t)}function wn(e){f(_y),f(hy),gy===e&&(gy=null)}function Tn(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||lg(n)||ug(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function En(){throw Error(r(321))}function er(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!c0(e[n],t[n]))return!1;return!0}function tr(e,t,n,r,i,a){return vy=a,Y=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,q.H=e===null||e.memoizedState===null?e2:t2,X=!1,a=n(r,i),X=!1,Sy&&(a=rr(t,n,r,i)),nr(e),a}function nr(e){q.H=Z;var t=yy!==null&&yy.next!==null;if(vy=0,by=yy=Y=null,xy=!1,wy=0,Ty=null,t)throw Error(r(300));e===null||a2||(e=e.dependencies)!==null&&we(e)&&(a2=!0)}function rr(e,t,n,i){Y=e;var a=0;do{if(Sy&&(Ty=null),wy=0,Sy=!1,25<=a)throw Error(r(301));if(a+=1,by=yy=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}q.H=n2,o=t(n,i)}while(Sy);return o}function ir(){var e=q.H,t=e.useState()[0];return t=typeof t.then==`function`?dr(t):t,e=e.useState()[0],(yy===null?null:yy.memoizedState)!==e&&(Y.flags|=1024),t}function ar(){var e=Cy!==0;return Cy=0,e}function or(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function sr(e){if(xy){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}xy=!1}vy=0,by=yy=Y=null,Sy=!1,wy=Cy=0,Ty=null}function cr(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return by===null?Y.memoizedState=by=e:by=by.next=e,by}function lr(){if(yy===null){var e=Y.alternate;e=e===null?null:e.memoizedState}else e=yy.next;var t=by===null?Y.memoizedState:by.next;if(t!==null)by=t,yy=e;else{if(e===null)throw Y.alternate===null?Error(r(467)):Error(r(310));yy=e,e={memoizedState:yy.memoizedState,baseState:yy.baseState,baseQueue:yy.baseQueue,queue:yy.queue,next:null},by===null?Y.memoizedState=by=e:by=by.next=e}return by}function ur(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function dr(e){var t=wy;return wy+=1,Ty===null&&(Ty=[]),e=_t(Ty,e,t),t=Y,(by===null?t.memoizedState:by.next)===null&&(t=t.alternate,q.H=t===null||t.memoizedState===null?e2:t2),e}function R(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return dr(e);if(e.$$typeof===wf)return;if(e.$$typeof===K)return Ee(e)}throw Error(r(438,String(e)))}function z(e){var t=null,n=Y.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=Y.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=ur(),Y.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=Sf;return t.index++,n}function fr(e,t){return typeof t==`function`?t(e):t}function pr(e){return mr(lr(),yy,e)}function mr(e,t,n){var i=e.queue;if(i===null)throw Error(r(311));i.lastRenderedReducer=n;var a=e.baseQueue,o=i.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,i.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(vy&f)===f:(u4&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Sv&&(d=!0);else if((vy&p)===p){u=u.next,p===Sv&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,Y.lanes|=p,v4|=p;f=u.action,X&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,Y.lanes|=f,v4|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!c0(o,e.memoizedState)&&(a2=!0,d&&(n=Cv)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,i.lastRenderedState=o}return a===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function hr(e){var t=lr(),n=t.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);c0(o,t.memoizedState)||(a2=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,i]}function gr(e,t,n){var i=Y,a=lr(),o=J;if(o){if(n===void 0)throw Error(r(407));n=n()}else n=t();var s=!c0((yy||a).memoizedState,n);if(s&&(a.memoizedState=n,a2=!0),a=a.queue,di(yr.bind(null,i,a,e),[e]),e=a.getSnapshot!==t||s||by!==null&&!!(by.memoizedState.tag&1),oi(e?9:8,{destroy:void 0},vr.bind(null,i,a,n,t),null),e){if(i.flags|=2048,c4===null)throw Error(r(349));o||vy&127||_r(i,t,n)}return n}function _r(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=Y.updateQueue)===null?(t=ur(),Y.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function vr(e,t,n,r){t.value=n,t.getSnapshot=r,br(t)&&xr(e)}function yr(e,t,n){return n(function(){br(t)&&xr(e)})}function br(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!c0(e,n)}catch{return!0}}function xr(e){var t=tn(e,2);t!==null&&au(t,e,2)}function Sr(e){var t=cr();if(typeof e==`function`){var n=e;if(e=n(),X){D(!0);try{n()}finally{D(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fr,lastRenderedState:e},t}function B(e,t,n,r){return e.baseState=n,mr(e,yy,typeof r==`function`?r:fr)}function Cr(e,t,n,i,a){if(aa(e))throw Error(r(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};q.T===null?o.isTransition=!1:n(!0),i(o),(n=t.pending)===null?(o.next=t.pending=o,V(t,o)):(o.next=n.next,t.pending=n.next=o)}}function V(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=q.T,o={};o.types=a===null?null:a.types,q.T=o;try{var s=n(i,r),c=q.S;c!==null&&c(o,s),wr(e,t,s)}catch(n){H(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),q.T=a}}else try{a=n(i,r),wr(e,t,a)}catch(n){H(e,t,n)}}function wr(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Tr(e,t,n)},function(n){return H(e,t,n)}):Tr(e,t,n)}function Tr(e,t,n){t.status=`fulfilled`,t.value=n,Er(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,V(e,n)))}function H(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Er(t),t=t.next;while(t!==r)}e.action=null}function Er(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ei(e,t){return t}function ti(e,t){if(J){var n=c4.formState;if(n!==null){e:{var r=Y;if(J){if(nv){var i=pg(nv,iv);if(i){nv=hg(i),r=mg(i);break e}}fe(r)}r=!1}r&&(t=n[0])}}n=cr(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ei,lastRenderedState:t},n.queue=r,n=na.bind(null,Y,r),r.dispatch=n,r=Sr(!1);var a=ia.bind(null,Y,!1,r.queue);return r=cr(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Cr.bind(null,Y,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ni(e){return ri(lr(),yy,e)}function ri(e,t,n){if(t=mr(e,t,ei)[0],e=pr(fr)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=dr(t)}catch(e){throw e===Ev?ty:e}else r=t;t=lr();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(Y.flags|=2048,oi(9,{destroy:void 0},ii.bind(null,i,n),null)),[r,a,e]}function ii(e,t){e.action=t}function ai(e){var t=lr(),n=yy;if(n!==null)return ri(t,n,e);lr(),t=t.memoizedState,n=lr();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function oi(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=Y.updateQueue)===null&&(t=ur(),Y.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function si(){return lr().memoizedState}function ci(e,t,n,r){var i=cr();Y.flags|=e,i.memoizedState=oi(1|t,{destroy:void 0},n,r===void 0?null:r)}function li(e,t,n,r){var i=lr();r=r===void 0?null:r;var a=i.memoizedState.inst;yy!==null&&r!==null&&er(r,yy.memoizedState.deps)?i.memoizedState=oi(t,a,n,r):(Y.flags|=e,i.memoizedState=oi(1|t,a,n,r))}function ui(e,t){ci(8390656,8,e,t)}function di(e,t){li(2048,8,e,t)}function fi(e){var t=lr().memoizedState;return function(e){Y.flags|=4;var t=Y.updateQueue;if(t===null)t=ur(),Y.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}({ref:t,nextImpl:e}),function(){if(s4&2)throw Error(r(440));return t.impl.apply(void 0,arguments)}}function pi(e,t){return li(4,2,e,t)}function mi(e,t){return li(4,4,e,t)}function hi(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function gi(e,t,n){n=n==null?null:n.concat([e]),li(4,4,hi.bind(null,t,e),n)}function _i(){}function vi(e,t){var n=lr();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&er(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function yi(e,t){var n=lr();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&er(t,r[1]))return r[0];if(r=e(),X){D(!0);try{e()}finally{D(!1)}}return n.memoizedState=[r,t],r}function bi(e,t,n){return n===void 0||vy&0x40000000&&!(u4&261930)?e.memoizedState=t:(e.memoizedState=n,e=ru(),Y.lanes|=e,v4|=e,n)}function xi(e,t,n,r){return c0(n,t)?n:py.current===null?!(vy&106)||vy&0x40000000&&!(u4&261930)?(a2=!0,e.memoizedState=n):(e=ru(),Y.lanes|=e,v4|=e,t):(e=bi(e,n,r),c0(e,t)||(a2=!0),e)}function Si(e,t,n,r,i){var a=Tp();wp(a!==0&&8>a?a:8);var o=q.T,s={};s.types=o===null?null:o.types,q.T=s,ia(e,!1,t,n);try{var c=i(),l=q.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?ra(e,t,mt(c,r),nu(e)):ra(e,t,r,nu(e))}catch(n){ra(e,t,{then:function(){},status:`rejected`,reason:n},nu())}finally{wp(a),o!==null&&s.types!==null&&(o.types=s.types),q.T=o}}function Ci(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:um,baseState:um,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fr,lastRenderedState:um},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fr,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function wi(){return Ee(dm)}function Ti(){return lr().memoizedState}function Ei(){return lr().memoizedState}function ea(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=nu();e=sn(n);var r=cn(t,e,n);r!==null&&(au(r,t,n),ln(r,t,n)),t={cache:nt()},e.payload=t;return}t=t.return}}function ta(e,t,n){var r=nu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},aa(e)?oa(t,n):(n=en(e,t,n,r))!==null&&(au(n,e,r),sa(n,t,r))}function na(e,t,n){ra(e,t,n,nu())}function ra(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(aa(e))oa(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,c0(s,o))return Et(e,t,i,0),c4===null&&Tt(),!1}catch{}if((n=en(e,t,i,r))!==null)return au(n,e,r),sa(n,t,r),!0}return!1}function ia(e,t,n,i){if(i={lane:2,revertLane:ft(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},aa(e)){if(t)throw Error(r(479))}else(t=en(e,n,i,2))!==null&&au(t,e,2)}function aa(e){var t=e.alternate;return e===Y||t!==null&&t===Y}function oa(e,t){Sy=xy=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function sa(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,C(e,n)}}function ca(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:sf({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}function la(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!L(n,r)||!L(i,a):!0}function ua(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&r2.enqueueReplaceState(t,t.state,null)}function da(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=sf({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function fa(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function pa(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function ma(e,t,n){return n=sn(n),n.tag=3,n.payload={element:null},n.callback=function(){fa(e,t)},n}function ha(e){return e=sn(e),e.tag=3,e}function ga(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){pa(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){pa(t,n,r),typeof i!=`function`&&(t3===null?t3=new Set([this]):t3.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function _a(e,t,n,i,a){if(n.flags|=32768,typeof i==`object`&&i&&typeof i.then==`function`){if((t=n.alternate)!==null&&Ce(t,n,a,!0),(n=hy.current)!==null){switch(n.tag){case 31:case 13:case 19:return gy===null?_u():n.alternate===null&&_4===0&&(_4=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===ny?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([i]):t.add(i),ud(e,i,a)),!1;case 22:return n.flags|=65536,i===ny?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([i]):n.add(i),ud(e,i,a)),!1}throw Error(r(435,n.tag))}return ud(e,i,a),_u(),!1}if(J)return(t=hy.current)===null?(i!==av&&(t=Error(r(423),{cause:i}),ve(N(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,i=N(i,n),a=ma(e.stateNode,i,a),un(e,a),_4!==4&&(_4=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,i!==av&&(e=Error(r(422),{cause:i}),ve(N(e,n)))),!1;var o=Error(r(520),{cause:i});if(o=N(o,n),S4===null?S4=[o]:S4.push(o),_4!==4&&(_4=2),t===null)return!0;i=N(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=ma(n.stateNode,i,e),un(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(t3===null||!t3.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=ha(a),ga(a,e,n,i),un(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}function va(e,t,n,r){t.child=e===null?sy(t,null,n,r):oy(t,e.child,n,r)}function ya(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Te(t),r=tr(e,t,n,o,a,i),s=ar(),e!==null&&!a2?(or(e,t,i),vo(e,t,i)):(J&&s&&ie(t),t.flags|=1,va(e,t,r,i),t.child)}function ba(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!gd(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,xa(e,t,a,r,i)):(e=yd(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!yo(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?L:n,n(o,r)&&e.ref===t.ref)return vo(e,t,i)}return t.flags|=1,e=_d(a,r),e.ref=t.ref,e.return=t,t.child=e}function xa(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(L(a,r)&&e.ref===t.ref){if(a2=!1,t.pendingProps=r=a,yo(e,i))e.flags&131072&&(a2=!0);else return t.lanes=e.lanes,vo(e,t,i)}}return to(e,t,n,r,i)}function Sa(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return wa(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ht(t,a===null?null:a.cachePool),a===null?gn():hn(t,a),bn(t);else return r=t.lanes=536870912,wa(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&ht(t,null),gn(),xn()):(ht(t,a.cachePool),hn(t,a),xn(),t.memoizedState=null);return va(e,t,i,n),t.child}function Ca(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function wa(e,t,n,r,i){var a=F();return a=a===null?null:{parent:vp?fv._currentValue:fv._currentValue2,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&ht(t,null),gn(),bn(t),e!==null&&Ce(e,t,r,!0),t.childLanes=i,null}function Ta(e,t){return t=lo({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Ea(e,t,n){return oy(t,e.child,null,n),e=Ta(t,t.pendingProps),e.flags|=2,Sn(t),t.memoizedState=null,e}function eo(e,t,n){var i=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(J){if(i.mode===`hidden`)return e=Ta(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ca(null,e);if(yn(t),(e=nv)?(e=wg(e,iv))!==null&&(t.memoizedState={dehydrated:e,treeContext:x0===null?null:{id:S0,overflow:C0},retryLane:536870912,hydrationErrors:null},n=Sd(e),n.return=t,t.child=n,tv=t,nv=null):e=null,e===null)throw fe(t);return t.lanes=536870912,null}return Ta(t,i)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(yn(t),a){if(t.flags&256)t.flags&=-257,t=Ea(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(r(558))}else if(a2||Ce(e,t,n,!1),a=(n&e.childLanes)!==0,a2||a){if(py.current===null){if((i=c4)!==null&&(s=w(i,n))!==0&&s!==o.retryLane)throw o.retryLane=s,tn(e,s),au(i,e,s),i2;_u()}t=Ea(e,t,n)}else e=o.treeContext,xp&&(nv=yg(s),tv=t,J=!0,rv=null,iv=!1,e!==null&&oe(t,e)),t=Ta(t,i),t.flags|=0x8001000;return t}return e=_d(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function U(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(r(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function to(e,t,n,r,i){return Te(t),n=tr(e,t,n,r,void 0,i),r=ar(),e!==null&&!a2?(or(e,t,i),vo(e,t,i)):(J&&r&&ie(t),t.flags|=1,va(e,t,n,i),t.child)}function no(e,t,n,r,i,a){return Te(t),t.updateQueue=null,n=rr(t,r,n,i),nr(e),r=ar(),e!==null&&!a2?(or(e,t,a),vo(e,t,a)):(J&&r&&ie(t),t.flags|=1,va(e,t,n,a),t.child)}function ro(e,t,n,r,i){if(Te(t),t.stateNode===null){var a=m1,o=n.contextType;typeof o==`object`&&o&&(a=Ee(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=r2,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},an(t),o=n.contextType,a.context=typeof o==`object`&&o?Ee(o):m1,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(ca(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&r2.enqueueReplaceState(a,a.state,null),fn(t,r,a,i),dn(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=da(n,s);a.props=c;var l=a.context,u=n.contextType;o=m1,typeof u==`object`&&u&&(o=Ee(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&ua(t,a,r,o),dy=!1;var f=t.memoizedState;a.state=f,fn(t,r,a,i),dn(),l=t.memoizedState,s||f!==l||dy?(typeof d==`function`&&(ca(t,n,d,r),l=t.memoizedState),(c=dy||la(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,on(e,t),o=t.memoizedProps,u=da(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=m1,typeof l==`object`&&l&&(c=Ee(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&ua(t,a,r,c),dy=!1,f=t.memoizedState,a.state=f,fn(t,r,a,i),dn();var p=t.memoizedState;o!==d||f!==p||dy||e!==null&&e.dependencies!==null&&we(e.dependencies)?(typeof s==`function`&&(ca(t,n,s,r),p=t.memoizedState),(u=dy||la(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&we(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,U(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=oy(t,e.child,null,i),t.child=oy(t,null,n,i)):va(e,t,n,i),t.memoizedState=a.state,e=t.child):e=vo(e,t,i),e}function io(e,t,n,r){return ge(),t.flags|=256,va(e,t,n,r),t.child}function ao(e){return{baseLanes:e,cachePool:I()}}function oo(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=x4),e}function so(e,t,n){var i=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(_y.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(J){if(a?vn(t):xn(),(e=nv)?(e=Tg(e,iv))!==null&&(t.memoizedState={dehydrated:e,treeContext:x0===null?null:{id:S0,overflow:C0},retryLane:536870912,hydrationErrors:null},n=Sd(e),n.return=t,t.child=n,tv=t,nv=null):e=null,e===null)throw fe(t);return t.lanes=ug(e)?32:536870912,null}return o=i.children,i=i.fallback,a?(xn(),a=t.mode,o=lo({mode:`hidden`,children:o},a),i=bd(i,a,n,null),o.return=t,i.return=t,o.sibling=i,t.child=o,i=t.child,i.memoizedState=ao(n),i.childLanes=oo(e,s,n),t.memoizedState=o2,Ca(null,i)):(vn(t),co(t,o))}var c=e.memoizedState;if(c!==null){var l=c.dehydrated;if(l!==null)return function(e,t,n,i,a,o,s,c){if(n)return t.flags&256?(vn(t),t.flags&=-257,uo(e,t,c)):t.memoizedState===null?(xn(),o=a.fallback,s=t.mode,a=lo({mode:`visible`,children:a.children},s),o=bd(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,oy(t,e.child,null,c),a=t.child,a.memoizedState=ao(c),a.childLanes=oo(e,i,c),t.memoizedState=o2,Ca(null,a)):(xn(),t.child=e.child,t.flags|=128,null);if(vn(t),ug(o))return(i=dg(o).digest)!==``&&(a=Error(r(419)),a.stack=``,a.digest=i,ve({value:a,source:null,stack:null})),uo(e,t,c);if(a2||Ce(e,t,c,!1),i=(c&e.childLanes)!==0,a2||i){if(py.current!==null)return uo(e,t,c);if((i=c4)!==null&&(a=w(i,c))!==0&&a!==s.retryLane)throw s.retryLane=a,tn(e,a),au(i,e,a),i2;return lg(o)||_u(),uo(e,t,c)}return lg(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,xp&&(nv=bg(o),tv=t,J=!0,rv=null,iv=!1,e!==null&&oe(t,e)),t=co(t,a.children),t.flags|=0x8001000,t)}(e,t,o,s,i,l,c,n)}return a?(xn(),a=i.fallback,o=t.mode,c=e.child,l=c.sibling,i=_d(c,{mode:`hidden`,children:i.children}),i.subtreeFlags=c.subtreeFlags&0x47f00000,l===null?(a=bd(a,o,n,null),a.flags|=2):a=_d(l,a),a.return=t,i.return=t,i.sibling=a,t.child=i,Ca(null,i),i=t.child,(a=e.child.memoizedState)===null?a=ao(n):((o=a.cachePool)===null?o=I():(c=vp?fv._currentValue:fv._currentValue2,o=o.parent===c?o:{parent:c,pool:c}),a={baseLanes:a.baseLanes|n,cachePool:o}),i.memoizedState=a,i.childLanes=oo(e,s,n),t.memoizedState=o2,Ca(e.child,i)):(vn(t),n=e.child,e=n.sibling,n=_d(n,{mode:`visible`,children:i.children}),n.return=t,n.sibling=null,e!==null&&((s=t.deletions)===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function co(e,t){return t=lo({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function lo(e,n){return e=t(22,e,null,n),e.lanes=0,e}function uo(e,t,n){return oy(t,e.child,null,n),e=co(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function fo(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),xe(e.return,t,n)}function po(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Tn(n)===null&&(t=e),e=e.sibling}return t}function mo(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ho(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function go(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=_y.current;if(t.flags&128)return Cn(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Cn(t,o),i===`backwards`&&e!==null?(ho(e),va(e,t,r,n),ho(e)):va(e,t,r,n),r=J?v0:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&fo(e,n,t);else if(e.tag===19)fo(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=po(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ho(t)),mo(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&Tn(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}mo(t,!0,n,null,a,r);break;case`together`:mo(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=po(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),mo(t,!1,i,n,a,r)}return t.child}function _o(e,t,n){var r=t.pendingProps;return ye(t,t.type,r.value),va(e,t,r.children,n),t.child}function vo(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),v4|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Ce(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(r(153));if(t.child!==null){for(e=t.child,n=_d(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=_d(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function yo(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&we(e))}function bo(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)a2=!0;else{if(!yo(e,n)&&!(t.flags&128))return a2=!1,function(e,t,n){switch(t.tag){case 3:ce(t,t.stateNode.containerInfo),ye(t,fv,e.memoizedState.cache),ge();break;case 27:case 5:ue(t);break;case 4:ce(t,t.stateNode.containerInfo);break;case 10:ye(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,yn(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return vn(t),t.flags|=128,null;r=Ce(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?so(e,t,n):(vn(t),(e=vo(e,t,n))===null?null:e.sibling)}vn(t);break;case 19:if(t.flags&128)return go(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Ce(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return go(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Cn(t,_y.current),r)break;return null;case 22:return t.lanes=0,Sa(e,t,n,t.pendingProps);case 24:ye(t,fv,e.memoizedState.cache)}return vo(e,t,n)}(e,t,n);a2=!!(e.flags&131072)}}else a2=!1,J&&t.flags&1048576&&re(t,v0,t.index);switch(t.lanes=0,t.tag){case 16:e:{var i=t.pendingProps;if(e=vt(t.elementType),t.type=e,typeof e==`function`)gd(e)?(i=da(e,i),t.tag=1,t=ro(null,t,e,i,n)):(t.tag=0,t=to(null,t,e,i,n));else{if(e!=null){var a=e.$$typeof;if(a===hf){t.tag=11,t=ya(null,t,e,i,n);break e}if(a===vf){t.tag=14,t=ba(null,t,e,i,n);break e}if(a===K){t.tag=10,t.type=e,t=_o(null,t,n);break e}}throw t=u(e)||e,Error(r(306,t,``))}}return t;case 0:return to(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,a=da(i,t.pendingProps),ro(e,t,i,a,n);case 3:e:{if(ce(t,t.stateNode.containerInfo),e===null)throw Error(r(387));var o=t.pendingProps;a=t.memoizedState,i=a.element,on(e,t),fn(t,o,null,n);var s=t.memoizedState;if(o=s.cache,ye(t,fv,o),o!==a.cache&&Se(t,[fv],n,!0),dn(),o=s.element,xp&&a.isDehydrated){if(a={element:o,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=io(e,t,o,n);break e}if(o!==i){i=N(Error(r(424)),t),ve(i),t=io(e,t,o,n);break e}for(xp&&(nv=vg(t.stateNode.containerInfo),tv=t,J=!0,rv=null,iv=!0),n=sy(t,null,o,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ge(),o===i){t=vo(e,t,n);break e}va(e,t,o,n)}t=t.child}return t;case 26:if(v_)return U(e,t),e===null?(n=x_(t.type,null,t.pendingProps,null))?t.memoizedState=n:J||(t.stateNode=e1(t.type,t.pendingProps,E0.current,t)):t.memoizedState=x_(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:if(a1)return ue(t),e===null&&a1&&J&&(i=t.stateNode=s1(t.type,t.pendingProps,E0.current,w0.current,!1),tv=t,iv=!0,nv=xg(t.type,i,nv)),va(e,t,t.pendingProps.children,n),U(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&J&&(g_(t.type,t.pendingProps,w0.current),(a=i=nv)&&((i=Sg(i,t.type,t.pendingProps,iv))===null?a=!1:(t.stateNode=i,tv=t,nv=_g(i),iv=!1,a=!0)),a||fe(t)),ue(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,i=o.children,pp(a,o)?i=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=tr(e,t,ir,null,null,n),vp?dm._currentValue=a:dm._currentValue2=a),U(e,t),va(e,t,i,n),t.child;case 6:return e===null&&J&&(__(t.pendingProps,w0.current),(e=n=nv)&&((n=Cg(n,t.pendingProps,iv))===null?e=!1:(t.stateNode=n,tv=t,nv=null,e=!0)),e||fe(t)),null;case 13:return so(e,t,n);case 4:return ce(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=oy(t,null,i,n):va(e,t,i,n),t.child;case 11:return ya(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,U(e,t),va(e,t,i,n),t.child;case 8:case 12:return va(e,t,t.pendingProps.children,n),t.child;case 10:return _o(e,t,n);case 9:return a=t.type._context,i=t.pendingProps.children,Te(t),a=Ee(a),i=i(a),t.flags|=1,va(e,t,i,n),t.child;case 14:return ba(e,t,t.type,t.pendingProps,n);case 15:return xa(e,t,t.type,t.pendingProps,n);case 19:return go(e,t,n);case 31:return eo(e,t,n);case 22:return Sa(e,t,n,t.pendingProps);case 24:return Te(t),i=Ee(fv),e===null?((a=F())===null&&(a=c4,o=nt(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:i,cache:a},an(t),ye(t,fv,a)):((e.lanes&n)!==0&&(on(e,t),fn(t,null,null,n),dn()),a=e.memoizedState,o=t.memoizedState,a.parent===i?(i=o.cache,ye(t,fv,i),i!==a.cache&&Se(t,[fv],n,!0)):(a={parent:i,cache:i},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ye(t,fv,i))),va(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(i=t.pendingProps).name!=null&&i.name!==`auto`?t.flags|=e===null?18882560:18874368:J&&ie(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:U(e,t),va(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(r(156,t.tag))}function xo(e){e.flags|=4}function So(e){bp&&(e.flags|=8)}function Co(e,t){if(e!==null&&e.child===t.child)return!1;if(t.flags&16)return!0;for(e=t.child;e!==null;){if(e.flags&8218||e.subtreeFlags&8218)return!0;e=e.sibling}return!1}function wo(e,t,n,r){if(yp)for(n=t.child;n!==null;){if(n.tag===5||n.tag===6)dp(e,n.stateNode);else if(!(n.tag===4||a1&&n.tag===27)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}else if(bp)for(var i=t.child;i!==null;){if(i.tag===5){var a=i.stateNode;n&&r&&(a=sg(a,i.type,i.memoizedProps)),dp(e,a)}else if(i.tag===6)a=i.stateNode,n&&r&&(a=cg(a,i.memoizedProps)),dp(e,a);else if(i.tag!==4){if(i.tag===22&&i.memoizedState!==null)(a=i.child)!==null&&(a.return=i),wo(e,i,!0,!0);else if(i.child!==null){i.child.return=i,i=i.child;continue}}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return;i=i.return}i.sibling.return=i.return,i=i.sibling}}function To(e,t,n,r){var i=!1;if(bp)for(var a=t.child;a!==null;){if(a.tag===5){var o=a.stateNode;n&&r&&(o=sg(o,a.type,a.memoizedProps)),ig(e,o)}else if(a.tag===6)o=a.stateNode,n&&r&&(o=cg(o,a.memoizedProps)),ig(e,o);else if(a.tag!==4){if(a.tag===22&&a.memoizedState!==null)(i=a.child)!==null&&(i.return=a),To(e,a,!0,!0),i=!0;else if(a.child!==null){a.child.return=a,a=a.child;continue}}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return i;a=a.return}a.sibling.return=a.return,a=a.sibling}return i}function Eo(e,t){if(bp&&Co(e,t)){e=t.stateNode;var n=e.containerInfo,r=rg();To(r,t,!1,!1),e.pendingChildren=r,xo(t),ag(n,r)}}function es(e,t,n,r){if(yp)e.memoizedProps!==r&&xo(t);else if(bp){var i=e.stateNode,a=e.memoizedProps;if((e=Co(e,t))||a!==r){var o=w0.current;(a=ng(i,n,a,r,!e,null))===i?t.stateNode=i:(So(t),fp(a,n,r,o)&&xo(t),t.stateNode=a,e&&wo(a,t,!1,!1))}else t.stateNode=i}}function ts(e,t,n,r,i){if(e.mode&32&&(n===null?nm(t,r):rm(t,n,r))){if(e.flags|=16777216,(i&335544128)===i||im(t,r)){if(am(e.stateNode,t,r))e.flags|=8192;else if(mu())e.flags|=8192;else throw ry=ny,ey}}else e.flags&=-16777217}function ns(e,t){if(n1(t)){if(e.flags|=16777216,!r1(t)){if(mu())e.flags|=8192;else throw ry=ny,ey}}else e.flags&=-16777217}function rs(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:y(),e.lanes|=t,Q|=t)}function is(e,t){if(!J)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function as(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function os(e,t,n){var i=t.pendingProps;switch(ae(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return as(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),be(fv),le(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(he(t)?xo(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,_e())),Eo(e,t),as(t),null;case 26:if(v_){var a=t.type,o=t.memoizedState;return e===null?(xo(t),o===null?(as(t),ts(t,a,null,i,n)):(as(t),ns(t,o))):o?o===e.memoizedState?(as(t),t.flags&=-16777217):(xo(t),as(t),ns(t,o)):(o=e.memoizedProps,yp?o!==i&&xo(t):es(e,t,a,i),as(t),ts(t,a,o,i,n)),null}case 27:if(a1){if(de(t),n=E0.current,a=t.type,e!==null&&t.stateNode!=null)yp?e.memoizedProps!==i&&xo(t):es(e,t,a,i);else{if(!i){if(t.stateNode===null)throw Error(r(166));return as(t),t.subtreeFlags&=-33554433,null}e=w0.current,he(t)?pe(t,e):(e=s1(a,i,n,e,!0),t.stateNode=e,xo(t))}return as(t),t.subtreeFlags&=-33554433,null}case 5:if(de(t),a=t.type,e!==null&&t.stateNode!=null)es(e,t,a,i);else{if(!i){if(t.stateNode===null)throw Error(r(166));return as(t),t.subtreeFlags&=-33554433,null}if(o=w0.current,he(t))pe(t,o),l_(t.stateNode,a,i,o)&&(t.flags|=64);else{var s=up(a,i,E0.current,o,t);So(t),wo(s,t,!1,!1),t.stateNode=s,fp(s,a,i,o)&&xo(t)}}return as(t),t.subtreeFlags&=-33554433,ts(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)n=e.memoizedProps,yp?n!==i&&xo(t):bp&&(n===i?t.stateNode=e.stateNode:(e=E0.current,n=w0.current,So(t),t.stateNode=mp(i,e,n,t)));else{if(typeof i!=`string`&&t.stateNode===null)throw Error(r(166));if(e=E0.current,n=w0.current,he(t)){if(!xp)throw Error(r(176));if(e=t.stateNode,n=t.memoizedProps,i=null,(a=tv)!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}e_(e,n,t,i)||fe(t,!0)}else So(t),t.stateNode=mp(i,e,n,t)}return as(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=he(t),n!==null){if(e===null){if(!i)throw Error(r(318));if(!xp)throw Error(r(556));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(r(557));t_(e,t)}else ge(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;as(t),e=!1}else n=_e(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Sn(t),t):(Sn(t),null);if(t.flags&128)throw Error(r(558))}return as(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=he(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(r(318));if(!xp)throw Error(r(344));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(r(317));n_(a,t)}else ge(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;as(t),a=!1}else a=_e(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Sn(t),t):(Sn(t),null)}return Sn(t),t.flags&128?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),o=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(o=i.memoizedState.cachePool.pool),o!==a&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),rs(t,t.updateQueue),as(t),null);case 4:return le(),Eo(e,t),e===null&&Cp(t.stateNode.containerInfo),t.flags|=67108864,as(t),null;case 10:return be(t.type),as(t),null;case 19:if(wn(t),(i=t.memoizedState)===null)return as(t),null;if(a=!!(t.flags&128),(o=i.rendering)===null){if(a)is(i,!1);else{if(_4!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=Tn(e))!==null){for(t.flags|=128,is(i,!1),e=o.updateQueue,t.updateQueue=e,rs(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)vd(n,e),n=n.sibling;return Cn(t,_y.current&1|2),J&&ne(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&T1()>E4&&(t.flags|=128,a=!0,is(i,!1),t.lanes=4194304)}}else{if(!a){if((e=Tn(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,rs(t,e),is(i,!0),i.tail===null&&i.tailMode!==`collapsed`&&i.tailMode!==`visible`&&!o.alternate&&!J)return as(t),null}else 2*T1()-i.renderingStartTime>E4&&n!==536870912&&(t.flags|=128,a=!0,is(i,!1),t.lanes=4194304)}i.isBackwards?(o.sibling=t.child,t.child=o):((e=i.last)===null?t.child=o:e.sibling=o,i.last=o)}if(i.tail!==null){e=i.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=T1(),e.sibling=null,o=_y.current,o=a?o&1|2:o&1,i.tailMode===`visible`||i.tailMode===`collapsed`||!n||J?Cn(t,o):(n=o,p(hy,t),p(_y,n),gy===null&&(gy=t)),J&&ne(t,i.treeForkCount),e}return as(t),null;case 22:case 23:return Sn(t),_n(),i=t.memoizedState!==null,e===null?i&&(t.flags|=8192):e.memoizedState!==null!==i&&(t.flags|=8192),i?n&536870912&&!(t.flags&128)&&(as(t),t.subtreeFlags&6&&(t.flags|=8192)):as(t),(n=t.updateQueue)!==null&&rs(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&f(Tv),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),be(fv),as(t),null;case 25:return null;case 30:return t.flags|=33554432,as(t),null}throw Error(r(156,t.tag))}function ss(e,t){switch(ae(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return be(fv),le(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return de(t),null;case 31:if(t.memoizedState!==null){if(Sn(t),t.alternate===null)throw Error(r(340));ge()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(Sn(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(r(340));ge()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return wn(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return le(),null;case 10:return be(t.type),null;case 22:case 23:return Sn(t),_n(),e!==null&&f(Tv),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return be(fv),null;default:return null}}function cs(e,t){switch(ae(t),t.tag){case 3:be(fv),le();break;case 26:case 27:case 5:de(t);break;case 4:le();break;case 31:t.memoizedState!==null&&Sn(t);break;case 13:Sn(t);break;case 19:wn(t);break;case 10:be(t.type);break;case 22:case 23:Sn(t),_n(),e!==null&&f(Tv);break;case 24:be(fv)}}function ls(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){ld(t,t.return,e)}}function us(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){ld(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){ld(t,t.return,e)}}function ds(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{mn(t,n)}catch(t){ld(e,e.return,t)}}}function fs(e,t,n){n.props=da(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){ld(e,t,n)}}function ps(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=ap(e.stateNode);break;case 30:var i=e.stateNode,a=O(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Ch(a)),r=i.ref;break;case 7:e.stateNode===null&&(e.stateNode=Th(e)),r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){ld(e,t,n)}}function ms(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){ld(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){ld(e,t,n)}else n.current=null}}function hs(){var e=s2;return s2=!1,e}function gs(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)eg(e.stateNode,t[n])}function _s(e){for(var t=e.return;t!==null&&(bs(t)&&eg(e.stateNode,t.stateNode),!ys(t));)t=t.return}function vs(e){for(var t=e.return;t!==null&&(bs(t)&&tg(e.stateNode,t.stateNode),!ys(t));)t=t.return}function ys(e){return e.tag===5||e.tag===3||(a1?e.tag===27:!1)}function bs(e){return e&&e.tag===7&&e.stateNode!==null}function xs(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{Em(r,t,n,e)}catch(t){ld(e,e.return,t)}}function Ss(e,t,n){try{eh(e.stateNode,e.type,n,t,e)}catch(t){ld(e,e.return,t)}}function Cs(e){return e.tag===5||e.tag===3||(v_?e.tag===26:!1)||(a1?e.tag===27&&d1(e.type):!1)||e.tag===4}function ws(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Cs(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(a1&&e.tag===27&&d1(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ts(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?nh(n,i,t):wm(n,i),gs(e,r),s2=!0;else if(i!==4&&(a1&&i===27&&(gs(e,r),r=null,d1(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(Ts(e,t,n,r),e=e.sibling;e!==null;)Ts(e,t,n,r),e=e.sibling}function Es(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?th(n,i,t):Cm(n,i),gs(e,r),s2=!0;else if(i!==4&&(a1&&i===27&&(gs(e,r),r=null,d1(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(Es(e,t,n,r),e=e.sibling;e!==null;)Es(e,t,n,r),e=e.sibling}function ec(e,t){if(e.tag===5||a1&&e.tag===27)gs(e,t);else if(e.tag!==4&&(e=e.child)!==null)for(ec(e,t),e=e.sibling;e!==null;)ec(e,t),e=e.sibling}function tc(e,t,n){e=e.containerInfo;try{og(e,n)}catch(e){ld(t,t.return,e)}}function nc(e){var t=e.stateNode,n=e.memoizedProps;try{c1(e.type,n,t,e)}catch(t){ld(e,e.return,t)}}function rc(e){(e.tag===30||e.subtreeFlags&33554432)&&(c2=!0)}function ic(){var e=u2;return u2=null,e}function ac(e,t,n,r,i){return d2=0,oc(e.child,t,n,r,i)}function oc(e,t,n,r,i){if(!yp)return!1;for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=hh(o);r.push(s),_h(s)&&(a=!0)}else a||_h(hh(o))&&(a=!0);c2=!0,uh(o,d2===0?t:t+`_`+d2,n),d2++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||oc(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function sc(e,t){if(yp)for(;e!==null;)e.tag===5?dh(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||sc(e.child,t),e=e.sibling}function cc(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(cc(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(r(544));var n=t.name;(t=A(t.default,t.share))!==`none`&&(ac(e,n,t,null,!1)||sc(e.child,!1))}e=e.sibling}}function lc(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=O(r,n),a=A(r.default,n.paired?r.share:r.enter);a===`none`?cc(e):ac(e,i,a,null,!1)?(cc(e),n.paired||t||iu(e,r.onEnter)):sc(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)lc(e,t),e=e.sibling;else cc(e)}function uc(e){if(l2!==null&&l2.size!==0){var t=l2;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=A(n.default,n.share);if(a!==`none`&&(ac(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,iu(e,n.onShare)):sc(e.child,!1)),t.delete(r),t.size===0)break}}}uc(e)}e=e.sibling}}}function dc(e){if(e.tag===30){var t=e.memoizedProps,n=O(t,e.stateNode),r=l2===null?void 0:l2.get(n),i=A(t.default,r===void 0?t.exit:t.share);i!==`none`&&(ac(e,n,i,null,!1)?r===void 0?iu(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,l2.delete(n),iu(e,t.onShare)):sc(e.child,!1)),l2!==null&&uc(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)dc(e),e=e.sibling;else l2!==null&&uc(e)}function fc(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=O(t,e.stateNode);t=A(t.default,t.update),e.flags&=-5,t!==`none`&&ac(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&fc(e);e=e.sibling}}function pc(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,sc(e.child,!1))}pc(e)}e=e.sibling}}function mc(e){if(e.tag===30)e.stateNode.paired=null,sc(e.child,!1),pc(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)mc(e),e=e.sibling;else pc(e)}function hc(e){for(e=e.child;e!==null;)e.tag===30?sc(e.child,!1):e.subtreeFlags&33554432&&hc(e),e=e.sibling}function gc(e,t,n,r,i,a,o){if(!yp)return!1;for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&d2<a.length){var l=a[d2],u=hh(c);(_h(l)||_h(u))&&(s=!0),!(e.flags&4)&&vh(l,u)&&(e.flags|=4),yh(l,u)&&(e.flags|=32)}else e.flags|=32;e.flags&4&&uh(c,d2===0?n:n+`_`+d2,i),s&&e.flags&4||(u2===null&&(u2=[]),u2.push(c,d2===0?r:r+`_`+d2,t.memoizedProps)),d2++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:gc(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function _c(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=O(n,r),a=A(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(gh)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;d2=0,i=gc(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||iu(e,n.onUpdate))}else e.subtreeFlags&33554432&&_c(e,t);e=e.sibling}}function vc(e,t,n){for(cp(e.containerInfo),e=(n&335544064)===n,_2=t,t=e?9270:1024;_2!==null;){if(n=_2,e){var r=n.deletions;if(r!==null)for(var i=0;i<r.length;i++)e&&dc(r[i])}if(n.alternate===null&&n.flags&2)e&&rc(n),yc(e);else{if(n.tag===22){if(r=n.alternate,n.memoizedState!==null){r!==null&&r.memoizedState===null&&e&&dc(r),yc(e);continue}if(r!==null&&r.memoizedState!==null){e&&rc(n),yc(e);continue}}r=n.child,(n.subtreeFlags&t)!==0&&r!==null?(r.return=n,_2=r):(e&&fc(n),yc(e))}}l2=null}function yc(e){for(;_2!==null;){var t=_2,n=e,i=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&i!==null){n=void 0,a=i.memoizedProps,i=i.memoizedState;var o=t.stateNode;try{var s=da(t.type,a);n=o.getSnapshotBeforeUpdate(s,i),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){ld(t,t.return,e)}}break;case 3:a&1024&&yp&&wh(t.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=O(i.memoizedProps,i.stateNode),a=t.memoizedProps,(a=A(a.default,a.update))!==`none`&&ac(i,n,a,i.memoizedState=[],!0));break;default:if(a&1024)throw Error(r(163))}if((i=t.sibling)!==null){i.return=t.return,_2=i;break}_2=t.return}}function bc(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:cl(e,n),r&4&&ls(5,n);break;case 1:if(cl(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){ld(n,n.return,e)}else{var i=da(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){ld(n,n.return,e)}}}r&64&&ds(n),r&512&&ps(n,n.return);break;case 3:if(cl(e,n),r&64&&(r=n.updateQueue)!==null){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=ap(n.child.stateNode);break;case 1:e=n.child.stateNode}try{mn(r,e)}catch(e){ld(n,n.return,e)}}break;case 27:a1&&t===null&&r&4&&nc(n);case 26:case 5:if(cl(e,n),t===null){if(r&4)xs(n);else if(r&64){e=n.type,t=n.memoizedProps,i=n.stateNode;try{a_(i,e,t,n)}catch(e){ld(n,n.return,e)}}}r&512&&ps(n,n.return);break;case 12:cl(e,n);break;case 31:cl(e,n),r&4&&el(e,n);break;case 13:cl(e,n),r&4&&tl(e,n),r&64&&(r=n.memoizedState)!==null&&(r=r.dehydrated)!==null&&(n=pd.bind(null,n),fg(r,n));break;case 22:if(!(r=n.memoizedState!==null||f2)){var a=t!==null&&t.memoizedState!==null||p2;t=f2,i=p2,f2=r,(p2=a)&&!i?(r=a1?2:0,n.subtreeFlags&8772&&(r|=1),ul(e,n,r)):cl(e,n),f2=t,p2=i}break;case 30:cl(e,n),r&512&&ps(n,n.return);break;case 7:r&512&&ps(n,n.return);default:cl(e,n)}}function xc(e,t){if(yp)for(e=e.child;e!==null;)Sc(e,t),e=e.sibling}function Sc(e,t){if(yp)switch(e.tag){case 5:case 26:try{var n=e.stateNode;t?oh(n):ch(e.stateNode,e.memoizedProps)}catch(t){ld(e,e.return,t)}Cc(e,t);break;case 6:try{var r=e.stateNode;t?sh(r):lh(r,e.memoizedProps),s2=!0}catch(t){ld(e,e.return,t)}break;case 18:try{var i=e.stateNode;t?p_(i):m_(e.stateNode)}catch(t){ld(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&xc(e,t);break;default:xc(e,t)}}function Cc(e,t){if(yp&&e.subtreeFlags&67108864)for(e=e.child;e!==null;){var n=e,r=t;if(yp)switch(n.tag){case 4:Sc(n,r);break;case 22:n.memoizedState===null&&Cc(n,r);break;default:Cc(n,r)}e=e.sibling}}function wc(e){var t=e.alternate;t!==null&&(e.alternate=null,wc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&tm(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Tc(e,t,n){for(n=n.child;n!==null;)Ec(e,t,n),n=n.sibling}function Ec(e,t,n){if(o0&&typeof o0.onCommitFiberUnmount==`function`)try{o0.onCommitFiberUnmount(a0,n)}catch{}switch(n.tag){case 26:if(v_){p2||ms(n,t),Tc(e,t,n),n.memoizedState?C_(n.memoizedState):n.stateNode&&(p2||E_(n.stateNode));break}case 27:if(a1){p2||ms(n,t),vs(n);var r=S2,i=C2;d1(n.type)&&(S2=n.stateNode,C2=!1),Tc(e,t,n),l1(n.stateNode,n.type,n.memoizedProps),S2=r,C2=i;break}case 5:p2||ms(n,t),vs(n);case 6:if(n.tag===6&&vs(n),yp){if(r=S2,i=C2,S2=null,Tc(e,t,n),S2=r,C2=i,S2!==null){if(C2)try{ih(S2,n.stateNode),s2=!0}catch(e){ld(n,t,e)}else try{rh(S2,n.stateNode),s2=!0}catch(e){ld(n,t,e)}}}else Tc(e,t,n);break;case 18:yp&&S2!==null&&(C2?f_(S2,n.stateNode):d_(S2,n.stateNode));break;case 4:yp?(r=S2,i=C2,S2=n.stateNode.containerInfo,C2=!0,Tc(e,t,n),S2=r,C2=i):(bp&&tc(n.stateNode,n,rg()),Tc(e,t,n));break;case 0:case 11:case 14:case 15:us(2,n,t),p2||us(4,n,t),Tc(e,t,n);break;case 1:p2||(ms(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&fs(n,t,r)),Tc(e,t,n);break;case 21:Tc(e,t,n);break;case 22:p2=(r=p2)||n.memoizedState!==null,Tc(e,t,n),p2=r;break;case 30:ms(n,t),Tc(e,t,n);break;case 7:p2||ms(n,t),Tc(e,t,n);break;default:Tc(e,t,n)}}function el(e,t){if(xp&&t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{s_(e)}catch(e){ld(t,t.return,e)}}}function tl(e,t){if(xp&&t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{c_(e)}catch(e){ld(t,t.return,e)}}function nl(e,t){var n=function(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new g2),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new g2),t;default:throw Error(r(435,e.tag))}}(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=md.bind(null,e,t);t.then(r,r)}})}function W(e,t,n){var i=t.deletions;if(i!==null)for(var a=0;a<i.length;a++){var o=i[a],s=e,c=t;if(yp){var l=c;e:for(;l!==null;){switch(l.tag){case 27:if(a1){if(d1(l.type)){S2=l.stateNode,C2=!1;break e}break}case 5:S2=l.stateNode,C2=!1;break e;case 3:case 4:S2=l.stateNode.containerInfo,C2=!0;break e}l=l.return}if(S2===null)throw Error(r(160));Ec(s,c,o),S2=null,C2=!1}else Ec(s,c,o);(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)rl(t,e,n),t=t.sibling}function rl(e,t,n){var i=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(i=e.updateQueue,(i=i===null?null:i.events)!==null))for(var o=0;o<i.length;o++){var s=i[o];s.ref.impl=s.nextImpl}W(t,e,n),il(e),a&4&&(us(3,e,e.return),ls(3,e),us(5,e,e.return));break;case 1:W(t,e,n),il(e),a&512&&(p2||i===null||ms(i,i.return)),a&64&&f2&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t));break;case 26:if(v_){o=w2,W(t,e,n),il(e),a&512&&(p2||i===null||ms(i,i.return)),a&4&&(n=i===null?null:i.memoizedState,a=e.memoizedState,i===null?a===null?e.stateNode===null?e.stateNode=f2?e1(e.type,e.memoizedProps,t.containerInfo,e):w_(o,e.type,e.memoizedProps,e):f2||T_(o,e.type,e.stateNode):e.stateNode=S_(o,a,e.memoizedProps):n===a?a===null&&e.stateNode!==null&&Ss(e,e.memoizedProps,i.memoizedProps):(n===null?(t=i.stateNode)===null||p2||E_(t):C_(n),a===null?f2||T_(o,e.type,e.stateNode):S_(o,a,e.memoizedProps)));break}case 27:if(a1){W(t,e,n),il(e),a&512&&(p2||i===null||ms(i,i.return)),i!==null&&a&4&&Ss(e,e.memoizedProps,i.memoizedProps);break}case 5:if(o=m2,m2=!1,W(t,e,n),m2=o,il(e),a&512&&(p2||i===null||ms(i,i.return)),yp){if(e.flags&32){t=e.stateNode;try{ah(t),s2=!0}catch(t){ld(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Ss(e,t,i===null?t:i.memoizedProps)),a&1024&&(h2=!0)}else bp&&e.alternate!==null&&(e.alternate.stateNode=e.stateNode);break;case 6:if(W(t,e,n),il(e),a&4&&yp){if(e.stateNode===null)throw Error(r(162));t=e.memoizedProps,a=i===null?t:i.memoizedProps,n=e.stateNode;try{Tm(n,a,t),s2=!0}catch(t){ld(e,e.return,t)}}break;case 3:if(s2=!1,v_?(t1(),o=w2,w2=b_(t.containerInfo),W(t,e,n),w2=o):W(t,e,n),il(e),a&4){if(yp&&xp&&i!==null&&i.memoizedState.isDehydrated)try{o_(t.containerInfo)}catch(t){ld(e,e.return,t)}if(bp){a=t.containerInfo,t=t.pendingChildren;try{og(a,t),s2=!0}catch(t){ld(e,e.return,t)}}}h2&&(h2=!1,al(e)),s2=!1;break;case 4:i=m2,m2=f2,o=hs(),v_?(s=w2,w2=b_(e.stateNode.containerInfo),W(t,e,n),il(e),w2=s):(W(t,e,n),il(e)),s2&&y2&&(b2=!0),s2=o,m2=i,a&4&&bp&&tc(e.stateNode,e,e.stateNode.pendingChildren);break;case 12:W(t,e,n),il(e);break;case 31:W(t,e,n),il(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,nl(e,t));break;case 13:W(t,e,n),il(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&($=T1()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,nl(e,t));break;case 22:o=e.memoizedState!==null,s=i!==null&&i.memoizedState!==null;var c=f2,l=p2,u=m2;f2=c||o,m2=u||o,p2=l||s,W(t,e,n),p2=l,m2=u,f2=c,il(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||i===null||s||f2||p2||(t=a1?2:0,n=s||p2,i=f2,s=p2,f2=o||f2,p2=n,ll(e,t),f2=i,p2=s),yp&&(o||!m2)&&xc(e,o)),a&4&&(t=e.updateQueue)!==null&&(a=t.retryQueue)!==null&&(t.retryQueue=null,nl(e,a));break;case 19:W(t,e,n),il(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,nl(e,t));break;case 30:a&512&&(p2||i===null||ms(i,i.return)),a=hs(),o=y2,s=(n&335544064)===n,c=e.memoizedProps,y2=s&&A(c.default,c.update)!==`none`,W(t,e,n),il(e),s&&i!==null&&s2&&(e.flags|=4),y2=o,s2=a;break;case 21:break;case 7:a&512&&(p2||i===null||ms(i,i.return)),i&&i.stateNode!==null&&Eh(e,i.stateNode);default:W(t,e,n),il(e)}}function il(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(Cs(i)){n=i;break}i=i.return}i=null;for(var a=e.return;a!==null;){if(bs(a)){var o=a.stateNode;i===null?i=[o]:i.push(o)}if(ys(a))break;a=a.return}var s=i;if(yp){if(n==null)throw Error(r(160));switch(n.tag){case 27:if(a1){var c=n.stateNode;Es(e,ws(e),c,s);break}case 5:var l=n.stateNode;n.flags&32&&(ah(l),n.flags&=-33),Es(e,ws(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Ts(e,ws(e),u,s);break;default:throw Error(r(161))}}else ec(e,s)}catch(t){ld(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function al(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;al(t),t.tag===5&&t.flags&1024&&fm(t.stateNode),e=e.sibling}}function ol(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)sl(t,e),t=t.sibling;else _c(t,!1)}function sl(e,t){var n=e.alternate;if(n===null)lc(e,!1);else switch(e.tag){case 3:if(x2=v2=!1,ic(),ol(t,e),!v2&&!b2){if((e=u2)!==null)for(var r=0;r<e.length;r+=3)fh(e[r],e[r+1],e[r+2]);ph(t.containerInfo),x2=!0}u2=null;break;case 5:ol(t,e);break;case 4:r=v2,v2=!1,ol(t,e),v2&&(b2=!0),v2=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ol(t,e):lc(e,!1));break;case 30:r=v2;var i=ic();v2=!1,ol(t,e),v2&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=O(a,o),o=O(n.memoizedProps,o);var s=A(a.default,a.update);s===`none`?n=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,d2=0,n=gc(e,n,t,o,s,a,!0),d2!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&n?(iu(e,e.memoizedProps.onUpdate),u2=i):i!==null&&(i.push.apply(i,u2),u2=i),v2=e.flags&32?!0:r;break;default:ol(t,e)}}function cl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)bc(e,t.alternate,t),t=t.sibling}function ll(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:us(4,n,n.return),ll(n,r);break;case 1:ms(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&fs(n,n.return,i),ll(n,r);break;case 27:a1&&r&2&&l1(n.stateNode,n.type,n.memoizedProps);case 5:ms(n,n.return),n.tag!==5&&n.tag!==27||vs(n),ll(n,r);break;case 6:vs(n);break;case 26:ms(n,n.return),v_&&(i=n.stateNode,n.memoizedState!==null||i===null||p2||E_(i)),ll(n,r);break;case 22:n.memoizedState===null&&ll(n,r);break;case 30:ms(n,n.return),ll(n,r);break;case 7:ms(n,n.return);default:ll(n,r)}e=e.sibling}}function ul(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:ul(i,a,n),ls(4,a);break;case 1:if(ul(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){ld(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)pn(l[i],c)}catch(e){ld(r,r.return,e)}}s&&o&64&&ds(a),ps(a,a.return);break;case 27:a1&&n&2&&nc(a);case 5:a.tag!==5&&a.tag!==27||_s(a),ul(i,a,n),s&&r===null&&o&4&&xs(a),ps(a,a.return);break;case 6:_s(a);break;case 26:v_&&(c=a.stateNode,a.memoizedState!==null||c===null||f2||T_(b_(c.ownerDocument),a.type,c)),ul(i,a,n),s&&r===null&&o&4&&xs(a),ps(a,a.return);break;case 12:ul(i,a,n);break;case 31:ul(i,a,n),s&&o&4&&el(i,a);break;case 13:ul(i,a,n),s&&o&4&&tl(i,a);break;case 22:a.memoizedState===null&&ul(i,a,n),ps(a,a.return);break;case 30:ul(i,a,n),ps(a,a.return);break;case 7:ps(a,a.return);default:ul(i,a,n)}t=t.sibling}}function dl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&rt(n))}function fl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&rt(e))}function pl(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)ml(e,t,n,r),t=t.sibling;else i&&hc(t)}function ml(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&mc(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:pl(e,t,n,r),a&2048&&ls(9,t);break;case 1:pl(e,t,n,r);break;case 3:pl(e,t,n,r),i&&yp&&x2&&mh(e.containerInfo),a&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&rt(e)));break;case 12:if(a&2048){pl(e,t,n,r),e=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){ld(t,t.return,e)}}else pl(e,t,n,r);break;case 31:case 13:pl(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&mc(t),o._visibility&2?pl(e,t,n,r):(o._visibility|=2,hl(e,t,n,r,!!(t.subtreeFlags&10256)))):(i&&s!==null&&s.memoizedState===null&&mc(s),o._visibility&2?pl(e,t,n,r):gl(e,t)),a&2048&&dl(s,t);break;case 24:pl(e,t,n,r),a&2048&&fl(t.alternate,t);break;case 30:i&&(i=t.alternate)!==null&&(sc(i.child,!0),sc(t.child,!0)),pl(e,t,n,r);break;default:pl(e,t,n,r)}}function hl(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256),t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:hl(a,o,s,c,i),ls(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,hl(a,o,s,c,i)):u._visibility&2?hl(a,o,s,c,i):gl(a,o),i&&l&2048&&dl(o.alternate,o);break;case 24:hl(a,o,s,c,i),i&&l&2048&&fl(o.alternate,o);break;default:hl(a,o,s,c,i)}t=t.sibling}}function gl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:gl(n,r),i&2048&&dl(r.alternate,r);break;case 24:gl(n,r),i&2048&&fl(r.alternate,r);break;default:gl(n,r)}t=t.sibling}}function _l(e,t,n){if(e.subtreeFlags&T2)for(e=e.child;e!==null;)vl(e,t,n),e=e.sibling}function vl(e,t,n){switch(e.tag){case 26:if(_l(e,t,n),e.flags&T2){if(e.memoizedState!==null)i1(n,w2,e.memoizedState,e.memoizedProps);else{var r=e.stateNode,i=e.type;e=e.memoizedProps,((t&335544128)===t||im(i,e))&&sm(n,r,i,e)}}break;case 5:_l(e,t,n),e.flags&T2&&(r=e.stateNode,i=e.type,e=e.memoizedProps,((t&335544128)===t||im(i,e))&&sm(n,r,i,e));break;case 3:case 4:v_?(r=w2,w2=b_(e.stateNode.containerInfo),_l(e,t,n),w2=r):_l(e,t,n);break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=T2,T2=16777216,_l(e,t,n),T2=r):_l(e,t,n));break;case 30:(e.flags&T2)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`&&(i=e.stateNode,i.paired=null,l2===null&&(l2=new Map),l2.set(r,i)),_l(e,t,n);break;default:_l(e,t,n)}}function yl(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function bl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];_2=r,Cl(r,e)}yl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xl(e),e=e.sibling}function xl(e){switch(e.tag){case 0:case 11:case 15:bl(e),e.flags&2048&&us(9,e,e.return);break;case 3:case 12:bl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Sl(e)):bl(e);break;default:bl(e)}}function Sl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];_2=r,Cl(r,e)}yl(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:us(8,t,t.return),Sl(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,Sl(t));break;default:Sl(t)}e=e.sibling}}function Cl(e,t){for(;_2!==null;){var n=_2;switch(n.tag){case 0:case 11:case 15:us(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:rt(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,_2=r;else for(n=e;_2!==null;){r=_2;var i=r.sibling,a=r.return;if(wc(r),r===n){_2=null;break}if(i!==null){i.return=a,_2=i;break}_2=a}}}function wl(e){var t=Sp(e);if(t!=null){if(typeof t.memoizedProps[`data-testname`]!=`string`)throw Error(r(364));return t}if((e=gm(e))===null)throw Error(r(362));return e.stateNode.current}function Tl(e,t){var n=e.tag;switch(t.$$typeof){case e4:if(e.type===t.value)return!0;break;case t4:e:{for(t=t.value,e=[e,0],n=0;n<e.length;){var i=e[n++],a=i.tag,o=e[n++],s=t[o];if(a!==5&&a!==26&&a!==27||!ym(i)){for(;s!=null&&Tl(i,s);)o++,s=t[o];if(o===t.length){t=!0;break e}for(i=i.child;i!==null;)e.push(i,o),i=i.sibling}}t=!1}return t;case n4:if((n===5||n===26||n===27)&&bm(e.stateNode,t.value))return!0;break;case i4:if((n===5||n===6||n===26||n===27)&&(e=vm(e))!==null&&0<=e.indexOf(t.value))return!0;break;case r4:if((n===5||n===26||n===27)&&typeof(e=e.memoizedProps[`data-testname`])==`string`&&e.toLowerCase()===t.value.toLowerCase())return!0;break;default:throw Error(r(365))}return!1}function El(e){switch(e.$$typeof){case e4:return`<`+(u(e.value)||`Unknown`)+`>`;case t4:return`:has(`+(El(e)||``)+`)`;case n4:return`[role="`+e.value+`"]`;case i4:return`"`+e.value+`"`;case r4:return`[data-testname="`+e.value+`"]`;default:throw Error(r(365))}}function eu(e,t){var n=[];e=[e,0];for(var r=0;r<e.length;){var i=e[r++],a=i.tag,o=e[r++],s=t[o];if(a!==5&&a!==26&&a!==27||!ym(i)){for(;s!=null&&Tl(i,s);)o++,s=t[o];if(o===t.length)n.push(i);else for(i=i.child;i!==null;)e.push(i,o),i=i.sibling}}return n}function tu(e,t){if(!hm)throw Error(r(363));e=wl(e),e=eu(e,t),t=[],e=Array.from(e);for(var n=0;n<e.length;){var i=e[n++],a=i.tag;if(a===5||a===26||a===27)ym(i)||t.push(i.stateNode);else for(i=i.child;i!==null;)e.push(i),i=i.sibling}return t}function nu(){return s4&2&&u4!==0?u4&-u4:q.T===null?Ep():ft()}function ru(){if(x4===0){if(!(u4&536870912)||J){var e=y1;!((y1<<=1)&3932160)&&(y1=262144),x4=e}else x4=536870912}return(e=hy.current)!==null&&(e.flags|=32),x4}function iu(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Ch(O(e.memoizedProps,n))),u3===null&&(u3=[]),u3.push(t.bind(null,r))}}function au(e,t,n){(e===c4&&(d4===2||d4===9)||e.cancelPendingCommit!==null)&&(fu(e,0),lu(e,u4,x4,!1)),x(e,n),s4&2&&e===c4||(e===c4&&(!(s4&2)&&(y4|=n),_4===4&&lu(e,u4,x4,!1)),ot(e))}function ou(e,t,n){if(s4&6)throw Error(r(327));var i=!n&&!(t&127)&&(t&e.expiredLanes)===0||g(e,t),a=i?function(e,t){var n=s4;s4|=2;var i=hu(),a=gu();c4!==e||u4!==t?(e3=null,E4=T1()+500,fu(e,t)):m4=g(e,t);e:do try{if(d4!==0&&l4!==null){t=l4;var o=f4;t:switch(d4){case 1:d4=0,f4=null,Cu(e,t,o,1);break;case 2:case 9:if(gt(o)){d4=0,f4=null,Su(t);break}t=function(){d4!==2&&d4!==9||c4!==e||(d4=7),ot(e)},o.then(t,t);break e;case 3:d4=7;break e;case 4:d4=5;break e;case 7:gt(o)?(d4=0,f4=null,Su(t)):(d4=0,f4=null,Cu(e,t,o,7));break;case 5:var s=null;switch(l4.tag){case 26:s=l4.memoizedState;case 5:case 27:var c=l4,l=c.type,u=c.pendingProps;if(s?r1(s):am(c.stateNode,l,u)){d4=0,f4=null;var d=c.sibling;if(d!==null)l4=d;else{var f=c.return;f===null?l4=null:(l4=f,wu(f))}break t}}d4=0,f4=null,Cu(e,t,o,5);break;case 6:d4=0,f4=null,Cu(e,t,o,6);break;case 8:du(),_4=6;break e;default:throw Error(r(462))}}bu();break}catch(t){pu(e,t)}while(1);return cv=sv=null,q.H=i,q.A=a,s4=n,l4===null?(c4=null,u4=0,Tt(),_4):0}(e,t):vu(e,t,!0),o=i;do{if(a===0){m4&&!i&&lu(e,t,0,!1);break}if(n=e.current.alternate,o&&!cu(n))a=vu(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=S4;var l=xp&&c.current.memoizedState.isDehydrated;if(l&&(fu(c,s).flags|=256),(s=vu(c,s,!1))!==2&&s!==6){if(h4&&!l){c.errorRecoveryDisabledLanes|=o,y4|=o,a=4;break e}o=C4,C4=a,o!==null&&(C4===null?C4=o:C4.push.apply(C4,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){fu(e,0),lu(e,t,0,!0);break}e:{switch(i=e,o=a){case 0:case 1:throw Error(r(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:lu(i,t,x4,!p4);break e;case 2:C4=null;break;case 3:case 5:break;default:throw Error(r(329))}if((t&62914560)===t&&(a=$+300-T1(),10<a)){if(lu(i,t,x4,!p4),h(i,0,!0)!==0)break e;a3=t,i.timeoutHandle=hp(su.bind(null,i,n,C4,e3,w4,t,x4,y4,Q,p4,o,`Throttled`,-0,0),a);break e}su(i,n,C4,e3,w4,t,x4,y4,Q,p4,o,null,-0,0)}break}}while(1);ot(e)}function su(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=_p;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d=om(),l2=null,vl(t,a,d),h&&cm(d,e.containerInfo),m=(a&62914560)===a?$-T1():(a&4194048)===a?T4-T1():0,(m=lm(d,m))!==null)?(a3=a,e.cancelPendingCommit=m(Eu.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),lu(e,a,o,!l)):Eu(e,t,a,n,r,i,o,s,c,l,u,d)}function cu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!c0(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function lu(e,t,n,r){t=_(e,t),t&=~b4,t&=~y4,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-h1(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&S(e,n,t)}function uu(){return s4&6?!0:(st(0,!1),!1)}function du(){if(l4!==null){if(d4===0)var e=l4.return;else e=l4,cv=sv=null,sr(e),iy=null,ay=0,e=l4;for(;e!==null;)cs(e.alternate,e),e=e.return;l4=null}}function fu(e,t){var n=e.timeoutHandle;return n!==_p&&(e.timeoutHandle=_p,gp(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),a3=0,du(),c4=e,l4=n=_d(e.current,null),u4=t,d4=0,f4=null,p4=!1,m4=g(e,t),h4=!1,Q=x4=b4=y4=v4=_4=0,C4=S4=null,w4=!1,g4=_(e,t),Tt(),n}function pu(e,t){Y=null,q.H=Z,t===Ev||t===ty?(t=yt(),d4=3):t===ey?(t=yt(),d4=4):d4=t===i2?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,f4=t,l4===null&&(_4=1,fa(e,N(t,e.current)))}function mu(){var e=hy.current;return e===null?!0:(u4&4194048)===u4?gy===null:(u4&62914560)===u4||u4&536870912?e===gy:!1}function hu(){var e=q.H;return q.H=Z,e===null?Z:e}function gu(){var e=q.A;return q.A=E2,e}function _u(){_4=4,p4||(u4&4194048)!==u4&&hy.current!==null||(m4=!0),!(v4&0x7ffffff)&&!(y4&0x7ffffff)||c4===null||lu(c4,u4,x4,!1)}function vu(e,t,n){var r=s4;s4|=2;var i=hu(),a=gu();(c4!==e||u4!==t)&&(e3=null,fu(e,t)),t=!1;var o=_4;e:do try{if(d4!==0&&l4!==null){var s=l4,c=f4;switch(d4){case 8:du(),o=6;break e;case 3:case 2:case 9:case 6:hy.current===null&&(t=!0);var l=d4;if(d4=0,f4=null,Cu(e,s,c,l),n&&m4){o=0;break e}break;default:l=d4,d4=0,f4=null,Cu(e,s,c,l)}}yu(),o=_4;break}catch(t){pu(e,t)}while(1);return t&&e.shellSuspendCounter++,cv=sv=null,s4=r,q.H=i,q.A=a,l4===null&&(c4=null,u4=0,Tt()),o}function yu(){for(;l4!==null;)xu(l4)}function bu(){for(;l4!==null&&!C1();)xu(l4)}function xu(e){var t=bo(e.alternate,e,g4);e.memoizedProps=e.pendingProps,t===null?wu(e):l4=t}function Su(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=no(n,t,t.pendingProps,t.type,void 0,u4);break;case 11:t=no(n,t,t.pendingProps,t.type.render,t.ref,u4);break;case 5:sr(t);var r=t;xp&&r===tv&&(J?(me(r),r.tag===5&&r.stateNode!=null&&(nv=r.stateNode)):(me(r),J=!0));default:cs(n,t),t=l4=vd(t,g4),t=bo(n,t,g4)}e.memoizedProps=e.pendingProps,t===null?wu(e):l4=t}function Cu(e,t,n,r){cv=sv=null,sr(t),iy=null,ay=0;var i=t.return;try{if(_a(e,i,t,n,u4)){_4=1,fa(e,N(n,e.current)),l4=null;return}}catch(t){if(i!==null)throw l4=i,t;_4=1,fa(e,N(n,e.current)),l4=null;return}t.flags&32768?(J||r===1?e=!0:m4||u4&536870912?e=!1:(p4=e=!0,(r===2||r===9||r===3||r===6)&&(r=hy.current)!==null&&r.tag===13&&(r.flags|=16384)),Tu(t,e)):wu(t)}function wu(e){var t=e;do{if(t.flags&32768){Tu(t,p4);return}e=t.return;var n=os(t.alternate,t,g4);if(n!==null){l4=n;return}if((t=t.sibling)!==null){l4=t;return}l4=t=e}while(t!==null);_4===0&&(_4=5)}function Tu(e,t){do{var n=ss(e.alternate,e);if(n!==null){n.flags&=32767,l4=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){l4=e;return}l4=e=n}while(e!==null);_4=6,l4=null}function Eu(e,t,n,i,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do od();while(n3!==0);if(s4&6)throw Error(r(327));if(t!==null){if(t===e.current)throw Error(r(177));e===c4&&(l4=c4=null,u4=0),i3=t,r3=e,a3=n,s3=a,c3=i,function(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(o3=s,s|=uy,function(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-h1(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&S(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}(e,n,s,r,i,a),u3=null,(n&335544064)===n?(d3=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(d3=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return x1(e,t)}(t0,function(){return sd(),null})):(e.callbackNode=null,e.callbackPriority=0),c2=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=q.T,q.T=null,i=Tp(),wp(2),a=s4,s4|=4;try{vc(e,t,n)}finally{s4=a,wp(i),q.T=r}}n3=1,c2?l3=bh(o,e.containerInfo,d3,nd,rd,td,id,sd,ed,null,null):(nd(),rd(),id())}(e,t,n,s,c,l,f)}}function ed(e){n3!==0&&(0,r3.onRecoverableError)(e,{componentStack:null})}function td(){n3===3&&(n3=0,sl(i3,r3),n3=4)}function nd(){if(n3===1){n3=0;var e=r3,t=i3,n=a3,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=q.T,q.T=null;var i=Tp();wp(2);var a=s4;s4|=4;try{y2=b2=!1,rl(t,e,n),lp(e.containerInfo)}finally{s4=a,wp(i),q.T=r}}e.current=t,n3=2}}function rd(){if(n3===2){n3=0;var e=r3,t=i3,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=q.T,q.T=null;var r=Tp();wp(2);var i=s4;s4|=4;try{bc(e,t.alternate,t)}finally{s4=i,wp(r),q.T=n}}n3=3}}function id(){if(n3===4||n3===3){n3=0;var e=l3;l3=null,w1();var t=r3,n=i3,r=a3,i=c3,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?n3=5:(n3=0,i3=r3=null,ad(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(t3=null),E(r),n=n.stateNode,o0&&typeof o0.onCommitFiberRoot==`function`)try{o0.onCommitFiberRoot(a0,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=q.T,a=Tp(),wp(2),q.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{q.T=n,wp(a)}}if(i=u3,o=d3,d3=null,i!==null&&(u3=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&Sh(e,n);a3&3&&od(),ot(t),a=t.pendingLanes,r&261930&&a&42?t===p3?f3++:(f3=0,p3=t):(f3=0,p3=null),xp&&u_(),st(0,!1)}}function ad(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,rt(t))}function od(){return l3!==null&&(xh(l3),l3=null),nd(),rd(),id(),sd()}function sd(){if(n3!==5)return!1;var e=r3,t=o3;o3=0;var n=E(a3),i=32>n?32:n;n=q.T;var a=Tp();try{wp(i),q.T=null,i=s3,s3=null;var o=r3,s=a3;if(n3=0,i3=r3=null,a3=0,s4&6)throw Error(r(331));var c=s4;if(s4|=4,xl(o.current),ml(o,o.current,s,i),s4=c,st(0,!1),o0&&typeof o0.onPostCommitFiberRoot==`function`)try{o0.onPostCommitFiberRoot(a0,o)}catch{}return!0}finally{wp(a),q.T=n,ad(e,t)}}function cd(e,t,n){t=N(n,t),t=ma(e.stateNode,t,2),(e=cn(e,t,2))!==null&&(x(e,2),ot(e))}function ld(e,t,n){if(e.tag===3)cd(e,e,n);else for(;t!==null;){if(t.tag===3){cd(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(t3===null||!t3.has(r))){e=N(n,e),n=ha(2),(r=cn(t,n,2))!==null&&(ga(n,r,t,e),x(r,2),ot(r));break}}t=t.return}}function ud(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new o4;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(h4=!0,i.add(n),e=dd.bind(null,e,t,n),t.then(e,e))}function dd(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,c4===e&&(u4&n)===n&&((_4===4||_4===3&&(u4&62914560)===u4&&300>T1()-$)&&!(s4&2)?fu(e,0):b4|=n,Q===u4&&(Q=0)),ot(e)}function fd(e,t){t===0&&(t=y()),(e=tn(e,t))!==null&&(x(e,t),ot(e))}function pd(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),fd(e,n)}function md(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(r(314))}i!==null&&i.delete(t),fd(e,n)}function hd(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gd(e){return!(!(e=e.prototype)||!e.isReactComponent)}function _d(e,n){var r=e.alternate;return r===null?(r=t(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&0x47f00000,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function vd(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function yd(e,n,i,a,o,s){var c=0;if(typeof(a=e)==`function`)gd(a)&&(c=1);else if(typeof a==`string`)c=v_&&a1?y_(e,i,w0.current)?26:u1(e)?27:5:v_?y_(e,i,w0.current)?26:5:a1&&u1(e)?27:5;else e:switch(a){case bf:return e=t(31,i,n,o),e.elementType=bf,e.lanes=s,e;case df:return bd(i.children,o,s,n);case ff:c=8,o|=24;break;case pf:return e=t(12,i,n,o|2),e.elementType=pf,e.lanes=s,e;case gf:return e=t(13,i,n,o),e.elementType=gf,e.lanes=s,e;case _f:return e=t(19,i,n,o),e.elementType=_f,e.lanes=s,e;case xf:case Cf:return e=o|32,e=t(30,i,n,e),e.elementType=Cf,e.lanes=s,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a==`object`&&a)switch(a.$$typeof){case K:c=10;break e;case mf:c=9;break e;case hf:c=11;break e;case vf:c=14;break e;case yf:c=16,a=null;break e}c=29,i=Error(r(130,e===null?`null`:typeof e,``)),a=null}return n=t(c,i,n,o),n.elementType=e,n.type=a,n.lanes=s,n}function bd(e,n,r,i){return e=t(7,e,i,n),e.lanes=r,e}function xd(e,n,r){return e=t(6,e,null,n),e.lanes=r,e}function Sd(e){var n=t(18,null,null,0);return n.stateNode=e,n}function Cd(e,n,r){return n=t(4,e.children===null?[]:e.children,e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function wd(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=_p,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=b(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=b(0),this.hiddenUpdates=b(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function Td(e,n,r,i,a,o,s,c,l,u,d,f){return e=new wd(e,n,r,s,l,u,d,f,c),n=1,o===!0&&(n|=24),o=t(3,null,null,n),e.current=o,o.stateNode=e,n=nt(),n.refCount++,e.pooledCache=n,n.refCount++,o.memoizedState={element:i,isDehydrated:r,cache:n},an(o),e}function Ed(e){return e?e=m1:m1}function ef(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(r(188)):(e=Object.keys(e).join(`,`),Error(r(268,e)));return e=o(t),(e=e===null?null:s(e))===null?null:ap(e.stateNode)}function tf(e,t,n,r,i,a){i=Ed(i),r.context===null?r.context=i:r.pendingContext=i,r=sn(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=cn(e,r,t))!==null&&(au(n,e,t),ln(n,e,t))}function nf(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function rf(e,t){nf(e,t),(e=e.alternate)&&nf(e,t)}var G={},af=se.default,of=o1.default,sf=Object.assign,cf=Symbol.for(`react.element`),lf=Symbol.for(`react.transitional.element`),uf=Symbol.for(`react.portal`),df=Symbol.for(`react.fragment`),ff=Symbol.for(`react.strict_mode`),pf=Symbol.for(`react.profiler`),mf=Symbol.for(`react.consumer`),K=Symbol.for(`react.context`),hf=Symbol.for(`react.forward_ref`),gf=Symbol.for(`react.suspense`),_f=Symbol.for(`react.suspense_list`),vf=Symbol.for(`react.memo`),yf=Symbol.for(`react.lazy`),bf=Symbol.for(`react.activity`),xf=Symbol.for(`react.legacy_hidden`),Sf=Symbol.for(`react.memo_cache_sentinel`),Cf=Symbol.for(`react.view_transition`),wf=Symbol.for(`react.recoverable`),Tf=Symbol.iterator,Ef=Symbol.for(`react.optimistic_key`),ep=Symbol.for(`react.client.reference`),tp=Array.isArray,q=af.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,np=e.rendererVersion,rp=e.rendererPackageName,ip=e.extraDevToolsConfig,ap=e.getPublicInstance,op=e.getRootHostContext,sp=e.getChildHostContext,cp=e.prepareForCommit,lp=e.resetAfterCommit,up=e.createInstance;e.cloneMutableInstance;var dp=e.appendInitialChild,fp=e.finalizeInitialChildren,pp=e.shouldSetTextContent,mp=e.createTextInstance;e.cloneMutableTextInstance;var hp=e.scheduleTimeout,gp=e.cancelTimeout,_p=e.noTimeout,vp=e.isPrimaryRenderer;e.warnsIfNotActing;var yp=e.supportsMutation,bp=e.supportsPersistence,xp=e.supportsHydration,Sp=e.getInstanceFromNode;e.beforeActiveInstanceBlur;var Cp=e.preparePortalMount;e.prepareScopeUpdate,e.getInstanceFromScope;var wp=e.setCurrentUpdatePriority,Tp=e.getCurrentUpdatePriority,Ep=e.resolveUpdatePriority;e.trackSchedulerEvent,e.resolveEventType,e.resolveEventTimeStamp;var em=e.shouldAttemptEagerTransition,tm=e.detachDeletedInstance;e.requestPostPaintCallback;var nm=e.maySuspendCommit,rm=e.maySuspendCommitOnUpdate,im=e.maySuspendCommitInSyncRender,am=e.preloadInstance,om=e.startSuspendingCommit,sm=e.suspendInstance,cm=e.suspendOnActiveViewTransition,lm=e.waitForCommitToBeReady;e.getSuspendedCommitReason;var um=e.NotPendingTransition,dm=e.HostTransitionContext,fm=e.resetFormInstance;e.bindToConsole;var pm=e.supportsMicrotasks,mm=e.scheduleMicrotask,hm=e.supportsTestSelectors,gm=e.findFiberRoot,_m=e.getBoundingRect,vm=e.getTextContent,ym=e.isHiddenSubtree,bm=e.matchAccessibilityRole,xm=e.setFocusIfFocusable,Sm=e.setupIntersectionObserver,Cm=e.appendChild,wm=e.appendChildToContainer,Tm=e.commitTextUpdate,Em=e.commitMount,eh=e.commitUpdate,th=e.insertBefore,nh=e.insertInContainerBefore,rh=e.removeChild,ih=e.removeChildFromContainer,ah=e.resetTextContent,oh=e.hideInstance,sh=e.hideTextInstance,ch=e.unhideInstance,lh=e.unhideTextInstance,uh=e.applyViewTransitionName,dh=e.restoreViewTransitionName,fh=e.cancelViewTransitionName,ph=e.cancelRootViewTransitionName,mh=e.restoreRootViewTransitionName;e.cloneRootViewTransitionContainer,e.removeRootViewTransitionClone;var hh=e.measureInstance,gh=e.measureClonedInstance,_h=e.wasInstanceInViewport,vh=e.hasInstanceChanged,yh=e.hasInstanceAffectedParent,bh=e.startViewTransition;e.startGestureTransition;var xh=e.stopViewTransition,Sh=e.addViewTransitionFinishedListener;e.getCurrentGestureOffset;var Ch=e.createViewTransitionInstance,wh=e.clearContainer,Th=e.createFragmentInstance,Eh=e.updateFragmentInstanceFiber,eg=e.commitNewChildToFragmentInstance,tg=e.deleteChildFromFragmentInstance,ng=e.cloneInstance,rg=e.createContainerChildSet,ig=e.appendChildToContainerChildSet,ag=e.finalizeContainerChildren,og=e.replaceContainerChildren,sg=e.cloneHiddenInstance,cg=e.cloneHiddenTextInstance,lg=e.isSuspenseInstancePending,ug=e.isSuspenseInstanceFallback,dg=e.getSuspenseInstanceFallbackErrorDetails,fg=e.registerSuspenseInstanceRetry,pg=e.canHydrateFormStateMarker,mg=e.isFormStateMarkerMatching,hg=e.getNextHydratableSibling,gg=e.getNextHydratableSiblingAfterSingleton,_g=e.getFirstHydratableChild,vg=e.getFirstHydratableChildWithinContainer,yg=e.getFirstHydratableChildWithinActivityInstance,bg=e.getFirstHydratableChildWithinSuspenseInstance,xg=e.getFirstHydratableChildWithinSingleton,Sg=e.canHydrateInstance,Cg=e.canHydrateTextInstance,wg=e.canHydrateActivityInstance,Tg=e.canHydrateSuspenseInstance,Eg=e.hydrateInstance,e_=e.hydrateTextInstance,t_=e.hydrateActivityInstance,n_=e.hydrateSuspenseInstance,r_=e.getNextHydratableInstanceAfterActivityInstance,i_=e.getNextHydratableInstanceAfterSuspenseInstance,a_=e.commitHydratedInstance,o_=e.commitHydratedContainer,s_=e.commitHydratedActivityInstance,c_=e.commitHydratedSuspenseInstance,l_=e.finalizeHydratedChildren,u_=e.flushHydrationEvents;e.clearActivityBoundary;var d_=e.clearSuspenseBoundary;e.clearActivityBoundaryFromContainer;var f_=e.clearSuspenseBoundaryFromContainer,p_=e.hideDehydratedBoundary,m_=e.unhideDehydratedBoundary,h_=e.shouldDeleteUnhydratedTailInstances;e.diffHydratedPropsForDevWarnings,e.diffHydratedTextForDevWarnings,e.describeHydratableInstanceForDevWarnings;var g_=e.validateHydratableInstance,__=e.validateHydratableTextInstance,v_=e.supportsResources,y_=e.isHostHoistableType,b_=e.getHoistableRoot,x_=e.getResource,S_=e.acquireResource,C_=e.releaseResource,w_=e.hydrateHoistable,T_=e.mountHoistable,E_=e.unmountHoistable,e1=e.createHoistableInstance,t1=e.prepareToCommitHoistables,n1=e.mayResourceSuspendCommit,r1=e.preloadResource,i1=e.suspendResource,a1=e.supportsSingletons,s1=e.resolveSingletonInstance,c1=e.acquireSingletonInstance,l1=e.releaseSingletonInstance,u1=e.isHostSingletonType,d1=e.isSingletonScope,f1=[],p1=-1,m1={},h1=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(g1(e)/_1|0)|0},g1=Math.log,_1=Math.LN2,v1=256,y1=262144,b1=4194304,x1=of.unstable_scheduleCallback,S1=of.unstable_cancelCallback,C1=of.unstable_shouldYield,w1=of.unstable_requestPaint,T1=of.unstable_now,E1=of.unstable_ImmediatePriority,e0=of.unstable_UserBlockingPriority,t0=of.unstable_NormalPriority,n0=of.unstable_IdlePriority,r0=of.log,i0=of.unstable_setDisableYieldValue,a0=null,o0=null,s0=0,c0=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t},l0=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},u0=Object.prototype.hasOwnProperty,d0,f0,p0=!1,m0=new WeakMap,h0=[],g0=0,_0=null,v0=0,y0=[],b0=0,x0=null,S0=1,C0=``,w0=d(null),T0=d(null),E0=d(null),ev=d(null),tv=null,nv=null,J=!1,rv=null,iv=!1,av=Error(r(519)),ov=d(null),sv=null,cv=null,lv=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},uv=of.unstable_scheduleCallback,dv=of.unstable_NormalPriority,fv={$$typeof:K,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0},pv=null,mv=null,hv=null,gv=!1,_v=!1,vv=!1,yv=0,bv=null,xv=0,Sv=0,Cv=null,wv=q.S;q.S=function(e,t){if(T4=T1(),typeof t==`object`&&t&&typeof t.then==`function`&&function(e,t){if(bv===null){var n=bv=[];xv=0,Sv=ft(),Cv={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return xv++,t.then(pt,pt),t}(e,t),pv!==null)for(var n=mv;n!==null;)it(n,pv),n=n.next;if((n=e.types)!=null){for(var r=mv;r!==null;)it(r,n),r=r.next;if(Sv!==0){(r=pv)===null&&(r=pv=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}wv!==null&&wv(e,t)};var Tv=d(null),Ev=Error(r(460)),ey=Error(r(474)),ty=Error(r(542)),ny={then:function(){}},ry=null,iy=null,ay=0,oy=wt(!0),sy=wt(!1),cy=[],ly=0,uy=0,dy=!1,fy=!1,py=d(null),my=d(0),hy=d(null),gy=null,_y=d(0),vy=0,Y=null,yy=null,by=null,xy=!1,Sy=!1,X=!1,Cy=0,wy=0,Ty=null,Ey=0,Z={readContext:Ee,use:R,useCallback:En,useContext:En,useEffect:En,useImperativeHandle:En,useLayoutEffect:En,useInsertionEffect:En,useMemo:En,useReducer:En,useRef:En,useState:En,useDebugValue:En,useDeferredValue:En,useTransition:En,useSyncExternalStore:En,useId:En,useHostTransitionStatus:En,useFormState:En,useActionState:En,useOptimistic:En,useMemoCache:En,useCacheRefresh:En,useEffectEvent:En},e2={readContext:Ee,use:R,useCallback:function(e,t){return cr().memoizedState=[e,t===void 0?null:t],e},useContext:Ee,useEffect:ui,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ci(4194308,4,hi.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ci(4194308,4,e,t)},useInsertionEffect:function(e,t){ci(4,2,e,t)},useMemo:function(e,t){var n=cr();t=t===void 0?null:t;var r=e();if(X){D(!0);try{e()}finally{D(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=cr();if(n!==void 0){var i=n(t);if(X){D(!0);try{n(t)}finally{D(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=ta.bind(null,Y,e),[r.memoizedState,e]},useRef:function(e){var t=cr();return e={current:e},t.memoizedState=e},useState:function(e){e=Sr(e);var t=e.queue,n=na.bind(null,Y,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:_i,useDeferredValue:function(e,t){return bi(cr(),e,t)},useTransition:function(){var e=Sr(!1);return e=Si.bind(null,Y,e.queue,!0,!1),cr().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Y,a=cr();if(J){if(n===void 0)throw Error(r(407));n=n()}else{if(n=t(),c4===null)throw Error(r(349));u4&127||_r(i,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ui(yr.bind(null,i,o,e),[e]),i.flags|=2048,oi(9,{destroy:void 0},vr.bind(null,i,o,n,t),null),n},useId:function(){var e=cr(),t=c4.identifierPrefix;if(J){var n=C0,r=S0;n=(r&~(1<<32-h1(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Cy++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Ey++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:wi,useFormState:ti,useActionState:ti,useOptimistic:function(e){var t=cr();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=ia.bind(null,Y,!0,n),n.dispatch=t,[e,t]},useMemoCache:z,useCacheRefresh:function(){return cr().memoizedState=ea.bind(null,Y)},useEffectEvent:function(e){var t=cr(),n={impl:e};return t.memoizedState=n,function(){if(s4&2)throw Error(r(440));return n.impl.apply(void 0,arguments)}}},t2={readContext:Ee,use:R,useCallback:vi,useContext:Ee,useEffect:di,useImperativeHandle:gi,useInsertionEffect:pi,useLayoutEffect:mi,useMemo:yi,useReducer:pr,useRef:si,useState:function(){return pr(fr)},useDebugValue:_i,useDeferredValue:function(e,t){return xi(lr(),yy.memoizedState,e,t)},useTransition:function(){var e=pr(fr)[0],t=lr().memoizedState;return[typeof e==`boolean`?e:dr(e),t]},useSyncExternalStore:gr,useId:Ti,useHostTransitionStatus:wi,useFormState:ni,useActionState:ni,useOptimistic:function(e,t){return B(lr(),yy,e,t)},useMemoCache:z,useCacheRefresh:Ei,useEffectEvent:fi},n2={readContext:Ee,use:R,useCallback:vi,useContext:Ee,useEffect:di,useImperativeHandle:gi,useInsertionEffect:pi,useLayoutEffect:mi,useMemo:yi,useReducer:hr,useRef:si,useState:function(){return hr(fr)},useDebugValue:_i,useDeferredValue:function(e,t){var n=lr();return yy===null?bi(n,e,t):xi(n,yy.memoizedState,e,t)},useTransition:function(){var e=hr(fr)[0],t=lr().memoizedState;return[typeof e==`boolean`?e:dr(e),t]},useSyncExternalStore:gr,useId:Ti,useHostTransitionStatus:wi,useFormState:ai,useActionState:ai,useOptimistic:function(e,t){var n=lr();return yy===null?(n.baseState=e,[e,n.queue.dispatch]):B(n,yy,e,t)},useMemoCache:z,useCacheRefresh:Ei,useEffectEvent:fi},r2={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=nu(),i=sn(r);i.payload=t,n!=null&&(i.callback=n),(t=cn(e,i,r))!==null&&(au(t,e,r),ln(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=nu(),i=sn(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=cn(e,i,r))!==null&&(au(t,e,r),ln(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=nu(),r=sn(n);r.tag=2,t!=null&&(r.callback=t),(t=cn(e,r,n))!==null&&(au(t,e,n),ln(t,e,n))}},i2=Error(r(461)),a2=!1,o2={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},s2=!1,c2=!1,l2=null,u2=null,d2=0,f2=!1,p2=!1,m2=!1,h2=!1,g2=typeof WeakSet==`function`?WeakSet:Set,_2=null,v2=!1,y2=!1,b2=!1,x2=!1,S2=null,C2=!1,w2=null,T2=8192,E2={getCacheForType:function(e){var t=Ee(fv),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ee(fv).controller.signal}},e4=0,t4=1,n4=2,r4=3,i4=4;if(typeof Symbol==`function`&&Symbol.for){var a4=Symbol.for;e4=a4(`selector.component`),t4=a4(`selector.has_pseudo_class`),n4=a4(`selector.role`),r4=a4(`selector.test_id`),i4=a4(`selector.text`)}var o4=typeof WeakMap==`function`?WeakMap:Map,s4=0,c4=null,l4=null,u4=0,d4=0,f4=null,p4=!1,m4=!1,h4=!1,g4=0,_4=0,v4=0,y4=0,b4=0,x4=0,Q=0,S4=null,C4=null,w4=!1,$=0,T4=0,E4=1/0,e3=null,t3=null,n3=0,r3=null,i3=null,a3=0,o3=0,s3=null,c3=null,l3=null,u3=null,d3=null,f3=0,p3=null;return G.attemptContinuousHydration=function(e){if(e.tag===13||e.tag===31){var t=tn(e,67108864);t!==null&&au(t,e,67108864),rf(e,67108864)}},G.attemptHydrationAtCurrentPriority=function(e){if(e.tag===13||e.tag===31){var t=nu();t=T(t);var n=tn(e,t);n!==null&&au(n,e,t),rf(e,t)}},G.attemptSynchronousHydration=function(e){switch(e.tag){case 3:if((e=e.stateNode).current.memoizedState.isDehydrated){var t=m(e.pendingLanes);if(t!==0){for(e.pendingLanes|=2,e.entangledLanes|=2;t;){var n=1<<31-h1(t);e.entanglements[1]|=n,t&=~n}ot(e),!(s4&6)&&(E4=T1()+500,st(0,!1))}}break;case 31:case 13:(t=tn(e,2))!==null&&au(t,e,2),uu(),rf(e,2)}},G.batchedUpdates=function(e,t){return e(t)},G.createComponentSelector=function(e){return{$$typeof:e4,value:e}},G.createContainer=function(e,t,n,r,i,a,o,s,c,l){return Td(e,t,!1,null,n,r,a,null,o,s,c,l)},G.createHasPseudoClassSelector=function(e){return{$$typeof:t4,value:e}},G.createHydrationContainer=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){return e=Td(n,r,!0,e,i,a,s,p,c,l,u,d),e.context=Ed(null),n=e.current,r=nu(),r=T(r),i=sn(r),i.callback=t??null,cn(n,i,r),t=r,e.current.lanes=t,x(e,t),ot(e),e},G.createPortal=function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:uf,key:r==null?null:r===Ef?Ef:``+r,children:e,containerInfo:t,implementation:n}},G.createRoleSelector=function(e){return{$$typeof:n4,value:e}},G.createTestNameSelector=function(e){return{$$typeof:r4,value:e}},G.createTextSelector=function(e){return{$$typeof:i4,value:e}},G.defaultOnCaughtError=function(e){console.error(e)},G.defaultOnRecoverableError=function(e){l0(e)},G.defaultOnUncaughtError=function(e){l0(e)},G.deferredUpdates=function(e){var t=q.T,n=Tp();try{return wp(32),q.T=null,e()}finally{wp(n),q.T=t}},G.discreteUpdates=function(e,t,n,r,i){var a=q.T,o=Tp();try{return wp(2),q.T=null,e(t,n,r,i)}finally{wp(o),q.T=a,s4===0&&(E4=T1()+500)}},G.findAllNodes=tu,G.findBoundingRects=function(e,t){if(!hm)throw Error(r(363));t=tu(e,t),e=[];for(var n=0;n<t.length;n++)e.push(_m(t[n]));for(t=e.length-1;0<t;t--){n=e[t];for(var i=n.x,a=i+n.width,o=n.y,s=o+n.height,c=t-1;0<=c;c--)if(t!==c){var l=e[c],u=l.x,d=u+l.width,f=l.y,p=f+l.height;if(i>=u&&o>=f&&a<=d&&s<=p){e.splice(t,1);break}if(i!==u||n.width!==l.width||p<o||f>s){if(!(o!==f||n.height!==l.height||d<i||u>a)){u>i&&(l.width+=u-i,l.x=i),d<a&&(l.width=a-u),e.splice(t,1);break}}else{f>o&&(l.height+=f-o,l.y=o),p<s&&(l.height=s-f),e.splice(t,1);break}}}return e},G.findHostInstance=ef,G.findHostInstanceWithNoPortals=function(e){return e=o(e),(e=e===null?null:c(e))===null?null:ap(e.stateNode)},G.findHostInstanceWithWarning=function(e){return ef(e)},G.flushPassiveEffects=od,G.flushSyncFromReconciler=function(e){var t=s4;s4|=1;var n=q.T,r=Tp();try{if(wp(2),q.T=null,e)return e()}finally{wp(r),q.T=n,!((s4=t)&6)&&st(0,!1)}},G.flushSyncWork=uu,G.focusWithin=function(e,t){if(!hm)throw Error(r(363));for(e=wl(e),t=eu(e,t),t=Array.from(t),e=0;e<t.length;){var n=t[e++],i=n.tag;if(!ym(n)){if((i===5||i===26||i===27)&&xm(n.stateNode))return!0;for(n=n.child;n!==null;)t.push(n),n=n.sibling}}return!1},G.getFindAllNodesFailureDescription=function(e,t){if(!hm)throw Error(r(363));var n=0,i=[];e=[wl(e),0];for(var a=0;a<e.length;){var o=e[a++],s=o.tag,c=e[a++],l=t[c];if((s!==5&&s!==26&&s!==27||!ym(o))&&(Tl(o,l)&&(i.push(El(l)),++c>n&&(n=c)),c<t.length))for(o=o.child;o!==null;)e.push(o,c),o=o.sibling}if(n<t.length){for(e=[];n<t.length;n++)e.push(El(t[n]));return`findAllNodes was able to match part of the selector:
  `+(i.join(` > `)+`

No matching component was found for:
  `)+e.join(` > `)}return null},G.getPublicRootInstance=function(e){if(!(e=e.current).child)return null;switch(e.child.tag){case 27:case 5:return ap(e.child.stateNode);default:return e.child.stateNode}},G.injectIntoDevTools=function(){var e={bundleType:0,version:np,rendererPackageName:rp,currentDispatcherRef:q,reconcilerVersion:`19.3.0`};if(ip!==null&&(e.rendererConfig=ip),typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`)e=!1;else{var t=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(t.isDisabled||!t.supportsFiber)e=!0;else{try{a0=t.inject(e),o0=t}catch{}e=!!t.checkDCE}}return e},G.isAlreadyRendering=function(){return!!(s4&6)},G.observeVisibleRects=function(e,t,n,i){if(!hm)throw Error(r(363));e=tu(e,t);var a=Sm(e,n,i).disconnect;return{disconnect:function(){a()}}},G.shouldError=function(){return null},G.shouldSuspend=function(){return!1},G.startHostTransition=function(e,t,i,a){if(e.tag!==5)throw Error(r(476));Si(e,Ci(e).queue,t,um,i===null?n:function(){var t=Ci(e);return t.next===null&&(t=e.alternate.memoizedState),ra(e,t.next.queue,{},nu()),i(a)})},G.updateContainer=function(e,t,n,r){var i=t.current,a=nu();return tf(i,a,e,t,n,r),a},G.updateContainerSync=function(e,t,n,r){return tf(t.current,2,e,t,n,r),2},G},e.exports.default=e.exports,Object.defineProperty(e.exports,"__esModule",{value:!0})}(T0)),T0.exports)),w0.exports)),nv={},J=e=>`${e[0].toUpperCase()}${e.slice(1)}`;function rv(e){return nv[e]}var iv=0,av=/^three(?=[A-Z])/;function ov(e,t){let n=J(e),r=rv(n);if(e!==`primitive`&&!r)throw Error(`R3F: ${n} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);if(e===`primitive`&&!t.object)throw Error(`R3F: Primitives without 'object' are invalid!`);if(t.args!==void 0&&!Array.isArray(t.args))throw Error(`R3F: The args prop must be an array!`)}function sv(e){if(e.isHidden){var t;e.props.attach&&(t=e.parent)!=null&&t.object?b1(e.parent,e):n0(e.object)&&(e.object.visible=e.previousVisible??!0),e.previousVisible=void 0,e.isHidden=!1,t0(e)}}function cv(e,t,n){let r=t.root.getState();if(e.parent||e.object===r.scene){if(!t.object){let e=rv(J(t.type));t.object=t.props.object??new e(...t.props.args??[]),t.object.__r3f=t}if(e0(t.object,t.props),t.props.attach)b1(e,t);else if(n0(t.object)&&n0(e.object)){let r=e.object.children.indexOf(n?.object);if(n&&r!==-1){let n=e.object.children.indexOf(t.object);if(n!==-1){e.object.children.splice(n,1);let i=n<r?r-1:r;e.object.children.splice(i,0,t.object)}else t.object.parent=e.object,e.object.children.splice(r,0,t.object),t.object.dispatchEvent({type:`added`}),e.object.dispatchEvent({type:`childadded`,child:t.object})}else e.object.add(t.object)}for(let e of t.children)cv(t,e);t0(t)}}function lv(e,t){if(t){if(t.parent===e){let n=e.children.indexOf(t);n!==-1&&e.children.splice(n,1)}t.parent=e,e.children.push(t),cv(e,t)}}function uv(e,t,n){if(!t||!n)return;if(t.parent===e){let n=e.children.indexOf(t);n!==-1&&e.children.splice(n,1)}t.parent=e;let r=e.children.indexOf(n);r===-1?e.children.push(t):e.children.splice(r,0,t),cv(e,t,n)}function dv(e){if(typeof e.dispose==`function`){let t=()=>{try{e.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT<`u`?t():(0,o1.unstable_scheduleCallback)(o1.unstable_IdlePriority,t)}}function fv(e,t,n){if(!t)return;let r=!!t.parent;t.parent=null;let i=e.children.indexOf(t);i!==-1&&e.children.splice(i,1),t.props.attach?x1(e,t):n0(t.object)&&n0(e.object)&&(e.object.remove(t.object),function(e,t){let{internal:n}=e.getState();n.interaction=n.interaction.filter(e=>e!==t),n.initialHits=n.initialHits.filter(e=>e!==t),n.hovered.forEach((e,r)=>{(e.eventObject===t||e.object===t)&&n.hovered.delete(r)}),n.capturedMap.forEach((e,r)=>{{let i=n.capturedMap,a=t,o=e.get(a);o&&(e.delete(a),e.size===0&&(i.delete(r),o.target.releasePointerCapture(r)))}})}(c1(t),t.object));let a=t.props.dispose!==null&&n!==!1;for(let e=t.children.length-1;e>=0;e--)fv(t,t.children[e],a);if(t.children.length=0,delete t.object.__r3f,a&&t.type!==`primitive`&&t.object.type!==`Scene`&&dv(t.object),n===void 0&&r){var o;let e=(o=t.root)==null||o.getState==null?void 0:o.getState();e&&e.internal.frames===0&&e.invalidate()}}function pv(e,t){for(let n of[e,e.alternate])if(n!==null){if(typeof n.ref==`function`){n.refCleanup==null||n.refCleanup();let e=n.ref(t);typeof e==`function`&&(n.refCleanup=e)}else n.ref&&(n.ref.current=t)}}var mv=[];function hv(){for(let[e]of mv){let t=e.parent;if(t){e.props.attach?x1(t,e):n0(e.object)&&n0(t.object)&&t.object.remove(e.object);for(let t of e.children)t.props.attach?x1(e,t):n0(t.object)&&n0(e.object)&&e.object.remove(t.object)}e.isHidden&&sv(e),e.object.__r3f&&delete e.object.__r3f,e.type!==`primitive`&&dv(e.object)}for(let[e,t,n]of mv){e.props=t;let r=e.parent;if(r){let t=rv(J(e.type)),i=e.object;e.object=e.props.object??new t(...e.props.args??[]),e.object.__r3f=e,pv(n,e.object),r0(c1(e),i,e.object),e0(e.object,e.props),e.props.attach?b1(r,e):n0(e.object)&&n0(r.object)&&r.object.add(e.object);for(let t of e.children)t.props.attach?b1(e,t):n0(t.object)&&n0(e.object)&&e.object.add(t.object);t0(e)}}}var gv=()=>{},_v={},vv=iv,yv=function(e){let t=tv(e);return t.injectIntoDevTools(),t}({isPrimaryRenderer:!1,warnsIfNotActing:!1,supportsMutation:!0,supportsPersistence:!1,supportsHydration:!1,createInstance:function(e,t,n){var r;return e=J(e)in nv?e:e.replace(av,``),ov(e,t),e===`primitive`&&(r=t.object)!=null&&r.__r3f&&delete t.object.__r3f,_1(t.object,n,e,t)},removeChild:fv,appendChild:lv,appendInitialChild:lv,insertBefore:uv,appendChildToContainer(e,t){let n=e.getState().scene.__r3f;t&&n&&lv(n,t)},removeChildFromContainer(e,t){let n=e.getState().scene.__r3f;t&&n&&fv(n,t)},insertInContainerBefore(e,t,n){let r=e.getState().scene.__r3f;t&&n&&r&&uv(r,t,n)},getRootHostContext:()=>_v,getChildHostContext:()=>_v,commitUpdate(e,t,n,r,i){var a;ov(t,r);let o=!1;if(e.type===`primitive`&&n.object!==r.object?o=!0:r.args?.length===n.args?.length?(a=r.args)!=null&&a.some((e,t)=>e!==n.args?.[t])&&(o=!0):o=!0,o)mv.push([e,g1(r),i]);else{let t=function(e,t){let n={};for(let r in t)if(!S1.includes(r)&&!p1.equ(t[r],e.props[r])){n[r]=t[r];for(let e in t)e.startsWith(`${r}-`)&&(n[e]=t[e])}for(let r in e.props){if(S1.includes(r)||t.hasOwnProperty(r))continue;let{root:i,key:a}=v1(e.object,r);if(i.constructor&&i.constructor.length===0){let e=w1(i);p1.und(e)||(n[r]=e[a])}else n[r]=0}return n}(e,r),n=e.props.attach;e.props=g1(r),n===void 0?delete e.props.attach:e.props.attach=n,Object.keys(t).length&&e0(e.object,t)}},finalizeInitialChildren:()=>!1,commitMount(){},getPublicInstance:e=>e?.object,prepareForCommit:()=>null,preparePortalMount:e=>_1(e.getState().scene,e,``,{}),resetAfterCommit:function(){if(mv.length!==0)try{hv()}finally{mv.length=0}},shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance:function(e){if(!e.isHidden){var t;e.props.attach&&(t=e.parent)!=null&&t.object?x1(e.parent,e):n0(e.object)&&(e.previousVisible=e.object.visible,e.object.visible=!1),e.isHidden=!0,t0(e)}},unhideInstance:sv,createTextInstance:gv,hideTextInstance:gv,unhideTextInstance:gv,supportsMicrotasks:!0,scheduleMicrotask:function(e){typeof queueMicrotask==`function`?queueMicrotask(e):typeof Promise<`u`?Promise.resolve().then(e).catch(e=>{setTimeout(()=>{throw e})}):setTimeout(e)},scheduleTimeout:typeof setTimeout==`function`?setTimeout:void 0,cancelTimeout:typeof clearTimeout==`function`?clearTimeout:void 0,noTimeout:-1,getInstanceFromNode:()=>null,beforeActiveInstanceBlur(){},afterActiveInstanceBlur(){},detachDeletedInstance(){},prepareScopeUpdate(){},getInstanceFromScope:()=>null,shouldAttemptEagerTransition:()=>!1,trackSchedulerEvent:()=>{},resolveEventType:()=>null,resolveEventTimeStamp:()=>-1.1,requestPostPaintCallback(){},maySuspendCommit:()=>!1,preloadInstance:()=>!0,suspendInstance(){},waitForCommitToBeReady:()=>null,NotPendingTransition:null,HostTransitionContext:se.createContext(null),setCurrentUpdatePriority(e){vv=e},getCurrentUpdatePriority(){return vv},resolveUpdatePriority(){if(vv!==iv)return vv;let e=typeof window<`u`?window.event?.type:void 0;return e===void 0?y0:function(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return b0;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return v0;case`message`:switch((0,o1.unstable_getCurrentPriorityLevel)()){case o1.unstable_ImmediatePriority:return b0;case o1.unstable_UserBlockingPriority:return v0;case o1.unstable_NormalPriority:case o1.unstable_LowPriority:return y0;case o1.unstable_IdlePriority:return x0;default:return y0}default:return y0}}(e)},resetFormInstance(){},rendererPackageName:`@react-three/fiber`,rendererVersion:`9.8.2`,applyViewTransitionName(e,t,n){},restoreViewTransitionName(e,t){},cancelViewTransitionName(e,t,n){},cancelRootViewTransitionName(e){},restoreRootViewTransitionName(e){},InstanceMeasurement:null,measureInstance:e=>null,wasInstanceInViewport:e=>!0,hasInstanceChanged:(e,t)=>!1,hasInstanceAffectedParent:(e,t)=>!1,suspendOnActiveViewTransition(e,t){},startViewTransition(e,t,n,r,i,a,o,s,c,l,u){return r(),i(),u?.(),o(),null},startGestureTransition(e,t,n,r,i,a,o,s,c,l){return o(),s(),l?.(),null},stopViewTransition(e){},addViewTransitionFinishedListener(e,t){t()},createViewTransitionInstance:e=>null,getCurrentGestureOffset(e){throw Error(`startGestureTransition is not yet supported in react-three-fiber.`)},cloneMutableInstance(e,t){return e},cloneMutableTextInstance(e){return e},cloneRootViewTransitionContainer(e){throw Error(`Not implemented.`)},removeRootViewTransitionClone(e,t){throw Error(`Not implemented.`)},createFragmentInstance:e=>null,updateFragmentInstanceFiber(e,t){},commitNewChildToFragmentInstance(e,t){},deleteChildFromFragmentInstance(e,t){},measureClonedInstance:e=>null,maySuspendCommitOnUpdate:(e,t,n)=>!1,maySuspendCommitInSyncRender:(e,t)=>!1,startSuspendingCommit:()=>null,getSuspendedCommitReason:(e,t)=>null}),bv=new Map;function xv(e,t){let n=e.state;switch(t.type){case`use`:return n.status!==`disposed`&&(e.state={status:`open`},!0);case`unmount`:return n.status!==`disposed`&&(e.state={status:`closing`,token:t.token},!0);case`dispose`:return n.status!==`closing`||n.token!==t.token?!1:(e.state={status:`disposed`},!0)}}function Sv({store:e,children:t,onCreated:n,rootElement:r}){return s1(()=>{let t=e.getState();t.set(e=>({internal:{...e.internal,active:!0}})),n&&n(t),e.getState().events.connected||t.events.connect==null||t.events.connect(r)},[]),a1.jsx(f0.Provider,{value:e,children:t})}function Cv(e){try{return e()}catch(e){console.warn(`[R3F] Error while unmounting root; teardown may be incomplete:`,e)}}var wv=new Set,Tv=new Set,Ev=new Set;function ey(e,t){if(e.size)for(let{callback:n}of e.values())n(t)}function ty(e,t){switch(e){case`before`:return ey(wv,t);case`after`:return ey(Tv,t);case`tail`:return ey(Ev,t)}}var ny,ry;function iy(e,t,n){let r=t.clock.getDelta();t.frameloop===`never`&&typeof e==`number`&&(r=e-t.clock.elapsedTime,t.clock.oldTime=t.clock.elapsedTime,t.clock.elapsedTime=e),ny=t.internal.subscribers;for(let e=0;e<ny.length;e++)(ry=ny[e]).ref.current(ry.store.getState(),r,n);return!t.internal.priority&&t.gl.render&&t.gl.render(t.scene,t.camera),t.internal.frames=Math.max(0,t.internal.frames-1),t.frameloop===`always`?1:t.internal.frames}var ay=!1,oy=!1,sy,cy,ly;function uy(e){cy=requestAnimationFrame(uy),ay=!0,sy=0,ty(`before`,e),oy=!0;for(let n of bv.values()){var t;(ly=n.store.getState()).internal.active&&(ly.frameloop===`always`||ly.internal.frames>0)&&!((t=ly.gl.xr)!=null&&t.isPresenting)&&(sy+=iy(e,ly))}if(oy=!1,ty(`after`,e),sy===0)return ty(`tail`,e),ay=!1,cancelAnimationFrame(cy)}function dy(e,t=1){var n;if(!e)return bv.forEach(e=>dy(e.store.getState(),t));(n=e.gl.xr)!=null&&n.isPresenting||!e.internal.active||e.frameloop===`never`||(t>1?e.internal.frames=Math.min(60,e.internal.frames+t):oy?e.internal.frames=2:e.internal.frames=1,ay||(ay=!0,requestAnimationFrame(uy)))}function fy(e,t=!0,n,r){if(t&&ty(`before`,e),n)iy(e,n,r);else for(let t of bv.values())iy(e,t.store.getState());t&&ty(`after`,e)}function py(e,t,n,r=2){return new nu({vertexShader:e,fragmentShader:t,uniforms:n,side:r,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205})}var my=`
  varying vec2 vUv;
  varying vec2 vWorld;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;function hy(){return py(`
      uniform float frame;
      uniform float tall;
      uniform float neck;
      uniform vec2 squash;
      uniform float lean;
      uniform float bend;
      uniform float head;
      uniform float spin;
      uniform float pivot;
      uniform float flip;
      uniform float flap;
      varying vec2 vUv;
      vec2 turn(vec2 p, float a) {
        float c = cos(a), s = sin(a);
        return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
      }
      void main() {
        vUv = uv;
        vec2 p = position.xy * frame;
        float h = p.y / tall;
        // 翅膀：离身体越远，前后扇动的幅度越大
        p.x *= 1.0 - flap * smoothstep(0.12, 0.5, abs(position.x));
        // 头绕着脖子单独转，脖子附近过渡，布料不会断开
        vec2 joint = vec2(0.0, neck * tall);
        p = joint + turn(p - joint, -head * smoothstep(neck - 0.12, neck + 0.16, h));
        p *= squash;
        p.x += p.y * lean + p.y * p.y * bend / tall;
        p.y -= pivot;
        p = turn(p, spin);
        p.y += pivot;
        p.x *= flip;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
      }
    `,`
      uniform sampler2D map;
      uniform vec2 grid;
      uniform vec4 rim;
      uniform float poseA;
      uniform float poseB;
      uniform float poseMix;
      uniform float flash;
      uniform vec3 flashColor;
      uniform float foe;
      uniform float flip;
      uniform float opacity;
      uniform float dim;
      uniform float warm;
      varying vec2 vUv;
      vec4 pose(float i, vec2 uv) {
        vec2 cell = vec2(mod(i, grid.x), grid.y - 1.0 - floor(i / grid.x));
        return texture2D(map, (clamp(uv, 0.004, 0.996) + cell) / grid);
      }
      void main() {
        vec4 t = pose(poseB, vUv);
        if (poseMix < 1.0) t = mix(pose(poseA, vUv), t, poseMix);
        float l = dot(t.rgb, vec3(0.30, 0.59, 0.11));
        // 对手偏冷一点，一眼能分清两边，但不能灰掉
        t.rgb = mix(t.rgb, l * vec3(0.84, 0.92, 1.14), foe * 0.2);
        t.rgb *= dim;
        // 左上是提灯，右上是月光：轮廓朝光的那一侧亮起来，玩偶才像站在这个阁楼里
        float side = sign(flip) * 0.022;
        float lamp = t.a - pose(poseB, vUv + vec2(-side, 0.018)).a;
        float moon = t.a - pose(poseB, vUv + vec2(side, 0.022)).a;
        t.rgb += max(0.0, lamp) * vec3(0.36, 0.24, 0.10) * t.a + max(0.0, moon) * vec3(0.12, 0.20, 0.36) * t.a;
        t.rgb *= mix(0.80, 1.06, smoothstep(0.02, 0.5, vUv.y));
        // 余温：胸口透出来的暖光
        vec2 chest = (vUv - vec2(0.5, 0.34)) / vec2(0.17, 0.15);
        t.rgb += warm * exp(-dot(chest, chest)) * vec3(0.95, 0.46, 0.12) * t.a;
        // 挨打时亮的主要是轮廓，身上只提亮一点，看得出是谁
        t.rgb = mix(t.rgb, flashColor * t.a, flash * 0.5);
        // 描一圈边：挤在一起时每只的轮廓还是分得开，红边的是对手
        float w = 0.017;
        float near = max(max(pose(poseB, vUv + vec2(w, w)).a, pose(poseB, vUv + vec2(-w, w)).a),
          max(pose(poseB, vUv + vec2(w, -w)).a, pose(poseB, vUv + vec2(-w, -w)).a));
        float lit = min(1.0, flash * 1.8);
        float line = max(0.0, near - t.a) * max(rim.a, lit);
        t += vec4(mix(rim.rgb * dim, flashColor, lit), 1.0) * line;
        gl_FragColor = t * opacity;
      }
    `,{map:{value:null},grid:{value:new B(1,1)},rim:{value:new pi(0,0,0,0)},frame:{value:1.34},tall:{value:1.1},neck:{value:.45},squash:{value:new B(1,1)},lean:{value:0},bend:{value:0},head:{value:0},spin:{value:0},pivot:{value:0},flip:{value:1},flap:{value:0},poseA:{value:0},poseB:{value:0},poseMix:{value:1},flash:{value:0},flashColor:{value:new U(1,1,1)},foe:{value:0},opacity:{value:1},dim:{value:1},warm:{value:0}})}function gy(){return py(my,`
      uniform float hp;
      uniform float trail;
      uniform float shield;
      uniform float mana;
      uniform float ticks;
      uniform float foe;
      uniform float opacity;
      varying vec2 vUv;
      float box(vec2 p, vec2 b, float r) {
        vec2 q = abs(p) - b + r;
        return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
      }
      void main() {
        // 画布 100×22
        vec2 p = (vUv - 0.5) * vec2(100.0, 22.0);
        float aa = fwidth(p.x) * 0.75 + 0.01;
        vec2 hpP = p - vec2(0.0, 2.8);
        // 自己的血条两头是圆的，包一圈奶油边；对手的两头是尖的，包深边
        float shell = box(p, vec2(49.0, 10.0), 5.0);
        float room = box(hpP, vec2(46.0, 4.6), 3.0);
        shell = mix(shell, max(shell, (abs(p.x) + abs(p.y) * 1.1 - 50.0) * 0.67), foe);
        room = mix(room, max(room, (abs(hpP.x) + abs(hpP.y) * 1.1 - 46.5) * 0.67), foe);
        float outer = 1.0 - smoothstep(-aa, aa, shell);
        vec3 c = mix(vec3(0.13, 0.09, 0.10), vec3(1.0, 0.94, 0.80), (1.0 - foe) * smoothstep(-2.6 - aa, -2.6 + aa, shell));
        float hpMask = 1.0 - smoothstep(-aa, aa, room);
        float x = (p.x + 46.0) / 92.0;
        // 护盾和血量加起来超过上限时，整条按比例压缩
        float full = max(1.0, hp + shield);
        float h = hp / full;
        float s = (hp + shield) / full;
        vec3 green = mix(vec3(0.42, 0.74, 0.24), vec3(0.72, 0.95, 0.40), smoothstep(-4.0, 4.0, hpP.y));
        vec3 red = mix(vec3(0.66, 0.10, 0.26), vec3(0.93, 0.30, 0.46), smoothstep(-4.0, 4.0, hpP.y));
        vec3 bar = vec3(0.24, 0.17, 0.17);
        bar = mix(bar, vec3(1.0, 0.90, 0.68), step(x, trail / full));
        bar = mix(bar, vec3(0.93, 0.95, 1.0), step(x, s));
        vec3 life = mix(green, red, foe);
        life *= 1.0 - 0.28 * step(0.92, fract(x * full * ticks));
        bar = mix(bar, life, step(x, h));
        c = mix(c, bar, hpMask);
        float manaMask = 1.0 - smoothstep(-aa, aa, box(p - vec2(0.0, -5.4), vec2(46.0, 2.1), 1.6));
        vec3 m = mix(vec3(0.20, 0.20, 0.30), vec3(0.42, 0.72, 1.0), step(x, mana));
        c = mix(c, m, manaMask);
        float a = outer * opacity;
        gl_FragColor = vec4(c * a, a);
      }
    `,{hp:{value:1},trail:{value:1},shield:{value:0},mana:{value:0},ticks:{value:4},foe:{value:0},opacity:{value:1}})}var _y={shadow:0,heal:1,shock:2,cone:3,cell:4,burst:5,band:6};function vy(e){return py(my,`
      uniform float t;
      uniform float time;
      uniform float opacity;
      uniform vec3 color;
      varying vec2 vUv;
      varying vec2 vWorld;
      const float PI = 3.14159265;
      float fall(float lo, float hi, float x) { return 1.0 - smoothstep(lo, hi, x); }
      float ring(float r, float at, float w) { return exp(-pow((r - at) / w, 2.0)); }
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float ang = atan(p.y, p.x);
        vec3 glow = vec3(0.0);
        float a = 0.0;
        vec3 solid = vec3(0.0);
        #if MODE == 0
          // 影子外加一圈队伍颜色：自己是整圈，对手（t 为 1）断成六段，不看颜色也分得清
          float s = 0.62 * exp(-r * r * 3.4);
          a = s;
          solid = vec3(0.05, 0.03, 0.06);
          float gap = smoothstep(0.30, 0.42, abs(fract(ang / PI * 3.0) - 0.5) * 2.0);
          glow = color * ring(r, 0.74, 0.055) * mix(0.75, 1.1 * gap, t);
        #elif MODE == 1
          float inside = fall(0.93, 1.0, r);
          float stitch = step(0.35, fract((ang / PI) * 14.0 + time * 0.25));
          float pulse = fract(time * 1.43);
          glow = color * inside * (0.16 + 0.22 * r * r);
          glow += color * ring(r, 0.93, 0.025) * 1.1;
          glow += color * ring(r, 0.80, 0.018) * stitch * 0.9;
          glow += color * ring(r, pulse * 0.92, 0.06) * (1.0 - pulse) * 0.8;
        #elif MODE == 2
          float k = 1.0 - pow(1.0 - t, 2.5);
          float fade = 1.0 - t;
          glow = color * ring(r, k * 0.9, 0.05 + 0.05 * t) * fade * 1.1;
          glow += color * fall(0.0, k * 0.9 + 0.02, r) * fade * fade * 0.4;
          glow += vec3(1.0) * ring(r, k * 0.9, 0.018) * fade * 0.7;
        #elif MODE == 3
          // 扇形朝 +x，顶点在左侧中点
          vec2 q = vec2(vUv.x, (vUv.y - 0.5));
          float d = length(q);
          float th = abs(atan(q.y, q.x));
          float half_ = 0.60;
          float inside = fall(half_ - 0.10, half_, th) * fall(0.90, 1.0, d);
          float front = min(1.0, t * 2.4);
          float reach = step(d, front);
          float waves = pow(0.5 + 0.5 * sin((d * 7.0 - time * 3.2) * PI * 2.0 / 1.6), 5.0);
          float fade = 1.0 - smoothstep(0.55, 1.0, t);
          float edge = ring(th, half_ - 0.06, 0.022) * fall(0.8, 1.0, d);
          glow = color * inside * reach * (0.22 + waves * 0.62) * fade;
          glow += color * edge * reach * fade * 0.7;
          glow += vec3(1.0, 0.95, 0.8) * inside * ring(d, front, 0.04) * (1.0 - t) * 0.7;
        #elif MODE == 4
          vec2 q = abs(p);
          float e = max(q.x, q.y);
          float inside = step(e, 0.92);
          glow = color * inside * (0.30 + 0.10 * sin(time * 6.0));
          glow += color * inside * exp(-pow((e - 0.86) / 0.06, 2.0)) * 1.2;
        #elif MODE == 5
          float k = 1.0 - pow(1.0 - t, 3.0);
          float rays = pow(abs(sin(ang * 5.5 + 0.7) * sin(ang * 3.0 + 2.1)), 0.7);
          float len = k * (0.45 + 0.55 * rays) + 0.02;
          float body = fall(len * 0.35, len, r);
          float fade = pow(1.0 - t, 1.6);
          glow = color * body * fade * 0.95 + vec3(1.0) * fall(0.0, 0.3 * k + 0.02, r) * fade * 0.6;
        #elif MODE == 6
          // 两格宽、六格长的一条，光从后往前扫
          vec2 q = abs(p) * vec2(1.0, 3.0);
          float d = length(max(q - vec2(0.72, 2.72), 0.0)) - 0.22;
          float inside = fall(-0.02, 0.02, d);
          float beat = 0.5 + 0.5 * sin(time * 4.0);
          float sweep = exp(-pow((fract(time * 0.55) * 1.6 - 0.3 - vUv.x) / 0.16, 2.0));
          glow = color * inside * (0.30 + 0.12 * beat + 0.35 * sweep);
          glow += color * exp(-pow((d + 0.05) / 0.035, 2.0)) * 1.2;
        #endif
        // 棋盘本身很亮，纯加亮会过曝成白色，所以光效也盖住一部分底色
        float cover = min(1.0, max(glow.r, max(glow.g, glow.b))) * 0.72;
        // 不越过棋盘边缘
        vec2 over = max(abs(vWorld) - vec2(6.0, 3.0), 0.0);
        float edge_ = exp(-dot(over, over) / 0.05);
        gl_FragColor = vec4(solid * a + glow, max(a, cover)) * opacity * edge_;
      }
    `.replaceAll(`MODE ==`,`${e} ==`),{t:{value:0},time:{value:0},opacity:{value:1},color:{value:new U(1,1,1)}})}function Y(){return py(`
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vP;
      void main() {
        vP = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,`
      uniform float opacity;
      uniform float time;
      uniform float hit;
      uniform vec3 color;
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vP;
      float hex(vec2 p) {
        p *= vec2(1.0, 1.7320508);
        vec2 a = mod(p, vec2(1.0, 1.7320508)) - vec2(0.5, 0.8660254);
        vec2 b = mod(p + vec2(0.5, 0.8660254), vec2(1.0, 1.7320508)) - vec2(0.5, 0.8660254);
        vec2 g = dot(a, a) < dot(b, b) ? a : b;
        g = abs(g);
        return max(g.x, dot(g, vec2(0.5, 0.8660254)));
      }
      void main() {
        float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
        float az = atan(vP.z, vP.x);
        float el = asin(clamp(vP.y, -1.0, 1.0));
        float cells = smoothstep(0.43, 0.5, hex(vec2(az * 2.2, el * 2.4)));
        float sweep = exp(-pow((fract(time * 0.45) * 2.2 - 0.6 - vP.y) / 0.12, 2.0));
        float base = exp(-vP.y / 0.10);
        vec3 c = color * (0.13 + rim * 1.25 + cells * (0.24 + 0.6 * sweep + 0.5 * hit) + base * 0.5);
        c += vec3(1.0) * hit * rim * 0.6;
        gl_FragColor = vec4(c, min(0.75, max(c.r, c.g) * 0.55)) * opacity;
      }
    `,{opacity:{value:1},time:{value:0},hit:{value:0},color:{value:new U(1,.78,.36)}},0)}function yy(e){return py(my,e===`light`?`
          uniform vec3 color;
          uniform float opacity;
          varying vec2 vUv;
          void main() {
            float across = 1.0 - abs(vUv.y * 2.0 - 1.0);
            float a = pow(vUv.x, 1.6) * opacity * smoothstep(0.0, 0.6, across);
            vec3 c = mix(color, vec3(1.0), smoothstep(0.7, 1.0, across) * 0.6);
            gl_FragColor = vec4(c * a * 0.85, a * 0.5);
          }
        `:`
          uniform vec3 color;
          uniform float opacity;
          uniform float len;
          varying vec2 vUv;
          void main() {
            float v = vUv.y * 2.0 - 1.0;
            float round_ = sqrt(max(0.0, 1.0 - v * v));
            float twist = 0.5 + 0.5 * sin((vUv.x * len * 5.0 + v * 0.35) * 6.2831853);
            float a = smoothstep(0.0, 0.25, round_) * opacity;
            vec3 c = color * (0.45 + 0.6 * round_) * (0.78 + 0.34 * twist);
            gl_FragColor = vec4(c * a, a);
          }
        `,{color:{value:new U(1,1,1)},opacity:{value:1},len:{value:1}})}function by(){return py(my,`
      uniform float t;
      uniform float from;
      uniform float sweep;
      uniform float width;
      uniform float claws;
      uniform vec3 color;
      varying vec2 vUv;
      const float TAU = 6.2831853;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float k = mod((atan(p.y, p.x) - from) * sign(sweep), TAU) / abs(sweep);
        float head = 1.0 - pow(1.0 - min(1.0, t * 1.9), 3.0);
        float tail = pow(max(0.0, t * 1.5 - 0.5), 1.4);
        float along = clamp((k - tail) / max(0.001, head - tail), 0.0, 1.0);
        float inside = step(tail, k) * step(k, head);
        float w = width * sin(pow(along, 0.7) * 2.6 + 0.12);
        float outer = 0.96;
        float band = smoothstep(outer, outer - 0.03, r) * smoothstep(outer - w - 0.05, outer - w * 0.35, r);
        if (claws > 0.5) {
          float stripe = abs(fract((outer - r) / (width * 0.42)) - 0.5) * 2.0;
          band = step(outer - width * 1.26, r) * step(r, outer) * smoothstep(0.55, 0.15, stripe) * sin(along * 3.0 + 0.1);
        }
        float fade = 1.0 - smoothstep(0.55, 1.0, t);
        float a = band * inside * fade * (0.35 + 0.65 * along);
        vec3 c = mix(color, vec3(1.0, 0.99, 0.95), smoothstep(outer - w * 0.5, outer, r) * 0.75);
        gl_FragColor = vec4(c * a, a * 0.62);
      }
    `,{t:{value:0},from:{value:0},sweep:{value:1},width:{value:.3},claws:{value:0},color:{value:new U(1,1,1)}})}function xy(){return py(my,`
      uniform float t;
      uniform vec3 color;
      varying vec2 vUv;
      void main() {
        float grow = 1.0 - pow(1.0 - min(1.0, t * 4.0), 3.0);
        float fade = 1.0 - smoothstep(0.6, 1.0, t);
        float x = abs(vUv.x - 0.5) * 2.0 / mix(0.55, 1.0, 1.0 - vUv.y);
        float core = exp(-x * x * 9.0);
        float body = smoothstep(1.0, 0.55, x);
        float rays = 0.75 + 0.25 * sin(vUv.x * 38.0 + t * 6.0);
        float reach = smoothstep(1.0 - grow - 0.08, 1.0 - grow + 0.02, vUv.y);
        float a = (body * 0.34 * rays + core * 0.5) * reach * fade * smoothstep(1.0, 0.8, vUv.y);
        gl_FragColor = vec4(mix(color, vec3(1.0), core * 0.5) * a, a * 0.35);
      }
    `,{t:{value:0},color:{value:new U(1,1,1)}})}function Sy(){return py(`
      uniform float t;
      uniform vec2 size;
      varying vec2 vUv;
      varying float vShade;
      void main() {
        vUv = uv;
        float settle = smoothstep(0.35, 0.85, t);
        float wave = sin(uv.x * 9.0 - t * 14.0) * cos(uv.y * 6.0 + t * 8.0);
        vShade = wave;
        float open = 1.0 - pow(1.0 - min(1.0, t * 2.6), 3.0);
        vec3 p = vec3((uv.x - 0.5) * size.x * open, 0.0, (0.5 - uv.y) * size.y * open);
        float rim = max(abs(uv.x - 0.5), abs(uv.y - 0.5)) * 2.0;
        p.y = mix(2.1 * sin(min(1.0, t * 1.6) * 1.57), 0.5, settle) * (1.0 - 0.45 * rim * rim) + wave * 0.16 * (1.0 - settle * 0.7);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,`
      uniform float t;
      uniform vec2 size;
      varying vec2 vUv;
      varying float vShade;
      float rand(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        vec2 g = vUv * floor(size * 1.5);
        vec2 id = floor(g);
        vec2 f = fract(g);
        float n = rand(id);
        vec3 c = n < 0.2 ? vec3(0.90, 0.80, 0.62) : n < 0.4 ? vec3(0.80, 0.50, 0.46)
          : n < 0.6 ? vec3(0.46, 0.60, 0.74) : n < 0.8 ? vec3(0.88, 0.68, 0.34) : vec3(0.58, 0.68, 0.50);
        float dots = smoothstep(0.17, 0.12, length(fract(f * 3.0) - 0.5));
        if (rand(id + 7.0) > 0.5) c = mix(c, vec3(0.98, 0.94, 0.86), dots * 0.7);
        else c *= 0.92 + 0.12 * step(0.5, fract(f.x * 4.0));
        float edge = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y));
        float stitch = step(0.4, fract((f.x + f.y) * 5.0));
        c = mix(vec3(0.99, 0.95, 0.86), c, max(smoothstep(0.03, 0.07, edge), 1.0 - stitch * 0.8));
        c *= 0.86 + 0.2 * vShade;
        float a = min(1.0, t * 8.0) * (1.0 - smoothstep(0.72, 1.0, t)) * 0.92;
        gl_FragColor = vec4(c * a, a);
      }
    `,{t:{value:0},size:{value:new B(6,4)}})}var X={dot:0,sparkle:1,heart:2,plus:3,puff:4,note:5,notes:6,star:7,parcel:8,streak:9,ring:10,yarn:11,button:12,arc:13,dizzy:14,shard:15,fist:16,claw:17,feather:18,crescent:19,nose:20,mitten:21,thread:22,tuft:23,pow:24,patch:25,hoof:26,spot:27,bundle:28,coin:29,needle:30,bow:31},Cy=128,wy={x:0,y:0,z:0,vx:0,vy:0,vz:0,gravity:0,drag:0,life:.5,size:.2,grow:0,rot:0,spin:0,color:[1,1,1],alpha:1,add:.7,cell:X.dot,stretch:1},Ty=900,Ey=class{mesh;geo=new cd;place=new al(new Float32Array(Ty*4),4);tint=new al(new Float32Array(Ty*4),4);extra=new al(new Float32Array(Ty*4),4);live=[];count=0;dt=0;constructor(){let e=new bl(1,1);this.geo.index=e.index,this.geo.setAttribute(`position`,e.getAttribute(`position`)),this.geo.setAttribute(`uv`,e.getAttribute(`uv`));for(let[e,t]of[[`place`,this.place],[`tint`,this.tint],[`extra`,this.extra]])t.setUsage(or),this.geo.setAttribute(e,t);let t=new pl(function(){let e=document.createElement(`canvas`);e.width=1024,e.height=512;let t=e.getContext(`2d`);t.lineCap=t.lineJoin=`round`;let n=(e,n)=>{t.save(),t.translate(e%8*Cy+Cy/2,Math.floor(e/8)*Cy+Cy/2),n(),t.restore()},r=(e,n)=>{let r=t.createRadialGradient(0,0,0,0,0,e);for(let[e,t]of n)r.addColorStop(e,t);return r},i=(e,n,r)=>{t.lineWidth=r,t.strokeStyle=n,t.stroke(),t.fillStyle=e,t.fill()};n(X.dot,()=>{t.fillStyle=r(60,[[0,`#fff`],[.25,`rgba(255,255,255,.75)`],[1,`rgba(255,255,255,0)`]]),t.fillRect(-60,-60,120,120)}),n(X.sparkle,()=>{t.fillStyle=r(58,[[0,`#fff`],[.5,`rgba(255,255,255,.9)`],[1,`rgba(255,255,255,.1)`]]),t.beginPath();for(let e=0;e<8;e++){let n=e*Math.PI/4,r=e%2?9:58;t.lineTo(Math.cos(n)*r,Math.sin(n)*r)}t.fill()}),n(X.heart,()=>{t.beginPath(),t.moveTo(0,40),t.bezierCurveTo(-62,-2,-40,-50,0,-20),t.bezierCurveTo(40,-50,62,-2,0,40),i(`#fff`,`rgba(255,255,255,.5)`,10)}),n(X.plus,()=>{t.beginPath(),t.roundRect(-13,-42,26,84,10),t.roundRect(-42,-13,84,26,10),t.fillStyle=`#fff`,t.shadowColor=`#fff`,t.shadowBlur=12,t.fill()}),n(X.puff,()=>{for(let[e,n,i]of[[0,6,36],[-24,10,24],[25,8,26],[-8,-18,26],[16,-14,22]])t.save(),t.translate(e,n),t.fillStyle=r(i,[[0,`#fff`],[.6,`rgba(255,255,255,.95)`],[1,`rgba(235,228,220,0)`]]),t.beginPath(),t.arc(0,0,i,0,7),t.fill(),t.restore()});let a=(e,n)=>{t.beginPath(),t.ellipse(e,n,15,11,-.4,0,7),t.fill()};n(X.note,()=>{t.fillStyle=t.strokeStyle=`#fff`,t.lineWidth=8,a(-12,32),t.beginPath(),t.moveTo(1,30),t.lineTo(1,-40),t.quadraticCurveTo(10,-14,28,-6),t.stroke()}),n(X.notes,()=>{t.fillStyle=t.strokeStyle=`#fff`,t.lineWidth=8,a(-30,32),a(20,24),t.beginPath(),t.moveTo(-17,30),t.lineTo(-17,-32),t.lineTo(33,-42),t.lineTo(33,22),t.moveTo(-17,-16),t.lineTo(33,-26),t.stroke()}),n(X.star,()=>{t.beginPath();for(let e=0;e<10;e++){let n=-Math.PI/2+e*Math.PI/5,r=e%2?24:48;t.lineTo(Math.cos(n)*r,Math.sin(n)*r)}t.closePath(),i(`#fff`,`#4a2c14`,14)}),n(X.parcel,()=>{t.beginPath(),t.roundRect(-46,-32,92,64,9),i(`#f6e7c8`,`#8b6238`,6),t.strokeStyle=`#c99b5f`,t.lineWidth=6,t.beginPath(),t.moveTo(-44,-28),t.lineTo(0,8),t.lineTo(44,-28),t.stroke(),t.beginPath(),t.arc(0,6,12,0,7),i(`#e2574c`,`#a3352d`,4)}),n(X.streak,()=>{t.scale(1,.13),t.fillStyle=r(60,[[0,`#fff`],[.4,`rgba(255,255,255,.8)`],[1,`rgba(255,255,255,0)`]]),t.fillRect(-62,-62,124,124)}),n(X.ring,()=>{t.strokeStyle=`rgba(255,255,255,.35)`,t.lineWidth=14,t.beginPath(),t.arc(0,0,48,0,7),t.stroke(),t.strokeStyle=`#fff`,t.lineWidth=5,t.stroke()}),n(X.yarn,()=>{t.beginPath(),t.arc(0,0,40,0,7),i(`#fff`,`rgba(120,60,40,.6)`,5),t.clip(),t.strokeStyle=`rgba(120,60,40,.45)`,t.lineWidth=5;for(let e=-3;e<=3;e++)t.beginPath(),t.ellipse(e*6,e*9,44,16,.7,0,7),t.stroke()}),n(X.button,()=>{t.beginPath(),t.arc(0,0,40,0,7),i(`#fff`,`#5b3a1c`,8),t.fillStyle=`#5b3a1c`;for(let[e,n]of[[-11,-11],[11,-11],[-11,11],[11,11]])t.beginPath(),t.arc(e,n,6,0,7),t.fill()}),n(X.arc,()=>{t.fillStyle=`#fff`,t.beginPath(),t.arc(-14,0,56,-1.15,1.15),t.quadraticCurveTo(28,0,9,-51),t.fill()}),n(X.dizzy,()=>{t.strokeStyle=`#fff`,t.lineWidth=9,t.beginPath();for(let e=0;e<13;e+=.25)t.lineTo(Math.cos(e)*e*3.2,Math.sin(e)*e*3.2);t.stroke()}),n(X.shard,()=>{t.beginPath();for(let e=0;e<6;e++)t.lineTo(Math.cos(e*Math.PI/3)*42,Math.sin(e*Math.PI/3)*42);t.closePath(),i(`rgba(255,255,255,.35)`,`#fff`,8)});let o=(e,n,r)=>{t.fillStyle=r,t.beginPath();for(let n=0;n<44;n++){let r=n/44*Math.PI*2,i=n%2?e*.93:e*(1.05+.05*Math.sin(n*5));t.lineTo(Math.cos(r)*i,Math.sin(r)*i)}t.fill(),t.fillStyle=n,t.beginPath(),t.arc(0,0,e*.9,0,7),t.fill()};return n(X.fist,()=>{o(44,r(44,[[0,`#fffaf0`],[.7,`#f6e6cf`],[1,`#dcc09b`]]),`#c9a67c`),t.strokeStyle=`rgba(120,80,50,.55)`,t.lineWidth=5;for(let e of[-14,2,18])t.beginPath(),t.moveTo(18,e),t.quadraticCurveTo(30,e+2,38,e-2),t.stroke()}),n(X.claw,()=>{t.fillStyle=`#fff`;for(let e of[-26,0,26])t.beginPath(),t.moveTo(e-10,-52),t.quadraticCurveTo(e+16,0,e-6,54),t.quadraticCurveTo(e+2,0,e-10,-52),t.fill()}),n(X.feather,()=>{t.rotate(-.5),t.beginPath(),t.moveTo(-52,0),t.quadraticCurveTo(-10,-30,50,0),t.quadraticCurveTo(-10,30,-52,0),i(`#6a55a8`,`#3b2c6b`,4),t.beginPath(),t.ellipse(18,0,17,12,0,0,7),i(`#f0c052`,`#8f6a24`,3),t.beginPath(),t.ellipse(20,0,8,6,0,0,7),t.fillStyle=`#3f6fae`,t.fill(),t.strokeStyle=`#d8c9f2`,t.lineWidth=3,t.beginPath(),t.moveTo(-56,0),t.lineTo(0,0),t.stroke()}),n(X.crescent,()=>{t.fillStyle=`#fff`,t.shadowColor=`#fff`,t.shadowBlur=14,t.beginPath(),t.arc(0,0,42,-1.9,1.9),t.quadraticCurveTo(26,0,Math.cos(1.9)*42,-Math.sin(1.9)*42),t.fill()}),n(X.nose,()=>{o(44,r(46,[[0,`#ff8a7c`],[.5,`#e84a42`],[1,`#b32a2b`]]),`#c93435`),t.fillStyle=`rgba(255,235,225,.8)`,t.beginPath(),t.ellipse(-14,-18,10,7,-.6,0,7),t.fill()}),n(X.mitten,()=>{t.beginPath(),t.moveTo(-38,18),t.lineTo(-38,-14),t.quadraticCurveTo(-10,-48,30,-34),t.quadraticCurveTo(54,-20,46,4),t.quadraticCurveTo(38,24,6,24),t.lineTo(-38,18),i(`#d8453f`,`#8a2226`,5),t.beginPath(),t.ellipse(2,26,20,13,.5,0,7),i(`#d8453f`,`#8a2226`,5),t.beginPath(),t.roundRect(-56,-20,20,44,7),i(`#f6e4cd`,`#a5815b`,4),t.strokeStyle=`rgba(255,190,175,.7)`,t.lineWidth=3;for(let e=-20;e<36;e+=14)t.beginPath(),t.moveTo(e,-26),t.lineTo(e+6,10),t.stroke()}),n(X.thread,()=>{t.strokeStyle=`#fff`,t.lineWidth=9,t.beginPath(),t.moveTo(-46,18),t.bezierCurveTo(-30,-44,-6,-30,-8,4),t.bezierCurveTo(-10,34,18,34,18,0),t.bezierCurveTo(18,-26,40,-26,46,-8),t.stroke()}),n(X.tuft,()=>{for(let[e,n,r,i]of[[-14,10,28,`#efe4d6`],[16,12,26,`#f3e9dc`],[0,-10,32,`#fffaf2`],[-20,-8,20,`#fff`],[22,-8,18,`#fbf3e8`]])t.fillStyle=i,t.beginPath(),t.arc(e,n,r,0,7),t.fill()}),n(X.pow,()=>{t.beginPath();for(let e=0;e<20;e++){let n=e*Math.PI/10,r=e%2?25:e%4==0?60:48;t.lineTo(Math.cos(n)*r,Math.sin(n)*r)}t.closePath(),t.fillStyle=r(58,[[0,`#fff`],[.45,`#fff`],[1,`rgba(255,255,255,.55)`]]),t.fill()}),n(X.patch,()=>{t.beginPath(),t.roundRect(-36,-36,72,72,8),t.fillStyle=`#fff`,t.fill(),t.setLineDash([11,8]),t.strokeStyle=`rgba(90,60,40,.6)`,t.lineWidth=5,t.beginPath(),t.roundRect(-27,-27,54,54,5),t.stroke()}),n(X.hoof,()=>{t.beginPath(),t.ellipse(0,6,40,34,0,0,7),t.fillStyle=`#fff`,t.fill(),t.globalCompositeOperation=`destination-out`,t.beginPath(),t.moveTo(-6,44),t.lineTo(0,2),t.lineTo(6,44),t.fill()}),n(X.spot,()=>{t.beginPath(),t.arc(0,0,44,0,7),i(`#f4c65b`,`#a4761f`,5),t.beginPath(),t.arc(0,0,28,0,7),i(`#3f6fae`,`#26406b`,4),t.beginPath(),t.arc(4,-4,12,0,7),t.fillStyle=`#1f2f5c`,t.fill()}),n(X.bundle,()=>{t.beginPath(),t.arc(0,8,40,0,7),i(`#dfa63d`,`#8a5f1d`,5),t.beginPath(),t.moveTo(-6,-28),t.lineTo(-30,-52),t.lineTo(-6,-44),t.lineTo(6,-56),t.lineTo(14,-42),t.lineTo(32,-46),t.lineTo(8,-26),i(`#efbf5e`,`#8a5f1d`,4),t.fillStyle=`rgba(255,240,205,.85)`;for(let[e,n]of[[-18,4],[8,-6],[22,16],[-4,28]])t.beginPath(),t.arc(e,n,5,0,7),t.fill()}),n(X.coin,()=>{t.beginPath(),t.arc(0,0,42,0,7),i(`#f0b64a`,`#7a4a1a`,7),t.beginPath(),t.arc(0,0,27,0,7),i(`#dd9a30`,`#b87820`,4),t.fillStyle=`#6b3f14`;for(let[e,n]of[[-9,-9],[9,-9],[-9,9],[9,9]])t.beginPath(),t.arc(e,n,5.5,0,7),t.fill()}),n(X.needle,()=>{t.beginPath(),t.moveTo(-54,-5),t.lineTo(36,-5),t.lineTo(58,0),t.lineTo(36,5),t.lineTo(-54,5),t.closePath(),i(`#f3d6a4`,`#8b6238`,4)}),n(X.bow,()=>{t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(-30,-44,-52,-20),t.quadraticCurveTo(-44,0,-52,22),t.quadraticCurveTo(-30,42,0,0),t.quadraticCurveTo(30,-44,52,-20),t.quadraticCurveTo(44,0,52,22),t.quadraticCurveTo(30,42,0,0),i(`#3d5588`,`#22305a`,5),t.beginPath(),t.arc(0,0,11,0,7),i(`#54709f`,`#22305a`,4)}),e}());t.colorSpace=``,t.premultiplyAlpha=!0,this.mesh=new W(this.geo,function(e){return py(`
      attribute vec4 place;
      attribute vec4 tint;
      attribute vec4 extra;
      varying vec2 vUv;
      varying vec4 vTint;
      varying float vAdd;
      void main() {
        float c = cos(extra.x), s = sin(extra.x);
        vec2 p = position.xy * vec2(extra.w, 1.0) * place.w;
        p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
        vec4 mv = viewMatrix * vec4(place.xyz, 1.0);
        mv.xy += p;
        gl_Position = projectionMatrix * mv;
        float i = extra.y;
        vUv = (vec2(mod(i, 8.0), 3.0 - floor(i / 8.0)) + uv) / vec2(8.0, 4.0);
        vTint = tint;
        vAdd = extra.z;
      }
    `,`
      uniform sampler2D map;
      varying vec2 vUv;
      varying vec4 vTint;
      varying float vAdd;
      void main() {
        vec4 t = texture2D(map, vUv);
        gl_FragColor = vec4(t.rgb * vTint.rgb, t.a * (1.0 - vAdd)) * vTint.a;
      }
    `,{map:{value:e}})}(t)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3e3}emit(e){N.saver&&Math.random()<.5||this.live.length<780&&this.live.push({...wy,...e,age:0})}draw(e){this.write({...wy,...e},e.size??wy.size,e.alpha??1)}begin(e){this.count=0,this.dt=e}write(e,t,n){if(this.count>=Ty)return;let r=this.count++;this.place.setXYZW(r,e.x,e.y,e.z,t),this.tint.setXYZW(r,e.color[0],e.color[1],e.color[2],n),this.extra.setXYZW(r,e.rot,e.cell,e.add,e.stretch)}end(e){let t=0;for(let n of this.live){if(n.age+=e,n.age>=n.life)continue;let r=Math.exp(-n.drag*e);n.vx*=r,n.vy=n.vy*r-n.gravity*e,n.vz*=r,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.y<.03&&n.gravity>0&&(n.y=.03,n.vy*=-.3),n.rot+=n.spin*e;let i=n.age/n.life,a=Math.min(1,n.age/.05)*(1-i*i);this.write(n,n.size+n.grow*i,n.alpha*a),this.live[t++]=n}this.live.length=t,this.geo.instanceCount=this.count,this.place.needsUpdate=this.tint.needsUpdate=this.extra.needsUpdate=!0}clear(){this.live.length=0}},Z={gold:[1,.78,.36],cream:[1,.93,.78],green:[.55,.95,.42],coral:[1,.5,.36],rose:[.98,.48,.56],sky:[.45,.78,1],lilac:[.86,.72,1],moon:[.72,.86,1],red:[1,.36,.3],mustard:[1,.76,.28],flax:[.95,.86,.66],white:[1,1,1]},e2=new bl(1,1).rotateX(-Math.PI/2),t2=new bl(1,1).translate(.5,0,0).rotateX(-Math.PI/2),n2=new xl(1,36,14,0,Math.PI*2,0,Math.PI/2),r2=new bl(1,1),i2=new bl(1,1).translate(0,.5,0),a2=new bl(1,1,24,16),o2=new bl(1,1).deleteAttribute(`normal`),s2=40,c2=class{mesh;pos=new us(new Float32Array(240),3);constructor(e,t){let n=new ec,r=new Float32Array(160),i=[];for(let e=0;e<s2;e++)r.set([e/39,0,e/39,1],e*4),e&&i.push(e*2-2,e*2-1,e*2,e*2,e*2-1,e*2+1);n.setAttribute(`position`,this.pos.setUsage(or)),n.setAttribute(`uv`,new us(r,2)),n.setIndex(i),this.mesh=new W(n,yy(e)),this.mesh.material.uniforms.color.value.setRGB(...t),this.mesh.frustumCulled=!1}shape(e,t,n){for(let r=0;r<s2;r++){let i=r/39;e(i,l2),e(Math.min(1,i+.02),u2),e(Math.max(0,i-.02),d2),f2.subVectors(u2,d2).cross(n),f2.lengthSq()<1e-9&&f2.set(0,0,1),f2.normalize().multiplyScalar(t(i)/2),this.pos.setXYZ(r*2,l2.x-f2.x,l2.y-f2.y,l2.z-f2.z),this.pos.setXYZ(r*2+1,l2.x+f2.x,l2.y+f2.y,l2.z+f2.z)}this.pos.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},l2=new V,u2=new V,d2=new V,f2=new V,p2=class{group=new xa;particles;view=new V(0,1,1);tilt=new Cr;running=[];kept=[];time=0;constructor(e){this.particles=e}run(e,t,n=()=>{}){this.running.push({age:0,life:e,update:t,end:n})}update(e){this.time+=e;let t=this.running;this.running=[];for(let n of t)n.age+=e,n.age>=n.life?(n.update(1,n.life,e),n.end()):(n.update(n.age/n.life,n.age,e),this.running.push(n))}clear(){for(let e of this.running)e.end();this.running=[],this.particles.clear()}ground(e,t,n,r,i,a,o=0,s=5){let c=new W(e===_y.cone?t2:e2,vy(e));c.position.set(t,.01,n),c.rotation.y=o,c.scale.set(r,1,r),c.renderOrder=s,c.frustumCulled=!1;let l=c.material.uniforms;l.color.value.setRGB(...i),this.group.add(c),this.run(a,t=>{l.t.value=t,l.time.value=this.time,e===_y.heal&&(l.opacity.value=Math.min(1,t*12,(1-t)*6))},()=>{c.removeFromParent(),c.material.dispose()})}shock(e,t,n,r,i=.5){this.ground(_y.shock,e,t,n,r,i)}burst(e,t,n,r,i=.4){this.ground(_y.burst,e,t,n,r,i)}puffs(e,t,n,r,i,a=.26){for(let o=0;o<r;o++){let s=o/r*Math.PI*2+Math.random()*.6,c=i*(.6+Math.random()*.6);this.particles.emit({x:e,y:t,z:n,vx:Math.cos(s)*c,vz:Math.sin(s)*c*.7,vy:.4+Math.random()*.8,drag:4.5,life:.45+Math.random()*.3,size:a,grow:a*.9,rot:Math.random()*6,spin:(Math.random()-.5)*3,cell:X.puff,add:0,alpha:.85,color:[1,.97,.93]})}}sparks(e,t,n,r,i,a,o=X.sparkle,s=.2){for(let c=0;c<r;c++){let r=Math.random()*Math.PI*2,c=i*(.4+Math.random()*.8);this.particles.emit({x:e,y:t,z:n,vx:Math.cos(r)*c,vy:Math.sin(r)*c*.8+.6,vz:(Math.random()-.5)*c*.4,drag:3.5,gravity:1.5,life:.35+Math.random()*.35,size:s*(.6+Math.random()*.7),rot:Math.random()*3,spin:(Math.random()-.5)*8,cell:o,color:a})}}impact(e,t,n,r,i,a,o){let s=this.particles,c=.28+i*.62;s.emit({x:e,y:t,z:n,life:.1,size:c,grow:.2,rot:Math.random()*3,color:a,cell:X.pow,add:.1,alpha:.9}),i>.3&&s.emit({x:e,y:t,z:n,life:.16,size:c*1.2,grow:.4,color:a,cell:X.dot,alpha:.4});let l=1+Math.round(i*7);for(let o=0;o<l;o++){let o=(Math.random()-.5)*2.1+(r<0?Math.PI:0),c=3.4+i*4+Math.random()*1.5;s.emit({x:e+Math.cos(o)*.12,y:t+Math.sin(o)*.12,z:n,vx:Math.cos(o)*c,vy:Math.sin(o)*c,drag:7,life:.2,size:.34+i*.3,rot:o,cell:X.streak,color:a})}this.stuffing(e,t,n,r,Math.round(i*4),1.5+i*2),o&&s.emit({x:e,y:t,z:n,life:.24,size:.3,grow:1.5,cell:X.ring,color:Z.white,alpha:.8})}stuffing(e,t,n,r,i,a){for(let o=0;o<i;o++)this.particles.emit({x:e,y:t,z:n,vx:r*a*(.3+Math.random()*.9)+(Math.random()-.5),vy:1.4+Math.random()*1.8,vz:(Math.random()-.5)*1.2,gravity:7,drag:1.2,life:.55+Math.random()*.35,size:.09+Math.random()*.09,spin:(Math.random()-.5)*9,cell:X.tuft,add:0})}bits(e,t,n,r,i,a,o=2.6,s=.2,c=0){for(let l=0;l<r;l++){let r=Math.random()*Math.PI*2;this.particles.emit({x:e,y:t,z:n,vx:Math.cos(r)*o*(.4+Math.random()*.7),vy:1.6+Math.random()*2,vz:Math.sin(r)*o*.5,gravity:7.5,drag:1,life:.7+Math.random()*.3,size:s*(.7+Math.random()*.6),rot:Math.random()*6,spin:(Math.random()-.5)*12,cell:i,color:a,add:c})}}swipe(e){let t=new W(e.flat?e2:r2,by()),n=t.material.uniforms;n.from.value=e.from,n.sweep.value=e.sweep,n.width.value=e.width??.42,n.claws.value=+!!e.claws,n.color.value.setRGB(...e.color),t.position.set(e.x,e.y,e.z);let r=e.radius*2;t.scale.set(r*e.facing,e.flat?1:r,e.flat?r:1),e.flat||t.quaternion.copy(this.tilt),t.renderOrder=e.flat?30:2200,t.frustumCulled=!1,this.group.add(t),this.run(e.life??.26,e=>n.t.value=e,()=>{t.removeFromParent(),t.material.dispose()})}trace(e,t,n=.2,r=.5){let i=new W(e.sprite.geometry,e.sprite.material.clone());i.position.copy(e.sprite.position),i.quaternion.copy(e.sprite.quaternion),i.renderOrder=e.sprite.renderOrder-1,i.frustumCulled=!1;let a=i.material.uniforms;a.map.value=e.sprite.material.uniforms.map.value,a.flash.value=1.24,a.flashColor.value=new U(...t),this.group.add(i),this.run(n,e=>a.opacity.value=r*(1-e),()=>{i.removeFromParent(),i.material.dispose()})}beam(e,t,n,r,i=.9){let a=new W(i2,xy()),o=a.material.uniforms;o.color.value.setRGB(...r),a.position.set(e,0,t),a.scale.set(n,5,1),a.quaternion.copy(this.tilt),a.renderOrder=95+t*10,a.frustumCulled=!1,this.group.add(a),this.run(i,e=>o.t.value=e,()=>{a.removeFromParent(),a.material.dispose()})}quilt(e,t,n,r,i=.95){let a=new W(a2,Sy()),o=a.material.uniforms;o.size.value.set(n,r),a.position.set(e,0,t),a.renderOrder=2300,a.frustumCulled=!1,this.group.add(a),this.run(i,e=>o.t.value=e,()=>{a.removeFromParent(),a.material.dispose()})}tether(e,t,n,r){let i=new c2(`yarn`,r.line);i.mesh.renderOrder=2450,i.mesh.material.uniforms.len.value=2,this.group.add(i.mesh);let a=new V;this.run(e,(e,o)=>{let s=r.show?.()??!0;if(i.mesh.visible=s,!s)return;let c=t();n(e,a),i.shape((e,t)=>{t.lerpVectors(c,a,e),t.y-=(r.sag??.12)*4*e*(1-e)},()=>.06,this.view),this.particles.draw({x:a.x,y:a.y,z:a.z+.02,size:r.size,cell:r.cell,color:r.color,add:0,rot:o*9})},()=>i.dispose())}dome(e,t,n,r){let i=new W(n2,Y());i.frustumCulled=!1;let a=i.material.uniforms;this.group.add(i);let o=0,s=e.shield,c=!1;this.run(n,(l,u,d)=>{let f=r()&&u<n-.25;if(o+=(+!!f-o)*Math.min(1,d*(f?14:18)),e.shield<s-.001&&(a.hit.value=1),!f&&!c&&(c=!0,u<n-.3))for(let n=0;n<22;n++){let n=Math.random()*Math.PI*2,r=Math.random(),i=t*Math.sqrt(1-r*r);this.particles.emit({x:e.x+Math.cos(n)*i,y:r*t*.9,z:e.z+Math.sin(n)*i,vx:Math.cos(n)*2.4,vy:1+Math.random(),vz:Math.sin(n)*1.4,gravity:5,drag:1.5,life:.6,size:.26,spin:6,cell:X.shard,color:Z.gold})}s=e.shield,a.hit.value=Math.max(0,a.hit.value-d*5),a.time.value=this.time,a.opacity.value=o*(.62+.6*Math.exp(-u*1.6));let p=t*(1+.12*Math.exp(-u*7)*Math.sin(u*26))*(.35+.65*Math.min(1,u*7));i.scale.set(p,p*.86,p*.92),i.position.set(e.x,0,e.z),i.renderOrder=106+e.z*10},()=>{i.removeFromParent(),i.material.dispose()})}toss(e,t,n,r,i,a){let o=new c2(`light`,i.trail);o.mesh.renderOrder=2500,this.group.add(o.mesh);let s=(n,i)=>{let a=t();i.lerpVectors(e,a,n),i.y+=r*4*n*(1-n)},c=!1;this.run(n+.16,(e,t)=>{let r=Math.min(1,t/n),l=Math.max(0,(t-.16)/n);o.shape((e,t)=>s(l+(r-l)*e,t),e=>(i.width??.2)*e,this.view),r<1?(s(r,m2),this.particles.draw({x:m2.x,y:m2.y,z:m2.z,size:i.size,cell:i.cell,color:i.color,add:i.add,rot:i.spin===void 0?Math.sin(t*7)*.5:t*i.spin}),Math.random()<.5&&this.particles.emit({x:m2.x,y:m2.y,z:m2.z,vy:.2,life:.4,size:.11,color:i.trail,cell:X.sparkle})):c||(c=!0,a?.())},()=>o.dispose())}warm(){if(this.kept.length>0)return;let e=(e,t)=>{let n=new W(e,t);n.scale.setScalar(.001),n.frustumCulled=!1,n.onAfterRender=()=>n.visible=!1,this.group.add(n),this.kept.push(n)};for(let t of Object.values(_y))e(e2,vy(t));e(o2,yy(`light`)),e(o2,yy(`yarn`)),e(n2,Y()),e(r2,by()),e(i2,xy()),e(a2,Sy()),e(r2,hy()),e(r2,gy())}dispose(){this.clear();for(let e of this.kept)e.removeFromParent(),e.material.dispose();this.kept.length=0}},m2=new V,h2=60/144,g2=12+h2*2,_2=6+h2*2,v2=1.45,y2=e=>e-5.5,b2=e=>e-2.5,x2=e=>e/2/Math.tan(24*Math.PI/360);function S2(e,t,n,r,i){let a=Math.sin(e.pitch),o=Math.cos(e.pitch),s=r-a*e.dist,c=i-o*e.dist,l=-s*a-c*o,u=x2(t.h)/l;return{x:t.w/2+n*u-e.ox,y:t.h/2-(s*o-c*a)*u-e.oy,scale:u}}function C2(e,t,n,r){let i=x2(t.h),a=(n+e.ox-t.w/2)/i,o=-(r+e.oy-t.h/2)/i,s=Math.sin(e.pitch),c=Math.cos(e.pitch),l=-s+o*c,u=-c-o*s;if(l>=-1e-4)return null;let d=s*e.dist/-l;return{x:a*d,z:c*e.dist+u*d}}var w2={x0:-g2/2,x1:g2/2,z0:-_2/2,z1:_2/2},T2=.9166666666666667;function E2(e,t,n,{x0:r,x1:i,z0:a,z1:o}=w2){let s=[[r,0,a],[i,0,a],[r,0,o],[i,0,o],[(r+i)/2,v2*Math.cos(n),a+T2-v2*Math.sin(n)]],c=t=>{let r=s.map(r=>S2({pitch:n,dist:t,ox:0,oy:0},e,...r)),i=r.map(e=>e.x),a=r.map(e=>e.y);return{l:Math.min(...i),r:Math.max(...i),t:Math.min(...a),b:Math.max(...a)}},l=8,u=120;for(let e=0;e<40;e++){let e=(l+u)/2,n=c(e);n.r-n.l<=t.right-t.left&&n.b-n.t<=t.bottom-t.top?u=e:l=e}let d=c(u);return{pitch:n,dist:u,ox:(d.l+d.r)/2-(t.left+t.right)/2,oy:(d.t+d.b)/2-(t.top+t.bottom)/2}}var e4={enter:.35,greet:1.2,go:2.45,push:3.15,cheer:4.9,leave:5.4,seat:6.6,done:7.23},t4=.07,n4=.36,r4=.5,i4=1.05,a4=[0,1,2,1],o4=3,s4=[4,5,6,5],c4=s4[0],l4=11,u4=(e,t)=>e[Math.floor(Math.max(0,t)*l4)%e.length],d4=-g2/2,f4=g2/2,p4=d4+1.15,m4=.09,h4=.012,g4=1.85,_4=[{line:[0,3.7],z:2.95,lag:0,stop:9,exit:[0,.7],wait:0},{line:[-2.35,3.5],z:1.25,lag:.05,stop:5,exit:[11,2.4],wait:.22},{line:[2.35,3.5],z:2.1,lag:.6,stop:-1.6,exit:[-11,2.5],wait:.14},{line:[-4.7,3.5],z:-.45,lag:0,stop:2.3,exit:[11,-.2],wait:.3},{line:[4.7,3.5],z:.4,lag:.55,stop:-3.6,exit:[-11,1.4],wait:.26},{line:[-3,1.5],z:-3,lag:.5,stop:-4.7,exit:[-11,-3.4],wait:0},{line:[0,1.5],z:-1.3,lag:.5,stop:-.7,exit:[-11,-1],wait:.36},{line:[3,1.5],z:-2.15,lag:.05,stop:4.8,exit:[11,-3],wait:.07}],v4=e=>Math.min(1,Math.max(0,e)),y4=e=>e*e*(3-2*e),b4=(e,t,n)=>e+(t-e)*n,x4=class{group=new xa;edge=p4;radius=0;t=0;waited=0;heroes;roll;end;fx;hooks;picture;dust=0;constructor(e,t,n,r){this.fx=n,this.hooks=r,this.picture=t,this.roll=new W(new yl(1,1,_2,40,1,!0).rotateX(Math.PI/2),py(`
      varying vec3 vN;
      varying vec3 vP;
      void main() {
        vN = normal;
        vP = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,`
      uniform float edge;
      uniform float radius;
      varying vec3 vN;
      varying vec3 vP;
      float rand(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        float around = atan(vP.y, vP.x) + 1.5707963;
        if (around < 0.0) around += 6.2831853;
        float s = edge + radius * around;
        float band = floor(s / 1.05);
        float f = fract(s / 1.05);
        float tone = mod(band, 3.0);
        vec3 c = tone < 0.5 ? vec3(0.62, 0.30, 0.26) : tone < 1.5 ? vec3(0.80, 0.62, 0.38) : vec3(0.38, 0.45, 0.42);
        // 毛毡的绒感和小圆点
        c *= 0.93 + 0.12 * rand(floor(vec2(s, vP.z) * 26.0));
        vec2 g = fract(vec2(f * 3.0, vP.z * 2.6 + mod(floor(f * 3.0), 2.0) * 0.5)) - 0.5;
        c = mix(c, vec3(0.98, 0.92, 0.80), 0.42 * smoothstep(0.17, 0.12, length(g)));
        // 拼缝的针脚
        float seam = min(f, 1.0 - f) * 1.05;
        c *= 0.72 + 0.28 * smoothstep(0.0, 0.05, seam);
        float stitch = step(0.42, fract(vP.z * 4.0));
        c = mix(c, vec3(1.0, 0.94, 0.80), 0.85 * stitch * smoothstep(0.03, 0.015, abs(seam - 0.09)));
        // 两头包着深色的滚边
        float hem = smoothstep(0.36, 0.33, 3.4167 - abs(vP.z));
        c = mix(c, vec3(0.42, 0.24, 0.17), hem);
        vec3 n = normalize(vN);
        float light = 0.36 + 0.72 * max(0.0, dot(n, normalize(vec3(-0.35, 0.85, 0.4)))) + 0.10 * max(0.0, n.x);
        gl_FragColor = vec4(c * light, 1.0);
      }
    `,{edge:{value:0},radius:{value:.5}},0)),this.roll.renderOrder=50,this.end=new W(new vl(1,40).translate(0,0,_2/2),py(my,`
      uniform float edge;
      uniform float radius;
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float around = atan(p.y, p.x) + 1.5707963;
        if (around < 0.0) around += 6.2831853;
        float layer = (length(p) - 1.0) * radius / 0.075 - around / 6.2831853;
        float f = fract(layer);
        vec3 c = mix(vec3(0.86, 0.68, 0.44), vec3(0.42, 0.24, 0.17), smoothstep(0.55, 0.75, f) * smoothstep(1.0, 0.9, f));
        float light = 0.62 + 0.26 * p.y;
        gl_FragColor = vec4(c * light, 1.0);
      }
    `,{edge:{value:0},radius:{value:.5}})),this.end.renderOrder=51,this.group.add(this.roll,this.end);let i=new bl(1,1).rotateX(-Math.PI/2),a=new bl(1,1).translate(0,.5,0);this.heroes=e.slice(0,_4.length).map((e,t)=>{let n=new W(a,py(`
      uniform float cell;
      uniform float lean;
      varying vec2 vUv;
      void main() {
        vUv = (vec2(mod(cell, 8.0), 6.0 - floor(cell / 8.0)) + clamp(uv, 0.004, 0.996)) / vec2(8.0, 7.0);
        vec3 p = position;
        p.x += p.y * lean;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,`
      uniform sampler2D map;
      uniform float opacity;
      varying vec2 vUv;
      void main() {
        gl_FragColor = texture2D(map, vUv) * opacity;
      }
    `,{map:{value:null},cell:{value:0},lean:{value:0},opacity:{value:1}})),r=new W(i,py(my,`
      uniform float opacity;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float a = 0.6 * opacity * exp(-dot(p, p) * 3.6) * smoothstep(1.0, 0.8, length(p));
        gl_FragColor = vec4(vec3(0.05, 0.03, 0.05) * a, a);
      }
    `,{opacity:{value:1}}));return n.visible=r.visible=!1,n.frustumCulled=r.frustumCulled=!1,this.group.add(r,n),{mark:_4[t],sprite:n,shadow:r,avatar:e,y:0,gone:!1}}),this.spread()}get skippable(){return this.t>.8}get self(){let{x:e,z:t}=this.heroes[0].shadow.position;return{x:e,y:this.heroes[0].y+g4*.42,z:t,size:g4}}spread(){this.radius=Math.sqrt(h4+Math.max(0,f4-this.edge)*m4/Math.PI);for(let e of[this.roll,this.end])e.position.set(this.edge,this.radius,0),e.scale.set(this.radius,this.radius,1),e.material.uniforms.edge.value=this.edge,e.material.uniforms.radius.value=this.radius,e.visible=this.edge<f4-.02}update(e,t){let n=this.picture();if(!n){this.waited+=e,this.waited>3&&this.hooks.done();return}let r=this.t;this.t+=e;let{t:i}=this,a=e=>r<e&&i>=e,o=v4((i-e4.push)/(e4.cheer-e4.push)),s=this.edge;this.edge=b4(p4,f4,y4(o)),this.spread();let c=this.edge-s;if(c>0&&(this.dust+=c,this.dust>.5&&(this.dust=0,this.fx.puffs(this.edge+this.radius,.05,(Math.random()-.5)*_2,3,1.1,.2))),this.heroes.forEach((e,r)=>this.act(e,r,n,t,a)),a(e4.greet)&&ie(`cheer`,{gain:.6}),a(e4.go)&&ie(`jump`),a(e4.push)&&ie(`roll`,{gain:.9}),a(e4.push+.8)&&ie(`roll`,{gain:.8,rate:1.12}),a(e4.cheer)){ie(`chime_big`),this.hooks.shake(.35),this.fx.puffs(f4-.2,.05,-1.6,8,2,.26),this.fx.puffs(f4-.2,.05,1.6,8,2,.26);for(let e of[-3.6,0,3.6])this.fx.sparks(e,.7,0,9,3.2,Z.gold,X.star,.24)}if(a(e4.seat)){let{x:e,y:t,z:n}=this.self;ie(`leap`),this.fx.sparks(e,t,n,14,2.6,Z.gold,X.star,.24),this.fx.puffs(e,.1,n,8,1.6,.26),this.hooks.seat()}a(e4.done)&&this.hooks.done()}act(e,t,n,r,i){let{t:a}=this,{mark:o}=e,s=t===0,c=e4.enter+t*3%8*t4,l=e4.go+t%4*.04,u=e4.leave+o.wait,d=(e,t)=>Math.min(o.stop,e-t*.86-.72-o.lag),[f,p]=o.line,m=0,h=u4(a4,a+t*.13),g=1,_=0,v=0,y=1,b=e=>e<0||e>.24?0:.2*Math.sin(e/.24*Math.PI);if(a<c)y=0;else if(a<l){let e=v4((a-c)/n4);if(m=2.6*(1-e*e),y=v4(e*4),v=b(a-c-n4),i(c+n4)&&(ie(`pop`,{gain:.7,rate:.9+t*.05}),this.fx.puffs(f,.05,p,6,1.4,.22)),a>e4.greet){let e=v4((a-e4.greet-t%4*.06)/.4);m=.4*Math.sin(e*Math.PI)}}else if(a<l+r4){let e=(a-l)/r4;f=b4(f,d(p4,this.radius),y4(e)),p=b4(p,o.z,y4(e)),m=1.7*Math.sin(e*Math.PI),h=e>.8?o4:c4,e<=.8&&(g=-1)}else if(a<u||s){p=o.z,f=d(this.edge,this.radius);let e=f>=o.stop||a>=e4.cheer;if(e||(h=o4),v=b(a-l-r4),!e){let e=Math.sin((a-e4.push)*17+t*1.9);if(a<e4.push){let e=v4((a-(e4.push-.2))/.2);f-=.16*Math.sin(e*Math.PI),_=-.12*Math.sin(e*Math.PI)}else m=.09*Math.abs(e),_=.1+.05*e}let n=a-e4.cheer-t%3*.05;if(n>0&&n<.38&&(m=.5*Math.sin(n/.38*Math.PI)),s&&a>e4.leave){let e=v4((a-e4.leave)/.46);f=b4(f,o.exit[0],y4(e)),p=b4(p,o.exit[1],y4(e)),m=1.1*Math.sin(e*Math.PI),e<1&&(h=c4,g=Math.sign(o.exit[0]-f)||-1),v=b(a-e4.leave-.46),a>e4.seat&&(y=0)}}else{let e=v4((a-u)/i4),[n,r]=o.exit,s=Math.min(o.stop,f4-.8),c=e*e*.5+e*.5,l=(a-u)*l4;f=b4(s,n,c),p=b4(o.z,r,c),h=u4(s4,a-u),g=Math.sign(n-s),_=.08,m=.16*(.5+.5*Math.cos((l-.5)*Math.PI));for(let e of[1,3,5,7])i(u+e/l4)&&this.fx.puffs(f-g*.4,.05,p,2,.9,.18);y=e>=1?0:1,i(u)&&ie(`step`,{gain:.8,rate:1+t*.04})}e.y=m;let{sprite:x,shadow:S}=e;if(x.visible=S.visible=y>0,S.position.set(f,.01,p),y<=0)return;let C=x.material.uniforms;C.map.value=n,C.cell.value=h*8+e.avatar,C.opacity.value=y,C.lean.value=_,x.position.set(f,m,p),x.quaternion.copy(r),x.scale.set(g4*g*(1+v),g4*(1-v),1),x.renderOrder=100+p*10;let w=1.5*(1-Math.min(.5,m*.2));S.renderOrder=60,S.scale.set(w,1,w*.5),S.material.uniforms.opacity.value=y*(1-Math.min(.7,m*.3))}dispose(){this.group.removeFromParent(),this.group.traverse(e=>{e instanceof W&&(e.geometry.dispose(),e.material.dispose())})}},Q={idle:0,runA:1,runB:2,hurt:3,windup:4,strike:5,follow:6,cheer:7,charge:8,release:9,finish:10,sleep:11,ready:12,swing:13,impact:14,recover:15,flinch:16,buckle:17,stagger:18,brace:19,coil:20,launch:21,settle:22},S4={x:0,y:0,z:0,lean:0,bend:0,head:0,rot:0,s:0,big:0},C4=Object.keys(S4),w4={lin:e=>e,in:e=>e*e*e,out:e=>1-(1-e)**3,io:e=>e*e*(3-2*e),snap:e=>1-2**(-9*e),back:e=>1+2.7*(e-1)**3+1.7*(e-1)**2};function $(e,...t){let n={},r=[];for(let[e,i]of t){i.pose&&r.push({t:e,pose:Q[i.pose]});for(let t of C4){let r=i[t];r!==void 0&&(n[t]??=e>0?[{t:0,v:0,ease:`lin`}]:[]).push({t:e,v:r,ease:i.ease??`io`})}}for(let t of Object.values(n))t.at(-1).t<e&&t.push({t:e,v:0,ease:`io`});return{dur:e,tracks:n,poses:function(e,t){let n=[],r=(e,t)=>n.push({t:e,pose:Q[t]});return e.forEach(({t:i,pose:a},o)=>{let s=e[o-1]?.pose??Q.idle,c=i-(e[o-1]?.t??0),l=e[o+1],u=(l?.t??t)-i,d=!l||l.pose===Q.idle||l.pose===Q.finish;switch(a){case Q.windup:r(i,`ready`),r(i+Math.min(.08,u*.4),`windup`);break;case Q.strike:c>.03&&s!==Q.follow&&r(i-Math.min(.055,c*.4),`swing`),r(i,`strike`),u>.1&&r(i+Math.min(.07,u*.5),`impact`);break;case Q.follow:r(i,`follow`),d&&u>.12&&r(i+u*.55,`recover`);break;case Q.charge:r(i,`brace`),r(i+u*.28,`charge`),r(i+u*.62,`coil`);break;case Q.release:c>.03&&s!==Q.release&&r(i-Math.min(.06,c*.3),`launch`),r(i,`release`),d&&u>.12&&r(i+u*.6,`settle`);break;default:n.push({t:i,pose:a})}}),n}(r,e)}}var T4=e=>e-Math.floor(e),E4=e=>Math.floor(e)%2==1,e3=e=>4*e*(1-e),t3=e=>Math.exp(-e*9),n3=(e=2.6,t=.13,n=.07)=>({steps:e,dust:.5,thud:.25,pose:(e,r)=>{let i=T4(e);return r.y=t*e3(i),r.s=.06*e3(i)-.12*t3(i),r.lean=.12,r.rot=(E4(e)?1:-1)*n*Math.sin(i*Math.PI),r.head=-.1*Math.sin(i*Math.PI*2),E4(e)?Q.runB:Q.runA}}),r3=(e=1.5,t=.42)=>({steps:e,dust:.9,thud:.35,pose:(e,n)=>{let r=T4(e);return n.y=t*e3(Math.min(1,r/.86)),n.s=r<.86?.16*Math.sin(r*Math.PI):-.2,n.lean=.16-.26*r,n.rot=.12-.26*r,n.head=.16*(r-.5),r<.55?Q.runA:Q.runB}}),i3=(e=3,t=.17)=>({steps:e,dust:.35,thud:.2,pose:(e,n)=>{let r=T4(e),i=E4(e)?1:-1;return n.rot=i*t*Math.sin(r*Math.PI),n.y=.07*e3(r),n.s=-.05*t3(r),n.head=-i*t*.8*Math.sin(r*Math.PI),E4(e)?Q.runB:Q.runA}}),a3=(e=.24)=>({steps:2,dust:0,thud:0,pose:(t,n)=>{let r=T4(t);return n.y=e+.07*Math.sin(t*Math.PI*2),n.lean=.22,n.head=-.12,n.s=.05*Math.sin(r*Math.PI*2),E4(t)?Q.runB:Q.runA}}),o3=(e=1.35,t=.3)=>({steps:e,dust:.8,thud:.2,pose:(e,n)=>{let r=T4(e);return n.y=t*e3(r),n.rot=.2*(r-.42),n.s=-.1*Math.sin(r*Math.PI)+.06,n.lean=.1,n.head=-.16*(r-.5),r<.58?Q.runA:Q.runB}}),s3=(e=1.8)=>({steps:e,dust:1.3,thud:.7,pose:(e,t)=>{let n=T4(e),r=E4(e)?1:-1;return t.y=.11*Math.sin(Math.min(1,n*1.3)*Math.PI),t.s=-.15*t3(n)+.03,t.rot=r*.09*Math.sin(n*Math.PI),t.lean=.08,t.head=.12*t3(n),E4(e)?Q.runB:Q.runA}}),{cream:c3,gold:l3,coral:u3,rose:d3,sky:f3,lilac:p3,moon:m3,mustard:h3,flax:g3,white:_3,red:v3,green:y3}=Z,b3=(e,t,n=.85,r=.46)=>e.fx.swipe({x:e.toy.wx+e.dx*.18,y:e.toy.height*.42,z:e.toy.wz+.12,radius:n,from:2,sweep:-2.7,color:t,facing:e.toy.facing,width:r,life:.24}),x3=(e,t,n=.95,r=Math.PI,i=-Math.PI*1.35,a=.35)=>e.fx.swipe({x:e.toy.wx,y:a,z:e.toy.wz,radius:n,from:r,sweep:i,color:t,facing:e.toy.facing,width:.5,life:.3,flat:!0}),S3=(e,t,n,r,i=!1)=>e.fx.swipe({x:e.toy.wx+e.dx*.3,y:e.toy.height*.45,z:e.toy.wz+.12,radius:.62,from:n,sweep:r,color:t,facing:e.toy.facing,width:i?.44:.36,life:.2,claws:i}),C3=(e,t,n,r=X.fist,i=.34)=>{let a=e.hand(n,.2);e.fx.particles.emit({x:a.x+e.dx*.22,y:a.y,z:a.z+.1,vx:e.dx*3.4,vz:e.dz*3.4,drag:9,life:.16,size:.9,stretch:1.1,rot:e.dx<0?Math.PI:0,cell:X.streak,color:t,alpha:.9}),e.fx.particles.emit({x:a.x+e.dx*.2,y:a.y,z:a.z+.16,vx:e.dx*3.6,vz:e.dz*3.6,drag:9,life:.17,size:i,grow:.1,cell:r,color:_3,add:0,stretch:e.toy.facing})},w3=(e,t=6,n=1.8)=>e.fx.puffs(e.toy.wx,.08,e.toy.wz,t,n,.22),T3=(e,t=.12)=>{let n=e.aim(.5);e.foe.hurt(t,e.dx,e.dz),e.fx.particles.emit({x:n.x-e.dx*.2,y:n.y,z:n.z+.15,life:.12,size:.42,cell:X.pow,color:_3,add:.25})},E3={"button-eye":{size:1.14,weight:1.3,neck:.46,ready:.035,gait:n3(2.4,.11,.08),fall:`back`,bits:{cell:X.button,color:h3},fidget:$(1.7,[.3,{rot:.1,head:.2,ease:`back`}],[.9,{rot:.1,head:.24}],[1.25,{rot:-.05,head:-.1}]),attacks:[{clip:$(.68,[0,{pose:`windup`}],[.2,{x:-.16,y:.16,lean:-.24,s:.2,head:-.25,ease:`out`}],[.27,{pose:`strike`,x:1,y:0,lean:.24,s:-.24,head:.2,ease:`in`}],[.4,{pose:`follow`,x:.7,y:.14,s:.12,lean:-.08,rot:0}],[.52,{x:.2,y:0,s:-.08}],[.55,{pose:`idle`}]),hit:.27,sound:`hit_heavy`,color:c3,heft:.6,play:e=>{e.at(.21,()=>b3(e,c3)),e.at(.27,()=>w3(e,5))}},{clip:$(.66,[0,{pose:`idle`,s:0}],[.12,{x:-.1,lean:-.14,s:-.1,rot:-.1}],[.18,{pose:`follow`,x:.9,lean:.2,rot:.12,ease:`in`}],[.29,{pose:`idle`,x:.55,lean:-.06,rot:-.1}],[.35,{pose:`follow`,x:1,lean:.24,rot:.16,s:-.08,ease:`in`}],[.5,{x:.3,rot:0,s:.05}],[.54,{pose:`idle`}]),hit:.35,sound:`hit_soft`,color:c3,heft:.4,play:e=>{e.at(.15,()=>C3(e,c3,.5)),e.at(.18,()=>(e.sound(`hit_soft`,.5),T3(e))),e.at(.31,()=>C3(e,c3,.42))}}]},curly:{size:1.14,weight:1.35,neck:.5,ready:.03,gait:n3(3,.09,.11),fall:`sit`,bits:{cell:X.tuft,color:_3},fidget:$(1.6,[.35,{head:-.22,s:.06}],[.5,{head:-.05,s:-.04,ease:`out`}],[1,{rot:.05}]),attacks:[{clip:$(.72,[0,{pose:`windup`}],[.1,{x:-.12,lean:.06,s:-.12}],[.16,{x:-.06,s:-.06}],[.23,{x:-.22,lean:.12,s:-.16,head:.2}],[.3,{pose:`strike`,x:1,lean:.3,s:-.1,y:0,head:.16,ease:`in`}],[.4,{pose:`follow`,x:.78,y:.12,head:-.35,s:.12,lean:-.1,ease:`out`}],[.52,{x:.3,y:0,head:.12,s:-.06}],[.6,{pose:`idle`}]),hit:.3,sound:`headbutt`,color:c3,heft:.6,play:e=>{for(let t of[.05,.14])e.at(t,()=>e.fx.particles.emit({x:e.toy.wx-e.dx*.1,y:.08,z:e.toy.wz+.1,vx:-e.dx*2.4,vy:.8,drag:4,life:.4,size:.18,grow:.2,cell:X.puff,add:0,alpha:.8}));e.at(.26,()=>C3(e,c3,.5,X.tuft,.2))}},{clip:$(.64,[0,{pose:`idle`}],[.16,{x:-.18,rot:-.16,s:-.08,lean:-.1}],[.23,{pose:`strike`,x:1,rot:.2,lean:.2,s:-.12,ease:`in`}],[.36,{pose:`idle`,x:.6,rot:-.12,s:.08}],[.5,{x:.15,rot:.05}]),hit:.23,sound:`hit_heavy`,color:c3,heft:.5,play:e=>e.at(.2,()=>w3(e,5,2.2))}]},"warm-mitten":{size:1.06,weight:.95,neck:.5,ready:.03,gait:i3(3.2,.2),fall:`back`,bits:{cell:X.thread,color:v3},fidget:$(1.7,[.25,{s:-.06,rot:.06}],[.45,{s:.02,rot:-.06}],[.65,{s:-.06,rot:.06}],[.85,{s:.02,rot:-.06}],[1.2,{head:-.18}]),attacks:[{clip:$(.86,[0,{pose:`windup`}],[.2,{x:-.1,rot:-.24,lean:-.12,s:.06,ease:`out`}],[.28,{pose:`strike`,x:.12,rot:.2,lean:.24,s:-.12,ease:`in`}],[.52,{rot:.1,lean:.12,s:0}],[.6,{pose:`follow`,x:-.14,rot:-.18,s:-.1,ease:`snap`}],[.76,{x:0,rot:.05}]),hit:.27,sound:`slap`,color:u3,heft:.35,shoot:e=>{let t=.1+e.dist*.045;return e.at(.28,()=>{e.sound(`whoosh_heavy`);let n=t*2.1,r=.62,i=()=>e.hand(.4,r);e.fx.tether(n,i,(t,n)=>{r=.62-.36*Math.min(1,Math.max(0,(t-.5)/.2));let a=t<.48?1-(1-t/.48)**2:1-((t-.48)/.52)**1.6;n.lerpVectors(i(),e.aim(.55),a),n.y+=(t<.48?.35:.1)*4*a*(1-a)},{cell:X.mitten,size:.52,color:_3,line:v3,show:()=>e.toy.performing(e.clip)})}),.28+t}}]},"crooked-bow":{size:1.2,weight:.95,neck:.55,ready:.075,gait:r3(1.5,.4),fall:`roll`,bits:{cell:X.bow,color:_3},fidget:$(1.5,[.14,{y:.1}],[.28,{y:0,s:-.08}],[.42,{y:.1}],[.56,{y:0,s:-.08}],[.95,{head:.2}],[1.2,{head:-.05}]),attacks:[{clip:$(.6,[0,{pose:`windup`}],[.12,{x:-.1,lean:-.1,rot:-.1,s:-.06}],[.17,{pose:`strike`,x:.95,lean:.22,rot:.1,ease:`in`}],[.26,{x:.7,lean:0,rot:-.12,s:-.05}],[.31,{pose:`follow`,x:1.04,lean:.26,rot:.16,ease:`in`}],[.44,{x:.35,y:.1,rot:-.06}],[.52,{pose:`idle`,y:0,s:-.08}]),hit:.31,sound:`hit_soft`,color:h3,heft:.35,play:e=>{e.at(.13,()=>C3(e,h3,.6)),e.at(.17,()=>(e.sound(`hit_soft`,.6),T3(e,.16))),e.at(.27,()=>C3(e,h3,.55))}},{clip:$(.68,[0,{pose:`windup`}],[.18,{x:-.14,s:-.22,lean:-.14,ease:`out`}],[.26,{pose:`release`,x:.95,y:.22,rot:-.4,s:.08,ease:`in`}],[.38,{x:.6,y:.2,rot:-.2}],[.5,{pose:`idle`,x:.15,y:0,rot:0,s:-.16}]),hit:.26,sound:`stomp`,color:h3,heft:.55,play:e=>{e.at(.19,()=>w3(e,5)),e.at(.22,()=>S3(e,h3,-1.2,1.9))}}]},"thick-thread":{size:1.24,weight:1.6,neck:.48,ready:.02,gait:s3(1.7),fall:`sit`,bits:{cell:X.thread,color:c3},fidget:$(1.9,[.3,{head:-.16}],[.7,{head:.12}],[1.1,{head:-.1,s:.03}]),attacks:[{clip:$(.76,[0,{pose:`windup`}],[.24,{x:-.12,rot:-.12,lean:-.16,head:-.3,s:.05,ease:`out`}],[.32,{pose:`strike`,x:.9,rot:.1,lean:.22,head:.3,s:-.1,ease:`in`}],[.46,{pose:`follow`,x:.6,lean:.08,head:.1}],[.6,{x:.15,head:-.12,s:.04}],[.66,{pose:`idle`}]),hit:.32,sound:`trunk`,color:f3,heft:.6,play:e=>e.at(.25,()=>x3(e,f3,1.05,2.6,-3.1,.55))},{clip:$(.8,[0,{pose:`charge`}],[.26,{x:.1,y:.1,s:.16,lean:-.16,rot:-.1,ease:`out`}],[.34,{pose:`release`,x:.8,y:0,s:-.26,lean:.12,rot:0,ease:`in`}],[.5,{x:.6,s:.06}],[.66,{pose:`idle`,x:.1,s:0}]),hit:.34,sound:`stomp`,color:f3,heft:.75,play:e=>e.at(.34,()=>{e.fx.shock(e.toy.wx+e.dx*.3,e.toy.wz+e.dz*.3,2,f3,.35),w3(e,9,2.8),e.shake(.12)})}]},faded:{size:1.1,weight:.65,neck:.5,ready:.1,wings:.1,gait:a3(.26),fall:`drift`,bits:{cell:X.sparkle,color:p3},fidget:$(1.8,[.5,{y:.16,s:.04}],[1,{y:.03,head:.12}],[1.3,{y:.1}]),attacks:[{clip:$(.68,[0,{pose:`windup`}],[.2,{x:-.14,y:.16,lean:-.2,s:.08,ease:`out`}],[.27,{pose:`strike`,x:.1,y:.1,lean:.28,s:-.14,ease:`in`}],[.42,{pose:`follow`,x:-.12,y:.2,lean:-.1,s:.06,ease:`out`}],[.6,{y:.02}]),hit:.26,sound:`chime_big`,color:l3,heft:.15,shoot:e=>{let t=.14+e.dist*.06;return e.at(.26,()=>{e.sound(`flutter`),S3(e,p3,1.3,-2.4);for(let n=0;n<2;n++)e.at(n*.05,()=>e.fx.toss(e.hand(.6,.3),()=>e.aim(.5+n*.12),t,.18+n*.2,{cell:n?X.notes:X.note,size:.42-n*.1,color:n?p3:l3,trail:p3,add:.55,width:.12}))}),.26+t}}]},"moon-spot":{size:1.2,weight:.8,neck:.55,ready:.03,gait:o3(1.6,.26),fall:`sit`,bits:{cell:X.crescent,color:m3},fidget:$(1.7,[.3,{head:.2}],[.6,{head:.22}],[.85,{head:-.12}],[1.3,{rot:.03}]),attacks:[{clip:$(.7,[0,{pose:`windup`}],[.2,{x:.04,rot:.12,s:-.12,lean:.06,ease:`out`}],[.27,{pose:`strike`,x:.14,y:.12,rot:-.12,s:.12,ease:`in`}],[.42,{pose:`follow`,x:0,y:0,s:-.1,rot:0}],[.58,{head:-.14,s:0}]),hit:.27,sound:`glitter`,color:m3,heft:.2,shoot:e=>{let t=.12+e.dist*.05;return e.at(.27,()=>{e.sound(`whoosh_light`),S3(e,m3,-1.3,2.2),e.fx.toss(e.hand(.4,.35),()=>e.aim(),t,.12,{cell:X.crescent,size:.5,color:m3,trail:m3,add:.4,width:.26,spin:16})}),.27+t}}]},"evening-gown":{size:1.22,weight:1,neck:.55,ready:.02,gait:i3(2.4,.07),fall:`sit`,bits:{cell:X.feather,color:_3},fidget:$(2,[.4,{head:.25,s:-.02}],[.9,{head:.2}],[1.3,{head:-.16,s:.05}]),attacks:[{clip:$(.78,[0,{pose:`windup`}],[.24,{x:-.1,rot:-.12,lean:-.1,s:.08,ease:`out`}],[.31,{pose:`strike`,x:.12,rot:.1,lean:.14,s:-.08,ease:`in`}],[.48,{pose:`follow`,x:0,rot:0,s:.08,head:-.16}],[.66,{s:0}]),hit:.3,sound:`needle`,color:p3,heft:.2,shoot:e=>{let t=.1+e.dist*.045;return e.at(.31,()=>{e.sound(`whoosh_light`),x3(e,p3,.9,2.4,-2.6,.4);for(let n=-1;n<=1;n++){let r=Math.atan2(-e.dz,e.dx)+n*.22;e.at(Math.abs(n)*.03,()=>{let n=e.hand(.55,.3),i=(e.dist-.35)/t;e.fx.particles.emit({x:n.x,y:n.y,z:n.z,vx:Math.cos(r)*i,vz:-Math.sin(r)*i,vy:0,life:t*1.05,size:.44,cell:X.feather,color:_3,add:0,rot:r}),e.fx.particles.emit({x:n.x,y:n.y,z:n.z,vx:Math.cos(r)*i*.9,vz:-Math.sin(r)*i*.9,life:t,size:.8,cell:X.streak,color:p3,rot:r,alpha:.6})})}}),.31+t}}]},knotty:{size:1.1,weight:.9,neck:.5,ready:.05,gait:n3(3.2,.12,.09),fall:`back`,bits:{cell:X.thread,color:d3},fidget:$(1.5,[.2,{rot:.07}],[.4,{rot:-.07}],[.6,{rot:.07}],[.95,{head:-.18,y:.06}]),attacks:[{clip:$(.68,[0,{pose:`windup`}],[.18,{x:-.26,lean:.06,s:-.14,head:.24,ease:`out`}],[.25,{pose:`strike`,x:1,lean:.34,s:-.06,head:.2,y:.05,ease:`in`}],[.35,{pose:`follow`,x:.62,y:.1,lean:-.14,head:-.3}],[.45,{x:.35,y:0,head:.24,rot:.06}],[.54,{x:.1,head:-.18,rot:-.05}]),hit:.25,sound:`headbutt`,color:d3,heft:.45,play:e=>e.at(.21,()=>C3(e,c3,.55,X.tuft,.16))},{clip:$(.62,[0,{pose:`charge`}],[.15,{x:-.1,rot:-.14,lean:-.1}],[.23,{pose:`release`,x:.55,rot:.14,lean:.18,s:-.06,ease:`in`}],[.4,{pose:`idle`,x:.2,rot:0,s:.05}]),hit:.23,sound:`whip`,color:d3,heft:.3,play:e=>e.at(.16,()=>{e.sound(`whoosh_light`),e.fx.tether(.2,()=>e.hand(.6,.2),(t,n)=>{n.lerpVectors(e.hand(.9,-.4),e.aim(.5),Math.min(1,t*1.5)),n.y+=.5*Math.sin(Math.min(1,t*1.5)*Math.PI)},{cell:X.yarn,size:.16,color:d3,line:d3,sag:-.2})})}]},"loose-nose":{size:1,weight:.95,neck:.52,ready:.045,gait:n3(3,.1,.1),fall:`roll`,bits:{cell:X.thread,color:v3},fidget:$(1.6,[.2,{head:.16}],[.4,{head:-.1}],[.6,{head:.16}],[.8,{head:-.1}],[1.1,{rot:.05}]),attacks:[{clip:$(.8,[0,{pose:`windup`}],[.2,{x:-.12,lean:-.08,s:.08,head:-.08,ease:`out`}],[.27,{pose:`strike`,x:.14,lean:.04,s:-.05,ease:`in`}],[.6,{lean:0}],[.64,{pose:`follow`,x:-.12,lean:-.14,head:-.25,s:-.1,ease:`snap`}],[.74,{head:.12,s:.04}]),hit:.26,sound:`bounce`,color:u3,heft:.3,shoot:e=>{let t=.1+e.dist*.04,n=t/.37,r=()=>e.hand(.58,.5);return e.at(.27,()=>{e.sound(`whoosh_light`),e.fx.tether(.37,r,(t,i)=>{let a=t<n?1-(1-t/n)**2:1-((t-n)/(1-n))**1.6;i.lerpVectors(r(),e.aim(.6),a)},{cell:X.nose,size:.4,color:_3,line:v3,sag:.03,show:()=>e.toy.performing(e.clip)})}),.27+t}}]},tangle:{size:1.04,weight:1,neck:.55,ready:.05,gait:n3(3.4,.1,.12),fall:`roll`,bits:{cell:X.thread,color:u3},fidget:$(1.4,[.12,{rot:.08,s:-.05}],[.24,{rot:.03}],[.36,{rot:.08,s:-.05}],[.48,{rot:.03}],[.9,{rot:-.05,head:-.1}]),attacks:[{clip:$(.68,[0,{pose:`windup`}],[.18,{x:-.2,rot:-.14,s:-.12,ease:`out`}],[.25,{pose:`strike`,x:1,rot:.22,s:-.08,lean:.12,y:.06,ease:`in`}],[.38,{pose:`follow`,x:.55,y:.1,rot:-.2}],[.5,{x:.3,y:0,rot:.14,s:-.08}],[.6,{x:.1,rot:-.05}]),hit:.25,sound:`hit_heavy`,color:u3,heft:.5,play:e=>e.at(.21,()=>e.fx.bits(e.toy.wx+e.dx*.3,.5,e.toy.wz,3,X.thread,u3,1.6,.16))},{clip:$(.76,[0,{pose:`idle`}],[.12,{s:-.24}],[.28,{pose:`cheer`,x:.9,y:.72,s:.14,ease:`out`}],[.38,{pose:`strike`,x:1,y:0,s:-.34,ease:`in`}],[.5,{x:.6,y:.16,s:.1}],[.62,{pose:`idle`,x:.1,y:0,s:-.06}]),hit:.38,sound:`bounce`,color:u3,heft:.6,play:e=>{e.at(.13,()=>e.sound(`jump`)),e.at(.38,()=>(e.fx.shock(e.toy.wx,e.toy.wz,1.6,u3,.32),w3(e,7,2.4)))}}]},"half-ear":{size:1.26,weight:.85,neck:.42,ready:.065,gait:r3(1.6,.4),fall:`roll`,bits:{cell:X.patch,color:f3},fidget:$(1.6,[.3,{s:.09,head:-.14}],[.8,{s:.09,head:.1}],[1.1,{s:-.05}]),attacks:[{clip:$(.76,[0,{pose:`windup`}],[.2,{x:-.16,lean:-.24,s:.12,rot:-.12,ease:`out`}],[.28,{pose:`strike`,x:.9,lean:.24,s:-.14,rot:.12,ease:`in`}],[.42,{pose:`follow`,x:.6,rot:.24,lean:.06,y:.05}],[.56,{x:.2,rot:-.12,y:0}],[.66,{rot:.04}]),hit:.28,sound:`bag`,color:h3,heft:.45,play:e=>{e.at(.19,()=>(e.sound(`whoosh_heavy`),b3(e,h3,1,.4))),e.at(.28,()=>e.fx.bits(e.aim().x,.6,e.aim().z,2,X.coin,_3,2,.14))}},{clip:$(.66,[0,{pose:`charge`}],[.14,{x:-.1,s:-.26,ease:`out`}],[.25,{pose:`release`,x:.95,y:.34,s:.12,rot:-.3,ease:`in`}],[.38,{x:.5,y:.3,rot:-.5}],[.52,{pose:`idle`,x:.1,y:0,rot:0,s:-.18}]),hit:.25,sound:`stomp`,color:f3,heft:.45,play:e=>{e.at(.14,()=>(e.sound(`jump`),w3(e,5))),e.at(.2,()=>S3(e,f3,-1.3,2))}}]},"loose-shoulder":{size:1.06,weight:1,neck:.52,ready:.04,gait:i3(3,.15),fall:`back`,bits:{cell:X.patch,color:h3},fidget:$(1.7,[.3,{head:.26,s:-.05}],[.6,{head:.2,s:-.02}],[.85,{head:.26,s:-.05}],[1.25,{head:-.1}]),attacks:[{clip:$(.76,[0,{pose:`windup`}],[.2,{x:-.12,rot:-.12,lean:-.14,ease:`out`}],[.29,{pose:`strike`,x:.85,rot:.14,lean:.16,s:-.08,ease:`in`}],[.44,{pose:`follow`,x:.6,rot:.3,y:.06}],[.58,{x:.25,rot:-.14,y:0}],[.68,{rot:.03}]),hit:.29,sound:`bag`,color:h3,heft:.45,play:e=>e.at(.19,()=>(e.sound(`whoosh_heavy`),x3(e,h3,1.05,3,-3.6,.5)))},{clip:$(.64,[0,{pose:`idle`}],[.16,{x:.3,rot:.14,s:-.1}],[.24,{pose:`follow`,x:.85,rot:-.2,y:.1,s:.08,ease:`in`}],[.4,{x:.4,y:0,rot:.08,s:-.1}],[.48,{pose:`idle`}]),hit:.24,sound:`slap`,color:f3,heft:.4,play:e=>e.at(.17,()=>b3(e,f3,.8,.5))}]},"hundred-cloth":{size:1.38,weight:1.7,neck:.55,ready:.018,gait:s3(1.6),fall:`sit`,bits:{cell:X.patch,color:d3},fidget:$(2,[.4,{head:.24}],[1.1,{head:.2,rot:.03}],[1.5,{head:-.04}]),attacks:[{clip:$(.84,[0,{pose:`windup`}],[.27,{x:-.1,s:.12,lean:-.16,ease:`out`}],[.34,{pose:`strike`,x:.95,s:-.14,lean:.2,ease:`in`}],[.52,{pose:`follow`,x:.6,s:.04,lean:.04}],[.7,{x:.15,s:0}]),hit:.34,sound:`clap`,color:h3,heft:.7,play:e=>{e.at(.28,()=>{S3(e,c3,2,-2.3),S3(e,c3,-2,2.3)}),e.at(.34,()=>e.fx.bits(e.aim().x,.7,e.aim().z,3,X.patch,f3,2,.14))}},{clip:$(.8,[0,{pose:`charge`}],[.24,{x:0,y:.06,s:.16,rot:-.12,lean:-.1,ease:`out`}],[.32,{pose:`strike`,x:.9,y:0,s:-.24,rot:.14,lean:.14,ease:`in`}],[.5,{x:.6,s:.05,rot:0}],[.6,{pose:`idle`}]),hit:.32,sound:`hit_big`,color:h3,heft:.75,play:e=>{e.at(.25,()=>b3(e,h3,1.05,.5)),e.at(.32,()=>(w3(e,8,2.6),e.shake(.12)))}}]},"patch-belly":{size:1.02,weight:1.05,neck:.42,ready:.02,gait:{steps:1.7,dust:.2,thud:0,pose:(e,t)=>{let n=T4(e),r=Math.sin(n*Math.PI*2);return t.s=.15*r,t.bend=-.16*r,t.lean=.1+.12*r,t.head=.18*Math.sin(n*Math.PI*2-.9),n<.5?Q.runA:Q.runB}},fall:`roll`,bits:{cell:X.tuft,color:_3},fidget:$(1.8,[.3,{head:-.14}],[.55,{head:.12}],[.8,{head:-.1}],[1.1,{s:-.16}],[1.4,{s:.05}]),attacks:[{clip:$(.72,[0,{pose:`windup`}],[.12,{s:-.12,x:-.06}],[.23,{s:-.2,big:.08,x:-.14,lean:-.12,ease:`out`}],[.29,{pose:`strike`,s:.12,big:0,x:.16,lean:.26,ease:`in`}],[.46,{pose:`follow`,s:-.06,x:0,lean:-.05}],[.55,{s:.05,rot:.05}],[.64,{s:-.03,rot:-.03}]),hit:.28,sound:`pop`,color:c3,heft:.2,shoot:e=>{let t=.2+e.dist*.065;return e.at(.29,()=>{e.sound(`throw`),e.fx.puffs(e.hand(.62,.4).x,.62,e.toy.wz,5,1.2,.14),e.fx.toss(e.hand(.62,.4),()=>e.aim(.6),t,.35+e.dist*.09,{cell:X.tuft,size:.42,color:_3,trail:c3,add:0,width:.18,spin:9},()=>{let t=e.aim(.6);e.fx.puffs(t.x,t.y,t.z,8,2,.2)})}),.29+t}}]},"old-tag":{size:1,weight:.75,neck:.5,ready:.05,gait:o3(1.7,.2),fall:`roll`,bits:{cell:X.patch,color:g3},fidget:$(1.6,[.2,{head:.2}],[.35,{head:.12}],[.5,{head:.2}],[.65,{head:.12}],[1,{head:-.14,rot:.05}]),attacks:[{clip:$(.64,[0,{pose:`windup`}],[.16,{x:-.1,s:-.18,lean:.06,ease:`out`}],[.24,{pose:`strike`,x:.85,y:.14,rot:.1,s:.06,ease:`in`}],[.38,{pose:`follow`,x:.45,y:.05,rot:-.1}],[.5,{x:.1,y:0,s:-.08,rot:0}]),hit:.24,sound:`slap`,color:g3,heft:.35,play:e=>e.at(.16,()=>(e.sound(`whoosh_light`),x3(e,g3,1,3.2,-3.9,.4)))},{clip:$(.6,[0,{pose:`charge`}],[.11,{x:-.08,s:-.14}],[.17,{pose:`release`,x:.9,lean:.16,rot:.08,ease:`in`}],[.25,{x:.75,rot:-.1,y:.05}],[.31,{pose:`strike`,x:1,lean:.2,rot:.1,y:0,ease:`in`}],[.46,{pose:`idle`,x:.2,rot:0,s:-.06}]),hit:.31,sound:`hit_soft`,color:g3,heft:.3,play:e=>{e.at(.14,()=>S3(e,c3,1.2,-2.3,!0)),e.at(.17,()=>(e.sound(`hit_soft`,.5),T3(e,.14))),e.at(.27,()=>S3(e,c3,-1.2,2.3,!0))}}]},"missing-button":{size:1.18,weight:.8,neck:.55,ready:.045,gait:n3(2.8,.08,.04),fall:`sit`,bits:{cell:X.button,color:g3},fidget:$(1.8,[.25,{s:.06,head:-.08}],[.7,{s:.06}],[1,{head:.26,s:-.03}],[1.4,{head:.22}]),attacks:[{clip:$(.62,[0,{pose:`windup`}],[.18,{x:-.2,lean:-.14,s:-.05,ease:`out`}],[.23,{pose:`strike`,x:.82,lean:.24,s:-.14,ease:`in`}],[.34,{x:.84,lean:.24}],[.44,{pose:`follow`,x:.25,lean:-.06,s:.05,ease:`out`}]),hit:.23,sound:`needle`,color:m3,heft:.35,play:e=>e.at(.2,()=>{e.fx.trace(e.toy,m3,.18,.4),C3(e,m3,.5,X.needle,.6)})},{clip:$(.66,[0,{pose:`windup`}],[.1,{x:-.08,lean:-.06}],[.14,{pose:`strike`,x:.7,lean:.16,ease:`in`}],[.21,{x:.45,lean:.02}],[.25,{x:.78,lean:.18,ease:`in`}],[.32,{x:.5,lean:.02}],[.36,{x:.86,lean:.24,ease:`in`}],[.5,{pose:`follow`,x:.2,lean:-.05}]),hit:.36,sound:`needle`,color:m3,heft:.3,play:e=>{for(let[t,n]of[.14,.25,.36].entries())e.at(n-.03,()=>C3(e,m3,.38+t*.12,X.needle,.5)),t<2&&e.at(n,()=>(e.sound(`needle`,.5),T3(e,.08)))}}]},"short-tail":{size:1.06,weight:.8,neck:.55,ready:.035,gait:o3(1.2,.34),fall:`sit`,bits:{cell:X.tuft,color:g3},fidget:$(1.9,[.4,{x:.05,s:-.14,lean:.12,head:-.2}],[.9,{s:-.12,lean:.12}],[1.2,{x:0,s:.06,lean:0}],[1.35,{rot:.04}],[1.45,{rot:-.04}]),attacks:[{clip:$(.62,[0,{pose:`windup`}],[.16,{x:-.18,s:-.14,lean:-.1,ease:`out`}],[.21,{pose:`strike`,x:.95,lean:.24,s:-.05,rot:.08,ease:`in`}],[.29,{x:.8,rot:-.12,lean:.04}],[.34,{pose:`follow`,x:1.02,rot:.1,lean:.2,ease:`in`}],[.48,{x:.2,y:.08,rot:0}],[.56,{pose:`idle`,y:0,s:-.08}]),hit:.34,sound:`hit_soft`,color:g3,heft:.4,play:e=>{e.at(.18,()=>S3(e,_3,1.3,-2.6,!0)),e.at(.21,()=>(e.sound(`hit_soft`,.6),T3(e,.18))),e.at(.31,()=>S3(e,_3,-1.3,2.6,!0))}},{clip:$(.68,[0,{pose:`charge`}],[.14,{x:-.12,s:-.24,ease:`out`}],[.26,{pose:`release`,x:.95,y:.36,rot:.1,s:.06,ease:`in`}],[.38,{x:.6,y:.4,rot:-.9}],[.54,{pose:`idle`,x:.05,y:0,rot:0,s:-.16}]),hit:.26,sound:`hit_heavy`,color:g3,heft:.5,play:e=>{e.at(.15,()=>e.sound(`jump`)),e.at(.22,()=>(e.fx.trace(e.toy,g3,.18,.4),S3(e,g3,-1.2,2.2)))}}]}},e6=e=>E3[e],{gold:t6,cream:n6,green:r6,coral:i6,rose:a6,sky:o6,lilac:s6,moon:c6,mustard:l6,white:u6,red:d6,flax:f6}=Z,p6=e=>({x:y2(e.row),z:b2(e.col)}),m6=(e,t,n=.2)=>e.spot(t,n),h6=(e,t=.5)=>e.spot(t);function g6(e,t,n,r,i,a){let{toy:o}=e;if(o.asleep)return;let s=new V(o.x,.5,o.z),c=new V(t.x,.5,t.z);o.face(t.x-o.x),o.carried=!0,o.hold({pose:`release`,spin:0}),o.goTo(t.x,t.z,n,r,!0,()=>{o.carried=!1,o.hold(null),o.kick(-4),a?.()});let l=new c2(`light`,i);l.mesh.renderOrder=2400,e.fx.group.add(l.mesh);let u=(e,t)=>{t.lerpVectors(s,c,e),t.y+=r*4*e*(1-e)};e.fx.run(n+.2,(t,r)=>{let i=Math.min(1,r/n),a=Math.max(0,(r-.2)/n);l.shape((e,t)=>u(a+(i-a)*e,t),e=>.4*Math.sin(e*Math.PI*.62),e.fx.view)},()=>l.dispose())}var _6={dome:{clip:$(1,[0,{pose:`charge`}],[.26,{y:.12,s:-.2,lean:-.08,ease:`out`}],[.38,{pose:`release`,y:.42,s:.14,big:.04,ease:`in`}],[.52,{y:0,s:-.16}],[.8,{pose:`finish`,s:.03}]),release:.42,step:0,play:e=>{e.at(.3,()=>e.sound(`charge`)),e.at(.42,()=>{e.sound(`dome`),e.fx.dome(e.toy,1.55,6,()=>e.unit.alive&&(e.toy.shield>.001||e.unit.shield>0)),e.fx.shock(e.x,e.z,4.2,t6,.55),e.shake(.2)})}},soundCone:{clip:$(1.1,[0,{pose:`charge`}],[.3,{y:.1,s:-.18,head:.2,ease:`out`}],[.42,{pose:`release`,y:.34,s:.12,head:-.2,ease:`in`}],[.7,{y:.05,s:0}],[.9,{pose:`finish`,y:0}]),release:.46,step:0,play:e=>{let t=0,n=0;for(let r of e.cells){let i=p6(r);t+=i.x-e.x,n+=i.z-e.z}let r=Math.abs(t)>=Math.abs(n),i=r?Math.sign(t)||e.toy.facing:0,a=r?0:Math.sign(n);e.at(.3,()=>e.sound(`charge`)),e.at(.46,()=>{e.toy.face(i),e.sound(`wave`),e.fx.ground(_y.cone,e.x,e.z,5.2,t6,.95,Math.atan2(-a,i),90);for(let t=0;t<4;t++)e.at(t*.09,()=>{e.fx.particles.emit({x:e.x+i*.4,y:.62,z:e.z+a*.4+.1,vx:i*5.4,vz:a*5.4,drag:.7,life:.62,size:.5,grow:2.3,stretch:i?.42:1,cell:X.ring,color:t6,alpha:.8});for(let t=0;t<3;t++){let n=(Math.random()-.5)*1.1,r=3+Math.random()*3;e.fx.particles.emit({x:e.x+i*.5,y:.6+Math.random()*.5,z:e.z+a*.5,vx:(i*Math.cos(n)-a*Math.sin(n))*r,vz:(a*Math.cos(n)+i*Math.sin(n))*r,vy:.4+Math.random()*.6,drag:1.4,life:.85,size:.34,rot:(Math.random()-.5)*.7,spin:(Math.random()-.5)*3,cell:Math.random()<.5?X.note:X.notes,color:t?t6:s6})}})})}},rollLine:{clip:$(.3,[0,{pose:`charge`}],[.16,{s:-.26,big:-.06,ease:`out`}],[.26,{pose:`release`,s:.1,ease:`in`}]),release:.28,step:0,play:e=>{e.at(.1,()=>e.sound(`charge`)),e.at(.28,()=>e.fx.puffs(e.x,.12,e.z,8,2.2,.3))}},healZone:{clip:$(1,[0,{pose:`charge`}],[.3,{s:-.16,head:.16,ease:`out`}],[.44,{pose:`release`,s:.2,y:.1,head:-.14,ease:`in`}],[.6,{s:0,y:0}],[.8,{pose:`finish`,rot:.04}]),release:.7,step:0,play:e=>{let t=e.target?{x:e.target.x,z:e.target.z}:{x:e.x,z:e.z};e.at(.3,()=>e.sound(`charge`)),e.at(.44,()=>{e.sound(`heal`),e.fx.toss(m6(e.toy,.85,.3),()=>new V(t.x,.05,t.z),.26,1.2,{cell:X.heart,size:.4,color:r6,trail:r6,add:.8})}),e.at(.7,()=>{e.fx.ground(_y.heal,t.x,t.z,3.3,r6,2.7),e.fx.run(2.7,(n,r,i)=>{if(n>.92||Math.random()>i*16)return;let a=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*1.45;e.fx.particles.emit({x:t.x+Math.cos(a)*o,y:.05,z:t.z+Math.sin(a)*o,vy:.7+Math.random()*.4,life:1.1,size:.13+Math.random()*.12,color:r6,cell:Math.random()<.3?X.heart:Math.random()<.5?X.plus:X.sparkle})})})}},parcels:{clip:$(1,[0,{pose:`charge`}],[.24,{s:-.18,head:.3,lean:.06,ease:`out`}],[.36,{pose:`release`,s:.14,y:.18,head:-.2,rot:-.08,ease:`in`}],[.6,{y:0,s:0,rot:.06}],[.8,{pose:`finish`,rot:0}]),release:.78,step:0,play:e=>{let t=(t,n)=>e.at(.36,()=>e.fx.toss(m6(e.toy,.7,.25),()=>h6(e.toys[t],.5),.42,1.5,{cell:X.parcel,size:.52,color:u6,trail:n,add:0,width:.3},()=>{let r=e.toys[t];e.fx.sparks(r.wx,r.height*.5,r.wz+.1,9,2,n),e.fx.shock(r.wx,r.wz,1.7,n,.4),r.kick(-2.5)}));e.at(.24,()=>e.sound(`gift`)),e.at(.36,()=>e.sound(`throw`)),e.units.forEach(n=>{n.side===e.unit.side&&e.cells.some(e=>e.col===n.col&&e.row===n.row)&&t(n.uid,o6)}),e.target&&t(e.toys.indexOf(e.target),i6)}},cordTie:{clip:$(.9,[0,{pose:`charge`}],[.22,{s:-.1,rot:.08,ease:`out`}],[.3,{s:-.06,rot:-.08}],[.38,{pose:`release`,x:.3,lean:.24,s:-.08,rot:0,ease:`in`}],[.62,{pose:`finish`,x:-.1,lean:-.14,s:.05}]),release:.56,step:0,play:e=>{e.at(.2,()=>e.sound(`tie`)),e.at(.38,()=>{e.sound(`throw`),e.target&&e.fx.toss(m6(e.toy,.6,.25),()=>h6(e.target,.4),.18,.5,{cell:X.yarn,size:.34,color:a6,trail:a6,add:0,width:.22})})}},pounce:{clip:$(1,[0,{pose:`charge`}],[.14,{s:-.2,x:-.1}],[.24,{s:-.14,x:-.06,rot:.05}],[.32,{s:-.2,x:-.12,rot:-.05}],[.4,{pose:`release`,s:.1,x:0,rot:0,ease:`in`}],[.9,{pose:`finish`}]),release:.57,step:0,play:()=>{}},fluffUp:{clip:$(1,[0,{pose:`charge`}],[.28,{s:-.3,big:-.22,y:.04,ease:`out`}],[.4,{pose:`release`,s:.3,big:.55,y:.2,ease:`back`}],[.62,{big:.4,s:.05,y:0}],[.85,{pose:`finish`,big:0}]),release:.44,step:0,play:e=>{e.at(.2,()=>e.sound(`charge`)),e.at(.4,()=>{e.sound(`pop`),e.fx.shock(e.x,e.z,4.6,n6,.5),e.fx.puffs(e.x,.4,e.z,14,3,.3),e.fx.bits(e.x,.6,e.z,6,X.tuft,u6,3,.16),e.shake(.3)})}},bigHug:{clip:$(1.1,[0,{pose:`charge`}],[.16,{s:-.08,rot:.06}],[.3,{s:-.1,rot:-.06}],[.44,{s:-.08,rot:.06}],[.56,{pose:`release`,y:.24,s:.16,head:-.2,ease:`in`}],[.72,{y:0,s:-.1}],[.9,{pose:`finish`,s:.04,rot:.03}]),release:.62,step:0,play:e=>{let t=e.fx.particles;for(let n of[.14,.28,.42])e.at(n,()=>t.emit({x:e.x+e.toy.facing*.25,y:e.toy.height*.45,z:e.z+.15,vy:.5,life:.4,size:.16,grow:.1,cell:X.sparkle,color:d6,add:.7}));e.at(.5,()=>e.sound(`heal`)),e.at(.62,()=>{e.sound(`chime_big`);for(let t of e.units){if(t.side!==e.unit.side||!t.alive||!e.cells.some(e=>e.row===t.row&&e.col===t.col))continue;let n=e.toys[t.uid];e.fx.beam(n.wx,n.wz,1.25,d6,.5),e.fx.sparks(n.wx,.5,n.wz,8,1.6,d6,X.heart,.18)}})}},barrage:{clip:$(1.3,[0,{pose:`charge`}],[.2,{s:-.12,head:.24,lean:-.06,ease:`out`}],[.28,{pose:`strike`,x:.4,lean:.18,rot:.1,head:0,ease:`in`}],[.38,{pose:`follow`,x:.5,rot:-.1}],[.48,{pose:`strike`,x:.55,rot:.12}],[.58,{pose:`follow`,x:.5,rot:-.1}],[.68,{pose:`strike`,x:.55,rot:.12}],[.82,{pose:`release`,x:.7,y:.3,rot:-.16,s:.14,ease:`in`}],[1,{pose:`finish`,x:.1,y:0,s:-.1}]),release:.3,step:.075,play:e=>{let t=D(e.unit.def.skill,e.unit.linkCount,e.unit.level,e.unit.warmth);if(t.kind!==`barrage`)return;let n=e.cells.map(p6);for(let r=0;r<t.hits;r++){let t=_6.barrage.release+r*_6.barrage.step;e.at(t,()=>{let t=n[r%n.length]??{x:e.x+e.toy.facing,z:e.z};e.toy.kick(1.7),e.sound(`hit_soft`,.5),e.fx.particles.emit({x:t.x+(Math.random()-.5)*.5,y:.55+Math.random()*.3,z:t.z+.15,life:.12,size:.5,grow:.2,cell:X.pow,color:u6,add:.2,rot:Math.random()*3}),e.fx.particles.emit({x:e.x+e.toy.facing*.4,y:.6,z:e.z+.14,vx:e.toy.facing*4,drag:8,life:.14,size:.9,stretch:1.1,rot:e.toy.facing<0?Math.PI:0,cell:X.streak,color:l6,alpha:.85})})}e.at(_6.barrage.release+t.hits*_6.barrage.step-.04,()=>{e.sound(`whoosh_heavy`),e.toy.act($(.36,[0,{pose:`release`,x:.54,s:-.1}],[.06,{x:.68,y:.32,rot:-.16,s:.14}],[.22,{pose:`finish`,x:.1,y:0,s:-.1}]))})}},quake:{clip:$(1.1,[0,{pose:`charge`}],[.3,{y:.14,s:.2,lean:-.2,rot:-.12,head:-.2,ease:`out`}],[.42,{pose:`release`,y:0,s:-.3,lean:.14,rot:0,ease:`in`}],[.6,{s:.05}],[.85,{pose:`finish`,s:0}]),release:.46,step:.4,play:e=>{e.at(.2,()=>e.sound(`charge`)),e.at(.42,()=>e.sound(`jump`)),e.at(.46,()=>{e.sound(`stomp`),e.fx.shock(e.x,e.z,5.6,o6,.6),e.fx.puffs(e.x,.1,e.z,16,3.4,.3),e.shake(.55)}),e.unit.awakened&&e.at(.86,()=>{e.sound(`stomp`,.6),e.fx.shock(e.x,e.z,7,o6,.55),e.shake(.3)})}},moonfall:{clip:$(1.2,[0,{pose:`charge`}],[.34,{s:-.14,head:.3,lean:.08,ease:`out`}],[.5,{pose:`release`,y:.3,s:.18,head:-.35,lean:-.14,ease:`in`}],[.8,{y:0,s:0,head:0}],[1,{pose:`finish`,head:.1}]),release:.72,step:0,play:e=>{for(let[t,n]of[.1,.2,.3].entries())e.at(n,()=>e.fx.particles.emit({x:e.x+(Math.random()-.5)*.5,y:e.toy.height*.7,z:e.z+.12,vy:.4,life:.5,size:.15+t*.03,cell:X.crescent,color:c6,add:.7}));e.at(.4,()=>e.sound(`glitter`)),e.cells.forEach((t,n)=>{let r=p6(t);e.at(.72+n*.14,()=>{e.sound(`chime_big`,.6),e.fx.beam(r.x,r.z,1.3,c6,.8),e.fx.sparks(r.x,.4,r.z,6,1.4,c6,X.crescent,.16)})})}},dazzle:{clip:$(1.3,[0,{pose:`charge`}],[.3,{s:-.12,head:.34,lean:.1,ease:`out`}],[.46,{pose:`release`,y:.2,s:.12,big:.3,head:-.24,ease:`back`}],[.9,{y:0,big:.28,s:0}],[1.1,{pose:`finish`,big:0,rot:.06}]),release:.6,step:0,play:e=>{e.at(.3,()=>e.sound(`charge`)),e.at(.46,()=>e.sound(`flutter`)),e.at(.6,()=>{e.sound(`glitter`),e.fx.shock(e.x,e.z,6,t6,.7);for(let t=0;t<26;t++){let t=Math.random()*Math.PI*2,n=.6+Math.random()*2.2;e.fx.particles.emit({x:e.x+Math.cos(t)*n,y:.3+Math.random()*1.2,z:e.z+Math.sin(t)*n*.8,vy:.3,life:.9+Math.random()*.5,size:.16+Math.random()*.12,cell:Math.random()<.6?X.spot:X.sparkle,color:u6,add:.45,spin:2})}for(let t of e.units)t.side!==e.unit.side&&t.alive&&e.fx.trace(e.toys[t.uid],t6,.3,.4)})}},yoyo:{clip:$(1.4,[0,{pose:`charge`}],[.26,{s:-.16,rot:-.1,ease:`out`}],[.36,{pose:`release`,rot:.2,s:.08,ease:`in`}],[1.1,{rot:.1,s:0}],[1.22,{pose:`settle`,rot:.12,head:.2,s:-.08}],[1.3,{pose:`finish`,rot:-.06,head:-.1}]),release:.42,step:.38,play:e=>{e.at(.2,()=>e.sound(`charge`));for(let t of[0,1])e.at(.36+t*.38,()=>{e.sound(t?`whoosh_heavy`:`whip`),e.fx.swipe({x:e.x,y:.62,z:e.z,radius:1.9,from:t?0:Math.PI,sweep:t?Math.PI*2:-Math.PI*2,color:d6,facing:1,width:.4,life:.38,flat:!0})});let t=()=>m6(e.toy,1.02,e.toy.height*.16);e.at(.36,()=>e.fx.tether(.86,t,(n,r)=>{let i=Math.min(1,n/.88)*Math.PI*4-Math.PI/2,a=Math.min(1,n*8)*1.9;r.set(e.x+Math.cos(i)*a,.75,e.z+Math.sin(i)*a*.85);let o=Math.max(1-n*8,(n-.88)/.12);o>0&&r.lerp(t(),o)},{cell:X.nose,size:.42,color:u6,line:d6,sag:0}))}},hopscotch:{clip:$(.4,[0,{pose:`charge`}],[.2,{s:-.3,head:.2,ease:`out`}],[.3,{pose:`release`,s:.14,ease:`in`}]),release:.34,step:.175,play:e=>{e.at(.14,()=>e.sound(`charge`)),e.at(.3,()=>e.fx.puffs(e.x,.1,e.z,6,1.8,.24))}},quilt:{clip:$(1.2,[0,{pose:`charge`}],[.3,{s:-.22,big:-.08,lean:.08,ease:`out`}],[.44,{pose:`release`,y:.16,s:.16,big:.06,lean:-.1,ease:`in`}],[.7,{y:0,s:0}],[.95,{pose:`finish`,s:.03}]),release:.58,step:0,play:e=>{e.at(.2,()=>e.sound(`charge`)),e.at(.44,()=>{e.sound(`quilt`);for(let t of e.cells){let n=p6(t);e.fx.quilt(n.x,n.z,1.35,1.2,.65)}}),e.at(.58,()=>e.shake(.15))}},stitchDash:{clip:$(1.2,[0,{pose:`charge`}],[.24,{s:-.2,lean:.16,head:.14,ease:`out`}],[.34,{pose:`release`,s:.06,lean:.2,ease:`in`}],[.9,{pose:`finish`,s:0,lean:-.05,head:-.16}]),release:.38,step:.5,play:e=>{e.at(.2,()=>e.sound(`charge`)),e.at(.85,()=>{e.sound(`tighten`);let t=new V(e.x,.5,e.z);e.fx.tether(.3,()=>h6(e.toy,.5),(n,r)=>{r.lerpVectors(h6(e.toy,.5),t,n),r.y+=.1},{cell:X.needle,size:.001,color:c6,line:c6,sag:0})})}},multiLeap:{clip:$(.4,[0,{pose:`charge`}],[.18,{s:-.26,lean:.1,head:.14,ease:`out`}],[.26,{pose:`release`,s:.12,ease:`in`}]),release:.3,step:.25,play:e=>{e.at(.12,()=>e.sound(`charge`)),e.fx.trace(e.toy,f6,.2,.4)}}},v6=.5,y6=1.7,b6=.24,x6=.27,S6=class{battle;toys;fx;hooks;clock=-.8;focusUntil=-1/0;lastDelay=0;read=0;queue=[];lastHit=new Map;pending=new Map;attackCount=new Map;endAt=1/0;done=!1;slowmo=0;fired={};announced=new Set;constructor(e,t,n,r){this.battle=e,this.toys=t,this.fx=n,this.hooks=r,e.units.forEach((e,n)=>{let r=t[n];r.inBattle=!0,r.maxHp=e.maxHp,r.hp=1,r.mana=e.mana/e.maxMana,r.onStep=e=>{e.actor.gait.thud>0&&this.sound(e,`step`,e.actor.gait.thud)}}),this.collect(),e.finished&&(this.endAt=1)}get focused(){return this.clock<this.focusUntil}focus(e,t){if(!(this.clock<this.focusUntil+y6)){this.focusUntil=this.clock+v6;for(let n of this.toys)n.dim=n===e||n===t?1:.5;this.after(v6,()=>{for(let e of this.toys)e.dim=1})}}get seconds(){return this.battle.tick*A}get phase(){let e=this.seconds;return e<20?`regular`:e<35?`overtime`:`moonset`}pace(e){return this.done?1:this.slowmo>0?(this.slowmo-=e,.32):function(e){let t=(e-20)/15;return .76+1.54*Math.min(1,Math.max(0,t))}(this.clock)}toyAt(e){return this.toys[e]}after(e,t){this.queue.push({at:this.clock+e,run:t})}sound(e,t,n=1){ie(t,{pan:Math.max(-.8,Math.min(.8,e.wx/7)),gain:n})}update(e){for(this.clock+=e;!this.battle.finished&&(this.battle.tick+1)*.1<=this.clock;)this.battle.step(),this.collect(),this.battle.finished&&(this.endAt=Math.max(this.clock+1.2,...Array.from(this.lastHit.values(),e=>e.at+.95)));for(;;){let e=this.queue.filter(e=>e.at<=this.clock).sort((e,t)=>e.at-t.at);if(e.length===0)break;this.queue=this.queue.filter(e=>e.at>this.clock);for(let t of e)t.run()}this.battle.units.forEach((t,n)=>{let r=this.toys[n];r.mana+=((t.alive?t.mana/t.maxMana:0)-r.mana)*Math.min(1,e*14),t.alive&&!this.pending.get(n)&&(r.hp=t.hp/t.maxHp,r.shield=t.shield/t.maxHp)}),!this.done&&this.clock>=this.endAt&&(this.done=!0,this.toys.forEach((e,t)=>{this.battle.units[t].alive&&e.cheer()}),this.hooks.finish())}collect(){let{events:e}=this.battle,t=e.slice(this.read);this.read=e.length;let n=new Map,r=null;for(let e of t)r=this.handle(e,n,r);for(let e of n.values())e.skill!==`hopscotch`&&e.skill!==`pounce`||t.some(t=>t.type===`teleport`&&t.uid===e.uid)||this.teleport(e.uid,e.x,e.z,e,e.skill===`hopscotch`?e.cells.length:0)}handle(e,t,n){let r=this.toys[e.uid],i=this.battle.units[e.uid];switch(e.type){case`move`:return r.carried||(r.face(y2(e.row)-r.x),r.walk(y2(e.row),b2(e.col))),n;case`attack`:{let n=this.attack(e.uid,e.target);return t.set(e.uid,n),n}case`cast`:{let n=_6[e.skill],a={uid:e.uid,skill:e.skill,cells:e.cells??[],x:r.x,z:r.z,seen:new Set,windup:n.release,stepGap:n.step};return t.set(e.uid,a),this.cast(a,n,i,e.target),a}case`teleport`:return this.teleport(e.uid,y2(e.row),b2(e.col),n,e.step??0),n;case`push`:{let t=this.toys[e.source],i=Math.sign(r.x-t.x)||t.facing,a=n?this.impactDelay(n,e.uid,!1,e.step):0;return this.after(a,()=>{r.hurt(.3,i,0),r.carried=!1,r.airborne||r.hold(null),r.goTo(y2(e.row),b2(e.col),.3,.35)}),n}case`damage`:{let a=t.get(e.source)??null,o=!e.echo&&(a?.seen.has(e.uid)??!1),s=e.echo?this.lastDelay+.08:a?this.impactDelay(a,e.uid,o,e.step):0;e.echo||(a?.seen.add(e.uid),this.lastDelay=s);let c=e.amount/i.maxHp,l=a!==null&&a.skill!==`attack`&&!e.echo,u=this.toys[e.source],d=Math.hypot(r.x-u.x,r.z-u.z),f=d?(r.x-u.x)/d:u.facing,p=d?(r.z-u.z)/d:0,m=a?.attack?.heft??(l?.48:0),h=Math.min(1,c*2.5+m*.75),g=this.clock+s;return g>=(this.lastHit.get(e.uid)?.at??0)&&this.lastHit.set(e.uid,{at:g,dx:f,dz:p,strength:h}),this.hold(e.uid,s,()=>{r.hp=Math.max(0,r.hp-(e.amount-e.absorbed)/i.maxHp),r.shield=Math.max(0,r.shield-e.absorbed/i.maxHp),r.hurt(h,f,p),e.absorbed>0&&r.shield===0&&this.sound(r,`shield_break`,.7);let t=e.echo?Z.rose:l?e.kind===`magic`?Z.lilac:Z.coral:a?.attack?.color??Z.cream;if(this.fx.impact(r.wx-f*.15,r.lift+r.height*.5,r.wz+.16,f,h,t,l&&c>.1),h>.42){let e=.04+h*.07;r.freeze(e),a?.attack&&!a.attack.shoot&&u.freeze(e)}e.echo||this.sound(r,a?.attack?.sound??(c>.3?`hit_big`:l?`hit_heavy`:`hit_soft`),.85),l&&c>.1&&this.hooks.shake(Math.min(.9,.25+c*1.6));let n=l?c>.15?`big`:`magic`:r.side===0?`taken`:`hit`;this.hooks.damage(r,e.amount,n),h>.5&&this.fx.bits(r.wx,r.lift+r.height*.5,r.wz,2,r.actor.bits.cell,r.actor.bits.color,2.4,.16)}),n}case`heal`:return this.hold(e.uid,n?this.impactDelay(n,e.uid,!1,e.step):0,()=>{r.hp=Math.min(1,r.hp+e.amount/i.maxHp),r.glow(.3,`gold`);for(let e=0;e<4;e++)this.fx.particles.emit({x:r.wx+(Math.random()-.5)*.8,y:.2+Math.random()*.5,z:r.wz+.1,vy:.9+Math.random()*.5,life:.8,size:.2+Math.random()*.08,cell:Math.random()<.35?X.heart:X.plus,color:Z.green});e.amount>=5&&this.hooks.number(r,`+${Math.round(e.amount)}`,`heal`)}),n;case`shield`:return this.hold(e.uid,n?this.impactDelay(n,e.uid,!1,e.step):0,()=>{r.shield+=e.amount/i.maxHp,r.glow(.25,`gold`),this.fx.sparks(r.wx,r.height*.5,r.wz+.1,5,1.4,Z.gold)}),n;case`mana`:return this.hold(e.uid,n?this.impactDelay(n,e.uid,!1,e.step):0,()=>{e.amount>0&&this.hooks.number(r,`+${Math.round(e.amount)}`,`mana`)}),n;case`haste`:return this.hold(e.uid,n?this.impactDelay(n,e.uid,!1,e.step):0,()=>{r.haste=e.seconds,this.fx.sparks(r.wx,.3,r.wz+.1,6,1.8,Z.red,X.sparkle,.14),this.sound(r,`warm`,.7)}),n;case`stun`:{let t=n?this.impactDelay(n,e.uid,n.seen.has(e.uid),e.step):0;return this.after(t,()=>{e.air?r.launch(Math.min(.8,e.seconds)):r.dizzy=Math.max(r.dizzy,e.seconds)}),n}case`tie`:return this.after(_6.cordTie.release,()=>this.rope(e.targets)),n;case`combo`:{if(r.side!==0)return n;let t=(this.fired[e.combo]??0)+1;if(this.fired[e.combo]=t,t===1){let{name:t}=x.find(t=>t.id===e.combo);this.after(n?this.impactDelay(n,e.uid,!1,e.step):0,()=>this.hooks.number(r,t,`combo`))}return n}case`charm`:{let t=n?this.impactDelay(n,e.uid,!1,e.step):0;return this.charm(e.uid,e.charm,t),e.charm===`spring`?null:n}case`awaken`:return this.after(.2,()=>{this.fx.shock(r.wx,r.wz,2.6,[1,.55,.62],.7),this.fx.sparks(r.wx,.6,r.wz,14,2.4,[1,.7,.75],X.heart,.22)}),n;case`death`:{let t=this.lastHit.get(e.uid),a=this.battle.units.filter(e=>e.alive&&e.side===i.side).length;return this.after(Math.max(0,(t?.at??0)-this.clock)+.02,()=>{r.hp=0,r.shield=0,r.fallAsleep(t?.dx??-r.facing,t?.dz??0,t?.strength??.5),this.fx.puffs(r.wx,.25,r.wz,12,2.2,.34),this.fx.sparks(r.wx,.5,r.wz,8,1.6,Z.lilac,X.star,.16),this.sound(r,`sleep`),a===0&&(this.slowmo=.7,this.hooks.freeze(.1),this.hooks.shake(.5))}),n}}}charm(e,t,n){let r=this.toys[e],i=()=>{if(r.jingle(),t===`button`&&(r.hp=a.buttonRatio,r.launch(.35),this.fx.puffs(r.wx,.2,r.wz,8,1.8,.28)),t===`spring`&&this.fx.puffs(r.x,.1,r.z,8,2,.3),t===`bell`&&this.fx.shock(r.wx,r.wz,a.bellRadius,Z.gold,.7),t===`clockwork`&&this.fx.shock(r.wx,r.wz,1.8,Z.gold,.35),t===`rope`){let t=this.battle.units[e].ropeUid;for(let e of t===null?[]:[r,this.toys[t]])e.kick(-2.5),this.fx.shock(e.wx,e.wz,1.5,Z.rose,.35)}r.glow(.4,`gold`),this.fx.sparks(r.wx,r.height*.6,r.wz+.1,8,1.8,Z.gold,X.star,.16),this.announced.has(e)||this.hooks.number(r,o[t].name,`combo`),this.announced.add(e)};t===`button`?this.hold(e,n,i):this.after(n,i)}hold(e,t,n){this.pending.set(e,(this.pending.get(e)??0)+1),this.after(t,()=>{this.pending.set(e,(this.pending.get(e)??1)-1),n()})}impactDelay(e,t,n,r=0){if(e.skill===`attack`)return e.windup;let i=e.windup+r*e.stepGap,a=this.battle.units[t],o=y2(a.row),s=b2(a.col);switch(e.skill){case`soundCone`:return i+Math.hypot(o-e.x,s-e.z)*.05;case`rollLine`:{let t=Math.max(1,e.cells.length),r=(e.cells.findIndex(e=>e.col===a.col&&e.row===a.row)+1)/t;return n?e.windup+b6+(1-r)*b6:e.windup+r*b6}case`moonfall`:{let t=e.cells.findIndex(e=>e.col===a.col&&e.row===a.row);return i+Math.max(0,t)*.14}default:return i}}attack(e,t){let n=this.toys[e],r=this.toys[t],i=e6(this.battle.units[e].def.id),a=this.attackCount.get(e)??0;this.attackCount.set(e,a+1);let o=i.attacks[a%i.attacks.length],s=r.x-n.x,c=r.z-n.z,l=Math.hypot(s,c)||1,u=s/l;n.face(u),n.hurryUp();let d={toy:n,foe:r,clip:o.clip,fx:this.fx,dx:u,dz:c/l,dist:l,at:(e,t)=>this.after(e,t),hand:(e,t=.25)=>n.spot(e,t),aim:(e=.5)=>r.spot(e),sound:(e,t)=>this.sound(n,e,t),shake:e=>this.hooks.shake(e)},f=o.hit;return o.shoot?(f=o.shoot(d),n.act(o.clip,u,c/l,.3)):(n.act(o.clip,u,c/l,Math.max(.38,Math.min(.78,l-.66))),this.after(o.hit-.06,()=>this.sound(n,l>1.6?`whoosh_heavy`:`whoosh_light`,.7))),o.play?.(d),{uid:e,skill:`attack`,cells:[],x:n.x,z:n.z,seen:new Set,windup:f,stepGap:0,attack:o}}cast(e,t,n,r){let i=this.toys[e.uid],a=r===null?null:this.toys[r];a&&i.face(a.x-i.x),i.hurryUp(),i.act(t.clip,i.facing,0,1,t.clip.dur);let o=this.castCtx(e,n);o.target=a,this.focus(i,a),t.play(o),e.skill===`rollLine`&&this.rollOut(e,n),e.skill===`hopscotch`&&e.cells.forEach((t,n)=>{this.teleport(e.uid,y2(t.row),b2(t.col),e,n)})}castCtx(e,t){let n=this.toys[e.uid];return{toy:n,unit:t,cells:e.cells,target:null,fx:this.fx,toys:this.toys,units:this.battle.units,at:(e,t)=>this.after(e,t),sound:(e,t)=>this.sound(n,e,t),shake:e=>this.hooks.shake(e),x:e.x,z:e.z}}teleport(e,t,n,r,i){let a=this.toys[e];if(!r){a.goTo(t,n,.3,.8);return}let o=this.battle.units[e],s=this.castCtx(r,o);switch(r.skill){case`rollLine`:break;case`pounce`:this.after(r.windup-x6,()=>{this.sound(a,`leap`),this.fx.puffs(a.x,.1,a.z,7,1.8,.28),g6(s,{x:t,z:n},x6,1.4,Z.moon,()=>{this.fx.burst(t,n,3.6,Z.moon,.42),this.fx.shock(t,n,3.8,Z.moon),this.fx.puffs(t,.12,n,10,3,.32),this.hooks.shake(.4)})});break;case`hopscotch`:{let e=r.windup+i*r.stepGap-.155;this.after(e,()=>{this.sound(a,`jump`,.7),g6(s,{x:t,z:n},.155,.88,Z.mustard,()=>{this.fx.puffs(t,.1,n,5,1.6,.2),this.sound(a,`land`,.6)})});break}case`multiLeap`:{let e=r.windup+i*r.stepGap-.19;this.after(e,()=>{this.sound(a,`leap`,.8),g6(s,{x:t,z:n},.19,1.1,Z.flax,()=>{this.fx.swipe({x:t,y:.45,z:n,radius:.8,from:1.2,sweep:-2.4,color:Z.white,facing:a.facing,life:.2,claws:!0}),this.sound(a,`hit_soft`,.8)})});break}case`stitchDash`:if(i!==0)break;this.after(r.windup-.22,()=>{this.sound(a,`needle`);let e={x:a.x,z:a.z};a.carried=!0,a.hold({pose:`release`,spin:0}),a.goTo(t,n,.22,.3,!0,()=>{a.carried=!1,a.hold(null)});for(let e=1;e<=4;e++)this.after(.22*e/4,()=>{this.fx.trace(a,Z.moon,.22,.45)});this.fx.particles.emit({x:(e.x+t)/2,y:.5,z:(e.z+n)/2+.1,life:.3,size:Math.hypot(t-e.x,n-e.z),stretch:.9,rot:Math.atan2(-(n-e.z),t-e.x),cell:X.streak,color:Z.moon,alpha:.9})});break;default:a.goTo(t,n,.3,.8)}}rope(e){let{units:t}=this.battle,n=e.map(e=>{let{x:t,z:n}=this.toys[e];return this.fx.shock(t,n,1.5,Z.rose,.35),this.toys[e].kick(-2.5),{uid:e,x:t,z:n}}),r=new c2(`yarn`,Z.rose);r.mesh.renderOrder=20,this.fx.group.add(r.mesh);let{uniforms:i}=r.mesh.material,a=Array.from({length:73},()=>new V),o=0;this.fx.run(12,(s,c,l)=>{let u=n.filter(({uid:n})=>t[n].alive&&t[n].tied===e),d=u.length>1;if(o=Math.max(0,Math.min(1,o+(d?l*6:-l*4))),r.mesh.visible=o>0,o===0)return;if(d){let e=u.reduce((e,t)=>e+this.toys[t.uid].x,0)/u.length,t=u.reduce((e,t)=>e+this.toys[t.uid].z,0)/u.length,r=1-Math.exp(-l*10);for(let i of n){let n=u.includes(i)?this.toys[i.uid]:{x:e,z:t};i.x+=(n.x-i.x)*r,i.z+=(n.z-i.z)*r}}let f=.62+(1-o)*.5,p=0,m=a.map((e,t)=>{let r=t/(a.length-1)*Math.PI*2+.7,i=Math.cos(r),o=Math.sin(r),s=n.reduce((e,t)=>t.x*i+t.z*o>e.x*i+e.z*o?t:e),l=f+.03*Math.sin(r*5+c*5);return e.set(s.x+i*l,.08,s.z+o*l*.8),t&&(p+=e.distanceTo(a[t-1])),p});i.len.value=p,i.opacity.value=o,r.shape((e,t)=>{let n=Math.max(1,m.findIndex(t=>t>=e*p-1e-6)),r=m[n]-m[n-1]||1;t.lerpVectors(a[n-1],a[n],(e*p-m[n-1])/r)},()=>.15,this.fx.view)},()=>r.dispose())}rollOut(e,t){let n=this.toys[e.uid],r=e.cells.at(-1);if(!r)return;let i=y2(r.row),a=b2(r.col),{x:o,z:s}=e,c=Math.hypot(i-o,a-s)||1,l=-(a-s)/c,u=(i-o)/c,d=new c2(`yarn`,Z.coral);d.mesh.renderOrder=20,d.mesh.material.uniforms.len.value=c,this.fx.group.add(d.mesh);let f=new V(o,.04,s),p=new V(i,.04,a);this.fx.run(1.7,(t,r,i)=>{let a=Math.min(1,Math.max(0,(r-e.windup)/b6));d.shape((e,t)=>{let n=e*a;t.lerpVectors(f,p,n);let r=Math.sin(n*c*2.3)*.16*Math.min(1,(a-n)*c);t.x+=l*r,t.z+=u*r},()=>.13,this.fx.view),d.mesh.material.uniforms.opacity.value=Math.min(1,(1-t)*3.5),n.carried&&Math.random()<i*50&&this.fx.particles.emit({x:n.x+(Math.random()-.5)*.4,y:.12,z:n.z+.15,vy:.7,vx:-n.facing*1.2,drag:2.5,life:.45,size:.24,grow:.3,cell:X.puff,add:0,alpha:.7,color:[1,.86,.78]})},()=>d.dispose());let m=c*2.4/b6,h=()=>{n.hold(null),n.carried=!1,this.fx.puffs(n.x,.12,n.z,8,2,.3),t.alive&&n.goTo(y2(t.row),b2(t.col),.15,.12)};this.after(e.windup,()=>{this.sound(n,`roll`),n.asleep||(n.face(i-o),n.carried=!0,n.hold({pose:`release`,spin:-m*n.facing}),n.goTo(i,a,b6,0,!0,()=>{n.asleep||(t.awakened?(this.sound(n,`roll`),n.face(o-i),n.hold({pose:`release`,spin:m*n.facing}),n.goTo(o,s,b6,0,!0,()=>{n.asleep||h()})):h())}))})}},C6=1.05,w6={"button-eye-moon":[.866,.844,.799,.826,.884,.732,.902,.862,.83,.804,.862,.647,.844,.844,.692,.862,.839,.804,.853,.857,.804,.848,.866],"button-eye":[.839,.83,.772,.777,.893,.705,.893,.817,.772,.795,.862,.643,.808,.866,.71,.879,.884,.808,.848,.844,.763,.897,.853],"crooked-bow-moon":[.83,.714,.83,.75,.83,.817,.835,.804,.844,.902,.879,.612,.808,.75,.688,.817,.826,.67,.777,.862,.71,.853,.857],"crooked-bow":[.701,.638,.696,.603,.683,.661,.701,.67,.701,.741,.719,.46,.665,.616,.562,.692,.692,.558,.629,.719,.58,.701,.719],"curly-moon":[.871,.817,.777,.79,.683,.571,.857,.768,.67,.911,.888,.621,.835,.746,.679,.844,.848,.746,.826,.844,.705,.808,.862],curly:[.821,.777,.79,.763,.705,.585,.866,.799,.549,.906,.862,.585,.746,.629,.629,.821,.839,.692,.79,.746,.562,.795,.844],"evening-gown-moon":[.777,.719,.804,.768,.795,.772,.804,.701,.714,.826,.763,.562,.75,.826,.719,.799,.772,.647,.795,.817,.799,.804,.79],"evening-gown":[.763,.701,.772,.701,.763,.763,.763,.696,.701,.799,.741,.522,.75,.795,.665,.759,.737,.562,.75,.808,.746,.786,.75],"faded-moon":[.772,.701,.71,.723,.723,.714,.714,.723,.746,.795,.754,.487,.763,.781,.683,.817,.799,.638,.795,.772,.598,.804,.83],faded:[.705,.683,.696,.67,.705,.71,.679,.661,.683,.759,.71,.482,.719,.714,.634,.732,.714,.58,.732,.683,.527,.737,.763],"half-ear-moon":[.71,.634,.652,.621,.674,.585,.696,.652,.518,.732,.763,.567,.656,.759,.589,.705,.705,.598,.656,.598,.455,.683,.692],"half-ear":[.746,.634,.75,.554,.728,.567,.638,.701,.5,.728,.777,.482,.647,.688,.531,.719,.696,.607,.638,.598,.415,.661,.71],"hundred-cloth-moon":[.777,.759,.719,.781,.772,.621,.768,.737,.688,.83,.777,.509,.741,.701,.723,.759,.754,.638,.741,.795,.714,.812,.781],"hundred-cloth":[.75,.723,.679,.723,.772,.567,.75,.688,.634,.879,.719,.464,.701,.679,.67,.763,.754,.634,.737,.759,.643,.786,.759],"knotty-moon":[.598,.598,.589,.549,.549,.473,.585,.562,.562,.58,.576,.42,.585,.598,.482,.58,.585,.549,.616,.589,.576,.589,.594],knotty:[.607,.598,.585,.54,.491,.442,.571,.545,.54,.545,.549,.415,.549,.513,.455,.562,.571,.496,.571,.554,.531,.554,.54],"loose-nose-moon":[.719,.652,.634,.714,.777,.603,.746,.723,.719,.768,.754,.616,.625,.638,.607,.746,.728,.607,.723,.719,.638,.79,.759],"loose-nose":[.701,.621,.638,.71,.754,.571,.71,.71,.688,.768,.741,.545,.638,.625,.621,.71,.692,.571,.71,.728,.612,.812,.772],"loose-shoulder-moon":[.79,.777,.786,.759,.768,.759,.75,.692,.786,.768,.808,.509,.781,.772,.746,.759,.768,.746,.75,.795,.79,.812,.79],"loose-shoulder":[.634,.612,.621,.621,.621,.621,.621,.603,.567,.683,.67,.473,.616,.643,.576,.652,.647,.58,.629,.634,.598,.665,.67],"missing-button-moon":[.594,.536,.558,.594,.558,.5,.589,.5,.571,.433,.576,.46,.522,.496,.478,.58,.545,.491,.531,.58,.496,.469,.545],"missing-button":[.536,.473,.518,.531,.5,.429,.558,.473,.527,.344,.531,.406,.473,.442,.424,.545,.513,.455,.5,.545,.469,.433,.491],"moon-spot-moon":[.848,.763,.804,.79,.732,.839,.812,.808,.692,.964,.929,.714,.719,.732,.732,.781,.848,.692,.781,.844,.634,.902,.897],"moon-spot":[.777,.625,.723,.714,.536,.719,.719,.688,.554,.871,.817,.527,.634,.652,.661,.737,.83,.634,.692,.732,.531,.826,.826],"old-tag-moon":[.696,.482,.612,.652,.741,.719,.692,.719,.777,.75,.768,.58,.598,.67,.638,.705,.728,.607,.705,.768,.656,.647,.772],"old-tag":[.656,.446,.54,.603,.705,.674,.652,.661,.732,.705,.732,.54,.58,.643,.603,.665,.683,.58,.674,.723,.625,.607,.728],"patch-belly-moon":[.799,.781,.795,.804,.826,.826,.83,.821,.844,.848,.848,.848,.746,.79,.763,.79,.781,.781,.786,.812,.795,.812,.812],"patch-belly":[.67,.629,.67,.679,.661,.746,.741,.763,.728,.812,.759,.679,.621,.67,.607,.643,.656,.683,.665,.746,.652,.696,.768],"short-tail-moon":[.808,.656,.741,.772,.808,.83,.79,.848,.656,.799,.835,.562,.781,.786,.746,.817,.799,.679,.812,.625,.496,.817,.75],"short-tail":[.754,.607,.692,.737,.777,.799,.754,.83,.562,.812,.79,.46,.737,.741,.696,.768,.746,.634,.781,.567,.442,.772,.714],"tangle-moon":[.857,.862,.835,.839,.795,.812,.804,.853,.772,.844,.879,.848,.857,.83,.844,.862,.888,.817,.826,.826,.866,.772,.902],tangle:[.906,.888,.879,.866,.83,.871,.83,.915,.746,.915,.955,.879,.897,.862,.741,.911,.955,.808,.821,.821,.879,.79,.938],"thick-thread-moon":[.723,.705,.723,.679,.705,.665,.732,.701,.763,.723,.741,.562,.719,.723,.585,.688,.696,.625,.674,.728,.768,.741,.741],"thick-thread":[.629,.607,.701,.638,.647,.54,.674,.665,.777,.594,.665,.442,.629,.629,.5,.634,.625,.545,.638,.656,.75,.688,.701],"warm-mitten-moon":[.728,.71,.723,.665,.719,.665,.746,.656,.763,.79,.714,.554,.705,.701,.638,.71,.705,.647,.692,.763,.665,.768,.741],"warm-mitten":[.656,.634,.674,.621,.683,.603,.71,.643,.634,.772,.638,.531,.638,.661,.58,.674,.665,.585,.656,.701,.603,.728,.683]},T6={x:6,y:4},E6=.55,eb=new bl(1,1,6,18).translate(0,.5,0),tb=new bl(1,1).rotateX(-Math.PI/2),nb=new bl(.86,.17),rb=new bl(1,1),ib=new U(.45,.85,.5),ab=new U(1,.32,.5),ob=[1,.97,.9],sb=[1,.55,.6],cb=[1,.82,.32],lb=[.86,.72,1],ub=[.72,.86,1],db=[1,.62,.4],fb=22,pb=2.5,mb={1:1,2:1.05,3:1.1,4:1.16},hb=1.6,gb={3:1.5,4:.4},_b=(e,t,n)=>Math.min(n,Math.max(t,e)),vb=e=>e*e*(3-2*e),yb=class{v=0;speed=0;stiff;damp;constructor(e,t){this.stiff=e,this.damp=t}step(e,t=0){this.speed+=(this.stiff*(t-this.v)-this.damp*this.speed)*e,this.v+=this.speed*e}reset(){this.v=this.speed=0}},bb=class{group=new xa;unitId;side;actor;sprite;x;z;lift=0;level;facing;warmth=0;charm;waiting=!1;hp=1;shield=0;mana=0;maxHp=1;inBattle=!1;asleep=!1;ghost=1;dizzy=0;haste=0;carried=!1;onStep=null;heights;up=new V(0,1,0);shadow;bar;badge;pop=0;phase=Math.random()*6;body={...S4};squash=new yb(260,15);bendy;neck;knockX;knockZ;travel=null;path=[];stride=0;walking=!1;hurry=1;acting=null;loop=null;loopRot=0;falling=null;stop=0;reel=null;flinchIn=0;hand=null;home;dim=1;flash=0;liftV=0;airborne=!1;flipNow;poseTo=Q.idle;poseMix=1;sleepTime=0;trail=1;opacity=0;barAlpha=0;cheerT=-1;glimmer=0;fidgetIn=2+Math.random()*5;lastX;skins;wearing=null;glorious=!1;constructor(e,t,n,r,i,a){this.skins=r,this.unitId=e,this.side=t,this.level=n,this.actor=e6(e),this.heights=w6[e],this.x=this.lastX=i,this.z=a,this.home={x:i,z:a},this.facing=this.flipNow=t===0?1:-1;let o=this.actor.weight;this.bendy=new yb(190/o,9),this.neck=new yb(120/o,6.5),this.knockX=new yb(130,15),this.knockZ=new yb(130,15),this.sprite=new W(eb,hy());let s=this.sprite.material.uniforms;s.foe.value=t,this.outline(),s.map.value=r.thumbs,s.grid.value.set(m.x,m.y),s.poseA.value=s.poseB.value=T(e),this.dress(),this.shadow=new W(tb,vy(_y.shadow)),this.shadow.material.uniforms.color.value=t===0?ib:ab,this.shadow.material.uniforms.t.value=t,this.shadow.renderOrder=10,this.bar=new W(nb,gy()),this.bar.material.uniforms.foe.value=t,this.bar.renderOrder=2e3,this.badge=new W(rb,py(my,`
      uniform sampler2D map;
      uniform vec2 grid;
      uniform float cell;
      uniform float foe;
      uniform float opacity;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float aa = fwidth(r) + 0.01;
        float disc = 1.0 - smoothstep(1.0 - aa * 2.0, 1.0, r);
        float rim = smoothstep(0.80 - aa, 0.80 + aa, r);
        vec3 edge = mix(vec3(0.62, 0.40, 0.18), vec3(0.76, 0.16, 0.32), foe);
        vec4 c = vec4(mix(vec3(1.0, 0.95, 0.84), edge, rim), 1.0) * disc;
        vec2 q = clamp(p / 1.56 + 0.5, 0.0, 1.0);
        vec2 at = vec2(mod(cell, grid.x), grid.y - 1.0 - floor(cell / grid.x));
        vec4 icon = texture2D(map, (at + q) / grid);
        c = icon + c * (1.0 - icon.a);
        gl_FragColor = c * opacity;
      }
    `,{map:{value:null},grid:{value:new B(1,1)},cell:{value:0},foe:{value:0},opacity:{value:1}})),this.badge.material.uniforms.grid.value.set(p.x,p.y),this.badge.material.uniforms.foe.value=t,this.badge.visible=!1;for(let e of[this.shadow,this.sprite,this.bar,this.badge])e.frustumCulled=!1;this.group.add(this.shadow,this.sprite,this.bar,this.badge)}outline(){let{rim:e}=this.sprite.material.uniforms;this.side===1?e.value.set(.74,.1,.27,.95):this.glorious?e.value.set(.98,.9,.66,.9):e.value.set(.13,.08,.06,.6)}dress(){this.change();let e=c(this)&&!this.waiting&&this.wearing===l(this);e!==this.glorious&&(this.glorious=e,this.outline())}change(){let e=this.waiting?this.unitId:l(this);if(this.wearing===e)return;let t=this.skins.sheet(e)||this.wearing?e:this.unitId,n=this.skins.sheet(t);if(!n)return;this.wearing=t,this.heights=w6[t];let r=this.sprite.material.uniforms;r.map.value=n,r.grid.value.set(T6.x,T6.y),r.poseA.value=r.poseB.value=this.poseTo}spot(e,t=0){let n=this.sprite.position.clone().addScaledVector(this.up,this.height*e);return n.x+=this.facing*t,n}get height(){return this.actor.size*(this.glorious?hb:mb[this.level])}get frame(){return this.height/this.heights[Q.idle]}get moving(){return this.travel!==null||this.path.length>0}get wx(){return this.sprite.position.x}get wz(){return this.sprite.position.z}face(e){Math.abs(e)>.2&&(this.facing=e>0?1:-1)}kick(e){this.squash.speed+=e}act(e,t=0,n=0,r=1,i=e.dur){this.asleep||(this.acting={clip:e,t:0,free:i,dx:t||(n?0:this.facing),dz:n,reach:r},this.reel=null,this.fidgetIn=3+Math.random()*5)}performing(e){return this.acting?.clip===e}get busy(){return this.acting!==null&&this.acting.t<this.acting.free}hold(e){this.loop=e&&{pose:Q[e.pose],spin:e.spin},e||(this.loopRot=0)}walk(e,t){this.path.push({x:e,z:t})}hurryUp(){this.path.length&&(this.hurry=3)}carry(e,t){this.travel=null,this.path=[],this.hand={x:e,z:t}}get inHand(){return this.hand!==null}putBack(e,t){this.hand=null,this.lift=0,this.jumpTo(e,t)}dropTo(e,t,n,r){this.hand=null;let i=this.lift;this.goTo(e,t,n,0,!1,r),this.travel.drop=i}goTo(e,t,n,r,i=!1,a){this.hurry=1,this.path=[],this.travel={x0:this.x,z0:this.z,x1:e,z1:t,t:0,dur:n,arc:r,linear:i,drop:0,onEnd:a},r>0&&this.kick(1.2)}jumpTo(e,t){this.travel=null,this.path=[],this.x=this.lastX=e,this.z=t}freeze(e){this.stop=Math.max(this.stop,e)}hurt(e,t,n,r=`white`){if(this.asleep)return;this.glow(.22+e*.45,r);let i=(1.4+e*6.5)/this.actor.weight;this.knockX.speed+=t*i,this.knockZ.speed+=n*i*.7;let a=t*this.facing;this.bendy.speed+=a*(2.2+e*6),this.neck.speed+=a*(5+e*12),this.kick(-(1+e*5)),e>.3?this.reel={t:0,heavy:!0}:!this.reel&&this.flinchIn<=0&&(this.reel={t:0,heavy:!1},this.flinchIn=.55)}glow(e,t){this.flash=Math.max(this.flash,Math.min(.65,e));let n=this.sprite.material.uniforms.flashColor.value;t===`white`?n.setRGB(1,.98,.93):n.setRGB(1,.86,.5)}bloom(){this.glow(0,`white`),this.flash=2.2}launch(e,t=-1){this.asleep||(this.airborne=!0,this.acting=null,this.liftV=fb*e/2,this.loop={pose:Q.hurt,spin:t*Math.PI*2/e},this.loopRot=0)}fallAsleep(e,t,n){if(this.asleep)return;this.asleep=!0,this.sleepTime=0,this.dizzy=this.haste=0,this.acting=null,this.loop=null,this.loopRot=0,this.travel=null,this.path=[],this.airborne=!1,this.carried=!1;let r=(.35+n*.6)/this.actor.weight;this.falling={t:0,dur:.34+n*.14,dx:e*r,dz:t*r*.6,x:this.x,z:this.z,spin:this.actor.fall===`roll`?-2:this.actor.fall===`drift`?0:-1},this.setPose(Q.hurt)}cheer(){this.cheerT=-Math.random()*.35,this.acting=null}wake(){this.inBattle=this.asleep=this.airborne=this.carried=!1,this.acting=this.loop=this.falling=null,this.path=[],this.hurry=1,this.onStep=null,this.cheerT=-1,this.lift=this.liftV=this.loopRot=this.dizzy=this.haste=this.stop=0,this.reel=this.hand=null,this.dim=1,this.hp=this.trail=1,this.shield=this.mana=0,this.facing=this.side===0?1:-1;for(let e of[this.squash,this.bendy,this.neck,this.knockX,this.knockZ])e.reset();this.setPose(Q.idle)}setPose(e,t=!1){if(this.poseTo===e)return;let n=this.sprite.material.uniforms;this.wearing&&(n.poseA.value=this.poseTo,n.poseB.value=e),this.poseTo=e,this.poseMix=+!t}update(e,t,n,r){this.dress(),this.flinchIn-=e;let i=e,a=0;this.stop>0&&(this.stop-=e,i=0,a=Math.sin(t*95+this.phase)*.035);let o=this.body;for(let e of Object.keys(o))o[e]=0;let s=Q.idle,c=!1;this.travelStep(i);let l=this.walkStep(i,r);l&&(this.stride+=i*pb*this.actor.gait.steps*l,s=this.actor.gait.pose(this.stride,o)),this.walking=l>0;let u=this.acting;if(u?(u.t+=i,u.t>=u.clip.dur&&(this.acting=null),function(e,t,n){for(let r of C4){let i=e.tracks[r];if(!i){n[r]=0;continue}let a=1;for(;a<i.length-1&&i[a].t<t;)a++;let o=i[a-1],s=i[a];if(!s){n[r]=o.v;continue}let c=Math.min(1,Math.max(0,(t-o.t)/(s.t-o.t||1e-6)));n[r]=o.v+(s.v-o.v)*w4[s.ease](c)}}(u.clip,Math.min(u.t,u.clip.dur),o),s=function(e,t){let n=Q.idle;for(let r of e.poses)r.t<=t&&(n=r.pose);return n}(u.clip,u.t)):this.reel?s=this.reelStep(i):this.hand?s=Q.cheer:!l&&!this.asleep&&(s=this.idle(i,t)),this.loop&&(s=this.loop.pose,this.loopRot+=this.loop.spin*i,o.rot+=this.loopRot),this.airborne&&this.fly(i,r),this.cheerT>-1&&this.inBattle&&!this.asleep&&!u&&(this.cheerT+=i,this.cheerT>0)){let e=this.cheerT%.52/.52;o.y+=1.44*e*(1-e),o.s+=e<.12?-.14:.08,o.rot+=Math.sin(this.cheerT*6+this.phase)*.08,s=Q.cheer}this.asleep&&(s=this.sleepStep(i,r),c=s===Q.sleep),this.dizzy>0&&!this.airborne&&!this.asleep&&(o.rot+=Math.sin(t*5+this.phase)*.09,o.head+=Math.sin(t*5+this.phase+.8)*.2,u||(s=Q.hurt)),this.setPose(s,c),this.poseMix<1&&(this.poseMix=Math.min(1,this.poseMix+e/(c?.14:.05))),this.squash.step(i),this.squash.v=_b(this.squash.v,-.4,.4);let d=i>0?_b((this.x-this.lastX)/i,-9,9):0;i>0&&(this.lastX=this.x);let f=-d*this.facing*.022;this.bendy.step(i,_b(f,-.2,.2)),this.neck.step(i,_b(f*1.4,-.3,.3)),this.bendy.v=_b(this.bendy.v,-.6,.6),this.neck.v=_b(this.neck.v,-.7,.7),this.knockX.step(i),this.knockZ.step(i),this.flash=Math.max(0,this.flash-e*5);let p=1;this.asleep&&(p=_b(2.1-this.sleepTime,0,1)*.95),this.opacity+=(this.ghost*p-this.opacity)*Math.min(1,e*12),this.flipNow+=_b(this.facing-this.flipNow,-e*22,e*22);let m=u?o.x>0?o.x*u.reach:o.x:0,h=this.x+(u?u.dx*m:0)+this.knockX.v+a,g=this.z+(u?u.dz*m:0)+o.z+this.knockZ.v;this.place(o,h,g,t,n),this.drawBar(h,g,n,e,r),this.drawStatus(r,t,h,g)}reelStep(e){let t=this.reel;return t.t+=e,t.t>(t.heavy?.46:.17)&&(this.reel=null),t.heavy?t.t<.09?Q.hurt:t.t<.28?Q.buckle:Q.stagger:Q.flinch}travelStep(e){if(this.hand){let t=1-Math.exp(-e*26);this.x+=(this.hand.x-this.x)*t,this.z+=(this.hand.z-this.z)*t,this.lift+=(E6-this.lift)*(1-Math.exp(-e*18));return}let t=this.travel;if(t){t.t=Math.min(t.dur,t.t+e);let n=t.t/t.dur,r=t.linear?n:vb(n);this.x=t.x0+(t.x1-t.x0)*r,this.z=t.z0+(t.z1-t.z0)*r,this.airborne||(this.lift=t.arc*4*n*(1-n)+t.drop*(1-n*n)),n>=1&&(this.travel=null,t.arc>0&&this.kick(-2.6-t.arc*3),t.onEnd?.())}else!this.airborne&&!this.falling&&(this.lift=Math.max(0,this.lift-e*6))}walkStep(e,t){if(!this.path[0]||this.travel||this.carried||this.airborne||this.asleep||this.busy&&this.hurry===1)return 0;this.acting&&!this.busy&&(this.acting=null);let n=this.hurry*(this.path.length>1?1.5:1),r=pb*n*e;for(;r>0&&this.path.length>0;){let e=this.path[0],t=e.x-this.x,n=e.z-this.z,i=Math.hypot(t,n);this.acting||this.face(t),i<=r?(this.x=e.x,this.z=e.z,this.path.shift(),r-=i):(this.x+=t/i*r,this.z+=n/i*r,r=0)}this.path.length===0&&(this.hurry=1,this.walking&&this.kick(-1.4));let i=Math.floor(this.stride);if(Math.floor(this.stride+e*pb*this.actor.gait.steps*n)>i){let{dust:e}=this.actor.gait;e>0&&t.emit({x:this.x-this.facing*.18,y:.05,z:this.z+.06,vx:-this.facing*.7,vy:.35,drag:4,life:.4,size:.1+e*.1,grow:.16,cell:X.puff,add:0,alpha:.55,rot:this.stride}),this.onStep?.(this)}return this.acting?0:n}idle(e,t){let n=this.body,{ready:r,weight:i}=this.actor,a=2.3/Math.sqrt(i)*t+this.phase;return this.inBattle?(n.y=r*Math.max(0,Math.sin(a*2.1)),n.s=.022*Math.sin(a*2.1-.6),n.lean=.05+.02*Math.sin(a),n.head=.05*Math.sin(a*1.05+1),this.hp<.3&&(n.head+=.16,n.lean-=.05,n.s=.035*Math.sin(a*2.4))):(n.head=.045*Math.sin(a*.55+1),n.rot=.018*Math.sin(a*.55),this.fidgetIn-=e,this.fidgetIn<0&&this.ghost>.6&&!this.moving&&this.act(this.actor.fidget)),Q.idle}fly(e,t){if(this.lift+=this.liftV*e,this.liftV-=fb*e,!(this.lift>0)){this.lift=0,this.airborne=!1,this.loop=null,this.loopRot=0,this.kick(-6.5),this.neck.speed+=7;for(let e=0;e<6;e++)t.emit({x:this.x,y:.1,z:this.z+.1,vx:Math.cos(e*1.05)*1.6,vz:Math.sin(e*1.05)*.8,vy:.5,drag:4,life:.5,size:.24,grow:.25,cell:X.puff,add:0,alpha:.75,rot:e})}}sleepStep(e,t){let n=this.falling;if(n){n.t+=e;let r=Math.min(1,n.t/n.dur),i=this.actor.fall===`drift`;if(this.x=n.x+n.dx*r,this.z=n.z+n.dz*r,this.lift=(i?.5:.62)*4*r*(1-r),this.body.rot=this.actor.fall===`sit`?-.5*Math.sin(r*Math.PI):n.spin*Math.PI*2*vb(r)*!i,i&&(this.body.rot=Math.sin(r*9)*.25),r<1)return Q.hurt;this.falling=null,this.lift=0,this.kick(-8*this.actor.weight**.3);for(let e=0;e<9;e++){let n=e/9*Math.PI*2;t.emit({x:this.x,y:.12,z:this.z+.1,vx:Math.cos(n)*2.2,vz:Math.sin(n)*1.3,vy:.5,drag:4.5,life:.55,size:.28,grow:.3,cell:X.puff,add:0,alpha:.8,rot:e})}this.onLand?.(this)}return this.sleepTime+=e,this.sleepTime<.18&&(this.lift=Math.sin(this.sleepTime/.18*Math.PI)*.1),this.sleepTime>.3&&this.sleepTime<1.7&&Math.random()<e*2.6&&t.emit({x:this.x+this.facing*.2,y:.6,z:this.z,vx:.15,vy:.55,life:1.1,size:.12,grow:.14,cell:X.dizzy,color:lb,add:.6,alpha:.8,spin:1}),Q.sleep}onLand=null;place(e,t,n,r,i){let a=this.asleep?Math.sin(r*1.6+this.phase)*.035:Math.sin(r*2.3+this.phase)*.014,o=_b(this.squash.v+e.s+a,-.55,.7),s=this.poseTo===Q.sleep?.2:1,c=this.sprite.material.uniforms,l=1+e.big;c.frame.value=this.frame*l,c.tall.value=this.frame*l*this.heights[this.poseTo],c.neck.value=this.actor.neck,c.squash.value.set(1-o*.7,1+o),c.lean.value=e.lean*s,c.bend.value=(e.bend+this.bendy.v)*s,c.head.value=(e.head+this.neck.v)*s,c.spin.value=-e.rot,c.pivot.value=this.height*.5*_b((Math.abs(e.rot)-.35)/.8,0,1),c.flip.value=Math.abs(this.flipNow)<.08?.08*this.facing:this.flipNow,c.flap.value=this.actor.wings?Math.sin(r*(this.walking||this.lift>.1?26:9)+this.phase)*this.actor.wings:0,c.poseMix.value=this.poseMix,c.dim.value+=(this.dim-c.dim.value)*.16,c.flash.value=this.flash,c.opacity.value=this.opacity;let u=this.asleep?0:Math.min(1,this.warmth/20)*(this.glorious?.3:.62+.1*Math.sin(r*2.3+this.phase));c.warm.value+=(u-c.warm.value)*.1;let d=this.lift+Math.max(0,e.y);this.sprite.position.set(t,d,n),this.sprite.quaternion.copy(i),this.up.set(0,1,0).applyQuaternion(i),this.sprite.renderOrder=(this.asleep&&!this.falling?40:100)+n*10+(this.airborne?40:0),this.sprite.visible=this.opacity>.01;let f=1/(1+d*.7),p=(1.02+this.height*.2)*l;this.shadow.position.set(t,0,n+.02),this.shadow.scale.set(p*f*(1-o*.3),1,p*.66*f),this.shadow.material.uniforms.opacity.value=this.opacity*(.55+.45*f),this.shadow.visible=this.sprite.visible}drawBar(e,t,n,r,i){this.barAlpha+=((this.inBattle&&!this.asleep?1:0)-this.barAlpha)*Math.min(1,r*10),this.trail=this.trail>this.hp?Math.max(this.hp,this.trail-r*(.35+(this.trail-this.hp)*1.6)):this.hp;let a=this.bar.material.uniforms;a.hp.value=this.hp,a.trail.value=this.trail,a.shield.value=this.shield,a.mana.value=this.mana,a.ticks.value=this.maxHp/250,a.opacity.value=this.barAlpha*this.opacity;let o=this.sprite.position.y*.6+Math.max(this.height,this.sprite.material.uniforms.tall.value)+.1;this.bar.position.set(e,0,t),this.bar.position.addScaledVector(xb.set(0,1,0).applyQuaternion(n),o),this.bar.quaternion.copy(n),this.bar.visible=this.barAlpha>.02,this.drawBadge(e,t,n,o,r),this.drawLevel(i,n,e,t,o);let s=this.level===3&&this.side===0&&!this.inBattle;(this.glorious||s)&&!this.asleep&&Math.random()<i.dt/gb[s?3:4]&&i.emit({x:e+(Math.random()-.5)*1.1,y:.1+Math.random()*.5,z:t+.05,vy:.55,life:1.3,size:.15,spin:.8,cell:Math.random()<.5?X.crescent:X.star,color:Math.random()<.5?ub:cb,add:.4,alpha:.9*this.opacity})}jingle(){this.pop=1}drawBadge(e,t,n,r,a){let o=this.charm&&!this.asleep?this.skins.charms():null;if(this.badge.visible=o!==null&&this.opacity>.02,!o||!this.charm)return;this.pop=Math.max(0,this.pop-a*1.6);let s=this.badge.material.uniforms;s.map.value=o,s.cell.value=i(this.charm),s.opacity.value=this.opacity;let c=this.barAlpha,l=this.sprite.position.y+.2;this.badge.position.set(e+(-.4-.2*c),0,t),this.badge.position.addScaledVector(xb.set(0,1,0).applyQuaternion(n),l+(r-l)*c),this.badge.quaternion.copy(n),this.badge.scale.setScalar((.52-.08*c)*(1+.9*Math.sin(this.pop*Math.PI))),this.badge.renderOrder=c>.5?2001:this.sprite.renderOrder+1}drawStatus(e,t,n,r){if(this.dizzy>0){this.dizzy-=e.dt;for(let r=0;r<3;r++){let i=t*5+r*Math.PI*2/3,a=this.spot(.98);e.draw({x:n+Math.cos(i)*.36,y:a.y+Math.sin(i)*.08,z:a.z,size:.19,cell:X.star,color:cb,add:0,alpha:this.opacity})}}this.haste>0&&(this.haste-=e.dt,Math.random()<e.dt*9&&e.emit({x:n+(Math.random()-.5)*.6,y:.1,z:r+.1,vy:1.5,life:.45,size:.3,stretch:.35,rot:Math.PI/2,cell:X.streak,color:db,alpha:.8}))}drawLevel(e,t,n,r,i){let a=this.level===4?1:this.level,o=this.level===3&&this.side===0?4:a;if(!(this.level===1||this.opacity<.1||this.asleep||this.inBattle)){xb.set(0,1,0).applyQuaternion(t).multiplyScalar(i+.02);for(let t=0;t<a;t++)e.draw({x:n+(t-(o-1)/2)*.17+xb.x,y:xb.y,z:r+xb.z,size:this.level===4?.27:.18,cell:this.level===4?X.heart:X.star,color:this.level===4?sb:cb,add:0,alpha:this.opacity});o>a&&e.draw({x:n+(o-1)/2*.17+xb.x,y:xb.y,z:r+xb.z,size:.2,cell:X.crescent,color:ub,add:0,alpha:this.opacity*(.55+.4*Math.sin(this.glimmer+=e.dt*3.5))}),this.level===4&&Math.random()<.05&&e.emit({x:n+(Math.random()-.5)*.9,y:.1+Math.random()*.4,z:r,vy:.5,life:1.1,size:.14,cell:X.sparkle,color:Math.random()<.5?sb:ob,alpha:.9*this.opacity})}}dispose(){this.group.removeFromParent(),this.sprite.material.dispose(),this.shadow.material.dispose(),this.bar.material.dispose(),this.badge.material.dispose()}},xb=new V,Sb={prepare:.76,battle:1.14},Cb=.64,wb=n.slam-v,Tb={change:wb,land:wb+.5,end:wb+.75},Eb=$(Tb.end,[0,{pose:`coil`,s:-.1}],[.14,{pose:`charge`}],[Tb.change,{y:.75,s:.06,ease:`io`}],[Tb.change+.01,{pose:`release`}],[Tb.change+.3,{y:.8}],[Tb.land,{y:0,s:-.14,pose:`cheer`,ease:`in`}]),e8=$(.5,[0,{pose:`cheer`}],[.2,{y:.32}],[.4,{y:0,s:-.1}]),t8=class{root=new xa;particles=new Ey;fx=new p2(this.particles);overlay=null;onFinish=()=>{};skins;board;shade;opening=null;hover;band;lit={rows:null,at:0};toys=new Map;selected=null;marking=!1;levels=new Map;waiting=new Set;warming=new Map;rising=new Set;lead=null;source=null;held=null;delayed=[];tallies=new Map;director=null;battling=!1;screen={w:1,h:1};rects=null;shot={pitch:Sb.prepare,dist:40,ox:0,oy:0};from=this.shot;to=this.shot;glide=1;area=w2;shaking=0;frozen=0;time=0;tilt=new Cr;constructor(e){this.skins=e,this.shade=new W(new bl(15.2,9.2).rotateX(-Math.PI/2),py(my,`
      uniform float edge;
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv - 0.5) * vec2(15.2, 9.2);
        vec2 q = max(vec2(max(-6.2 - p.x, p.x - min(6.2, edge)), abs(p.y) - 3.2), 0.0);
        float a = 0.72 * exp(-dot(q, q) / 0.32);
        gl_FragColor = vec4(vec3(0.03, 0.015, 0.02) * a, a);
      }
    `,{edge:{value:99}})),this.shade.position.set(0,0,.25),this.shade.renderOrder=-10,this.board=new W(new bl(g2,_2).rotateX(-Math.PI/2),function(e){return py(my,`
      uniform sampler2D map;
      uniform float own;
      uniform float dim;
      uniform float time;
      uniform float edge;
      varying vec2 vUv;
      varying vec2 vWorld;
      void main() {
        // 开场时棋盘还卷着，只露出已经铺开的部分
        if (vWorld.x > edge) discard;
        vec4 t = texture2D(map, vUv);
        // 左边是提灯的暖光，右后方是月光
        float warm = exp(-dot(vWorld - vec2(-6.5, -0.5), vWorld - vec2(-6.5, -0.5)) / 60.0);
        float moon = exp(-dot(vWorld - vec2(4.5, -3.0), vWorld - vec2(4.5, -3.0)) / 34.0);
        vec3 light = vec3(0.60, 0.57, 0.66) + warm * vec3(0.52, 0.34, 0.10) + moon * vec3(0.16, 0.26, 0.46);
        vec3 c = t.rgb * light;
        // 准备阶段：自己半场的边缘发亮
        vec2 e = min(vWorld - vec2(-6.0, -3.0), vec2(0.0, 3.0) - vWorld);
        float d = min(e.x, e.y);
        float inside = step(0.0, d);
        float line = inside * exp(-d * d / 0.004);
        float glow = inside * exp(-d / 0.35);
        float pulse = 0.85 + 0.15 * sin(time * 2.2);
        c += own * pulse * (line * vec3(0.85, 0.66, 0.30) + glow * vec3(0.22, 0.15, 0.04));
        c *= 1.0 - own * 0.28 * step(0.0, vWorld.x) * step(abs(vWorld.y), 3.0);
        c *= 1.0 - 0.55 * exp((vWorld.x - edge) / 0.5);
        gl_FragColor = vec4(c * dim * t.a, t.a);
      }
    `,{map:{value:e},own:{value:0},dim:{value:1},time:{value:0},edge:{value:99}})}(e.board)),this.board.renderOrder=-9,this.hover=new W(new bl(1,1).rotateX(-Math.PI/2),vy(_y.cell)),this.hover.renderOrder=6,this.hover.visible=!1,this.band=new W(new bl(2,6).rotateX(-Math.PI/2),vy(_y.band)),this.band.renderOrder=5,this.band.visible=!1,this.band.material.uniforms.color.value.setRGB(...Z.gold),this.root.add(this.shade,this.board,this.band,this.hover,this.fx.group,this.particles.mesh),this.fx.warm()}resize(e,t){this.screen=e,this.rects=t,this.to=this.aim(),this.glide=1,this.shot=this.to}aim(){let e=this.battling?`battle`:`prepare`;return this.rects?E2(this.screen,this.rects[e],Sb[e],this.area):this.shot}follow(e){if(!this.director||this.glide<1)return;let t=function(e,t){if(e.length===0)return w2;let n=(e,n)=>{let r=Math.min(...e)-T2,i=Math.max(...e)+T2,a=Math.min(n,Math.max((i-r)/2,n*t)),o=Math.max(a-n,Math.min(n-a,(r+i)/2));return[o-a,o+a]},[r,i]=n(e.map(e=>e.x),g2/2),[a,o]=n(e.map(e=>e.z),_2/2);return{x0:r,x1:i,z0:a,z1:o}}([...this.toys.values()].filter(e=>e.inBattle&&!e.asleep),Cb),n=(n,r)=>{let i=t[n]-this.area[n];return this.area[n]+i*(1-Math.exp(-e*(i*r>0?5:.9)))};this.area={x0:n(`x0`,-1),x1:n(`x1`,1),z0:n(`z0`,-1),z1:n(`z1`,1)},this.shot=this.aim()}setMode(e){this.battling!==e&&(this.battling=e,this.area=w2,this.from=this.shot,this.to=this.aim(),this.glide=0)}open(e,t){if(!this.opening){this.setMode(!1);for(let e of[...this.toys.keys()])this.remove(e);this.opening=new x4(e,()=>this.skins.heroes(),this.fx,{...t,shake:e=>this.shaking=Math.max(this.shaking,e)}),this.root.add(this.opening.group),this.unroll()}}closeOpening(){this.opening&&(this.opening.dispose(),this.opening=null,this.unroll())}get skippable(){return this.opening?.skippable??!0}unroll(){let{opening:e}=this;this.board.material.uniforms.edge.value=e?.edge??99,this.shade.material.uniforms.edge.value=e?e.edge+e.radius*.8:99}selfPoint(){if(!this.opening)return null;let{x:e,y:t,z:n,size:r}=this.opening.self,i=S2(this.shot,this.screen,e,t,n);return{x:i.x,y:i.y,size:i.scale*r}}sync(e,t,n=0){if(this.setMode(e.phase===`battle`||e.phase===`result`),this.battling)return;let r=new Set,i=b(e),a=t&&e.toys.find(e=>e.key===t.key),o=t?.stage&&t.over?.at===`board`?t.over:null,s=o&&i.find(e=>e!==a&&e.spot.at===`board`&&e.spot.col===o.col&&e.spot.row===o.row),l=(e,i,{unitId:a,level:o,warmth:s=0,charm:l},u,d,f)=>{r.add(e);let p=S(i,{col:u,row:d}),m=y2(p.row),h=b2(p.col);this.toys.get(e)?.unitId!==a&&this.remove(e);let g=this.toys.get(e);if(!g&&i===0&&this.held?.unitId===a&&(g=this.held,this.held=null,g.level=o,g.warmth=s,this.toys.set(e,g),this.levels.set(e,o),this.source=g),!g){let t=new bb(a,i,o,this.skins,m,h);g=t,t.warmth=s,this.toys.set(e,t),this.levels.set(e,o),this.root.add(t.group);let r=()=>{this.waiting.delete(e),t.ghost=f,t.lift=.9,i===0?t.dropTo(m,h,.16,()=>this.land(t)):t.goTo(m,h,.28,.45)};i===0&&(this.source=t),n>0?(this.waiting.add(e),this.later(n,()=>this.toys.get(e)===t&&r())):r()}else if(g.inBattle)g.wake(),g.goTo(m,h,.4,.5);else if(t&&e===`t${t.key}`&&t.stage){g.home={x:m,z:h},g.ghost=1,g.charm=l,this.carry(g,t);return}else if(g.inHand){let e=t!==null,n=g;e?g.putBack(m,h):g.dropTo(m,h,.13,()=>this.land(n))}else(g.home.x!==m||g.home.z!==h)&&g.goTo(m,h,.22,.4);g.home={x:m,z:h},g.charm=l;let _=this.levels.get(e)??o;if(o>_){let t=g;this.source=g,this.later(n,()=>{this.toys.get(e)===t&&(t.waiting=c({level:o}),t.level=o,t.waiting?this.rising.add(t):this.celebrate(t,o===4))})}else o<_&&(g.level=o);this.levels.set(e,o),s>g.warmth&&this.warming.set(g,(this.warming.get(g)??0)+s-g.warmth),g.warmth=s,g.ghost=this.waiting.has(e)?0:f};for(let e of i){if(e.spot.at!==`board`)continue;let n=e===s&&a?.spot.at===`board`?a.spot:e.spot,r=e.key===t?.key?.25:e===s&&n===e.spot?.45:1;l(`t${e.key}`,0,e,n.col,n.row,r)}e.opponent.forEach((t,n)=>l(`o${e.round}-${n}`,1,t,t.col,t.row,.78));for(let[e,t]of this.toys)r.has(e)||(t.side===0&&this.fx.puffs(t.x,.3,t.z,8,1.6,.26),this.remove(e));this.syncHeld(t,a??null);let u=t?.stage?this.cellAt(t.x,t.y):null;this.setHover(u&&{col:u.col,row:u.row},o!==null)}remove(e){let t=this.toys.get(e);t&&(t.dispose(),this.toys.delete(e),this.levels.delete(e),this.waiting.delete(e),this.warming.delete(t),this.rising.delete(t),this.source===t&&(this.source=null))}syncHeld(e,t){if(!e?.stage||t?.spot.at===`board`)this.held?.dispose(),this.held=null;else{if(this.held?.unitId!==e.unitId){this.held?.dispose();let n=this.ground(e.x,e.y);this.held=new bb(e.unitId,0,t?.level??1,this.skins,n.x,n.z),this.held.lift=.8,this.root.add(this.held.group)}this.held.charm=t?.charm,this.carry(this.held,e)}}ground(e,t){return C2(this.shot,this.screen,e,t)??{x:0,z:0}}carry(e,t){let n=this.ground(t.x,t.y),r=this.cellAt(t.x,t.y),i=r&&t.over?.at===`board`?.55:0;e.carry(r?n.x+(y2(r.row)-n.x)*i:n.x,r?n.z+(b2(r.col)-n.z)*i:n.z)}land(e){let t=Math.min(1.6,e.actor.weight);e.kick(-7),this.fx.puffs(e.x,.1,e.z,9,1.7+t*.4,.26),this.fx.shock(e.x,e.z,1.7,Z.cream,.32),this.shaking=Math.max(this.shaking,.12+t*.14);for(let t of this.toys.values()){let n=Math.hypot(t.x-e.x,t.z-e.z);t!==e&&n<2.3&&t.kick(3.2/(.6+n))}ie(`place`,{gain:1.1}),g(14)}cellPoint(e,t){let n=S(0,{col:e,row:t}),r=S2(this.shot,this.screen,y2(n.row),.4,b2(n.col));return{x:r.x,y:r.y,size:r.scale}}later(e,t){e<=0?t():this.delayed.push({at:this.time+e,run:t})}runDelayed(e=!1){let t=this.delayed.filter(t=>e||t.at<=this.time);if(t.length!==0){this.delayed=this.delayed.filter(e=>!t.includes(e));for(let e of t)e.run()}}celebrate(e,t){let n=t?[1,.55,.65]:Z.gold;e.glow(.5,`gold`),e.kick(6),e.act($(.55,[0,{pose:`cheer`}],[.22,{y:.38}],[.42,{y:0,s:-.1}])),this.fx.shock(e.x,e.z,t?4.5:2.8,n,.6),this.fx.burst(e.x,e.z,t?4:2.6,n,.5),this.fx.sparks(e.x,.6,e.z+.1,t?26:14,2.8,n,t?X.heart:X.star,.24)}flushWarming(){if(this.battling||this.glide<1||this.warming.size===0||this.delayed.length>0||[...this.warming.keys()].some(e=>e.moving||e.inHand))return;let{source:e}=this,t=[...this.warming].sort(([e],[t])=>e.x-t.x);this.warming.clear(),this.source=null,t.forEach(([t,n],r)=>{this.later(r*.13,()=>{if(!t.group.parent)return;if(!e||e===t||!e.group.parent){this.warmUp(t,n,r);return}let i=new V(e.x,e.height*.6,e.z+.1);this.fx.toss(i,()=>new V(t.x,t.height*.5,t.z+.1),.3,.7,{cell:X.heart,size:.34,color:[1,.62,.4],trail:Z.gold,add:.2},()=>t.group.parent&&this.warmUp(t,n,r))})})}flushRising(){if(!(this.battling||this.glide<1))for(let e of this.rising)e.moving||e.inHand||!this.skins.sheet(d(e.unitId))||(this.rising.delete(e),this.rise(e))}rise(e){let{change:t,land:n,end:r}=Tb,i=()=>e.group.parent!==null&&!e.inHand;this.lead={toy:e,until:this.time+r},e.act(Eb),this.fx.beam(e.x,e.z,2.8,Z.moon,r),this.fx.burst(e.x,e.z,3,Z.moon,t);for(let t=1;t<5;t++)this.later(t*.1,()=>i()&&this.fx.sparks(e.x,.2+t*.14,e.z+.1,5,1.5,Z.moon,t%2?X.crescent:X.star,.2));this.later(t,()=>{e.waiting=!1,i()&&(e.bloom(),this.fx.beam(e.x,e.z,3.6,Z.gold,.6),this.fx.burst(e.x,e.z,6,Z.cream,.6),this.fx.shock(e.x,e.z,7,Z.moon,.7),this.fx.sparks(e.x,1.1,e.z+.1,26,4,Z.gold,X.star,.3),this.fx.sparks(e.x,1.1,e.z+.1,14,3.2,Z.moon,X.crescent,.34),this.shaking=Math.max(this.shaking,.45),g(30))}),this.later(n,()=>{if(i()){this.land(e),this.fx.shock(e.x,e.z,5.5,Z.gold,.6),this.shaking=Math.max(this.shaking,.6);for(let t of this.toys.values())t!==e&&t.side===0&&!t.moving&&!t.inHand&&t.act(e8)}})}hush(e){this.lead=e;for(let t of this.toys.values())t.dim=!e||e.toy===t?1:.5}warmUp(e,t,n){ie(`warm`,{step:t+n*2}),e.kick(3.5),this.fx.sparks(e.x,.5,e.z+.1,5+t*3,1.6,Z.gold,X.heart,.18),this.number(e,`+${t}`,`warm`)}setHover(e,t){this.hover.visible=e!==null,e&&(this.hover.position.set(y2(e.row),.01,b2(e.col)),this.hover.material.uniforms.color.value.setRGB(...t?Z.green:Z.coral))}light(e,t=0){(this.lit.rows!==e||t!==0)&&(this.lit={rows:e,at:this.time+t})}shine(e){let{rows:t,at:n}=this.lit,{uniforms:r}=this.band.material,i=t&&t.reduce((e,t)=>e+y2(S(0,{col:0,row:t}).row),0)/t.length,a=i!==null&&this.time>=n&&(this.band.position.x===i||r.opacity.value<.02);a&&this.band.position.set(i,.008,0),r.opacity.value+=(+!!a-r.opacity.value)*Math.min(1,e*12),r.time.value=this.time,this.band.visible=r.opacity.value>.01}cheer(e){this.later(.3,()=>{let t=this.toys.get(e);t&&!t.inBattle&&this.celebrate(t,!1)})}mark(){let e=this.selected===null?void 0:this.toys.get(this.selected);e?(this.hover.visible=!0,this.hover.position.set(e.x,.01,e.z),this.hover.material.uniforms.color.value.setRGB(...Z.gold)):this.marking&&(this.hover.visible=!1),this.marking=e!==void 0}cellAt(e,t){return function(e,t,n,r){let i=C2(e,t,n,r);if(!i)return null;let a=Math.floor(i.x+6),o=Math.floor(i.z+3);return a>=0&&a<12&&o>=0&&o<6?{col:o,row:a}:null}(this.shot,this.screen,e,t)}toyIdAt(e,t){let n=null,r=1/0;for(let[i,a]of this.toys){if(a.asleep)continue;let o=a.spot(.45),s=S2(this.shot,this.screen,o.x,o.y,o.z),c=Math.hypot((e-s.x)/(s.scale*.55),(t-s.y)/(s.scale*(.12+a.height*.48)));c<1&&c<r&&(n=i,r=c)}return n}startBattle(e){this.runDelayed(!0);for(let e of this.rising)e.waiting=!1;this.rising.clear(),this.hush(null),this.warming.clear(),this.source=null;let t=y(e),n=b(e).map(e=>this.toys.get(`t${e.key}`)),r=e.opponent.map((t,n)=>this.toys.get(`o${e.round}-${n}`));b(e).forEach((e,t)=>n[t].charm=e.charm),e.opponent.forEach((e,t)=>r[t].charm=e.charm);let i=[...n,...r];i.forEach(e=>e.ghost=1),this.setHover(null,!1),this.director=new S6(t,i,this.fx,{number:(e,t,n)=>void this.number(e,t,n),damage:(e,t,n)=>this.damage(e,t,n),shake:e=>this.shaking=Math.max(this.shaking,e),freeze:e=>this.frozen=Math.max(this.frozen,e),finish:()=>this.onFinish(t.result())})}endBattle(){this.director=null,this.fx.clear(),this.tallies.clear(),this.overlay?.replaceChildren()}battleStatus(){let e=this.director;if(!e)return null;let t=t=>e.battle.units.filter(n=>n.side===t&&!e.toyAt(n.uid).asleep).length;return{seconds:Math.floor(e.seconds),own:t(0),foe:t(1),phase:e.phase,fired:Object.values(e.fired).reduce((e,t)=>e+t,0),combos:{...e.fired}}}battleUnit(e){let t=this.director,n=this.toys.get(e);return t&&n?t.battle.units.find((e,r)=>t.toyAt(r)===n)??null:null}damage(e,t,n){let r=this.tallies.get(e);if(r&&r.el.isConnected&&this.time<r.until&&n!==`big`&&r.kind!==`big`){r.sum+=t,r.el.textContent=String(Math.round(r.sum)),n===`magic`&&(r.el.className=`num num-magic`);return}let i=((r?.lane??1)+1)%3,a=this.number(e,String(Math.max(1,Math.round(t))),n,[-.26,.24,0][i]);a&&this.tallies.set(e,{el:a,sum:t,until:this.time+.28,lane:i,kind:n})}number(e,t,n,r=0){if(!this.overlay||this.overlay.childElementCount>28)return null;let i=S2(this.shot,this.screen,e.wx,e.lift+C6,e.wz),a=document.createElement(`span`);return a.className=`num num-${n}`,a.textContent=t,a.style.left=`${i.x+r*i.scale}px`,a.style.top=`${i.y-i.scale*.1}px`,a.style.animationDuration=`${n===`hit`||n===`taken`?.7:n===`warm`||n===`combo`?1.4:1}s`,a.addEventListener(`animationend`,()=>a.remove()),this.overlay.append(a),a}update(e,t){let n=Math.min(.05,e);if(this.time+=n,this.glide<1){this.glide=Math.min(1,this.glide+n/.75);let e=this.glide*this.glide*(3-2*this.glide),t=t=>this.from[t]+(this.to[t]-this.from[t])*e;this.shot={pitch:t(`pitch`),dist:t(`dist`),ox:t(`ox`),oy:t(`oy`)}}this.follow(n);let r=n;this.frozen>0&&(this.frozen-=n,r*=.08);let{pitch:i,dist:a}=this.shot;this.fx.view.set(0,Math.sin(i),Math.cos(i)),this.shaking*=Math.exp(-n*9);let o=N.shake?this.shaking*this.screen.h*.018:0,{w:s,h:c}=this.screen;t.fov=24,t.aspect=s/c,t.near=1,t.far=200,t.position.set(0,Math.sin(i)*a,Math.cos(i)*a),t.rotation.set(-i,0,0),t.setViewOffset(s,c,this.shot.ox+Math.sin(this.time*71)*o,this.shot.oy+Math.cos(this.time*83)*o,s,c),t.updateProjectionMatrix(),this.tilt.copy(t.quaternion),this.fx.tilt.copy(t.quaternion),this.opening?.update(n,this.tilt),this.unroll(),this.runDelayed(),this.flushRising(),this.lead&&this.hush(this.time<this.lead.until&&this.lead.toy.group.parent?this.lead:null),this.flushWarming();let l=r*(this.director?.pace(n)??1),u=Math.max(1,Math.ceil(l*40)),d=l/u;for(let e=0;e<u;e++){this.particles.begin(d),this.director?.update(d),this.fx.update(d);for(let e of this.toys.values())e.update(d,this.time,this.tilt,this.particles);this.held?.update(d,this.time,this.tilt,this.particles),this.particles.end(d)}let f=this.board.material.uniforms;if(f.time.value=this.time,f.dim.value+=((this.director?.focused||this.lead?.58:1)-f.dim.value)*Math.min(1,n*11),f.own.value+=((this.battling||this.opening?0:1)-f.own.value)*Math.min(1,n*5),this.mark(),this.shine(n),this.hover.material.uniforms.time.value=this.time,Math.random()<n*5){let e=Math.random()<.5;this.particles.emit({x:(e?4:-5)+(Math.random()-.5)*5,y:Math.random()*1.6,z:(Math.random()-.5)*6-.5,vx:(Math.random()-.5)*.15,vy:.08+Math.random()*.1,life:4,size:.05+Math.random()*.06,color:e?Z.moon:Z.gold,alpha:.5})}}dispose(){this.closeOpening();for(let e of this.toys.values())e.dispose();this.toys.clear(),this.held?.dispose(),this.fx.dispose(),this.root.removeFromParent()}};function n8(e,t,{l:n,r,b:i}){let a=ee(e,t);return{prepare:{left:n+66*a,right:e-r-66*a,top:32*a,bottom:t-i*.5-64*a},battle:{left:n+64*a,right:e-r-26*a,top:42*a,bottom:t-Math.max(i*.5,6*a)}}}var r8=.03;function i8({skins:e,overlay:t}){let n=h0(e=>e.scene),r=h0(e=>e.size),i=h0(e=>e.camera),a=oe.useRef(null);oe.useEffect(()=>{let{world:r,leave:i}=function(e,t){let n=new t8(e);n.overlay=t,n.onFinish=e=>E.getState().finish(e),k.world=n;let r=``,{flight:i}=E.getState(),a=()=>{let e=E.getState(),{phase:t,round:a}=e.run;if(`${t} ${a}`!==r&&(r=`${t} ${a}`,(t===`prepare`||t===`over`)&&n.endBattle(),t===`battle`)){n.endBattle(),n.sync({...e.run,phase:`prepare`},null),n.sync(e.run,null),n.startBattle(e.run);return}if(e.started&&e.opening){let{seatSelf:t,endOpening:r}=E.getState();n.open([0,...e.run.rivals.map((e,t)=>t+1)].map(t=>te(e.run,t)),{seat:t,done:r});return}n.closeOpening();let o=e.flight!==null&&e.flight!==i;i=e.flight,n.sync(e.run,e.drag,o?v:0)};a();let o=E.subscribe((e,t)=>{(e.run!==t.run||e.drag!==t.drag||e.opening!==t.opening||e.started!==t.started)&&a();let r=C(e),i=e.drag?0:j(e)-(Date.now()-e.glancedAt)/1e3;n.light(r&&O[r],Math.max(0,i)),e.detail!==t.detail&&(n.selected=e.detail?.at??null)});return{world:n,leave:()=>{o(),n.dispose(),k.world===n&&(k.world=null)}}}(e,t);return n.add(r.root),a.current=r,()=>{i(),a.current=null}},[n,e,t]),oe.useEffect(()=>{a.current?.resize({w:r.width,h:r.height},n8(r.width,r.height,function(){let e=document.getElementById(`safe-area`);if(!e)return{l:0,r:0,b:0};let t=getComputedStyle(e);return{l:parseFloat(t.paddingLeft),r:parseFloat(t.paddingRight),b:parseFloat(t.paddingBottom)}}()))},[r,n,e]);let o=oe.useRef(0);return g0(({gl:e},t)=>{let r=a.current;if(o.current+=t,N.saver&&o.current<r8)return;let s=o.current;if(o.current=0,r){r.update(s,i);let e=r.battleStatus();e&&E.getState().setStatus(e)}e.render(n,i)},1),null}function a8({skins:e}){let t=oe.useRef(null),n=oe.useRef(null);return oe.useEffect(()=>{let r=t.current,i=document.createElement(`canvas`);r.append(i);let a=function(e){let t=bv.get(e),n=t?.fiber,r=t?.store;t&&console.warn(`R3F.createRoot should only be called once!`);let i=typeof reportError==`function`?reportError:console.error,a=r||p0(dy,fy),o=n||yv.createContainer(a,_0,null,!1,null,``,i,i,i,null),s=t||{fiber:o,store:a,state:{status:`open`},ready:a0(void 0),configuration:{},ownsRenderer:!1};t||bv.set(e,s);let c=!1;return{get ready(){return s.ready},configure(t={}){if(!xv(s,{type:`use`}))return o0(Error(`R3F: Cannot configure a root after disposal has started.`));let n=s.ready,{promise:r,resolve:i,reject:o}=s0();s.ready=r;let c=n=>{let r=a.getState();r.gl||(s.ownsRenderer=!c0(t.gl),r.set({gl:n})),C0(s,e,t),!s.unwatchDpr&&(t.dpr===void 0||Array.isArray(t.dpr))&&(s.unwatchDpr=function(e){let t=()=>e.store.getState().gl?.xr,n=()=>{var r,i,a;let o=e.store.getState();if((r=t())!=null&&r.isPresenting||(i=t())!=null&&i.getSession!=null&&i.getSession()){t().addEventListener(`sessionend`,n);return}(a=t())==null||a.removeEventListener==null||a.removeEventListener(`sessionend`,n);let s=e.configuration.previous;if(!s)return;let c=s.dpr??[1,2];o.viewport.dpr!==f1(c)&&o.setDpr(c)},r=function(e){if(typeof window>`u`||typeof window.matchMedia!=`function`||!window.devicePixelRatio)return()=>{};let t,n=()=>{try{var e;t=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),typeof t?.addEventListener==`function`?t.addEventListener(`change`,i):(e=t)==null||e.addListener==null||e.addListener(i)}catch{t=void 0}},r=()=>{var e;typeof t?.removeEventListener==`function`?t.removeEventListener(`change`,i):(e=t)==null||e.removeListener==null||e.removeListener(i),t=void 0},i=()=>{r(),n(),e()};return n(),r}(n);return()=>{var e;r(),(e=t())==null||e.removeEventListener==null||e.removeEventListener(`sessionend`,n)}}(s)),i(this)},l=()=>{try{let n=a.getState().gl??l0(e,t.gl);i0(n)?Promise.resolve(n).then(c).catch(o):c(n)}catch(e){o(e)}};return n.status===`pending`?n.then(l,o):l(),r},render(t){if(!xv(s,{type:`use`}))return a;if(!a.getState().gl&&s.ready.status===`fulfilled`&&this.configure(),s.ready.status===`rejected`)throw s.ready.reason;let n=()=>{if(s.state.status!==`open`||s.ready.status===`rejected`)return;if(s.ready.status===`pending`){s.ready.then(n,i);return}let r=s.configuration.previous?.onCreated,l=a1.jsx(Sv,{store:a,children:t,onCreated:r,rootElement:e});c?yv.updateContainer(l,o,null,d1):(c=!0,yv.updateContainerSync(l,o,null,d1),yv.flushSyncWork())};return n(),a},unmount(){bv.get(e)===s&&function(e,t){let n=bv.get(e),r=Symbol(`unmount`);if(!n||!xv(n,{type:`unmount`,token:r}))return;let i=()=>{var t;if(n.ready.status===`pending`){n.ready.then(i,i);return}if(!xv(n,{type:`dispose`,token:r}))return;bv.delete(e);let a=n.store.getState();a.internal.active=!1,Cv(()=>n.unwatchDpr==null?void 0:n.unwatchDpr()),Cv(()=>a.events.disconnect==null?void 0:a.events.disconnect()),(t=a.gl)!=null&&t.xr&&Cv(()=>a.xr.disconnect()),a.scene&&Cv(()=>m1(a.scene));let o=Cv(()=>u0(a.gl,n.ownsRenderer));i0(o)&&o.then(()=>void 0)};yv.updateContainer(null,n.fiber,null,()=>{n.state.status===`closing`&&n.state.token===r&&yv.updateContainer(null,n.fiber,null,i)})}(e)}}}(i),o=()=>{let{offsetWidth:t,offsetHeight:i}=r,{started:o,intro:s}=E.getState();a.configure({frameloop:o&&!s?`always`:`demand`,size:{width:t,height:i,top:0,left:0},flat:!0,linear:!0,dpr:[1,N.saver?1.25:1.75],gl:{alpha:!0,antialias:!1,powerPreference:`high-performance`},camera:{manual:!0}}),a.render(a1.jsx(i8,{skins:e,overlay:n.current}))};o();let s=new ResizeObserver(o);s.observe(r);let c=E.subscribe((e,t)=>{(e.started!==t.started||e.intro!==t.intro||e.prefs.saver!==t.prefs.saver)&&o()});return()=>{c(),s.disconnect(),a.unmount(),i.remove()}},[e]),a1.jsxs(a1.Fragment,{children:[a1.jsx(`div`,{className:`stage`,ref:t}),a1.jsx(`div`,{className:`numbers`,ref:n})]})}function o8(e){let t=new fi(e);return t.colorSpace=``,t.premultiplyAlpha=!0,t.anisotropy=4,t.needsUpdate=!0,t}var s8=40,c8=class{board;thumbs;sheets=new Map;last=-1/0;cast=null;trinkets=null;constructor(e,t){this.board=o8(e),this.thumbs=o8(t)}heroes(){let e=this.cast?null:M(w);return e&&(this.cast=o8(e)),this.cast}charms(){let e=this.trinkets?null:M(re);return e&&(this.trinkets=o8(e)),this.trinkets}sheet(e){let t=this.sheets.get(e);if(t)return t;let n=M(s(e)),r=performance.now();if(!n||r-this.last<s8)return null;this.last=r;let i=o8(n);return this.sheets.set(e,i),i}drop(e){this.sheets.get(e)?.dispose(),this.sheets.delete(e)}};async function l8(){let[e,t]=await Promise.all([u(_),u(ne)]);return new c8(e,t)}export{a8 as Stage,l8 as loadSkins};