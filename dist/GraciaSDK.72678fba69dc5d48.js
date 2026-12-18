var xc=Object.defineProperty;var ur=(t,e)=>{for(var r in e)xc(t,r,{get:e[r],enumerable:!0})};var dr=class{#e;#n;#t;#r=null;#i=null;#s=null;#o=null;#c=!1;enableMesh=!1;constructor(e,r,n){this.#e=e,this.#n=r,this.#t=n,this.#h(),this.#l()}get player(){return this.#e}set entity(e){if(this.#i?.node?.destroy(),this.#i=null,this.#r=e,!e)return;let r=new this.#n.root.constructor("_SplatShadow",this.#n);r.addComponent("render",{type:"box",castShadows:!0,receiveShadows:!1});let n=r.render.meshInstances[0];n.visible=!1,n.cull=!1,e.addChild(r),this.#i=n}get entity(){return this.#r}dispose(){this.#i?.node?.destroy(),this.#i=null,this.#o&&(this.#n.renderer.setMeshInstanceMatrices=this.#o[0],this.#n.graphicsDevice.draw=this.#o[1],this.#o=null)}renderFrame(){let e=this.#n.graphicsDevice,r=e.width,n=e.height;if(!r||!n)return;let i=this.#r?.getWorldTransform().data,s=this.#t?.getWorldTransform().data,o=this.#t?.camera?.projectionMatrix.data;this.#e.frame({width:r,height:n,viewport:{x:0,y:0,width:r,height:n},mesh:this.enableMesh,...i?{model:i}:{},...s&&o?{camera:{pose:s,projection:o},listener:s}:{}}),this.#h()}#l(){let{renderer:e,graphicsDevice:r}=this.#n,n=e.setMeshInstanceMatrices,i=r.draw;this.#o=[n,i];let s=this;e.setMeshInstanceMatrices=function(...o){return o[0]===s.#i&&(s.#c=!0),n.apply(this,o)},r.draw=function(...o){let a=s.#c;if(s.#c=!1,a){s.enableMesh&&s.#e.isReady&&s.#a();return}return i.apply(this,o)}}#a(){let e=this.#n.graphicsDevice,r=e.gl,n=r.getParameter(r.VIEWPORT),i=e.scope.resolve("matrix_viewProjection").value;!i||!n||(this.#s||(this.#s=new(this.#r.getWorldTransform()).constructor),this.#s.data.set(i),this.#s.mul(this.#r.getWorldTransform()),this.#e.renderMesh(this.#s.data,{x:n[0],y:n[1],width:n[2],height:n[3]}),this.#h())}#h(){let e=this.#n.graphicsDevice;e.shader=null,e.boundVao=null,e.textureUnit=-1;let r=e.textureUnits;if(r)for(let n=0;n<r.length;n++)r[n][0]=r[n][1]=r[n][2]=null}};var kt={daylight:{ambient:[3.62,3.54,3.37],topDown:[.5,.45,.4]},cloudy:{ambient:[3.19,3.26,3.44],topDown:[.05,.05,.07]},sunset:{ambient:[4.08,3.01,1.95],topDown:[.25,.12,.02],frontBack:[.15,.06,0],leftRight:[-.3,-.12,0]},indoor:{ambient:[3.72,3.37,2.84],topDown:[.3,.25,.15]},shade:{ambient:[3.12,3.3,3.72],topDown:[.1,.15,.3]},night:{ambient:[2.48,2.66,3.01],topDown:[.08,.1,.15]},off:null};function fr(t){let e=new Float32Array(12);return e.set(t.ambient,0),e.set(t.topDown,3),t.frontBack&&e.set(t.frontBack,6),t.leftRight&&e.set(t.leftRight,9),e}var B=1e-6,W=typeof Float32Array<"u"?Float32Array:Array,Ie=Math.random,Is="zyx";function Ot(t){return t>=0?Math.round(t):t%.5===0?Math.floor(t):Math.round(t)}var O0=Math.PI/180,I0=180/Math.PI;var Nt={};ur(Nt,{add:()=>Uc,adjoint:()=>Pc,clone:()=>bc,copy:()=>_c,create:()=>En,determinant:()=>Rc,equals:()=>Wc,exactEquals:()=>qc,frob:()=>Gc,fromMat2d:()=>Nc,fromMat4:()=>vc,fromQuat:()=>Fc,fromRotation:()=>Oc,fromScaling:()=>Ic,fromTranslation:()=>kc,fromValues:()=>wc,identity:()=>Mc,invert:()=>Tc,mul:()=>Hc,multiply:()=>Ns,multiplyScalar:()=>Xc,multiplyScalarAndAdd:()=>Vc,normalFromMat4:()=>Dc,projection:()=>zc,rotate:()=>Lc,scale:()=>Ac,set:()=>Sc,str:()=>Bc,sub:()=>Yc,subtract:()=>Fs,translate:()=>Cc,transpose:()=>Ec});function En(){var t=new W(9);return W!=Float32Array&&(t[1]=0,t[2]=0,t[3]=0,t[5]=0,t[6]=0,t[7]=0),t[0]=1,t[4]=1,t[8]=1,t}function vc(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[4],t[4]=e[5],t[5]=e[6],t[6]=e[8],t[7]=e[9],t[8]=e[10],t}function bc(t){var e=new W(9);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function _c(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function wc(t,e,r,n,i,s,o,a,l){var h=new W(9);return h[0]=t,h[1]=e,h[2]=r,h[3]=n,h[4]=i,h[5]=s,h[6]=o,h[7]=a,h[8]=l,h}function Sc(t,e,r,n,i,s,o,a,l,h){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t[4]=s,t[5]=o,t[6]=a,t[7]=l,t[8]=h,t}function Mc(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function Ec(t,e){if(t===e){var r=e[1],n=e[2],i=e[5];t[1]=e[3],t[2]=e[6],t[3]=r,t[5]=e[7],t[6]=n,t[7]=i}else t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8];return t}function Tc(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],p=c*o-a*h,d=-c*s+a*l,u=h*s-o*l,g=r*p+n*d+i*u;return g?(g=1/g,t[0]=p*g,t[1]=(-c*n+i*h)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(c*r-i*l)*g,t[5]=(-a*r+i*s)*g,t[6]=u*g,t[7]=(-h*r+n*l)*g,t[8]=(o*r-n*s)*g,t):null}function Pc(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t[0]=o*c-a*h,t[1]=i*h-n*c,t[2]=n*a-i*o,t[3]=a*l-s*c,t[4]=r*c-i*l,t[5]=i*s-r*a,t[6]=s*h-o*l,t[7]=n*l-r*h,t[8]=r*o-n*s,t}function Rc(t){var e=t[0],r=t[1],n=t[2],i=t[3],s=t[4],o=t[5],a=t[6],l=t[7],h=t[8];return e*(h*s-o*l)+r*(-h*i+o*a)+n*(l*i-s*a)}function Ns(t,e,r){var n=e[0],i=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=r[0],u=r[1],g=r[2],f=r[3],m=r[4],y=r[5],v=r[6],_=r[7],b=r[8];return t[0]=d*n+u*o+g*h,t[1]=d*i+u*a+g*c,t[2]=d*s+u*l+g*p,t[3]=f*n+m*o+y*h,t[4]=f*i+m*a+y*c,t[5]=f*s+m*l+y*p,t[6]=v*n+_*o+b*h,t[7]=v*i+_*a+b*c,t[8]=v*s+_*l+b*p,t}function Cc(t,e,r){var n=e[0],i=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=r[0],u=r[1];return t[0]=n,t[1]=i,t[2]=s,t[3]=o,t[4]=a,t[5]=l,t[6]=d*n+u*o+h,t[7]=d*i+u*a+c,t[8]=d*s+u*l+p,t}function Lc(t,e,r){var n=e[0],i=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=Math.sin(r),u=Math.cos(r);return t[0]=u*n+d*o,t[1]=u*i+d*a,t[2]=u*s+d*l,t[3]=u*o-d*n,t[4]=u*a-d*i,t[5]=u*l-d*s,t[6]=h,t[7]=c,t[8]=p,t}function Ac(t,e,r){var n=r[0],i=r[1];return t[0]=n*e[0],t[1]=n*e[1],t[2]=n*e[2],t[3]=i*e[3],t[4]=i*e[4],t[5]=i*e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function kc(t,e){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=e[0],t[7]=e[1],t[8]=1,t}function Oc(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=r,t[2]=0,t[3]=-r,t[4]=n,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function Ic(t,e){return t[0]=e[0],t[1]=0,t[2]=0,t[3]=0,t[4]=e[1],t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function Nc(t,e){return t[0]=e[0],t[1]=e[1],t[2]=0,t[3]=e[2],t[4]=e[3],t[5]=0,t[6]=e[4],t[7]=e[5],t[8]=1,t}function Fc(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=r+r,a=n+n,l=i+i,h=r*o,c=n*o,p=n*a,d=i*o,u=i*a,g=i*l,f=s*o,m=s*a,y=s*l;return t[0]=1-p-g,t[3]=c-y,t[6]=d+m,t[1]=c+y,t[4]=1-h-g,t[7]=u-f,t[2]=d-m,t[5]=u+f,t[8]=1-h-p,t}function Dc(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],p=e[9],d=e[10],u=e[11],g=e[12],f=e[13],m=e[14],y=e[15],v=r*a-n*o,_=r*l-i*o,b=r*h-s*o,x=n*l-i*a,M=n*h-s*a,C=i*h-s*l,P=c*f-p*g,O=c*m-d*g,S=c*y-u*g,D=p*m-d*f,F=p*y-u*f,w=d*y-u*m,R=v*w-_*F+b*D+x*S-M*O+C*P;return R?(R=1/R,t[0]=(a*w-l*F+h*D)*R,t[1]=(l*S-o*w-h*O)*R,t[2]=(o*F-a*S+h*P)*R,t[3]=(i*F-n*w-s*D)*R,t[4]=(r*w-i*S+s*O)*R,t[5]=(n*S-r*F-s*P)*R,t[6]=(f*C-m*M+y*x)*R,t[7]=(m*b-g*C-y*_)*R,t[8]=(g*M-f*b+y*v)*R,t):null}function zc(t,e,r){return t[0]=2/e,t[1]=0,t[2]=0,t[3]=0,t[4]=-2/r,t[5]=0,t[6]=-1,t[7]=1,t[8]=1,t}function Bc(t){return"mat3("+t[0]+", "+t[1]+", "+t[2]+", "+t[3]+", "+t[4]+", "+t[5]+", "+t[6]+", "+t[7]+", "+t[8]+")"}function Gc(t){return Math.sqrt(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]+t[3]*t[3]+t[4]*t[4]+t[5]*t[5]+t[6]*t[6]+t[7]*t[7]+t[8]*t[8])}function Uc(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t[4]=e[4]+r[4],t[5]=e[5]+r[5],t[6]=e[6]+r[6],t[7]=e[7]+r[7],t[8]=e[8]+r[8],t}function Fs(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t[3]=e[3]-r[3],t[4]=e[4]-r[4],t[5]=e[5]-r[5],t[6]=e[6]-r[6],t[7]=e[7]-r[7],t[8]=e[8]-r[8],t}function Xc(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t[4]=e[4]*r,t[5]=e[5]*r,t[6]=e[6]*r,t[7]=e[7]*r,t[8]=e[8]*r,t}function Vc(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t[3]=e[3]+r[3]*n,t[4]=e[4]+r[4]*n,t[5]=e[5]+r[5]*n,t[6]=e[6]+r[6]*n,t[7]=e[7]+r[7]*n,t[8]=e[8]+r[8]*n,t}function qc(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]&&t[4]===e[4]&&t[5]===e[5]&&t[6]===e[6]&&t[7]===e[7]&&t[8]===e[8]}function Wc(t,e){var r=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],p=e[0],d=e[1],u=e[2],g=e[3],f=e[4],m=e[5],y=e[6],v=e[7],_=e[8];return Math.abs(r-p)<=B*Math.max(1,Math.abs(r),Math.abs(p))&&Math.abs(n-d)<=B*Math.max(1,Math.abs(n),Math.abs(d))&&Math.abs(i-u)<=B*Math.max(1,Math.abs(i),Math.abs(u))&&Math.abs(s-g)<=B*Math.max(1,Math.abs(s),Math.abs(g))&&Math.abs(o-f)<=B*Math.max(1,Math.abs(o),Math.abs(f))&&Math.abs(a-m)<=B*Math.max(1,Math.abs(a),Math.abs(m))&&Math.abs(l-y)<=B*Math.max(1,Math.abs(l),Math.abs(y))&&Math.abs(h-v)<=B*Math.max(1,Math.abs(h),Math.abs(v))&&Math.abs(c-_)<=B*Math.max(1,Math.abs(c),Math.abs(_))}var Hc=Ns,Yc=Fs;var I={};ur(I,{add:()=>kh,adjoint:()=>th,clone:()=>jc,copy:()=>Zc,create:()=>$c,decompose:()=>xh,determinant:()=>rh,equals:()=>Fh,exactEquals:()=>Nh,frob:()=>Ah,fromQuat:()=>_h,fromQuat2:()=>mh,fromRotation:()=>ph,fromRotationTranslation:()=>Bs,fromRotationTranslationScale:()=>vh,fromRotationTranslationScaleOrigin:()=>bh,fromScaling:()=>hh,fromTranslation:()=>ch,fromValues:()=>Kc,fromXRotation:()=>uh,fromYRotation:()=>dh,fromZRotation:()=>fh,frustum:()=>wh,getRotation:()=>yh,getScaling:()=>Gs,getTranslation:()=>gh,identity:()=>Ds,invert:()=>eh,lookAt:()=>Rh,mul:()=>Dh,multiply:()=>zs,multiplyScalar:()=>Oh,multiplyScalarAndAdd:()=>Ih,ortho:()=>Th,orthoNO:()=>Xs,orthoZO:()=>Ph,perspective:()=>Sh,perspectiveFromFieldOfView:()=>Eh,perspectiveNO:()=>Us,perspectiveZO:()=>Mh,rotate:()=>sh,rotateX:()=>oh,rotateY:()=>ah,rotateZ:()=>lh,scale:()=>ih,set:()=>Qc,str:()=>Lh,sub:()=>zh,subtract:()=>Vs,targetTo:()=>Ch,translate:()=>nh,transpose:()=>Jc});function $c(){var t=new W(16);return W!=Float32Array&&(t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0),t[0]=1,t[5]=1,t[10]=1,t[15]=1,t}function jc(t){var e=new W(16);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function Zc(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function Kc(t,e,r,n,i,s,o,a,l,h,c,p,d,u,g,f){var m=new W(16);return m[0]=t,m[1]=e,m[2]=r,m[3]=n,m[4]=i,m[5]=s,m[6]=o,m[7]=a,m[8]=l,m[9]=h,m[10]=c,m[11]=p,m[12]=d,m[13]=u,m[14]=g,m[15]=f,m}function Qc(t,e,r,n,i,s,o,a,l,h,c,p,d,u,g,f,m){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t[4]=s,t[5]=o,t[6]=a,t[7]=l,t[8]=h,t[9]=c,t[10]=p,t[11]=d,t[12]=u,t[13]=g,t[14]=f,t[15]=m,t}function Ds(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Jc(t,e){if(t===e){var r=e[1],n=e[2],i=e[3],s=e[6],o=e[7],a=e[11];t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=r,t[6]=e[9],t[7]=e[13],t[8]=n,t[9]=s,t[11]=e[14],t[12]=i,t[13]=o,t[14]=a}else t[0]=e[0],t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=e[1],t[5]=e[5],t[6]=e[9],t[7]=e[13],t[8]=e[2],t[9]=e[6],t[10]=e[10],t[11]=e[14],t[12]=e[3],t[13]=e[7],t[14]=e[11],t[15]=e[15];return t}function eh(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],p=e[9],d=e[10],u=e[11],g=e[12],f=e[13],m=e[14],y=e[15],v=r*a-n*o,_=r*l-i*o,b=r*h-s*o,x=n*l-i*a,M=n*h-s*a,C=i*h-s*l,P=c*f-p*g,O=c*m-d*g,S=c*y-u*g,D=p*m-d*f,F=p*y-u*f,w=d*y-u*m,R=v*w-_*F+b*D+x*S-M*O+C*P;return R?(R=1/R,t[0]=(a*w-l*F+h*D)*R,t[1]=(i*F-n*w-s*D)*R,t[2]=(f*C-m*M+y*x)*R,t[3]=(d*M-p*C-u*x)*R,t[4]=(l*S-o*w-h*O)*R,t[5]=(r*w-i*S+s*O)*R,t[6]=(m*b-g*C-y*_)*R,t[7]=(c*C-d*b+u*_)*R,t[8]=(o*F-a*S+h*P)*R,t[9]=(n*S-r*F-s*P)*R,t[10]=(g*M-f*b+y*v)*R,t[11]=(p*b-c*M-u*v)*R,t[12]=(a*O-o*D-l*P)*R,t[13]=(r*D-n*O+i*P)*R,t[14]=(f*_-g*x-m*v)*R,t[15]=(c*x-p*_+d*v)*R,t):null}function th(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],p=e[9],d=e[10],u=e[11],g=e[12],f=e[13],m=e[14],y=e[15],v=r*a-n*o,_=r*l-i*o,b=r*h-s*o,x=n*l-i*a,M=n*h-s*a,C=i*h-s*l,P=c*f-p*g,O=c*m-d*g,S=c*y-u*g,D=p*m-d*f,F=p*y-u*f,w=d*y-u*m;return t[0]=a*w-l*F+h*D,t[1]=i*F-n*w-s*D,t[2]=f*C-m*M+y*x,t[3]=d*M-p*C-u*x,t[4]=l*S-o*w-h*O,t[5]=r*w-i*S+s*O,t[6]=m*b-g*C-y*_,t[7]=c*C-d*b+u*_,t[8]=o*F-a*S+h*P,t[9]=n*S-r*F-s*P,t[10]=g*M-f*b+y*v,t[11]=p*b-c*M-u*v,t[12]=a*O-o*D-l*P,t[13]=r*D-n*O+i*P,t[14]=f*_-g*x-m*v,t[15]=c*x-p*_+d*v,t}function rh(t){var e=t[0],r=t[1],n=t[2],i=t[3],s=t[4],o=t[5],a=t[6],l=t[7],h=t[8],c=t[9],p=t[10],d=t[11],u=t[12],g=t[13],f=t[14],m=t[15],y=e*o-r*s,v=e*a-n*s,_=r*a-n*o,b=h*g-c*u,x=h*f-p*u,M=c*f-p*g,C=e*M-r*x+n*b,P=s*M-o*x+a*b,O=h*_-c*v+p*y,S=u*_-g*v+f*y;return l*C-i*P+m*O-d*S}function zs(t,e,r){var n=e[0],i=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=e[9],u=e[10],g=e[11],f=e[12],m=e[13],y=e[14],v=e[15],_=r[0],b=r[1],x=r[2],M=r[3];return t[0]=_*n+b*a+x*p+M*f,t[1]=_*i+b*l+x*d+M*m,t[2]=_*s+b*h+x*u+M*y,t[3]=_*o+b*c+x*g+M*v,_=r[4],b=r[5],x=r[6],M=r[7],t[4]=_*n+b*a+x*p+M*f,t[5]=_*i+b*l+x*d+M*m,t[6]=_*s+b*h+x*u+M*y,t[7]=_*o+b*c+x*g+M*v,_=r[8],b=r[9],x=r[10],M=r[11],t[8]=_*n+b*a+x*p+M*f,t[9]=_*i+b*l+x*d+M*m,t[10]=_*s+b*h+x*u+M*y,t[11]=_*o+b*c+x*g+M*v,_=r[12],b=r[13],x=r[14],M=r[15],t[12]=_*n+b*a+x*p+M*f,t[13]=_*i+b*l+x*d+M*m,t[14]=_*s+b*h+x*u+M*y,t[15]=_*o+b*c+x*g+M*v,t}function nh(t,e,r){var n=r[0],i=r[1],s=r[2],o,a,l,h,c,p,d,u,g,f,m,y;return e===t?(t[12]=e[0]*n+e[4]*i+e[8]*s+e[12],t[13]=e[1]*n+e[5]*i+e[9]*s+e[13],t[14]=e[2]*n+e[6]*i+e[10]*s+e[14],t[15]=e[3]*n+e[7]*i+e[11]*s+e[15]):(o=e[0],a=e[1],l=e[2],h=e[3],c=e[4],p=e[5],d=e[6],u=e[7],g=e[8],f=e[9],m=e[10],y=e[11],t[0]=o,t[1]=a,t[2]=l,t[3]=h,t[4]=c,t[5]=p,t[6]=d,t[7]=u,t[8]=g,t[9]=f,t[10]=m,t[11]=y,t[12]=o*n+c*i+g*s+e[12],t[13]=a*n+p*i+f*s+e[13],t[14]=l*n+d*i+m*s+e[14],t[15]=h*n+u*i+y*s+e[15]),t}function ih(t,e,r){var n=r[0],i=r[1],s=r[2];return t[0]=e[0]*n,t[1]=e[1]*n,t[2]=e[2]*n,t[3]=e[3]*n,t[4]=e[4]*i,t[5]=e[5]*i,t[6]=e[6]*i,t[7]=e[7]*i,t[8]=e[8]*s,t[9]=e[9]*s,t[10]=e[10]*s,t[11]=e[11]*s,t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function sh(t,e,r,n){var i=n[0],s=n[1],o=n[2],a=Math.sqrt(i*i+s*s+o*o),l,h,c,p,d,u,g,f,m,y,v,_,b,x,M,C,P,O,S,D,F,w,R,L;return a<B?null:(a=1/a,i*=a,s*=a,o*=a,l=Math.sin(r),h=Math.cos(r),c=1-h,p=e[0],d=e[1],u=e[2],g=e[3],f=e[4],m=e[5],y=e[6],v=e[7],_=e[8],b=e[9],x=e[10],M=e[11],C=i*i*c+h,P=s*i*c+o*l,O=o*i*c-s*l,S=i*s*c-o*l,D=s*s*c+h,F=o*s*c+i*l,w=i*o*c+s*l,R=s*o*c-i*l,L=o*o*c+h,t[0]=p*C+f*P+_*O,t[1]=d*C+m*P+b*O,t[2]=u*C+y*P+x*O,t[3]=g*C+v*P+M*O,t[4]=p*S+f*D+_*F,t[5]=d*S+m*D+b*F,t[6]=u*S+y*D+x*F,t[7]=g*S+v*D+M*F,t[8]=p*w+f*R+_*L,t[9]=d*w+m*R+b*L,t[10]=u*w+y*R+x*L,t[11]=g*w+v*R+M*L,e!==t&&(t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t)}function oh(t,e,r){var n=Math.sin(r),i=Math.cos(r),s=e[4],o=e[5],a=e[6],l=e[7],h=e[8],c=e[9],p=e[10],d=e[11];return e!==t&&(t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[4]=s*i+h*n,t[5]=o*i+c*n,t[6]=a*i+p*n,t[7]=l*i+d*n,t[8]=h*i-s*n,t[9]=c*i-o*n,t[10]=p*i-a*n,t[11]=d*i-l*n,t}function ah(t,e,r){var n=Math.sin(r),i=Math.cos(r),s=e[0],o=e[1],a=e[2],l=e[3],h=e[8],c=e[9],p=e[10],d=e[11];return e!==t&&(t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*i-h*n,t[1]=o*i-c*n,t[2]=a*i-p*n,t[3]=l*i-d*n,t[8]=s*n+h*i,t[9]=o*n+c*i,t[10]=a*n+p*i,t[11]=l*n+d*i,t}function lh(t,e,r){var n=Math.sin(r),i=Math.cos(r),s=e[0],o=e[1],a=e[2],l=e[3],h=e[4],c=e[5],p=e[6],d=e[7];return e!==t&&(t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*i+h*n,t[1]=o*i+c*n,t[2]=a*i+p*n,t[3]=l*i+d*n,t[4]=h*i-s*n,t[5]=c*i-o*n,t[6]=p*i-a*n,t[7]=d*i-l*n,t}function ch(t,e){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=e[0],t[13]=e[1],t[14]=e[2],t[15]=1,t}function hh(t,e){return t[0]=e[0],t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=e[1],t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=e[2],t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function ph(t,e,r){var n=r[0],i=r[1],s=r[2],o=Math.sqrt(n*n+i*i+s*s),a,l,h;return o<B?null:(o=1/o,n*=o,i*=o,s*=o,a=Math.sin(e),l=Math.cos(e),h=1-l,t[0]=n*n*h+l,t[1]=i*n*h+s*a,t[2]=s*n*h-i*a,t[3]=0,t[4]=n*i*h-s*a,t[5]=i*i*h+l,t[6]=s*i*h+n*a,t[7]=0,t[8]=n*s*h+i*a,t[9]=i*s*h-n*a,t[10]=s*s*h+l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t)}function uh(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=n,t[6]=r,t[7]=0,t[8]=0,t[9]=-r,t[10]=n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function dh(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=0,t[2]=-r,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=r,t[9]=0,t[10]=n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function fh(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=r,t[2]=0,t[3]=0,t[4]=-r,t[5]=n,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Bs(t,e,r){var n=e[0],i=e[1],s=e[2],o=e[3],a=n+n,l=i+i,h=s+s,c=n*a,p=n*l,d=n*h,u=i*l,g=i*h,f=s*h,m=o*a,y=o*l,v=o*h;return t[0]=1-(u+f),t[1]=p+v,t[2]=d-y,t[3]=0,t[4]=p-v,t[5]=1-(c+f),t[6]=g+m,t[7]=0,t[8]=d+y,t[9]=g-m,t[10]=1-(c+u),t[11]=0,t[12]=r[0],t[13]=r[1],t[14]=r[2],t[15]=1,t}function mh(t,e){var r=new W(3),n=-e[0],i=-e[1],s=-e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=n*n+i*i+s*s+o*o;return p>0?(r[0]=(a*o+c*n+l*s-h*i)*2/p,r[1]=(l*o+c*i+h*n-a*s)*2/p,r[2]=(h*o+c*s+a*i-l*n)*2/p):(r[0]=(a*o+c*n+l*s-h*i)*2,r[1]=(l*o+c*i+h*n-a*s)*2,r[2]=(h*o+c*s+a*i-l*n)*2),Bs(t,e,r),t}function gh(t,e){return t[0]=e[12],t[1]=e[13],t[2]=e[14],t}function Gs(t,e){var r=e[0],n=e[1],i=e[2],s=e[4],o=e[5],a=e[6],l=e[8],h=e[9],c=e[10];return t[0]=Math.sqrt(r*r+n*n+i*i),t[1]=Math.sqrt(s*s+o*o+a*a),t[2]=Math.sqrt(l*l+h*h+c*c),t}function yh(t,e){var r=new W(3);Gs(r,e);var n=1/r[0],i=1/r[1],s=1/r[2],o=e[0]*n,a=e[1]*i,l=e[2]*s,h=e[4]*n,c=e[5]*i,p=e[6]*s,d=e[8]*n,u=e[9]*i,g=e[10]*s,f=o+c+g,m=0;return f>0?(m=Math.sqrt(f+1)*2,t[3]=.25*m,t[0]=(p-u)/m,t[1]=(d-l)/m,t[2]=(a-h)/m):o>c&&o>g?(m=Math.sqrt(1+o-c-g)*2,t[3]=(p-u)/m,t[0]=.25*m,t[1]=(a+h)/m,t[2]=(d+l)/m):c>g?(m=Math.sqrt(1+c-o-g)*2,t[3]=(d-l)/m,t[0]=(a+h)/m,t[1]=.25*m,t[2]=(p+u)/m):(m=Math.sqrt(1+g-o-c)*2,t[3]=(a-h)/m,t[0]=(d+l)/m,t[1]=(p+u)/m,t[2]=.25*m),t}function xh(t,e,r,n){e[0]=n[12],e[1]=n[13],e[2]=n[14];var i=n[0],s=n[1],o=n[2],a=n[4],l=n[5],h=n[6],c=n[8],p=n[9],d=n[10];r[0]=Math.sqrt(i*i+s*s+o*o),r[1]=Math.sqrt(a*a+l*l+h*h),r[2]=Math.sqrt(c*c+p*p+d*d);var u=1/r[0],g=1/r[1],f=1/r[2],m=i*u,y=s*g,v=o*f,_=a*u,b=l*g,x=h*f,M=c*u,C=p*g,P=d*f,O=m+b+P,S=0;return O>0?(S=Math.sqrt(O+1)*2,t[3]=.25*S,t[0]=(x-C)/S,t[1]=(M-v)/S,t[2]=(y-_)/S):m>b&&m>P?(S=Math.sqrt(1+m-b-P)*2,t[3]=(x-C)/S,t[0]=.25*S,t[1]=(y+_)/S,t[2]=(M+v)/S):b>P?(S=Math.sqrt(1+b-m-P)*2,t[3]=(M-v)/S,t[0]=(y+_)/S,t[1]=.25*S,t[2]=(x+C)/S):(S=Math.sqrt(1+P-m-b)*2,t[3]=(y-_)/S,t[0]=(M+v)/S,t[1]=(x+C)/S,t[2]=.25*S),t}function vh(t,e,r,n){var i=e[0],s=e[1],o=e[2],a=e[3],l=i+i,h=s+s,c=o+o,p=i*l,d=i*h,u=i*c,g=s*h,f=s*c,m=o*c,y=a*l,v=a*h,_=a*c,b=n[0],x=n[1],M=n[2];return t[0]=(1-(g+m))*b,t[1]=(d+_)*b,t[2]=(u-v)*b,t[3]=0,t[4]=(d-_)*x,t[5]=(1-(p+m))*x,t[6]=(f+y)*x,t[7]=0,t[8]=(u+v)*M,t[9]=(f-y)*M,t[10]=(1-(p+g))*M,t[11]=0,t[12]=r[0],t[13]=r[1],t[14]=r[2],t[15]=1,t}function bh(t,e,r,n,i){var s=e[0],o=e[1],a=e[2],l=e[3],h=s+s,c=o+o,p=a+a,d=s*h,u=s*c,g=s*p,f=o*c,m=o*p,y=a*p,v=l*h,_=l*c,b=l*p,x=n[0],M=n[1],C=n[2],P=i[0],O=i[1],S=i[2],D=(1-(f+y))*x,F=(u+b)*x,w=(g-_)*x,R=(u-b)*M,L=(1-(d+y))*M,z=(m+v)*M,Y=(g+_)*C,ee=(m-v)*C,Ce=(1-(d+f))*C;return t[0]=D,t[1]=F,t[2]=w,t[3]=0,t[4]=R,t[5]=L,t[6]=z,t[7]=0,t[8]=Y,t[9]=ee,t[10]=Ce,t[11]=0,t[12]=r[0]+P-(D*P+R*O+Y*S),t[13]=r[1]+O-(F*P+L*O+ee*S),t[14]=r[2]+S-(w*P+z*O+Ce*S),t[15]=1,t}function _h(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=r+r,a=n+n,l=i+i,h=r*o,c=n*o,p=n*a,d=i*o,u=i*a,g=i*l,f=s*o,m=s*a,y=s*l;return t[0]=1-p-g,t[1]=c+y,t[2]=d-m,t[3]=0,t[4]=c-y,t[5]=1-h-g,t[6]=u+f,t[7]=0,t[8]=d+m,t[9]=u-f,t[10]=1-h-p,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function wh(t,e,r,n,i,s,o){var a=1/(r-e),l=1/(i-n),h=1/(s-o);return t[0]=s*2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s*2*l,t[6]=0,t[7]=0,t[8]=(r+e)*a,t[9]=(i+n)*l,t[10]=(o+s)*h,t[11]=-1,t[12]=0,t[13]=0,t[14]=o*s*2*h,t[15]=0,t}function Us(t,e,r,n,i){var s=1/Math.tan(e/2);if(t[0]=s/r,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,i!=null&&i!==1/0){var o=1/(n-i);t[10]=(i+n)*o,t[14]=2*i*n*o}else t[10]=-1,t[14]=-2*n;return t}var Sh=Us;function Mh(t,e,r,n,i){var s=1/Math.tan(e/2);if(t[0]=s/r,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,i!=null&&i!==1/0){var o=1/(n-i);t[10]=i*o,t[14]=i*n*o}else t[10]=-1,t[14]=-n;return t}function Eh(t,e,r,n){var i=Math.tan(e.upDegrees*Math.PI/180),s=Math.tan(e.downDegrees*Math.PI/180),o=Math.tan(e.leftDegrees*Math.PI/180),a=Math.tan(e.rightDegrees*Math.PI/180),l=2/(o+a),h=2/(i+s);return t[0]=l,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=h,t[6]=0,t[7]=0,t[8]=-((o-a)*l*.5),t[9]=(i-s)*h*.5,t[10]=n/(r-n),t[11]=-1,t[12]=0,t[13]=0,t[14]=n*r/(r-n),t[15]=0,t}function Xs(t,e,r,n,i,s,o){var a=1/(e-r),l=1/(n-i),h=1/(s-o);return t[0]=-2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*l,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=2*h,t[11]=0,t[12]=(e+r)*a,t[13]=(i+n)*l,t[14]=(o+s)*h,t[15]=1,t}var Th=Xs;function Ph(t,e,r,n,i,s,o){var a=1/(e-r),l=1/(n-i),h=1/(s-o);return t[0]=-2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*l,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=h,t[11]=0,t[12]=(e+r)*a,t[13]=(i+n)*l,t[14]=s*h,t[15]=1,t}function Rh(t,e,r,n){var i,s,o,a,l,h,c,p,d,u,g=e[0],f=e[1],m=e[2],y=n[0],v=n[1],_=n[2],b=r[0],x=r[1],M=r[2];return Math.abs(g-b)<B&&Math.abs(f-x)<B&&Math.abs(m-M)<B?Ds(t):(c=g-b,p=f-x,d=m-M,u=1/Math.sqrt(c*c+p*p+d*d),c*=u,p*=u,d*=u,i=v*d-_*p,s=_*c-y*d,o=y*p-v*c,u=Math.sqrt(i*i+s*s+o*o),u?(u=1/u,i*=u,s*=u,o*=u):(i=0,s=0,o=0),a=p*o-d*s,l=d*i-c*o,h=c*s-p*i,u=Math.sqrt(a*a+l*l+h*h),u?(u=1/u,a*=u,l*=u,h*=u):(a=0,l=0,h=0),t[0]=i,t[1]=a,t[2]=c,t[3]=0,t[4]=s,t[5]=l,t[6]=p,t[7]=0,t[8]=o,t[9]=h,t[10]=d,t[11]=0,t[12]=-(i*g+s*f+o*m),t[13]=-(a*g+l*f+h*m),t[14]=-(c*g+p*f+d*m),t[15]=1,t)}function Ch(t,e,r,n){var i=e[0],s=e[1],o=e[2],a=n[0],l=n[1],h=n[2],c=i-r[0],p=s-r[1],d=o-r[2],u=c*c+p*p+d*d;u>0&&(u=1/Math.sqrt(u),c*=u,p*=u,d*=u);var g=l*d-h*p,f=h*c-a*d,m=a*p-l*c;return u=g*g+f*f+m*m,u>0&&(u=1/Math.sqrt(u),g*=u,f*=u,m*=u),t[0]=g,t[1]=f,t[2]=m,t[3]=0,t[4]=p*m-d*f,t[5]=d*g-c*m,t[6]=c*f-p*g,t[7]=0,t[8]=c,t[9]=p,t[10]=d,t[11]=0,t[12]=i,t[13]=s,t[14]=o,t[15]=1,t}function Lh(t){return"mat4("+t[0]+", "+t[1]+", "+t[2]+", "+t[3]+", "+t[4]+", "+t[5]+", "+t[6]+", "+t[7]+", "+t[8]+", "+t[9]+", "+t[10]+", "+t[11]+", "+t[12]+", "+t[13]+", "+t[14]+", "+t[15]+")"}function Ah(t){return Math.sqrt(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]+t[3]*t[3]+t[4]*t[4]+t[5]*t[5]+t[6]*t[6]+t[7]*t[7]+t[8]*t[8]+t[9]*t[9]+t[10]*t[10]+t[11]*t[11]+t[12]*t[12]+t[13]*t[13]+t[14]*t[14]+t[15]*t[15])}function kh(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t[4]=e[4]+r[4],t[5]=e[5]+r[5],t[6]=e[6]+r[6],t[7]=e[7]+r[7],t[8]=e[8]+r[8],t[9]=e[9]+r[9],t[10]=e[10]+r[10],t[11]=e[11]+r[11],t[12]=e[12]+r[12],t[13]=e[13]+r[13],t[14]=e[14]+r[14],t[15]=e[15]+r[15],t}function Vs(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t[3]=e[3]-r[3],t[4]=e[4]-r[4],t[5]=e[5]-r[5],t[6]=e[6]-r[6],t[7]=e[7]-r[7],t[8]=e[8]-r[8],t[9]=e[9]-r[9],t[10]=e[10]-r[10],t[11]=e[11]-r[11],t[12]=e[12]-r[12],t[13]=e[13]-r[13],t[14]=e[14]-r[14],t[15]=e[15]-r[15],t}function Oh(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t[4]=e[4]*r,t[5]=e[5]*r,t[6]=e[6]*r,t[7]=e[7]*r,t[8]=e[8]*r,t[9]=e[9]*r,t[10]=e[10]*r,t[11]=e[11]*r,t[12]=e[12]*r,t[13]=e[13]*r,t[14]=e[14]*r,t[15]=e[15]*r,t}function Ih(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t[3]=e[3]+r[3]*n,t[4]=e[4]+r[4]*n,t[5]=e[5]+r[5]*n,t[6]=e[6]+r[6]*n,t[7]=e[7]+r[7]*n,t[8]=e[8]+r[8]*n,t[9]=e[9]+r[9]*n,t[10]=e[10]+r[10]*n,t[11]=e[11]+r[11]*n,t[12]=e[12]+r[12]*n,t[13]=e[13]+r[13]*n,t[14]=e[14]+r[14]*n,t[15]=e[15]+r[15]*n,t}function Nh(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]&&t[4]===e[4]&&t[5]===e[5]&&t[6]===e[6]&&t[7]===e[7]&&t[8]===e[8]&&t[9]===e[9]&&t[10]===e[10]&&t[11]===e[11]&&t[12]===e[12]&&t[13]===e[13]&&t[14]===e[14]&&t[15]===e[15]}function Fh(t,e){var r=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],p=t[9],d=t[10],u=t[11],g=t[12],f=t[13],m=t[14],y=t[15],v=e[0],_=e[1],b=e[2],x=e[3],M=e[4],C=e[5],P=e[6],O=e[7],S=e[8],D=e[9],F=e[10],w=e[11],R=e[12],L=e[13],z=e[14],Y=e[15];return Math.abs(r-v)<=B*Math.max(1,Math.abs(r),Math.abs(v))&&Math.abs(n-_)<=B*Math.max(1,Math.abs(n),Math.abs(_))&&Math.abs(i-b)<=B*Math.max(1,Math.abs(i),Math.abs(b))&&Math.abs(s-x)<=B*Math.max(1,Math.abs(s),Math.abs(x))&&Math.abs(o-M)<=B*Math.max(1,Math.abs(o),Math.abs(M))&&Math.abs(a-C)<=B*Math.max(1,Math.abs(a),Math.abs(C))&&Math.abs(l-P)<=B*Math.max(1,Math.abs(l),Math.abs(P))&&Math.abs(h-O)<=B*Math.max(1,Math.abs(h),Math.abs(O))&&Math.abs(c-S)<=B*Math.max(1,Math.abs(c),Math.abs(S))&&Math.abs(p-D)<=B*Math.max(1,Math.abs(p),Math.abs(D))&&Math.abs(d-F)<=B*Math.max(1,Math.abs(d),Math.abs(F))&&Math.abs(u-w)<=B*Math.max(1,Math.abs(u),Math.abs(w))&&Math.abs(g-R)<=B*Math.max(1,Math.abs(g),Math.abs(R))&&Math.abs(f-L)<=B*Math.max(1,Math.abs(f),Math.abs(L))&&Math.abs(m-z)<=B*Math.max(1,Math.abs(m),Math.abs(z))&&Math.abs(y-Y)<=B*Math.max(1,Math.abs(y),Math.abs(Y))}var Dh=zs,zh=Vs;var U={};ur(U,{add:()=>Gp,calculateW:()=>Cp,clone:()=>Fp,conjugate:()=>Op,copy:()=>zp,create:()=>Cn,dot:()=>mo,equals:()=>Hp,exactEquals:()=>Wp,exp:()=>ho,fromEuler:()=>Ip,fromMat3:()=>uo,fromValues:()=>Dp,getAngle:()=>Ep,getAxisAngle:()=>Mp,identity:()=>Sp,invert:()=>kp,len:()=>Vp,length:()=>go,lerp:()=>Xp,ln:()=>po,mul:()=>Up,multiply:()=>co,normalize:()=>Ln,pow:()=>Lp,random:()=>Ap,rotateX:()=>Tp,rotateY:()=>Pp,rotateZ:()=>Rp,rotationTo:()=>Yp,scale:()=>fo,set:()=>Bp,setAxes:()=>jp,setAxisAngle:()=>lo,slerp:()=>yr,sqlerp:()=>$p,sqrLen:()=>qp,squaredLength:()=>yo,str:()=>Np});var E={};ur(E,{add:()=>Xh,angle:()=>cp,bezier:()=>tp,ceil:()=>Vh,clone:()=>Bh,copy:()=>Gh,create:()=>mr,cross:()=>Dt,dist:()=>yp,distance:()=>$s,div:()=>gp,divide:()=>Ys,dot:()=>Ft,equals:()=>dp,exactEquals:()=>up,floor:()=>qh,forEach:()=>bp,fromValues:()=>gr,hermite:()=>ep,inverse:()=>Kh,len:()=>Pn,length:()=>qs,lerp:()=>Qh,max:()=>Hh,min:()=>Wh,mul:()=>mp,multiply:()=>Hs,negate:()=>Zh,normalize:()=>Tn,random:()=>rp,rotateX:()=>op,rotateY:()=>ap,rotateZ:()=>lp,round:()=>Yh,scale:()=>$h,scaleAndAdd:()=>jh,set:()=>Uh,slerp:()=>Jh,sqrDist:()=>xp,sqrLen:()=>vp,squaredDistance:()=>js,squaredLength:()=>Zs,str:()=>pp,sub:()=>fp,subtract:()=>Ws,transformMat3:()=>ip,transformMat4:()=>np,transformQuat:()=>sp,zero:()=>hp});function mr(){var t=new W(3);return W!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t}function Bh(t){var e=new W(3);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function qs(t){var e=t[0],r=t[1],n=t[2];return Math.sqrt(e*e+r*r+n*n)}function gr(t,e,r){var n=new W(3);return n[0]=t,n[1]=e,n[2]=r,n}function Gh(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t}function Uh(t,e,r,n){return t[0]=e,t[1]=r,t[2]=n,t}function Xh(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t}function Ws(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t}function Hs(t,e,r){return t[0]=e[0]*r[0],t[1]=e[1]*r[1],t[2]=e[2]*r[2],t}function Ys(t,e,r){return t[0]=e[0]/r[0],t[1]=e[1]/r[1],t[2]=e[2]/r[2],t}function Vh(t,e){return t[0]=Math.ceil(e[0]),t[1]=Math.ceil(e[1]),t[2]=Math.ceil(e[2]),t}function qh(t,e){return t[0]=Math.floor(e[0]),t[1]=Math.floor(e[1]),t[2]=Math.floor(e[2]),t}function Wh(t,e,r){return t[0]=Math.min(e[0],r[0]),t[1]=Math.min(e[1],r[1]),t[2]=Math.min(e[2],r[2]),t}function Hh(t,e,r){return t[0]=Math.max(e[0],r[0]),t[1]=Math.max(e[1],r[1]),t[2]=Math.max(e[2],r[2]),t}function Yh(t,e){return t[0]=Ot(e[0]),t[1]=Ot(e[1]),t[2]=Ot(e[2]),t}function $h(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t}function jh(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t}function $s(t,e){var r=e[0]-t[0],n=e[1]-t[1],i=e[2]-t[2];return Math.sqrt(r*r+n*n+i*i)}function js(t,e){var r=e[0]-t[0],n=e[1]-t[1],i=e[2]-t[2];return r*r+n*n+i*i}function Zs(t){var e=t[0],r=t[1],n=t[2];return e*e+r*r+n*n}function Zh(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t}function Kh(t,e){return t[0]=1/e[0],t[1]=1/e[1],t[2]=1/e[2],t}function Tn(t,e){var r=e[0],n=e[1],i=e[2],s=r*r+n*n+i*i;return s>0&&(s=1/Math.sqrt(s)),t[0]=e[0]*s,t[1]=e[1]*s,t[2]=e[2]*s,t}function Ft(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function Dt(t,e,r){var n=e[0],i=e[1],s=e[2],o=r[0],a=r[1],l=r[2];return t[0]=i*l-s*a,t[1]=s*o-n*l,t[2]=n*a-i*o,t}function Qh(t,e,r,n){var i=e[0],s=e[1],o=e[2];return t[0]=i+n*(r[0]-i),t[1]=s+n*(r[1]-s),t[2]=o+n*(r[2]-o),t}function Jh(t,e,r,n){var i=Math.acos(Math.min(Math.max(Ft(e,r),-1),1)),s=Math.sin(i),o=Math.sin((1-n)*i)/s,a=Math.sin(n*i)/s;return t[0]=o*e[0]+a*r[0],t[1]=o*e[1]+a*r[1],t[2]=o*e[2]+a*r[2],t}function ep(t,e,r,n,i,s){var o=s*s,a=o*(2*s-3)+1,l=o*(s-2)+s,h=o*(s-1),c=o*(3-2*s);return t[0]=e[0]*a+r[0]*l+n[0]*h+i[0]*c,t[1]=e[1]*a+r[1]*l+n[1]*h+i[1]*c,t[2]=e[2]*a+r[2]*l+n[2]*h+i[2]*c,t}function tp(t,e,r,n,i,s){var o=1-s,a=o*o,l=s*s,h=a*o,c=3*s*a,p=3*l*o,d=l*s;return t[0]=e[0]*h+r[0]*c+n[0]*p+i[0]*d,t[1]=e[1]*h+r[1]*c+n[1]*p+i[1]*d,t[2]=e[2]*h+r[2]*c+n[2]*p+i[2]*d,t}function rp(t,e){e=e===void 0?1:e;var r=Ie()*2*Math.PI,n=Ie()*2-1,i=Math.sqrt(1-n*n)*e;return t[0]=Math.cos(r)*i,t[1]=Math.sin(r)*i,t[2]=n*e,t}function np(t,e,r){var n=e[0],i=e[1],s=e[2],o=r[3]*n+r[7]*i+r[11]*s+r[15];return o=o||1,t[0]=(r[0]*n+r[4]*i+r[8]*s+r[12])/o,t[1]=(r[1]*n+r[5]*i+r[9]*s+r[13])/o,t[2]=(r[2]*n+r[6]*i+r[10]*s+r[14])/o,t}function ip(t,e,r){var n=e[0],i=e[1],s=e[2];return t[0]=n*r[0]+i*r[3]+s*r[6],t[1]=n*r[1]+i*r[4]+s*r[7],t[2]=n*r[2]+i*r[5]+s*r[8],t}function sp(t,e,r){var n=r[0],i=r[1],s=r[2],o=r[3],a=e[0],l=e[1],h=e[2],c=i*h-s*l,p=s*a-n*h,d=n*l-i*a;return c=c+c,p=p+p,d=d+d,t[0]=a+o*c+i*d-s*p,t[1]=l+o*p+s*c-n*d,t[2]=h+o*d+n*p-i*c,t}function op(t,e,r,n){var i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[0],s[1]=i[1]*Math.cos(n)-i[2]*Math.sin(n),s[2]=i[1]*Math.sin(n)+i[2]*Math.cos(n),t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function ap(t,e,r,n){var i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[2]*Math.sin(n)+i[0]*Math.cos(n),s[1]=i[1],s[2]=i[2]*Math.cos(n)-i[0]*Math.sin(n),t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function lp(t,e,r,n){var i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[0]*Math.cos(n)-i[1]*Math.sin(n),s[1]=i[0]*Math.sin(n)+i[1]*Math.cos(n),s[2]=i[2],t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function cp(t,e){var r=t[0],n=t[1],i=t[2],s=e[0],o=e[1],a=e[2],l=Math.sqrt((r*r+n*n+i*i)*(s*s+o*o+a*a)),h=l&&Ft(t,e)/l;return Math.acos(Math.min(Math.max(h,-1),1))}function hp(t){return t[0]=0,t[1]=0,t[2]=0,t}function pp(t){return"vec3("+t[0]+", "+t[1]+", "+t[2]+")"}function up(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]}function dp(t,e){var r=t[0],n=t[1],i=t[2],s=e[0],o=e[1],a=e[2];return Math.abs(r-s)<=B*Math.max(1,Math.abs(r),Math.abs(s))&&Math.abs(n-o)<=B*Math.max(1,Math.abs(n),Math.abs(o))&&Math.abs(i-a)<=B*Math.max(1,Math.abs(i),Math.abs(a))}var fp=Ws,mp=Hs,gp=Ys,yp=$s,xp=js,Pn=qs,vp=Zs,bp=(function(){var t=mr();return function(e,r,n,i,s,o){var a,l;for(r||(r=3),n||(n=0),i?l=Math.min(i*r+n,e.length):l=e.length,a=n;a<l;a+=r)t[0]=e[a],t[1]=e[a+1],t[2]=e[a+2],s(t,t,o),e[a]=t[0],e[a+1]=t[1],e[a+2]=t[2];return e}})();function _p(){var t=new W(4);return W!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0,t[3]=0),t}function Ks(t){var e=new W(4);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function Qs(t,e,r,n){var i=new W(4);return i[0]=t,i[1]=e,i[2]=r,i[3]=n,i}function Js(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t}function eo(t,e,r,n,i){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t}function to(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t}function ro(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t}function no(t){var e=t[0],r=t[1],n=t[2],i=t[3];return Math.sqrt(e*e+r*r+n*n+i*i)}function io(t){var e=t[0],r=t[1],n=t[2],i=t[3];return e*e+r*r+n*n+i*i}function so(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=r*r+n*n+i*i+s*s;return o>0&&(o=1/Math.sqrt(o)),t[0]=r*o,t[1]=n*o,t[2]=i*o,t[3]=s*o,t}function Rn(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3]}function oo(t,e,r,n){var i=e[0],s=e[1],o=e[2],a=e[3];return t[0]=i+n*(r[0]-i),t[1]=s+n*(r[1]-s),t[2]=o+n*(r[2]-o),t[3]=a+n*(r[3]-a),t}function ao(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]}var N0=(function(){var t=_p();return function(e,r,n,i,s,o){var a,l;for(r||(r=4),n||(n=0),i?l=Math.min(i*r+n,e.length):l=e.length,a=n;a<l;a+=r)t[0]=e[a],t[1]=e[a+1],t[2]=e[a+2],t[3]=e[a+3],s(t,t,o),e[a]=t[0],e[a+1]=t[1],e[a+2]=t[2],e[a+3]=t[3];return e}})();function Cn(){var t=new W(4);return W!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t[3]=1,t}function Sp(t){return t[0]=0,t[1]=0,t[2]=0,t[3]=1,t}function lo(t,e,r){r=r*.5;var n=Math.sin(r);return t[0]=n*e[0],t[1]=n*e[1],t[2]=n*e[2],t[3]=Math.cos(r),t}function Mp(t,e){var r=Math.acos(e[3])*2,n=Math.sin(r/2);return n>B?(t[0]=e[0]/n,t[1]=e[1]/n,t[2]=e[2]/n):(t[0]=1,t[1]=0,t[2]=0),r}function Ep(t,e){var r=mo(t,e);return Math.acos(2*r*r-1)}function co(t,e,r){var n=e[0],i=e[1],s=e[2],o=e[3],a=r[0],l=r[1],h=r[2],c=r[3];return t[0]=n*c+o*a+i*h-s*l,t[1]=i*c+o*l+s*a-n*h,t[2]=s*c+o*h+n*l-i*a,t[3]=o*c-n*a-i*l-s*h,t}function Tp(t,e,r){r*=.5;var n=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(r),l=Math.cos(r);return t[0]=n*l+o*a,t[1]=i*l+s*a,t[2]=s*l-i*a,t[3]=o*l-n*a,t}function Pp(t,e,r){r*=.5;var n=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(r),l=Math.cos(r);return t[0]=n*l-s*a,t[1]=i*l+o*a,t[2]=s*l+n*a,t[3]=o*l-i*a,t}function Rp(t,e,r){r*=.5;var n=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(r),l=Math.cos(r);return t[0]=n*l+i*a,t[1]=i*l-n*a,t[2]=s*l+o*a,t[3]=o*l-s*a,t}function Cp(t,e){var r=e[0],n=e[1],i=e[2];return t[0]=r,t[1]=n,t[2]=i,t[3]=Math.sqrt(Math.abs(1-r*r-n*n-i*i)),t}function ho(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=Math.sqrt(r*r+n*n+i*i),a=Math.exp(s),l=o>0?a*Math.sin(o)/o:0;return t[0]=r*l,t[1]=n*l,t[2]=i*l,t[3]=a*Math.cos(o),t}function po(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=Math.sqrt(r*r+n*n+i*i),a=o>0?Math.atan2(o,s)/o:0;return t[0]=r*a,t[1]=n*a,t[2]=i*a,t[3]=.5*Math.log(r*r+n*n+i*i+s*s),t}function Lp(t,e,r){return po(t,e),fo(t,t,r),ho(t,t),t}function yr(t,e,r,n){var i=e[0],s=e[1],o=e[2],a=e[3],l=r[0],h=r[1],c=r[2],p=r[3],d,u,g,f,m;return u=i*l+s*h+o*c+a*p,u<0&&(u=-u,l=-l,h=-h,c=-c,p=-p),1-u>B?(d=Math.acos(u),g=Math.sin(d),f=Math.sin((1-n)*d)/g,m=Math.sin(n*d)/g):(f=1-n,m=n),t[0]=f*i+m*l,t[1]=f*s+m*h,t[2]=f*o+m*c,t[3]=f*a+m*p,t}function Ap(t){var e=Ie(),r=Ie(),n=Ie(),i=Math.sqrt(1-e),s=Math.sqrt(e);return t[0]=i*Math.sin(2*Math.PI*r),t[1]=i*Math.cos(2*Math.PI*r),t[2]=s*Math.sin(2*Math.PI*n),t[3]=s*Math.cos(2*Math.PI*n),t}function kp(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=r*r+n*n+i*i+s*s,a=o?1/o:0;return t[0]=-r*a,t[1]=-n*a,t[2]=-i*a,t[3]=s*a,t}function Op(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t[3]=e[3],t}function uo(t,e){var r=e[0]+e[4]+e[8],n;if(r>0)n=Math.sqrt(r+1),t[3]=.5*n,n=.5/n,t[0]=(e[5]-e[7])*n,t[1]=(e[6]-e[2])*n,t[2]=(e[1]-e[3])*n;else{var i=0;e[4]>e[0]&&(i=1),e[8]>e[i*3+i]&&(i=2);var s=(i+1)%3,o=(i+2)%3;n=Math.sqrt(e[i*3+i]-e[s*3+s]-e[o*3+o]+1),t[i]=.5*n,n=.5/n,t[3]=(e[s*3+o]-e[o*3+s])*n,t[s]=(e[s*3+i]+e[i*3+s])*n,t[o]=(e[o*3+i]+e[i*3+o])*n}return t}function Ip(t,e,r,n){var i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:Is,s=Math.PI/360;e*=s,n*=s,r*=s;var o=Math.sin(e),a=Math.cos(e),l=Math.sin(r),h=Math.cos(r),c=Math.sin(n),p=Math.cos(n);switch(i){case"xyz":t[0]=o*h*p+a*l*c,t[1]=a*l*p-o*h*c,t[2]=a*h*c+o*l*p,t[3]=a*h*p-o*l*c;break;case"xzy":t[0]=o*h*p-a*l*c,t[1]=a*l*p-o*h*c,t[2]=a*h*c+o*l*p,t[3]=a*h*p+o*l*c;break;case"yxz":t[0]=o*h*p+a*l*c,t[1]=a*l*p-o*h*c,t[2]=a*h*c-o*l*p,t[3]=a*h*p+o*l*c;break;case"yzx":t[0]=o*h*p+a*l*c,t[1]=a*l*p+o*h*c,t[2]=a*h*c-o*l*p,t[3]=a*h*p-o*l*c;break;case"zxy":t[0]=o*h*p-a*l*c,t[1]=a*l*p+o*h*c,t[2]=a*h*c+o*l*p,t[3]=a*h*p-o*l*c;break;case"zyx":t[0]=o*h*p-a*l*c,t[1]=a*l*p+o*h*c,t[2]=a*h*c-o*l*p,t[3]=a*h*p+o*l*c;break;default:throw new Error("Unknown angle order "+i)}return t}function Np(t){return"quat("+t[0]+", "+t[1]+", "+t[2]+", "+t[3]+")"}var Fp=Ks,Dp=Qs,zp=Js,Bp=eo,Gp=to,Up=co,fo=ro,mo=Rn,Xp=oo,go=no,Vp=go,yo=io,qp=yo,Ln=so,Wp=ao;function Hp(t,e){return Math.abs(Rn(t,e))>=1-B}var Yp=(function(){var t=mr(),e=gr(1,0,0),r=gr(0,1,0);return function(n,i,s){var o=Ft(i,s);return o<-.999999?(Dt(t,e,i),Pn(t)<1e-6&&Dt(t,r,i),Tn(t,t),lo(n,t,Math.PI),n):o>.999999?(n[0]=0,n[1]=0,n[2]=0,n[3]=1,n):(Dt(t,i,s),n[0]=t[0],n[1]=t[1],n[2]=t[2],n[3]=1+o,Ln(n,n))}})(),$p=(function(){var t=Cn(),e=Cn();return function(r,n,i,s,o,a){return yr(t,n,o,a),yr(e,i,s,a),yr(r,t,e,2*a*(1-a)),r}})(),jp=(function(){var t=En();return function(e,r,n,i){return t[0]=n[0],t[3]=n[1],t[6]=n[2],t[1]=i[0],t[4]=i[1],t[7]=i[2],t[2]=-r[0],t[5]=-r[1],t[8]=-r[2],Ln(e,uo(e,t))}})();var Zp={panningModel:"HRTF",distanceModel:"inverse",refDistance:1,maxDistance:100,rolloffFactor:1},Kp=.1,Qp=40,xo=.01,vo=.08,Jp=1.5,bo=.05,eu=2e3,An=(t,e,r)=>Math.min(Math.max(t,e),r),fe=(t,e)=>Math.abs(t-e)<1e-4,_o=()=>typeof performance<"u"?performance.now():Date.now(),tu=(t,e)=>e>0?(t%e+e)%e:t,ru=(t,e)=>e>0?t-e*Math.round(t/e):t;function wo(){typeof navigator<"u"&&navigator.audioSession&&(navigator.audioSession.type="playback")}function me(t,e,r,n=0){t&&(n>0?t.linearRampToValueAtTime(e,r.currentTime+n):t.setValueAtTime(e,r.currentTime))}function kn(t){for(let e of["positionX","positionY","positionZ","orientationX","orientationY","orientationZ","forwardX","forwardY","forwardZ","upX","upY","upZ"])if(t[e])try{t[e].automationRate="k-rate"}catch{}}function On(t){try{t?.disconnect()}catch{}}var rt=class{#e=null;#n=null;#t=!0;#r=!1;#i=1;#s=1;#o={};#c=[0,0,0];#l=new Float32Array(9);#a=!1;#h=0;#p=0;#f=E.create();#d=null;#u=null;#m=null;#g=null;#b=null;#y=[];#_=!1;#v=!1;#P=!1;#w=!1;#R=!1;#x=null;#S=0;#E=0;#M=0;#C=-1;#T=[NaN,NaN,NaN];#O=0;#L=null;constructor({context:e=null,destination:r=null,panner:n=null}={}){e&&(this.#e=e,this.#n=r??e.destination,this.#t=!1,kn(e.listener)),n&&(this.#o={...n}),wo(),typeof document<"u"&&document.addEventListener("visibilitychange",this.#k)}#k=()=>{document.hidden?this.#I():this.#e&&this.#e.state!=="running"&&this.#r&&this.#e.resume().catch(()=>{})};get context(){return this.#e}get destination(){return this.#n}get enabled(){return this.#r&&this.#e?.state==="running"&&!this.#P}get isLoaded(){return!this.#_||!this.#r||this.#e?.state!=="running"||this.#P}get isBuffering(){return!this.#r||!this.#u||this.#v||this.#P?!1:!this.#w||this.#R||this.#u.paused||this.#u.readyState<3||this.#u.seeking||this.#x!==null||this.#M>0}get clockRate(){return!this.#r||!this.#u||this.#v||this.#P||Math.abs(this.#E)<xo?1:1+An(Jp*this.#E,-bo,bo)}attach(e){return this.#L=e,e.follow={ready:()=>this.#F(e),rate:()=>this.clockRate},this.#B(),this}enable(){this.#r=!0,this.#P=!1,wo();let e=this.#A();e&&e.state!=="running"&&e.resume().catch(()=>{}),this.#B()}disable(){this.#r=!1,this.#I(),this.#B()}setVolume(e){this.#i=An(e,0,1),this.#b&&this.#e&&this.#b.gain.setTargetAtTime(this.#i,this.#e.currentTime,.01),this.#L&&(this.#L.volume=this.#i)}setRate(e){this.#s=An(Number.isFinite(e)?e:1,.1,4),this.#u&&(this.#u.playbackRate=this.#s)}setPanner(e){e&&(Object.assign(this.#o,e),this.#z(e))}seek(e){this.#D(),this.#x=Number.isFinite(e)?Math.max(0,e):0,this.#N()}async load(e){if(e===this.#d&&this.#u&&!this.#v)return;this.unload();let r=this.#A();if(!r)return;this.#d=e,this.#_=!0,this.#v=!1,this.#P=!1;let n=++this.#O,i=new Audio;i.crossOrigin="anonymous",i.preload="auto",i.loop=!0,i.preservesPitch=!0,i.playbackRate=this.#s;let s=r.createPanner();kn(s);let o=r.createGain();o.gain.setValueAtTime(this.#i,r.currentTime);let a=r.createMediaElementSource(i);a.connect(s),s.connect(o),o.connect(this.#n),this.#u=i,this.#m=a,this.#g=s,this.#b=o,this.#z({...Zp,...this.#o}),this.#G(this.#c[0],this.#c[1],this.#c[2],0),await new Promise(l=>{let h=()=>{n===this.#O&&(this.#_=!1),l()};this.#V("loadedmetadata",()=>this.#N()),this.#V("canplay",()=>{i.readyState>=3&&h()}),this.#V("loadeddata",()=>{i.readyState>=3&&h()}),this.#V("error",()=>{this.#v=!0,this.#I(),h()}),i.src=e,i.load(),i.readyState>=3&&h()})}unload(){this.#O++,this.#I();for(let[e,r]of this.#y)this.#u?.removeEventListener(e,r);this.#y=[],this.#u&&(this.#u.removeAttribute("src"),this.#u.load()),On(this.#m),On(this.#g),On(this.#b),this.#u=this.#m=this.#g=this.#b=null,this.#d=null,this.#_=!1,this.#v=!1,this.#P=!1,this.#C=-1,this.#T=[NaN,NaN,NaN],this.#a=!1}setSourcePose(e,r=null,n=1){let i=this.#f;r?E.set(i,(r.x??r[0]??0)*n,(r.y??r[1]??0)*n,(r.z??r[2]??0)*n):E.set(i,0,0,0),E.transformMat4(i,i,e),this.#c=[i[0],i[1],i[2]];let s=this.#W("spatial");s>=0&&this.#G(i[0],i[1],i[2],s)}setListenerPose(e){if(!this.#e?.listener)return;let r=this.#W("listener");if(r<0)return;let n=this.#l,i=e[12],s=e[13],o=e[14],a=-e[8],l=-e[9],h=-e[10],c=e[4],p=e[5],d=e[6];if(this.#a&&fe(i,n[0])&&fe(s,n[1])&&fe(o,n[2])&&fe(a,n[3])&&fe(l,n[4])&&fe(h,n[5])&&fe(c,n[6])&&fe(p,n[7])&&fe(d,n[8]))return;n.set([i,s,o,a,l,h,c,p,d]),this.#a=!0;let u=this.#e.listener;me(u.positionX,i,this.#e,r),me(u.positionY,s,this.#e,r),me(u.positionZ,o,this.#e,r),me(u.forwardX,a,this.#e,r),me(u.forwardY,l,this.#e,r),me(u.forwardZ,h,this.#e,r),me(u.upX,c,this.#e,r),me(u.upY,p,this.#e,r),me(u.upZ,d,this.#e,r)}dispose(){typeof document<"u"&&document.removeEventListener("visibilitychange",this.#k),this.unload(),this.#L&&(this.#L.follow=null,this.#L.audio=null,this.#L=null),this.#t&&this.#e?.close?.().catch(()=>{}),this.#e=null,this.#n=null}#A(){if(this.#e)return this.#e;if(typeof AudioContext>"u")return null;try{return this.#e=new AudioContext,this.#n=this.#e.destination,this.#t=!0,kn(this.#e.listener),this.#a=!1,this.#e}catch{return null}}#B(){this.#L&&(this.#L.audio=this.enabled&&this.#e?{context:this.#e,destination:this.#n}:null,this.#L.volume=this.#i)}#F(e){this.#B(),e.clock.speed!==this.#s&&this.setRate(e.clock.speed);let r=e.clock.time;this.#C>=0&&Math.abs(r-this.#C)>.25&&this.seek(r),this.#C=r;let n=e.clock.playing&&e.isReady&&!e.isBuffering;return!this.#r||!n||!this.#u?(this.#I(),!0):(this.#q(r),this.#X(r),!this.isBuffering)}#q(e){if(this.#v||this.#P||!this.#u||this.#w&&!this.#u.paused||this.#R)return;this.seek(e);let r=++this.#S;this.#R=!0;try{Promise.resolve(this.#u.play()).then(()=>{r!==this.#S||!this.#u||(this.#R=!1,this.#w=!0)}).catch(n=>this.#U(r,n))}catch(n){this.#U(r,n)}}#U(e,r){e!==this.#S||!this.#u||(this.#R=!1,this.#w=!1,r?.name==="NotAllowedError"?(this.#P=!0,this.#u.pause()):r?.name!=="AbortError"&&(this.#v=!0))}#I(){this.#S++,this.#R=!1,this.#w=!1,this.#D(),this.#u&&!this.#u.paused&&this.#u.pause()}#X(e){if(this.isBuffering||!this.#u||this.#e?.state!=="running"){this.#D();return}let r=this.#u.currentTime-e,n=this.#u.duration;Number.isFinite(n)&&n>0&&(r=ru(r,n));let i=_o();if(r<-vo?this.#M||=i:r>-xo&&(this.#M=0),r>vo||this.#M&&i-this.#M>eu){this.seek(e);return}this.#E=r}#N(){if(this.#x===null||!this.#u||this.#u.readyState<1)return;let e=this.#u.duration,r=Number.isFinite(e)&&e>0?tu(this.#x,e):this.#x;Math.abs(this.#u.currentTime-r)>.005&&(this.#u.currentTime=r),this.#x=null}#D(){this.#E=0,this.#M=0}#z(e){let r=this.#g;r&&(e.panningModel&&(r.panningModel=e.panningModel),e.distanceModel&&(r.distanceModel=e.distanceModel),typeof e.refDistance=="number"&&(r.refDistance=e.refDistance),typeof e.maxDistance=="number"&&(r.maxDistance=e.maxDistance),typeof e.rolloffFactor=="number"&&(r.rolloffFactor=e.rolloffFactor))}#G(e,r,n,i){if(!this.#g||!this.#e)return;let[s,o,a]=this.#T;fe(e,s)&&fe(r,o)&&fe(n,a)||(this.#T=[e,r,n],me(this.#g.positionX,e,this.#e,i),me(this.#g.positionY,r,this.#e,i),me(this.#g.positionZ,n,this.#e,i))}#V(e,r){this.#y.push([e,r]),this.#u.addEventListener(e,r)}#W(e){let r=_o(),n=e==="listener"?this.#h:this.#p;return n&&r-n<Qp?-1:(e==="listener"?this.#h=r:this.#p=r,n?Math.min((r-n)/1e3,Kp):0)}};var So="gr-outbox";var nu=new TextEncoder,zt=new Set,Nn=new Set,In=null,Mo=({url:t,body:e})=>`${t}
${e}`;function Eo({url:t,body:e}){let r;try{r=JSON.parse(e).token}catch{}return JSON.stringify([t,r])}function Fn(t){return zt.size>0&&(zt.has(t.url)||zt.has(Eo(t)))}function Dn(t){try{let e=JSON.stringify(t);for(;nu.encode(e).length>204800;)t.shift(),e=JSON.stringify(t);localStorage.setItem(So,e)}catch{}}function zn(){let t;try{t=JSON.parse(localStorage.getItem(So)??"[]")}catch{return[]}if(!Array.isArray(t))return[];let e=Date.now(),r=t.filter(n=>typeof n?.url=="string"&&typeof n.body=="string"&&Number.isFinite(n.at)&&e-n.at<6048e5);return r.length!==t.length&&Dn(r),r}function iu(t,e){e===408||e===429||e>=500||(e===404&&zt.add(t.url),e===410&&zt.add(Eo(t)),Dn(zn().filter(r=>(r.url!==t.url||r.body!==t.body)&&!Fn(r))))}async function To(t){let e=Mo(t);Nn.add(e);try{let{status:r}=await fetch(t.url,{method:"POST",body:t.body,keepalive:!0,credentials:"omit",referrerPolicy:"no-referrer"});iu(t,r)}catch{}finally{Nn.delete(e)}}function Po(t,e){let r={url:t,body:e,at:Date.now()};Fn(r)||(Dn([...zn(),r]),To(r))}async function su(){let t=zn().filter(e=>!Nn.has(Mo(e)));for(let e of t)!Fn(e)&&Date.now()-e.at<6048e5&&await To(e)}function Ro(){return In??=su().finally(()=>{In=null}),In}var ko="/api/v1/streaming",Oo=`${ko}/playback`,ou="https://market.gracia.ai",Co="gr-viewer",Lo=6e4,au=200,lu=32*1024,cu=new TextEncoder,hu=new Set(["pause","end","hide","close","tick"]),pu=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,uu="2786d29865db1e93",Bn=t=>Math.round(t*1e3)/1e3;function Un(t,e){try{let r=new URL(t,e);if(r.protocol==="https:"||r.protocol==="http:")return r}catch{}return null}function Ao(t,e){if(typeof e!="string"||!e)return null;let r=Un(t,globalThis.document?.baseURI??globalThis.location?.href);if(!r)return null;let n=r.pathname.split("/").filter(Boolean).at(-1);if(!n)return null;let i=r.pathname.lastIndexOf(`${ko}/content/`),s=i>0?r.pathname.slice(0,i):"";return{endpoint:r.origin+s+Oo,id:{token:e,streamingId:n}}}function du(t){if(t.type==="static"||t.file||t.localFile||!t.url)return null;if(t.type==="grv"&&t.playback?.url)return Ao(t.playback.url,t.playback.token);let e=Un(t.url,globalThis.document?.baseURI??globalThis.location?.href);return e?t.type==="grv"||!t.token?{endpoint:ou+Oo,id:{fileUrl:e.origin+e.pathname}}:Ao(t.url,t.token):null}function fu(){let t,e=!1;try{t=globalThis.window?.top?.location.href??globalThis.location?.href}catch{t=globalThis.document?.referrer,e=!0}let r=Un(t);if(!r)return;let n=e&&r.pathname==="/"?r.origin:r.origin+r.pathname;return n.length<=2048?n:void 0}function mu(){try{let t=localStorage.getItem(Co);if(t&&pu.test(t))return t;let e=crypto.randomUUID();return localStorage.setItem(Co,e),e}catch{return}}function Gn(t,e,r){let n=JSON.stringify({...e,events:r});if(cu.encode(n).length<=lu)return Po(t,n);if(r.length<2)return;let i=r.length>>1;Gn(t,e,r.slice(0,i)),Gn(t,e,r.slice(i))}var xr=class{#e="2d";#n=null;#t=null;#r=!1;#i=null;#s=0;constructor(){Ro()}open(e,r){let n=du(e);if(n){if(!this.#n){let i=globalThis.crypto?.randomUUID?.();if(!i)return;this.#n={id:i,start:performance.now(),seq:0}}this.#t={...n,clock:r,detach:this.#o(r),pageUrl:fu(),events:[],played:!1},globalThis.document?.addEventListener("visibilitychange",this.#h),globalThis.addEventListener?.("pagehide",this.#p),globalThis.addEventListener?.("pageshow",this.#h),this.#r=globalThis.document?.visibilityState==="hidden"}}unload(){this.#t&&(this.#i!==null&&this.#a("unload"),this.#f(),this.#t.detach(),this.#t=null,this.#i=null,this.#s=0,globalThis.document?.removeEventListener("visibilitychange",this.#h),globalThis.removeEventListener?.("pagehide",this.#p),globalThis.removeEventListener?.("pageshow",this.#h))}close(){this.#l("close"),this.unload(),this.#n=null}setMode(e){e!==this.#e&&(this.#e=e,this.#a("mode"))}pause(){this.#i!==null&&this.#l("pause")}#o(e){let{pause:r,seek:n,tick:i}=e;return e.pause=()=>{let s=e.playing;r.call(e),s&&this.#l("pause")},e.seek=s=>{let o=e.time;n.call(e,s),this.#i!==null&&(this.#i=0),this.#a("seek",{from:o})},e.tick=(s,o,a)=>{let l=e.ended;i.call(e,s,o,a),!(this.#r||!e.playing)&&(o&&e.duration>0?this.#c(s,!l&&e.ended):this.#i!==null&&this.#l("wait"))},()=>Object.assign(e,{pause:r,seek:n,tick:i})}#c(e,r){let n=this.#i;if(this.#i=e,n===null)return this.#a("play");r&&this.#a("end",{pos:this.#t.clock.duration}),n>0&&(this.#s+=Math.max(0,e-n)),!(this.#s<Lo)&&(this.#s%=Lo,this.#a("tick"))}#l(e){this.#i=null,this.#a(e)}#a(e,{pos:r,from:n}={}){let i=this.#t;if(!i||!i.played&&e!=="play")return;let{clock:s}=i,o=this.#n;i.events.push({seq:o.seq++,type:e,t:Math.round(performance.now()-o.start),pos:Bn(r??s.time),rate:s.speed,mode:this.#e,...n===void 0?{}:{from:Bn(n)}});let a=!i.played;i.played=!0,(a||hu.has(e)||i.events.length>=au)&&this.#f()}#h=()=>{globalThis.document?.visibilityState==="hidden"?this.#p():this.#r=!1};#p=()=>{this.#r||(this.#r=!0,this.#l("hide"))};#f(){let e=this.#t;if(!e.events.length)return;let r={...e.id,duration:Bn(e.clock.duration),viewId:this.#n.id,viewerId:mu(),pageUrl:e.pageUrl,sdk:uu,webdriver:globalThis.navigator?.webdriver===!0};Gn(e.endpoint,r,e.events.splice(0))}};var gu=1,Io=.5,yu=E.fromValues(0,0,-1);function vr(t,e="floor"){if(e==="eyes")return{eye:[0,0,0],target:[t[0],0,Math.min(t[2],-Io)]};let r=E.fromValues(t[0],0,t[2]);E.length(r)>Io?E.normalize(r,r):E.copy(r,yu);let n=E.dot(r,t)+gu;return{eye:[t[0]-r[0]*n,t[1],t[2]-r[2]*n],target:[t[0],t[1],t[2]]}}var Xn={alpha:!0,premultipliedAlpha:!0,depth:!0,stencil:!1,antialias:!1,powerPreference:"high-performance",xrCompatible:!0};function br(){let t=document.createElement("canvas");return t.style.cssText="display:block;width:100%;height:100%;touch-action:none",t}function _r(t,e){if(!e)return I.identity(t);let r=e.rotation?[e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.w]:[0,0,0,1],n=e.translation?[e.translation.x,e.translation.y,e.translation.z]:[0,0,0],i=e.scale?[e.scale.x,e.scale.y,e.scale.z]:[1,1,1];return I.fromRotationTranslationScale(t,r,n,i)}var No=(t,e,r=0,n=.1)=>e?Math.min(Math.max((t-e)/1e3,0),n):r,Vn=Symbol("gracia.sharedDevices"),xu=60*Math.PI/360;function vu(t){return t?t.type==="grv"?!0:(typeof t.url=="string"?t.url.split(/[?#]/)[0].toLowerCase():"").endsWith(".grv")||(t.file?.name??"").toLowerCase().endsWith(".grv"):!1}function bu(t,e){if(!vu(e))return null;let r=t.portalBox?.()??t.box?.();if(!r?.min||!r?.max)return null;let n=t.objects?.length===1?t.objects[0].pivot?.():null,[i,s,o]=n??[(r.min[0]+r.max[0])*.5,(r.min[1]+r.max[1])*.5,(r.min[2]+r.max[2])*.5],a=Math.hypot(Math.max(Math.abs(r.min[0]-i),Math.abs(r.max[0]-i)),Math.max(Math.abs(r.min[1]-s),Math.abs(r.max[1]-s)),Math.max(Math.abs(r.min[2]-o),Math.abs(r.max[2]-o))),l=a>0?a/Math.sin(xu)*1.05:2;return{position:[i,s,o+l],rotation:[0,0,0,1]}}var nt=class t{#e;#n;#t;#r;#i=null;#s=null;#o="#000";#c=null;#l=null;#a=null;#h=null;#p=null;#f;#d;#u;#m;#g;xrScale;#b={vr:!1,ar:!1};#y=null;#_=!1;#v=null;#P=!1;#w=!1;#R=0;#x=0;#S=!1;#E=!1;#M=0;#C=null;#T=null;#O=void 0;#L=new xr;#k=I.create();#A=I.create();#B=I.create();#F=E.create();onProgress=null;onReady=null;onError=null;onFrame=null;onEnded=null;onModeChange=null;static async create(e,{container:r,device:n=null,audio:i=null,backend:s="pure",xrBackend:o="auto",xrScale:a,plugins:l=[],maxSplatsCount:h=0}={}){if(!r)throw new Error("container element required");let c=o!=="webgl"&&"XRGPUBinding"in globalThis,p=n??await t.#q(e,c),d=navigator.gpu.getPreferredCanvasFormat(),u=br();r.appendChild(u);let g=null,f=null;if(s==="hybrid"){if(f=u.getContext("webgl2",Xn),!f)throw new Error("WebGL2 not available")}else{if(g=u.getContext("webgpu"),!g)throw new Error("WebGPU canvas context not available");g.configure({device:p,format:d,alphaMode:"premultiplied"})}let m=await e.create({device:p,format:d,gl:f,path:s,maxSplatsCount:h}),y=new t({player:m,device:p,format:d,canvas:u,surface:g,gl:f,audio:new rt(i??{}),plugins:l.filter(Boolean),spawnOf:e.spawnOf,xrBackend:o,xrScale:a,gpuXR:c});return await y.checkXR(),y}static#q(e,r){let n=e[Vn];n||(n=new Map,e[Vn]=n);let i=n.get(r);if(!i){let s=()=>{n.get(r)===i&&(n.delete(r),n.size===0&&delete e[Vn])};i=e.requestDevice({xrCompatible:r,onError:o=>{}}).then(o=>(o?.lost?.then(s,s),o),o=>{throw s(),o}),n.set(r,i)}return i}constructor(e){this.#e=e.player,this.#n=e.device,this.#t=e.format,this.#r=e.canvas,e.surface&&(this.#i=e.canvas),e.gl&&(this.#s=e.canvas),this.#c=e.surface,this.#l=e.gl,this.#f=e.audio.attach(this.#e),this.#d=e.plugins,this.#u=e.spawnOf,this.#m=e.xrBackend,this.xrScale=e.xrScale,this.#g=e.gpuXR,this.#e.camera.attach(this.#r),this.#Q(),this.#n?.lost?.then(r=>{this.#w||r?.reason==="destroyed"||(this.#P=!0,this.#L.close(),this.#D(),this.#c?.unconfigure?.(),this.exitXR(),this.onError?.(new Error(`WebGPU device lost: ${r?.message||r?.reason||"unknown"}`),"gpu"))})}get player(){return this.#e}get device(){return this.#n}get canvas(){return this.#r}get audio(){return this.#f}get camera(){return this.#e.camera}get xr(){return this.#y}get source(){return this.#C}get objects(){return this.#e.objects}get backend(){return this.#e.path}get mode(){return this.#y?this.#y.mode:this.#e.path==="hybrid"?"hw":"pw"}get xrBackend(){return this.#y?.api??(this.#g?"webgpu":"webgl")}get audioEnabled(){return this.#f.enabled}enableAudio(){this.#f.enable()}disableAudio(){this.#f.disable()}setVolume(e){this.#f.setVolume(e)}async checkXR(){let e=async r=>await navigator.xr?.isSessionSupported(r).catch(()=>!1)??!1;this.#b={vr:await e("immersive-vr"),ar:await e("immersive-ar")}}supports(e){return e==="pw"||e==="hw"?!0:!!this.#b[e]&&(this.#m!=="webgpu"||this.#g)}start(){this.#w||(this.#S=!0,this.#I())}stop(){this.#S=!1,this.#y||this.#L.pause(),this.#D()}setBackground(e){this.#o=e||"#000",this.#r.style.background=this.#o}setBackend(e){if(e!=="pure"&&e!=="hybrid")throw new Error(`Unknown backend "${e}"`);if(this.#w||this.#y||e===this.#e.path)return;let r=this.mode,n;if(e==="hybrid"){if(this.#c?.unconfigure?.(),!this.#s){let s=br(),o=s.getContext("webgl2",Xn);if(!o)throw new Error("WebGL2 not available");this.#s=s,this.#l=o}n=this.#s}else{if(!this.#i){let s=br(),o=s.getContext("webgpu");if(!o)throw new Error("WebGPU canvas context not available");this.#i=s,this.#c=o}this.#c.configure({device:this.#n,format:this.#t,alphaMode:"premultiplied"}),n=this.#i}let i=this.#r;n.width=i.width,n.height=i.height,n.style.background=this.#o,n.style.visibility=i.style.visibility,this.#e.camera.detach(),this.#p?.unobserve(i),i.replaceWith(n),this.#r=n,this.#p?.observe(n),this.#e.camera.attach(n),this.#e.usePath(e,{gl:this.#l}),this.onModeChange?.(this.mode,r)}setInitialTransform(e){_r(this.#k,e),this.#e.camera.framed=!1;for(let r of this.#d)r.onSource?.(this.#C,this.#H({initialTransform:e??null}))}#U(e){++this.#M,this.#D(),e?this.#L.unload():this.#L.close(),this.#e.clear(),this.#f.unload(),this.#T=null,this.#C=e,this.#O=void 0,this.#E=!!e}async open(e){if(this.#w)return;let r={...e,slowMo:e.slowMo??!0};this.#U(r);let n=this.#M,i=()=>n===this.#M;this.#L.open(r,this.#e.clock),this.#K(!1),_r(this.#k,r.initialTransform),this.setBackground(r.background??"#000"),r.controls&&this.#e.camera.setMode(r.controls),r.slowMo||this.#e.setSpeed(1),this.#e.camera.framed=!1;for(let s of this.#d)s.onSource?.(r,this.#H());try{if(r.audio&&this.#f.load(r.audio),r.staticUrl){let s=await(await fetch(r.staticUrl)).arrayBuffer();if(!i())return;let o=new File([s],"static.sog");if(this.#T=await this.#e.add({file:o,type:"static"}),!i())return;r.staticTransform&&this.#T.setTransform(_r(I.create(),r.staticTransform))}await this.#e.add(r)}catch(s){if(!i())return;this.#L.unload(),this.#E=!1,this.onError?.(s instanceof Error?s:new Error(String(s)),"load");return}i()&&this.#I()}async add(e,{transform:r=null,visibility:n=1,play:i=!0}={}){if(this.#w)return null;let s=await this.#e.add(e);if(this.#w)return this.#e.remove(s),null;if(r){let o=r.length===16?r:_r(I.create(),r);s.setTransform(o)}return n!==1&&s.setVisibility(n),i&&s.isVideo&&s.play(),this.#S=!0,this.#I(),s}remove(e){this.#w||!e||(this.#e.remove(e),this.#T===e&&(this.#T=null),this.#e.objects.length||(this.#S=!1,this.#D()))}close(){if(!this.#w){this.#U(null),this.#S=!1;for(let e of this.#d)e.onSource?.(null,this.#H())}}async enterXR(e="vr",{scale:r=this.xrScale}={}){if(this.#w)throw new Error("Player disposed");if(this.#y)return this.#y;if(this.#P)throw new Error("WebGPU device lost");if(this.#_)throw new Error("XR session already starting");if(!this.supports(e))throw new Error(`${e.toUpperCase()} not supported`);let n=this.mode;this.#_=!0,this.#D(),this.#e.camera.detach();let i=[...new Set(this.#d.flatMap(l=>l.xrFeatures??[]))],s=()=>this.#l??(this.#a??=br().getContext("webgl2",Xn)),o=null,a=!1;try{o=await this.#e.enterXR({mode:e,features:i,gl:s,scale:r}),o.onEnd=()=>{a=!0};let l=o.api==="webgpu"?{device:this.#n,format:o.binding.getPreferredColorFormat()}:null,h={...this.#H(),xr:o,gpu:l,spawnOf:this.#u,manipulator:null};for(let c of this.#d)await c.onXRStart?.(h);if(a||o.ended)throw new Error("XR session ended")}catch(l){if(o){o.onEnd=null;for(let h of this.#d)h.onXREnd?.();o.exit()}throw this.#X(),l}finally{this.#_=!1}return this.#N(o),this.#L.setMode(e),this.onModeChange?.(e,n),o}async exitXR(){let e=this.#y,r=this.#v;e&&(await e.exit(),await r?.promise)}dispose(){if(this.#w)return;this.#w=!0,++this.#M,this.#D(),this.#L.close();let e=this.#y,r=this.#v;this.#y=null,this.#v=null,e&&(e.onFrame=e.onDraw=e.onReset=e.onEnd=null,e.exit()),r?.resolve();for(let n of this.#d)n.dispose?.();this.#e.camera.detach(),this.#p?.disconnect(),this.#f.dispose(),this.#e.dispose(),this.#c?.unconfigure?.(),this.#h?.getContext("webgpu")?.unconfigure?.(),this.#a?.getExtension("WEBGL_lose_context")?.loseContext(),this.#a=null,this.#i?.remove(),this.#s?.remove()}[Symbol.dispose](){this.dispose()}#I(){!this.#y&&!this.#R&&!this.#P&&!this.#w&&(this.#R=requestAnimationFrame(this.#z))}#X(){this.#e.camera.attach(this.#r),!this.#E&&this.#e.isReady&&this.#$(),(this.#S||this.#E)&&this.#I()}#N(e){let r=0,n,i=new Promise(s=>{n=s});e.onReset=()=>{for(let s of this.#d)s.onXRReset?.()},e.onDraw=s=>{for(let o of this.#d)o.onXRDraw?.(s)},e.onFrame=({now:s,frame:o,pose:a,space:l})=>{let h=No(s,r,.013888888888888888);r=s,this.#Y();let c={dt:h,now:s,frame:o,pose:a,space:l,sources:o.session.inputSources,xr:e,player:this.#e,placement:null,roomMatrix:null,scale:1,hands:null,manipulator:null,layers:[],uiActive:this.#d.some(p=>p.uiActive),uiDragging:this.#d.some(p=>p.uiDragging)};for(let p of this.#d)p.onXRInput?.(c);c.placement&&(e.placement=c.placement);for(let p of this.#d)p.onXRFrame?.(c);e.binding&&c.layers.length?e.layers=c.layers:e.binding&&e.layers.length&&(e.layers=[]),this.#Z(a.transform.matrix,c.placement??this.#k,c.scale),this.#j()},e.onEnd=()=>{for(let s of this.#d)s.onXREnd?.();if(this.#y===e){let s=e.mode;this.#y=null,this.#v=null,this.#L.setMode("2d"),this.#X(),this.onModeChange?.(this.mode,s)}n()},this.#y=e,this.#v={promise:i,resolve:n}}#D(){this.#R&&cancelAnimationFrame(this.#R),this.#R=0,this.#x=0}#z=e=>{this.#R=requestAnimationFrame(this.#z);let r=No(e,this.#x,1/60);if(this.#x=e,this.#Y(),!this.#S&&!this.#E)return this.#D();this.#e.camera.update(r),this.#G(e,r),this.#j()};#G(e,r){let{width:n,height:i}=this.#r;if(!n||!i)return;let s=this.#e.camera;this.#V(e,n,i);let o=s.framed?s.pose(this.#A):null;if(this.#K(s.framed),o){this.#Z(o,this.#k,1);let a=s.projection(this.#B,n/i,!1);for(let l of this.#d)l.onScreenFrame?.({dt:r,canvas:this.#r,pose:o,projection:a,player:this.#e,splatsMask:this.#W})}}#V(e,r,n){if(this.#e.path==="pure"){let s=this.#c.getCurrentTexture();this.#e.frame({now:e,width:r,height:n,color:s,model:this.#k});return}let i=this.#l;i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clearDepth(1),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.disable(i.DEPTH_TEST),this.#e.frame({now:e,width:r,height:n,model:this.#k})}#W=()=>{if(!this.#T||this.#e.path!=="pure")return this.#r;let e=Math.max(1,this.#r.width>>2),r=Math.max(1,this.#r.height>>2);this.#h||(this.#h=new OffscreenCanvas(e,r),this.#h.getContext("webgpu").configure({device:this.#n,format:this.#t,alphaMode:"premultiplied"})),this.#h.width!==e&&(this.#h.width=e),this.#h.height!==r&&(this.#h.height=r);let n=this.#h.getContext("webgpu").getCurrentTexture();return this.#e.frame({width:e,height:r,color:n,model:this.#k,filter:s=>s!==this.#T})?this.#h:null};#Y(){if(!this.#E)return;let e=this.#e;if(!e.isReady||!this.#f.isLoaded){let r=e.error;r&&(this.#L.unload(),this.#E=!1,this.onError?.(Object.assign(new Error(r.message),r),"load"));return}this.#E=!1,this.#O=e.viewpoint("vr")??e.viewpoint("display")??bu(e,this.#C),this.#$(),e.play();for(let r of this.#d)r.onReady?.(this.#H());this.onProgress?.(100),this.onReady?.()}#$(){let e=this.#C,r=this.#e;if(this.#y||r.camera.framed||r.viewpoint("display",this.#k))return;let n=r.viewpoint("vr",this.#k);if(n&&typeof r.camera.frame=="function"){let c=r.box(this.#k),p=r.objects.length===1?r.objects[0].pivot(this.#k):null;r.camera.frame(c,n,p,r.portalBox?.(this.#k)??null);return}if(!e?.initialTransform&&!e?.sceneCenter&&e?.origin!=="eyes")return;let i=r.box(this.#k),s=r.objects.length===1?r.objects[0].pivot(this.#k):null,o=null;if(e.sceneCenter?(E.set(this.#F,e.sceneCenter.x,e.sceneCenter.y,e.sceneCenter.z),o=E.transformMat4(this.#F,this.#F,this.#k)):s?o=s:i&&(o=E.lerp(this.#F,i.min,i.max,.5)),!o)return;let a=s??o;i&&r.camera.setBBox(i,r.portalBox?.(this.#k)??null,a,!1);let{eye:l,target:h}=vr(o,e.origin??"floor");r.camera.setView(l,h,a)}#j(){let e=this.#e;this.#E&&this.onProgress?.(Math.round(e.progress*100)),e.clock.ended&&(e.clock.ended=!1,this.onEnded?.(this.#C)),this.onFrame?.()}#Z(e,r,n=1){let i=this.#C?.audioPosition,s=i?[i.x,i.y,i.z]:null;if(!s){let o=this.#e.box();o&&(s=E.lerp(this.#F,o.min,o.max,.5))}s&&this.#f.setSourcePose(r,s,n!==1?1/n:1),this.#f.setListenerPose(e)}#H(e=null){return{app:this,player:this.#e,device:this.#n,source:this.#C,model:this.#k,viewpoint:this.#O??null,...e}}#K(e){this.#r.style.visibility=e?"visible":"hidden"}#Q(){this.#p=new ResizeObserver(e=>{let r=e.at(-1);if(!r)return;let n=this.#r,i=Math.min(Math.max(devicePixelRatio||1,1),2),s=Math.round(r.contentRect.width*i),o=Math.round(r.contentRect.height*i);s>0&&o>0&&(n.width!==s||n.height!==o)&&(n.width=s,n.height=o,this.#S&&!this.#y&&!this.#w&&!this.#P&&this.#e.camera.framed&&this.#G(this.#x||performance.now(),0))}),this.#p.observe(this.#r)}};async function it(t="@gracia/web-sdk/wasm"){for(let e=0;;e++)try{return(await import(t)).GraciaWebPlayer}catch{await new Promise(n=>setTimeout(n,1e3))}}var we=Object.freeze([1,.75,.5,.25]);function Fo(t,e){return Object.assign(new Error(t),{code:"http",httpStatus:e})}function _u(t){let e=atob(t),r=new Uint8Array(e.length);for(let n=0;n<e.length;n++)r[n]=e.charCodeAt(n);return r}async function wr(t,e,r,n){let i=`${t.replace(/\/+$/,"")}/${encodeURIComponent(e)}`,s=await fetch(i,{headers:{"X-VIEW-TOKEN":r},signal:n});if(!s.ok)throw Fo(`Streaming metadata fetch failed: ${s.status} ${s.statusText}`,s.status);let o=await s.json(),a=typeof o?.streamingId=="string"&&o.streamingId.trim()?o.streamingId.trim():e,l=typeof o?.grvUrl=="string"?o.grvUrl.trim():"";return{streamingId:a,metadata:o?.metadata??null,audioFileLink:o?.audioFileLink??null,grvUrl:l||null,hasHeader:!!o?.hasHeader}}async function Sr(t,e,r,n){let i=`${t.replace(/\/+$/,"")}/${encodeURIComponent(e)}/header`,s=await fetch(i,{headers:{"X-VIEW-TOKEN":r},signal:n});if(!s.ok)throw Fo(`Streaming header fetch failed: ${s.status} ${s.statusText}`,s.status);let o=await s.json(),a=typeof o?.header=="string"?o.header.trim():"";if(!a)throw new Error(`Streaming header missing for ${e}`);let l=_u(a);if(l.byteLength===0)throw new Error(`Streaming header empty for ${e}`);return l}async function We(t,e,r){let n=e.replace(/\/+$/,"");return Promise.all(t.map(async i=>{let{metadata:s,audioFileLink:o,grvUrl:a,hasHeader:l}=await wr(n,i.streamingId,i.token,r),h=o&&s?.withAudio!==!1?o:void 0,c={id:i.streamingId,label:i.label??s?.name??i.streamingId,displayName:s?.name??void 0,audio:h,bounds:s?.bounds??null,sceneCenter:s?.sceneCenter??null,origin:s?.isPOV?"eyes":"floor",slowMo:s?.slowMoAllowed??!0,locked:!1,scaleLocked:!0,autoSwitchToNext:s?.shouldTransitionToNextScene??!0,resetPositionOnStart:i.settings?.resetPositionOnStart??s?.resetPositionOnStart??void 0},p=`${n}/${encodeURIComponent(i.streamingId)}/`;if(a){let d=l?await Sr(n,i.streamingId,i.token,r):void 0;return{...c,type:"grv",url:a,...d?{head:d}:{},playback:{url:p,token:i.token},initialTransform:null,...i.rawMetadata}}return{...c,url:p,token:i.token,initialTransform:s?.initialSpawn??null,...i.rawMetadata}}))}var qn=E.fromValues(0,1,0),Wn=E.fromValues(0,0,-1),Bt=I.fromScaling(I.create(),[1,1,-1]),Hn=I.multiply(I.create(),Bt,I.fromTranslation(I.create(),[0,1,-1])),wu=I.create(),Su=.04,Mu=.5,Eu=1,Tu=Math.PI/6,zo=(t,e,r)=>Math.min(Math.max(t,e),r),Pu=(t,e,r)=>e===r?t>=r?1:0:zo((t-e)/(r-e),0,1),Ru=t=>Math.atan2(Math.sin(t),Math.cos(t));function Do(t,e){let r=e?.rotation?[e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.w]:[0,0,0,1],n=e?.translation?[e.translation.x,e.translation.y,e.translation.z]:[0,0,0],i=e?.scale?[e.scale.x,e.scale.y,e.scale.z]:[1,1,1];return I.fromRotationTranslationScale(t,r,n,i)}function Yn(t,e,r){return I.fromQuat(t,e),t[12]=r.x??r[0],t[13]=r.y??r[1],t[14]=r.z??r[2],t}function Cu(t,e,r,n,i,s,o,a){return I.fromTranslation(t,e),I.scale(t,t,n),I.translate(t,t,i),I.multiply(t,t,I.fromQuat(o,r)),I.translate(t,t,E.negate(a,i)),I.multiply(t,t,s)}var st=class{#e=E.create();#n=U.create();#t=1;#r=E.create();#i=I.clone(Hn);#s=I.clone(Hn);#o=null;#c=!1;#l=!1;#a;#h=I.create();#p=null;#f=!1;#d=I.create();#u=I.create();#m="none";#g=E.create();#b={mid:E.create(),dist:0,axX:0,axZ:0};#y="undecided";#_=0;#v=0;#P=!1;#w=!1;#R=!1;#x=E.create();#S=E.create();#E=E.create();#M=U.create();#C=I.create();#T=I.create();constructor(e=null){this.#a=e}get position(){return this.#e}get scale(){return this.#t}get sceneTransform(){return this.#i}get scaleLocked(){return this.#P}set scaleLocked(e){this.#P=!!e}setCenter(e,r,n){E.set(this.#r,e,r,n)}setSceneTransform(e,r=null,n=null){let i=typeof r=="string"?r:n??"floor",s=r&&typeof r=="object"?r:null;if(this.#o=e,this.#c=!!e&&i==="eyes"&&!s,this.#l=this.#c,this.#f=!!s,!e&&!s){this.#p=null,this.#L(Hn);return}let o=this.#h;if(e?Do(o,e):I.identity(o),s){let a=typeof s.length=="number"&&s.length===16?s:Yn(this.#C,U.set(this.#M,s.rotation[0],s.rotation[1],s.rotation[2],s.rotation[3]),s.position);this.#p=I.multiply(I.create(),o,a),this.#O(wu)}else this.#p=null,this.#L(Bt)}spawn(e){if(!this.#f||!e)return!1;this.#f=!1;let r=e.orientation;return U.set(this.#M,r.x,r.y,r.z,r.w),this.#O(Yn(this.#C,this.#M,e.position)),!0}#O(e){if(I.copy(this.#s,Bt),I.copy(this.#i,Bt),this.#p&&this.#a){let r=this.#a(this.#T,this.#p,e);I.multiply(this.#s,this.#s,r),I.multiply(this.#i,this.#i,r)}I.multiply(this.#i,this.#i,this.#h)}resetToInitial(){E.set(this.#e,0,0,0),this.#t=1,U.identity(this.#n),this.reanchor()}reanchor(){this.#l=this.#c}anchor(e){if(!this.#l||!e)return!1;this.#l=!1;let r=e.orientation;return U.set(this.#M,r.x,r.y,r.z,r.w),E.transformQuat(this.#x,Wn,this.#M),U.setAxisAngle(this.#M,qn,Math.atan2(-this.#x[0],-this.#x[2])),Yn(this.#C,this.#M,e.position),I.multiply(this.#C,Bt,this.#C),this.#L(this.#C),!0}#L(e){I.copy(this.#s,e),this.#o?(Do(this.#i,this.#o),I.multiply(this.#i,e,this.#i)):I.copy(this.#i,e)}reset(){this.#m="none"}isHeld(e){return this.#m==="dual"||this.#m===e}update(e,r,n,i,s=!0,o=null){for(let d of n)this.#F(d,i,o);let a=e.gripTransform?.position,l=r.gripTransform?.position,h=s&&e.active&&e.gripping&&!!a,c=s&&r.active&&r.gripping&&!!l,p=h&&e.grabRestart||c&&r.grabRestart;h&&c?this.#B(a,l,p):h?this.#A("left",a,p):c?this.#A("right",l,p):this.reset()}buildModelMatrix(){return this.#k(this.#d,this.#i)}buildRoomMatrix(){return this.#k(this.#u,this.#s)}#k(e,r){return E.transformMat4(this.#x,this.#r,this.#i),E.set(this.#S,this.#t,this.#t,-this.#t),Cu(e,this.#e,this.#n,this.#S,this.#x,r,this.#C,this.#E)}#A(e,r,n){if(n||this.#m!==e){this.#m=e,E.set(this.#g,r.x,r.y,r.z);return}E.set(this.#x,r.x-this.#g[0],r.y-this.#g[1],r.z-this.#g[2]),E.set(this.#g,r.x,r.y,r.z),!(E.squaredLength(this.#x)>.01)&&E.add(this.#e,this.#e,this.#x)}#B(e,r,n){E.set(this.#x,(e.x+r.x)*.5,(e.y+r.y)*.5,(e.z+r.z)*.5);let i=Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z),s=i||1,o=(r.x-e.x)/s,a=(r.z-e.z)/s,l=this.#b;if(n||this.#m!=="dual"){this.#m="dual",E.copy(l.mid,this.#x),l.dist=i,l.axX=o,l.axZ=a,this.#y="undecided",this.#_=0,this.#v=0;return}let h=0;l.dist>.03&&i>.03&&(h=Math.abs(Math.log(i/l.dist)));let c=l.axX,p=l.axZ;l.axX=o,l.axZ=a;let d=Pu(Math.min(Math.hypot(c,p),Math.hypot(o,a)),.08,.33),u=d>0?Ru(Math.atan2(a,o)-Math.atan2(p,c))*d:0;if(this.#y==="undecided"){this.#P||(this.#_+=h),this.#v+=Math.abs(u);let g=Su;(this.#_>=g||this.#v>=g)&&(this.#y=this.#_>=this.#v?"scale":"rotate")}if(this.#y==="scale"&&!this.#P&&l.dist>.03&&i>.03){let g=this.#t;this.#t=zo(g*(i/l.dist),.01,100);let f=this.#t-g;E.transformMat4(this.#S,this.#r,this.#i),this.#e[0]-=this.#S[0]*f,this.#e[1]-=this.#S[1]*f,this.#e[2]+=this.#S[2]*f}this.#y==="rotate"&&Math.abs(u)>5e-4&&(U.setAxisAngle(this.#M,qn,u),U.multiply(this.#n,this.#M,this.#n)),E.sub(this.#E,this.#x,l.mid),E.add(this.#e,this.#e,this.#E),E.copy(l.mid,this.#x),l.dist=i}#F(e,r,n){let i=e.gamepad;if(!i?.axes||i.axes.length<2)return;let s=i.axes.length>=4?2:0;this.#q(i.axes[s],-i.axes[s+1],r,n);let o=i.buttons?.[3]?.pressed??!1;e.handedness==="left"?(o&&!this.#w&&this.resetToInitial(),this.#w=o):(o&&!this.#R&&this.resetToInitial(),this.#R=o)}#q(e,r,n,i){if(Math.hypot(e,r)<=Mu)return;if(Math.abs(r)<=Math.abs(e)){U.setAxisAngle(this.#M,qn,-Math.sign(e)*Tu*n),U.multiply(this.#n,this.#M,this.#n);return}if(!i)return;let s=i.orientation;U.set(this.#M,s.x,s.y,s.z,s.w),E.transformQuat(this.#x,Wn,this.#M),this.#x[1]=0;let o=E.length(this.#x);o>1e-6?E.scale(this.#x,this.#x,1/o):E.copy(this.#x,Wn),E.scaleAndAdd(this.#e,this.#e,this.#x,-r*Eu*n)}};var Lu=E.fromValues(1,0,0),Mr=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z),Bo=t=>({x:t[0],y:t[1],z:t[2]}),Go=t=>({x:t[0],y:t[1],z:t[2],w:t[3]}),$n=class{on=!1;#e=-1;update(e){this.#e<0?this.#e=e:this.#e=e>this.#e?e:(this.#e+e)*.5,this.on=this.#e<(this.on?.018:.015)}reset(){this.on=!1,this.#e=-1}},jn=class t{static#e=30;static#n=300;static#t=.02;#r=!1;#i=0;#s=null;tapped=!1;update(e,r){if(this.tapped=!1,e&&!this.#r)this.#i=performance.now(),this.#s=r?{x:r.x,y:r.y,z:r.z}:null;else if(!e&&this.#r){let n=performance.now()-this.#i,i=this.#s&&r?Mr(r,this.#s):0;n>=t.#e&&n<=t.#n&&i<t.#t&&(this.tapped=!0)}this.#r=e}reset(){this.#r=!1,this.tapped=!1,this.#s=null}},Er=class t{static#e=30;static#n=300;#t=!1;#r=0;tapped=!1;update(e){if(this.tapped=!1,e&&!this.#t)this.#r=performance.now(),this.#t=!0;else if(!e&&this.#t){let r=performance.now()-this.#r;r>=t.#e&&r<=t.#n&&(this.tapped=!0),this.#t=!1}}reset(){this.#t=!1,this.tapped=!1}},Zn=class{#e=[!1,!1];update(e){if(!e||e.length<=6)return 0;let r=e[5]?.pressed??!1,n=e[6]?.pressed??!1,i=r&&!this.#e[0]?-1:n&&!this.#e[1]?1:0;return this.#e[0]=r,this.#e[1]=n,i}reset(){this.#e[0]=this.#e[1]=!1}};function Uo(){return{active:!1,gripping:!1,grabRestart:!1,triggerPressed:!1,menuPressed:!1,microSwipe:0,isTransientPointer:!1,rayTransform:null,gripTransform:null,indexTip:null,thumbTip:null,isHandProfile:!1}}var ot=class{#e=U.setAxisAngle(U.create(),Lu,-.8);left=Uo();right=Uo();stickSrcs=[];#n=null;#t=null;#r;#i=E.create();#s=U.create();#o;#c=new Er;#l=new Er;constructor({directGrab:e=!1}={}){this.#o=e;let r=n=>({side:n,pinch:new $n,tap:new jn,swipe:new Zn,smooth:E.create(),smoothActive:!1,rayPos:E.create(),rayOri:U.create(),rayActive:!1});this.#r=new Map([[this.left,r("left")],[this.right,r("right")]])}#a(e){e.active=e.gripping=e.isHandProfile=e.grabRestart=e.triggerPressed=e.menuPressed=e.isTransientPointer=!1,e.microSwipe=0,e.rayTransform=e.gripTransform=e.indexTip=e.thumbTip=null}read(e,r,n,i){this.#a(this.left),this.#a(this.right),this.stickSrcs.length=0;let s=null,o=null;for(let a of n||[]){if(a.targetRayMode==="transient-pointer"){let h=e.getPose(a.targetRaySpace,r);if(!h)continue;let p=((a.gripSpace?e.getPose(a.gripSpace,r):null)??h).transform,d=this.#h(a,p.position,s,o);this.#p(d,h.transform,p,a,i),d===this.left?s=a:o=a;continue}a.gripSpace&&!a.hand&&a.gamepad?.axes?.length>=2&&!a.profiles?.some(h=>h.includes("hand"))&&this.stickSrcs.push(a);let l=a.handedness==="left"?this.left:a.handedness==="right"?this.right:null;!l||l.active||(a.hand?this.#f(l,a,e,r,i):a.gripSpace&&this.#d(l,a,e,r,i))}this.#n=s,this.#t=o,(s||o)&&(this.stickSrcs.length=0,s||(this.left.gripping=!1),o||(this.right.gripping=!1)),i.uiActive?(this.#c.reset(),this.#l.reset()):(this.#c.update(!!s),this.#l.update(!!o)),this.#c.tapped&&(this.left.menuPressed=!0),this.#l.tapped&&(this.right.menuPressed=!0);for(let[a,l]of this.#r)a.indexTip||(l.pinch.reset(),l.tap.reset(),l.swipe.reset(),l.smoothActive=!1,l.rayActive=!1)}#h(e,r,n,i){if(e.handedness==="left")return this.left;if(e.handedness==="right")return this.right;if(n&&!i)return this.right;if(i&&!n)return this.left;let s=this.left.gripTransform?.position,o=this.right.gripTransform?.position,a=s?Mr(r,s):1/0,l=o?Mr(r,o):1/0;return a<=l?this.left:this.right}#p(e,r,n,i,{isHeld:s,hitTest:o,uiActive:a}){e.rayTransform=r,e.gripTransform=n,e.active=e.triggerPressed=e.isTransientPointer=!0;let{side:l}=this.#r.get(e),h=l==="left"?this.#n:this.#t,c=h!=null&&h!==i,p=h===i;!c&&s(l)?e.gripping=!0:a||(this.#o&&p||!this.#o&&o&&o(r)||s(l==="left"?"right":"left"))&&(e.gripping=!0,c&&(e.grabRestart=!0))}#f(e,r,n,i,{isHeld:s,uiActive:o,viewerPose:a}){let l=r.hand.get("wrist");if(!l)return;let h=n.getJointPose?.(l,i);if(!h)return;e.gripTransform=h.transform;let c=this.#u(r.hand,"index-finger-tip",n,i),p=this.#u(r.hand,"thumb-tip",n,i),d=this.#u(r.hand,"index-finger-phalanx-proximal",n,i);c&&(e.indexTip=c.transform.position),p&&(e.thumbTip=p.transform.position);let u=this.#r.get(e);if(d){let f=h.transform.orientation;U.set(this.#s,f.x,f.y,f.z,f.w),U.multiply(this.#s,this.#s,this.#e);let m=d.transform.position;E.set(this.#i,m.x,m.y,m.z),u.rayActive?(E.lerp(u.rayPos,u.rayPos,this.#i,.5),U.slerp(u.rayOri,u.rayOri,this.#s,.5)):(E.copy(u.rayPos,this.#i),U.copy(u.rayOri,this.#s),u.rayActive=!0),e.rayTransform={position:Bo(u.rayPos),orientation:Go(u.rayOri)}}else e.rayTransform=c?.transform??null,u.rayActive=!1;if(c&&p)u.pinch.update(Mr(c.transform.position,p.transform.position)),e.gripping=e.triggerPressed=u.pinch.on;else{u.pinch.reset();let f=r.gamepad?.buttons?.[0];e.gripping=f?f.pressed||f.value>.5:!1,e.triggerPressed=e.gripping}o?(u.tap.reset(),s(u.side)||(e.gripping=!1)):(u.tap.update(u.pinch.on,h.transform.position),u.tap.tapped&&(e.menuPressed=!0)),e.gripping&&!s(u.side)&&!this.#g(h.transform.position,a)&&(e.gripping=!1),e.active=!0,e.microSwipe=u.swipe.update(r.gamepad?.buttons);let g=h.transform.position;E.set(this.#i,g.x,g.y,g.z),u.smoothActive||(E.copy(u.smooth,this.#i),u.smoothActive=!0),E.lerp(u.smooth,u.smooth,this.#i,.4),e.gripTransform={position:Bo(u.smooth),orientation:h.transform.orientation}}#d(e,r,n,i,{isHeld:s,uiActive:o,viewerPose:a}){let l=n.getPose(r.gripSpace,i);l&&(e.gripTransform=l.transform);let h=n.getPose(r.targetRaySpace,i);if(h&&(e.rayTransform=h.transform),!e.gripTransform&&!e.rayTransform)return;if(e.isHandProfile=r.profiles?.some(d=>d.includes("hand"))??!1,r.targetRayMode==="tracked-pointer"&&r.gamepad?.buttons?.[0]){let d=r.gamepad.buttons[0],u=d.pressed||d.value>.5;e.gripping=e.isHandProfile?u:r.gamepad?.buttons?.[1]?.pressed??!1}else e.gripping=r.gamepad?.buttons?.[1]?.pressed??!1;e.triggerPressed=r.gamepad?.buttons?.[0]?.pressed??!1;let c=r.gamepad?.buttons;e.menuPressed=!!(c?.[4]?.pressed||c?.[5]?.pressed||c?.[12]?.pressed);let{side:p}=this.#r.get(e);e.isHandProfile&&e.gripping&&!s(p)&&(o||!this.#g(e.gripTransform?.position,a))&&(e.gripping=!1),e.gripping&&!e.gripTransform&&(e.gripping=!1),e.active=!0,e.isHandProfile&&e.rayTransform&&(e.rayTransform=this.#m(e.rayTransform.orientation,e.rayTransform.position))}#u(e,r,n,i){let s=e.get(r);return s?n.getJointPose?.(s,i)??null:null}#m(e,r){return U.set(this.#s,e.x,e.y,e.z,e.w),U.multiply(this.#s,this.#s,this.#e),{position:r,orientation:Go(this.#s)}}#g(e,r){if(!r||!e)return!0;let n=r.position,i=r.orientation;E.set(this.#i,e.x-n.x,e.y-n.y,e.z-n.z),U.set(this.#s,i.x,i.y,i.z,i.w),U.invert(this.#s,this.#s),E.transformQuat(this.#i,this.#i,this.#s);let s=Math.hypot(this.#i[0],this.#i[2]);return s<.05||this.#i[1]>-1.19*s}};function Au(t){return t?t.min&&t.max?{minX:t.min[0],minY:t.min[1],minZ:t.min[2],maxX:t.max[0],maxY:t.max[1],maxZ:t.max[2]}:t:null}var at=class{xrFeatures=["hand-tracking"];#e=null;#n=null;#t=null;#r=null;#i=null;#s=null;#o=null;#c={locked:!1,scaleLocked:!0};#l=!0;#a=!1;#h=!1;#p=!1;constructor(e=null,{directGrab:r=!1,spawnOf:n=null,locked:i=!1,scaleLocked:s=!0}={}){this.#c={locked:!!i,scaleLocked:!!s},e&&this.#d(e,{directGrab:r,spawnOf:n})}onSource(e,{viewpoint:r=null,initialTransform:n}={}){this.#i=e,this.#s=r,this.#o=n!==void 0?n:e?.initialTransform??null,this.#u(e),this.#r?.setSceneTransform(this.#o,r,e?.origin),this.#l=!0,this.#m()}onReady({source:e,viewpoint:r}){this.#i=e,this.#s=r,this.#o=e?.initialTransform??null,this.#r&&(this.#r.setSceneTransform(this.#o,r,e?.origin),e?.resetPositionOnStart!==!1&&this.resetToInitial(),this.invalidateBBox())}onXRStart(e){let{xr:r,player:n,source:i,viewpoint:s,spawnOf:o}=e;this.#i=i??this.#i,this.#s=s??this.#s,this.#d(n,{directGrab:r?.device==="visionos",spawnOf:o}),this.#u(this.#i);let a=this.#o??this.#i?.initialTransform??null;this.setInitialTransform(a,this.#s,this.#i?.origin),e.manipulator=this}onXRInput(e){if(!this.#r)return;let r=this.update(e.dt,e.frame,e.space,e.sources,!!e.uiActive,!!e.uiDragging);e.placement=r,e.roomMatrix=this.roomMatrix,e.scale=this.scale,e.hands={left:this.leftHand,right:this.rightHand},e.manipulator=this}onXRReset(){this.reanchor()}onXREnd(){this.reset(),this.#n=null,this.#t=null,this.#r=null,this.#e=null,this.#a=!1}dispose(){this.onXREnd()}setOverlay(e){this.#n=e,this.#l=!0}get#f(){return this.#n?this.#n.hasBBox:this.#a}reset(){this.#r?.reset(),this.#h=this.#p=!1}invalidateBBox(){this.#l=!0}setInitialTransform(e,r=null,n=null){this.#o=e??null,this.#r?.setSceneTransform(e,r,n),this.#l=!0,this.#m()}reanchor(){this.#r?.reanchor()}get scene(){return this.#n?.scene??null}get scale(){return this.#r?.scale??1}get modelMatrix(){return this.#r?this.#r.buildModelMatrix():null}get roomMatrix(){return this.#r?this.#r.buildRoomMatrix():null}get leftHand(){return this.#t?.left??null}get rightHand(){return this.#t?.right??null}get locked(){return this.#c.locked}set locked(e){this.#c.locked=!!e,this.#c.locked&&this.#r?.reset()}get scaleLocked(){return this.#r?this.#r.scaleLocked:this.#c.scaleLocked}set scaleLocked(e){this.#c.scaleLocked=!!e,this.#r&&(this.#r.scaleLocked=this.#c.scaleLocked)}resetToInitial(){this.#r?.resetToInitial(),this.#r?.reset()}update(e,r,n,i,s,o=!1){let a=r.getViewerPose(n);this.#r.anchor(a?.transform??null)&&(this.#l=!0),this.#t.read(r,n,i,{isHeld:c=>this.#r.isHeld(c),hitTest:c=>this.#n?.hitTest(c)??!1,uiActive:s,viewerPose:a?.transform??null}),this.#r.spawn(a?.transform??null)&&(this.#l=!0),(this.#l||!this.#f)&&this.#g();let l=this.#t.left,h=this.#t.right;if(l.held=h.held=!1,!this.#c.locked){this.#r.update(l,h,this.#t.stickSrcs,e,this.#f&&!o,a?.transform??null);let c=this.#r.isHeld("left"),p=this.#r.isHeld("right");l.held=c&&this.#h,h.held=p&&this.#p,this.#h=c,this.#p=p}return this.#m(),this.#r.buildModelMatrix()}#d(e,{directGrab:r=!1,spawnOf:n=null}={}){this.#e=e,this.#t=new ot({directGrab:r}),this.#r=new st(n),this.#r.scaleLocked=this.#c.scaleLocked,this.#l=!0,this.#a=!1,this.#h=this.#p=!1}#u(e){this.#c={locked:e?.locked??this.#c.locked,scaleLocked:e?.scaleLocked??this.#c.scaleLocked},this.#r&&(this.#r.scaleLocked=this.#c.scaleLocked,this.#c.locked&&this.#r.reset())}#m(){this.#r&&this.#f&&this.#n?.applyTransform(this.#r.position,this.#r.scale)}#g(){let e=Au(this.#e?.box?.());if(!e)return;let r=this.#e?.objects?.length===1?this.#e.objects[0].pivot?.():null,n,i,s;this.#n?{cx:n,cy:i,cz:s}=this.#n.rebuildBBox(e,this.#r.sceneTransform):(n=(e.minX+e.maxX)*.5,i=(e.minY+e.maxY)*.5,s=(e.minZ+e.maxZ)*.5,this.#a=!0),r&&r.length>=3?this.#r.setCenter(r[0],r[1],r[2]):this.#r.setCenter(n,i,s),this.#l=!1}};import{useEffect as Kn,useMemo as Tr,useReducer as ku,useRef as Pr,useState as Ou}from"react";var Xo={app:null,overlay:null,isContentReady:!1,isLoading:!1,progress:0,mode:"pw",error:null,isPlaying:!1,isBuffering:!1,currentTime:0,duration:0,controlsType:"orbit",isMuted:!0,hasSounds:!1,volume:1,speed:1};function Iu(t,e){switch(e.type){case"init":return{...t,app:e.app,overlay:e.overlay};case"frame":{let{isPlaying:r,isBuffering:n,currentTime:i,duration:s,isMuted:o,speed:a,hasSounds:l}=e,h=s>0?s:t.duration;return t.isPlaying===r&&t.isBuffering===n&&t.currentTime===i&&t.duration===h&&t.isMuted===o&&t.speed===a&&t.hasSounds===l?t:{...t,isPlaying:r,isBuffering:n,currentTime:i,duration:h,isMuted:o,speed:a,hasSounds:l}}case"progress":return t.progress===e.value?t:{...t,progress:e.value};case"ready":return{...t,isContentReady:!0,isLoading:!1,progress:100};case"mode":return t.mode===e.mode?t:{...t,mode:e.mode};case"error":return{...t,error:e.error,isLoading:!1};case"open":return{...t,error:null,isLoading:!0,progress:0,...e.controlsType?{controlsType:e.controlsType}:{}};case"close":return{...t,isLoading:!1,progress:0};case"reset":return{...Xo,mode:t.mode};case"seek":return{...t,currentTime:e.time};case"camera_controls":return t.controlsType===e.controlsType?t:{...t,controlsType:e.controlsType};case"set_volume":return{...t,volume:e.volume}}}var Qn=new Set(["vr","ar"]);function Rr(t){let{containerRef:e,device:r=null,mode:n="pw",xrBackend:i="auto",xrScale:s,manipulator:o,overlay:a,boundaryRenderer:l,plugins:h,moduleUrl:c,moduleFactory:p,onReady:d,onProgress:u,onModeChange:g,onXRStart:f,onXREnd:m,eventLogger:y}=t,[v,_]=ku(Iu,{...Xo,mode:n}),[b,x]=Ou({vr:!1,ar:!1}),M=Pr(null),C=Pr(v);C.current=v;let P=Pr({onReady:d,onProgress:u,onModeChange:g,onXRStart:f,onXREnd:m,eventLogger:y});P.current={onReady:d,onProgress:u,onModeChange:g,onXRStart:f,onXREnd:m,eventLogger:y};let O=Pr(s);O.current=s,Kn(()=>{let L=e.current;if(!L)return;let z=!1;return(async()=>{try{if(!p&&!c)throw new Error("[gr-react] Either moduleUrl or moduleFactory must be provided");let Y=p?await p():await it(c);if(z)return;let ee=a??null;ee&&(l&&(ee.onBoundaryToggle=N=>l.setVisible(N)),ee.eventLogger={event:(N,$)=>P.current.eventLogger?.event?.(N,{...$,mode:C.current.mode}),error:(N,$)=>P.current.eventLogger?.error?.(N,{...$,mode:C.current.mode})});let A=[o===!1?null:o??new at,l,ee,...h??[]].filter(Boolean),G=await nt.create(Y,{container:L,device:r,backend:n==="hw"?"hybrid":"pure",xrBackend:i,xrScale:O.current,plugins:A});if(z){G.dispose();return}G.xrScale=O.current,M.current=G,x({vr:G.supports("vr"),ar:G.supports("ar")}),G.onProgress=N=>{_({type:"progress",value:N}),P.current.onProgress?.(N)},G.onReady=()=>{_({type:"ready"}),G.audioEnabled&&G.enableAudio(),P.current.onReady?.()},G.onFrame=()=>{let N=G.player;N&&_({type:"frame",isPlaying:N.clock.playing,isBuffering:N.isBuffering||G.audio.isBuffering,currentTime:N.clock.time,duration:N.duration,isMuted:!G.audioEnabled,speed:N.clock.speed,hasSounds:N.hasSounds})},G.onModeChange=(N,$)=>{_({type:"mode",mode:N}),P.current.onModeChange?.(N,$);let Oe=Qn.has($),et=Qn.has(N);Oe&&!et&&P.current.onXREnd?.(),!Oe&&et&&P.current.onXRStart?.()},G.onError=(N,$)=>{_({type:"error",error:N}),P.current.eventLogger?.error?.(N,{phase:$??"xr",mode:C.current.mode})},G.start(),_({type:"init",app:G,overlay:ee}),_({type:"camera_controls",controlsType:G.camera.mode})}catch(Y){let ee=Y instanceof Error?Y:new Error(String(Y));_({type:"error",error:ee}),P.current.eventLogger?.error?.(ee,{phase:"init",mode:C.current.mode})}})(),()=>{z=!0,M.current?.dispose(),M.current=null,_({type:"reset"})}},[e,r,o,a,l,h,n,i,p,c]);let{app:S}=v;Kn(()=>{S&&(S.xrScale=s)},[S,s]),Kn(()=>{let L=navigator.xr;if(!L||!S)return;let z=async()=>{await S.checkXR(),x({vr:S.supports("vr"),ar:S.supports("ar")})};return L.addEventListener("devicechange",z),()=>L.removeEventListener("devicechange",z)},[S]);let D=Tr(()=>{let L=Qn.has(v.mode),z=S?.xrBackend??"webgl",Y=async(A="vr")=>{await S?.enterXR(A)},ee=async()=>{await S?.exitXR()},Ce=async A=>{S&&(A==="vr"||A==="ar"?(S.xr&&await S.exitXR(),await S.enterXR(A)):(S.xr&&await S.exitXR(),S.setBackend(A==="hw"?"hybrid":"pure")))};return{vrSupported:b.vr,arSupported:b.ar,isActive:L,backend:z,enter:Y,exit:ee,setMode:Ce}},[S,v.mode,b.vr,b.ar]),F=Tr(()=>({play:()=>S?.player.play(),pause:()=>S?.player.pause(),togglePlay:()=>{let L=S?.player;if(!L)return;let z=!L.clock.playing;z?L.play():L.pause(),P.current.eventLogger?.event?.("play_pause",{playing:z,mode:C.current.mode})},seek:L=>{_({type:"seek",time:L}),S?.player.seek(L),P.current.eventLogger?.event?.("seek",{position:L,mode:C.current.mode})},setSpeed:L=>{S?.player.setSpeed(L),P.current.eventLogger?.event?.("speed",{speed:L,mode:C.current.mode})},setVolume:L=>{_({type:"set_volume",volume:L}),S?.setVolume(L)},toggleMute:()=>{let L=!S?.audioEnabled;L?S?.enableAudio():S?.disableAudio(),P.current.eventLogger?.event?.("mute_toggle",{muted:!L,mode:C.current.mode})},setAudio:L=>{S?.audio.load(L)}}),[S]),w=Tr(()=>({controlsType:v.controlsType,zoom:L=>S?.camera.zoom(L),reset:()=>{S?.camera.reset(),P.current.eventLogger?.event?.("reset",{mode:C.current.mode})},setControls:L=>{if(!S)return;S.camera.setMode(L);let z=S.camera.mode;_({type:"camera_controls",controlsType:z}),P.current.eventLogger?.event?.("camera_controls",{controls:z,requestedControls:L,mode:C.current.mode})}}),[S,v.controlsType]),R=Tr(()=>({open(L){S&&(_({type:"open",controlsType:L.controls}),S.open(L))},close(){S?.close(),_({type:"close"})},dispose(){S?.dispose()}}),[S]);return{app:S,player:S?.player??null,device:S?.device??null,overlay:v.overlay,isInitialized:S!==null,isLoading:v.isLoading,isContentReady:v.isContentReady,progress:v.progress,mode:v.mode,error:v.error,isRebuffering:v.isContentReady&&(v.isLoading||v.isBuffering),...R,playback:{isPlaying:v.isPlaying,isBuffering:v.isBuffering,currentTime:v.currentTime,duration:v.duration,isMuted:v.isMuted,hasSounds:v.hasSounds,volume:v.volume,speed:v.speed,...F},camera:w,xr:D}}import{useCallback as Gt,useEffect as Vo,useRef as Cr,useState as qo}from"react";function Lr(t,e={}){let{app:r,overlay:n,open:i}=t,[s,o]=qo([]),[a,l]=qo(-1),h=Cr(s);h.current=s;let c=Cr(a);c.current=a;let p=Cr(e.onSceneEnd);p.current=e.onSceneEnd;let d=Cr(i);d.current=i;let u=Gt(_=>{let b=h.current;if(_<0||_>=b.length)return;let x=b[_];c.current=_,l(_),n&&(n.sceneIndex=_),d.current(x)},[n]),g=Gt(_=>{let b=(_??[]).map(x=>({...x,slowMo:x.slowMo??!0}));h.current=b,c.current=-1,o(b),l(-1),n&&(n.sources=b)},[n]);Vo(()=>{if(n)return n.sources=h.current,c.current>=0&&(n.sceneIndex=c.current),n.onSceneChange=(_,b)=>u(b),()=>{n.onSceneChange=null}},[n,u]),Vo(()=>{if(r)return r.onEnded=_=>{let b=c.current,x=_??h.current[b];x&&p.current?.(x,b),(x?.autoSwitchToNext??!0)&&b>=0&&b<h.current.length-1&&u(b+1)},()=>{r.onEnded=null}},[r,u]);let f=Gt(()=>u(c.current+1),[u]),m=Gt(()=>u(c.current-1),[u]),y=Gt(async(_,b)=>{let x=await We(_,b);g(x),x.length>0&&u(0)},[g,u]),v=a>=0&&a<s.length?s[a]:null;return{sources:s,index:a,total:s.length,currentSource:v,hasNext:a>=0&&a<s.length-1,hasPrev:a>0,hasAudio:!!v?.audio||t.playback.hasSounds,setSources:g,loadFromApi:y,next:f,prev:m,goTo:u}}import{jsx as V,jsxs as Nu}from"react/jsx-runtime";function Wo(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{d:"M5.74023 18.7266V5.17188C5.74023 4.68359 5.86068 4.32552 6.10156 4.09766C6.34245 3.86328 6.62891 3.74609 6.96094 3.74609C7.25391 3.74609 7.55339 3.83073 7.85938 4L19.2363 10.6504C19.64 10.8848 19.9199 11.0964 20.0762 11.2852C20.2389 11.4674 20.3203 11.6888 20.3203 11.9492C20.3203 12.2031 20.2389 12.4245 20.0762 12.6133C19.9199 12.8021 19.64 13.0137 19.2363 13.248L7.85938 19.8984C7.55339 20.0677 7.25391 20.1523 6.96094 20.1523C6.62891 20.1523 6.34245 20.0352 6.10156 19.8008C5.86068 19.5664 5.74023 19.2083 5.74023 18.7266Z"})})}function Ho(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{d:"M7.3418 20.0254C6.91211 20.0254 6.58659 19.9147 6.36523 19.6934C6.15039 19.472 6.04297 19.1465 6.04297 18.7168V5.17188C6.04297 4.74219 6.15039 4.41992 6.36523 4.20508C6.58659 3.98372 6.91211 3.87305 7.3418 3.87305H9.56836C9.99154 3.87305 10.3138 3.97721 10.5352 4.18555C10.7565 4.39388 10.8672 4.72266 10.8672 5.17188V18.7168C10.8672 19.1465 10.7565 19.472 10.5352 19.6934C10.3138 19.9147 9.99154 20.0254 9.56836 20.0254H7.3418ZM14.4414 20.0254C14.0117 20.0254 13.6862 19.9147 13.4648 19.6934C13.2435 19.472 13.1328 19.1465 13.1328 18.7168V5.17188C13.1328 4.74219 13.2435 4.41992 13.4648 4.20508C13.6862 3.98372 14.0117 3.87305 14.4414 3.87305H16.6582C17.0879 3.87305 17.4102 3.97721 17.625 4.18555C17.8464 4.39388 17.957 4.72266 17.957 5.17188V18.7168C17.957 19.1465 17.8464 19.472 17.625 19.6934C17.4102 19.9147 17.0879 20.0254 16.6582 20.0254H14.4414Z"})})}function Yo(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{d:"M8.03125 15.5391C7.5 15.5391 7.10156 15.4036 6.83594 15.1328C6.57031 14.8568 6.4375 14.4375 6.4375 13.875V10.8828C6.4375 10.362 6.55208 9.97135 6.78125 9.71094L15.6875 18.6094C15.625 18.8333 15.5208 18.9974 15.375 19.1016C15.2292 19.2057 15.0547 19.2578 14.8516 19.2578C14.6745 19.2578 14.5052 19.2188 14.3438 19.1406C14.1823 19.0625 14.0104 18.9375 13.8281 18.7656L10.4531 15.6094C10.401 15.5625 10.3359 15.5391 10.2578 15.5391H8.03125ZM15.7422 14.3984L10.3203 8.99219H10.5547C10.6016 8.99219 10.6458 8.97135 10.6875 8.92969L13.8281 6.01562C14.0312 5.82812 14.2057 5.69271 14.3516 5.60938C14.4974 5.52083 14.6615 5.47656 14.8438 5.47656C15.1094 5.47656 15.3255 5.56771 15.4922 5.75C15.6589 5.92708 15.7422 6.14323 15.7422 6.39844V14.3984ZM18.4453 20.0781L5.05469 6.70312C4.9401 6.58854 4.88281 6.44792 4.88281 6.28125C4.88281 6.10938 4.9401 5.96615 5.05469 5.85156C5.17448 5.73177 5.31771 5.67448 5.48438 5.67969C5.65104 5.67969 5.79427 5.73698 5.91406 5.85156L19.2891 19.2266C19.4089 19.3464 19.4688 19.487 19.4688 19.6484C19.4688 19.8151 19.4089 19.9583 19.2891 20.0781C19.1797 20.1979 19.0391 20.2578 18.8672 20.2578C18.7005 20.2578 18.5599 20.1979 18.4453 20.0781Z"})})}function $o(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{d:"M11.7031 19.2578C11.5208 19.2578 11.349 19.2188 11.1875 19.1406C11.026 19.0625 10.8568 18.9375 10.6797 18.7656L7.35156 15.6094C7.29948 15.5625 7.23438 15.5391 7.15625 15.5391H4.91406C4.38802 15.5391 3.98438 15.3958 3.70312 15.1094C3.42188 14.8229 3.28125 14.3958 3.28125 13.8281V10.9219C3.28125 10.3594 3.42188 9.9349 3.70312 9.64844C3.98438 9.35677 4.38802 9.21094 4.91406 9.21094H7.15625C7.23438 9.21094 7.29948 9.1875 7.35156 9.14062L10.6797 6.01562C10.8828 5.82812 11.0547 5.69271 11.1953 5.60938C11.3411 5.52083 11.5052 5.47656 11.6875 5.47656C11.9531 5.47656 12.1693 5.56771 12.3359 5.75C12.5026 5.92708 12.5859 6.14323 12.5859 6.39844V18.3828C12.5859 18.6328 12.5026 18.8411 12.3359 19.0078C12.1745 19.1745 11.9635 19.2578 11.7031 19.2578ZM15.375 15.6875C15.2188 15.5781 15.1302 15.4375 15.1094 15.2656C15.0885 15.0938 15.138 14.9245 15.2578 14.7578C15.4818 14.4401 15.6562 14.0755 15.7812 13.6641C15.9062 13.2474 15.9688 12.8125 15.9688 12.3594C15.9688 11.9062 15.9062 11.4714 15.7812 11.0547C15.6615 10.638 15.487 10.2734 15.2578 9.96094C15.1328 9.79948 15.0807 9.63281 15.1016 9.46094C15.1276 9.28385 15.2188 9.14062 15.375 9.03125C15.5104 8.9375 15.6589 8.90625 15.8203 8.9375C15.9818 8.96875 16.1146 9.0599 16.2188 9.21094C16.5208 9.60677 16.7552 10.0807 16.9219 10.6328C17.0938 11.1849 17.1797 11.7604 17.1797 12.3594C17.1797 12.9583 17.0938 13.5339 16.9219 14.0859C16.7552 14.638 16.5208 15.112 16.2188 15.5078C16.1146 15.6589 15.9818 15.75 15.8203 15.7812C15.6589 15.8073 15.5104 15.776 15.375 15.6875ZM18.2734 17.7266C18.1328 17.6276 18.0521 17.4974 18.0312 17.3359C18.0104 17.1693 18.0547 17.0052 18.1641 16.8438C18.5859 16.2344 18.9141 15.5443 19.1484 14.7734C19.388 13.9974 19.5078 13.1927 19.5078 12.3594C19.5078 11.526 19.3906 10.7214 19.1562 9.94531C18.9219 9.16927 18.5911 8.47917 18.1641 7.875C18.0495 7.71354 18.0026 7.55208 18.0234 7.39062C18.0495 7.22396 18.1328 7.09115 18.2734 6.99219C18.4193 6.89323 18.5729 6.85938 18.7344 6.89062C18.8958 6.92188 19.0286 7.01302 19.1328 7.16406C19.638 7.84115 20.0286 8.63542 20.3047 9.54688C20.5807 10.4583 20.7188 11.3958 20.7188 12.3594C20.7188 13.3229 20.5781 14.2578 20.2969 15.1641C20.0208 16.0703 19.6328 16.8672 19.1328 17.5547C19.0286 17.7057 18.8958 17.7969 18.7344 17.8281C18.5729 17.8542 18.4193 17.8203 18.2734 17.7266Z"})})}function Ne(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{d:"M5.42188 13.1953V6.4375C5.42188 5.625 5.6224 5.01302 6.02344 4.60156C6.42969 4.1901 7.03646 3.98438 7.84375 3.98438H11.4297V9.71875C11.4297 10.7031 11.9219 11.1953 12.9062 11.1953H18.5625V18.2891C18.5625 19.1016 18.3594 19.7109 17.9531 20.1172C17.5521 20.5286 16.9479 20.7344 16.1406 20.7344H9.78125C10 20.3646 10.1667 19.9688 10.2812 19.5469C10.401 19.125 10.4609 18.6901 10.4609 18.2422C10.4609 17.5495 10.3307 16.8984 10.0703 16.2891C9.8099 15.6797 9.44792 15.1432 8.98438 14.6797C8.52083 14.2161 7.98438 13.8542 7.375 13.5938C6.76562 13.3281 6.11458 13.1953 5.42188 13.1953ZM12.9297 10.125C12.6432 10.125 12.5 9.98438 12.5 9.70312V4.07031C12.6615 4.09635 12.8255 4.16667 12.9922 4.28125C13.1589 4.39062 13.3333 4.53906 13.5156 4.72656L17.8203 9.10938C18.0078 9.30208 18.1562 9.47917 18.2656 9.64062C18.375 9.80208 18.4427 9.96354 18.4688 10.125H12.9297ZM5.42188 22.2109C4.88021 22.2109 4.36979 22.1068 3.89062 21.8984C3.41146 21.6953 2.98958 21.4115 2.625 21.0469C2.26042 20.6823 1.97396 20.2604 1.76562 19.7812C1.55729 19.3021 1.45312 18.7891 1.45312 18.2422C1.45312 17.6953 1.55729 17.1849 1.76562 16.7109C1.97396 16.2318 2.26042 15.8099 2.625 15.4453C2.98958 15.0755 3.41146 14.7891 3.89062 14.5859C4.36979 14.3776 4.88021 14.2734 5.42188 14.2734C5.96875 14.2734 6.48177 14.3776 6.96094 14.5859C7.4401 14.7891 7.86198 15.0729 8.22656 15.4375C8.59115 15.8021 8.875 16.224 9.07812 16.7031C9.28646 17.1823 9.39062 17.6953 9.39062 18.2422C9.39062 18.7839 9.28646 19.2943 9.07812 19.7734C8.86979 20.2526 8.58073 20.6745 8.21094 21.0391C7.84635 21.4036 7.42448 21.6901 6.94531 21.8984C6.46615 22.1068 5.95833 22.2109 5.42188 22.2109ZM5.42188 20.7266C5.56771 20.7266 5.68229 20.6823 5.76562 20.5938C5.85417 20.5052 5.89844 20.3906 5.89844 20.25V18.7188H7.42969C7.57031 18.7188 7.6849 18.6745 7.77344 18.5859C7.86198 18.5026 7.90625 18.388 7.90625 18.2422C7.90625 18.0964 7.86198 17.9818 7.77344 17.8984C7.6849 17.8099 7.57031 17.7656 7.42969 17.7656H5.89844V16.2344C5.89844 16.0938 5.85417 15.9792 5.76562 15.8906C5.68229 15.8021 5.56771 15.7578 5.42188 15.7578C5.27604 15.7578 5.15885 15.8021 5.07031 15.8906C4.98698 15.9792 4.94531 16.0938 4.94531 16.2344V17.7656H3.41406C3.27344 17.7656 3.15885 17.8099 3.07031 17.8984C2.98177 17.9818 2.9375 18.0964 2.9375 18.2422C2.9375 18.388 2.98177 18.5026 3.07031 18.5859C3.15885 18.6745 3.27344 18.7188 3.41406 18.7188H4.94531V20.25C4.94531 20.3906 4.98698 20.5052 5.07031 20.5938C5.15885 20.6823 5.27604 20.7266 5.42188 20.7266Z"})})}function jo(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M5.75 6.5A3.75 3.75 0 0 0 2 10.25v3.5a3.75 3.75 0 0 0 3.75 3.75h7.5A3.75 3.75 0 0 0 17 13.75v-.46l2.9 2.16A1.25 1.25 0 0 0 22 14.45v-4.9a1.25 1.25 0 0 0-2.1-1L17 10.71v-.46a3.75 3.75 0 0 0-3.75-3.75h-7.5ZM6 8h7a2.5 2.5 0 0 1 2.5 2.5v3A2.5 2.5 0 0 1 13 16H6a2.5 2.5 0 0 1-2.5-2.5v-3A2.5 2.5 0 0 1 6 8Zm11 4.6v-1.2l3.5-2.61v6.42L17 12.6Z"})})}function Ar(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M5.25 6.75C3.46 6.75 2 8.21 2 10v4c0 1.79 1.46 3.25 3.25 3.25h3.24c.83 0 1.55-.54 1.8-1.33l.52-1.67h2.38l.52 1.67c.25.79.97 1.33 1.8 1.33h3.24c1.79 0 3.25-1.46 3.25-3.25v-4c0-1.79-1.46-3.25-3.25-3.25H5.25Zm.67 3.42c-.84 0-1.52.68-1.52 1.52v.62c0 .84.68 1.52 1.52 1.52h1.96c.84 0 1.52-.68 1.52-1.52v-.62c0-.84-.68-1.52-1.52-1.52H5.92Zm10.2 0c-.84 0-1.52.68-1.52 1.52v.62c0 .84.68 1.52 1.52 1.52h1.96c.84 0 1.52-.68 1.52-1.52v-.62c0-.84-.68-1.52-1.52-1.52h-1.96Z"})})}function kr(){return Nu("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:[V("path",{d:"M5.5 3.75c-.97 0-1.75.78-1.75 1.75v2.25c0 .41-.34.75-.75.75s-.75-.34-.75-.75V5.5A3.25 3.25 0 0 1 5.5 2.25h2.25c.41 0 .75.34.75.75s-.34.75-.75.75H5.5ZM16.25 3c0-.41.34-.75.75-.75h1.5a3.25 3.25 0 0 1 3.25 3.25v2.25c0 .41-.34.75-.75.75s-.75-.34-.75-.75V5.5c0-.97-.78-1.75-1.75-1.75H17c-.41 0-.75-.34-.75-.75ZM3 15.5c.41 0 .75.34.75.75v2.25c0 .97.78 1.75 1.75 1.75h2.25c.41 0 .75.34.75.75s-.34.75-.75.75H5.5a3.25 3.25 0 0 1-3.25-3.25v-2.25c0-.41.34-.75.75-.75ZM21 15.5c.41 0 .75.34.75.75v2.25a3.25 3.25 0 0 1-3.25 3.25H17c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h1.5c.97 0 1.75-.78 1.75-1.75v-2.25c0-.41.34-.75.75-.75Z"}),V("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12 7.25a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5Zm0 1.5a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5Z"})]})}function Zo(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5ZM8.97 8.97a.75.75 0 0 1 1.06 0L12 10.94l1.97-1.97a.75.75 0 1 1 1.06 1.06L13.06 12l1.97 1.97a.75.75 0 0 1-1.06 1.06L12 13.06l-1.97 1.97a.75.75 0 0 1-1.06-1.06L10.94 12l-1.97-1.97a.75.75 0 0 1 0-1.06Z"})})}function Ko(){return V("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:V("path",{d:"m480-236 93-93q12-12 29-12t29 12q12 12 12 29t-12 29L508-148q-6 6-13 8.5t-15 2.5q-8 0-15-2.5t-13-8.5L329-271q-12-12-12-29t12-29q12-12 29-12t29 12l93 93Zm0-484-93 93q-12 12-29 12t-29-12q-12-12-12-29t12-29l123-123q6-6 13-8.5t15-2.5q8 0 15 2.5t13 8.5l123 123q12 12 12 29t-12 29q-12 12-29 12t-29-12l-93-93Z"})})}function Qo({active:t=!1}){return V("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:t?V("path",{d:"M240-240h-80q-17 0-28.5-11.5T120-280q0-17 11.5-28.5T160-320h120q17 0 28.5 11.5T320-280v120q0 17-11.5 28.5T280-120q-17 0-28.5-11.5T240-160v-80Zm480 0v80q0 17-11.5 28.5T680-120q-17 0-28.5-11.5T640-160v-120q0-17 11.5-28.5T680-320h120q17 0 28.5 11.5T840-280q0 17-11.5 28.5T800-240h-80ZM240-720v-80q0-17 11.5-28.5T280-840q17 0 28.5 11.5T320-800v120q0 17-11.5 28.5T280-640H160q-17 0-28.5-11.5T120-680q0-17 11.5-28.5T160-720h80Zm480 0h80q17 0 28.5 11.5T840-680q0 17-11.5 28.5T800-640H680q-17 0-28.5-11.5T640-680v-120q0-17 11.5-28.5T680-840q17 0 28.5 11.5T720-800v80Z"}):V("path",{d:"M200-200h80q17 0 28.5 11.5T320-160q0 17-11.5 28.5T280-120H160q-17 0-28.5-11.5T120-160v-120q0-17 11.5-28.5T160-320q17 0 28.5 11.5T200-280v80Zm560 0v-80q0-17 11.5-28.5T800-320q17 0 28.5 11.5T840-280v120q0 17-11.5 28.5T800-120H680q-17 0-28.5-11.5T640-160q0-17 11.5-28.5T680-200h80ZM200-760v80q0 17-11.5 28.5T160-640q-17 0-28.5-11.5T120-680v-120q0-17 11.5-28.5T160-840h120q17 0 28.5 11.5T320-800q0 17-11.5 28.5T280-760h-80Zm560 0h-80q-17 0-28.5-11.5T640-800q0-17 11.5-28.5T680-840h120q17 0 28.5 11.5T840-800v120q0 17-11.5 28.5T800-640q-17 0-28.5-11.5T760-680v-80Z"})})}function Or(){return V("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:V("path",{d:"m432-480 156 156q11 11 11 28t-11 28q-11 11-28 11t-28-11L348-452q-6-6-8.5-13t-2.5-15q0-8 2.5-15t8.5-13l184-184q11-11 28-11t28 11q11 11 11 28t-11 28L432-480Z"})})}function Ir(){return V("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:V("path",{d:"M504-480 348-636q-11-11-11-28t11-28q11-11 28-11t28 11l184 184q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L404-268q-11 11-28 11t-28-11q-11-11-11-28t11-28l156-156Z"})})}function Jo(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 20 20","aria-hidden":"true",children:V("path",{d:"M3.33333 10.8333V9.16667H9.66667L13.8333 5H11.6667V3.33333H16.6667V8.33333H15V6.16667L10.3333 10.8333H3.33333ZM11.6667 16.6667V15H13.8333L11.1667 12.375L12.375 11.1667L15 13.8333V11.6667H16.6667V16.6667H11.6667Z"})})}var ea=[{type:"orbit",label:"Orbit",hint:`Left-click drag to orbit / Right-click drag to pan
Scroll to zoom / WASD to fly`},{type:"look",label:"Look",hint:`Left-click drag to look around / Right-click drag to pan
W/S forward & back / A/D strafe / R/F up & down / Q/E roll`}];var ye={PW:"pw",HW:"hw",VR:"vr",AR:"ar"},Am=[ye.VR,ye.AR];function lt(t){return t===ye.VR||t===ye.AR}var Fu=[".mint",".grv",".sog"],Nr=".head",Om=[...Fu,Nr].join(","),ta="Open file",Fr="local://",Du="static",zu="grv",Bu=".sog";function Jn(t){return t.toLowerCase().endsWith(Bu)}function ei(t){return Jn(t)?{type:Du}:t.toLowerCase().endsWith(".grv")?{type:zu}:{}}function Fe(t){return typeof t?.url=="string"&&t.url.startsWith(Fr)}var Se=.1,ge=1,Gu=.035,Ut=[...we].sort((t,e)=>t-e),ti=(t,e,r)=>Math.min(r,Math.max(e,t)),Xt=t=>Math.round(ti(Number.isFinite(t)?t:1,Se,ge)*100)/100,ri=t=>`${Xt(t)}\xD7`,Dr=t=>(ti(Number.isFinite(t)?t:1,Se,ge)-Se)/(ge-Se),ra=t=>Ut.find(e=>Math.abs(e-t)<.002)??null,na=(t,e=!0)=>{let r=Se+ti(t,0,1)*(ge-Se);return(e?Ut.find(i=>Math.abs(r-i)<=Gu):void 0)??Xt(r)};var ia="stepper";var Uu="@gracia/web-sdk/wasm",Xu="https://market.gracia.ai/api/v1/streaming/content";function sa(){return typeof __GRACIA_MODULE_URL__=="string"?__GRACIA_MODULE_URL__:Uu}function oa(){return typeof __GRACIA_STREAMING_BASE_URL__=="string"?__GRACIA_STREAMING_BASE_URL__:Xu}function Vu(){return typeof navigator>"u"?!1:!!navigator.gpu}var qu={xr:"xr-failed",scenario:"invalid-scenario",fullscreen:"fullscreen-failed","local-file":"local-file-failed"};function Wu(t){let e=t.match(/http\s+(-?\d+)/i);return e?Number(e[1]):null}function aa(t){return t===401||t===403?"access-denied":t===404?"not-found":t>=500?"server-error":"network"}function Hu(t,e){let r=e&&qu[e];if(r)return r;let n=t;if(n.code==="newer-opset")return"newer-scene";if(n.code==="missing-head")return"head-hash-scene";if(n.code==="http"&&typeof n.httpStatus=="number")return aa(n.httpStatus);let i=t.message.toLowerCase();if(i.includes("needs a newer player"))return"newer-scene";if(i.includes("needs its head"))return"head-hash-scene";if(i.includes("webgpu")||i.includes("not supported")||i.includes("getcontext"))return"unsupported-browser";let s=Wu(i);return s!==null?aa(s):i.includes("failed to fetch dynamically imported module")?"load-failed":i.includes("forbidden")||i.includes("unauthorized")?"access-denied":Vu()?"unknown":"unsupported-browser"}var Yu=new Set(["unsupported-browser","newer-scene","head-hash-scene","not-found","access-denied","xr-failed","fullscreen-failed","local-file-failed","invalid-scenario"]),$u=new Set(["xr-failed","fullscreen-failed","local-file-failed"]);function ju(t,e){let r=!Yu.has(t);return t==="unsupported-browser"?{presentation:"blocking",recoverable:r}:$u.has(t)?{presentation:"toast",recoverable:r}:{presentation:e?"toast":"blocking",recoverable:r}}var Zu={"unsupported-browser":{title:"This browser can\u2019t run the player",body:"The player requires WebGPU. Open it in a supported browser and device."},"newer-scene":{title:"This scene needs a newer player",body:"This version of the player can\u2019t play it."},"head-hash-scene":{title:"This scene needs its head",body:"It plays only with its head file."},network:{title:"Connection lost",body:"We couldn\u2019t reach the stream. Check your connection and try again."},"not-found":{title:"Scene not found",body:"This content is no longer available."},"access-denied":{title:"Access denied",body:"You don\u2019t have permission to view this content."},"server-error":{title:"Something went wrong",body:"The server had a problem loading this scene. Please try again."},"load-failed":{title:"Couldn\u2019t load the scene",body:"We couldn\u2019t load this scene. Please try again."},"xr-failed":{title:"Couldn\u2019t enter immersive mode",body:"Immersive mode isn\u2019t available right now."},"fullscreen-failed":{title:"Couldn\u2019t enter fullscreen",body:"Fullscreen isn\u2019t available right now."},"local-file-failed":{title:"Couldn\u2019t open the file",body:"We couldn\u2019t open that file. Try a different one."},"invalid-scenario":{title:"Couldn\u2019t play this story",body:"Its scenes are linked incorrectly, so it can\u2019t be played through."},unknown:{title:"Something went wrong",body:"We couldn\u2019t load this scene. Please try again."}};function Ku(t){return Zu[t]}function la(t,e,r){let n=Hu(t,r);return{kind:n,cause:t,...ju(n,e),...Ku(n)}}var ca=t=>({sceneOrder:t?.sceneOrder,scenarioName:t?.scenarioName,nextSceneOrders:t?.nextSceneOrders,modalTitle:t?.modalTitle}),ha=(t,e)=>t.map((r,n)=>({...r,...ca(e[n])})),pa=t=>t.map((e,r)=>e.sceneOrder??r),xe=(t,e)=>e===-1?t.root:t.byOrder.get(e),Vt=(t,e)=>xe(t,e)?.next??[],ua=(t,e)=>{let r=t?.roots?.length?t.roots:e.slice(0,1),{defaultRoot:n}=t??{};return n===void 0?r:[n,...r.filter(i=>i!==n)]},Qu=t=>{let e=(r,n)=>{if(n.has(r))return 0;n.add(r);let i=Vt(t,r).reduce((s,o)=>Math.max(s,e(o,n)),0);return n.delete(r),i+1};return e(-1,new Set)-1},qt=(t,e)=>{if(!t.length)return null;let r=t.map(a=>ca(a)),n=pa(r),i=new Map(r.map((a,l)=>[n[l],{order:n[l],scenarioName:a.scenarioName,modalTitle:a.modalTitle,next:a.nextSceneOrders??n.slice(l+1,l+2)}])),s=ua(e,n),o={byOrder:i,order:n,root:{order:-1,modalTitle:e?.modalTitle,next:s},depth:0,isBranching:r.some(a=>a.nextSceneOrders)||s.length>1};return{...o,depth:Qu(o)}},da=t=>[...t.order.filter((e,r)=>t.order.indexOf(e)!==r).map(e=>`sceneOrder ${e} is used by more than one scene`),...[t.root,...t.byOrder.values()].flatMap(e=>e.next.filter(r=>!t.byOrder.has(r)).map(r=>e.order===-1?`root ${r} is not a scene of the pack`:`scene ${e.order} links to ${r}, which is not a scene of the pack`))],ni=(t,e,r)=>{let n=[[e]],i=new Set([e]);for(let s of n){let o=s[s.length-1];if(o===r)return s;for(let a of Vt(t,o))i.has(a)||(i.add(a),n.push([...s,a]))}return null},He=(t,e,r)=>{let n=e.indexOf(r),i=n>=0?e[n+1]:void 0;return i!==void 0&&Vt(t,r).includes(i)?i:void 0},Wt=(t,e)=>{let r=[],n=new Set,i=-1,s=null;for(;i!==void 0&&xe(t,i)&&!n.has(i);){n.add(i),i!==-1&&r.push(i);let o=Vt(t,i);if(o.length===0)break;if(o.length===1){i=o[0];continue}let a=He(t,e,i);if(a===void 0){s=i;break}i=a}return{scenes:r,openFork:s}},fa=(t,e,r)=>Vt(t,e).map(n=>({order:n,label:r(n)})),ma=(t,e)=>qt(t,e)?.isBranching?t.map(r=>({...r,autoSwitchToNext:!1})):t,ga=(t,e)=>{let r=pa(t),n=ua(e,r);return n.length===1?r.indexOf(n[0]):null};var ya=(t,e,r,n)=>{let i=[],s=new Set,o=-1;for(;o!==void 0&&!s.has(o);){s.add(o),o!==-1&&i.push({order:o,label:String(i.filter(c=>c.order!==void 0).length+1),isActive:o===r});let l=xe(t,o)?.next??[];if(l.length===0)break;if(l.length===1){o=l[0];continue}let h=He(t,e,o);i.push({isFork:!0,forkFrom:o,...o===n&&{isOpen:!0},...h!==void 0&&{taken:h,branchNumber:l.indexOf(h)+1}}),o=h}let a=t.depth+i.filter(l=>l.isFork).length;for(;i.length<a;)i.push({});return i};var xa="data:font/woff2;base64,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";var va=`@font-face {
    font-family: "Golos Text";
    src: url("./assets/GolosText-Regular.woff2") format("woff2");
    font-style: normal;
    font-weight: 400;
    font-display: swap;
}

.gr-player,
.gr-player *,
.gr-player *::before,
.gr-player *::after {
    box-sizing: border-box;
}

.gr-player {
    --gr-player-font-family:
        "Golos Text", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
    --gr-player-bg: #0d1115;
    --gr-player-surface: #26282b;
    --gr-player-surface-strong: rgba(38, 40, 43, 0.8);
    --gr-player-surface-light: radial-gradient(
        ellipse 69% 100% at 50% 0%,
        #e3e3e3 0%,
        #d3dae3 100%
    );
    --gr-player-border: rgba(255, 255, 255, 0.06);
    --gr-player-text: rgba(233, 242, 255, 0.82);
    --gr-player-muted: rgba(233, 242, 255, 0.46);
    --gr-player-accent: #e9f2ff;
    --gr-player-accent-ink: #212833;
    --gr-player-radius: 5px;
    --gr-player-radius-small: 5px;
    --gr-player-radius-compact: 8px;
    --gr-player-radius-tiny: 2px;
    --gr-player-radius-superellipse: 14px;
    --gr-player-speed-track-radius: 6px;
    --gr-player-speed-reset-radius: 6px;
    --gr-player-control-size: 48px;
    --gr-player-ui-font-size: 16px;
    --gr-player-time-display: flex;
    --gr-player-mobile-top: calc(env(safe-area-inset-top, 0px) + 20px);
    --gr-player-mobile-bottom: calc(env(safe-area-inset-bottom, 0px) + 20px);
    --gr-player-mobile-edge: 20px;
    --gr-player-mobile-left: max(var(--gr-player-mobile-edge), env(safe-area-inset-left, 0px));
    --gr-player-mobile-right: max(var(--gr-player-mobile-edge), env(safe-area-inset-right, 0px));
    --gr-player-shadow: 0 4px 32px rgba(0, 0, 0, 0.25), 0 4px 8px rgba(0, 0, 0, 0.12);
    --gr-player-inner-shadow: inset 1px 1px 1px rgba(255, 255, 255, 0.07);
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    border-radius: var(--gr-player-radius);
    background: var(--gr-player-bg);
    color: var(--gr-player-text);
    font-family: var(--gr-player-font-family);
    container-type: size;
    isolation: isolate;
    touch-action: manipulation;
    overscroll-behavior-x: none;
}

.gr-player button {
    font: inherit;
}

.gr-player button:focus-visible,
.gr-player [tabindex]:focus-visible {
    outline: 2px solid rgba(233, 242, 255, 0.9);
    outline-offset: 2px;
}

@supports (corner-shape: superellipse(2)) {
    .gr-player {
        --gr-player-radius: var(--gr-player-radius-superellipse);
        --gr-player-radius-small: var(--gr-player-radius-superellipse);
        --gr-player-radius-compact: var(--gr-player-radius-superellipse);
        --gr-player-radius-tiny: var(--gr-player-radius-superellipse);
        --gr-player-speed-track-radius: 12px;
        --gr-player-speed-reset-radius: 11px;
    }

    .gr-player,
    .gr-player__loader,
    .gr-player__button,
    .gr-player__seek-shell,
    .gr-player__seek,
    .gr-player__seek::before,
    .gr-player__seek-hover,
    .gr-player__seek-thumb,
    .gr-player__scene-inner,
    .gr-player__scene-segment,
    .gr-player__scene-menu,
    .gr-player__camera-panel,
    .gr-player__camera-option,
    .gr-player__speed-panel,
    .gr-player__speed-reset,
    .gr-player__speed-track,
    .gr-player__speed-hover,
    .gr-player__speed-thumb,
    .gr-player__error-screen,
    .gr-player__xr-active,
    .gr-player__prompt-panel,
    .gr-player__error {
        corner-shape: superellipse(2);
    }
}

.gr-player__sr {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}

.gr-player__canvas {
    position: absolute;
    inset: 0;
    overflow: hidden;
    background: #000;
}

.gr-player__canvas canvas {
    display: block;
    width: 100%;
    height: 100%;
    background: #000;
    cursor: grab;
}

.gr-player__canvas canvas:active {
    cursor: grabbing;
}

.gr-player__file-input {
    display: none;
}

.gr-player.gr-player--fullscreen {
    position: fixed;
    inset: 0;
    z-index: 2147483647;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    overflow: hidden;
    background: #000;
}

.gr-player.gr-player--fullscreen::backdrop {
    background: #000;
}

.gr-player:fullscreen {
    width: 100%;
    height: 100%;
    min-height: 100%;
    border-radius: 0;
}

.gr-player__loader {
    position: absolute;
    inset: 0;
    z-index: 5;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(13, 17, 21, 0.76);
    transition: opacity 0.25s ease;
    pointer-events: none;
}

/* One spinner for every loading state (initial load, scene switch, rebuffering). */
.gr-player__spinner {
    width: 44px;
    height: 44px;
    border-radius: 999px;
    border: 3px solid rgba(233, 242, 255, 0.18);
    border-top-color: var(--gr-player-accent);
    animation: gr-player-spin 0.8s linear infinite;
}

.gr-player__rebuffer-spinner {
    position: absolute;
    inset: 0;
    z-index: 5;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
}

.gr-player__error-screen,
.gr-player__xr-active {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 72px 20px;
    background: #111316;
}

.gr-player__error-screen {
    z-index: 6;
    pointer-events: none;
}

.gr-player__xr-active {
    z-index: 7;
    pointer-events: auto;
}

.gr-player__state-message {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    max-width: min(420px, 100%);
    color: var(--gr-player-accent);
    text-align: center;
}

.gr-player__state-icon {
    width: 64px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba(233, 242, 255, 0.86);
}

.gr-player__state-message h2,
.gr-player__state-message p {
    margin: 0;
    font-weight: 400;
}

.gr-player__state-message h2 {
    color: var(--gr-player-accent);
    font-size: 24px;
    line-height: 1.2;
}

.gr-player__xr-exit {
    margin-top: 16px;
    min-width: 160px;
}

.gr-player__state-message p {
    max-width: 290px;
    color: rgba(233, 242, 255, 0.7);
    font-size: 14px;
    line-height: 1.25;
}

/* The error screen itself is pointer-events: none; re-enable the reload button. */
.gr-player__state-action {
    margin-top: 12px;
    padding: 8px 18px;
    pointer-events: auto;
}

.gr-player__overlay {
    position: absolute;
    inset: 0;
    z-index: 10;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 16px 16px 8px;
    opacity: 1;
    transition: opacity 0.25s ease;
    pointer-events: none;
}

.gr-player__overlay::before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: -1;
    height: 30vh;
    min-height: 180px;
    background: linear-gradient(
        to bottom,
        rgba(0, 0, 0, 0),
        rgba(0, 0, 0, 0.24) 42%,
        rgba(0, 0, 0, 0.2)
    );
    pointer-events: none;
}

.gr-player__top,
.gr-player__bottom {
    position: relative;
    z-index: 1;
    pointer-events: auto;
}

.gr-player__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
}

.gr-player__top-left,
.gr-player__top-right {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
}

.gr-player__xr-actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    min-width: 0;
}

.gr-player__xr-actions--mobile {
    display: none;
}

.gr-player__camera-control {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    min-width: 0;
}

.gr-player__button--camera[aria-expanded="true"],
.gr-player__button--speed[aria-expanded="true"] {
    color: #fff;
    border-color: rgba(255, 255, 255, 0.15);
    background: rgba(48, 52, 57, 0.96);
}

.gr-player__camera-panel,
.gr-player__speed-panel {
    position: absolute;
    z-index: 40;
    padding: 6px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 4px;
    border: 0.5px solid var(--gr-player-border);
    border-radius: var(--gr-player-radius-small);
    background: var(--gr-player-surface-strong);
    box-shadow: var(--gr-player-inner-shadow), var(--gr-player-shadow);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    animation: gr-player-menu-enter 0.16s cubic-bezier(0.2, 0.8, 0.2, 1) both;
    will-change: opacity, transform;
}

.gr-player__camera-panel {
    top: calc(100% + 8px);
    right: 0;
    width: min(310px, calc(100vw - 32px));
}

.gr-player__camera-title {
    padding: 7px 12px 3px;
    color: rgba(233, 242, 255, 0.42);
    font-size: calc(var(--gr-player-ui-font-size) - 6px);
    font-weight: 600;
    letter-spacing: 0;
    text-transform: uppercase;
}

.gr-player__camera-option {
    position: relative;
    width: 100%;
    min-height: 74px;
    padding: 10px 12px;
    border: 0.5px solid transparent;
    border-radius: var(--gr-player-radius-compact);
    background: transparent;
    box-shadow: none;
    color: var(--gr-player-muted);
    text-align: left;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
    cursor: pointer;
}

.gr-player__camera-option:hover {
    background: rgba(233, 242, 255, 0.08);
    color: var(--gr-player-text);
}

.gr-player__camera-option.is-active {
    border-color: rgba(255, 255, 255, 0.16);
    background: rgba(255, 255, 255, 0.07);
    color: #fff;
}

.gr-player__camera-label {
    font-size: calc(var(--gr-player-ui-font-size) - 3px);
    line-height: 1.2;
}

.gr-player__camera-hint {
    color: rgba(233, 242, 255, 0.38);
    font-size: calc(var(--gr-player-ui-font-size) - 6px);
    line-height: 1.45;
    white-space: pre-line;
}

.gr-player__camera-option.is-active .gr-player__camera-hint {
    color: rgba(233, 242, 255, 0.58);
}

.gr-player__speed {
    position: relative;
    display: flex;
    flex: none;
}

.gr-player__button--speed {
    min-width: 66px;
    padding: 0 12px;
    font-size: calc(var(--gr-player-ui-font-size) - 2px);
    font-variant-numeric: tabular-nums;
}

.gr-player__button--speed.is-modified {
    color: #fff;
    border-color: rgba(233, 242, 255, 0.22);
}

.gr-player__speed-panel {
    bottom: calc(100% + 8px);
    right: 0;
    width: min(256px, calc(100cqw - 32px));
    padding: 12px 14px 11px;
    gap: 9px;
    overflow: visible;
    border-color: rgba(255, 255, 255, 0.09);
}

.gr-player__speed-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 24px;
}

.gr-player__speed-title {
    color: rgba(233, 242, 255, 0.54);
    font-size: 12px;
    line-height: 1;
    white-space: nowrap;
}

.gr-player__speed-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: none;
}

.gr-player__speed-value {
    color: #f4f8ff;
    font-size: 13px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    line-height: 1;
}

.gr-player__speed-reset {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 24px;
    padding: 0 9px;
    border: 0.5px solid rgba(255, 255, 255, 0.1);
    border-radius: var(--gr-player-speed-reset-radius);
    background: rgba(233, 242, 255, 0.07);
    background-clip: padding-box;
    box-shadow: inset 1px 1px 1px rgba(255, 255, 255, 0.06);
    color: var(--gr-player-text);
    font-size: 11.5px;
    line-height: 1;
    cursor: pointer;
    transition:
        background 0.14s,
        color 0.14s,
        border-color 0.14s,
        opacity 0.14s;
}

.gr-player__speed-reset:hover:not(:disabled) {
    background: rgba(233, 242, 255, 0.14);
    border-color: rgba(255, 255, 255, 0.18);
    color: #fff;
}

.gr-player__speed-reset:active:not(:disabled) {
    background: rgba(0, 0, 0, 0.18);
}

.gr-player__speed-reset:disabled {
    opacity: 0.34;
    cursor: default;
}

.gr-player__speed-control {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.gr-player__speed-track {
    position: relative;
    width: 100%;
    height: 26px;
    overflow: hidden;
    border: 0.5px solid rgba(255, 255, 255, 0.08);
    border-radius: var(--gr-player-speed-track-radius);
    background:
        linear-gradient(rgba(233, 242, 255, 0.08), rgba(233, 242, 255, 0.08)), rgba(0, 0, 0, 0.34);
    background-clip: padding-box;
    box-shadow: inset 1px 1px 1px rgba(255, 255, 255, 0.06);
    cursor: pointer;
    touch-action: none;
    isolation: isolate;
}

.gr-player__speed-fill {
    position: absolute;
    inset: 0 auto 0 0;
    z-index: 1;
    background: rgba(233, 242, 255, 0.28);
    pointer-events: none;
}

.gr-player__speed-hover {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 2;
    opacity: 0;
    background: rgba(233, 242, 255, 0.13);
    border-right: 1px solid rgba(233, 242, 255, 0.3);
    pointer-events: none;
    transition: opacity 0.12s ease;
}

.gr-player__speed-track:hover .gr-player__speed-hover,
.gr-player__speed-track:focus-visible .gr-player__speed-hover {
    opacity: 1;
}

.gr-player__speed-divider {
    position: absolute;
    top: 4px;
    bottom: 4px;
    z-index: 2;
    width: 1px;
    background: rgba(233, 242, 255, 0.24);
    transform: translateX(-50%);
    pointer-events: none;
    transition:
        background 0.12s,
        top 0.12s,
        bottom 0.12s;
}

.gr-player__speed-divider.is-snapped {
    top: 2px;
    bottom: 2px;
    background: rgba(233, 242, 255, 0.72);
}

.gr-player__speed-thumb {
    position: absolute;
    top: 0;
    bottom: 0;
    z-index: 4;
    width: 5px;
    border-radius: var(--gr-player-radius-small);
    background: var(--gr-player-accent);
    transform: translateX(-50%);
    box-shadow: 0 1px 6px rgba(0, 0, 0, 0.48);
    pointer-events: none;
    transition: box-shadow 0.12s;
}

.gr-player__speed-track.is-snapped .gr-player__speed-thumb {
    box-shadow:
        0 0 10px rgba(233, 242, 255, 0.65),
        0 1px 5px rgba(0, 0, 0, 0.5);
}

.gr-player__speed-scale {
    position: relative;
    height: 14px;
    font-size: 11px;
    line-height: 14px;
    font-variant-numeric: tabular-nums;
}

.gr-player__speed-mark {
    position: absolute;
    top: 0;
    transform: translateX(-50%);
    border: 0;
    background: transparent;
    color: rgba(233, 242, 255, 0.46);
    font: inherit;
    padding: 0 2px;
    cursor: pointer;
    white-space: nowrap;
    transition: color 0.12s;
}

.gr-player__speed-mark.is-edge-right {
    left: 100%;
    transform: translateX(-100%);
}

.gr-player__speed-mark:hover {
    color: #fff;
}

.gr-player__speed-mark.is-active {
    color: #fff;
    font-weight: 500;
}

.gr-player__bottom {
    width: 100%;
}

.gr-player__controls {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    width: 100%;
}

.gr-player__button,
.gr-player__scene-nav,
.gr-player__scene-main,
.gr-player__scene-item {
    min-height: var(--gr-player-control-size);
    border: 0.5px solid var(--gr-player-border);
    border-radius: var(--gr-player-radius-small);
    background: var(--gr-player-surface);
    box-shadow: var(--gr-player-inner-shadow);
    color: var(--gr-player-text);
    transition:
        background 0.15s,
        color 0.15s,
        border-color 0.15s,
        opacity 0.15s,
        box-shadow 0.15s,
        filter 0.15s;
}

.gr-player__button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 0 14px;
    font-size: var(--gr-player-ui-font-size);
    white-space: nowrap;
    cursor: pointer;
}

.gr-player__button:hover,
.gr-player__scene-nav:hover:not(:disabled),
.gr-player__scene-main:hover:not(:disabled),
.gr-player__scene-item:hover:not(:disabled) {
    background: rgba(48, 52, 57, 0.96);
    color: #fff;
    border-color: rgba(255, 255, 255, 0.15);
}

.gr-player__button--secondary:active,
.gr-player__button--icon:active {
    background: rgba(0, 0, 0, 0.1);
}

.gr-player__button[aria-disabled="true"] {
    opacity: 0.42;
    cursor: not-allowed;
    pointer-events: none;
}

.gr-player__seek-shell[aria-disabled="true"] {
    opacity: 0.42;
    pointer-events: none;
}

.gr-player__scene[aria-disabled="true"] {
    opacity: 0.42;
    pointer-events: none;
}

.gr-player__button--icon {
    width: var(--gr-player-control-size);
    min-width: var(--gr-player-control-size);
    padding: 0;
}

.gr-player__button--primary {
    position: relative;
    overflow: hidden;
    background: var(--gr-player-surface-light);
    color: var(--gr-player-accent-ink);
    border-color: rgba(255, 255, 255, 0.66);
    box-shadow: var(--gr-player-inner-shadow), var(--gr-player-shadow);
}

.gr-player__button--primary::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(ellipse 69% 100% at 50% 0%, #f8fbff 0%, #edf3fa 100%);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.15s;
}

.gr-player__button--primary:hover {
    background: var(--gr-player-surface-light);
    color: #111820;
}

.gr-player__button--primary:hover::before {
    opacity: 1;
}

.gr-player__button--primary:active {
    filter: brightness(0.9);
}

.gr-player__button--primary > * {
    position: relative;
    z-index: 1;
}

.gr-player__button--play {
    width: 72px;
    min-width: 72px;
    border-radius: var(--gr-player-radius-compact);
    border-color: rgba(255, 255, 255, 0.5);
    box-shadow:
        inset 1px 1px 1px #fff,
        0 2px 8px rgba(30, 47, 72, 0.06);
}

.gr-player__button--xr {
    height: var(--gr-player-control-size);
    min-width: 0;
    padding: 0 16px;
    gap: 8px;
    border-radius: var(--gr-player-radius-compact);
}

.gr-player__icon {
    display: block;
    width: 24px;
    height: 24px;
    fill: currentColor;
    pointer-events: none;
}

.gr-player__state-icon .gr-player__icon {
    width: 64px;
    height: 64px;
}

.gr-player__seek-group {
    flex: 1;
    min-width: 80px;
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.gr-player__seek-shell {
    flex: none;
    width: 100%;
    height: var(--gr-player-control-size);
    min-height: var(--gr-player-control-size);
    display: flex;
    align-items: center;
    overflow: hidden;
    border: 0.5px solid var(--gr-player-border);
    border-radius: var(--gr-player-radius-small);
    background: rgba(0, 0, 0, 0.3);
    box-shadow: var(--gr-player-inner-shadow);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
}

.gr-player__seek {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: inherit;
    cursor: pointer;
    touch-action: none;
    isolation: isolate;
}

.gr-player__seek::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: rgba(233, 242, 255, 0.08);
    pointer-events: none;
}

.gr-player__seek-fill {
    position: absolute;
    inset: 0 auto 0 0;
    z-index: 1;
    width: 0;
    background: rgba(233, 242, 255, 0.28);
    pointer-events: none;
}

.gr-player__seek-hover {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 2;
    width: 0;
    opacity: 0;
    background: rgba(233, 242, 255, 0.16);
    border-right: 1px solid rgba(233, 242, 255, 0.32);
    pointer-events: none;
    transition: opacity 0.12s ease;
}

.gr-player__seek:hover .gr-player__seek-hover,
.gr-player__seek:focus-visible .gr-player__seek-hover {
    opacity: 1;
}

.gr-player__seek-thumb {
    position: absolute;
    top: 0;
    bottom: 0;
    z-index: 3;
    width: 8px;
    left: 0;
    transform: translateX(-50%);
    border-radius: var(--gr-player-radius-small);
    background: var(--gr-player-accent);
    box-shadow: 0 1px 5px rgba(0, 0, 0, 0.4);
    pointer-events: none;
}

.gr-player__time {
    display: var(--gr-player-time-display);
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 0 3px;
    font-size: 11.5px;
    line-height: 14px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    text-shadow:
        0 1px 5px rgba(0, 0, 0, 0.85),
        0 0 2px rgba(0, 0, 0, 0.9);
    pointer-events: none;
}

.gr-player__time-current {
    color: rgba(244, 248, 255, 0.92);
    font-weight: 500;
}

.gr-player__time-total {
    color: rgba(233, 242, 255, 0.56);
}

.gr-player__scene {
    position: relative;
    flex: 0 1 280px;
    min-width: 190px;
    height: var(--gr-player-control-size);
    --gr-player-scene-divider: rgba(0, 0, 0, 0.1);
}

.gr-player--scenes-single .gr-player__scene {
    display: none;
}

.gr-player__scene--stepper .gr-player__scene-main {
    justify-content: center;
    cursor: default;
}

.gr-player__scene--stepper .gr-player__scene-main:hover {
    background: transparent;
}

.gr-player__scene-inner {
    height: 100%;
    min-width: 0;
    display: flex;
    align-items: stretch;
    overflow: hidden;
    border: 0.5px solid var(--gr-player-border);
    border-radius: var(--gr-player-radius-small);
    background: var(--gr-player-surface);
    box-shadow: var(--gr-player-inner-shadow);
}

.gr-player__scene-nav,
.gr-player__scene-main,
.gr-player__scene-item {
    position: relative;
    overflow: hidden;
}

.gr-player__scene-nav::after,
.gr-player__scene-main::after,
.gr-player__scene-item::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    background: rgba(0, 0, 0, 0.1);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.12s ease;
}

.gr-player__scene-nav:active:not(:disabled)::after,
.gr-player__scene-main:active:not(:disabled)::after,
.gr-player__scene-item:active:not(:disabled)::after {
    opacity: 1;
    transition-duration: 0.06s;
}

.gr-player__scene-nav,
.gr-player__scene-main {
    border: 0;
    border-radius: 0;
    box-shadow: none;
    background: transparent;
    cursor: pointer;
}

.gr-player__scene-nav {
    width: var(--gr-player-control-size);
    min-width: var(--gr-player-control-size);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--gr-player-accent);
}

.gr-player__scene-nav:disabled {
    color: rgba(233, 242, 255, 0.1);
    cursor: not-allowed;
}

.gr-player__scene-nav:disabled:hover,
.gr-player__scene-main:disabled:hover {
    background: transparent;
}

.gr-player__scene-main {
    flex: 1;
    min-width: 0;
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    text-align: left;
}

.gr-player__scene-main:disabled {
    cursor: default;
}

.gr-player__scene-inner > .gr-player__scene-nav:not(:first-child)::before,
.gr-player__scene-main:not(:first-child)::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    z-index: 2;
    width: 1px;
    background: var(--gr-player-scene-divider);
    pointer-events: none;
}

.gr-player__scene-main > .gr-player__icon {
    flex: 0 0 24px;
    width: 24px;
    color: rgba(233, 242, 255, 0.7);
}

.gr-player__scene-main-copy {
    min-width: 0;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.gr-player__scene-copy {
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
}

.gr-player__scene-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--gr-player-text);
    font-size: var(--gr-player-ui-font-size);
    line-height: 17px;
}

.gr-player__scene-count {
    color: var(--gr-player-muted);
    font-size: var(--gr-player-ui-font-size);
    white-space: nowrap;
}

.gr-player__scene-segments {
    display: flex;
    gap: 3px;
    width: 100%;
    height: 3px;
}

.gr-player__scene-segment {
    flex: 1;
    min-width: 3px;
    border-radius: var(--gr-player-radius-tiny);
    background: rgba(233, 242, 255, 0.16);
}

.gr-player__scene-segment.is-active {
    background: rgba(233, 242, 255, 0.8);
}

/* Local file surfaced as a scene: filename + file glyph in the stepper. */
.gr-player__scene-count--local {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    color: var(--gr-player-text);
}

.gr-player__scene-count--local .gr-player__icon {
    width: 16px;
    height: 16px;
    flex: none;
    fill: var(--gr-player-accent);
}

.gr-player__scene-count--local .gr-player__scene-label {
    min-width: 0;
}

/* A scene the branching route has not reached yet. */
.gr-player__scene-segment--blank {
    background: rgba(233, 242, 255, 0.07);
}

.gr-player__scene-segment--local:not(.is-active) {
    background: rgba(233, 242, 255, 0.42);
}

.gr-player__scene-menu {
    position: absolute;
    left: 0;
    bottom: calc(100% + 8px);
    z-index: 30;
    width: calc(100% - 4px);
    max-height: calc(100cqh - 120px);
    overflow: hidden auto;
    scrollbar-width: thin;
    scrollbar-color: rgba(233, 242, 255, 0.24) transparent;
    display: flex;
    flex-direction: column;
    border: 0.5px solid var(--gr-player-border);
    border-radius: var(--gr-player-radius-small);
    background: var(--gr-player-surface-strong);
    box-shadow: var(--gr-player-inner-shadow), var(--gr-player-shadow);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    animation: gr-player-menu-enter 0.16s cubic-bezier(0.2, 0.8, 0.2, 1) both;
    will-change: opacity, transform;
}

.gr-player__scene-item {
    width: 100%;
    height: 43px;
    min-height: 43px;
    padding: 0 12px;
    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    color: var(--gr-player-muted);
    text-align: left;
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
}

.gr-player__scene-item:hover:not(:disabled) {
    background: rgba(233, 242, 255, 0.1);
}

.gr-player__scene-item:disabled {
    cursor: default;
}

.gr-player__scene-item + .gr-player__scene-item::before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    z-index: 2;
    height: 1px;
    background: linear-gradient(
        to bottom,
        rgba(0, 0, 0, 0.8) 0 50%,
        rgba(233, 242, 255, 0.16) 50% 100%
    );
    pointer-events: none;
}

.gr-player__scene-item span {
    min-width: 12px;
    color: rgba(233, 242, 255, 0.24);
}

.gr-player__scene-item span .gr-player__icon {
    display: block;
    width: 15px;
    height: 15px;
    fill: var(--gr-player-accent);
}

.gr-player__scene-item strong {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: rgba(233, 242, 255, 0.7);
    font-weight: 400;
}

.gr-player__scene-item:disabled span,
.gr-player__scene-item:disabled strong {
    color: rgba(233, 242, 255, 0.3);
}

/* A fork's answer, beside its question. */
.gr-player__scene-item small {
    flex: none;
    max-width: 45%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: rgba(233, 242, 255, 0.6);
    font-size: calc(var(--gr-player-ui-font-size) - 2px);
}

.gr-player__scene-item.is-active span,
.gr-player__scene-item.is-active strong,
.gr-player__scene-item:hover:not(:disabled) span,
.gr-player__scene-item:hover:not(:disabled) strong {
    color: var(--gr-player-accent);
}

/* --- Scene selector: tabs mode --- */

.gr-player__scene-tabs-scroll {
    display: flex;
    width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
}

.gr-player__scene-tabs-scroll::-webkit-scrollbar {
    display: none;
}

.gr-player__scene-tab {
    position: relative;
    overflow: hidden;
    flex: 1 0 64px;
    min-width: 64px;
    min-height: var(--gr-player-control-size);
    border: 0;
    border-radius: 0;
    box-shadow: none;
    background: transparent;
    color: var(--gr-player-muted);
    cursor: pointer;
    font: inherit;
    font-size: var(--gr-player-ui-font-size);
}

.gr-player__scene-tab + .gr-player__scene-tab::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    z-index: 2;
    width: 1px;
    background: var(--gr-player-scene-divider);
    pointer-events: none;
}

.gr-player__scene-tab::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    background: rgba(0, 0, 0, 0.1);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.12s ease;
}

.gr-player__scene-tab:active::after {
    opacity: 1;
    transition-duration: 0.06s;
}

.gr-player__scene-tab:hover {
    background: rgba(48, 52, 57, 0.96);
}

.gr-player__scene-tab.is-active {
    color: #fff;
    background: rgba(255, 255, 255, 0.06);
}

.gr-player__scene-tab--local {
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.gr-player__scene-tab--local .gr-player__icon {
    width: 16px;
    height: 16px;
}

/* --- Scenario prompt --- */

.gr-player__prompt {
    position: absolute;
    inset: 0;
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: rgba(13, 17, 21, 0.56);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    animation: gr-player-fade-in 0.2s ease both;
}

.gr-player__prompt-panel {
    position: relative;
    width: min(432px, 100%);
    max-height: 100%;
    overflow: hidden auto;
    display: flex;
    flex-direction: column;
    gap: 8px;
    border: 0.5px solid var(--gr-player-border);
    border-radius: var(--gr-player-radius-compact);
    background: var(--gr-player-surface);
    box-shadow: var(--gr-player-inner-shadow);
    animation: gr-player-menu-enter 0.16s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.gr-player__prompt-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    padding: 12px 16px;
}

.gr-player__prompt-title {
    min-width: 0;
    margin: 0;
    color: var(--gr-player-accent);
    font-size: 18px;
    font-weight: 400;
    line-height: normal;
    overflow-wrap: anywhere;
}

/* The icon is 24px; the padding grows the hit area without moving it. */
.gr-player__prompt-close {
    flex: none;
    margin: -10px;
    padding: 10px;
    border: 0;
    border-radius: var(--gr-player-radius-compact);
    background: transparent;
    cursor: pointer;
}

.gr-player__prompt-close:hover {
    background: rgba(233, 242, 255, 0.08);
}

.gr-player__prompt-close img {
    display: block;
}

.gr-player__prompt-options {
    position: relative;
    display: flex;
    flex-direction: column;
}

/* Rides the top edge of the first option. */
.gr-player__prompt-countdown {
    position: absolute;
    top: -0.5px;
    left: -0.5px;
    z-index: 1;
    height: 4px;
    background: rgba(233, 242, 255, 0.3);
    transition: width 1s linear;
}

.gr-player__prompt-option {
    width: 100%;
    min-height: 52px;
    padding: 12px 16px;
    border: 0;
    border-top: 0.5px solid rgba(233, 242, 255, 0.1);
    border-bottom: 0.5px solid transparent;
    background: transparent;
    color: rgba(233, 242, 255, 0.8);
    font-size: 16px;
    line-height: normal;
    text-align: center;
    overflow-wrap: anywhere;
    cursor: pointer;
    transition:
        background 0.15s,
        border-color 0.15s;
}

.gr-player__prompt-option:hover,
.gr-player__prompt-option.is-selected {
    border-color: rgba(233, 242, 255, 0.1);
    background: rgba(233, 242, 255, 0.1);
}

.gr-player__error {
    display: flex;
    align-items: center;
    gap: 10px;
    width: fit-content;
    max-width: min(420px, 100%);
    margin: 0 auto 10px;
    padding: 10px 14px;
    border-radius: var(--gr-player-radius-small);
    border: 1px solid rgba(248, 113, 113, 0.25);
    background: rgba(127, 29, 29, 0.82);
    color: rgba(255, 255, 255, 0.9);
    font-size: 12px;
    line-height: 1.5;
    box-shadow: var(--gr-player-shadow);
}

.gr-player__error-text {
    color: rgba(255, 255, 255, 0.72);
}

@container (width < 720px) {
    .gr-player__overlay {
        --gr-player-control-size: 44px;
        --gr-player-ui-font-size: 14px;
        padding: 12px 12px 6px;
    }

    .gr-player__controls {
        gap: 7px;
    }

    .gr-player__error {
        width: 100%;
        max-width: 100%;
        box-sizing: border-box;
    }

    .gr-player__button--play {
        width: 56px;
        min-width: 56px;
    }

    .gr-player__scene {
        flex-basis: 210px;
        min-width: 150px;
    }
}

@container (height < 480px) {
    .gr-player__overlay {
        --gr-player-control-size: 44px;
        --gr-player-ui-font-size: 14px;
        padding: 12px 12px 6px;
    }

    .gr-player__controls {
        gap: 7px;
    }

    .gr-player__button--play {
        width: 56px;
        min-width: 56px;
    }

    .gr-player__scene {
        flex-basis: 210px;
        min-width: 150px;
    }
}

@container (width <= 640px) and (aspect-ratio < 1 / 1) {
    .gr-player__overlay {
        --gr-player-control-size: 48px;
        --gr-player-ui-font-size: 14px;
        --gr-player-mobile-bottom: calc(env(safe-area-inset-bottom, 0px) + 10px);
        --gr-player-mobile-time-height: 17px;
        --gr-player-mobile-controls-height: calc(
            var(--gr-player-control-size) *
            2 +
            8px +
            var(--gr-player-mobile-time-height)
        );
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: var(--gr-player-mobile-top) var(--gr-player-mobile-right)
            var(--gr-player-mobile-bottom) var(--gr-player-mobile-left);
    }

    .gr-player__overlay::before {
        height: 42vh;
        min-height: 260px;
        background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0),
            rgba(0, 0, 0, 0.34) 40%,
            rgba(0, 0, 0, 0.56)
        );
    }

    .gr-player__top {
        position: static;
        inset: auto;
        flex: 0 0 auto;
        width: 100%;
        height: auto;
        padding: 0;
        display: flex;
        flex-direction: row;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
        pointer-events: none;
    }

    .gr-player__top-left {
        flex: 0 0 auto;
        width: auto;
        justify-content: flex-start;
    }

    .gr-player__top-right {
        flex: 1 1 auto;
        width: auto;
        min-width: 0;
        flex-direction: row;
        align-items: stretch;
        justify-content: flex-end;
        gap: 8px;
    }

    .gr-player__top button {
        pointer-events: auto;
    }

    .gr-player__camera-control {
        flex: 0 0 auto;
        width: auto;
    }

    .gr-player__button--camera {
        margin-left: auto;
    }

    .gr-player__camera-panel {
        width: min(
            320px,
            calc(100vw - var(--gr-player-mobile-left) - var(--gr-player-mobile-right))
        );
    }

    .gr-player__xr-actions--desktop {
        display: none;
    }

    .gr-player__xr-actions--mobile {
        display: flex;
    }

    .gr-player__xr-actions {
        flex: 1 1 auto;
        width: 100%;
        min-width: 0;
        max-width: 100%;
    }

    .gr-player__button--xr {
        flex: 1;
        width: 100%;
        padding: 0 14px;
    }

    /* No stepper: line 2 collapses, so reset sits above the single control row. */
    .gr-player--scenes-single .gr-player__overlay {
        --gr-player-mobile-controls-height: calc(
            var(--gr-player-control-size) +
            var(--gr-player-mobile-time-height)
        );
    }

    .gr-player__reset {
        position: absolute;
        right: var(--gr-player-mobile-right);
        bottom: calc(
            var(--gr-player-mobile-bottom) +
            var(--gr-player-mobile-controls-height) +
            8px
        );
        margin: 0;
        pointer-events: auto;
    }

    .gr-player__fullscreen {
        display: none;
    }

    .gr-player--fullscreen .gr-player__fullscreen {
        display: inline-flex;
    }

    .gr-player__bottom {
        position: relative;
        inset: auto;
        flex: 0 0 auto;
        width: 100%;
        min-width: 0;
        padding: 0;
        margin-top: auto;
    }

    .gr-player__controls {
        flex-wrap: wrap;
        gap: 8px;
        width: 100%;
        min-width: 0;
        max-width: 100%;
        overflow: visible;
    }

    .gr-player__controls .gr-player__button {
        height: 48px;
        min-height: 48px;
    }

    /* Line 2: stepper on its own full-width row. */
    .gr-player__scene {
        order: 1;
        flex: 1 1 100%;
        width: 100%;
        min-width: 0;
        max-width: none;
        overflow: visible;
    }

    /* Line 3: play, seek bar, mute share one row. */
    .gr-player__button--play {
        order: 2;
        flex: 0 0 72px;
    }

    .gr-player__seek-group {
        order: 3;
        flex: 1 1 0;
        width: auto;
        min-width: 0;
        max-width: none;
        gap: 3px;
    }

    .gr-player__mute {
        order: 4;
        flex: 0 0 var(--gr-player-control-size);
    }

    .gr-player__speed {
        order: 5;
    }

    .gr-player__seek-thumb {
        width: 4px;
    }

    .gr-player__time {
        padding: 0 2px;
        font-size: 11px;
    }

    .gr-player__scene-inner,
    .gr-player__scene-main,
    .gr-player__scene-main-copy {
        min-width: 0;
        max-width: 100%;
    }

    .gr-player__scene-nav {
        width: 40px;
        min-width: 40px;
    }

    .gr-player__scene-menu {
        width: calc(100% - 4px);
    }
}

@media (prefers-reduced-motion: reduce) {
    .gr-player__spinner,
    .gr-player__scene-menu,
    .gr-player__camera-panel,
    .gr-player__speed-panel,
    .gr-player__prompt,
    .gr-player__prompt-panel {
        animation: none;
    }

    .gr-player__prompt-countdown,
    .gr-player__prompt-option,
    .gr-player__speed-reset,
    .gr-player__speed-hover,
    .gr-player__speed-divider,
    .gr-player__speed-thumb,
    .gr-player__speed-mark {
        transition: none;
    }

    .gr-player__button,
    .gr-player__scene-nav,
    .gr-player__scene-main,
    .gr-player__scene-item,
    .gr-player__scene-tab,
    .gr-player__scene-nav::after,
    .gr-player__scene-main::after,
    .gr-player__scene-item::after,
    .gr-player__scene-tab::after {
        transition: none;
    }
}

@keyframes gr-player-spin {
    to {
        transform: rotate(360deg);
    }
}

@keyframes gr-player-fade-in {
    from {
        opacity: 0;
    }
}

@keyframes gr-player-menu-enter {
    from {
        opacity: 0;
        transform: translateY(4px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
`;var ba="gracia-player-default-styles",ii=va.replace('url("./assets/GolosText-Regular.woff2")',`url("${xa}")`);function zr(t){if(typeof document>"u")return;let e=typeof ShadowRoot<"u"&&t instanceof ShadowRoot?t:t?.head??document.head;if(e.querySelector(`#${ba}`))return;let r=document.createElement("style");r.id=ba,r.textContent=ii,e.appendChild(r)}function Z(...t){let e=[];for(let r of t)if(r){if(typeof r=="string"){e.push(r);continue}for(let[n,i]of Object.entries(r))i&&e.push(n)}return e.join(" ")}function ae(t){return t.label??t.displayName??t.id??t.url??"Untitled"}function si(t){return!Number.isFinite(t)||t<0?"0:00":`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`}function De(t){return t instanceof Error?t:new Error(String(t))}function _a(t,e){return{event:(r,n)=>t?.event?.(r,n),error:(r,n)=>{t?.error?.(r,n),e?.(r,n)}}}import{jsx as wa,jsxs as td}from"react/jsx-runtime";var le=({variant:t="primary",className:e,type:r="button",children:n,...i})=>{let s=Array.isArray(t)?t:[t];return wa("button",{type:r,className:Z("gr-player__button",...s.map(o=>`gr-player__button--${o}`),e),...i,children:n})},ze=({variant:t="icon",srLabel:e,children:r,...n})=>td(le,{variant:t,...n,children:[r,e&&wa("span",{className:"gr-player__sr",children:e})]});import{jsx as Ht,jsxs as rd}from"react/jsx-runtime";var ct=({icon:t,title:e,body:r,detail:n,action:i,className:s,role:o,ariaLive:a})=>Ht("div",{className:s,role:o,"aria-live":a,children:rd("div",{className:"gr-player__state-message",children:[Ht("div",{className:"gr-player__state-icon",children:t}),Ht("h2",{children:e}),Ht("p",{children:r}),n&&Ht("span",{className:"gr-player__sr",children:n}),i]})});import{jsx as Sa}from"react/jsx-runtime";var oi=({message:t})=>Sa("div",{className:"gr-player__error",role:"alert",children:Sa("span",{className:"gr-player__error-text",children:t})});import{jsx as Ma}from"react/jsx-runtime";var ai=({title:t,body:e,detail:r,action:n})=>Ma(ct,{icon:Ma(Zo,{}),title:t,body:e,detail:r,action:n,className:"gr-player__error-screen",role:"alert",ariaLive:"assertive"});import{jsx as Ea}from"react/jsx-runtime";var li=()=>Ea("div",{className:"gr-player__loader",role:"status","aria-live":"polite",children:Ea("div",{className:"gr-player__spinner"})});import{forwardRef as Kf,useImperativeHandle as Qf,useRef as Jl}from"react";import{createContext as nd,useContext as id}from"react";var Ta=nd(null),ci=Ta.Provider,H=()=>{let t=id(Ta);if(!t)throw new Error("usePlayerContext must be used within a PlayerProvider");return t};var Br=(t,e,r)=>Math.min(Math.max(t,e),r),sd=t=>t<=0?0:t>=1?1:t,Pa=75,Ra=64,Ca=8;var od=new Float64Array(3),Yt=t=>typeof t=="number"&&Number.isFinite(t),ad=t=>!!t&&Yt(t.x)&&Yt(t.y)&&Yt(t.z),ui=t=>Br(Math.abs(t??90),1,360)*Math.PI/360,La=t=>t>=Math.PI-1e-6,Aa=(t,e)=>Array.from({length:65},(r,n)=>{let i=-e+n/64*2*e;return[Math.sin(i)*t,Math.cos(i)*t]});function Xr(t,e){if(La(ui(t.angleDeg)))return 0;let r=Math.min(e[0],e[2]),n=Br(t.tiltDeg??0,-75,75)*Math.PI/180;return Br(2*e[1]*Math.tan(n),-.9*r,.9*r)}function ka(t){switch(t?.type){case"box":case"sphere":return!0;case"sector":return(t.angleDeg==null||Yt(t.angleDeg))&&(t.tiltDeg==null||Yt(t.tiltDeg));case"polygon":return!!Oa(t);default:return!1}}function Vr(t,e){let r=[e[0],e[1],e[2]];switch(t.type){case"sphere":return vd(r);case"sector":return Xr(t,r)?yd(t,r):gd(t,r);case"polygon":return xd(t,r);default:return md(r)}}function ld(t,e){let r=Math.abs(t[0])-e[0],n=Math.abs(t[2])-e[2];return Math.hypot(Math.max(r,0),Math.max(n,0))+Math.min(Math.max(r,n),0)}function cd(t,e){let r=Math.hypot(t[0]/e[0],t[1]/e[1],t[2]/e[2]);if(r===0)return-Math.min(e[0],e[1],e[2]);let n=Math.hypot(t[0]/(e[0]*e[0]),t[1]/(e[1]*e[1]),t[2]/(e[2]*e[2]));return r*(r-1)/n}function hd(t,e,r){let n=Math.abs(e)-r;return Math.min(Math.max(t,n),0)+Math.hypot(Math.max(t,0),Math.max(n,0))}function hi(t){let e=t.length/2,r=0;for(let n=0;n<e;n++){let i=(n+1)%e*2;r+=t[n*2]*t[i+1]-t[i]*t[n*2+1]}return r/2}var Be=(t,e,r,n,i,s)=>(r-t)*(s-e)-(n-e)*(i-t);function ht(t,e,r,n,i,s){let o=i-r,a=s-n,l=sd(((t-r)*o+(e-n)*a)/(o*o+a*a));return Math.hypot(t-r-o*l,e-n-a*l)}function pd(t,e,r){let n=t.length/2,i=e*2,s=(e+1)%n*2,o=r*2,a=(r+1)%n*2,l=Be(t[o],t[o+1],t[a],t[a+1],t[i],t[i+1]),h=Be(t[o],t[o+1],t[a],t[a+1],t[s],t[s+1]),c=Be(t[i],t[i+1],t[s],t[s+1],t[o],t[o+1]),p=Be(t[i],t[i+1],t[s],t[s+1],t[a],t[a+1]);return l*h<0&&c*p<0?0:Math.min(ht(t[i],t[i+1],t[o],t[o+1],t[a],t[a+1]),ht(t[s],t[s+1],t[o],t[o+1],t[a],t[a+1]),ht(t[o],t[o+1],t[i],t[i+1],t[s],t[s+1]),ht(t[a],t[a+1],t[i],t[i+1],t[s],t[s+1]))}function ud(t){let e=t.length/2;for(let r=0;r<e;r++){let n=(r+e-1)%e*2,i=r*2,s=(r+1)%e*2;if(Math.hypot(t[s]-t[i],t[s+1]-t[i+1])<.001||ht(t[s],t[s+1],t[n],t[n+1],t[i],t[i+1])<.001||ht(t[n],t[n+1],t[i],t[i+1],t[s],t[s+1])<.001)return!1}for(let r=0;r<e;r++)for(let n=r+2;n<e;n++)if(!(r===0&&n===e-1)&&pd(t,r,n)<.001)return!1;return!0}function dd(t,e,r,n){for(let i=0;i<e.length;i++)t[i]=e[i]+(r[i]-e[i])*n;return t}function Oa(t){let{layers:e}=t;if(!Array.isArray(e)||e.length<2||e.length>8)return null;let r=Array.isArray(e[0])?e[0].length:0;if(r<3||r>64||!e.every(a=>Array.isArray(a)&&a.length===r&&a.every(ad)))return null;let n=e.map(a=>Float64Array.from(a.flatMap(l=>[l.x,l.y,l.z])));for(let a=1;a<n.length;a++)for(let l=0;l<r;l++)if(n[a][l*3+1]-n[a-1][l*3+1]<.001)return null;let i=n.map(Gr),s=Math.sign(hi(i[0])),o=new Float64Array(r*2);for(let a=0;a<i.length-1;a++)for(let l=a?1:0;l<=8;l++){dd(o,i[a],i[a+1],l/8);let h=hi(o);if(Math.abs(h)<1e-6||Math.sign(h)!==s||!ud(o))return null}return s>0?n:n.map(fd)}function Gr(t){let e=t.length/3,r=new Float64Array(e*2);for(let n=0;n<e;n++)r[n*2]=t[n*3],r[n*2+1]=t[n*3+2];return r}function fd(t){let e=t.length/3,r=new Float64Array(t.length);for(let n=0;n<e;n++)r.set(t.subarray((e-1-n)*3,(e-n)*3),n*3);return r}function pi(t){let e=t.length/2,r=Math.sign(hi(t))||1,n=Array.from({length:e},(l,h)=>h),i=[],s=l=>t[l*2],o=l=>t[l*2+1],a=(l,h,c)=>{if(Be(s(l),o(l),s(h),o(h),s(c),o(c))*r<=1e-6*1e-6)return!1;for(let p of n){if(p===l||p===h||p===c)continue;let d=Be(s(l),o(l),s(h),o(h),s(p),o(p))*r,u=Be(s(h),o(h),s(c),o(c),s(p),o(p))*r,g=Be(s(c),o(c),s(l),o(l),s(p),o(p))*r;if(d>=0&&u>=0&&g>=0)return!1}return!0};for(;n.length>3;){let l=n.length,h=!1;for(let c=0;c<l;c++){let p=n[(c+l-1)%l],d=n[c],u=n[(c+1)%l];if(a(p,d,u)){i.push(p,d,u),n.splice(c,1),h=!0;break}}if(!h)break}return n.length===3&&i.push(n[0],n[1],n[2]),i}function md(t){let e=new Float32Array([-t[0],-t[2],t[0],-t[2],t[0],t[2],-t[0],t[2]]);return Ia(r=>ld(r,t),e,[0,1,2,3],t[1])}function gd(t,e){let r=Math.min(e[0],e[2]),n=ui(t.angleDeg),i=La(n),s=Math.sin(n),o=Math.cos(n),a=h=>{let c=Math.hypot(h[0],h[2])-r;if(i)return c;let p=Math.abs(h[0]),d=Br(p*s+h[2]*o,0,r),u=Math.hypot(p-s*d,h[2]-o*d);return Math.max(c,u*Math.sign(o*p-s*h[2]))},l=i?gi(r,r):Float32Array.from([0,0,...Aa(r,n).flat()]);return Ia(a,l,i?[]:[0,1,65],e[1])}function yd(t,e){let r=e[1],n=Math.min(e[0],e[2]),i=ui(t.angleDeg),s=Xr(t,e),o=Aa(n,i),a=(h,c)=>{let p=-r+2*r*h,d=s*h,u=[0,p,d],g=([f,m],y)=>u.push(f*y,p,d+(m-d)*y);for(let f=1;f<c;f++)g(o[0],f/c);for(let[f,m]of o)u.push(f,p,m);for(let f=c-1;f>0;f--)g(o[64],f/c);return Float64Array.from(u)},l=[a(0,1),a(1,1)];return Na([a(0,16),a(1,16)],l,()=>mi(l,[0,1,65]))}function xd(t,e){let r=Oa(t).map(n=>n.map((i,s)=>i*2*e[s%3]));return Na(r,[r[0],r[r.length-1]],()=>mi(r))}function Ia(t,e,r,n){let i=[Ur(e,-n),Ur(e,n)];return di(s=>hd(t(s),s[1],n),i,()=>fi(i,i,!0),()=>mi(i,r))}function Na(t,e,r){let n=bd(t,e);return di(i=>_d(i,n),e.map(i=>Float32Array.from(i)),()=>fi(t,e,!0),r)}function vd(t){return di(e=>cd(e,t),[Ur(gi(t[0],t[2]),-t[1])],()=>Md(t),()=>Ed(t))}function di(t,e,r,n){let i=null,s=null;return{signedDistance:t,outlines:e,get mesh(){return i??=r()},get lines(){return s??=n()}}}function bd(t,[e,r]){let n=t[0].length/3,i=(h,c)=>h.subarray(c*3,c*3+3),s=[],o=(h,c,p)=>s.push(...h,...c,...p);for(let h=0;h<t.length-1;h++)for(let c=0;c<n;c++){let p=(c+1)%n;o(i(t[h],c),i(t[h+1],c),i(t[h+1],p)),o(i(t[h],c),i(t[h+1],p),i(t[h],p))}let a=pi(Gr(r));for(let h=0;h<a.length;h+=3)o(i(r,a[h]),i(r,a[h+2]),i(r,a[h+1]));let l=pi(Gr(e));for(let h=0;h<l.length;h+=3)o(i(e,l[h]),i(e,l[h+1]),i(e,l[h+2]));return Float64Array.from(s)}function _d(t,e){let r=0,n=Number.POSITIVE_INFINITY;for(let i=0;i<e.length;i+=9)r+=Sd(t,e,i),n=Math.min(n,wd(t,e,i,od));return Math.abs(r)>2*Math.PI?-n:n}function Ye(t,e,r,n,i){for(let s=0;s<3;s++)t[s]=e[r+s]+(e[r+3+s]-e[r+s])*n+(e[r+6+s]-e[r+s])*i}function wd(t,e,r,n){let i=e[r+3]-e[r],s=e[r+4]-e[r+1],o=e[r+5]-e[r+2],a=e[r+6]-e[r],l=e[r+7]-e[r+1],h=e[r+8]-e[r+2],c=i*(t[0]-e[r])+s*(t[1]-e[r+1])+o*(t[2]-e[r+2]),p=a*(t[0]-e[r])+l*(t[1]-e[r+1])+h*(t[2]-e[r+2]),d=i*(t[0]-e[r+3])+s*(t[1]-e[r+4])+o*(t[2]-e[r+5]),u=a*(t[0]-e[r+3])+l*(t[1]-e[r+4])+h*(t[2]-e[r+5]),g=i*(t[0]-e[r+6])+s*(t[1]-e[r+7])+o*(t[2]-e[r+8]),f=a*(t[0]-e[r+6])+l*(t[1]-e[r+7])+h*(t[2]-e[r+8]),m=d*f-g*u,y=g*p-c*f,v=c*u-d*p;if(c<=0&&p<=0)Ye(n,e,r,0,0);else if(d>=0&&u<=d)Ye(n,e,r,1,0);else if(v<=0&&c>=0&&d<=0)Ye(n,e,r,c/(c-d),0);else if(f>=0&&g<=f)Ye(n,e,r,0,1);else if(y<=0&&p>=0&&f<=0)Ye(n,e,r,0,p/(p-f));else if(m<=0&&u-d>=0&&g-f>=0){let _=(u-d)/(u-d+(g-f));Ye(n,e,r,1-_,_)}else{let _=1/(m+y+v);Ye(n,e,r,y*_,v*_)}return Math.hypot(t[0]-n[0],t[1]-n[1],t[2]-n[2])}function Sd(t,e,r){let n=e[r]-t[0],i=e[r+1]-t[1],s=e[r+2]-t[2],o=e[r+3]-t[0],a=e[r+4]-t[1],l=e[r+5]-t[2],h=e[r+6]-t[0],c=e[r+7]-t[1],p=e[r+8]-t[2],d=Math.sqrt(n*n+i*i+s*s),u=Math.sqrt(o*o+a*a+l*l),g=Math.sqrt(h*h+c*c+p*p),f=n*(a*p-l*c)-i*(o*p-l*h)+s*(o*c-a*h),m=n*o+i*a+s*l,y=o*h+a*c+l*p,v=h*n+c*i+p*s;return 2*Math.atan2(f,d*u*g+m*g+y*d+v*u)}function fi(t,e,r){let n=t[0].length/3,i=[],s=[],o=[],a=Number.POSITIVE_INFINITY;for(let f of t)for(let m=1;m<f.length;m+=3)a=Math.min(a,f[m]);let l=(f,m)=>{let y=m*3,v=(m+1)%n*3;return Math.hypot(f[v]-f[y],f[v+1]-f[y+1],f[v+2]-f[y+2])},h=f=>{let m=0;for(let y=0;y<n;y++)m+=l(f,y);return m},c=t.reduce((f,m)=>h(m)>h(f)?m:f),p=new Float64Array(n*2),d=[0];for(let f=0;f<n;f++){let m=f*3,y=(f+1)%n*3,v=0,_=0,b=0;for(let C of t)v+=C[y]-C[m],_+=C[y+2]-C[m+2],b=Math.max(b,l(C,f));let x=Math.hypot(v,_);x>1e-6&&(p[f*2]=v/x,p[f*2+1]=_/x);let M=(c[y]-c[m])*p[f*2]+(c[y+2]-c[m+2])*p[f*2+1];d.push(d[f]+(r?M:b))}let u=(f,m,y,v,_)=>{let b=m%n*3,x=y*3,M=r?d[y]+(f[b]-c[x])*p[y*2]+(f[b+2]-c[x+2])*p[y*2+1]:d[y+v];i.push(f[b],f[b+1],f[b+2]),s.push(M*_,f[b+1]-a,_)};for(let f=0;f<t.length-1;f++)for(let m=0;m<n;m++){let y=i.length/3,v=r?1:l(t[f],m),_=r?1:l(t[f+1],m);u(t[f],m,m,0,v),u(t[f],m+1,m,1,v),u(t[f+1],m+1,m,1,_),u(t[f+1],m,m,0,_),o.push(y,y+1,y+2,y,y+2,y+3)}let g=o.length;for(let f of[...e].reverse()){let m=i.length/3;for(let y=0;y<f.length;y+=3)i.push(f[y],f[y+1],f[y+2]),s.push(0,f[y+1]-a,1);for(let y of pi(Gr(f)))o.push(m+y)}return{positions:new Float32Array(i),grid:new Float32Array(s),indices:new Uint32Array(o),capStart:g}}function Ur(t,e){let r=t.length/2,n=new Float32Array(r*3);for(let i=0;i<r;i++)n.set([t[i*2],e,t[i*2+1]],i*3);return n}function mi(t,e=Array.from({length:t[0].length/3},(r,n)=>n)){let r=t[0].length/3,n=[],i=(s,o)=>n.push(s[o*3],s[o*3+1],s[o*3+2]);for(let s of t)for(let o=0;o<r;o++)i(s,o),i(s,(o+1)%r);for(let s=0;s<t.length-1;s++)for(let o of e)i(t[s],o),i(t[s+1],o);return new Float32Array(n)}function gi(t,e){let r=new Float32Array(128);for(let n=0;n<64;n++){let i=n/64*2*Math.PI;r[n*2]=Math.sin(i)*t,r[n*2+1]=Math.cos(i)*e}return r}function Md(t){let e=[];for(let r=0;r<=24;r++){let n=-Math.PI/2+r/24*Math.PI,i=Math.cos(n);e.push(Ur(gi(t[0]*i,t[2]*i),t[1]*Math.sin(n)))}return fi(e,[],!1)}function Ed(t){let e=[],r=n=>{for(let i=0;i<64;i++)e.push(...n(i/64*2*Math.PI),...n((i+1)/64*2*Math.PI))};return r(n=>[Math.cos(n)*t[0],Math.sin(n)*t[1],0]),r(n=>[Math.cos(n)*t[0],0,Math.sin(n)*t[2]]),r(n=>[0,Math.cos(n)*t[1],Math.sin(n)*t[2]]),new Float32Array(e)}var za=.75,Ba=.35,Ga=.9,Td=.1,Pd=.15,Fa=3,Rd=.5,yi=[1,.72,.05],Wr=Float32Array.of(1,.08,.04,.9),Cd=.001,xi=new Float32Array(0),Ld=.25,Ad=1e-5,Me=Nt.create(),Ua=(t,e,r)=>{if(e===r)return t>=r?1:0;let n=(t-e)/(r-e);return n<=0?0:n>=1?1:n},kd=(t,e,r)=>Math.abs(t[0]-e[0])<=r&&Math.abs(t[1]-e[1])<=r&&Math.abs(t[2]-e[2])<=r;function Od(t,e,r,n){E.set(e,t[12],t[13],t[14]);let i=Math.hypot(t[0],t[1],t[2]),s=Math.hypot(t[4],t[5],t[6]),o=Math.hypot(t[8],t[9],t[10]);I.determinant(t)<0&&(i=-i),E.set(n,i,s,o);let a=i?1/i:0,l=s?1/s:0,h=o?1/o:0;Me[0]=t[0]*a,Me[1]=t[1]*a,Me[2]=t[2]*a,Me[3]=t[4]*l,Me[4]=t[5]*l,Me[5]=t[6]*l,Me[6]=t[8]*h,Me[7]=t[9]*h,Me[8]=t[10]*h,U.normalize(r,U.fromMat3(r,Me))}var $e={ramp:[[za,...yi,.12],[0,...Wr]],reach:Number.POSITIVE_INFINITY,dark:{from:Ba,to:0,max:Ga}},$t={ramp:[[za,...yi,.7],[.2,...yi,.9],[-.3,...Wr]],reach:4.5,dark:{from:.3,to:-.5,max:Ga}},qr=t=>typeof t=="number"&&Number.isFinite(t),vi=t=>!!t&&qr(t.x)&&qr(t.y)&&qr(t.z),Id=t=>vi(t)&&qr(t.w);function _i(t){return!t||typeof t!="object"||!ka(t)||!vi(t.position)||!Id(t.rotation)||!vi(t.scale)?!1:t.scale.x>0&&t.scale.y>0&&t.scale.z>0}var wi=(t,e,r)=>{let n=Ua(r,t,e);return n*n*(3-2*n)};function Nd(t,e=$e.ramp,r=new Float32Array(4)){if(t>=e[0][0])return r.fill(0);let n=1;for(;n<e.length-1&&t<e[n][0];)n++;let i=e[n-1],s=e[n],o=wi(i[0],s[0],t);for(let a=0;a<4;a++)r[a]=i[a+1]+(s[a+1]-i[a+1])*o;return r}var Fd=t=>wi(Ba,0,t),Dd=(t,{dark:e}=$e)=>e.max*wi(e.from,e.to,t),zd=t=>1-Ua(t,Fa,Fa+Rd);function Bd(t,e,r){r.set(t);let n=Wr[3]*zd(e);return n>t[3]&&(r.set(Wr),r[3]=n),r}function Da(t,e,r){if(e[3]>0){t[3]===0&&(t.set(e),t[3]=0);for(let n=0;n<4;n++)t[n]+=(e[n]-t[n])*r}else t[3]-=t[3]*r;t[3]<Cd&&(t[3]=0)}var pt=(t,e,r,n)=>(t[e]=r[n],t[e+1]=r[n+1],t[e+2]=r[n+2],e+3),bi=class{#e;#n=null;#t=E.create();#r=E.create();#i=E.create();#s=U.create();#o=xi;#c=xi;#l=E.create();#a=I.create();#h=E.create();#p=U.create();#f=U.create();#d=E.create();#u=1;#m=E.create();#g=I.create();constructor(e){this.#e=e,E.set(this.#r,e.position.x,e.position.y,e.position.z),E.set(this.#i,e.scale.x,e.scale.y,e.scale.z),U.set(this.#s,e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.w),U.normalize(this.#s,this.#s),this.setRoomMatrix(null)}setRoomMatrix(e){return I.fromRotationTranslationScale(this.#a,this.#s,this.#r,this.#i),e&&I.multiply(this.#a,e,this.#a),Od(this.#a,this.#h,this.#p,this.#d),U.invert(this.#f,this.#p),this.#u=this.#d[0]<0?-1:1,E.set(this.#d,Math.abs(this.#d[0])*.5,Math.abs(this.#d[1])*.5,Math.abs(this.#d[2])*.5),E.set(this.#m,this.#u,1,1),I.fromRotationTranslationScale(this.#g,this.#p,this.#h,this.#m),(!this.#n||!kd(this.#t,this.#d,Ad))&&this.#b(),this}signedDistance(e){return this.#n.signedDistance(this.#_(e))}get mesh(){return this.#n.mesh}get meshMatrix(){return this.#g}outlineRibbon(e,r=!1){let n=e*.5,i=this.#o,s=this.#c,o=0,a=0;for(let l of this.#n.outlines){let h=l.length/3;for(let c=0;c<h;c++)this.#y(l,c,h,n,(o+c)*6);for(let c=0;c<h;c++){let p=(o+c)*6,d=(o+(c+1)%h)*6;a=pt(s,a,i,p),a=pt(s,a,i,d),a=pt(s,a,i,d+3),a=pt(s,a,i,p),a=pt(s,a,i,d+3),a=pt(s,a,i,p+3)}if(o+=h,r)break}return s.subarray(0,a)}#b(){E.copy(this.#t,this.#d),this.#n=Vr(this.#e,this.#d);let e=this.#n.outlines.reduce((r,n)=>r+n.length/3,0);this.#o=new Float32Array(e*6),this.#c=new Float32Array(e*18)}#y(e,r,n,i,s){let o=(r+n-1)%n*3,a=(r+1)%n*3,l=e[r*3],h=e[r*3+1],c=e[r*3+2],p=l-e[o],d=c-e[o+2],u=e[a]-l,g=e[a+2]-c,f=Math.hypot(p,d),m=Math.hypot(u,g),y=d/f+g/m,v=-p/f-u/m,_=Math.hypot(y,v),b=i/(_*Math.max(_/2,Ld));this.#v(s,l+y*b,h,c+v*b),this.#v(s+3,l-y*b,h,c-v*b)}#_(e){return E.sub(this.#l,e,this.#h),E.transformQuat(this.#l,this.#l,this.#f),this.#l[0]*=this.#u,this.#l}#v(e,r,n,i){E.set(this.#l,r*this.#u,n,i),E.transformQuat(this.#l,this.#l,this.#p),E.add(this.#l,this.#l,this.#h),this.#o.set(this.#l,e)}},ut=class{#e=null;#n=$e;#t=0;#r=new Float32Array(4);#i=new Float32Array(4);#s=0;#o=0;#c=new Float32Array(4);#l=new Float32Array(4);#a=!1;#h=null;#p=!1;#f=E.create();get active(){return!!this.#e}get darkness(){return this.#t}get outline(){return this.#r}get surface(){return this.#i}get aboveSplats(){return this.#s}get reach(){return this.#n.reach}get outside(){return this.#o}get mesh(){return this.#e?.mesh??null}get meshMatrix(){return this.#e?.meshMatrix??null}setBounds(e){return this.#e=_i(e)?new bi(e):null,this.#d()}setRoomMatrix(e){return this.#e?.setRoomMatrix(e),this}setHidden(e){return this.#p=e,this.#d()}queueIntro(){return this.#a=!0,this}reset(e=this.#n){return this.#n=e,this.#a=!1,this.#d()}update(e,r){if(!this.#e||this.#p)return this.#d();this.#a?(this.#a=!1,this.#h=0):this.#h!==null&&(this.#h+=r),E.set(this.#f,e.x??e[0]??0,e.y??e[1]??0,e.z??e[2]??0);let n=-this.#e.signedDistance(this.#f),i=Nd(n,this.#n.ramp,this.#c),s=this.#h===null?i:Bd(i,this.#h,this.#l),o=1-Math.exp(-r/Pd);Da(this.#r,s,o),Da(this.#i,i,o),this.#s+=(Fd(n)-this.#s)*o,this.#o+=((n<0?1:0)-this.#o)*o;let a=Dd(n,this.#n);return this.#t+=(a-this.#t)*(1-Math.exp(-r/Td)),this}ribbon(e){let r=this.#i[3]===0;return this.#e?.outlineRibbon(e,r)??xi}#d(){return this.#t=0,this.#r.fill(0),this.#i.fill(0),this.#s=0,this.#o=0,this.#h=null,this}};var dt=class{#e;#n=null;#t;#r;#i;constructor(e,{linear:r=!1}={}){this.#e=e,this.#i=r,this.#t=new e.PerspectiveCamera(50,1,.01,1e4),this.#t.matrixAutoUpdate=!1,this.#r=new e.WebGLRenderTarget(1,1)}get renderer(){return this.#n}init(e){if(!e||this.#n?.getContext()===e)return this.#n;this.#n?.dispose();let r=new this.#e.WebGLRenderer({context:e,canvas:e.canvas});return r.autoClear=!1,this.#i?(r.outputColorSpace=this.#e.LinearSRGBColorSpace,r.setClearColor(0,0)):(r.setRenderTarget(this.#r),r.setRenderTarget(null)),this.#n=r,r}renderEye(e,r,n,i,s,o,a,l,{scissor:h=!1,clearDepth:c=!1}={}){let p=this.#n;if(!p)return;let d=this.#t;d.projectionMatrix.fromArray(i.projectionMatrix),d.projectionMatrixInverse.copy(d.projectionMatrix).invert(),d.matrix.fromArray(i.transform.matrix),d.matrixWorld.copy(d.matrix),d.matrixWorldInverse.fromArray(i.transform.inverse.matrix),p.resetState(),p.setRenderTargetFramebuffer(this.#r,n),p.setRenderTarget(this.#r),p.setViewport(s,o,a,l),h&&(p.setScissor(s,o,a,l),p.setScissorTest(!0)),c&&p.clearDepth(),p.render(e,d),p.resetState(),r.bindFramebuffer(r.FRAMEBUFFER,n)}renderDirect(e,r,n){let i=this.#n;if(!i)return;let s=this.#t;s.projectionMatrix.fromArray(r),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.matrixWorld.fromArray(n),i.render(e,s)}dispose(){this.#n?.dispose(),this.#n=null,this.#r.dispose()}};var Gd=`
struct Draw { mvp: mat4x4f, color: vec4f }
@group(0) @binding(0) var<uniform> draw: Draw;
struct Out { @builtin(position) pos: vec4f, @location(0) color: vec4f }

@vertex fn vs_plain(@location(0) p: vec3f) -> Out {
    return Out(draw.mvp * vec4f(p, 1.0), draw.color);
}
@vertex fn vs_color(@location(0) p: vec3f, @location(1) c: vec4f) -> Out {
    return Out(draw.mvp * vec4f(p, 1.0), draw.color * c);
}
@fragment fn fs(in: Out) -> @location(0) vec4f { return in.color; }`,Ud={color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}},Ge=256,Xa=20,Xd=t=>t.isMesh?"triangle-list":t.isLineSegments?"line-list":t.isLine?"line-strip":null,ft=class{#e;#n;#t;#r;#i=new Map;#s=new Map;#o=null;#c=null;#l=null;#a=0;#h=null;#p;#f;constructor(e,r,n){this.#e=r,this.#n=n,this.#p=new e.Matrix4,this.#f=new e.Matrix4,this.#t=r.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{hasDynamicOffset:!0,minBindingSize:Xa*4}}]}),this.#r=r.createShaderModule({code:Gd})}renderPass(e,r,n,i,s,o=0){(o===0||!this.#h)&&(this.#h=this.#d(s));let a=this.#h;if(!a.length)return;this.#b(a.length*Math.max(2,o+1));let l=this.#c,h=o*a.length;this.#p.fromArray(n),this.#p.multiply(this.#f.fromArray(r.transform.inverse.matrix));let c=i.viewport;e.setViewport(c.x,c.y,c.width,c.height,0,1),a.forEach((p,d)=>{let u=h+d;l.set(this.#f.multiplyMatrices(this.#p,p.object.matrixWorld).elements,u*(Ge/4)),l.set(p.color,u*(Ge/4)+16),e.setPipeline(p.pipeline),e.setBindGroup(0,this.#l,[u*Ge]),e.setVertexBuffer(0,p.geo.position),p.geo.color&&e.setVertexBuffer(1,p.geo.color),p.geo.index?(e.setIndexBuffer(p.geo.index,p.geo.indexFormat),e.drawIndexed(p.geo.count)):e.draw(p.geo.count)}),this.#e.queue.writeBuffer(this.#o,h*Ge,l,h*(Ge/4),a.length*(Ge/4))}dispose(){for(let e of this.#s.values())e.position.destroy(),e.color?.destroy(),e.index?.destroy();this.#s.clear(),this.#o?.destroy(),this.#o=this.#c=this.#l=this.#h=null,this.#a=0,this.#i.clear()}#d(e){e.updateMatrixWorld();let r=[];return e.traverseVisible(n=>{let i=n.material,s=Xd(n);if(!s||!i||Array.isArray(i)||i.visible===!1)return;let o=this.#u(n.geometry,!!i.vertexColors);if(!o)return;let a=i.color??{r:1,g:1,b:1};r.push({object:n,geo:o,pipeline:this.#g(s,o),transparent:!!i.transparent,order:n.renderOrder??0,color:[a.r,a.g,a.b,i.transparent?i.opacity:1]})}),r.sort((n,i)=>Number(n.transparent)-Number(i.transparent)||n.order-i.order)}#u(e,r){let n=e?.attributes?.position;if(!n||n.isInterleavedBufferAttribute)return null;let i=r?e.attributes.color:null,s=this.#s.get(e),o=`${n.version}/${i?.version??-1}/${e.index?.version??-1}`,a=Math.min(e.index?e.index.count:n.count,e.drawRange?.count??1/0);return s&&s.version===o?(s.count=a,s):(s={version:o,position:this.#m(s?.position??null,n.array,GPUBufferUsage.VERTEX),color:i?this.#m(s?.color??null,i.array,GPUBufferUsage.VERTEX):(s?.color?.destroy(),null),colorFormat:i?i.itemSize===4?"float32x4":"float32x3":null,index:e.index?this.#m(s?.index??null,e.index.array,GPUBufferUsage.INDEX):(s?.index?.destroy(),null),indexFormat:e.index?.array instanceof Uint32Array?"uint32":"uint16",count:a},this.#s.set(e,s),s)}#m(e,r,n){let i=Math.max(Math.ceil(r.byteLength/4)*4,4),s=e&&e.size>=i?e:(e?.destroy(),this.#e.createBuffer({size:i,usage:n|GPUBufferUsage.COPY_DST}));if(r.byteLength)if((r.byteLength&3)===0)this.#e.queue.writeBuffer(s,0,r.buffer,r.byteOffset,r.byteLength);else{let o=new Uint8Array(i);o.set(new Uint8Array(r.buffer,r.byteOffset,r.byteLength)),this.#e.queue.writeBuffer(s,0,o)}return s}#g(e,r){let n=e==="line-strip"&&r.index?r.indexFormat:void 0,i=`${e}/${r.colorFormat}/${n}`,s=this.#i.get(i);if(s)return s;let o=[{arrayStride:12,attributes:[{shaderLocation:0,offset:0,format:"float32x3"}]}];return r.colorFormat&&o.push({arrayStride:r.colorFormat==="float32x4"?16:12,attributes:[{shaderLocation:1,offset:0,format:r.colorFormat}]}),s=this.#e.createRenderPipeline({layout:this.#e.createPipelineLayout({bindGroupLayouts:[this.#t]}),vertex:{module:this.#r,entryPoint:r.colorFormat?"vs_color":"vs_plain",buffers:o},fragment:{module:this.#r,entryPoint:"fs",targets:[{format:this.#n,blend:Ud}]},primitive:{topology:e,cullMode:"none",stripIndexFormat:n}}),this.#i.set(i,s),s}#b(e){e<=this.#a||(this.#a=Math.max(e,this.#a*2,32),this.#o?.destroy(),this.#c=new Float32Array(Ge/4*this.#a),this.#o=this.#e.createBuffer({size:this.#a*Ge,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.#l=this.#e.createBindGroup({layout:this.#t,entries:[{binding:0,resource:{buffer:this.#o,size:Xa*4}}]}))}};var Vd=.01,Si=.002,Va=.25,qd=.005,Wd=.3,Hd=.4,Yd=.7,$d=.3,jd=.8,Mi=2,Zd="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;background:none!important",Kd=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,Qd=`
uniform float uOpacity;
void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uOpacity); }`,Wa=`
varying vec3 vWorld;
vec4 project() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    return projectionMatrix * viewMatrix * world;
}`,qa=`${Wa}
attribute vec3 grid;
varying vec3 vGrid;
void main() {
    vGrid = grid;
    gl_Position = project();
}`,Jd=`${Wa}
void main() { gl_Position = project(); }`,Ha=`
uniform float uReachInv;
uniform sampler2D uSplats;
uniform vec2 uScreen;
uniform float uMask;
varying vec3 vWorld;
float shown() {
    float near = 1.0 - smoothstep(0.5, 1.0, distance(vWorld, cameraPosition) * uReachInv);
    return near * (1.0 - uMask * texture2D(uSplats, gl_FragCoord.xy / uScreen).a);
}`,e1=`${Ha}
uniform vec3 uColor;
uniform float uOpacity;
void main() { gl_FragColor = vec4(uColor, uOpacity * shown()); }`,Ya=`${Ha}
uniform vec3 uColor;
uniform float uOpacity;
varying vec3 vGrid;
vec4 muted(float alpha) {
    float grey = dot(uColor, vec3(0.2126, 0.7152, 0.0722));
    return vec4(mix(uColor, vec3(grey), ${$d.toFixed(3)}), uOpacity * alpha * ${jd.toFixed(3)} * shown());
}`,t1=`${Ya}
void main() {
    vec2 cells = vec2(vGrid.x / max(vGrid.z, 1e-5), vGrid.y) / ${Va.toFixed(3)};
    vec2 cellsPerPixel = fwidth(cells);
    vec2 toLine = abs(fract(cells + 0.5) - 0.5);
    float halfLine = ${(.5*qd/Va).toFixed(4)};
    vec2 onLine = 1.0 - smoothstep(vec2(halfLine), halfLine + cellsPerPixel, toLine);
    float moire = 1.0 - smoothstep(0.2, 0.5, max(cellsPerPixel.x, cellsPerPixel.y));
    float lines = max(onLine.x, onLine.y) * moire * ${Yd.toFixed(3)};
    gl_FragColor = muted(max(lines, ${Wd.toFixed(3)}));
}`,r1=`${Ya}
void main() {
    gl_FragColor = muted(${Hd.toFixed(3)});
}`,mt=class{#e;#n=new ut;#t;#r;#i;#s;#o;#c;#l;#a=null;#h;#p;#f;#d=[0,0];#u=1;#m=null;#g;#b;#y;#_=null;#v=!1;#P=!0;#w=!1;constructor(e){this.#e=e,this.#t=new dt(e,{linear:!0}),this.#p=new e.Texture,this.#p.generateMipmaps=!1,this.#p.minFilter=this.#p.magFilter=e.LinearFilter,this.#f=new e.DataTexture(new Uint8Array(4),1,1),this.#f.needsUpdate=!0,this.#h={uReachInv:{value:0},uSplats:{value:this.#f},uScreen:{value:new e.Vector2(1,1)},uMask:{value:1}};let r=(l,h,c,p=e.DoubleSide)=>new e.ShaderMaterial({uniforms:l,vertexShader:h,fragmentShader:c,transparent:!0,depthTest:!1,depthWrite:!1,side:p}),n=(l,h,c)=>{let p=new e.Mesh(l,h);return p.frustumCulled=!1,p.visible=!1,p.renderOrder=c,p},i={value:new e.Color},s=l=>{let h={uOpacity:{value:0},uColor:i,...this.#h},c=n(new e.BufferGeometry,[r(h,qa,t1),r(h,qa,r1)],l);return c.matrixAutoUpdate=!1,c},o=new e.BufferGeometry;o.setAttribute("position",new e.BufferAttribute(new Float32Array(0),3)),this.#i=n(new e.PlaneGeometry(2,2),r({uOpacity:{value:0}},Kd,Qd,e.FrontSide),10),this.#o=s(11),this.#s=n(o,r({uColor:{value:new e.Color},uOpacity:{value:0},...this.#h},Jd,e1),12),this.#l=s(0),this.#r=new e.Scene().add(this.#i,this.#o,this.#s),this.#c=new e.Scene().add(this.#l);let a=l=>new e.MeshBasicMaterial({color:0,transparent:!0,depthTest:!1,depthWrite:!1,side:l});this.#b=n(new e.BoxGeometry(Mi,Mi,Mi),a(e.BackSide),10),this.#y=n(o,a(e.DoubleSide),12),this.#g=new e.Scene().add(this.#b,this.#y),this.#n.reset($t)}get boundary(){return this.#n}get visible(){return this.#P}setVisible(e){this.#P=!!e,this.#n.setHidden(!this.#P),this.sync(this.#n)}setBounds(e){this.#n.setBounds(e),this.sync(this.#n)}onSource(e){this.setBounds(e?.bounds??null)}onScreenFrame({dt:e,canvas:r,pose:n,projection:i,player:s,splatsMask:o}){this.#w||!s.isReady||(this.#n.setRoomMatrix(null).update([n[12],n[13],n[14]],e),this.sync(this.#n),this.renderOver(r,{matrixWorld:n,projectionMatrix:i},o))}onXRStart({xr:e,gpu:r}){this.#w=!0,this.#m?.remove(),this.#n.reset($e).queueIntro(),this.init(e.gl,r)}onXRFrame({dt:e,pose:r,roomMatrix:n,player:i}){i.isReady&&(this.#n.setRoomMatrix(n).update(r.transform.position,e),this.sync(this.#n))}onXRDraw(e){if(e.pass==="view")this.renderView(e.renderPass,e.view,e.projection,e.sub,e.eye);else if(e.pass==="beforeEye"){let{gl:r,framebuffer:n,view:i,viewport:s}=e;this.renderUnderlay(r,n,i,s.x,s.y,s.width,s.height)}else if(e.pass==="eye"){let{gl:r,framebuffer:n,view:i,viewport:s}=e;this.renderEye(r,n,i,s.x,s.y,s.width,s.height)}}onXREnd(){this.#w=!1,this.#R(),this.#n.reset($t),this.sync(this.#n)}init(e,r=null){if(r){this.#_?.dispose(),this.#_=new ft(this.#e,r.device,r.format);return}this.#t.init(e)}sync(e){this.#E(this.#i,e.darkness),this.#u=1-e.outside,this.#h.uReachInv.value=this.#u/e.reach;let r=e.outline;this.#E(this.#s,r[3]),this.#s.visible&&(this.#C(this.#s,r),this.#T(e.ribbon(Vd))),this.#S(e),this.#M(this.#b,this.#i),this.#M(this.#y,this.#s),this.#v=this.#i.visible||this.#s.visible||this.#o.visible||this.#l.visible,this.#v||this.#m?.remove()}renderUnderlay(e,r,n,i,s,o,a){this.#l.visible&&(this.#h.uSplats.value=this.#f,this.#t.renderEye(this.#c,e,r,n,i,s,o,a))}renderEye(e,r,n,i,s,o,a){this.#v&&(this.#h.uSplats.value=this.#f,this.#t.renderEye(this.#r,e,r,n,i,s,o,a))}renderView(e,r,n,i,s){!this.#_||!this.#v||(s===0&&this.#b.position.copy(r.transform.position),this.#_.renderPass(e,r,n,i,this.#g,s))}renderOver(e,r,n){if(!this.#v)return;let i=this.#m??=i1(),s=i.getContext("webgl2");if(!s)return;i.previousSibling!==e&&e.after(i);let o=this.#t.init(s),{width:a,height:l}=e;(i.width!==a||i.height!==l)&&o.setSize(a,l,!1),this.#h.uScreen.value.set(a,l);let h=this.#u>Si?n?.():null;this.#h.uSplats.value=h?this.#x(h):this.#f,this.#h.uMask.value=this.#u,o.clear(),this.#t.renderDirect(this.#c,r.projectionMatrix,r.matrixWorld),this.#t.renderDirect(this.#r,r.projectionMatrix,r.matrixWorld)}dispose(){this.#R(),this.#m?.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),this.#m=null;for(let e of[this.#i,this.#s,this.#o,this.#l]){e.geometry.dispose();for(let r of[e.material].flat())r.dispose()}this.#p.dispose(),this.#f.dispose(),this.#v=!1}#R(){this.#t.dispose(),this.#_?.dispose(),this.#_=null,this.#m?.remove()}#x(e){let[r,n]=this.#d;return(e.width!==r||e.height!==n)&&(this.#p.dispose(),this.#d=[e.width,e.height]),this.#p.image=e,this.#p.needsUpdate=!0,this.#p}#S(e){let r=e.surface,n=r[3]>Si?e.mesh:null,i=n?r[3]:0;if(this.#E(this.#o,i*e.aboveSplats),this.#E(this.#l,i*(1-e.aboveSplats)),!!n){if(this.#C(this.#o,r),n!==this.#a){this.#a=n;let s=n1(this.#e,n);for(let o of[this.#o,this.#l])o.geometry.dispose(),o.geometry=s}this.#o.matrix.fromArray(e.meshMatrix),this.#l.matrix.fromArray(e.meshMatrix)}}#E(e,r){e.visible=r>Si,Ei(e).uOpacity.value=r}#M(e,r){let{uOpacity:n,uColor:i}=Ei(r);e.visible=r.visible,e.material.opacity=n.value,i&&e.material.color.copy(i.value)}#C(e,[r,n,i]){Ei(e).uColor.value.setRGB(r,n,i,this.#e.LinearSRGBColorSpace)}#T(e){let r=this.#s.geometry,n=r.getAttribute("position");if(n.array.length<e.length)r.dispose(),r.setAttribute("position",new this.#e.BufferAttribute(e.slice(),3));else{if(r.drawRange.count===e.length/3&&e.every((i,s)=>n.array[s]===i))return;n.array.set(e),n.needsUpdate=!0}r.setDrawRange(0,e.length/3)}};function Ei(t){return[t.material].flat()[0].uniforms}function n1(t,e){let r=new t.BufferGeometry;return r.setAttribute("position",new t.BufferAttribute(e.positions,3)),r.setAttribute("grid",new t.BufferAttribute(e.grid,3)),r.setIndex(new t.BufferAttribute(e.indices,1)),r.addGroup(0,e.capStart,0),r.addGroup(e.capStart,e.indices.length-e.capStart,1),r}function i1(){let t=document.createElement("canvas");return t.style.cssText=Zd,t.getContext("webgl2",{depth:!1}),t}import{signal as k}from"@preact/signals-core";import{Container as X,Fullscreen as b1,Image as _1,Svg as j,Text as re}from"@react-three/uikit";import{forwardHtmlEvents as s1}from"@pmndrs/pointer-events";import{createRoot as o1}from"@react-three/fiber";var Hr=class{#e;#n;#t;#r;#i;#s;#o=null;#c=null;#l;#a;#h=null;#p=null;#f=null;#d=!1;#u=!1;#m=!1;#g=!1;#b=!1;#y=!1;constructor(e,{pixelWidth:r,pixelHeight:n,cursorFactory:i,react:s=!1}){this.#i=e,this.#s=i,this.#d=s,this.#e=r*2,this.#n=n*2,this.#t=document.createElement("canvas"),this.#t.width=this.#e,this.#t.height=this.#n,this.#r=new e.WebGLRenderer({canvas:this.#t,alpha:!0,antialias:!0,premultipliedAlpha:!1}),this.#r.setClearColor(0,0),this.#r.setSize(this.#e,this.#n,!1),this.#l=new e.Scene,this.#a=new e.OrthographicCamera(0,r,n,0,.1,10),this.#a.position.z=5}get canvas(){return this.#t}get scene(){return this.#l}get pixelWidth(){return this.#e/2}get pixelHeight(){return this.#n/2}get internalWidth(){return this.#e}get internalHeight(){return this.#n}get pointer(){return this.#o}get ptrPressed(){return this.#m}get reactPending(){return this.#d}set linear(e){this.#u=e,this.#r.outputColorSpace=e?this.#i.LinearSRGBColorSpace:this.#i.SRGBColorSpace}async mountReact(e,r=null){if(this.#y)return;let n=o1(this.#t);if(this.#h=n,await n.configure({frameloop:"never",orthographic:!0,size:{width:this.#e/2,height:this.#n/2},dpr:2,gl:this.#r,linear:this.#u,events:()=>({enabled:!1,priority:0,handlers:{}}),onCreated:()=>r?.()}),this.#y){n.unmount();return}if(this.#p=n.render(e),r){let i=this.#p.getState(),s=i.invalidate;i.set({invalidate:(o=1)=>(r(),s(o))})}this.#l=this.#p.getState().scene,this.#f=s1(this.#t,()=>this.#p.getState().camera,this.#l,{batchEvents:!1}),this.#d=!1}patchCanvasForXR(){let e=this.pixelWidth,r=this.pixelHeight;this.#t.getBoundingClientRect=()=>({x:0,y:0,left:0,top:0,right:e,bottom:r,width:e,height:r,toJSON(){}});let n=new Set;this.#t.setPointerCapture=i=>n.add(i),this.#t.releasePointerCapture=i=>n.delete(i),this.#t.hasPointerCapture=i=>n.has(i)}setPointer(e,r,n,i=!1){if(!this.#o){if(!this.#l)return;this.#o={x:e,y:r,pressed:n};let l=this.#s(this.#i);l.position.z=.06,this.#l.add(l),this.#c={mesh:l,sx:e,sy:this.pixelHeight-r}}let s=this.#o;s.x=e,s.y=r,s.pressed=n;let o=this.#c,a=this.pixelHeight-r;o.sx=e,o.sy=a,o.mesh.visible=!0,this.#p?o.mesh.position.set(o.sx-this.pixelWidth/2,o.sy-this.pixelHeight/2,.06):o.mesh.position.set(o.sx,o.sy,.06),o.mesh.material.opacity=n?1:.7,i&&this.#_(e,r,n)}clearPointer(e=!1){e&&this.#o&&(this.#g?this.#b=!0:this.#v()),this.#o=null,this.#c&&(this.#c.mesh.visible=!1)}renderScene(){this.#d||(this.#f?.update(),this.#p?this.#p.getState().advance(performance.now(),!0):this.#r&&this.#r.render(this.#l,this.#a))}clampAlpha(e){let r=this.#r.getContext();r.colorMask(!1,!1,!1,!0),r.clearColor(0,0,0,e),r.clear(r.COLOR_BUFFER_BIT),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0)}initFlat(){let e=!1,r=n=>{let i=this.#t.getBoundingClientRect();return{x:(n.clientX-i.left)/i.width*this.pixelWidth,y:(n.clientY-i.top)/i.height*this.pixelHeight}};this.#t.addEventListener("pointerdown",n=>{e=!0,this.#t.setPointerCapture(n.pointerId);let i=r(n);this.setPointer(i.x,i.y,!0)}),this.#t.addEventListener("pointermove",n=>{let i=r(n);this.setPointer(i.x,i.y,e)}),this.#t.addEventListener("pointerup",n=>{e=!1;let i=r(n);this.setPointer(i.x,i.y,!1)}),this.#t.addEventListener("pointerleave",()=>{e=!1,this.clearPointer()})}renderFlat(){this.renderScene()}dispose(){if(this.#y=!0,this.#f?.destroy(),this.#f=null,this.#h&&(this.#h.unmount(),this.#h=null,this.#p=null),this.#r){let e=this.#r.getContext();this.#r.dispose(),e?.isContextLost?.()||this.#r.forceContextLoss(),this.#r.forceContextLoss=()=>{},this.#r=null}}#_(e,r,n){let i=this.#m;this.#m=n;let s={clientX:e,clientY:r,pointerId:1,pointerType:"mouse",isPrimary:!0};this.#g=!0,n&&!i&&this.#t.dispatchEvent(new PointerEvent("pointerdown",{...s,button:0,buttons:1,bubbles:!0})),this.#t.dispatchEvent(new PointerEvent("pointermove",{...s,buttons:n?1:0,bubbles:!0})),!n&&i&&this.#t.dispatchEvent(new PointerEvent("pointerup",{...s,button:0,buttons:0,bubbles:!0})),this.#g=!1,this.#b&&(this.#b=!1,this.#v())}#v(){let e={pointerId:1,pointerType:"mouse",isPrimary:!0};this.#m&&this.#t.dispatchEvent(new PointerEvent("pointerup",{...e,button:0,buttons:0,bubbles:!0})),this.#t.dispatchEvent(new PointerEvent("pointerleave",{...e,bubbles:!1})),this.#m=!1}};var a1=`attribute vec2 a_pos;
varying vec2 v_uv;
uniform mat4 u_mvp;
void main() {
    v_uv = a_pos + 0.5;
    gl_Position = u_mvp * vec4(a_pos, 0.0, 1.0);
}`,l1=`precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform float u_alpha;
void main() {
    vec4 c = texture2D(u_tex, v_uv);
    gl_FragColor = vec4(c.rgb, c.a * u_alpha);
}`,Yr=class{#e;#n;#t;#r;#i;#s;#o;constructor(e,r,n){this.#e=e;let i=e.createShader(e.VERTEX_SHADER);e.shaderSource(i,a1),e.compileShader(i);let s=e.createShader(e.FRAGMENT_SHADER);e.shaderSource(s,l1),e.compileShader(s),this.#n=e.createProgram(),e.attachShader(this.#n,i),e.attachShader(this.#n,s),e.linkProgram(this.#n),e.deleteShader(i),e.deleteShader(s),this.#s=e.getUniformLocation(this.#n,"u_mvp"),this.#o=e.getUniformLocation(this.#n,"u_alpha"),e.useProgram(this.#n),e.uniform1i(e.getUniformLocation(this.#n,"u_tex"),0);let o=e.getAttribLocation(this.#n,"a_pos");this.#t=e.createVertexArray(),e.bindVertexArray(this.#t),this.#r=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.#r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-.5,-.5,.5,-.5,-.5,.5,.5,.5]),e.STATIC_DRAW),e.enableVertexAttribArray(o),e.vertexAttribPointer(o,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),this.#i=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.#i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,r,n,0,e.RGBA,e.UNSIGNED_BYTE,null),e.generateMipmap(e.TEXTURE_2D)}upload(e){let r=this.#e;r.bindTexture(r.TEXTURE_2D,this.#i),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D)}renderEye(e,r,n,i,s,o){let a=this.#e;a.viewport(r,n,i,s),a.enable(a.BLEND),a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA),a.useProgram(this.#n),a.uniformMatrix4fv(this.#s,!1,e),a.uniform1f(this.#o,o),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.#i),a.bindVertexArray(this.#t),a.drawArrays(a.TRIANGLE_STRIP,0,4),a.bindVertexArray(null),a.disable(a.BLEND),a.useProgram(null)}dispose(){let e=this.#e;e.deleteProgram(this.#n),e.deleteVertexArray(this.#t),e.deleteBuffer(this.#r),e.deleteTexture(this.#i)}};var c1=`
struct Draw { mvp: mat4x4f, alpha: f32 }
@group(0) @binding(0) var<uniform> draw: Draw;
@group(0) @binding(1) var panel: texture_2d<f32>;
@group(0) @binding(2) var linearSampler: sampler;
struct Out { @builtin(position) pos: vec4f, @location(0) uv: vec2f }

@vertex fn vs(@builtin(vertex_index) i: u32) -> Out {
    let p = vec2f(f32(i & 1u), f32(i >> 1u)) - 0.5;
    return Out(draw.mvp * vec4f(p, 0.0, 1.0), vec2f(p.x + 0.5, 0.5 - p.y));
}
@fragment fn fs(in: Out) -> @location(0) vec4f {
    return textureSample(panel, linearSampler, in.uv) * draw.alpha;
}`,h1={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}},Ti=256,$a=20,ja=2,$r=class{#e;#n;#t;#r=new Float32Array($a);#i;#s;#o;#c;constructor(e,r,n,i){this.#e=e,this.#o=n,this.#c=i,this.#n=e.createTexture({size:[n,i],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),this.#t=e.createBuffer({size:Ti*ja,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let s=e.createShaderModule({code:c1});this.#i=e.createRenderPipeline({layout:"auto",vertex:{module:s,entryPoint:"vs"},fragment:{module:s,entryPoint:"fs",targets:[{format:r,blend:h1}]},primitive:{topology:"triangle-strip",cullMode:"none"}});let o=this.#n.createView(),a=e.createSampler({magFilter:"linear",minFilter:"linear"});this.#s=Array.from({length:ja},(l,h)=>e.createBindGroup({layout:this.#i.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.#t,offset:h*Ti,size:$a*4}},{binding:1,resource:o},{binding:2,resource:a}]}))}upload(e){this.#e.queue.copyExternalImageToTexture({source:e},{texture:this.#n,premultipliedAlpha:!0},[this.#o,this.#c])}renderPass(e,r,n,i,s=0){this.#r.set(r,0),this.#r[16]=i,this.#e.queue.writeBuffer(this.#t,s*Ti,this.#r);let o=n.viewport;e.setViewport(o.x,o.y,o.width,o.height,0,1),e.setPipeline(this.#i),e.setBindGroup(0,this.#s[s]),e.draw(4)}dispose(){this.#n.destroy(),this.#t.destroy()}};function Za(t,e,r){t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,r),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}function p1(t,e,r,n){if(!t.READ_FRAMEBUFFER)return{upload(a,l,h){h?.(),Za(t,a,e)},dispose(){}};let i=t.createTexture();t.bindTexture(t.TEXTURE_2D,i),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8??t.RGBA,r,n,0,t.RGBA,t.UNSIGNED_BYTE,null);let s=t.createFramebuffer();t.bindFramebuffer(t.READ_FRAMEBUFFER,s),t.framebufferTexture2D(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null);let o=!1;return{upload(a,l,h){(l||!o)&&(h?.(),Za(t,i,e),o=!0),t.bindFramebuffer(t.READ_FRAMEBUFFER,s),t.bindTexture(t.TEXTURE_2D,a),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.copyTexSubImage2D(t.TEXTURE_2D,0,0,0,0,0,r,n),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)},dispose(){t.deleteFramebuffer(s),t.deleteTexture(i)}}}function u1(t,e,r,n){let i=t.createTexture?.({size:n,format:e,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC|GPUTextureUsage.RENDER_ATTACHMENT})??null,s=!1;return{upload(o,a,l,h){if(!i){l?.(),t.queue.copyExternalImageToTexture({source:r},{texture:o,premultipliedAlpha:!0},n);return}if((a||!s)&&(l?.(),t.queue.copyExternalImageToTexture({source:r},{texture:i,premultipliedAlpha:!0},n),s=!0),h){h().copyTextureToTexture({texture:i},{texture:o},n);return}let c=t.createCommandEncoder({label:"XRQuadCopy"});c.copyTextureToTexture({texture:i},{texture:o},n),t.queue.submit([c.finish()])},dispose(){i?.destroy()}}}var jr=class{#e=null;#n=null;#t=null;#r=null;#i=!1;#s=null;#o=null;#c;#l;#a;#h;#p;#f;#d;#u;#m;#g;#b;#y;#_;constructor(e,{worldWidth:r,worldHeight:n,internalWidth:i,internalHeight:s,canvas:o}){this.#b=r,this.#y=n,this.#m=i,this.#g=s,this.#_=o,this.#c=new e.Matrix4,this.#l=new e.Matrix4,this.#a=new e.Matrix4,this.#h=new e.Vector3,this.#p=new e.Quaternion,this.#f=new e.Vector3(r,n,1),this.#d=new e.Vector3,this.#u=new e.Vector3}get projected(){return!!this.#r}get layer(){return this.#e}get pose(){return this.#s??null}async init(e,r,n,i,s=null){if(this.#i=!1,r)try{return this.#n=r,this.#e=r.createQuadLayer({space:n,viewPixelWidth:this.#m,viewPixelHeight:this.#g,layout:"mono",isStatic:!1,width:this.#b/2,height:this.#y/2,...s&&{colorFormat:s.format,textureUsage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST}}),this.#t=s?u1(s.device,s.format,this.#_,[this.#m,this.#g]):p1(i,this.#_,this.#m,this.#g),this.stash(),this.#e}catch{this.#t?.dispose(),this.#t=this.#e=this.#n=null}return this.#r=s?new $r(s.device,s.format,this.#m,this.#g):new Yr(i,this.#m,this.#g),null}stash(){this.#o=null,this.#e&&(this.#e.transform=new XRRigidTransform({x:0,y:-1e3,z:0},{x:0,y:0,z:0,w:1}))}applyPose(e,r,n,i,s,o,a){let l=new XRRigidTransform({x:e,y:r,z:n},{x:i,y:s,z:o,w:a});this.#s=l,this.#o=l}hitTest(e,r,n=null){if(!this.#s)return null;let i=this.#s.position,s=this.#s.orientation;if(this.#p.set(s.x,s.y,s.z,s.w).invert(),this.#d.copy(e).sub(this.#h.set(i.x,i.y,i.z)).applyQuaternion(this.#p),this.#u.copy(r).applyQuaternion(this.#p),Math.abs(this.#u.z)<1e-6)return null;let o=-this.#d.z/this.#u.z;if(o<0)return null;let a=this.#d.x+this.#u.x*o,l=this.#d.y+this.#u.y*o;return Math.abs(a)>this.#b*.5||Math.abs(l)>this.#y*.5?null:(n?.copy(e).addScaledVector(r,o),{u:a/this.#b+.5,v:.5-l/this.#y,distance:o})}upload(e,{redraw:r=!0,render:n=null,getEncoder:i=null}={}){if(!this.#e)return(r||!this.#i)&&(n?.(),this.#r?.upload(this.#_),this.#i=!0),this.#o=null,!0;this.#o&&(this.#e.transform=this.#o,this.#o=null);let s=null;try{s=this.#n.getSubImage(this.#e,e)?.colorTexture??null}catch{return!1}return s?(this.#t.upload(s,r,n,i),!0):!1}renderEye(e,r,n,i,s,o,a,l){!this.#r||!l||!this.#s||this.#r.renderEye(this.#v(r,r.projectionMatrix),n,i,s,o,a)}renderPass(e,r,n,i,s,o,a){!this.#r||!a||!this.#s||this.#r.renderPass(e,this.#v(r,n),i,o,s)}dispose(){try{this.#e?.destroy?.()}catch{}this.#t?.dispose(),this.#r?.dispose(),this.#t=this.#r=this.#e=this.#n=null,this.#i=!1}#v(e,r){let n=this.#s.position,i=this.#s.orientation;return this.#h.set(n.x,n.y,n.z),this.#p.set(i.x,i.y,i.z,i.w),this.#c.compose(this.#h,this.#p,this.#f),this.#a.fromArray(e.transform.inverse.matrix),this.#l.multiplyMatrices(this.#a,this.#c),this.#a.fromArray(r),this.#l.premultiply(this.#a).elements}};function Zr(t,e,r){let n=Math.sqrt(t*t+e*e+r*r)||1,i=Math.atan2(t/n,r/n)+Math.PI,s=Math.asin(e/n),o=i/2,a=s/2,l=Math.cos(o),h=Math.sin(o),c=Math.cos(a),p=Math.sin(a);return{qx:l*p,qy:h*c,qz:-h*p,qw:l*c}}function Ri(t,e,r,n){let i=e.transform.position,s=e.transform.orientation,o=Math.atan2(2*(s.w*s.y+s.x*s.z),1-2*(s.y*s.y+s.z*s.z)),a=i.x-Math.sin(o)*r,l=i.y+n,h=i.z-Math.cos(o)*r,{qx:c,qy:p,qz:d,qw:u}=Zr(a-i.x,l-i.y,h-i.z);t.applyPose(a,l,h,c,p,d,u)}var Pi=class{#e;#n;#t;#r;#i;#s;#o;constructor(e,r,n){let{qx:i,qy:s,qz:o,qw:a}=Zr(0,n,-r);this.#e=new e.Vector3(0,n,-r),this.#n=new e.Quaternion(i,s,o,a),this.#t=this.#e.clone(),this.#r=this.#n.clone(),this.#i=new e.Vector3,this.#s=new e.Quaternion,this.#o=new e.Vector3(0,1,0)}reset(){this.#t.copy(this.#e),this.#r.copy(this.#n)}remember(e,{position:r,orientation:n}){let i=this.#c(e).invert();this.#t.set(r.x,r.y,r.z).sub(this.#i).applyQuaternion(i),this.#r.set(n.x,n.y,n.z,n.w).premultiply(i)}place(e){let r=this.#c(e),n=this.#t.clone().applyQuaternion(r).add(this.#i),i=this.#r.clone().premultiply(r);return{x:n.x,y:n.y,z:n.z,qx:i.x,qy:i.y,qz:i.z,qw:i.w}}#c(e){let r=e.transform.position,n=e.transform.orientation,i=Math.atan2(2*(n.x*n.z+n.w*n.y),1-2*(n.x*n.x+n.y*n.y));return this.#i.set(r.x,r.y,r.z),this.#s.setFromAxisAngle(this.#o,i)}},Ee=class{#e;#n;#t=!1;#r=!1;#i;#s=null;#o=null;#c=!1;#l=null;#a=!1;#h=!1;#p=!1;#f=!0;#d="";#u=1;#m=null;#g;#b;#y;alpha=1;onDragTick=null;onDragEnd=null;constructor(e,r){this.#i=new Pi(e,r.quadZ??.5,r.quadY??-.5),this.#g=new e.Vector3,this.#b=new e.Vector3,this.#y=new e.Quaternion,this.#e=new Hr(e,r),this.#n=new jr(e,{worldWidth:r.worldWidth,worldHeight:r.worldHeight,internalWidth:this.#e.internalWidth,internalHeight:this.#e.internalHeight,canvas:this.#e.canvas})}get canvas(){return this.#e.canvas}get scene(){return this.#e.scene}get pixelWidth(){return this.#e.pixelWidth}get pixelHeight(){return this.#e.pixelHeight}async mountReact(e){let r=await this.#e.mountReact(e,()=>this.markDirty());return this.#f=!0,r}get projected(){return this.#n.projected}get layer(){return this.#n.layer}get pose(){return this.#n.pose}hitTest(e,r,n=null){let i=this.#n.hitTest(e,r,n);return i?{x:i.u*this.pixelWidth,y:i.v*this.pixelHeight,distance:i.distance}:null}get visible(){return this.#t}get placing(){return this.#r}get session(){return this.#s}get interacting(){return this.#t&&(this.#h||this.#c||this.#p||!!this.#o)}get dragging(){return this.#c}set dragging(e){this.#c=e}get panelDragging(){return this.#p}set panelDragging(e){this.#p=e,e||this.onDragEnd?.()}setPointer(e,r,n){let i=this.#m;(!i||n!==i.pressed||Math.abs(e-i.x)>.25||Math.abs(r-i.y)>.25)&&(this.#f=!0),this.#m={x:e,y:r,pressed:n},this.#e.setPointer(e,r,n,!!this.#s)}clearPointer(){this.#m&&(this.#m=null,this.#f=!0),this.#e.clearPointer(!!this.#s)}markDirty(){this.#f=!0}setStateKey(e){e!==this.#d&&(this.#d=e,this.#f=!0)}initFlat(){this.#t=!0,this.#e.initFlat()}renderFlat(){this.#t&&this.#e.renderFlat()}async init(e,r,n,i,s=null){return this.#s=e,this.#f=!0,this.#e.patchCanvasForXR(),this.#e.linear=!!s,this.#n.init(e,r,n,i,s)}show(){this.#r=!0,this.#f=!0}recenter(){this.#i.reset(),this.#t&&this.show()}hide(){this.#e.clearPointer(!!this.#s),this.#c=!1,this.#l=null,this.#o=null,this.#p=!1,this.onDragEnd?.(),this.#t=this.#r=!1,this.#n.stash()}applyPose(e,r,n,i,s,o,a){this.#n.applyPose(e,r,n,i,s,o,a)}updatePosition(e){if(!this.#r||!e)return;this.#r=!1,this.#t=!0;let{x:r,y:n,z:i,qx:s,qy:o,qz:a,qw:l}=this.#i.place(e);this.applyPose(r,n,i,s,o,a,l)}drawContent(e,r=null){if(!this.#t||this.#e.reactPending)return;let n=this.#f||this.alpha!==this.#u,i=()=>{this.#f=!1,this.#u=this.alpha,this.#e.renderScene(),this.alpha<1&&!this.#n.projected&&this.#e.clampAlpha(this.alpha)};this.#n.upload(e,{redraw:n,render:i,getEncoder:r})}renderEye(e,r,n,i,s,o){this.#n.renderEye(e,r,n,i,s,o,this.alpha,this.#t)}renderPass(e,r,n,i,s){this.#n.renderPass(e,r,n,i,s,this.alpha,this.#t)}handleInput(e,r,n,i=null){if(!this.#s)return!1;let s=!1,o=!1,a=null,l=null;for(let[c,p]of[["left",e],["right",r]]){if(p?.menuPressed&&(s=!0),!p?.active||!this.#t||!p.rayTransform||p.held)continue;let d=i?i[c]:this.#_(p);if(d){let u={hand:p,hit:d,side:c,trigger:!!p.triggerPressed};c==="left"?a=u:l=u}}let h=!!(a||l);if(this.#p){if(this.#n.pose&&n?.transform&&this.onDragTick){let c=this.onDragTick(e,r,n,this.#l,this.#n.pose);c?(this.applyPose(c.x,c.y,c.z,c.qx,c.qy,c.qz,c.qw),this.#i.remember(n,this.#n.pose)):(this.#p=!1,this.onDragEnd?.())}}else{let c=null;if(this.#o){let p=this.#o==="left"?a:l,d=this.#o==="left"?e:r,u=!!d?.triggerPressed;c=p||(u?{hand:d,hit:null,side:this.#o,trigger:u}:null),u||(this.#o=null)}if(!c){let p=this.#l;c=p==="left"?a||l:p==="right"?l||a:a||l}if(c){if(this.#l=c.side??this.#l,c.hit){let p=this.#e.ptrPressed;this.setPointer(c.hit.x,c.hit.y,c.trigger),c.trigger&&!p&&!this.#o&&(this.#o=this.#l)}else this.#e.pointer?this.setPointer(this.#e.pointer.x,this.#e.pointer.y,c.trigger):this.clearPointer();c.hand?.isTransientPointer&&(o=!0)}else this.clearPointer(),this.#l=null;this.#h=!!(a||l)}return s&&!this.#a&&(this.#t||this.#r?h||this.hide():this.show()),this.#a=s,o}dispose(){this.#t=!1,this.#s=null,this.#e.dispose(),this.#n.dispose()}#_(e){let r=e.rayTransform.position,n=e.rayTransform.orientation;return this.#g.set(r.x,r.y,r.z),this.#b.set(0,0,-1).applyQuaternion(this.#y.set(n.x,n.y,n.z,n.w)),this.hitTest(this.#g,this.#b)}};import{signal as gt}from"@preact/signals-core";import{Container as he,Fullscreen as d1,Svg as Ka,Text as Ci}from"@react-three/uikit";import{Fragment as v1,jsx as te,jsxs as xt}from"react/jsx-runtime";var pe=9684710,je=1122603,f1=2636615,Qa={backgroundColor:1849416},jt=680,vt=320,Li=26,Ja=52,Oi=14,Zt=26,Ai=40,ki=22,yt=16,tl=28,el=42+tl+14,m1=(vt-Oi*2)/we.length,g1=.02,y1=30,Kr=(...t)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${t.map(e=>`<path d="${e}" fill="#93c6e6"/>`).join("")}</svg>`),Qr={bounds:Kr("M3 3h18v18H3zm2 2v14h14V5zm7 2a2 2 0 1 0 0 4 2 2 0 1 0 0-4zm-3.5 10c0-2 1.6-4 3.5-4s3.5 2 3.5 4z"),rays:Kr("M0 11h24v2H0z","M17 6h2v12h-2z","M13.545 8.959 21.041 16.455 22.455 15.041 14.959 7.545z","M14.959 16.455 22.455 8.959 21.041 7.545 13.545 15.041z"),speed:Kr("M10 7.5v9l6-4.5z","M11 4.07V2.05c-2.01.2-3.84 1-5.32 2.21L7.1 5.69c1.11-.86 2.44-1.44 3.9-1.62zM5.69 7.1 4.26 5.68C3.05 7.16 2.25 8.99 2.05 11h2.02c.18-1.46.76-2.79 1.62-3.9zM4.07 13H2.05c.2 2.01 1 3.84 2.21 5.32l1.43-1.43c-.86-1.1-1.44-2.43-1.62-3.89zm1.61 6.74C7.16 20.95 9 21.75 11 21.95v-2.02c-1.46-.18-2.79-.76-3.9-1.62l-1.42 1.43zM22 12c0 5.16-3.92 9.42-8.95 9.95v-2.02C16.97 19.41 20 16.05 20 12s-3.03-7.41-6.95-7.93V2.05C18.08 2.58 22 6.84 22 12z"),close:Kr("M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z")},x1=[{key:"boundary",label:"SHOW BOUNDARIES",icon:Qr.bounds,toggle:"onBoundaryToggle"},{key:"rays",label:"SHOW POINTER RAYS",icon:Qr.rays,toggle:"onRaysToggle"}],Ii=t=>t===1?"NORMAL":`${t.toFixed(2)}X`,Jr=class{#e;#n=null;#t;#r;#i;#s;#o;#c;#l;onSpeedSelect=null;onBoundaryToggle=null;onRaysToggle=null;onClose=null;constructor(e,r={}){this.#t=x1.filter(n=>r[n.key]),this.#r=Li+Ja*this.#t.length+el,this.#e=new Ee(e,{pixelWidth:vt,pixelHeight:this.#r,worldWidth:vt/jt,worldHeight:this.#r/jt,react:!0,cursorFactory:n=>{let i=new n.Mesh(new n.CircleGeometry(5,32),new n.MeshBasicMaterial({color:pe,transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1}));return i.renderOrder=999,i}}),this.#e.alpha=.9,this.#i=new e.Quaternion().setFromAxisAngle(new e.Vector3(0,1,0),e.MathUtils.degToRad(-y1)),this.#s=new e.Quaternion,this.#o=new e.Quaternion,this.#c=new e.Vector3,this.#l=new e.Vector3,this.#a().catch(n=>{})}get quad(){return this.#e}placeBeside(e){let r=e.pose;if(!r)return;let{position:n,orientation:i}=r,s=this.#s.set(i.x,i.y,i.z,i.w),o=this.#o.copy(s).multiply(this.#i),a=this.#c.set(e.pixelWidth/jt/2+g1,(e.pixelHeight-this.#r)/jt/2,0).applyQuaternion(s),l=this.#l.set(vt/jt/2,0,0).applyQuaternion(o).add(a);this.#e.applyPose(n.x+l.x,n.y+l.y,n.z+l.z,o.x,o.y,o.z,o.w)}update(e){let r=this.#n;r&&(this.#t.forEach((n,i)=>{let s=!!e[n.key];r.switches[i].knobL.value=s?Ai-yt-3:3,r.switches[i].trackC.value=s?pe:f1,r.switches[i].knobC.value=s?je:pe}),r.speedD.value=e.slowMo?"flex":"none",we.forEach((n,i)=>{let s=n===e.speed;r.speeds[i].onD.value=s?"flex":"none",r.speeds[i].c.value=s?je:pe}),this.#e.setStateKey(`${e.speed}|${!!e.slowMo}|${!!e.boundary}|${!!e.rays}`))}dispose(){this.#e.dispose()}async#a(){let e=this.#n={switches:this.#t.map(()=>({knobL:gt(Ai-yt-3),trackC:gt(pe),knobC:gt(je)})),speedD:gt("flex"),speeds:we.map(s=>({onD:gt(s===1?"flex":"none"),c:gt(s===1?je:pe)}))},r=()=>te(he,{positionType:"absolute",positionLeft:0,positionTop:0,width:vt,height:.5,backgroundColor:pe,backgroundOpacity:.3,pointerEvents:"none"}),n=({icon:s,children:o})=>xt(v1,{children:[te(Ka,{src:s,width:20,height:20,pointerEvents:"none"}),te(Ci,{fontSize:12,fontWeight:"bold",color:pe,flexGrow:1,marginLeft:12,pointerEvents:"none",children:o})]}),i=xt(d1,{flexDirection:"column",children:[xt(he,{flexDirection:"column",backgroundColor:je,children:[te(he,{height:Li,flexShrink:0,paddingLeft:12,alignItems:"center",backgroundColor:pe,backgroundOpacity:.85,children:te(Ci,{fontSize:11,fontWeight:"bold",color:je,children:"SETTINGS"})}),this.#t.map((s,o)=>xt(he,{height:Ja,flexShrink:0,paddingX:Oi,flexDirection:"row",alignItems:"center",hover:Qa,onClick:()=>this[s.toggle]?.(),children:[o>0&&te(r,{}),te(n,{icon:s.icon,children:s.label}),te(he,{width:Ai,height:ki,borderRadius:ki/2,backgroundColor:e.switches[o].trackC,pointerEvents:"none",children:te(he,{positionType:"absolute",positionLeft:e.switches[o].knobL,positionTop:(ki-yt)/2,width:yt,height:yt,borderRadius:yt/2,backgroundColor:e.switches[o].knobC})})]},s.key)),xt(he,{height:el,flexShrink:0,paddingX:Oi,paddingTop:12,flexDirection:"column",gap:10,display:e.speedD,children:[this.#t.length>0&&te(r,{}),te(he,{height:20,flexDirection:"row",alignItems:"center",children:te(n,{icon:Qr.speed,children:"PLAYBACK SPEED"})}),te(he,{height:tl,flexDirection:"row",borderWidth:1,borderColor:pe,borderOpacity:.6,children:we.map((s,o)=>xt(he,{width:m1,height:"100%",alignItems:"center",justifyContent:"center",hover:Qa,onClick:()=>this.onSpeedSelect?.(s),children:[te(he,{positionType:"absolute",positionLeft:0,positionTop:0,width:"100%",height:"100%",backgroundColor:pe,backgroundOpacity:.85,display:e.speeds[o].onD,pointerEvents:"none"}),o>0&&te(he,{positionType:"absolute",positionLeft:0,positionTop:0,width:.5,height:"100%",backgroundColor:pe,backgroundOpacity:.3,pointerEvents:"none"}),te(Ci,{fontSize:11,fontWeight:"bold",color:e.speeds[o].c,pointerEvents:"none",children:Ii(s)})]},s))})]})]}),te(he,{positionType:"absolute",positionLeft:vt-Zt-4,positionTop:(Li-Zt)/2,width:Zt,height:Zt,borderRadius:Zt/2,backgroundColor:je,backgroundOpacity:.8,borderWidth:1,borderColor:pe,borderOpacity:.3,hover:{borderOpacity:.7},alignItems:"center",justifyContent:"center",zIndexOffset:10,onClick:()=>this.onClose?.(),children:te(Ka,{src:Qr.close,width:12,height:12,pointerEvents:"none"})})]});await this.#e.mountReact(i)}};import{Fragment as vl,jsx as T,jsxs as ne}from"react/jsx-runtime";var Ni=(t,e,r)=>Math.min(Math.max(t,e),r),w1=t=>t<=0?0:t>=1?1:t,Ke=9684710,nn=1122603,S1=661021,M1=2636615,E1=4086636,T1=1849416;function sn(t,e){if(typeof t=="number"&&Number.isFinite(t)){let r=t&16777215;return{num:r,hex:`#${r.toString(16).padStart(6,"0")}`}}if(typeof t=="string"){let r=t.trim().replace(/^#/,"");if(r.length===3&&(r=r[0]+r[0]+r[1]+r[1]+r[2]+r[2]),/^[0-9a-fA-F]{6}$/.test(r))return{num:Number.parseInt(r,16),hex:`#${r.toLowerCase()}`}}return sn(e,0)}function en(t,e,r){let n=t>>16&255,i=t>>8&255,s=t&255,o=e>>16&255,a=e>>8&255,l=e&255;return Math.round(n+(o-n)*r)<<16|Math.round(i+(a-i)*r)<<8|Math.round(s+(l-s)*r)}function P1({backgroundColor:t=nn,borderColor:e=Ke,tint:r=Ke}={}){let n=sn(t,nn),i=sn(e,Ke),s=sn(r,Ke),o=n.num===nn&&s.num===Ke,a=(.299*(n.num>>16&255)+.587*(n.num>>8&255)+.114*(n.num&255))/255,l=o?S1:en(n.num,0,a<.5?.38:.08),h=o?T1:en(n.num,s.num,.14),c=o?M1:en(n.num,s.num,.2),p=o?E1:en(n.num,s.num,.35);return{bg:n.num,bgHex:n.hex,border:i.num,tint:s.num,tintHex:s.hex,pnl:l,pnlHex:`#${l.toString(16).padStart(6,"0")}`,hovBg:{backgroundColor:h},slate:c,preview:p}}var q=680,zi=248,ve=34,Ae=48,Qt=ve+Ae,bl=Ae,Kt=26,R1=zi+bl,rl=32,ie=88,Le=60,C1=zi-Le,Ue=(q-ie)/7,Te=Math.round(q/3),_l=12,Q=34,ue=ie+_l,_t=q-ie-_l*2,L1=Qt+50,Bi=_t-Q,Xe=24,tn=18,wl=ue+Xe,Sl=Bi-Xe*2,nl={phase:"off",start:0,end:1,gap:0},bt=48,il=t=>{let e=t?bt:0;return{strip:t,mainY:Qt+e,trkY:L1+e,btnY:C1+e,bodyH:zi+e,panelH:R1+e}},Ze=24,on=q/7,Fi="-",sl=18,ol=4,al=3,ll=.85,cl=20,hl=20,pl=12,ul=.55,A1=t=>Math.min(1,t/on),rn=(t,e,r)=>Math.max(r,Math.round(t*e)),Jt=(t,e)=>e?wl+Sl*t:ue+Bi*t,Di=(t,e)=>w1((t-(e?wl:ue))/(e?Sl:Bi)),dl=t=>Jt(t,!0)-Xe,fl=t=>Jt(t,!0)+Q,K=(t,e)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${t}" fill="${e}"/></svg>`),k1=(t,e)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${_t*2}" height="${Q*2}" viewBox="0 0 ${_t} ${Q}"><defs><pattern id="h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.5" height="6" fill="${t}" fill-opacity="0.2"/></pattern></defs><rect width="100%" height="100%" fill="${e}"/><rect width="100%" height="100%" fill="url(#h)"/></svg>`),ml="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z",gl="M8.76 21.6 7.221 20.1177 8.949 18.4235H8.76c-2.106 0-3.8925-.7191-5.3595-2.1573C1.9335 14.8279 1.2 13.0765 1.2 11.0118s.7335-3.81621 2.2005-5.25444C4.8675 4.31912 6.654 3.60001 8.76 3.60001h6.48c2.106 0 3.8925.71911 5.3595 2.15735C22.0665 7.19559 22.8 8.94707 22.8 11.0118s-.7335 3.8161-2.2005 5.2544c-1.467 1.4382-3.2535 2.1573-5.3595 2.1573v-2.1176c1.494 0 2.7675-.5162 3.8205-1.5485 1.053-1.0324 1.5795-2.2809 1.5795-3.7456s-.5265-2.71326-1.5795-3.74562c-1.053-1.03235-2.3265-1.54853-3.8205-1.54853H8.76c-1.494 0-2.7675.51618-3.8205 1.54853C3.8865 8.29854 3.36 9.54707 3.36 11.0118s.5265 2.722 1.5795 3.772c1.053 1.05 2.3265 1.628 3.8205 1.7339h.432l-1.944-1.9059 1.512-1.4824 4.32 4.2353L8.76 21.6Z",O1=(t,e)=>({play:K("M8 5v14l11-7z",t),pause:K("M6 4h4v16H6zm8 0h4v16h-4z",t),spin:K("M12 2a10 10 0 1 1-10 10h3a7 7 0 1 0 7-7z",t),bulb:K("M9 21c0 .5.4 1 1 1h4c.6 0 1-.5 1-1v-1H9zm3-19C8.1 2 5 5.1 5 9c0 2.4 1.2 4.5 3 5.7V17c0 .5.4 1 1 1h6c.6 0 1-.5 1-1v-2.3c1.8-1.3 3-3.4 3-5.7 0-3.9-3.1-7-7-7z",t),mute:K("M7 9v6h4l5 5V4l-5 5H7z",t),vol:K("M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.8-1-3.3-2.5-4v8c1.5-.7 2.5-2.2 2.5-4zM14 3.2v2.1c2.9.9 5 3.5 5 6.7s-2.1 5.8-5 6.7v2.1c4-.9 7-4.5 7-8.8s-3-7.9-7-8.8z",t),loop:K(gl,t),loopOn:K(gl,e),settings:K(ml,t),settingsOn:K(ml,e),reset:K("M12 5V1L7 6l5 5V7c3.3 0 6 2.7 6 6s-2.7 6-6 6-6-2.7-6-6H4c0 4.4 3.6 8 8 8s8-3.6 8-8-3.6-8-8-8z",t),exit:K("M17 7l-1.4 1.4L18.2 11H8v2h10.2l-2.6 2.6L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z",t),grip:K("M15.5 15.4V8.6L18.9 12l-3.4 3.4zM8.5 8.6v6.8L5.1 12l3.4-3.4z",t),close:K("M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z",t),scale:K("M21 11V3h-8l3.29 3.29-10 10L3 13v8h8l-3.29-3.29 10-10z",t),lock:K("M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z",t),unlk:K("M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10z",t),fork:K("M14 4l2.29 2.29-2.88 2.88 1.42 1.42 2.88-2.88L20 10V4h-6zm-4 0H4v6l2.29-2.29 4.71 4.7V20h2v-8.41l-5.29-5.3L10 4z",t),arrL:K("M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20v-2z",t),arrR:K("M12 4l-1.4 1.4L16.2 11H4v2h12.2l-5.6 5.6L12 20l8-8z",t)}),yl=.9,I1=-.55,xl=.866,wt=class{_quad;_sig=null;#e;#n=null;#t=nl;#r=null;#i=null;#s;#o;#c;#l;#a=new Array(Ze).fill(null);#h=0;onPlayPause=null;onSeek=null;onPresetCycle=null;onExit=null;onClose=null;onSceneNav=null;onSceneSelect=null;onSceneAction=null;onMuteToggle=null;onScaleLockToggle=null;onLockToggle=null;onReset=null;onAbLoopToggle=null;onAbLoopSet=null;onSettingsToggle=null;constructor(e,{strip:r=!1,backgroundColor:n=nn,borderColor:i=Ke,tint:s=Ke}={}){let o=P1({backgroundColor:n,borderColor:i,tint:s});this.#l=o;let{panelH:a}=il(r);this._quad=new Ee(e,{react:!0,pixelWidth:q,pixelHeight:a,worldWidth:1,worldHeight:a/q,quadZ:yl,quadY:I1,cursorFactory:l=>{let h=new l.Mesh(new l.CircleGeometry(5,32),new l.MeshBasicMaterial({color:o.tint,transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1}));return h.renderOrder=999,h}}),this.#e=e,this.#c=il(r),this.#s=new e.Vector3,this.#o=new e.Quaternion,this._quad.alpha=.9,this._quad.onDragTick=(l,h,c,p,d)=>this.#p(l,h,c,p,d),this._quad.onDragEnd=()=>{this.#n=null,this._quad.alpha=.9},this.#g().catch(l=>{})}get quad(){return this._quad}render(e){let r=this._sig;if(!this._quad.visible||!r)return;let n=r.loadingD.value==="flex",i=n?20:r.spinFast.value?14:6;if(r.spinD.value==="flex"||n){r.spinR.value-=e*i;let s=performance.now();s-this.#h>=66&&(this.#h=s,this._quad.markDirty())}}_createBaseSignals(){return{loadingD:k("none"),contentD:k("flex"),playD:k("flex"),pauseD:k("none"),spinD:k("none"),spinR:k(0),spinFast:k(!1)}}_updatePlayback(e,{loading:r,playing:n,spinning:i,buffering:s,progress:o}){e.loadingD.value=r?"flex":"none",e.contentD.value=r?"none":"flex",e.playD.value=!i&&!n?"flex":"none",e.pauseD.value=!i&&n?"flex":"none",e.spinD.value=i?"flex":"none",e.spinFast.value=i&&!s,this._quad.dragging||this._setProgress(o)}_seekFromEvent(e){this._seekTo(e.point.x+this._quad.pixelWidth/2)}#p(e,r,n,i,s){let o=this.#e,a=this.#n,l=a?.side??i??"right",h=l==="left"?e:r;if(!h?.triggerPressed)return this.#n=null,null;let c=h.rayTransform?.orientation;if(!c){let x=s.position,M=s.orientation;return{x:x.x,y:x.y,z:x.z,qx:M.x,qy:M.y,qz:M.z,qw:M.w}}let p=this.#s.set(0,0,-1).applyQuaternion(this.#o.set(c.x,c.y,c.z,c.w));if(!a){let x=n.transform.position,M=new o.Vector3(x.x,x.y,x.z),C=s.position,P=new o.Vector3(C.x,C.y,C.z).sub(M);this.#n={side:l,R:P.length()||yl,oQ:new o.Quaternion().setFromUnitVectors(p.clone(),P.normalize()),eye:M};let O=s.orientation;return{x:C.x,y:C.y,z:C.z,qx:O.x,qy:O.y,qz:O.z,qw:O.w}}if(p.applyQuaternion(a.oQ),Math.abs(p.y)>xl){p.y=Math.sign(p.y)*xl;let x=Math.sqrt(p.x*p.x+p.z*p.z)||1e-6,M=Math.sqrt(1-p.y*p.y)/x;p.x*=M,p.z*=M}let d=a.eye,u=a.R,g=d.x+p.x*u,f=d.y+p.y*u,m=d.z+p.z*u,{qx:y,qy:v,qz:_,qw:b}=Zr(p.x,p.y,p.z);return{x:g,y:f,z:m,qx:y,qy:v,qz:_,qw:b}}update({loading:e=!1,playing:r=!1,spinning:n=!1,buffering:i=!1,progress:s=0,timeText:o="0:00 / 0:00",presetName:a=null,muted:l=!1,locked:h=!1,scaleLocked:c=!0,abLoop:p=nl,speed:d=1,settingsOpen:u=!1,sceneText:g=null,sceneLabel:f=null,bannerText:m=null,scenario:y=null}){let v=this._sig;if(!v)return;p.phase!=="active"&&(this.#i=null),p.phase!=="setB"&&(this.#r=null);let _=this.#i;if(this.#t=_?{...p,start:_.start,end:_.end}:p,this._updatePlayback(v,{loading:e,playing:r,spinning:n,buffering:i,progress:s}),this.#u(v),v.playTextD.value=n?"none":"flex",v.playLbl.value=r?"PAUSE":"PLAY",v.timeT.value=o,a!=null&&(v.presetT.value=a),v.icA.value=l?"none":"flex",v.icB.value=l?"flex":"none",v.muteLbl.value=l?"UNMUTE":"MUTE",v.sclLkLbl.value=c?"UNLOCK SCALE":"LOCK SCALE",v.lockA.value=h?"none":"flex",v.lockB.value=h?"flex":"none",v.lockLbl.value=h?"UNLOCK SCENE":"LOCK SCENE",v.spdTagD.value=d===1?"none":"flex",v.spdTagT.value=Ii(d),v.settingsOnD.value=u?"flex":"none",v.settingsOffD.value=u?"none":"flex",v.settingsTxtC.value=u?this.#l.bg:this.#l.tint,f!=null){let b=String(f);v.sceneSub.value=b.length>rl?`${b.slice(0,rl-2)}...`:b}m!=null&&(v.bannerT.value=m),this.#f(y,g,e?0:s),this._quad.setStateKey(`${e}|${r}|${n}|${i}|${o}|${a}|${l}|${h}|${c}|${d}|${u}|${this.#t.phase}|${this.#t.start.toFixed(3)}|${this.#t.end.toFixed(3)}|${g}|${f}|${m}|${y?.chips?.length??0}|${y?.prompt?.order??""}`)}#f(e,r,n){let i=this._sig,s=e?.chips??[],o=s.filter(u=>!u.isFork);if(o.length){let u=Math.max(1,o.findIndex(g=>g.isActive)+1);i.sceneT.value=`${u}/${o.length}`}else r!=null&&(i.sceneT.value=r);if(!i.slots)return;let a=Math.max(0,s.findIndex(u=>u.isActive)),l=Math.min(s.length,Ze),h=l?q/l:on,c=s.length<=Ze?0:Math.min(Math.max(0,a-(Ze>>1)),s.length-Ze),p=A1(h),d=rn(sl,p,10);for(let u=0;u<Ze;u++){let g=s[c+u]??null,f=i.slots[u],m=!!g&&(g.order!==void 0||g.forkFrom!==void 0);f.d.value=u<l?"flex":"none",f.sepD.value=u>0&&u<l?"flex":"none",f.x.value=u*h,f.w.value=h,f.lbl.value=g?.isFork?Fi:g?.label??Fi,f.lblD.value=g?.isFork?"none":"flex",f.lblFs.value=rn(cl,p,10),f.icD.value=g?.isFork?"flex":"none",f.icS.value=rn(hl,p,10),f.badge.value=g?.branchNumber?String(g.branchNumber):"",f.badgeD.value=g?.branchNumber?"flex":"none",f.badgeS.value=d,f.badgeFs.value=rn(pl,p,8),f.badgeX.value=(u+1)*h-d-ol;let y=!g?.isFork&&!!g?.isActive;f.progD.value=y?"flex":"none",f.progW.value=y?h*n:0,f.lblOpa.value=m&&!g?.isActive?ul:1,f.lblFw.value=g?.isActive?"bold":"normal",f.opa.value=m?1:.35,this.#a[u]=g}}#d(){let{phase:e,start:r,end:n,gap:i}=this.#t,s=this.#r==null?null:Ni(this.#r,r+i,1);return{a:e==="off"?null:r,b:e==="active"?n:s}}#u(e){let{phase:r,start:n}=this.#t,i=r!=="off",{b:s}=this.#d(),o=dl(n),a=fl(s??1);e.abOnD.value=i?"flex":"none",e.abOffD.value=i?"none":"flex",e.abTxtC.value=i?this.#l.bg:this.#l.tint,e.abLbl.value=r==="setB"?"A/B LOOP (2/2)":"A/B LOOP",e.abAL.value=o,e.abBL.value=a,e.abBD.value=s==null?"none":"flex",e.abMarkerPE.value=r==="active"?"auto":"none",e.abPreW.value=o-ue,e.abHoverD.value=this.#r==null?"none":"flex",e.abHoverL.value=o+Xe,e.abHoverW.value=Math.max(0,a-o-Xe)}#m(e){let{a:r,b:n}=this.#d(),i=e+(Q-tn)/2,s=o=>i<o+Xe&&o<i+tn;return r!=null&&s(dl(r))||n!=null&&s(fl(n))}_seekTo(e){let{phase:r,start:n,end:i}=this.#t,s=Ni(Di(e-Q/2,r!=="off"),n,i);this._setProgress(s),this.onSeek?.(s)}_setProgress(e){let r=this._sig;if(!r)return;let{phase:n,start:i,end:s}=this.#t,o=n!=="off",a=Jt(Ni(e,i,s),o),l=Jt(i,o);r.thumbL.value=a,r.fillL.value=l,r.fillW.value=Math.max(0,a+Q-l),r.thumbIconD.value=this.#m(a)?"none":"flex"}async#g(){let{strip:e,mainY:r,trkY:n,btnY:i,bodyH:s,panelH:o}=this.#c,a=this.#l,l=O1(a.tintHex,a.bgHex),h=k1(a.tintHex,a.pnlHex),c=this._sig={...this._createBaseSignals(),playTextD:k("flex"),playLbl:k("PAUSE"),fillL:k(ue),fillW:k(Q),thumbL:k(ue),thumbS:k(1),thumbIconD:k("flex"),timeT:k("0:00 / 0:00"),sceneT:k("1/5"),sceneSub:k("SCENE"),icA:k("flex"),icB:k("none"),muteLbl:k("MUTE"),sclLkLbl:k("LOCK SCALE"),lockA:k("flex"),lockB:k("none"),lockLbl:k("LOCK SCENE"),abLbl:k("A/B LOOP"),abOnD:k("none"),abOffD:k("flex"),abTxtC:k(a.tint),abAL:k(ue),abBD:k("none"),abBL:k(ue),abMarkerPE:k("none"),abPreW:k(0),abHoverD:k("none"),abHoverL:k(ue),abHoverW:k(0),presetT:k("OFF"),bannerT:k(""),spdTagD:k("none"),spdTagT:k(""),settingsOnD:k("none"),settingsOffD:k("flex"),settingsTxtC:k(a.tint),...e&&{slots:Array.from({length:Ze},(w,R)=>({d:k("none"),sepD:k("none"),x:k(R*on),w:k(on),lbl:k(Fi),lblD:k("flex"),lblFs:k(cl),lblFw:k("normal"),lblOpa:k(ul),icD:k("none"),icS:k(hl),badge:k(""),badgeD:k("none"),badgeS:k(sl),badgeFs:k(pl),badgeX:k(0),progD:k("none"),progW:k(0),opa:k(.35)}))}},p=({x:w,y:R,w:L,h:z,z:Y=0})=>T(X,{positionType:"absolute",positionLeft:w,positionTop:R,width:L,height:z,backgroundColor:a.border,backgroundOpacity:.3,zIndexOffset:Y,pointerEvents:"none"}),d=({slot:w,index:R})=>ne(vl,{children:[T(X,{positionType:"absolute",positionLeft:w.x,positionTop:0,width:w.w,height:bt,backgroundColor:a.bg,hover:a.hovBg,display:w.d,onClick:()=>{let L=this.#a[R];L?.forkFrom!==void 0?this.onSceneAction?.(L.forkFrom):L?.order!==void 0&&this.onSceneSelect?.(L.order)}}),ne(X,{positionType:"absolute",positionLeft:w.x,positionTop:0,width:w.w,height:bt,alignItems:"center",justifyContent:"center",gap:4,pointerEvents:"none",display:w.d,opacity:w.opa,zIndexOffset:2,children:[T(re,{fontSize:w.lblFs,fontWeight:w.lblFw,color:a.tint,opacity:w.lblOpa,display:w.lblD,children:w.lbl}),T(j,{src:l.fork,width:w.icS,height:w.icS,display:w.icD,transformRotateZ:-90})]}),T(X,{positionType:"absolute",positionLeft:w.badgeX,positionTop:ol,width:w.badgeS,height:w.badgeS,borderRadius:3,backgroundColor:a.tint,backgroundOpacity:ll,alignItems:"center",justifyContent:"center",display:w.badgeD,zIndexOffset:2,pointerEvents:"none",children:T(re,{fontSize:w.badgeFs,fontWeight:"bold",color:a.bg,zIndexOffset:3,children:w.badge})}),T(X,{positionType:"absolute",positionLeft:w.x,positionTop:bt-al,width:w.progW,height:al,backgroundColor:a.tint,backgroundOpacity:ll,display:w.progD,zIndexOffset:2,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:w.x,positionTop:0,width:.5,height:bt,backgroundColor:a.border,backgroundOpacity:.3,display:w.sepD,zIndexOffset:3,pointerEvents:"none"})]}),u=({idx:w,left:R=ie+w*Ue,width:L=Ue,onClick:z,active:Y=null,children:ee})=>ne(X,{positionType:"absolute",positionLeft:R,positionTop:i,width:L,height:Le,backgroundColor:a.bg,hover:a.hovBg,onClick:z,children:[Y&&T(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:L,height:Le,backgroundColor:a.tint,display:Y,pointerEvents:"none"}),T(X,{width:"100%",height:"100%",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:4,pointerEvents:"none",children:ee})]}),g=this._quad,f=w=>w.point.x+g.pixelWidth/2,m=w=>Di(f(w)-Xe/2-Q,!0),y=()=>{c.thumbS.value=1.08},v=()=>{this.#r=null,g.dragging||(c.thumbS.value=1)},_=w=>{if(this.#t.phase==="setB"){this.#r=null,this.onAbLoopSet?.(this.#t.start,m(w));return}w.target.setPointerCapture(w.pointerId),g.dragging=!0,this._seekFromEvent(w)},b=w=>{this.#t.phase==="setB"?this.#r=m(w):g.dragging&&this._seekFromEvent(w)},x=()=>{g.dragging=!1,c.thumbS.value=1},M=w=>R=>{R.target.setPointerCapture(R.pointerId);let{start:L,end:z}=this.#t,Y=f(R)-Jt(w==="a"?L:z,!0);this.#i={marker:w,grab:Y,start:L,end:z}},C=w=>{let R=this.#i;if(!R)return;let L=Di(f(w)-R.grab,!0),z=this.#t.gap;R.marker==="a"?R.start=Math.min(L,R.end-z):R.end=Math.max(L,R.start+z)},P=()=>{let w=this.#i;w&&(this.#i=null,this.onAbLoopSet?.(w.start,w.end))},O=({label:w,left:R,display:L,onPointerDown:z})=>T(X,{positionType:"absolute",positionLeft:R,positionTop:n,width:Xe,height:Q,backgroundColor:a.bg,borderWidth:1,borderColor:a.border,hover:a.hovBg,alignItems:"center",justifyContent:"center",display:L,pointerEvents:c.abMarkerPE,zIndex:1,zIndexOffset:8,onPointerDown:z,onPointerMove:C,onPointerUp:P,children:T(re,{fontSize:13,fontWeight:"bold",color:a.tint,pointerEvents:"none",children:w})}),S=w=>{w.target.setPointerCapture(w.pointerId),g.panelDragging=!0,g.alpha=.3},D=()=>{g.panelDragging=!1},F=ne(b1,{backgroundColor:a.bg,children:[ne(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:q,height:o,display:c.contentD,children:[T(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:q,height:ve,backgroundColor:a.tint,backgroundOpacity:.85}),T(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:q,height:ve,alignItems:"center",justifyContent:"center",children:T(re,{fontSize:13,fontWeight:"bold",color:a.bg,children:c.bannerT})}),T(X,{positionType:"absolute",positionLeft:0,positionTop:ve,width:Te,height:Ae,backgroundColor:a.bg,hover:a.hovBg,onClick:()=>this.onSceneNav?.(-1)}),T(X,{positionType:"absolute",positionLeft:0,positionTop:ve,width:Te,height:Ae,alignItems:"center",justifyContent:"center",pointerEvents:"none",children:T(j,{src:l.arrL,width:28,height:28})}),T(p,{x:Te,y:ve,w:.5,h:Ae}),ne(X,{positionType:"absolute",positionLeft:Te,positionTop:ve,width:q-Te*2,height:Ae,flexDirection:"column",alignItems:"center",justifyContent:"center",gap:2,overflow:"hidden",children:[T(re,{fontSize:22,color:a.tint,children:c.sceneT}),T(re,{fontSize:10,color:a.tint,opacity:.45,children:c.sceneSub})]}),T(p,{x:q-Te,y:ve,w:.5,h:Ae}),T(X,{positionType:"absolute",positionLeft:q-Te,positionTop:ve,width:Te,height:Ae,backgroundColor:a.bg,hover:a.hovBg,onClick:()=>this.onSceneNav?.(1)}),T(X,{positionType:"absolute",positionLeft:q-Te,positionTop:ve,width:Te,height:Ae,alignItems:"center",justifyContent:"center",pointerEvents:"none",children:T(j,{src:l.arrR,width:28,height:28})}),T(p,{x:0,y:Qt,w:q,h:.5}),e&&ne(vl,{children:[T(X,{positionType:"absolute",positionLeft:0,positionTop:Qt,width:q,height:bt,children:c.slots.map((w,R)=>T(d,{slot:w,index:R},R))}),T(p,{x:0,y:Qt,w:q,h:.5,z:10}),T(p,{x:0,y:r,w:q,h:.5,z:10})]}),T(X,{positionType:"absolute",positionLeft:0,positionTop:r,width:ie,height:i-r,backgroundColor:a.bg,hover:a.hovBg,onClick:()=>this.onPlayPause?.()}),ne(X,{positionType:"absolute",positionLeft:0,positionTop:r,width:ie,height:i-r,flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,pointerEvents:"none",children:[T(j,{display:c.playD,src:l.play,width:20,height:24,marginLeft:2}),T(j,{display:c.pauseD,src:l.pause,width:20,height:24}),T(j,{display:c.spinD,src:l.spin,width:28,height:28,transformRotateZ:c.spinR}),T(re,{fontSize:13,fontWeight:"bold",color:a.tint,display:c.playTextD,children:c.playLbl})]}),T(p,{x:ie,y:r,w:.5,h:s-r}),ne(X,{positionType:"absolute",positionLeft:ie+16,positionTop:r+14,width:240,height:20,flexDirection:"row",alignItems:"center",gap:10,children:[T(re,{fontSize:14,color:a.tint,children:c.timeT}),T(X,{height:18,paddingX:6,alignItems:"center",borderWidth:1,borderColor:a.border,borderOpacity:.6,display:c.spdTagD,children:T(re,{fontSize:10,fontWeight:"bold",color:a.tint,children:c.spdTagT})})]}),T(X,{positionType:"absolute",positionLeft:ue,positionTop:n,width:_t,height:Q,backgroundColor:a.pnl,onPointerEnter:y,onPointerLeave:v,onPointerDown:_,onPointerMove:b,onPointerUp:x}),T(_1,{src:h,positionType:"absolute",positionLeft:ue,positionTop:n,width:_t,height:Q,objectFit:"fill",keepAspectRatio:!1,zIndexOffset:1,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:c.abHoverL,positionTop:n,width:c.abHoverW,height:Q,backgroundColor:a.preview,display:c.abHoverD,zIndex:1,zIndexOffset:2,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:ue,positionTop:n,width:c.abPreW,height:Q,backgroundColor:a.slate,display:c.abOnD,zIndex:1,zIndexOffset:3,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:c.fillL,positionTop:n,width:c.fillW,height:Q,backgroundColor:a.tint,backgroundOpacity:.85,zIndex:1,zIndexOffset:4,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:ue,positionTop:n,width:_t,height:Q,borderWidth:1,borderColor:a.border,borderOpacity:.6,zIndex:1,zIndexOffset:5,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:c.thumbL,positionTop:n,width:Q,height:Q,backgroundColor:a.bg,borderWidth:1,borderColor:a.border,zIndex:1,zIndexOffset:6,transformScaleX:c.thumbS,transformScaleY:c.thumbS,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:c.thumbL,positionTop:n,width:Q,height:Q,alignItems:"center",justifyContent:"center",zIndex:1,zIndexOffset:7,transformScaleX:c.thumbS,transformScaleY:c.thumbS,pointerEvents:"none",children:T(j,{display:c.thumbIconD,src:l.grip,width:tn,height:tn})}),T(O,{label:"A",left:c.abAL,display:c.abOnD,onPointerDown:M("a")}),T(O,{label:"B",left:c.abBL,display:c.abBD,onPointerDown:M("b")}),T(p,{x:0,y:i,w:q,h:.5}),ne(u,{left:0,width:ie,active:c.settingsOnD,onClick:()=>this.onSettingsToggle?.(),children:[T(j,{display:c.settingsOffD,src:l.settings,width:20,height:20}),T(j,{display:c.settingsOnD,src:l.settingsOn,width:20,height:20}),T(re,{fontSize:10,fontWeight:"bold",color:c.settingsTxtC,children:"SETTINGS"})]}),ne(u,{idx:0,onClick:()=>this.onPresetCycle?.(),children:[T(j,{src:l.bulb,width:20,height:20}),T(re,{fontSize:10,fontWeight:"bold",color:a.tint,children:c.presetT})]}),T(p,{x:ie+Ue,y:i,w:.5,h:Le}),ne(u,{idx:1,onClick:()=>this.onMuteToggle?.(),children:[T(j,{display:c.icA,src:l.mute,width:20,height:20}),T(j,{display:c.icB,src:l.vol,width:20,height:20}),T(re,{fontSize:10,fontWeight:"bold",color:a.tint,children:c.muteLbl})]}),T(p,{x:ie+Ue*2,y:i,w:.5,h:Le}),ne(u,{idx:2,onClick:()=>this.onScaleLockToggle?.(),children:[T(j,{src:l.scale,width:20,height:20}),T(re,{fontSize:10,fontWeight:"bold",color:a.tint,children:c.sclLkLbl})]}),T(p,{x:ie+Ue*3,y:i,w:.5,h:Le}),ne(u,{idx:3,active:c.abOnD,onClick:()=>this.onAbLoopToggle?.(),children:[T(j,{display:c.abOffD,src:l.loop,width:20,height:20}),T(j,{display:c.abOnD,src:l.loopOn,width:20,height:20}),T(re,{fontSize:10,fontWeight:"bold",color:c.abTxtC,children:c.abLbl})]}),T(p,{x:ie+Ue*4,y:i,w:.5,h:Le}),ne(u,{idx:4,onClick:()=>this.onLockToggle?.(),children:[T(j,{display:c.lockA,src:l.unlk,width:20,height:20}),T(j,{display:c.lockB,src:l.lock,width:20,height:20}),T(re,{fontSize:10,fontWeight:"bold",color:a.tint,children:c.lockLbl})]}),T(p,{x:ie+Ue*5,y:i,w:.5,h:Le}),ne(u,{idx:5,onClick:()=>this.onReset?.(),children:[T(j,{src:l.reset,width:20,height:20}),T(re,{fontSize:10,fontWeight:"bold",color:a.tint,children:"RESET SCENE"})]}),T(p,{x:ie+Ue*6,y:i,w:.5,h:Le}),ne(u,{idx:6,onClick:()=>this.onExit?.(),children:[T(j,{src:l.exit,width:20,height:20}),T(re,{fontSize:10,fontWeight:"bold",color:a.tint,children:"EXIT"})]}),T(p,{x:0,y:s,w:q,h:.5}),T(X,{positionType:"absolute",positionLeft:0,positionTop:s+1,width:q,height:bl-1,backgroundColor:a.bg,hover:a.hovBg,alignItems:"center",justifyContent:"center",onPointerDown:S,onPointerUp:D,children:T(re,{fontSize:12,color:a.tint,opacity:.45,pointerEvents:"none",children:"DRAG TO MOVE THE MENU"})}),T(X,{positionType:"absolute",positionLeft:q-Kt-4,positionTop:(ve-Kt)/2,width:Kt,height:Kt,borderRadius:Kt/2,backgroundColor:a.bg,backgroundOpacity:.8,borderWidth:1,borderColor:a.border,borderOpacity:.3,hover:{borderOpacity:.7},alignItems:"center",justifyContent:"center",zIndexOffset:10,onClick:()=>this.onClose?.(),children:T(j,{src:l.close,width:12,height:12,pointerEvents:"none"})}),T(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:q,height:.5,backgroundColor:a.border,backgroundOpacity:.3,zIndexOffset:10}),T(X,{positionType:"absolute",positionLeft:0,positionTop:o-.5,width:q,height:.5,backgroundColor:a.border,backgroundOpacity:.3,zIndexOffset:10}),T(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:.5,height:o,backgroundColor:a.border,backgroundOpacity:.3,zIndexOffset:10}),T(X,{positionType:"absolute",positionLeft:q-.5,positionTop:0,width:.5,height:o,backgroundColor:a.border,backgroundOpacity:.3,zIndexOffset:10})]}),T(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:q,height:o,backgroundColor:a.bg,backgroundOpacity:1,display:c.loadingD,alignItems:"center",justifyContent:"center",children:T(j,{src:l.spin,width:64,height:64,transformRotateZ:c.spinR,pointerEvents:"none"})})]});await g.mountReact(F)}};import{computed as Ml,signal as be}from"@preact/signals-core";import{Container as ke,Fullscreen as N1,Svg as F1,Text as an}from"@react-three/uikit";import{Fragment as X1,jsx as J,jsxs as Ui}from"react/jsx-runtime";var Ve=9684710,ln=1122603,tr=4,se=680,qe=72,Mt=56,El=qe+Mt*tr,St=24,Gi=80,er=26,D1=3,z1=40,B1=48,Tl=.85,G1={backgroundColor:1849416},Pl=.8,Xi=.9,Vi=-.1,U1="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z" fill="#93c6e6"/></svg>'),Rl=(t,e)=>{let r=String(t).toUpperCase();return r.length>e?`${r.slice(0,e-2)}...`:r},Cl="CHOOSE WHAT HAPPENS NEXT",cn=class{#e;#n=null;#t=new Array(tr).fill(null);onSelect=null;onDismiss=null;constructor(e){this.#e=new Ee(e,{pixelWidth:se,pixelHeight:El,worldWidth:Pl,worldHeight:Pl*El/se,quadZ:Xi,quadY:Vi,react:!0,cursorFactory:r=>{let n=new r.Mesh(new r.CircleGeometry(5,32),new r.MeshBasicMaterial({color:Ve,transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1}));return n.renderOrder=999,n}}),this.#e.alpha=1,this.#r().catch(r=>{})}get quad(){return this.#e}update({prompt:e,secondsLeft:r,timeoutSec:n}){let i=this.#n;if(!i)return;let s=e?.options??[];i.title.value=Rl(e?.title||Cl,z1),i.rows.value=Math.min(s.length,tr);let o=s.length>0&&r!==null;i.secondsD.value=o?"flex":"none",i.seconds.value=o?`${r} S`:"",i.progressW.value=o?se*Math.min(1,Math.max(0,1-r/n)):0,i.closeD.value=e?.isReopened?"flex":"none";for(let a=0;a<tr;a++){let l=s[a],h=i.options[a],c=!!l&&l.order===e?.selected;h.d.value=l?"flex":"none",l&&(h.lbl.value=Rl(l.label,B1)),h.fillD.value=c?"flex":"none",h.lblD.value=l&&!c?"flex":"none",h.lblActD.value=c?"flex":"none",this.#t[a]=l?.order??null}this.#e.setStateKey(`${e?.title??""}|${e?.selected??""}|${!!e?.isReopened}|${s.length}|${r??""}`)}dispose(){this.#e.dispose()}async#r(){let e=be(0),r=this.#n={title:be(Cl),rows:e,seconds:be(""),secondsD:be("none"),progressW:be(0),closeD:be("none"),options:Array.from({length:tr},()=>({d:be("none"),fillD:be("none"),lbl:be(""),lblD:be("flex"),lblActD:be("none")}))},n=Ml(()=>qe+Mt*e.value),i=Ml(()=>n.value-.5),s=({x:l,y:h,w:c,h:p,display:d})=>J(ke,{positionType:"absolute",positionLeft:l,positionTop:h,width:c,height:p,backgroundColor:Ve,backgroundOpacity:.3,display:d,zIndexOffset:3,pointerEvents:"none"}),o=({row:l,index:h})=>{let c=qe+h*Mt;return Ui(X1,{children:[J(ke,{positionType:"absolute",positionLeft:0,positionTop:c,width:se,height:Mt,backgroundColor:ln,hover:G1,display:l.d,onClick:()=>{let p=this.#t[h];p!=null&&this.onSelect?.(p)}}),J(ke,{positionType:"absolute",positionLeft:0,positionTop:c,width:se,height:Mt,backgroundColor:Ve,backgroundOpacity:Tl,display:l.fillD,zIndexOffset:1,pointerEvents:"none"}),Ui(ke,{positionType:"absolute",positionLeft:St,positionTop:c,width:se-St*2,height:Mt,alignItems:"center",justifyContent:"center",wordBreak:"keep-all",display:l.d,zIndexOffset:2,pointerEvents:"none",children:[J(an,{fontSize:15,fontWeight:"bold",color:Ve,display:l.lblD,children:l.lbl}),J(an,{fontSize:15,fontWeight:"bold",color:ln,display:l.lblActD,children:l.lbl})]}),h>0&&J(s,{x:0,y:c,w:se,h:.5,display:l.d})]})},a=Ui(N1,{backgroundOpacity:0,children:[J(ke,{positionType:"absolute",positionLeft:0,positionTop:0,width:se,height:n,backgroundColor:ln}),J(ke,{positionType:"absolute",positionLeft:St,positionTop:0,width:se-St*2-Gi,height:qe,alignItems:"center",pointerEvents:"none",children:J(an,{fontSize:20,fontWeight:"bold",color:Ve,children:r.title})}),J(ke,{positionType:"absolute",positionLeft:se-St-Gi,positionTop:0,width:Gi,height:qe,alignItems:"center",justifyContent:"flex-end",display:r.secondsD,pointerEvents:"none",children:J(an,{fontSize:20,fontWeight:"bold",color:Ve,children:r.seconds})}),J(ke,{positionType:"absolute",positionLeft:se-St-er,positionTop:(qe-er)/2,width:er,height:er,borderRadius:er/2,backgroundColor:ln,backgroundOpacity:.8,borderWidth:1,borderColor:Ve,borderOpacity:.3,hover:{borderOpacity:.7},alignItems:"center",justifyContent:"center",display:r.closeD,zIndexOffset:10,onClick:()=>this.onDismiss?.(),children:J(F1,{src:U1,width:12,height:12,pointerEvents:"none"})}),J(s,{x:0,y:qe,w:se,h:.5}),J(ke,{positionType:"absolute",positionLeft:0,positionTop:qe,width:r.progressW,height:D1,backgroundColor:Ve,backgroundOpacity:Tl,display:r.secondsD,zIndexOffset:4,pointerEvents:"none"}),r.options.map((l,h)=>J(o,{row:l,index:h},h)),J(s,{x:0,y:0,w:se,h:.5}),J(s,{x:0,y:i,w:se,h:.5}),J(s,{x:0,y:0,w:.5,h:n}),J(s,{x:se-.5,y:0,w:.5,h:n})]});await this.#e.mountReact(a)}};var hn=class{#e;#n;#t;#r=null;#i;#s;#o;constructor(e){this.#e=e,this.#n=new e.Scene,this.#t=new e.Group,this.#n.add(this.#t),this.#i=new e.Vector3,this.#s=new e.Vector3,this.#o=new e.Raycaster}get scene(){return this.#n}get anchor(){return this.#t}get bboxMesh(){return this.#r}get hasBBox(){return!!this.#r}rebuildBBox(e,r){let n=this.#e;this.#r&&(this.#t.remove(this.#r),this.#r.geometry.dispose(),this.#r.material.dispose());let i=(e.minX+e.maxX)/2,s=(e.minY+e.maxY)/2,o=(e.minZ+e.maxZ)/2,a=new n.Box3(new n.Vector3(e.minX,e.minY,e.minZ),new n.Vector3(e.maxX,e.maxY,e.maxZ)).applyMatrix4(new n.Matrix4().fromArray(r)),l=a.getSize(new n.Vector3).max(new n.Vector3(.1,.1,.1)),h=a.getCenter(new n.Vector3),c=new n.BoxGeometry(l.x,l.y,l.z);return this.#r=new n.Mesh(c,new n.MeshBasicMaterial({visible:!1,side:n.DoubleSide})),this.#r.position.copy(h),this.#t.add(this.#r),{cx:i,cy:s,cz:o}}applyTransform(e,r){this.#t.position.set(e[0],e[1],e[2]),this.#t.scale.set(r,r,-r),this.#t.quaternion.identity(),this.#t.updateMatrixWorld(!0)}hitTest(e){if(!this.#r)return!1;let r=e.position,n=e.orientation;return this.#i.set(r.x,r.y,r.z),this.#s.set(-2*(n.w*n.y+n.x*n.z),-2*(n.y*n.z-n.w*n.x),2*(n.x*n.x+n.y*n.y)-1),this.#o.set(this.#i,this.#s),this.#o.intersectObject(this.#r,!1).length>0}dispose(){this.#r&&(this.#t.remove(this.#r),this.#r.geometry.dispose(),this.#r.material.dispose(),this.#r=null)}};var pn=class t{#e;#n;#t;#r;#i;#s;static#o=1.5;static#c=.04;static#l=.15;static#a=4;static#h=20;static#p=.003;static#f=.001;static#d=.7;constructor(e,r){this.#e=e,this.#n=this.#u(),this.#t=this.#u(),this.#r=this.#m(),this.#i=this.#m(),this.#s=new e.Vector3,r.add(this.#n.group,this.#t.group,this.#r,this.#i)}update(e,r,n,i=!0){this.#g(this.#n,this.#r,i?e:null,n?.[0]),this.#g(this.#t,this.#i,i?r:null,n?.[1])}dispose(){for(let e of[this.#n,this.#t])e.mesh.geometry.dispose(),e.mesh.material.dispose();for(let e of[this.#r,this.#i])e.geometry.dispose(),e.material.dispose()}#u(){let e=this.#e,r=t.#a,n=t.#h,i=t.#o,s=t.#c,o=t.#l,a=t.#p,l=t.#f,h=t.#d,c=n+1,p=r+1,d=c*p,u=new Float32Array(d*3),g=new Float32Array(d*4),f=[];for(let b=0;b<c;b++){let x=b/n,M=-s-x*i,C=a+(l-a)*x,P=Math.min(x/o,1),O=1-x,S=h*P*O;for(let D=0;D<=r;D++){let F=D/r*Math.PI*2,w=b*p+D;u[w*3]=Math.cos(F)*C,u[w*3+1]=Math.sin(F)*C,u[w*3+2]=M,g[w*4]=1,g[w*4+1]=1,g[w*4+2]=1,g[w*4+3]=S}}for(let b=0;b<n;b++)for(let x=0;x<r;x++){let M=b*p+x,C=M+1,P=M+p,O=P+1;f.push(M,P,C,C,P,O)}let m=new e.BufferGeometry;m.setAttribute("position",new e.BufferAttribute(u,3)),m.setAttribute("color",new e.BufferAttribute(g,4)),m.setIndex(f);let y=new e.MeshBasicMaterial({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!1,side:e.DoubleSide}),v=new e.Mesh(m,y);v.frustumCulled=!1,v.renderOrder=998;let _=new e.Group;return _.add(v),_.visible=!1,{mesh:v,group:_}}#m(){let e=this.#e,r=new e.RingGeometry(.004,.008,24),n=new e.MeshBasicMaterial({color:16777215,transparent:!0,opacity:.7,depthWrite:!1,depthTest:!1,side:e.DoubleSide}),i=new e.Mesh(r,n);return i.frustumCulled=!1,i.renderOrder=999,i.visible=!1,i}#g(e,r,n,i){if(!n?.active||!n.rayTransform||n.isTransientPointer){e.group.visible=!1,r.visible=!1;return}let s=n.rayTransform.position,o=n.rayTransform.orientation;e.group.position.set(s.x,s.y,s.z),e.group.quaternion.set(o.x,o.y,o.z,o.w),e.group.visible=!0,e.group.updateMatrixWorld(!0);let a=n.triggerPressed??!1;if(e.mesh.material.color.setRGB(a?.4:1,a?.75:1,1),i){let l=this.#s.set(s.x,s.y,s.z).distanceTo(i),h=t.#c+t.#o;e.mesh.scale.z=Math.min(1,l/h),r.position.copy(i),r.quaternion.set(o.x,o.y,o.z,o.w),r.visible=!0,r.updateMatrixWorld(!0)}else e.mesh.scale.z=1,r.visible=!1}};import{Fullscreen as V1}from"@react-three/uikit";import{jsx as $1}from"react/jsx-runtime";var q1=0,W1=.55,H1=4,Y1=3,qi=.7,Wi=0,un=class{#e;constructor(e){this.#e=new Ee(e,{pixelWidth:64,pixelHeight:48,worldWidth:H1,worldHeight:Y1,quadZ:qi,quadY:Wi,react:!0}),this.#e.alpha=W1,this.#e.mountReact($1(V1,{backgroundColor:q1})).catch(r=>{})}get quad(){return this.#e}dispose(){this.#e.dispose()}};var Hi=(t,e,r)=>Math.min(Math.max(t,e),r),j1=t=>t<=0?0:t>=1?1:t,dn=(t,e)=>e||!t?t:{...t,rayTransform:null},rr=t=>t?.menuPressed?{...t,menuPressed:!1}:t,Et=Object.keys(kt),Ll=t=>!Number.isFinite(t)||t<0?"0:00":`${~~(t/60)}:${String(~~t%60).padStart(2,"0")}`,Yi=t=>t.toUpperCase(),Al=t=>Math.max(.1,t*.01),Tt=class{xrFeatures=["hand-tracking"];#e;#n;#t=null;#r=null;#i=null;#s=null;#o=!1;#c=null;#l=!1;#a=null;#h=null;#p=null;#f=null;#d=null;#u=null;#m=null;#g=0;#b=0;#y=0;#_=Et.indexOf("off");#v=Yi("off");#P=1;#w=!0;#R=!0;#x="off";#S=[];#E=0;#M=!0;#C=null;#T=null;#O=null;#L=null;#k=null;#A=null;#B=null;#F=null;#q=null;#U=null;#I=null;#X=null;#N=null;constructor(e,{rays:r=!0}={}){this.#e=e,this.#n=r}get manipulator(){return this.#a}set manipulator(e){this.#a=e}get uiActive(){return this.#G?!0:!this.#M&&!!(this.#t?.quad.interacting||this.#r?.quad.interacting)}get uiDragging(){if(this.#M)return!1;let e=this.#t?.quad;return(e?.dragging||e?.panelDragging)??!1}get quads(){return this.#z}get#D(){return[this.#t?.quad,this.#r?.quad,this.#i?.quad].filter(Boolean)}get#z(){return[this.#t?.quad,this.#r?.quad,this.#s?.quad,this.#i?.quad].filter(Boolean)}set sources(e){this.#S=e??[],this.#E=Math.min(this.#E,Math.max(0,this.#S.length-1))}get sources(){return this.#S}set sceneIndex(e){this.#S.length&&(this.#E=Math.max(0,Math.min(this.#S.length-1,e)),this.#M=!0)}get sceneIndex(){return this.#E}set onSceneChange(e){this.#L=e}get onSceneChange(){return this.#L}set onPresetChange(e){this.#O=e}get onPresetChange(){return this.#O}set boundaryVisible(e){this.#w=e}get boundaryVisible(){return this.#w}set onBoundaryToggle(e){this.#k=e}get onBoundaryToggle(){return this.#k}set raysVisible(e){this.#R=e}get raysVisible(){return this.#R}set scenario(e){let r=!!e?.prompt&&!this.#T?.prompt,n=!e?.prompt&&!!this.#T?.prompt;this.#T=e,r?this.#V():n&&(this.#i?.quad.hide(),this.#s?.quad.hide(),this.#W(!1)),this.#Y()}get scenario(){return this.#T}set bannerText(e){this.#C=e}get bannerText(){return this.#C}set eventLogger(e){this.#A=e}get eventLogger(){return this.#A}syncPreset(e){let r=Et.indexOf(e);r<0||(this.#_=r,this.#v=Yi(e))}onSource(e){this.#h=e,this.#M=!!e}onReady({source:e}){this.#h=e}async onXRStart({app:e,xr:r,player:n,gpu:i,source:s,manipulator:o=null}){this.#p=e,this.#h=s,o&&(this.#a=o),await this.init(n,r.session,r.binding,r.space,r.gl,i)}onXRFrame(e){e.manipulator&&!this.#a&&(this.#a=e.manipulator,this.#N&&this.#a.setOverlay(this.#N)),this.frame(e.dt,e.frame,e.pose,e.player,e.hands);for(let r of this.#z)r.layer&&(r.visible||r.placing)&&e.layers.push(r.layer)}onXRDraw(e){if(e.pass==="view")this.renderView(e.renderPass,e.view,e.projection,e.sub,e.eye);else if(e.pass==="views")this.renderViews(e.eyes,e.frame);else if(e.pass==="eye"){let{gl:r,framebuffer:n,view:i,viewport:s}=e;this.renderEye(r,n,i,s.x,s.y,s.width,s.height)}}onXRReset(){this.onRefReset()}onXREnd(){this.dispose()}async init(e,r,n,i,s,o=null){this.#f=e,this.#m=o?.device??null;let a=this.#e,l=!!this.#T;this.#t=new wt(a,{strip:l}),this.#r=new Jr(a,{boundary:!!this.#k,rays:this.#n}),l&&(this.#i=new cn(a),this.#s=new un(a)),this.#B=new a.Vector3,this.#F=new a.Vector3,this.#q=new a.Quaternion,this.#U=[new a.Vector3,new a.Vector3],this.#I=new a.Vector3,this.#K(e,r);let h=this.#n?new hn(a):null;this.#N=h,h&&(this.#a?.setOverlay(h),this.#X=new pn(a,h.scene)),this.#te(e,Et[this.#_],this.#P),o&&h?this.#u=new ft(a,o.device,o.format):h&&s&&(this.#d=new dt(a),this.#d.init(s));let c=await Promise.all([this.#t.quad.init(r,n,i,s,o),this.#r.quad.init(r,n,i,s,o),this.#s?.quad.init(r,n,i,s,o),this.#i?.quad.init(r,n,i,s,o)]);return this.#T?.prompt&&this.#V(),this.#g=setTimeout(()=>{this.#l=!0,this.#Y()},1e3),c.filter(Boolean)}frame(e,r,n,i,s=null){this.#ne(i);let o=this.#t?.quad,a=s?.left??this.#a?.leftHand,l=s?.right??this.#a?.rightHand;o?.updatePosition(n),this.#r&&this.#$(o,n),this.#i&&this.#j(n),this.#Z(n,a,l),o?.panelDragging&&this.#a?.reset(),this.#z.some(h=>h.visible||h.placing)&&(this.#ie(e,i),this.#t?.render(e)),this.#se(e);for(let h of this.#z)(!this.#m||h.projected)&&h.drawContent(r)}renderEye(e,r,n,i,s,o,a){for(let l of this.#z)l.renderEye(e,n,i,s,o,a);!this.#d||!this.#N||this.#d.renderEye(this.#N.scene,e,r,n,i,s,o,a,{scissor:!0,clearDepth:!0})}renderView(e,r,n,i,s){for(let o of this.#z)o.renderPass(e,r,n,i,s);!this.#u||!this.#N||this.#u.renderPass(e,r,n,i,this.#N.scene,s)}renderViews(e,r){if(!this.#m)return;let n=null,i=()=>n??=this.#m.createCommandEncoder({label:"XRQuads"});for(let s of this.#z)s.projected||s.drawContent(r,i);n&&this.#m.queue.submit([n.finish()])}onRefReset(){this.#t?.quad.recenter(),this.#s?.quad.visible&&this.#s.quad.show(),this.#i?.quad.visible&&(this.#o=!0,this.#i.quad.show())}dispose(){clearTimeout(this.#g),this.#l=!1,this.#x!=="off"&&this.#ee(this.#f),this.#X?.dispose(),this.#X=null,this.#N?.dispose(),this.#N=null,this.#d?.dispose(),this.#d=null,this.#t?.quad.dispose(),this.#t=null,this.#r?.dispose(),this.#r=null,this.#i?.dispose(),this.#i=null,this.#s?.dispose(),this.#s=null,this.#o=!1,this.#W(!1),this.#c=null,this.#u?.dispose(),this.#u=null,this.#m=null,this.#a?.setOverlay(null),this.#a=null,this.#b=0}get#G(){return!!this.#i?.quad.visible}#V(){this.#o=!0,this.#i?.quad.show(),this.#s?.quad.show(),this.#W(!0)}#W(e){let r=this.#a;r&&(e?(this.#c===null&&(this.#c=r.locked),r.locked=!0):this.#c!==null&&(r.locked=this.#c,this.#c=null))}#Y(){!this.#l||this.#T?.prompt?.isStart||(this.#l=!1,this.#t?.quad.show())}#$(e,r){let n=this.#r.quad;n.visible&&!e?.visible&&n.hide(),n.updatePosition(r),n.visible&&e&&this.#r.placeBeside(e)}#j(e){let r=this.#i.quad,n=this.#s?.quad;n&&e&&(n.updatePosition(e),n.visible&&Ri(n,e,qi,Wi));let i=r.placing;r.updatePosition(e),i&&this.#o&&e&&(this.#o=!1,Ri(r,e,Xi,Vi))}#Z(e,r,n){let i=this.#t?.quad,s=this.#r?.quad,o=this.#i?.quad,a=this.#G,{held:l,left:h,right:c}=this.#H(r,n),p=(g,f)=>l?l===f:g?.quad===f,d=g=>({left:h?.quad===g?h.hit:null,right:c?.quad===g?c.hit:null}),u=(g,f)=>a?rr(dn(g,!1)):dn(g,f);i?.handleInput(u(r,p(h,i)),u(n,p(c,i)),e,d(i)),s?.handleInput(rr(u(r,p(h,s))),rr(u(n,p(c,s))),e,d(s)),o?.handleInput(rr(dn(r,p(h,o))),rr(dn(n,p(c,o))),e,d(o)),this.#X?.update(r,n,[h?.point??null,c?.point??null],this.#R&&!!(i?.visible||o?.visible))}#H(e,r){let n=this.#G?[this.#i.quad]:this.#D.filter(a=>a.visible);if(!n.length)return{held:null,left:null,right:null};let i=n.find(a=>a.panelDragging||a.dragging)??null,s=i?[i]:n,o={held:i,left:null,right:null};for(let[a,l]of[["left",e],["right",r]]){if(!l?.active||!l.rayTransform||l.held)continue;let h=l.rayTransform.position,c=l.rayTransform.orientation;this.#B.set(h.x,h.y,h.z),this.#F.set(0,0,-1).applyQuaternion(this.#q.set(c.x,c.y,c.z,c.w));let p=a==="left"?0:1,d=null;for(let u of s){let g=u.hitTest(this.#B,this.#F,this.#I);!g||d&&g.distance>=d.hit.distance||(this.#U[p].copy(this.#I),d={quad:u,hit:g,point:this.#U[p]})}o[a]=d}return o}#K(e,r){let n=this.#t,i=this.#r;n.onPlayPause=()=>{if(e?.isBuffering)return;let s=e?.clock?.playing??!1;s?e.pause():e.play(),this.#A?.event?.("play_pause",{playing:!s})},n.onSeek=s=>{e?.seek?.(s*(e?.duration??0)),this.#A?.event?.("seek",{position:s})},n.onPresetCycle=()=>{let s=Et[(this.#_+1)%Et.length];this.#te(e,s,this.#P),this.#O?.(s),this.#A?.event?.("preset_cycle",{preset:s})},n.onExit=()=>{this.#A?.event?.("exit"),r?.end()},n.onClose=()=>n.quad.hide(),n.onSceneNav=s=>{let o=this.#T;if(o){this.#A?.event?.("scene_nav",{dir:s}),s>0?o.stepForward():o.stepBack();return}if(!this.#S.length)return;let a=Hi(this.#E+s,0,this.#S.length-1);a!==this.#E&&(this.#E=a,this.#M=!0,this.#L?.(this.#S[a],a),this.#A?.event?.("scene_nav",{index:a,label:this.#S[a]?.label,dir:s}))},n.onSceneSelect=s=>{this.#A?.event?.("scene_select",{order:s}),this.#T?.goTo(s)},n.onSceneAction=s=>{this.#A?.event?.("scene_action",{order:s}),this.#T?.reopenFork(s)},this.#i&&(this.#i.onSelect=s=>{this.#A?.event?.("prompt_select",{order:s}),this.#T?.choose(s)},this.#i.onDismiss=()=>{this.#A?.event?.("prompt_dismiss"),this.#T?.dismissPrompt()}),n.onSettingsToggle=()=>{i.quad.visible?i.quad.hide():i.quad.show()},i.onClose=()=>i.quad.hide(),i.onSpeedSelect=s=>{e?.setSpeed(s),this.#A?.event?.("speed",{speed:s})},i.onBoundaryToggle=()=>{this.#w=!this.#w,this.#k?.(this.#w),this.#A?.event?.("boundaries_toggle",{shown:this.#w})},i.onRaysToggle=()=>{this.#R=!this.#R,this.#A?.event?.("rays_toggle",{shown:this.#R})},n.onMuteToggle=()=>{let s=!(this.#p?.audioEnabled??!1);s?this.#p?.enableAudio():this.#p?.disableAudio(),this.#A?.event?.("mute_toggle",{muted:!s})},n.onReset=()=>{this.#a?.resetToInitial(),this.#A?.event?.("reset")},n.onLockToggle=()=>{this.#a&&(this.#a.locked=!this.#a.locked,this.#A?.event?.("lock_toggle",{locked:this.#a.locked}))},n.onAbLoopToggle=()=>{this.#x==="off"?this.#Q(e):this.#ee(e),this.#A?.event?.("ab_loop_toggle",{enabled:this.#x!=="off"})},n.onAbLoopSet=(s,o)=>{if(this.#x==="off")return;let a=e.duration;this.#J(e,s*a,o*a),this.#x="active",this.#A?.event?.("ab_loop_set",e.clock.range)},n.onScaleLockToggle=()=>{this.#a&&(this.#a.scaleLocked=!this.#a.scaleLocked,this.#A?.event?.("scale_lock_toggle",{scaleLocked:this.#a.scaleLocked}))}}#Q(e){let r=e?.duration??0;r<=0||(this.#J(e,e.clock.time,r),this.#x="setB")}#J(e,r,n){let i=e.duration,s=Al(i),o=Hi(r,0,i-s);e.loop(o,Hi(n,o+s,i))}#ee(e){e?.unloop?.(),this.#x="off"}#te(e,r,n=1){let i=Et.indexOf(r);if(i<0)return;this.#_=i,this.#v=Yi(r);let s=kt[r];s?e?.setEnvLighting?.(fr(s),n):e?.clearEnvLighting?.()}get#re(){return{locked:this.#a?.locked??!1,scaleLocked:this.#a?.scaleLocked??!0}}#ne(e){!this.#M||!e.isReady||(this.#M=!1,this.#x="off")}#ie(e,r){let n=!(this.#p?.audioEnabled??!1),i=r?.clock?.speed??1,s=this.#S.length?`${this.#E+1}/${this.#S.length}`:"1/1",o=(this.#S[this.#E]?.label??this.#h?.label??"SCENE").toUpperCase();if(this.#M)this.#t?.update({loading:!0,muted:n,...this.#re,sceneText:s,sceneLabel:o,bannerText:this.#C,scenario:this.#T});else{let a=r?.isBuffering??!1,l=r?.duration??0;l>0&&(this.#y=l);let h=this.#y,c=r?.clock?.time??0,p=u=>u/(h||1),d=r?.clock?.looped?r.clock.range:{start:0,end:h||1};this.#t?.update({loading:!1,playing:r?.clock?.playing??!1,spinning:a,buffering:a,progress:j1(p(c)),timeText:`${Ll(c)} / ${Ll(h)}`,presetName:this.#v,muted:n,...this.#re,speed:i,settingsOpen:!!this.#r?.quad.visible,abLoop:{phase:this.#x,start:p(d.start),end:p(d.end),gap:p(Al(h))},sceneText:s,sceneLabel:o,bannerText:this.#C,scenario:this.#T})}this.#r?.update({speed:i,slowMo:this.#S[this.#E]?.slowMo??this.#h?.slowMo,boundary:this.#w,rays:this.#R}),this.#i?.update({prompt:this.#T?.prompt??null,secondsLeft:this.#T?.secondsLeft??null,timeoutSec:this.#T?.choiceTimeoutSec??1})}#se(e){if(this.#G)return;if(this.#b>0){this.#b-=e;return}let r=this.#a?.leftHand.microSwipe||this.#a?.rightHand.microSwipe;r&&(this.#b=.45,this.#t?.onSceneNav(r))}};import{useState as Z1}from"react";import*as K1 from"three";function $i(){let[t]=Z1(()=>new mt(K1));return t}import{useEffect as kl,useRef as Q1,useState as J1}from"react";function ji(t,e,r){let[n,i]=J1(!1);kl(()=>{let a=t.current;if(!a)return;let l=()=>i(!0),h=c=>{c.touches.length>1&&l()};return a.addEventListener("pointerdown",l),a.addEventListener("wheel",l),a.addEventListener("touchmove",h),()=>{a.removeEventListener("pointerdown",l),a.removeEventListener("wheel",l),a.removeEventListener("touchmove",h)}},[t]);let s=Q1(e);return kl(()=>{s.current!==e&&(s.current=e,i(!1))},[e]),{hasInteracted:n,resetView:()=>{r.reset(),i(!1)}}}import{useEffect as ef,useState as tf}from"react";var rf=500;function Zi(t,e=rf){let[r,n]=tf(!1);return ef(()=>{if(!t){n(!1);return}let i=setTimeout(()=>n(!0),e);return()=>clearTimeout(i)},[t,e]),t&&r}import{useEffect as nf,useRef as sf}from"react";var nr=(t,e,r)=>{let n=sf(r);n.current=r,nf(()=>{if(!e)return;let i=o=>{t.current?.contains(o.target)||n.current()},s=o=>{o.code==="Escape"&&n.current()};return document.addEventListener("pointerdown",i),document.addEventListener("keydown",s),()=>{document.removeEventListener("pointerdown",i),document.removeEventListener("keydown",s)}},[t,e])};import{useEffect as of,useRef as af,useState as lf}from"react";var cf=2e3;function Ki({coreError:t,interactionError:e,isSceneReady:r,currentSource:n,open:i,clearError:s}){let[o,a]=lf(null),l=af(new WeakMap);e?.phase&&l.current.set(e.error,e.phase);let h=t&&e?.error===t?e.phase:t?l.current.get(t):void 0,c=t?{error:t,phase:h}:e,p=c?la(c.error,r,c.phase):null,d=p?.presentation==="blocking",u=p?.presentation==="toast"&&p.cause!==o?p:null,g=u?.cause??null;return of(()=>{if(!g)return;let y=setTimeout(()=>{a(g),s()},cf);return()=>clearTimeout(y)},[g,s]),{playerError:p,isBlocking:!!d,toast:u,retry:()=>n?i(n):window.location.reload(),dismiss:()=>{u&&a(u.cause),s()}}}import{useCallback as hf,useLayoutEffect as pf,useState as uf}from"react";function Qi(t){let[e,r]=uf(!1),n=hf(async()=>{!t.current||typeof document>"u"||r(i=>!i)},[t]);return pf(()=>{let i=t.current;if(!e||!i||typeof document>"u")return;let s=document.documentElement.style.overflow;document.documentElement.style.overflow="hidden";let o=typeof i.showPopover=="function";if(o){i.setAttribute("popover","manual");try{i.showPopover()}catch{i.removeAttribute("popover")}}let a=l=>{l.key!=="Escape"||l.defaultPrevented||(l.preventDefault(),l.stopPropagation(),r(!1))};return window.addEventListener("keydown",a,!0),()=>{if(window.removeEventListener("keydown",a,!0),document.documentElement.style.overflow=s,o){try{i.hidePopover()}catch{}i.removeAttribute("popover")}}},[e,t]),{isFullscreen:e,toggleFullscreen:n}}import{useRef as df}from"react";function Ol(t){return{url:`${Fr}${t.name}`,label:t.name,file:t,...ei(t.name)}}async function ff(t){return Jn(t.name)?Ol(await t.getFile()):{url:`${Fr}${t.name}`,label:t.name,file:t,...ei(t.name)}}function mf(){return typeof window>"u"?null:window.showOpenFilePicker??null}async function Il(t,e,r){let n=t.find(o=>!o.name.endsWith(Nr));if(!n)return null;let i=t.find(o=>o.name===n.name+Nr),s=await e(n);return i?{...s,head:await(await r(i)).arrayBuffer()}:s}function gf(t){return t instanceof DOMException&&t.name==="AbortError"}function yf(t){let e=[...t.currentTarget.files??[]];return t.currentTarget.value="",Il(e,Ol,r=>r)}function Ji({localFiles:t,logger:e,reportError:r,playlist:n,clearError:i}){let s=df(null),o=!!t,a=c=>{i();let p=[...n.sources,c];n.setSources(p),n.goTo(p.length-1),e.event?.("local_file_open",{label:ae(c)})};return{enabled:o,fileInputProps:{ref:s,multiple:!0,onChange:async c=>{try{let p=await yf(c);p&&a(p)}catch(p){r(De(p),{phase:"local-file"})}}},localLabel:ta,openLocalFile:async()=>{if(!o)return;let c=mf();if(!c){s.current?.click();return}try{let p=await c({multiple:!0}),d=await Il(p,ff,u=>u.getFile());d&&a(d)}catch(p){gf(p)||r(De(p),{phase:"local-file"})}}}}import{useRef as es}from"react";function ts(t){let{containerRef:e,muted:r=!1,moduleFactory:n,overlay:i,boundaryRenderer:s,xrBackend:o,xrScale:a,eventLogger:l,onReady:h,onProgress:c,onModeChange:p,onXRStart:d,onXREnd:u,onSceneEnd:g}=t,f=es({onReady:h,onProgress:c,onModeChange:p,onXRStart:d,onXREnd:u});f.current={onReady:h,onProgress:c,onModeChange:p,onXRStart:d,onXREnd:u};let m=es(null),y=es(!1),v=Rr({containerRef:e,moduleFactory:n,moduleUrl:n?void 0:sa(),overlay:i,boundaryRenderer:s,xrBackend:o,xrScale:a,eventLogger:l,onReady(){y.current||(y.current=!0,r||m.current?.app?.enableAudio()),f.current.onReady?.()},onProgress:b=>f.current.onProgress?.(b),onModeChange:(b,x)=>f.current.onModeChange?.(b,x),onXRStart:()=>f.current.onXRStart?.(),onXREnd:()=>f.current.onXREnd?.()});m.current=v;let _=Lr(v,{onSceneEnd:g});return{gracia:v,playlist:_}}import{useCallback as rs,useMemo as Nl,useState as xf}from"react";function vf(t){switch(t){case"init":case"load":case"xr":case"streaming":case"scenario":case"fullscreen":case"local-file":return t;default:return}}function ns(t,e){let[r,n]=xf(null),i=Nl(()=>_a(t,e),[t,e]),s=rs((h,c)=>{n({error:h,phase:vf(c?.phase)})},[]),o=Nl(()=>({event:(h,c)=>i.event?.(h,c),error:(h,c)=>{s(h,c),i.error?.(h,c)}}),[i,s]),a=rs((h,c)=>{s(h,c),i.error?.(h,c)},[i,s]),l=rs(()=>n(null),[]);return{interactionError:r,logger:o,reportError:a,clearError:l}}import{useEffect as Dl,useRef as Lf}from"react";import{useEffect as bf,useRef as _f}from"react";function is({isInitialized:t,sources:e,streaming:r,scenario:n,playlist:i,reportError:s}){let o=_f(s);o.current=s,bf(()=>{if(!t)return;let a=!1,l=h=>{if(a||h.length===0)return;let c=qt(h,n),p=c.isBranching?da(c):[];if(p.length){o.current(new Error(`Invalid scenario: ${p.join("; ")}`),{phase:"scenario"});return}let d=ma(h,n);i.setSources(d);let u=ga(d,n);u!==null&&i.goTo(u)};if(r?.length){let h=new AbortController;return We(r,oa(),h.signal).then(c=>l(ha(c,r))).catch(c=>{!a&&!h.signal.aborted&&o.current(De(c),{phase:"streaming"})}),()=>{a=!0,h.abort()}}l(e)},[t,e,r,n,i.setSources,i.goTo])}import{useCallback as Pe,useEffect as ir,useMemo as fn,useRef as mn,useState as ss}from"react";var os=15,wf=.3;function as({playlist:t,pack:e,timeLeft:r,onFork:n,onHold:i,onChoose:s,onDismiss:o}){let{sources:a,index:l,goTo:h}=t,c=fn(()=>qt(a,e),[a,e]),p=c?.order??[],d=l>=0?p[l]??l:-1,u=Pe(A=>h(p.indexOf(A)),[h,p]),[g,f]=ss([-1]),[m,y]=ss(null),[v,_]=ss(null);ir(()=>{f([-1]),y(null)},[a]);let b=mn(m);b.current=m;let x=mn(o);x.current=o;let M=mn(i);M.current=i,ir(()=>{l<0||!c||(f(A=>{let{scenes:G,openFork:N}=Wt(c,A);return G.includes(d)?A:N!==null&&xe(c,N).next.includes(d)?A.includes(N)?[...A,d]:[...A,N,d]:ni(c,-1,d)??[-1,d]}),b.current&&(y(null),x.current?.()))},[l,d,c]);let C=Pe(A=>{let G=a[p.indexOf(A)];return(c?xe(c,A)?.scenarioName:void 0)||(G?ae(G):`Scene ${A+1}`)},[c,a,p]),P=Pe((A,G=!1)=>{let N=c?xe(c,A):void 0;if(!c||!N||N.next.length<2)return;let $=He(c,g,A);y({from:A,...N.modalTitle&&{title:N.modalTitle},options:fa(c,A,C),...$!==void 0&&{selected:$},...G&&{isReopened:!0}}),n?.(A,G)},[c,g,C,n]),O=Pe(A=>P(A,!0),[P]),S=Pe(()=>{y(null),o?.()},[o]),D=Pe(A=>{let G=c?xe(c,A)?.next:void 0;if(!c||!G?.length)return;if(G.length===1){u(G[0]);return}let N=He(c,g,A);if(N!==void 0){u(N);return}M.current?.(),b.current?.from!==A&&P(A)},[c,g,u,P]),F=Pe(A=>{c?.isBranching&&D(c.order[A]??A)},[c,D]),w=Pe((A,G=!1)=>{let N=m?.from;N!==void 0&&(G||s?.(N,A,c?xe(c,A)?.scenarioName:void 0),f($=>{let Oe=$.indexOf(N);if(Oe>=0)return[...$.slice(0,Oe+1),A];if(!c)return[...$,N,A];let{scenes:et}=Wt(c,$);return et.includes(N)?$[$.length-1]===N?[...$,A]:[...$,N,A]:[...ni(c,-1,N)??[-1,N],A]})),y(null),u(A)},[m,c,u,s]);ir(()=>{!c||l<0||b.current||r===void 0||r>wf||He(c,g,d)===void 0&&P(d)},[c,l,d,g,r,P]),ir(()=>{!c||l>=0||b.current||Wt(c,g).openFork===-1&&P(-1)},[c,l,g,P]);let R=mn(w);R.current=w,ir(()=>{if(!m||m.isReopened){_(null);return}_(os);let A=setInterval(()=>_(N=>N===null?null:Math.max(0,N-1)),1e3),G=setTimeout(()=>R.current(m.options[0].order,!0),os*1e3);return()=>{clearInterval(A),clearTimeout(G)}},[m]);let L=fn(()=>c?ya(c,g,d,m?.from).map(A=>{if(A.isFork)return{...A,question:xe(c,A.forkFrom)?.modalTitle,answer:A.taken===void 0?void 0:C(A.taken)};let G=a[c.order.indexOf(A.order)];return A.order===void 0||!G?A:{...A,title:ae(G)}}):[],[c,g,d,m?.from,C,a]),z=fn(()=>c?Wt(c,g):null,[c,g]),Y=fn(()=>m&&{...m,isStart:m.from===-1},[m]),ee=Pe(()=>{let A=z?.scenes.indexOf(d)??-1;z&&A>0&&u(z.scenes[A-1])},[z,d,u]),Ce=Pe(()=>{b.current||D(d)},[D,d]);return{isInteractive:!!c?.isBranching,chips:L,prompt:Y,secondsLeft:v,choiceTimeoutSec:os,stepBack:ee,stepForward:Ce,choose:w,reopenFork:O,dismissPrompt:S,goTo:u,handleSceneEnd:F}}import{useEffect as Sf,useRef as Fl}from"react";function ls({currentSource:t,index:e,onSceneChange:r}){let n=Fl(r);n.current=r;let i=Fl(null);Sf(()=>{if(!t||e<0)return;let s=`${e}:${ae(t)}`;i.current!==s&&(i.current=s,n.current?.(t,e))},[t,e])}import{useEffect as Mf,useState as Ef}from"react";var Tf=500;function cs(t,e,r){let[n,i]=Ef(!1),s=lt(t.mode)?t.mode:null;Mf(()=>{(!s||!t.xr.isActive)&&i(!1)},[s,t.xr.isActive]);let o=c=>{r(),i(!0),t.xr.setMode(c).catch(p=>{i(!1),e(De(p),{phase:"xr",target:c})})},a=()=>{i(!1),t.xr.setMode(ye.PW).catch(c=>{e(De(c),{phase:"xr",target:ye.PW})})},h=Zi(n&&!t.error,Tf)&&t.xr.isActive?s:null;return{enter:o,exit:a,activeScreenMode:h}}import{useRef as Pf}from"react";import*as Rf from"three";function Cf(t){if(t===!1)return null;let{bannerText:e="EARLY BETA"}=t??{};try{let r=new Tt(Rf);return r.bannerText=e,r}catch{return null}}function hs(t){let e=Pf(void 0);return e.current===void 0&&(e.current=Cf(t)),e.current}function ps(t,e){let{sources:r=[],streaming:n,scenario:i,muted:s=!1,cameraControls:o=!1,sceneSelector:a,moduleFactory:l,onReady:h,onProgress:c,onModeChange:p,onXRStart:d,onXREnd:u,onSceneChange:g,onError:f,eventLogger:m,localFiles:y,xrOverlay:v,xrBackend:_,xrScale:b}=t,x=hs(v),M=$i(),{interactionError:C,logger:P,reportError:O,clearError:S}=ns(m,f);Dl(()=>{zr()},[]);let D=Lf(()=>{}),{gracia:F,playlist:w}=ts({containerRef:e.container,muted:s,moduleFactory:l,overlay:x,boundaryRenderer:M,xrBackend:_,xrScale:b,eventLogger:P,onReady:h,onProgress:c,onModeChange:p,onXRStart:d,onXREnd:u,onSceneEnd:(pr,tt)=>D.current(tt)});is({isInitialized:F.isInitialized,sources:r,streaming:n,scenario:i,playlist:w,reportError:O});let R=F.isContentReady&&!F.isLoading,{playback:L}=F,z=as({playlist:w,pack:i,timeLeft:R&&L.duration>0?L.duration-L.currentTime:void 0,onFork:(pr,tt)=>{tt&&L.pause(),P.event?.("scenario_prompt",{from:pr,reopened:tt})},onHold:()=>{L.pause(),F.player?.seek(L.duration)},onChoose:(pr,tt,yc)=>P.event?.("scenario_choose",{from:pr,to:tt,scenarioName:yc}),onDismiss:()=>L.play()});D.current=z.handleSceneEnd,Dl(()=>{x&&(x.scenario=z.isInteractive?z:null)}),ls({currentSource:w.currentSource,index:w.index,onSceneChange:g});let{fileInputProps:Y,enabled:ee,localLabel:Ce,openLocalFile:A}=Ji({localFiles:y,logger:P,reportError:O,playlist:w,clearError:S}),{isFullscreen:G,toggleFullscreen:N}=Qi(e.root),{playerError:$,isBlocking:Oe,toast:et,retry:fc,dismiss:mc}=Ki({coreError:F.error,interactionError:C,isSceneReady:R,currentSource:w.currentSource,open:F.open,clearError:S}),gc=!$&&!z.prompt&&(!F.isInitialized||!R),Mn=cs(F,O,S);return{contextValue:{gracia:F,playlist:w,scenario:z,config:{sceneSelector:a,cameraControls:o},refs:e,presentation:{isBusy:gc,isSceneReady:R,isBlocking:Oe,playerError:$,toast:et,retry:fc,dismiss:mc},shell:{isFullscreen:G,toggleFullscreen:N,localFilesEnabled:ee,fileInputProps:Y,openLocalFile:A,localLabel:Ce},xr:{enter:Mn.enter,exit:Mn.exit,activeScreenMode:Oe?null:Mn.activeScreenMode}},gracia:F,playlist:w,openLocalFile:A,toggleFullscreen:N}}import{useEffect as zl,useRef as Bl,useState as Af}from"react";import{jsx as oe,jsxs as sr}from"react/jsx-runtime";var kf=t=>{let e=r=>{let n=t.sources[r];return String(n.id??n.url??r)};return{segments:t.sources.map((r,n)=>({key:e(n),isActive:n===t.index})),rows:t.sources.map((r,n)=>({key:e(n),marker:Fe(r)?oe(Ne,{}):n+1,title:ae(r),isActive:n===t.index,select:()=>t.goTo(n)})),hasPrev:t.hasPrev,hasNext:t.hasNext,prev:t.prev,next:t.next}},Of=t=>{let e=t.chips.filter(a=>a.order!==void 0||a.isFork),r=e.findIndex(a=>a.isActive),i=e.some(a=>a.isFork&&a.taken===void 0)?t.chips:e,s=0,o=i.map((a,l)=>a.isFork?{key:`fork-${a.forkFrom}`,marker:oe(Jo,{}),title:a.question||"Choose what happens next",detail:a.branchNumber===void 0?"Not chosen":String(a.branchNumber),hint:a.answer,isActive:!!a.isOpen,select:()=>t.reopenFork(a.forkFrom)}:(s+=1,a.order===void 0?{key:`blank-${l}`,marker:s,title:"\u2013",isActive:!1,isBlank:!0,select:()=>{}}:{key:String(a.order),marker:a.label,title:a.title??`Scene ${a.label}`,isActive:!!a.isActive,select:()=>t.goTo(a.order)}));return{segments:i.map((a,l)=>({key:a.order===void 0?`blank-${l}`:String(a.order),isActive:!!a.isActive,isBlank:a.order===void 0,isFork:a.isFork})).filter(a=>!a.isFork),rows:o,hasPrev:r>0&&e.slice(0,r).some(a=>a.order!==void 0),hasNext:r>=0&&r<e.length-1,prev:t.stepBack,next:t.stepForward}},us=()=>{let{playlist:t,scenario:e}=H(),r=Bl(null),n=Bl(t.index),[i,s]=Af(!1),o=t.currentSource,a=o?ae(o):"Select scene",l=t.total>1,h=e.isInteractive?Of(e):kf(t);return zl(()=>{n.current!==t.index&&(n.current=t.index,s(!1))},[t.index]),zl(()=>{if(!i)return;let c=p=>{r.current&&!r.current.contains(p.target)&&s(!1)};return document.addEventListener("click",c),()=>document.removeEventListener("click",c)},[i]),sr("div",{ref:r,className:"gr-player__scene",children:[sr("div",{className:"gr-player__scene-inner",children:[sr("button",{className:"gr-player__scene-main",type:"button",disabled:!l,onClick:()=>s(!i),"aria-haspopup":"menu","aria-expanded":i,children:[oe(Ko,{}),sr("span",{className:"gr-player__scene-main-copy",children:[oe("span",{className:"gr-player__scene-copy",children:oe("span",{className:"gr-player__scene-label",children:a})}),l&&oe("span",{className:"gr-player__scene-segments","aria-hidden":"true",children:h.segments.map(c=>oe("span",{className:Z("gr-player__scene-segment",c.isActive&&"is-active",c.isBlank&&"gr-player__scene-segment--blank")},c.key))})]})]}),oe("button",{className:"gr-player__scene-nav",type:"button",disabled:!h.hasPrev,onClick:()=>h.prev(),"aria-label":"Previous scene",children:oe(Or,{})}),oe("button",{className:"gr-player__scene-nav",type:"button",disabled:!h.hasNext,onClick:()=>h.next(),"aria-label":"Next scene",children:oe(Ir,{})})]}),i&&l&&oe("div",{className:"gr-player__scene-menu",children:h.rows.map(c=>sr("button",{type:"button",className:Z("gr-player__scene-item",c.isActive&&"is-active"),disabled:c.isBlank,title:c.hint,"aria-label":c.isBlank?`Scene ${c.marker}, not reached yet`:void 0,onClick:()=>{c.select(),s(!1)},children:[oe("span",{children:c.marker}),oe("strong",{children:c.title}),c.detail&&oe("small",{children:c.detail})]},c.key))})]})};import{jsx as _e,jsxs as ds}from"react/jsx-runtime";var Gl=()=>{let{playlist:t}=H(),e=t.currentSource,r=Fe(e);return _e("div",{className:"gr-player__scene gr-player__scene--stepper",children:ds("div",{className:"gr-player__scene-inner",children:[_e("button",{className:"gr-player__scene-nav",type:"button",disabled:!t.hasPrev,onClick:()=>t.prev(),"aria-label":"Previous scene",children:_e(Or,{})}),_e("div",{className:"gr-player__scene-main",children:ds("span",{className:"gr-player__scene-main-copy",children:[r&&e?ds("span",{className:"gr-player__scene-count gr-player__scene-count--local",children:[_e(Ne,{}),_e("span",{className:"gr-player__scene-label",children:ae(e)})]}):_e("span",{className:"gr-player__scene-count",children:t.index>=0?`${t.index+1} of ${t.total}`:`${t.total} scenes`}),_e("span",{className:"gr-player__scene-segments","aria-hidden":"true",children:t.sources.map((n,i)=>_e("span",{className:Z("gr-player__scene-segment",i===t.index&&"is-active",Fe(n)&&"gr-player__scene-segment--local")},n.id??n.url??i))})]})}),_e("button",{className:"gr-player__scene-nav",type:"button",disabled:!t.hasNext,onClick:()=>t.next(),"aria-label":"Next scene",children:_e(Ir,{})})]})})};import{useEffect as If,useRef as Nf}from"react";import{jsx as or}from"react/jsx-runtime";var Ul=()=>{let{playlist:t}=H(),e=Nf(null),r=t.index;return If(()=>{e.current?.querySelector(`.gr-player__scene-tab[data-scene-index="${r}"]`)?.scrollIntoView({block:"nearest",inline:"nearest"})},[r]),or("div",{className:"gr-player__scene",children:or("div",{className:"gr-player__scene-inner",children:or("div",{ref:e,className:"gr-player__scene-tabs-scroll",children:t.sources.map((n,i)=>or("button",{type:"button","data-scene-index":i,className:Z("gr-player__scene-tab",i===t.index&&"is-active",Fe(n)&&"gr-player__scene-tab--local"),onClick:()=>t.goTo(i),"aria-label":`Open ${ae(n)}`,"aria-current":i===t.index?"true":void 0,children:Fe(n)?or(Ne,{}):i+1},n.id??n.url??i))})})})};import{jsx as Df}from"react/jsx-runtime";var Ff={tabs:Ul,stepper:Gl,menu:us},gn=()=>{let{config:t,scenario:e}=H(),{sceneSelector:r=ia}=t,n=e.isInteractive?us:Ff[r];return Df(n,{})};import{useRef as Xl,useState as zf}from"react";import{jsx as yn,jsxs as Bf}from"react/jsx-runtime";var fs=({progress:t,duration:e,onSeek:r,disabled:n=!1})=>{let i=Xl(null),s=Xl(!1),[o,a]=zf(0),l=p=>{if(!i.current)return 0;let d=i.current.getBoundingClientRect();return Math.min(1,Math.max(0,(p.clientX-d.left)/d.width))},h=p=>{e>0&&r(l(p)*e)},c=n?void 0:{onPointerDown(p){s.current=!0,p.currentTarget.setPointerCapture(p.pointerId),h(p)},onPointerMove(p){a(l(p)),s.current&&h(p)},onPointerLeave(){a(0)},onPointerUp(p){s.current=!1,p.currentTarget.releasePointerCapture(p.pointerId)},onPointerCancel(){s.current=!1}};return yn("div",{className:"gr-player__seek-shell","aria-disabled":n||void 0,children:Bf("div",{ref:i,className:"gr-player__seek",role:"slider","aria-valuemin":0,"aria-valuemax":Math.max(e,0),"aria-valuenow":Math.round(t*Math.max(e,0)),"aria-disabled":n||void 0,tabIndex:n?-1:0,...c,children:[yn("span",{className:"gr-player__seek-fill",style:{width:`${t*100}%`}}),yn("span",{className:"gr-player__seek-hover",style:{width:`${o*100}%`}}),yn("span",{className:"gr-player__seek-thumb",style:{left:`${t*100}%`}})]})})};import{useRef as xn,useState as Vl}from"react";import{jsx as Re,jsxs as Pt}from"react/jsx-runtime";var Gf=Ut.filter(t=>t>Se&&t<ge),ql=()=>{let{gracia:t,presentation:e}=H(),{isSceneReady:r}=e,{speed:n,setSpeed:i}=t.playback,[s,o]=Vl(!1),[a,l]=Vl(0),h=xn(null),c=xn(null),p=xn(!1),d=xn(null);nr(h,s,()=>o(!1));let u=Math.abs(n-ge)>.005,g=ra(n),f=Dr(n),m=ri(n),y=x=>{p.current&&d.current===x||!p.current&&Math.abs(n-x)<.001||(d.current=x,i(x))},v=x=>{let M=c.current?.getBoundingClientRect();return!M||M.width<=0?0:Math.min(1,Math.max(0,(x.clientX-M.left)/M.width))},_=x=>{let M=v(x);l(M),y(na(M,!x.altKey))},b=x=>{let M=x.altKey||x.shiftKey?.01:.05,C={ArrowLeft:n-M,ArrowDown:n-M,ArrowRight:n+M,ArrowUp:n+M,Home:Se,End:ge};x.key in C&&(x.preventDefault(),y(Xt(C[x.key])))};return Pt("div",{ref:h,className:"gr-player__speed",children:[Re(le,{variant:"secondary",className:Z("gr-player__button--speed",u&&"is-modified"),onClick:r?()=>o(x=>!x):void 0,"aria-label":`Playback speed ${m}`,"aria-haspopup":"dialog","aria-expanded":s,"aria-disabled":!r||void 0,title:"Playback speed",children:m}),s&&r&&Pt("div",{className:"gr-player__speed-panel",role:"dialog","aria-label":"Playback speed",children:[Pt("div",{className:"gr-player__speed-head",children:[Re("span",{className:"gr-player__speed-title",children:"Playback speed"}),Pt("div",{className:"gr-player__speed-actions",children:[Re("span",{className:"gr-player__speed-value",children:m}),Re("button",{type:"button",className:"gr-player__speed-reset",disabled:!u,onClick:()=>y(ge),children:"Reset"})]})]}),Pt("div",{className:"gr-player__speed-control",children:[Pt("div",{ref:c,className:Z("gr-player__speed-track",g!==null&&"is-snapped"),role:"slider","aria-label":"Playback speed","aria-valuemin":Se,"aria-valuemax":ge,"aria-valuenow":Xt(n),"aria-valuetext":m,tabIndex:0,onPointerDown:x=>{p.current=!0,x.currentTarget.setPointerCapture(x.pointerId),_(x)},onPointerMove:x=>{l(v(x)),p.current&&_(x)},onPointerLeave:()=>l(0),onPointerUp:x=>{p.current=!1,d.current=null,x.currentTarget.hasPointerCapture(x.pointerId)&&x.currentTarget.releasePointerCapture(x.pointerId)},onPointerCancel:()=>{p.current=!1,d.current=null},onDoubleClick:()=>y(ge),onKeyDown:b,children:[Re("span",{className:"gr-player__speed-fill",style:{width:`${f*100}%`}}),Re("span",{className:"gr-player__speed-hover",style:{width:`${a*100}%`}}),Gf.map(x=>Re("span",{className:Z("gr-player__speed-divider",g===x&&"is-snapped"),style:{left:`${Dr(x)*100}%`}},x)),Re("span",{className:"gr-player__speed-thumb",style:{left:`clamp(2.5px, ${f*100}%, calc(100% - 2.5px))`}})]}),Re("div",{className:"gr-player__speed-scale",children:Ut.map(x=>Re("button",{type:"button",className:Z("gr-player__speed-mark",x===ge&&"is-edge-right",g===x&&"is-active"),style:{left:`${Dr(x)*100}%`},onClick:()=>y(x),children:ri(x)},x))})]})]})]})};import{jsx as de,jsxs as ms}from"react/jsx-runtime";function Uf(t,e){return e>0?Math.min(1,Math.max(0,t/e)):0}var Wl=()=>{let{gracia:t,playlist:e,presentation:r,shell:n}=H(),{isSceneReady:i}=r,{isFullscreen:s,toggleFullscreen:o}=n,{playback:a}=t,l=Uf(a.currentTime,a.duration);return ms("div",{className:"gr-player__controls",children:[de(le,{className:"gr-player__button--play",onClick:i?()=>a.togglePlay():void 0,"aria-label":a.isPlaying?"Pause":"Play","aria-disabled":!i||void 0,children:a.isPlaying?de(Ho,{}):de(Wo,{})}),de(gn,{}),e.hasAudio&&de(ze,{className:"gr-player__mute",onClick:i?()=>a.toggleMute():void 0,"aria-label":a.isMuted?"Unmute":"Mute","aria-disabled":!i||void 0,children:a.isMuted?de(Yo,{}):de($o,{})}),ms("div",{className:"gr-player__seek-group",children:[de(fs,{progress:l,duration:a.duration,onSeek:h=>a.seek(h),disabled:!i}),ms("div",{className:"gr-player__time",children:[de("span",{className:"gr-player__time-current",children:si(a.currentTime)}),de("span",{className:"gr-player__time-total",children:si(a.duration)})]})]}),e.currentSource?.slowMo&&de(ql,{}),de(ze,{variant:["icon","secondary"],className:"gr-player__fullscreen",onClick:o,"aria-label":s?"Exit fullscreen":"Enter fullscreen","aria-pressed":s,title:s?"Exit fullscreen":"Enter fullscreen",children:de(Qo,{active:s})})]})};import{useEffect as Xf,useRef as Vf,useState as qf}from"react";import{jsx as ar,jsxs as gs}from"react/jsx-runtime";var Hl=()=>{let{gracia:t,config:e,presentation:r}=H(),{isSceneReady:n,isBlocking:i}=r,[s,o]=qf(!1),a=Vf(null),l=e.cameraControls&&n&&!i&&!lt(t.mode);if(Xf(()=>{l||o(!1)},[l]),nr(a,s,()=>o(!1)),!l)return null;let{controlsType:h,setControls:c}=t.camera;return gs("div",{ref:a,className:"gr-player__camera-control",children:[ar(ze,{className:"gr-player__button--camera",onClick:()=>o(p=>!p),"aria-label":"Camera controls","aria-expanded":s,title:"Camera controls",srLabel:"Camera controls",children:ar(jo,{})}),s&&gs("div",{className:"gr-player__camera-panel",role:"menu","aria-label":"Camera controls",children:[ar("div",{className:"gr-player__camera-title",children:"Camera"}),ea.map(p=>gs("button",{className:Z("gr-player__camera-option",p.type===h&&"is-active"),type:"button",role:"menuitemradio","aria-checked":p.type===h,onClick:()=>c(p.type),children:[ar("span",{className:"gr-player__camera-label",children:p.label}),ar("span",{className:"gr-player__camera-hint",children:p.hint})]},p.type))]})]})};import{jsx as lr,jsxs as Hf}from"react/jsx-runtime";var ys=({className:t})=>{let{gracia:e,presentation:r,xr:n}=H(),{isSceneReady:i,isBlocking:s}=r,{enter:o}=n;if(s)return null;let a=e.xr.arSupported?ye.AR:e.xr.vrSupported?ye.VR:null;if(!a)return null;let l=a===ye.AR;return lr("div",{className:["gr-player__xr-actions",t].filter(Boolean).join(" "),children:lr(Wf,{active:e.mode===a,disabled:!i,icon:l?lr(kr,{}):lr(Ar,{}),label:l?"View in AR":"Play in VR",mode:a,onEnter:o})})},Wf=({active:t,disabled:e,icon:r,label:n,mode:i,onEnter:s})=>Hf(le,{className:"gr-player__button--xr",onClick:e?void 0:()=>s(i),"aria-disabled":e||void 0,"aria-pressed":t||void 0,title:n,children:[lr("span",{children:n}),r]});import{jsx as Rt,jsxs as xs}from"react/jsx-runtime";var Yl=()=>{let{gracia:t,playlist:e,refs:r,presentation:n,shell:i}=H(),{isBlocking:s}=n,{localFilesEnabled:o,openLocalFile:a,localLabel:l}=i,{hasInteracted:h,resetView:c}=ji(r.container,e.index,t.camera);return xs("div",{className:"gr-player__top",children:[xs("div",{className:"gr-player__top-left",children:[o&&Rt(ze,{className:"gr-player__button--local",onClick:a,"aria-label":l,title:l,srLabel:"Open local file",children:Rt(Ne,{})}),Rt(ys,{className:"gr-player__xr-actions--desktop"})]}),xs("div",{className:"gr-player__top-right",children:[Rt(Hl,{}),Rt(ys,{className:"gr-player__xr-actions--mobile"}),!s&&h&&Rt(le,{variant:"secondary",className:"gr-player__reset",onClick:c,children:"Reset View"})]})]})};import{jsx as vs,jsxs as $l}from"react/jsx-runtime";var vn=()=>{let{presentation:t}=H(),{isBlocking:e,toast:r}=t;return $l("div",{className:"gr-player__overlay",children:[vs(Yl,{}),!e&&$l("div",{className:"gr-player__bottom",children:[r&&vs(oi,{message:r.title}),vs(Wl,{})]})]})};import{jsx as Qe}from"react/jsx-runtime";var jl=({onExit:t})=>Qe(le,{className:"gr-player__xr-exit",onClick:t,children:"Back to 2D"}),Zl=({onExit:t})=>Qe(ct,{icon:Qe(kr,{}),title:"Running in AR",body:"View the scene in AR mode on your device",action:Qe(jl,{onExit:t}),className:"gr-player__xr-active",role:"status",ariaLive:"polite"}),Kl=({onExit:t})=>Qe(ct,{icon:Qe(Ar,{}),title:"Running in VR",body:"Put on your VR-headset and explore the scene",action:Qe(jl,{onExit:t}),className:"gr-player__xr-active",role:"status",ariaLive:"polite"}),bs={ar:Zl,vr:Kl};import{Fragment as Yf,jsx as Ct,jsxs as $f}from"react/jsx-runtime";var _s=()=>{let{gracia:t,presentation:e,xr:r}=H(),{isBusy:n,isBlocking:i,playerError:s}=e,{retry:o}=e,{activeScreenMode:a,exit:l}=r,h=a?bs[a]:null;return $f(Yf,{children:[n&&Ct(li,{}),i&&s&&Ct(ai,{title:s.title,body:s.body,detail:s.cause.message,action:s.recoverable?Ct(le,{className:"gr-player__state-action",onClick:o,children:"Try again"}):void 0}),h&&Ct(h,{onExit:l}),!n&&t.isRebuffering&&Ct("div",{className:"gr-player__rebuffer-spinner",children:Ct("div",{className:"gr-player__spinner"})})]})};import{useId as Zf}from"react";var Ql='data:image/svg+xml,<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">%0A<g id="Frame 2087329768">%0A<path id="Vector" d="M3.58369 22L2 20.4163L10.4163 12L2 3.58369L3.58369 2L12 10.4163L20.4163 2L22 3.58369L13.5837 12L22 20.4163L20.4163 22L12 13.5837L3.58369 22Z" fill="%23E9F2FF" fill-opacity="0.3" style="fill:%23E9F2FF;fill:color(display-p3 0.9137 0.9490 1.0000);fill-opacity:0.3;"/>%0A</g>%0A</svg>%0A';import{jsx as Lt,jsxs as ws}from"react/jsx-runtime";var Ss=()=>{let{gracia:t,scenario:e}=H(),{prompt:r,secondsLeft:n,choiceTimeoutSec:i,choose:s,dismissPrompt:o}=e,a=Zf();return!r||lt(t.mode)?null:Lt("div",{className:"gr-player__prompt",children:ws("div",{className:"gr-player__prompt-panel",role:"dialog","aria-modal":"true","aria-labelledby":a,children:[ws("div",{className:"gr-player__prompt-head",children:[Lt("h2",{id:a,className:"gr-player__prompt-title",children:r.title||"Choose what happens next"}),r.isReopened&&Lt("button",{type:"button",className:"gr-player__prompt-close",onClick:o,"aria-label":"Close",children:Lt("img",{src:Ql,width:"24",height:"24",alt:""})})]}),ws("div",{className:"gr-player__prompt-options",children:[n!==null&&Lt("div",{className:"gr-player__prompt-countdown",style:{width:`${n/i*100}%`},"aria-hidden":"true"}),r.options.map(l=>Lt("button",{type:"button",className:Z("gr-player__prompt-option",l.order===r.selected&&"is-selected"),onClick:()=>s(l.order),children:l.label},l.order))]})]})})};import{jsx as At,jsxs as t0}from"react/jsx-runtime";var Jf=[];function e0(t){if(!t)return;let e=Object.entries(t).filter(([r])=>r.startsWith("--"));return e.length?Object.fromEntries(e):void 0}var cr=Kf(function(e,r){let{controls:n=!0,className:i,style:s,children:o,sources:a=Jf,...l}=e,h=Jl(null),c=Jl(null),{contextValue:p,gracia:d,playlist:u,openLocalFile:g,toggleFullscreen:f}=ps({...l,sources:a},{root:h,container:c}),{presentation:m,shell:y}=p,{isBusy:v}=m,{isFullscreen:_}=y;return Qf(r,()=>({gracia:d,playlist:u,get cameraControlsType(){return d.camera.controlsType},play:()=>d.playback.play(),pause:()=>d.playback.pause(),seek:b=>d.playback.seek(b),open:b=>d.open(typeof b=="string"?{url:b,label:"Scene"}:b),close:()=>d.close(),next:()=>u.next(),prev:()=>u.prev(),goTo:b=>u.goTo(b),resetCamera:()=>d.camera.reset(),setCameraControls:b=>d.camera.setControls(b),setMode:b=>d.xr.setMode(b),toggleFullscreen:f,openLocalFile:g}),[d,g,u,f]),At(ci,{value:p,children:t0("section",{ref:h,className:Z("gr-player",i,{"gr-player--loading":v,"gr-player--ready":d.isContentReady,"gr-player--scenes-single":u.total<=1,"gr-player--scenes-multiple":u.total>1,"gr-player--fullscreen":_,"gr-player--error":m.isBlocking}),style:_?e0(s):s,children:[At("div",{ref:c,className:"gr-player__canvas"}),At("input",{className:"gr-player__file-input",type:"file",...y.fileInputProps}),At(_s,{}),n&&At(vn,{}),At(Ss,{}),typeof o=="function"?o({gracia:d,playlist:u}):o]})})});import{createRef as r0}from"react";import{flushSync as n0}from"react-dom";import{createRoot as i0}from"react-dom/client";import{jsx as s0}from"react/jsx-runtime";function ec(t,e){let r=r0(),n=i0(t),i=e,s=!0,o=()=>{n0(()=>{n.render(s0(cr,{...i,ref:r}))})};return o(),{get player(){return r.current},update(a){s&&(i=a,o())},unmount(){s&&(s=!1,r.current?.close(),n.unmount())},async openLocalFile(){await r.current?.openLocalFile()}}}import{Box3 as lc,BufferGeometry as b0,Float32BufferAttribute as _0,Matrix4 as cc,Mesh as w0,MeshBasicMaterial as S0,Quaternion as M0,Sphere as E0,Vector3 as Je,Vector4 as hc}from"three";var tc=["pointerdown","keydown","touchend"];function hr(t){if(!t)return null;if(t.type==="AudioListener")return t;let e=t.children;if(!Array.isArray(e))return null;for(let r=0;r<e.length;r++){let n=hr(e[r]);if(n)return n}return null}var bn=class{#e;#n;#t;#r=null;#i=null;#s=null;#o=null;#c=!1;constructor(e,{audioListener:r=null,autoAudio:n=!0}={}){this.#e=e,this.#t=r,this.#n=n}get listener(){return this.#t??this.#r}setListener(e){this.#t=e??null,this.#r=null,this.#n&&this.#l()&&this.#p(this.#t)}sync(e,r,n,i=null){let s=this.#a(r,n,i);return this.#n&&this.#l()&&(s?.context?(this.#p(s),s.context.state==="suspended"&&this.#d(e?.domElement)):this.#e.hasSounds&&(e?.xr?.isPresenting?this.#f():this.#d(e?.domElement))),s?(s.updateMatrixWorld?.(),s.matrixWorld.elements):(i??n).matrixWorld.elements}unlock(){if(this.#c||!this.#n||!this.#l())return;let e=this.listener;if(e?.context){this.#p(e),e.context.state==="suspended"&&e.context.resume?.().catch(()=>{});return}(this.#e.hasSounds||this.#s)&&this.#f()}dispose(){this.#c=!0,this.#u(),this.#e&&this.#i&&this.#e.audio===this.#i&&(this.#e.audio=null),this.#i=null,this.#s?.close?.().catch(()=>{}),this.#s=null,this.#r=null}#l(){return!this.#e.audio||this.#e.audio===this.#i}#a(e,r,n){if(this.#t)return this.#t;let i=this.#r;return i&&(this.#h(i,r,e)||n&&i.parent)?i:(this.#r=hr(r)??(n&&n!==r?hr(n):null)??hr(r?.parent)??hr(e),this.#r)}#h(e,r,n){let i=e;for(;i;){if(i===r||i===n)return!0;i=i.parent}return!1}#p(e){if(!e?.context)return;let r=e.getInput?.()??e.gain??e.context.destination;if(this.#i&&this.#i.context===e.context&&this.#i.destination===r){this.#e.audio=this.#i;return}this.#s?.close?.().catch(()=>{}),this.#s=null,this.#i={context:e.context,destination:r},this.#e.audio=this.#i}#f(){if(!this.#s){let e=globalThis.AudioContext;if(!e)return;try{this.#s=new e}catch{return}}this.#s.state==="suspended"&&this.#s.resume?.().catch(()=>{}),(!this.#i||this.#i.context!==this.#s)&&(this.#i={context:this.#s,destination:this.#s.destination}),this.#e.audio=this.#i}#d(e){let r=e??(typeof window<"u"?window:null);if(!(!r?.addEventListener||this.#o===r)){this.#u(),this.#o=r;for(let n of tc)r.addEventListener(n,this.#m,{passive:!0})}}#u(){let e=this.#o;if(e){for(let r of tc)e.removeEventListener(r,this.#m);this.#o=null}}#m=()=>{this.unlock();let e=this.#i?.context??this.listener?.context;e&&e.state!=="suspended"&&this.#u()}};import{LessEqualDepth as o0,NoBlending as rc,NormalBlending as a0}from"three";function Ms(t,e,r,n,i){if(n&&r.viewport){let o=r.viewport;return{x:o.x,y:o.y,width:o.z,height:o.w}}if(t.getCurrentViewport){let o=t.getCurrentViewport(i.vp);return{x:o.x,y:o.y,width:o.z,height:o.w}}let s=e.getParameter(e.VIEWPORT);return s?{x:s[0],y:s[1],width:s[2],height:s[3]}:null}function Es(t,e){if(ic(t))return null;let r=t.getScissorTest?t.getScissorTest():e.isEnabled?.(e.SCISSOR_TEST);return{rt:t.getRenderTarget?.()??null,face:t.getActiveCubeFace?.()??0,mip:t.getActiveMipmapLevel?.()??0,scissor:r?e.getParameter(e.SCISSOR_BOX):null}}function Ts(t,e,{saved:r,viewport:n,splats:i,uploaded:s,scratch:o}){if(!ic(t)){c0(t,r,n,o);return}let{state:a}=t;a.useProgram(null),a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.depth.setFunc(o0),i?(a.buffers.color.setMask(!0),a.disable(e.CULL_FACE),a.buffers.stencil.setTest(!1),a.setBlending(a0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,!0),a.setBlending(rc),nc(a,e,4),s&&l0(a,e)):(a.setBlending(rc),nc(a,e,1)),a.viewport(o.vp.set(n.x,n.y,n.width,n.height))}function ic(t){let e=t.state;return!!(e?.useProgram&&e.buffers?.depth&&e.buffers?.color&&e.buffers?.stencil&&e.setBlending&&e.activeTexture&&e.unbindTexture)}function nc(t,e,r){t.activeTexture(e.TEXTURE0+r);for(let n=r-1;n>=0;n--)t.activeTexture(e.TEXTURE0+n),t.unbindTexture()}function l0(t,e){t.pixelStorei&&(t.pixelStorei(e.UNPACK_ALIGNMENT,1),t.pixelStorei(e.UNPACK_ROW_LENGTH,0),t.pixelStorei(e.UNPACK_SKIP_ROWS,0),t.pixelStorei(e.UNPACK_SKIP_PIXELS,0),t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1))}function c0(t,e,r,n){t.resetState?.(),e?.rt&&t.setRenderTarget?.(e.rt,e.face,e.mip),t.state?.viewport?.(n.vp.set(r.x,r.y,r.width,r.height)),e?.scissor&&(t.state?.scissor?.(n.scissor.set(e.scissor[0],e.scissor[1],e.scissor[2],e.scissor[3])),t.state?.setScissorTest?.(!0))}import{Color as h0}from"three";var Ps=Symbol("gracia.wgpuPass"),p0=16,u0=4,d0=2,f0=`
@vertex fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4<f32> {
    return vec4<f32>(f32(i & 1u) * 4.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}
@group(0) @binding(0) var depthMS: texture_depth_multisampled_2d;
fn resolve(pos: vec4<f32>, rev: bool) -> f32 {
    let p = clamp(vec2<i32>(pos.xy), vec2<i32>(0), vec2<i32>(textureDimensions(depthMS)) - 1);
    let n = textureNumSamples(depthMS);
    var d = textureLoad(depthMS, p, 0);
    for (var s = 1u; s < n; s++) {
        let v = textureLoad(depthMS, p, i32(s));
        d = select(max(d, v), min(d, v), rev);
    }
    return d;
}
@fragment fn resolveStd(@builtin(position) pos: vec4<f32>) -> @builtin(frag_depth) f32 { return resolve(pos, false); }
@fragment fn resolveRev(@builtin(position) pos: vec4<f32>) -> @builtin(frag_depth) f32 { return resolve(pos, true); }`,m0=t=>t==="depth24plus-stencil8"||t==="depth32float-stencil8",Rs=(t,e,r="all")=>t.createView({dimension:"2d",baseArrayLayer:e,arrayLayerCount:1,aspect:r});function Cs(t){t&&(t.pipeline=null,Array.isArray(t.bindingGroups)&&(t.bindingGroups.length=0))}function g0(t){let e=typeof MessageChannel=="function"?new MessageChannel:null;e?.port1.unref?.(),e?.port2.unref?.();let r=null,n=!1,i=()=>{if(n||!r)return;let s=r;r=null,t(s)};return e&&(e.port1.onmessage=i),{schedule(s){n||(r=s,e?e.port2.postMessage(0):setTimeout(i,0))},flush:i,filter(s){r&&(r=r.filter(s),r.length||(r=null))},clear(){r=null},cancel(){n=!0,r=null,e?.port1.close(),e?.port2.close()}}}function _n(t){if(t.viewport&&t.viewportValue){let e=t.viewportValue;return{x:e.x,y:e.y,width:e.z,height:e.w}}return{x:0,y:0,width:t.width,height:t.height}}function y0(t){return t?.isArrayCamera&&t.cameras?.length>=2?t.cameras:null}function oc(t,e,r){if(!r)return[_n(e)];let n=e.renderTarget;if(n?.texture?.isArrayTexture&&(n.texture.image?.depth??1)>1)return r.map(()=>_n(e));let i=!n||n.isPostProcessingRenderTarget?t.getPixelRatio?.()??1:1;return r.map(({viewport:s})=>s?{x:Math.floor(s.x*i),y:Math.floor(s.y*i),width:Math.floor(s.z*i),height:Math.floor(s.w*i)}:_n(e))}function sc({renderer:t,rc:e,camera:r,cams:n,player:i,model:s,listener:o,colorFormat:a,pipelined:l}){if(n){let d=n[0].viewport?.z>0?n[0].viewport.z:e.width,u=n[0].viewport?.w>0?n[0].viewport.w:e.height;return d<=0||u<=0?null:i.prepare({width:d,height:u,model:s,listener:o,colorFormat:a,pipelined:l,camera:{pose:n[0].matrixWorld.elements,projection:n[0].projectionMatrix.elements,rightPose:n[1].matrixWorld.elements,rightProjection:n[1].projectionMatrix.elements}})?{width:d,height:u}:null}t.xr?.isPresenting||r.updateMatrixWorld();let{width:h,height:c}=_n(e);return h<=0||c<=0?null:i.prepare({width:h,height:c,model:s,listener:o,colorFormat:a,pipelined:l,camera:{pose:r.matrixWorld.elements,projection:r.projectionMatrix.elements}})?{width:h,height:c}:null}function x0(t,e,r){if(e.storeMultisampledDepthBuffer!==!1)return;e.storeMultisampledDepthBuffer=!0;let n=t.getOutputRenderTarget?.();n&&(n.storeMultisampledDepthBuffer=!0);for(let i of r.layerDescriptors??[])i.depthStencilAttachment&&(i.depthStencilAttachment.depthStoreOp="store")}function v0({renderer:t,rc:e,rcData:r,cams:n,player:i,target:s}){if(n&&r.bundleEncoders?.length){let a=Math.min(n.length,r.bundleEncoders.length);for(let l=0;l<a;l++)i.draw({bundle:r.bundleEncoders[l],eye:l,...s}),Cs(r.bundleSets?.[l]);return!0}if(!r.currentPass)return!0;let o=oc(t,e,n);for(let a=0;a<o.length;a++)i.draw({pass:r.currentPass,eye:a,viewport:o[a],...s});return Cs(r.currentSets),!0}var Ls=class{#e;#n=null;#t=[];#r=null;#i=null;#s=null;#o=null;#c=new Map;#l=new WeakMap;#a=new WeakMap;constructor(e){this.#e=e}prepare(e,r,n,i,s,o){let a=r?e.backend.get?.(r):null,l=a?.msaaTextures?.[0]??a?.texture;if(!l)return null;if((l.sampleCount??1)<=1){let u=this.#a.get(l);(!u||u.length!==n)&&(u=Array.from({length:n},(f,m)=>Rs(l,m)),this.#a.set(l,u));let g=l.format??a.format??(o?"depth32float":"depth24plus");return{views:u,format:g,width:l.width??i,height:l.height??s}}let h=globalThis.GPUTextureUsage?.TEXTURE_BINDING??u0;if(((l.usage??h)&h)===0)return null;let c=o?"depth32float":"depth24plus";this.#h(i,s,n,c);let p=this.#p(c,o),d=this.#e.createCommandEncoder({label:"GraciaDepthResolve"});for(let u=0;u<n;u++){let g=a.msaaTextures?.[u]??a.texture,f=this.#l.get(g);f||(f=this.#e.createBindGroup({layout:this.#s,entries:[{binding:0,resource:Rs(g,0,"depth-only")}]}),this.#l.set(g,f));let m=d.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:this.#t[u],depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:o?0:1}});m.setPipeline(p),m.setBindGroup(0,f),m.draw(3),m.end()}return this.#e.queue.submit([d.finish()]),{views:this.#t,format:c,width:i,height:s}}#h(e,r,n,i){this.#n&&this.#n.width===e&&this.#n.height===r&&this.#t.length===n&&this.#r===i||(this.dispose(),this.#r=i,this.#n=this.#e.createTexture({label:"GraciaResolvedDepth",size:{width:e,height:r,depthOrArrayLayers:n},format:i,usage:globalThis.GPUTextureUsage?.RENDER_ATTACHMENT??p0}),this.#t=Array.from({length:n},(s,o)=>Rs(this.#n,o)))}#p(e,r){let n=`${e}|${r?1:0}`,i=this.#c.get(n);if(i)return i;if(!this.#s){let s=globalThis.GPUShaderStage?.FRAGMENT??d0;this.#s=this.#e.createBindGroupLayout({entries:[{binding:0,visibility:s,texture:{sampleType:"depth",multisampled:!0}}]}),this.#o=this.#e.createPipelineLayout({bindGroupLayouts:[this.#s]}),this.#i=this.#e.createShaderModule({code:f0})}return i=this.#e.createRenderPipeline({label:"GraciaDepthResolve",layout:this.#o,vertex:{module:this.#i,entryPoint:"vs"},fragment:{module:this.#i,entryPoint:r?"resolveRev":"resolveStd",targets:[]},depthStencil:{format:e,depthWriteEnabled:!0,depthCompare:"always"}}),this.#c.set(n,i),i}dispose(){this.#n?.destroy?.(),this.#n=null,this.#t=[],this.#r=null}},As=class t{#e;#n;#t;#r;#i=new h0;#s;#o;#c;#l=new Set;#a=[];#h=null;#p=null;#f=!1;#d=null;#u=null;#m=null;#g=new WeakMap;#b=new Set;#y=new Map;#_=!1;static acquire(e,r){let n=e[Ps];return n||(n=new t(e),e[Ps]=n),n.#l.add(r),r.trackRendererPass(n),n}constructor(e){this.#e=e,this.#n=e.backend.device,this.#t=new Ls(this.#n),this.#r=g0(r=>{for(let{player:n,width:i,height:s}of r)n.preprocess?.(i,s,!1)}),this.#s=e._renderOutputLayers,e._renderOutputLayers=(r,n)=>this.#S(this.#s,r,n),this.#o=typeof e._renderScene=="function"?e._renderScene:null,this.#o&&(e._renderScene=(r,n,i=!0)=>this.#R(this.#o,r,n,i)),this.#c=typeof e.backend.beginRender=="function"?e.backend.beginRender:null,this.#c&&(e.backend.beginRender=r=>this.#P(this.#c,r))}flushDeferred(){this.#r.flush()}enqueue(e,r){if(!this.#y.has(e)){let n=()=>this.#v();this.#y.set(e,n),e.addEventListener?.("dispose",n)}this.#h!==e&&(this.#a=[],this.#h=e),this.#a.push(r)}releaseOwner(e){this.#l.delete(e),this.#a=this.#a.filter(r=>r.player!==e.player),this.#r.filter(r=>r.player!==e.player),this.#l.size===0&&this.dispose()}dispose(){if(this.#_)return;this.#_=!0,this.#r.cancel(),this.#w(),this.#d=null,this.#m=null,this.#a=[],this.#h=null,this.#v();for(let[r,n]of this.#y)r.removeEventListener?.("dispose",n);this.#y.clear();let e=this.#e;e._renderOutputLayers=this.#s,this.#o&&(e._renderScene=this.#o),this.#c&&(e.backend.beginRender=this.#c),delete e[Ps]}#v(){this.#r.clear(),this.#t.dispose(),this.#p=null;for(let e of this.#b)e.dispose?.();this.#b.clear()}#P(e,r){let n=this.#e.backend,i=this.#d;if(!i||r.fullscreenPass!==!0||r.width&&i.width!==r.width||r.height&&i.height!==r.height)return e.call(n,r);let s=i.views.length>1?r.activeCubeFace??0:0,o=i.views[s];if(!o)return e.call(n,r);let a={view:o,depthReadOnly:!0,...i.stencil&&{stencilReadOnly:!0}},l=this.#n,h=l.createCommandEncoder;l.createCommandEncoder=(...c)=>{let p=h.apply(l,c),d=p.beginRenderPass;return p.beginRenderPass=u=>d.call(p,{...u,depthStencilAttachment:a}),p};try{e.call(n,r)}finally{l.createCommandEncoder=h}this.#u={rc:r,depth:r.depth,stencil:r.stencil,depthTexture:r.depthTexture},r.depth=!0,r.stencil=i.stencil,r.depthTexture=null,this.#m=i.format}#w(){let e=this.#u;e&&(this.#u=null,e.rc.depth=e.depth,e.rc.stencil=e.stencil,e.rc.depthTexture=e.depthTexture)}#R(e,r,n,i){let s=this.#e;if(!(i!==!1&&!s.xr?.isPresenting&&this.#p!==null&&(s.autoClear===!1||s.autoClearColor===!1)))return e.call(s,r,n,i);let a={auto:s.autoClear,color:s.autoClearColor,depth:s.autoClearDepth,stencil:s.autoClearStencil,alpha:s.getClearAlpha?.()??1};s.getClearColor?.(this.#i),s.autoClear=!0,s.autoClearColor=!0,a.auto||(s.autoClearDepth=!1,s.autoClearStencil=!1),s.setClearColor?.(0,0),this.#f=!0;try{return e.call(s,r,n,i)}finally{this.#f=!1,s.setClearColor?.(this.#i,a.alpha),s.autoClear=a.auto,s.autoClearColor=a.color,s.autoClearDepth=a.depth,s.autoClearStencil=a.stencil}}#x(e){if(!e?.material?.clone)return e;let r=this.#g.get(e);if(r)r.material.fragmentNode!==e.material.fragmentNode&&(r.material.fragmentNode=e.material.fragmentNode,r.material.needsUpdate=!0);else{let n=e.material.clone();n.transparent=!0,n.premultipliedAlpha=!0,n.depthTest=!1,n.depthWrite=!1,r=new e.constructor(n),this.#g.set(e,r),this.#b.add(n)}return r}#S(e,r,n){let i=this.#h===n&&this.#a.length>0,s=this.#f?this.#x(r):r;if(!i){this.#f||(this.#p=null),e.call(this.#e,s,n);return}let o=this.#a;this.#a=[],this.#h=null,this.#p=n;let a=n.texture?.isArrayTexture?Math.max(1,n.texture.image?.depth??1):1,l=this.#t.prepare(this.#e,o[0].depthTexture,a,n.width,n.height,o[0].reversedDepth);s?.material&&(s.material.depthTest=!1,s.material.depthWrite=!1,s.material.stencilWrite=!1,s.material.stencilWriteMask=0),this.#d=l?{...l,stencil:m0(l.format)}:null,this.#m=null;let h=s.onAfterRender;s.onAfterRender=(...c)=>{h?.apply(s,c);let p=this.#m;this.#m=null,this.#w(),this.#E(a>1?this.#e._activeCubeFace??0:0,a,o,p)};try{e.call(this.#e,s,n)}finally{s.onAfterRender=h,this.#d=null,this.#m=null,this.#w()}if(this.#e.xr?.isPresenting)this.#r.schedule(o);else for(let{player:c}of o)c.preprocess?.(0,0,!1)}#E(e,r,n,i){let s=this.#e._currentRenderContext,o=s?this.#e.backend.get?.(s):null,a=o?.currentPass;if(!a)return;let l=this.#e.backend.utils,h=l?.getCurrentColorFormat?.(s)??"bgra8unorm",c=i??l?.getCurrentDepthStencilFormat?.(s)??null,p=l?.getSampleCountRenderContext?.(s)??(s.sampleCount||1);for(let d of n){let u=r>1?e:0,g=r>1?e+1:d.viewports.length;for(let f=u;f<g;f++)d.player.draw({pass:a,eye:f,viewport:d.viewports[f]??d.viewports[0],colorFormat:h,depthFormat:c,sampleCount:p,reversedDepth:d.reversedDepth})}Cs(o.currentSets)}};function ac({renderer:t,camera:e,player:r,coord:n,model:i,listener:s}){let o=t.backend,a=t._currentRenderContext,l=a?o.get?.(a):null;if(!l||!n.claimWebGPUEncoder(l.encoder))return!1;let h=y0(e),c=a.renderTarget,p=!!t.reversedDepthBuffer;if(!!c?.isPostProcessingRenderTarget&&typeof t._renderOutputLayers=="function"&&!!o.device){let y=As.acquire(t,n),v=!!t.xr?.isPresenting;v&&y.flushDeferred(),x0(t,c,l);let _=sc({renderer:t,rc:a,camera:e,cams:h,player:r,model:i,listener:s,colorFormat:"rgba8unorm",pipelined:v});return _&&y.enqueue(c,{player:r,width:_.width,height:_.height,viewports:oc(t,a,h),reversedDepth:p,depthTexture:a.depthTexture??c.depthTexture??null}),!0}let u=o.utils,g=u?.getCurrentColorFormat?.(a)??"bgra8unorm",f=u?.getCurrentDepthStencilFormat?.(a)??null,m=u?.getSampleCountRenderContext?.(a)??(a.sampleCount||1);return sc({renderer:t,rc:a,camera:e,cams:h,player:r,model:i,listener:s,colorFormat:g,pipelined:!1})?v0({renderer:t,rc:a,rcData:l,cams:h,player:r,target:{colorFormat:g,depthFormat:f,sampleCount:m,reversedDepth:p}}):!0}var dc=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),ks=Symbol("gracia.threeCoord");function T0(t){let e=typeof t=="string"?{url:t}:{...t};if(e.type)return e;let r=(e.file?.name??e.url??"").split(/[?#]/)[0].toLowerCase();return r.endsWith(".sog")?e.type="static":r.endsWith(".grv")&&(e.type="grv"),e}function wn(t){for(let e=t;e;e=e.parent)if(!e.visible)return!1;return!0}function pc(t){let e=t;for(;e.parent;)e=e.parent;return e}function uc(t,e){let r=!1;for(let n=t;n;n=n.parent){if(!n.visible)return!1;n===e&&(r=!0)}return r}var Os=class t{player;scratch={vp:new hc,scissor:new hc};#e=new Set;#n=new Set;#t=null;#r=null;#i=-1;#s=null;#o=null;#c=null;#l=null;static attach(e,r){let n=e[ks];return n||(n=new t(e),e[ks]=n),n.#e.add(r),n}constructor(e){this.player=e}trackRendererPass(e){this.#n.add(e)}detach(e){if(this.#e.delete(e),!(this.#e.size>0)){for(let r of this.#n)r.releaseOwner(this);this.#n.clear(),this.#t=null,this.#s=null,this.#c=null,delete this.player[ks]}}claimWebGPUEncoder(e){return e&&this.#t===e?!1:(e&&(this.#t=e),!0)}claimWebGLFrame(e,r,n){return this.#r===e&&this.#i===r&&this.#s===n?!1:(this.#r=e,this.#i=r,this.#s=n,!0)}claimWebGLStereo(e,r){return(e!==null?this.#o===e:r>0)?!1:(this.#o=e,!0)}clearWebGLStereo(){this.#o=null}claimWebGLShadow(e,r){return this.#c===e&&this.#l===r?!1:(this.#c=e,this.#l=r,!0)}syncPeers(e,r,n){let i=e&&uc(r,e)?e:pc(r).isScene?pc(r):null,s=!1;for(let o of this.#e){if(!o.object)continue;s=!0;let a=i?uc(o,i):wn(o);o.syncObject(a)}return s?dc:n}},Sn=class extends w0{isSplatsObject=!0;#e;#n;#t=null;#r;#i;#s=new cc;#o=!1;#c=1;#l=!0;#a=null;#h=0;#p=Promise.resolve(null);#f=!1;constructor(e,{source:r=null,audioListener:n=null,autoAudio:i=!0,enableMesh:s=!1,visibility:o=1,autoPlay:a=!0}={}){let l=new b0;l.setAttribute("position",new _0([0,0,0,0,0,0,0,0,0],3)),l.setDrawRange(0,0),super(l,new S0({colorWrite:!1,depthWrite:!1,transparent:!0})),this.#e=e,this.#n=Os.attach(e,this),this.#r=new bn(e,{audioListener:n,autoAudio:i}),this.#l=a,this.frustumCulled=!1,this.renderOrder=1e3,this.visibility=o,this.enableMesh=s,this.onBeforeRender=this.#g,this.onBeforeShadow=this.#m,this.addEventListener("removed",()=>this.#t?.setVisibility(0)),this.addEventListener("added",()=>{this.#t&&this.syncObject(wn(this))}),r&&this.load(r)}get enableMesh(){return this.#o}set enableMesh(e){this.#o=!!e,this.castShadow=this.#o}get visibility(){return this.#c}set visibility(e){this.#c=Math.min(1,Math.max(0,Number.isFinite(e)?e:1)),this.#t&&this.#t.setVisibility(wn(this)?this.#c:0)}get player(){return this.#e}get object(){return this.#t}get ready(){return this.#p}get audioListener(){return this.#r.listener}get isVideo(){return this.#t?this.#t.isVideo:this.#e.duration>0}get isReady(){return this.#t?this.#t.isReady:this.#e.isReady}get isBuffering(){return this.#t?this.#t.isBuffering:this.#e.isBuffering}get duration(){return this.#t?this.#t.duration:this.#e.duration}get progress(){return this.#t?this.#t.progress:this.#e.progress}get error(){return this.#t?this.#t.error:this.#e.error}get playing(){return this.#t?this.#t.playing:this.#e.clock?.playing??!1}get currentTime(){return this.#t?this.#t.time:this.#e.clock?.time??0}get speed(){return this.#t?this.#t.speed:this.#e.clock?.speed??1}load(e,{play:r=this.#l}={}){if(this.#f)return Promise.resolve(null);let n=++this.#h;this.#d();let i=T0(e),s=Promise.resolve(this.#e.add(i)).then(o=>this.#f||n!==this.#h?(o&&this.#e.remove(o),null):(this.#t=o,this.#i=void 0,this.syncObject(wn(this)),this.#a&&o.setEnvLighting?.(this.#a.coefs,this.#a.scale),r&&o.isVideo&&o.play?.(),o));return this.#p=s,s}unload(){++this.#h,this.#d(),this.#p=Promise.resolve(null)}play(){this.#t?this.#t.play?.():this.#e.play?.()}pause(){this.#t?this.#t.pause?.():this.#e.pause?.()}seek(e){this.#t?this.#t.seek?.(e):this.#e.seek?.(e)}setSpeed(e){this.#t?this.#t.setSpeed?.(e):this.#e.setSpeed?.(e)}loop(e,r){this.#t?this.#t.loop?.(e,r):this.#e.loop?.(e,r)}unloop(){this.#t?this.#t.unloop?.():this.#e.unloop?.()}setEnvLighting(e,r=1){this.#a={coefs:Float32Array.from(e),scale:r},this.#t?this.#t.setEnvLighting?.(this.#a.coefs,r):this.#e.setEnvLighting?.(this.#a.coefs,r)}clearEnvLighting(){this.#a=null,this.#t?this.#t.clearEnvLighting?.():this.#e.clearEnvLighting?.()}getViewpoint(e="display"){this.updateWorldMatrix(!0,!1);let r=this.#t?this.#t.viewpoint?.(e):this.#e.viewpoint?.(e,this.matrixWorld.elements);if(!r)return null;let n=new cc().fromArray(r),i=new Je,s=new M0;return n.decompose(i,s,new Je),{position:i,quaternion:s}}getPivot(){this.updateWorldMatrix(!0,!1);let e=this.#t?this.#t.pivot?.():this.#e.objects?.[0]?.pivot?.(this.matrixWorld.elements);return e?new Je(e[0],e[1],e[2]):null}setAudioListener(e){this.#r.setListener(e)}unlockAudio(){this.#r.unlock()}syncAudio(e,r,n,i=null){return this.#r.sync(e,r,n,i)}syncObject(e){this.#t&&(this.updateWorldMatrix(!0,!1),this.#t.setTransform(this.matrixWorld.elements),this.#t.setVisibility(e?this.#c:0),this.updateBounds())}updateBounds(){let e=this.#t??this.#e.objects?.[0]??null;if(e===this.#i||(this.#i=void 0,!(this.#t?this.#t.isReady:this.#e.isReady)))return;let r=this.#t?.scene?.getBBox?.(),n=r?new lc(new Je(r.minX,r.minY,r.minZ),new Je(r.maxX,r.maxY,r.maxZ)):this.#u();n&&(this.geometry.boundingBox=n,this.geometry.boundingSphere=new E0,n.getBoundingSphere(this.geometry.boundingSphere),this.#i=e)}dispose(){this.#f||(this.#f=!0,++this.#h,this.#d(),this.#n.detach(this),this.#r.dispose(),this.geometry.dispose(),this.material.dispose())}[Symbol.dispose](){this.dispose()}#d(){this.#t&&(this.#e.remove?.(this.#t),this.#t=null,this.#i=void 0)}#u(){let e=this.#e.box?.();return e?new lc(new Je(...e.min),new Je(...e.max)):null}#m=(e,r,n,i)=>{if(e.backend?.isWebGPUBackend||!this.#o)return;let s=e.info?.render?.frame??null;this.#n.claimWebGLShadow(i,s)&&this.#P(e,i)};#g=(e,r,n)=>{if(r?.overrideMaterial)return;if(e.backend?.isWebGPUBackend){this.#b(e,r,n);return}let i=e.xr,s=i?.isPresenting?i.getCamera():null,o=s?.cameras,a=Array.isArray(o)?o.indexOf(n):-1,l=e.info?.render?.frame??null;this.#t&&l!==null&&!this.#n.claimWebGLFrame(l,a,n)||this.#y(e,r,n,i,s,o,a)};#b(e,r,n){if(this.#e.path!=="pure")return;this.updateWorldMatrix(!0,!1);let i=this.#n.syncPeers(r,this,this.matrixWorld.elements),s=e.xr?.isPresenting?e.xr.getCamera?.():null,o=this.#r.sync(e,r,n,s);ac({renderer:e,camera:n,player:this.#e,coord:this.#n,model:i,listener:o}),this.updateBounds()}#y(e,r,n,i,s,o,a){let l=e.getContext(),h=o?.length>=2&&a>=0,c=Ms(e,l,n,h,this.#n.scratch);if(!c||c.width===0||c.height===0)return;let p=Es(e,l);this.updateWorldMatrix(!0,!1);let d=this.#n.syncPeers(r,this,this.matrixWorld.elements),u=h?this.#_(e,r,n,i,s,o,a,c,d):this.#v(e,r,n,i,s,c,d);Ts(e,l,{saved:p,viewport:c,splats:!0,uploaded:u,scratch:this.#n.scratch}),this.updateBounds()}#_(e,r,n,i,s,o,a,l,h){let c=e.info?.render?.frame,p=c??i.getFrame?.()??null;if(!this.#n.claimWebGLStereo(p,a))return this.#e.renderView({viewport:l,eye:a,mesh:this.#o}),!1;let d=this.#r.sync(e,r,n,s);return this.#e.frame({width:l.width,height:l.height,viewport:l,eye:a,mesh:this.#o,model:h,listener:d,camera:{pose:o[0].matrixWorld.elements,projection:o[0].projectionMatrix.elements,rightPose:o[1].matrixWorld.elements,rightProjection:o[1].projectionMatrix.elements}}),!0}#v(e,r,n,i,s,o,a){this.#n.clearWebGLStereo(),i?.isPresenting||n.updateMatrixWorld();let l=this.#r.sync(e,r,n,s);return this.#e.frame({width:o.width,height:o.height,viewport:o,eye:0,mesh:this.#o,model:a,listener:l,camera:{pose:n.matrixWorld.elements,projection:n.projectionMatrix.elements}}),!0}#P(e,r){let n=e.getContext(),i=Ms(e,n,r,!1,this.#n.scratch);if(!i||i.width===0||i.height===0)return;let s=Es(e,n);this.updateWorldMatrix(!0,!1);let o=this.#n.syncPeers(null,this,this.matrixWorld.elements);r.updateMatrixWorld(),this.#s.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),o!==dc&&this.#s.multiply(this.matrixWorld),n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL),n.depthMask(!0),this.#e.renderMesh(this.#s.elements,i),Ts(e,n,{saved:s,viewport:i,splats:!1,uploaded:!1,scratch:this.#n.scratch})}};export{mt as BoundaryRenderer,kt as ENV_PRESETS,rt as ExternalAudio,ii as GRACIA_PLAYER_DEFAULT_CSS,nt as GraciaApp,cr as GraciaReactPlayer,dr as GraciaSplats,wt as ModernControls,we as PLAYBACK_SPEEDS,Ra as POLYGON_MAX_CORNERS,Ca as POLYGON_MAX_LAYERS,$t as SCREEN_LOOK,Pa as SECTOR_TILT_MAX,ut as SceneBoundary,at as SceneManipulator,Sn as SplatsObject,st as XRControls,ot as XRInputReader,Tt as XROverlay,$e as XR_LOOK,Vr as boundsShape,We as buildApiSources,fr as envCoefsFromPreset,Sr as fetchStreamingHeader,wr as fetchStreamingMetadata,zr as installGraciaPlayerStyles,_i as isValidBounds,it as loadGraciaModule,it as loadGraciaPlayer,ec as mountGraciaPlayer,vr as screenView,Xr as sectorApexShift,Rr as useGraciaPlayer,Lr as useGraciaPlaylist};
