var Ql=Object.defineProperty;var hr=(t,e)=>{for(var r in e)Ql(t,r,{get:e[r],enumerable:!0})};var pr=class{#e;#n;#t;#r=null;#i=null;#s=null;#o=null;#l=!1;enableMesh=!1;constructor(e,r,n){this.#e=e,this.#n=r,this.#t=n,this.#h(),this.#c()}get player(){return this.#e}set entity(e){if(this.#i?.node?.destroy(),this.#i=null,this.#r=e,!e)return;let r=new this.#n.root.constructor("_SplatShadow",this.#n);r.addComponent("render",{type:"box",castShadows:!0,receiveShadows:!1});let n=r.render.meshInstances[0];n.visible=!1,n.cull=!1,e.addChild(r),this.#i=n}get entity(){return this.#r}dispose(){this.#i?.node?.destroy(),this.#i=null,this.#o&&(this.#n.renderer.setMeshInstanceMatrices=this.#o[0],this.#n.graphicsDevice.draw=this.#o[1],this.#o=null)}renderFrame(){let e=this.#n.graphicsDevice,r=e.width,n=e.height;if(!r||!n)return;let i=this.#r?.getWorldTransform().data,s=this.#t?.getWorldTransform().data,a=this.#t?.camera?.projectionMatrix.data;this.#e.frame({width:r,height:n,viewport:{x:0,y:0,width:r,height:n},mesh:this.enableMesh,...i?{model:i}:{},...s&&a?{camera:{pose:s,projection:a},listener:s}:{}}),this.#h()}#c(){let{renderer:e,graphicsDevice:r}=this.#n,n=e.setMeshInstanceMatrices,i=r.draw;this.#o=[n,i];let s=this;e.setMeshInstanceMatrices=function(...a){return a[0]===s.#i&&(s.#l=!0),n.apply(this,a)},r.draw=function(...a){let o=s.#l;if(s.#l=!1,o){s.enableMesh&&s.#e.isReady&&s.#a();return}return i.apply(this,a)}}#a(){let e=this.#n.graphicsDevice,r=e.gl,n=r.getParameter(r.VIEWPORT),i=e.scope.resolve("matrix_viewProjection").value;!i||!n||(this.#s||(this.#s=new(this.#r.getWorldTransform()).constructor),this.#s.data.set(i),this.#s.mul(this.#r.getWorldTransform()),this.#e.renderMesh(this.#s.data,{x:n[0],y:n[1],width:n[2],height:n[3]}),this.#h())}#h(){let e=this.#n.graphicsDevice;e.shader=null,e.boundVao=null,e.textureUnit=-1;let r=e.textureUnits;if(r)for(let n=0;n<r.length;n++)r[n][0]=r[n][1]=r[n][2]=null}};var Ot={daylight:{ambient:[3.62,3.54,3.37],topDown:[.5,.45,.4]},cloudy:{ambient:[3.19,3.26,3.44],topDown:[.05,.05,.07]},sunset:{ambient:[4.08,3.01,1.95],topDown:[.25,.12,.02],frontBack:[.15,.06,0],leftRight:[-.3,-.12,0]},indoor:{ambient:[3.72,3.37,2.84],topDown:[.3,.25,.15]},shade:{ambient:[3.12,3.3,3.72],topDown:[.1,.15,.3]},night:{ambient:[2.48,2.66,3.01],topDown:[.08,.1,.15]},off:null};function ur(t){let e=new Float32Array(12);return e.set(t.ambient,0),e.set(t.topDown,3),t.frontBack&&e.set(t.frontBack,6),t.leftRight&&e.set(t.leftRight,9),e}var D=1e-6,H=typeof Float32Array<"u"?Float32Array:Array,Ne=Math.random;var Zf=Math.PI/180;Math.hypot||(Math.hypot=function(){for(var t=0,e=arguments.length;e--;)t+=arguments[e]*arguments[e];return Math.sqrt(t)});var Nt={};hr(Nt,{add:()=>_c,adjoint:()=>ac,clone:()=>ec,copy:()=>tc,create:()=>wn,determinant:()=>lc,equals:()=>Ec,exactEquals:()=>Mc,frob:()=>bc,fromMat2d:()=>mc,fromMat4:()=>Jl,fromQuat:()=>gc,fromRotation:()=>dc,fromScaling:()=>fc,fromTranslation:()=>uc,fromValues:()=>rc,identity:()=>ic,invert:()=>oc,mul:()=>Tc,multiply:()=>Ss,multiplyScalar:()=>wc,multiplyScalarAndAdd:()=>Sc,normalFromMat4:()=>yc,projection:()=>xc,rotate:()=>hc,scale:()=>pc,set:()=>nc,str:()=>vc,sub:()=>Pc,subtract:()=>Ms,translate:()=>cc,transpose:()=>sc});function wn(){var t=new H(9);return H!=Float32Array&&(t[1]=0,t[2]=0,t[3]=0,t[5]=0,t[6]=0,t[7]=0),t[0]=1,t[4]=1,t[8]=1,t}function Jl(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[4],t[4]=e[5],t[5]=e[6],t[6]=e[8],t[7]=e[9],t[8]=e[10],t}function ec(t){var e=new H(9);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function tc(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function rc(t,e,r,n,i,s,a,o,l){var h=new H(9);return h[0]=t,h[1]=e,h[2]=r,h[3]=n,h[4]=i,h[5]=s,h[6]=a,h[7]=o,h[8]=l,h}function nc(t,e,r,n,i,s,a,o,l,h){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t[4]=s,t[5]=a,t[6]=o,t[7]=l,t[8]=h,t}function ic(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function sc(t,e){if(t===e){var r=e[1],n=e[2],i=e[5];t[1]=e[3],t[2]=e[6],t[3]=r,t[5]=e[7],t[6]=n,t[7]=i}else t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8];return t}function oc(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],p=c*a-o*h,d=-c*s+o*l,u=h*s-a*l,g=r*p+n*d+i*u;return g?(g=1/g,t[0]=p*g,t[1]=(-c*n+i*h)*g,t[2]=(o*n-i*a)*g,t[3]=d*g,t[4]=(c*r-i*l)*g,t[5]=(-o*r+i*s)*g,t[6]=u*g,t[7]=(-h*r+n*l)*g,t[8]=(a*r-n*s)*g,t):null}function ac(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t[0]=a*c-o*h,t[1]=i*h-n*c,t[2]=n*o-i*a,t[3]=o*l-s*c,t[4]=r*c-i*l,t[5]=i*s-r*o,t[6]=s*h-a*l,t[7]=n*l-r*h,t[8]=r*a-n*s,t}function lc(t){var e=t[0],r=t[1],n=t[2],i=t[3],s=t[4],a=t[5],o=t[6],l=t[7],h=t[8];return e*(h*s-a*l)+r*(-h*i+a*o)+n*(l*i-s*o)}function Ss(t,e,r){var n=e[0],i=e[1],s=e[2],a=e[3],o=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=r[0],u=r[1],g=r[2],f=r[3],m=r[4],y=r[5],v=r[6],_=r[7],b=r[8];return t[0]=d*n+u*a+g*h,t[1]=d*i+u*o+g*c,t[2]=d*s+u*l+g*p,t[3]=f*n+m*a+y*h,t[4]=f*i+m*o+y*c,t[5]=f*s+m*l+y*p,t[6]=v*n+_*a+b*h,t[7]=v*i+_*o+b*c,t[8]=v*s+_*l+b*p,t}function cc(t,e,r){var n=e[0],i=e[1],s=e[2],a=e[3],o=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=r[0],u=r[1];return t[0]=n,t[1]=i,t[2]=s,t[3]=a,t[4]=o,t[5]=l,t[6]=d*n+u*a+h,t[7]=d*i+u*o+c,t[8]=d*s+u*l+p,t}function hc(t,e,r){var n=e[0],i=e[1],s=e[2],a=e[3],o=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=Math.sin(r),u=Math.cos(r);return t[0]=u*n+d*a,t[1]=u*i+d*o,t[2]=u*s+d*l,t[3]=u*a-d*n,t[4]=u*o-d*i,t[5]=u*l-d*s,t[6]=h,t[7]=c,t[8]=p,t}function pc(t,e,r){var n=r[0],i=r[1];return t[0]=n*e[0],t[1]=n*e[1],t[2]=n*e[2],t[3]=i*e[3],t[4]=i*e[4],t[5]=i*e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function uc(t,e){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=e[0],t[7]=e[1],t[8]=1,t}function dc(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=r,t[2]=0,t[3]=-r,t[4]=n,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function fc(t,e){return t[0]=e[0],t[1]=0,t[2]=0,t[3]=0,t[4]=e[1],t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function mc(t,e){return t[0]=e[0],t[1]=e[1],t[2]=0,t[3]=e[2],t[4]=e[3],t[5]=0,t[6]=e[4],t[7]=e[5],t[8]=1,t}function gc(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=r+r,o=n+n,l=i+i,h=r*a,c=n*a,p=n*o,d=i*a,u=i*o,g=i*l,f=s*a,m=s*o,y=s*l;return t[0]=1-p-g,t[3]=c-y,t[6]=d+m,t[1]=c+y,t[4]=1-h-g,t[7]=u-f,t[2]=d-m,t[5]=u+f,t[8]=1-h-p,t}function yc(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],p=e[9],d=e[10],u=e[11],g=e[12],f=e[13],m=e[14],y=e[15],v=r*o-n*a,_=r*l-i*a,b=r*h-s*a,x=n*l-i*o,S=n*h-s*o,C=i*h-s*l,L=c*f-p*g,N=c*m-d*g,T=c*y-u*g,B=p*m-d*f,F=p*y-u*f,w=d*y-u*m,P=v*w-_*F+b*B+x*T-S*N+C*L;return P?(P=1/P,t[0]=(o*w-l*F+h*B)*P,t[1]=(l*T-a*w-h*N)*P,t[2]=(a*F-o*T+h*L)*P,t[3]=(i*F-n*w-s*B)*P,t[4]=(r*w-i*T+s*N)*P,t[5]=(n*T-r*F-s*L)*P,t[6]=(f*C-m*S+y*x)*P,t[7]=(m*b-g*C-y*_)*P,t[8]=(g*S-f*b+y*v)*P,t):null}function xc(t,e,r){return t[0]=2/e,t[1]=0,t[2]=0,t[3]=0,t[4]=-2/r,t[5]=0,t[6]=-1,t[7]=1,t[8]=1,t}function vc(t){return"mat3("+t[0]+", "+t[1]+", "+t[2]+", "+t[3]+", "+t[4]+", "+t[5]+", "+t[6]+", "+t[7]+", "+t[8]+")"}function bc(t){return Math.hypot(t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8])}function _c(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t[4]=e[4]+r[4],t[5]=e[5]+r[5],t[6]=e[6]+r[6],t[7]=e[7]+r[7],t[8]=e[8]+r[8],t}function Ms(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t[3]=e[3]-r[3],t[4]=e[4]-r[4],t[5]=e[5]-r[5],t[6]=e[6]-r[6],t[7]=e[7]-r[7],t[8]=e[8]-r[8],t}function wc(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t[4]=e[4]*r,t[5]=e[5]*r,t[6]=e[6]*r,t[7]=e[7]*r,t[8]=e[8]*r,t}function Sc(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t[3]=e[3]+r[3]*n,t[4]=e[4]+r[4]*n,t[5]=e[5]+r[5]*n,t[6]=e[6]+r[6]*n,t[7]=e[7]+r[7]*n,t[8]=e[8]+r[8]*n,t}function Mc(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]&&t[4]===e[4]&&t[5]===e[5]&&t[6]===e[6]&&t[7]===e[7]&&t[8]===e[8]}function Ec(t,e){var r=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=e[0],d=e[1],u=e[2],g=e[3],f=e[4],m=e[5],y=e[6],v=e[7],_=e[8];return Math.abs(r-p)<=D*Math.max(1,Math.abs(r),Math.abs(p))&&Math.abs(n-d)<=D*Math.max(1,Math.abs(n),Math.abs(d))&&Math.abs(i-u)<=D*Math.max(1,Math.abs(i),Math.abs(u))&&Math.abs(s-g)<=D*Math.max(1,Math.abs(s),Math.abs(g))&&Math.abs(a-f)<=D*Math.max(1,Math.abs(a),Math.abs(f))&&Math.abs(o-m)<=D*Math.max(1,Math.abs(o),Math.abs(m))&&Math.abs(l-y)<=D*Math.max(1,Math.abs(l),Math.abs(y))&&Math.abs(h-v)<=D*Math.max(1,Math.abs(h),Math.abs(v))&&Math.abs(c-_)<=D*Math.max(1,Math.abs(c),Math.abs(_))}var Tc=Ss,Pc=Ms;var O={};hr(O,{add:()=>ph,adjoint:()=>Nc,clone:()=>Cc,copy:()=>Lc,create:()=>Rc,determinant:()=>Fc,equals:()=>mh,exactEquals:()=>fh,frob:()=>hh,fromQuat:()=>eh,fromQuat2:()=>Zc,fromRotation:()=>qc,fromRotationTranslation:()=>Ps,fromRotationTranslationScale:()=>Qc,fromRotationTranslationScaleOrigin:()=>Jc,fromScaling:()=>Wc,fromTranslation:()=>Vc,fromValues:()=>kc,fromXRotation:()=>Hc,fromYRotation:()=>Yc,fromZRotation:()=>$c,frustum:()=>th,getRotation:()=>Kc,getScaling:()=>Rs,getTranslation:()=>jc,identity:()=>Es,invert:()=>Ic,lookAt:()=>ah,mul:()=>gh,multiply:()=>Ts,multiplyScalar:()=>uh,multiplyScalarAndAdd:()=>dh,ortho:()=>sh,orthoNO:()=>Ls,orthoZO:()=>oh,perspective:()=>rh,perspectiveFromFieldOfView:()=>ih,perspectiveNO:()=>Cs,perspectiveZO:()=>nh,rotate:()=>Bc,rotateX:()=>Gc,rotateY:()=>Uc,rotateZ:()=>Xc,scale:()=>zc,set:()=>Ac,str:()=>ch,sub:()=>yh,subtract:()=>ks,targetTo:()=>lh,translate:()=>Dc,transpose:()=>Oc});function Rc(){var t=new H(16);return H!=Float32Array&&(t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0),t[0]=1,t[5]=1,t[10]=1,t[15]=1,t}function Cc(t){var e=new H(16);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function Lc(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function kc(t,e,r,n,i,s,a,o,l,h,c,p,d,u,g,f){var m=new H(16);return m[0]=t,m[1]=e,m[2]=r,m[3]=n,m[4]=i,m[5]=s,m[6]=a,m[7]=o,m[8]=l,m[9]=h,m[10]=c,m[11]=p,m[12]=d,m[13]=u,m[14]=g,m[15]=f,m}function Ac(t,e,r,n,i,s,a,o,l,h,c,p,d,u,g,f,m){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t[4]=s,t[5]=a,t[6]=o,t[7]=l,t[8]=h,t[9]=c,t[10]=p,t[11]=d,t[12]=u,t[13]=g,t[14]=f,t[15]=m,t}function Es(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Oc(t,e){if(t===e){var r=e[1],n=e[2],i=e[3],s=e[6],a=e[7],o=e[11];t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=r,t[6]=e[9],t[7]=e[13],t[8]=n,t[9]=s,t[11]=e[14],t[12]=i,t[13]=a,t[14]=o}else t[0]=e[0],t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=e[1],t[5]=e[5],t[6]=e[9],t[7]=e[13],t[8]=e[2],t[9]=e[6],t[10]=e[10],t[11]=e[14],t[12]=e[3],t[13]=e[7],t[14]=e[11],t[15]=e[15];return t}function Ic(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],p=e[9],d=e[10],u=e[11],g=e[12],f=e[13],m=e[14],y=e[15],v=r*o-n*a,_=r*l-i*a,b=r*h-s*a,x=n*l-i*o,S=n*h-s*o,C=i*h-s*l,L=c*f-p*g,N=c*m-d*g,T=c*y-u*g,B=p*m-d*f,F=p*y-u*f,w=d*y-u*m,P=v*w-_*F+b*B+x*T-S*N+C*L;return P?(P=1/P,t[0]=(o*w-l*F+h*B)*P,t[1]=(i*F-n*w-s*B)*P,t[2]=(f*C-m*S+y*x)*P,t[3]=(d*S-p*C-u*x)*P,t[4]=(l*T-a*w-h*N)*P,t[5]=(r*w-i*T+s*N)*P,t[6]=(m*b-g*C-y*_)*P,t[7]=(c*C-d*b+u*_)*P,t[8]=(a*F-o*T+h*L)*P,t[9]=(n*T-r*F-s*L)*P,t[10]=(g*S-f*b+y*v)*P,t[11]=(p*b-c*S-u*v)*P,t[12]=(o*N-a*B-l*L)*P,t[13]=(r*B-n*N+i*L)*P,t[14]=(f*_-g*x-m*v)*P,t[15]=(c*x-p*_+d*v)*P,t):null}function Nc(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],p=e[9],d=e[10],u=e[11],g=e[12],f=e[13],m=e[14],y=e[15];return t[0]=o*(d*y-u*m)-p*(l*y-h*m)+f*(l*u-h*d),t[1]=-(n*(d*y-u*m)-p*(i*y-s*m)+f*(i*u-s*d)),t[2]=n*(l*y-h*m)-o*(i*y-s*m)+f*(i*h-s*l),t[3]=-(n*(l*u-h*d)-o*(i*u-s*d)+p*(i*h-s*l)),t[4]=-(a*(d*y-u*m)-c*(l*y-h*m)+g*(l*u-h*d)),t[5]=r*(d*y-u*m)-c*(i*y-s*m)+g*(i*u-s*d),t[6]=-(r*(l*y-h*m)-a*(i*y-s*m)+g*(i*h-s*l)),t[7]=r*(l*u-h*d)-a*(i*u-s*d)+c*(i*h-s*l),t[8]=a*(p*y-u*f)-c*(o*y-h*f)+g*(o*u-h*p),t[9]=-(r*(p*y-u*f)-c*(n*y-s*f)+g*(n*u-s*p)),t[10]=r*(o*y-h*f)-a*(n*y-s*f)+g*(n*h-s*o),t[11]=-(r*(o*u-h*p)-a*(n*u-s*p)+c*(n*h-s*o)),t[12]=-(a*(p*m-d*f)-c*(o*m-l*f)+g*(o*d-l*p)),t[13]=r*(p*m-d*f)-c*(n*m-i*f)+g*(n*d-i*p),t[14]=-(r*(o*m-l*f)-a*(n*m-i*f)+g*(n*l-i*o)),t[15]=r*(o*d-l*p)-a*(n*d-i*p)+c*(n*l-i*o),t}function Fc(t){var e=t[0],r=t[1],n=t[2],i=t[3],s=t[4],a=t[5],o=t[6],l=t[7],h=t[8],c=t[9],p=t[10],d=t[11],u=t[12],g=t[13],f=t[14],m=t[15],y=e*a-r*s,v=e*o-n*s,_=e*l-i*s,b=r*o-n*a,x=r*l-i*a,S=n*l-i*o,C=h*g-c*u,L=h*f-p*u,N=h*m-d*u,T=c*f-p*g,B=c*m-d*g,F=p*m-d*f;return y*F-v*B+_*T+b*N-x*L+S*C}function Ts(t,e,r){var n=e[0],i=e[1],s=e[2],a=e[3],o=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=e[9],u=e[10],g=e[11],f=e[12],m=e[13],y=e[14],v=e[15],_=r[0],b=r[1],x=r[2],S=r[3];return t[0]=_*n+b*o+x*p+S*f,t[1]=_*i+b*l+x*d+S*m,t[2]=_*s+b*h+x*u+S*y,t[3]=_*a+b*c+x*g+S*v,_=r[4],b=r[5],x=r[6],S=r[7],t[4]=_*n+b*o+x*p+S*f,t[5]=_*i+b*l+x*d+S*m,t[6]=_*s+b*h+x*u+S*y,t[7]=_*a+b*c+x*g+S*v,_=r[8],b=r[9],x=r[10],S=r[11],t[8]=_*n+b*o+x*p+S*f,t[9]=_*i+b*l+x*d+S*m,t[10]=_*s+b*h+x*u+S*y,t[11]=_*a+b*c+x*g+S*v,_=r[12],b=r[13],x=r[14],S=r[15],t[12]=_*n+b*o+x*p+S*f,t[13]=_*i+b*l+x*d+S*m,t[14]=_*s+b*h+x*u+S*y,t[15]=_*a+b*c+x*g+S*v,t}function Dc(t,e,r){var n=r[0],i=r[1],s=r[2],a,o,l,h,c,p,d,u,g,f,m,y;return e===t?(t[12]=e[0]*n+e[4]*i+e[8]*s+e[12],t[13]=e[1]*n+e[5]*i+e[9]*s+e[13],t[14]=e[2]*n+e[6]*i+e[10]*s+e[14],t[15]=e[3]*n+e[7]*i+e[11]*s+e[15]):(a=e[0],o=e[1],l=e[2],h=e[3],c=e[4],p=e[5],d=e[6],u=e[7],g=e[8],f=e[9],m=e[10],y=e[11],t[0]=a,t[1]=o,t[2]=l,t[3]=h,t[4]=c,t[5]=p,t[6]=d,t[7]=u,t[8]=g,t[9]=f,t[10]=m,t[11]=y,t[12]=a*n+c*i+g*s+e[12],t[13]=o*n+p*i+f*s+e[13],t[14]=l*n+d*i+m*s+e[14],t[15]=h*n+u*i+y*s+e[15]),t}function zc(t,e,r){var n=r[0],i=r[1],s=r[2];return t[0]=e[0]*n,t[1]=e[1]*n,t[2]=e[2]*n,t[3]=e[3]*n,t[4]=e[4]*i,t[5]=e[5]*i,t[6]=e[6]*i,t[7]=e[7]*i,t[8]=e[8]*s,t[9]=e[9]*s,t[10]=e[10]*s,t[11]=e[11]*s,t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function Bc(t,e,r,n){var i=n[0],s=n[1],a=n[2],o=Math.hypot(i,s,a),l,h,c,p,d,u,g,f,m,y,v,_,b,x,S,C,L,N,T,B,F,w,P,R;return o<D?null:(o=1/o,i*=o,s*=o,a*=o,l=Math.sin(r),h=Math.cos(r),c=1-h,p=e[0],d=e[1],u=e[2],g=e[3],f=e[4],m=e[5],y=e[6],v=e[7],_=e[8],b=e[9],x=e[10],S=e[11],C=i*i*c+h,L=s*i*c+a*l,N=a*i*c-s*l,T=i*s*c-a*l,B=s*s*c+h,F=a*s*c+i*l,w=i*a*c+s*l,P=s*a*c-i*l,R=a*a*c+h,t[0]=p*C+f*L+_*N,t[1]=d*C+m*L+b*N,t[2]=u*C+y*L+x*N,t[3]=g*C+v*L+S*N,t[4]=p*T+f*B+_*F,t[5]=d*T+m*B+b*F,t[6]=u*T+y*B+x*F,t[7]=g*T+v*B+S*F,t[8]=p*w+f*P+_*R,t[9]=d*w+m*P+b*R,t[10]=u*w+y*P+x*R,t[11]=g*w+v*P+S*R,e!==t&&(t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t)}function Gc(t,e,r){var n=Math.sin(r),i=Math.cos(r),s=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=e[9],p=e[10],d=e[11];return e!==t&&(t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[4]=s*i+h*n,t[5]=a*i+c*n,t[6]=o*i+p*n,t[7]=l*i+d*n,t[8]=h*i-s*n,t[9]=c*i-a*n,t[10]=p*i-o*n,t[11]=d*i-l*n,t}function Uc(t,e,r){var n=Math.sin(r),i=Math.cos(r),s=e[0],a=e[1],o=e[2],l=e[3],h=e[8],c=e[9],p=e[10],d=e[11];return e!==t&&(t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*i-h*n,t[1]=a*i-c*n,t[2]=o*i-p*n,t[3]=l*i-d*n,t[8]=s*n+h*i,t[9]=a*n+c*i,t[10]=o*n+p*i,t[11]=l*n+d*i,t}function Xc(t,e,r){var n=Math.sin(r),i=Math.cos(r),s=e[0],a=e[1],o=e[2],l=e[3],h=e[4],c=e[5],p=e[6],d=e[7];return e!==t&&(t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*i+h*n,t[1]=a*i+c*n,t[2]=o*i+p*n,t[3]=l*i+d*n,t[4]=h*i-s*n,t[5]=c*i-a*n,t[6]=p*i-o*n,t[7]=d*i-l*n,t}function Vc(t,e){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=e[0],t[13]=e[1],t[14]=e[2],t[15]=1,t}function Wc(t,e){return t[0]=e[0],t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=e[1],t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=e[2],t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function qc(t,e,r){var n=r[0],i=r[1],s=r[2],a=Math.hypot(n,i,s),o,l,h;return a<D?null:(a=1/a,n*=a,i*=a,s*=a,o=Math.sin(e),l=Math.cos(e),h=1-l,t[0]=n*n*h+l,t[1]=i*n*h+s*o,t[2]=s*n*h-i*o,t[3]=0,t[4]=n*i*h-s*o,t[5]=i*i*h+l,t[6]=s*i*h+n*o,t[7]=0,t[8]=n*s*h+i*o,t[9]=i*s*h-n*o,t[10]=s*s*h+l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t)}function Hc(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=n,t[6]=r,t[7]=0,t[8]=0,t[9]=-r,t[10]=n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Yc(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=0,t[2]=-r,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=r,t[9]=0,t[10]=n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function $c(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=r,t[2]=0,t[3]=0,t[4]=-r,t[5]=n,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Ps(t,e,r){var n=e[0],i=e[1],s=e[2],a=e[3],o=n+n,l=i+i,h=s+s,c=n*o,p=n*l,d=n*h,u=i*l,g=i*h,f=s*h,m=a*o,y=a*l,v=a*h;return t[0]=1-(u+f),t[1]=p+v,t[2]=d-y,t[3]=0,t[4]=p-v,t[5]=1-(c+f),t[6]=g+m,t[7]=0,t[8]=d+y,t[9]=g-m,t[10]=1-(c+u),t[11]=0,t[12]=r[0],t[13]=r[1],t[14]=r[2],t[15]=1,t}function Zc(t,e){var r=new H(3),n=-e[0],i=-e[1],s=-e[2],a=e[3],o=e[4],l=e[5],h=e[6],c=e[7],p=n*n+i*i+s*s+a*a;return p>0?(r[0]=(o*a+c*n+l*s-h*i)*2/p,r[1]=(l*a+c*i+h*n-o*s)*2/p,r[2]=(h*a+c*s+o*i-l*n)*2/p):(r[0]=(o*a+c*n+l*s-h*i)*2,r[1]=(l*a+c*i+h*n-o*s)*2,r[2]=(h*a+c*s+o*i-l*n)*2),Ps(t,e,r),t}function jc(t,e){return t[0]=e[12],t[1]=e[13],t[2]=e[14],t}function Rs(t,e){var r=e[0],n=e[1],i=e[2],s=e[4],a=e[5],o=e[6],l=e[8],h=e[9],c=e[10];return t[0]=Math.hypot(r,n,i),t[1]=Math.hypot(s,a,o),t[2]=Math.hypot(l,h,c),t}function Kc(t,e){var r=new H(3);Rs(r,e);var n=1/r[0],i=1/r[1],s=1/r[2],a=e[0]*n,o=e[1]*i,l=e[2]*s,h=e[4]*n,c=e[5]*i,p=e[6]*s,d=e[8]*n,u=e[9]*i,g=e[10]*s,f=a+c+g,m=0;return f>0?(m=Math.sqrt(f+1)*2,t[3]=.25*m,t[0]=(p-u)/m,t[1]=(d-l)/m,t[2]=(o-h)/m):a>c&&a>g?(m=Math.sqrt(1+a-c-g)*2,t[3]=(p-u)/m,t[0]=.25*m,t[1]=(o+h)/m,t[2]=(d+l)/m):c>g?(m=Math.sqrt(1+c-a-g)*2,t[3]=(d-l)/m,t[0]=(o+h)/m,t[1]=.25*m,t[2]=(p+u)/m):(m=Math.sqrt(1+g-a-c)*2,t[3]=(o-h)/m,t[0]=(d+l)/m,t[1]=(p+u)/m,t[2]=.25*m),t}function Qc(t,e,r,n){var i=e[0],s=e[1],a=e[2],o=e[3],l=i+i,h=s+s,c=a+a,p=i*l,d=i*h,u=i*c,g=s*h,f=s*c,m=a*c,y=o*l,v=o*h,_=o*c,b=n[0],x=n[1],S=n[2];return t[0]=(1-(g+m))*b,t[1]=(d+_)*b,t[2]=(u-v)*b,t[3]=0,t[4]=(d-_)*x,t[5]=(1-(p+m))*x,t[6]=(f+y)*x,t[7]=0,t[8]=(u+v)*S,t[9]=(f-y)*S,t[10]=(1-(p+g))*S,t[11]=0,t[12]=r[0],t[13]=r[1],t[14]=r[2],t[15]=1,t}function Jc(t,e,r,n,i){var s=e[0],a=e[1],o=e[2],l=e[3],h=s+s,c=a+a,p=o+o,d=s*h,u=s*c,g=s*p,f=a*c,m=a*p,y=o*p,v=l*h,_=l*c,b=l*p,x=n[0],S=n[1],C=n[2],L=i[0],N=i[1],T=i[2],B=(1-(f+y))*x,F=(u+b)*x,w=(g-_)*x,P=(u-b)*S,R=(1-(d+y))*S,z=(m+v)*S,W=(g+_)*C,ee=(m-v)*C,Le=(1-(d+f))*C;return t[0]=B,t[1]=F,t[2]=w,t[3]=0,t[4]=P,t[5]=R,t[6]=z,t[7]=0,t[8]=W,t[9]=ee,t[10]=Le,t[11]=0,t[12]=r[0]+L-(B*L+P*N+W*T),t[13]=r[1]+N-(F*L+R*N+ee*T),t[14]=r[2]+T-(w*L+z*N+Le*T),t[15]=1,t}function eh(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=r+r,o=n+n,l=i+i,h=r*a,c=n*a,p=n*o,d=i*a,u=i*o,g=i*l,f=s*a,m=s*o,y=s*l;return t[0]=1-p-g,t[1]=c+y,t[2]=d-m,t[3]=0,t[4]=c-y,t[5]=1-h-g,t[6]=u+f,t[7]=0,t[8]=d+m,t[9]=u-f,t[10]=1-h-p,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function th(t,e,r,n,i,s,a){var o=1/(r-e),l=1/(i-n),h=1/(s-a);return t[0]=s*2*o,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s*2*l,t[6]=0,t[7]=0,t[8]=(r+e)*o,t[9]=(i+n)*l,t[10]=(a+s)*h,t[11]=-1,t[12]=0,t[13]=0,t[14]=a*s*2*h,t[15]=0,t}function Cs(t,e,r,n,i){var s=1/Math.tan(e/2),a;return t[0]=s/r,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,i!=null&&i!==1/0?(a=1/(n-i),t[10]=(i+n)*a,t[14]=2*i*n*a):(t[10]=-1,t[14]=-2*n),t}var rh=Cs;function nh(t,e,r,n,i){var s=1/Math.tan(e/2),a;return t[0]=s/r,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,i!=null&&i!==1/0?(a=1/(n-i),t[10]=i*a,t[14]=i*n*a):(t[10]=-1,t[14]=-n),t}function ih(t,e,r,n){var i=Math.tan(e.upDegrees*Math.PI/180),s=Math.tan(e.downDegrees*Math.PI/180),a=Math.tan(e.leftDegrees*Math.PI/180),o=Math.tan(e.rightDegrees*Math.PI/180),l=2/(a+o),h=2/(i+s);return t[0]=l,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=h,t[6]=0,t[7]=0,t[8]=-((a-o)*l*.5),t[9]=(i-s)*h*.5,t[10]=n/(r-n),t[11]=-1,t[12]=0,t[13]=0,t[14]=n*r/(r-n),t[15]=0,t}function Ls(t,e,r,n,i,s,a){var o=1/(e-r),l=1/(n-i),h=1/(s-a);return t[0]=-2*o,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*l,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=2*h,t[11]=0,t[12]=(e+r)*o,t[13]=(i+n)*l,t[14]=(a+s)*h,t[15]=1,t}var sh=Ls;function oh(t,e,r,n,i,s,a){var o=1/(e-r),l=1/(n-i),h=1/(s-a);return t[0]=-2*o,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*l,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=h,t[11]=0,t[12]=(e+r)*o,t[13]=(i+n)*l,t[14]=s*h,t[15]=1,t}function ah(t,e,r,n){var i,s,a,o,l,h,c,p,d,u,g=e[0],f=e[1],m=e[2],y=n[0],v=n[1],_=n[2],b=r[0],x=r[1],S=r[2];return Math.abs(g-b)<D&&Math.abs(f-x)<D&&Math.abs(m-S)<D?Es(t):(c=g-b,p=f-x,d=m-S,u=1/Math.hypot(c,p,d),c*=u,p*=u,d*=u,i=v*d-_*p,s=_*c-y*d,a=y*p-v*c,u=Math.hypot(i,s,a),u?(u=1/u,i*=u,s*=u,a*=u):(i=0,s=0,a=0),o=p*a-d*s,l=d*i-c*a,h=c*s-p*i,u=Math.hypot(o,l,h),u?(u=1/u,o*=u,l*=u,h*=u):(o=0,l=0,h=0),t[0]=i,t[1]=o,t[2]=c,t[3]=0,t[4]=s,t[5]=l,t[6]=p,t[7]=0,t[8]=a,t[9]=h,t[10]=d,t[11]=0,t[12]=-(i*g+s*f+a*m),t[13]=-(o*g+l*f+h*m),t[14]=-(c*g+p*f+d*m),t[15]=1,t)}function lh(t,e,r,n){var i=e[0],s=e[1],a=e[2],o=n[0],l=n[1],h=n[2],c=i-r[0],p=s-r[1],d=a-r[2],u=c*c+p*p+d*d;u>0&&(u=1/Math.sqrt(u),c*=u,p*=u,d*=u);var g=l*d-h*p,f=h*c-o*d,m=o*p-l*c;return u=g*g+f*f+m*m,u>0&&(u=1/Math.sqrt(u),g*=u,f*=u,m*=u),t[0]=g,t[1]=f,t[2]=m,t[3]=0,t[4]=p*m-d*f,t[5]=d*g-c*m,t[6]=c*f-p*g,t[7]=0,t[8]=c,t[9]=p,t[10]=d,t[11]=0,t[12]=i,t[13]=s,t[14]=a,t[15]=1,t}function ch(t){return"mat4("+t[0]+", "+t[1]+", "+t[2]+", "+t[3]+", "+t[4]+", "+t[5]+", "+t[6]+", "+t[7]+", "+t[8]+", "+t[9]+", "+t[10]+", "+t[11]+", "+t[12]+", "+t[13]+", "+t[14]+", "+t[15]+")"}function hh(t){return Math.hypot(t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8],t[9],t[10],t[11],t[12],t[13],t[14],t[15])}function ph(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t[4]=e[4]+r[4],t[5]=e[5]+r[5],t[6]=e[6]+r[6],t[7]=e[7]+r[7],t[8]=e[8]+r[8],t[9]=e[9]+r[9],t[10]=e[10]+r[10],t[11]=e[11]+r[11],t[12]=e[12]+r[12],t[13]=e[13]+r[13],t[14]=e[14]+r[14],t[15]=e[15]+r[15],t}function ks(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t[3]=e[3]-r[3],t[4]=e[4]-r[4],t[5]=e[5]-r[5],t[6]=e[6]-r[6],t[7]=e[7]-r[7],t[8]=e[8]-r[8],t[9]=e[9]-r[9],t[10]=e[10]-r[10],t[11]=e[11]-r[11],t[12]=e[12]-r[12],t[13]=e[13]-r[13],t[14]=e[14]-r[14],t[15]=e[15]-r[15],t}function uh(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t[4]=e[4]*r,t[5]=e[5]*r,t[6]=e[6]*r,t[7]=e[7]*r,t[8]=e[8]*r,t[9]=e[9]*r,t[10]=e[10]*r,t[11]=e[11]*r,t[12]=e[12]*r,t[13]=e[13]*r,t[14]=e[14]*r,t[15]=e[15]*r,t}function dh(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t[3]=e[3]+r[3]*n,t[4]=e[4]+r[4]*n,t[5]=e[5]+r[5]*n,t[6]=e[6]+r[6]*n,t[7]=e[7]+r[7]*n,t[8]=e[8]+r[8]*n,t[9]=e[9]+r[9]*n,t[10]=e[10]+r[10]*n,t[11]=e[11]+r[11]*n,t[12]=e[12]+r[12]*n,t[13]=e[13]+r[13]*n,t[14]=e[14]+r[14]*n,t[15]=e[15]+r[15]*n,t}function fh(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]&&t[4]===e[4]&&t[5]===e[5]&&t[6]===e[6]&&t[7]===e[7]&&t[8]===e[8]&&t[9]===e[9]&&t[10]===e[10]&&t[11]===e[11]&&t[12]===e[12]&&t[13]===e[13]&&t[14]===e[14]&&t[15]===e[15]}function mh(t,e){var r=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=t[9],d=t[10],u=t[11],g=t[12],f=t[13],m=t[14],y=t[15],v=e[0],_=e[1],b=e[2],x=e[3],S=e[4],C=e[5],L=e[6],N=e[7],T=e[8],B=e[9],F=e[10],w=e[11],P=e[12],R=e[13],z=e[14],W=e[15];return Math.abs(r-v)<=D*Math.max(1,Math.abs(r),Math.abs(v))&&Math.abs(n-_)<=D*Math.max(1,Math.abs(n),Math.abs(_))&&Math.abs(i-b)<=D*Math.max(1,Math.abs(i),Math.abs(b))&&Math.abs(s-x)<=D*Math.max(1,Math.abs(s),Math.abs(x))&&Math.abs(a-S)<=D*Math.max(1,Math.abs(a),Math.abs(S))&&Math.abs(o-C)<=D*Math.max(1,Math.abs(o),Math.abs(C))&&Math.abs(l-L)<=D*Math.max(1,Math.abs(l),Math.abs(L))&&Math.abs(h-N)<=D*Math.max(1,Math.abs(h),Math.abs(N))&&Math.abs(c-T)<=D*Math.max(1,Math.abs(c),Math.abs(T))&&Math.abs(p-B)<=D*Math.max(1,Math.abs(p),Math.abs(B))&&Math.abs(d-F)<=D*Math.max(1,Math.abs(d),Math.abs(F))&&Math.abs(u-w)<=D*Math.max(1,Math.abs(u),Math.abs(w))&&Math.abs(g-P)<=D*Math.max(1,Math.abs(g),Math.abs(P))&&Math.abs(f-R)<=D*Math.max(1,Math.abs(f),Math.abs(R))&&Math.abs(m-z)<=D*Math.max(1,Math.abs(m),Math.abs(z))&&Math.abs(y-W)<=D*Math.max(1,Math.abs(y),Math.abs(W))}var gh=Ts,yh=ks;var U={};hr(U,{add:()=>xp,calculateW:()=>ap,clone:()=>fp,conjugate:()=>pp,copy:()=>gp,create:()=>En,dot:()=>io,equals:()=>Mp,exactEquals:()=>Sp,exp:()=>eo,fromEuler:()=>up,fromMat3:()=>ro,fromValues:()=>mp,getAngle:()=>np,getAxisAngle:()=>rp,identity:()=>tp,invert:()=>hp,len:()=>_p,length:()=>so,lerp:()=>bp,ln:()=>to,mul:()=>vp,multiply:()=>Js,normalize:()=>Tn,pow:()=>lp,random:()=>cp,rotateX:()=>ip,rotateY:()=>sp,rotateZ:()=>op,rotationTo:()=>Ep,scale:()=>no,set:()=>yp,setAxes:()=>Pp,setAxisAngle:()=>Qs,slerp:()=>gr,sqlerp:()=>Tp,sqrLen:()=>wp,squaredLength:()=>oo,str:()=>dp});var M={};hr(M,{add:()=>_h,angle:()=>Uh,bezier:()=>Oh,ceil:()=>wh,clone:()=>xh,copy:()=>vh,create:()=>dr,cross:()=>Ft,dist:()=>Zh,distance:()=>Fs,div:()=>$h,divide:()=>Ns,dot:()=>mr,equals:()=>qh,exactEquals:()=>Wh,floor:()=>Sh,forEach:()=>Qh,fromValues:()=>fr,hermite:()=>Ah,inverse:()=>Lh,len:()=>Mn,length:()=>As,lerp:()=>kh,max:()=>Eh,min:()=>Mh,mul:()=>Yh,multiply:()=>Is,negate:()=>Ch,normalize:()=>Sn,random:()=>Ih,rotateX:()=>zh,rotateY:()=>Bh,rotateZ:()=>Gh,round:()=>Th,scale:()=>Ph,scaleAndAdd:()=>Rh,set:()=>bh,sqrDist:()=>jh,sqrLen:()=>Kh,squaredDistance:()=>Ds,squaredLength:()=>zs,str:()=>Vh,sub:()=>Hh,subtract:()=>Os,transformMat3:()=>Fh,transformMat4:()=>Nh,transformQuat:()=>Dh,zero:()=>Xh});function dr(){var t=new H(3);return H!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t}function xh(t){var e=new H(3);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function As(t){var e=t[0],r=t[1],n=t[2];return Math.hypot(e,r,n)}function fr(t,e,r){var n=new H(3);return n[0]=t,n[1]=e,n[2]=r,n}function vh(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t}function bh(t,e,r,n){return t[0]=e,t[1]=r,t[2]=n,t}function _h(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t}function Os(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t}function Is(t,e,r){return t[0]=e[0]*r[0],t[1]=e[1]*r[1],t[2]=e[2]*r[2],t}function Ns(t,e,r){return t[0]=e[0]/r[0],t[1]=e[1]/r[1],t[2]=e[2]/r[2],t}function wh(t,e){return t[0]=Math.ceil(e[0]),t[1]=Math.ceil(e[1]),t[2]=Math.ceil(e[2]),t}function Sh(t,e){return t[0]=Math.floor(e[0]),t[1]=Math.floor(e[1]),t[2]=Math.floor(e[2]),t}function Mh(t,e,r){return t[0]=Math.min(e[0],r[0]),t[1]=Math.min(e[1],r[1]),t[2]=Math.min(e[2],r[2]),t}function Eh(t,e,r){return t[0]=Math.max(e[0],r[0]),t[1]=Math.max(e[1],r[1]),t[2]=Math.max(e[2],r[2]),t}function Th(t,e){return t[0]=Math.round(e[0]),t[1]=Math.round(e[1]),t[2]=Math.round(e[2]),t}function Ph(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t}function Rh(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t}function Fs(t,e){var r=e[0]-t[0],n=e[1]-t[1],i=e[2]-t[2];return Math.hypot(r,n,i)}function Ds(t,e){var r=e[0]-t[0],n=e[1]-t[1],i=e[2]-t[2];return r*r+n*n+i*i}function zs(t){var e=t[0],r=t[1],n=t[2];return e*e+r*r+n*n}function Ch(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t}function Lh(t,e){return t[0]=1/e[0],t[1]=1/e[1],t[2]=1/e[2],t}function Sn(t,e){var r=e[0],n=e[1],i=e[2],s=r*r+n*n+i*i;return s>0&&(s=1/Math.sqrt(s)),t[0]=e[0]*s,t[1]=e[1]*s,t[2]=e[2]*s,t}function mr(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function Ft(t,e,r){var n=e[0],i=e[1],s=e[2],a=r[0],o=r[1],l=r[2];return t[0]=i*l-s*o,t[1]=s*a-n*l,t[2]=n*o-i*a,t}function kh(t,e,r,n){var i=e[0],s=e[1],a=e[2];return t[0]=i+n*(r[0]-i),t[1]=s+n*(r[1]-s),t[2]=a+n*(r[2]-a),t}function Ah(t,e,r,n,i,s){var a=s*s,o=a*(2*s-3)+1,l=a*(s-2)+s,h=a*(s-1),c=a*(3-2*s);return t[0]=e[0]*o+r[0]*l+n[0]*h+i[0]*c,t[1]=e[1]*o+r[1]*l+n[1]*h+i[1]*c,t[2]=e[2]*o+r[2]*l+n[2]*h+i[2]*c,t}function Oh(t,e,r,n,i,s){var a=1-s,o=a*a,l=s*s,h=o*a,c=3*s*o,p=3*l*a,d=l*s;return t[0]=e[0]*h+r[0]*c+n[0]*p+i[0]*d,t[1]=e[1]*h+r[1]*c+n[1]*p+i[1]*d,t[2]=e[2]*h+r[2]*c+n[2]*p+i[2]*d,t}function Ih(t,e){e=e||1;var r=Ne()*2*Math.PI,n=Ne()*2-1,i=Math.sqrt(1-n*n)*e;return t[0]=Math.cos(r)*i,t[1]=Math.sin(r)*i,t[2]=n*e,t}function Nh(t,e,r){var n=e[0],i=e[1],s=e[2],a=r[3]*n+r[7]*i+r[11]*s+r[15];return a=a||1,t[0]=(r[0]*n+r[4]*i+r[8]*s+r[12])/a,t[1]=(r[1]*n+r[5]*i+r[9]*s+r[13])/a,t[2]=(r[2]*n+r[6]*i+r[10]*s+r[14])/a,t}function Fh(t,e,r){var n=e[0],i=e[1],s=e[2];return t[0]=n*r[0]+i*r[3]+s*r[6],t[1]=n*r[1]+i*r[4]+s*r[7],t[2]=n*r[2]+i*r[5]+s*r[8],t}function Dh(t,e,r){var n=r[0],i=r[1],s=r[2],a=r[3],o=e[0],l=e[1],h=e[2],c=i*h-s*l,p=s*o-n*h,d=n*l-i*o,u=i*d-s*p,g=s*c-n*d,f=n*p-i*c,m=a*2;return c*=m,p*=m,d*=m,u*=2,g*=2,f*=2,t[0]=o+c+u,t[1]=l+p+g,t[2]=h+d+f,t}function zh(t,e,r,n){var i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[0],s[1]=i[1]*Math.cos(n)-i[2]*Math.sin(n),s[2]=i[1]*Math.sin(n)+i[2]*Math.cos(n),t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function Bh(t,e,r,n){var i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[2]*Math.sin(n)+i[0]*Math.cos(n),s[1]=i[1],s[2]=i[2]*Math.cos(n)-i[0]*Math.sin(n),t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function Gh(t,e,r,n){var i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[0]*Math.cos(n)-i[1]*Math.sin(n),s[1]=i[0]*Math.sin(n)+i[1]*Math.cos(n),s[2]=i[2],t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function Uh(t,e){var r=t[0],n=t[1],i=t[2],s=e[0],a=e[1],o=e[2],l=Math.sqrt(r*r+n*n+i*i),h=Math.sqrt(s*s+a*a+o*o),c=l*h,p=c&&mr(t,e)/c;return Math.acos(Math.min(Math.max(p,-1),1))}function Xh(t){return t[0]=0,t[1]=0,t[2]=0,t}function Vh(t){return"vec3("+t[0]+", "+t[1]+", "+t[2]+")"}function Wh(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]}function qh(t,e){var r=t[0],n=t[1],i=t[2],s=e[0],a=e[1],o=e[2];return Math.abs(r-s)<=D*Math.max(1,Math.abs(r),Math.abs(s))&&Math.abs(n-a)<=D*Math.max(1,Math.abs(n),Math.abs(a))&&Math.abs(i-o)<=D*Math.max(1,Math.abs(i),Math.abs(o))}var Hh=Os,Yh=Is,$h=Ns,Zh=Fs,jh=Ds,Mn=As,Kh=zs,Qh=(function(){var t=dr();return function(e,r,n,i,s,a){var o,l;for(r||(r=3),n||(n=0),i?l=Math.min(i*r+n,e.length):l=e.length,o=n;o<l;o+=r)t[0]=e[o],t[1]=e[o+1],t[2]=e[o+2],s(t,t,a),e[o]=t[0],e[o+1]=t[1],e[o+2]=t[2];return e}})();function Jh(){var t=new H(4);return H!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0,t[3]=0),t}function Bs(t){var e=new H(4);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function Gs(t,e,r,n){var i=new H(4);return i[0]=t,i[1]=e,i[2]=r,i[3]=n,i}function Us(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t}function Xs(t,e,r,n,i){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t}function Vs(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t}function Ws(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t}function qs(t){var e=t[0],r=t[1],n=t[2],i=t[3];return Math.hypot(e,r,n,i)}function Hs(t){var e=t[0],r=t[1],n=t[2],i=t[3];return e*e+r*r+n*n+i*i}function Ys(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=r*r+n*n+i*i+s*s;return a>0&&(a=1/Math.sqrt(a)),t[0]=r*a,t[1]=n*a,t[2]=i*a,t[3]=s*a,t}function $s(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3]}function Zs(t,e,r,n){var i=e[0],s=e[1],a=e[2],o=e[3];return t[0]=i+n*(r[0]-i),t[1]=s+n*(r[1]-s),t[2]=a+n*(r[2]-a),t[3]=o+n*(r[3]-o),t}function js(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]}function Ks(t,e){var r=t[0],n=t[1],i=t[2],s=t[3],a=e[0],o=e[1],l=e[2],h=e[3];return Math.abs(r-a)<=D*Math.max(1,Math.abs(r),Math.abs(a))&&Math.abs(n-o)<=D*Math.max(1,Math.abs(n),Math.abs(o))&&Math.abs(i-l)<=D*Math.max(1,Math.abs(i),Math.abs(l))&&Math.abs(s-h)<=D*Math.max(1,Math.abs(s),Math.abs(h))}var jf=(function(){var t=Jh();return function(e,r,n,i,s,a){var o,l;for(r||(r=4),n||(n=0),i?l=Math.min(i*r+n,e.length):l=e.length,o=n;o<l;o+=r)t[0]=e[o],t[1]=e[o+1],t[2]=e[o+2],t[3]=e[o+3],s(t,t,a),e[o]=t[0],e[o+1]=t[1],e[o+2]=t[2],e[o+3]=t[3];return e}})();function En(){var t=new H(4);return H!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t[3]=1,t}function tp(t){return t[0]=0,t[1]=0,t[2]=0,t[3]=1,t}function Qs(t,e,r){r=r*.5;var n=Math.sin(r);return t[0]=n*e[0],t[1]=n*e[1],t[2]=n*e[2],t[3]=Math.cos(r),t}function rp(t,e){var r=Math.acos(e[3])*2,n=Math.sin(r/2);return n>D?(t[0]=e[0]/n,t[1]=e[1]/n,t[2]=e[2]/n):(t[0]=1,t[1]=0,t[2]=0),r}function np(t,e){var r=io(t,e);return Math.acos(2*r*r-1)}function Js(t,e,r){var n=e[0],i=e[1],s=e[2],a=e[3],o=r[0],l=r[1],h=r[2],c=r[3];return t[0]=n*c+a*o+i*h-s*l,t[1]=i*c+a*l+s*o-n*h,t[2]=s*c+a*h+n*l-i*o,t[3]=a*c-n*o-i*l-s*h,t}function ip(t,e,r){r*=.5;var n=e[0],i=e[1],s=e[2],a=e[3],o=Math.sin(r),l=Math.cos(r);return t[0]=n*l+a*o,t[1]=i*l+s*o,t[2]=s*l-i*o,t[3]=a*l-n*o,t}function sp(t,e,r){r*=.5;var n=e[0],i=e[1],s=e[2],a=e[3],o=Math.sin(r),l=Math.cos(r);return t[0]=n*l-s*o,t[1]=i*l+a*o,t[2]=s*l+n*o,t[3]=a*l-i*o,t}function op(t,e,r){r*=.5;var n=e[0],i=e[1],s=e[2],a=e[3],o=Math.sin(r),l=Math.cos(r);return t[0]=n*l+i*o,t[1]=i*l-n*o,t[2]=s*l+a*o,t[3]=a*l-s*o,t}function ap(t,e){var r=e[0],n=e[1],i=e[2];return t[0]=r,t[1]=n,t[2]=i,t[3]=Math.sqrt(Math.abs(1-r*r-n*n-i*i)),t}function eo(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=Math.sqrt(r*r+n*n+i*i),o=Math.exp(s),l=a>0?o*Math.sin(a)/a:0;return t[0]=r*l,t[1]=n*l,t[2]=i*l,t[3]=o*Math.cos(a),t}function to(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=Math.sqrt(r*r+n*n+i*i),o=a>0?Math.atan2(a,s)/a:0;return t[0]=r*o,t[1]=n*o,t[2]=i*o,t[3]=.5*Math.log(r*r+n*n+i*i+s*s),t}function lp(t,e,r){return to(t,e),no(t,t,r),eo(t,t),t}function gr(t,e,r,n){var i=e[0],s=e[1],a=e[2],o=e[3],l=r[0],h=r[1],c=r[2],p=r[3],d,u,g,f,m;return u=i*l+s*h+a*c+o*p,u<0&&(u=-u,l=-l,h=-h,c=-c,p=-p),1-u>D?(d=Math.acos(u),g=Math.sin(d),f=Math.sin((1-n)*d)/g,m=Math.sin(n*d)/g):(f=1-n,m=n),t[0]=f*i+m*l,t[1]=f*s+m*h,t[2]=f*a+m*c,t[3]=f*o+m*p,t}function cp(t){var e=Ne(),r=Ne(),n=Ne(),i=Math.sqrt(1-e),s=Math.sqrt(e);return t[0]=i*Math.sin(2*Math.PI*r),t[1]=i*Math.cos(2*Math.PI*r),t[2]=s*Math.sin(2*Math.PI*n),t[3]=s*Math.cos(2*Math.PI*n),t}function hp(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=r*r+n*n+i*i+s*s,o=a?1/a:0;return t[0]=-r*o,t[1]=-n*o,t[2]=-i*o,t[3]=s*o,t}function pp(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t[3]=e[3],t}function ro(t,e){var r=e[0]+e[4]+e[8],n;if(r>0)n=Math.sqrt(r+1),t[3]=.5*n,n=.5/n,t[0]=(e[5]-e[7])*n,t[1]=(e[6]-e[2])*n,t[2]=(e[1]-e[3])*n;else{var i=0;e[4]>e[0]&&(i=1),e[8]>e[i*3+i]&&(i=2);var s=(i+1)%3,a=(i+2)%3;n=Math.sqrt(e[i*3+i]-e[s*3+s]-e[a*3+a]+1),t[i]=.5*n,n=.5/n,t[3]=(e[s*3+a]-e[a*3+s])*n,t[s]=(e[s*3+i]+e[i*3+s])*n,t[a]=(e[a*3+i]+e[i*3+a])*n}return t}function up(t,e,r,n){var i=.5*Math.PI/180;e*=i,r*=i,n*=i;var s=Math.sin(e),a=Math.cos(e),o=Math.sin(r),l=Math.cos(r),h=Math.sin(n),c=Math.cos(n);return t[0]=s*l*c-a*o*h,t[1]=a*o*c+s*l*h,t[2]=a*l*h-s*o*c,t[3]=a*l*c+s*o*h,t}function dp(t){return"quat("+t[0]+", "+t[1]+", "+t[2]+", "+t[3]+")"}var fp=Bs,mp=Gs,gp=Us,yp=Xs,xp=Vs,vp=Js,no=Ws,io=$s,bp=Zs,so=qs,_p=so,oo=Hs,wp=oo,Tn=Ys,Sp=js,Mp=Ks,Ep=(function(){var t=dr(),e=fr(1,0,0),r=fr(0,1,0);return function(n,i,s){var a=mr(i,s);return a<-.999999?(Ft(t,e,i),Mn(t)<1e-6&&Ft(t,r,i),Sn(t,t),Qs(n,t,Math.PI),n):a>.999999?(n[0]=0,n[1]=0,n[2]=0,n[3]=1,n):(Ft(t,i,s),n[0]=t[0],n[1]=t[1],n[2]=t[2],n[3]=1+a,Tn(n,n))}})(),Tp=(function(){var t=En(),e=En();return function(r,n,i,s,a,o){return gr(t,n,a,o),gr(e,i,s,o),gr(r,t,e,2*o*(1-o)),r}})(),Pp=(function(){var t=wn();return function(e,r,n,i){return t[0]=n[0],t[3]=n[1],t[6]=n[2],t[1]=i[0],t[4]=i[1],t[7]=i[2],t[2]=-r[0],t[5]=-r[1],t[8]=-r[2],Tn(e,ro(e,t))}})();var Rp={panningModel:"HRTF",distanceModel:"inverse",refDistance:1,maxDistance:100,rolloffFactor:1},Cp=.1,Lp=40,ao=.01,lo=.08,kp=1.5,co=.05,Ap=2e3,Pn=(t,e,r)=>Math.min(Math.max(t,e),r),fe=(t,e)=>Math.abs(t-e)<1e-4,ho=()=>typeof performance<"u"?performance.now():Date.now(),Op=(t,e)=>e>0?(t%e+e)%e:t,Ip=(t,e)=>e>0?t-e*Math.round(t/e):t;function po(){typeof navigator<"u"&&navigator.audioSession&&(navigator.audioSession.type="playback")}function me(t,e,r,n=0){t&&(n>0?t.linearRampToValueAtTime(e,r.currentTime+n):t.setValueAtTime(e,r.currentTime))}function Rn(t){for(let e of["positionX","positionY","positionZ","orientationX","orientationY","orientationZ","forwardX","forwardY","forwardZ","upX","upY","upZ"])if(t[e])try{t[e].automationRate="k-rate"}catch{}}function Cn(t){try{t?.disconnect()}catch{}}var nt=class{#e=null;#n=null;#t=!0;#r=!1;#i=1;#s=1;#o={};#l=[0,0,0];#c=new Float32Array(9);#a=!1;#h=0;#p=0;#f=M.create();#d=null;#u=null;#m=null;#g=null;#b=null;#y=[];#_=!1;#x=!1;#R=!1;#w=!1;#C=!1;#v=null;#S=0;#E=0;#M=0;#L=-1;#T=[NaN,NaN,NaN];#N=0;#A=null;constructor({context:e=null,destination:r=null,panner:n=null}={}){e&&(this.#e=e,this.#n=r??e.destination,this.#t=!1,Rn(e.listener)),n&&(this.#o={...n}),po(),typeof document<"u"&&document.addEventListener("visibilitychange",this.#F)}#F=()=>{document.hidden?this.#z():this.#e&&this.#e.state!=="running"&&this.#r&&this.#e.resume().catch(()=>{})};get context(){return this.#e}get destination(){return this.#n}get enabled(){return this.#r&&this.#e?.state==="running"&&!this.#R}get isLoaded(){return!this.#_||!this.#r||this.#e?.state!=="running"||this.#R}get isBuffering(){return!this.#r||!this.#u||this.#x||this.#R?!1:!this.#w||this.#C||this.#u.paused||this.#u.readyState<3||this.#u.seeking||this.#v!==null||this.#M>0}get clockRate(){return!this.#r||!this.#u||this.#x||this.#R||Math.abs(this.#E)<ao?1:1+Pn(kp*this.#E,-co,co)}attach(e){return this.#A=e,e.follow={ready:()=>this.#U(e),rate:()=>this.clockRate},this.#k(),this}enable(){this.#r=!0,this.#R=!1,po();let e=this.#P();e&&e.state!=="running"&&e.resume().catch(()=>{}),this.#k()}disable(){this.#r=!1,this.#z(),this.#k()}setVolume(e){this.#i=Pn(e,0,1),this.#b&&this.#e&&this.#b.gain.setTargetAtTime(this.#i,this.#e.currentTime,.01),this.#A&&(this.#A.volume=this.#i)}setRate(e){this.#s=Pn(Number.isFinite(e)?e:1,.1,4),this.#u&&(this.#u.playbackRate=this.#s)}setPanner(e){e&&(Object.assign(this.#o,e),this.#O(e))}seek(e){this.#q(),this.#v=Number.isFinite(e)?Math.max(0,e):0,this.#I()}async load(e){if(e===this.#d&&this.#u&&!this.#x)return;this.unload();let r=this.#P();if(!r)return;this.#d=e,this.#_=!0,this.#x=!1,this.#R=!1;let n=++this.#N,i=new Audio;i.crossOrigin="anonymous",i.preload="auto",i.loop=!0,i.preservesPitch=!0,i.playbackRate=this.#s;let s=r.createPanner();Rn(s);let a=r.createGain();a.gain.setValueAtTime(this.#i,r.currentTime);let o=r.createMediaElementSource(i);o.connect(s),s.connect(a),a.connect(this.#n),this.#u=i,this.#m=o,this.#g=s,this.#b=a,this.#O({...Rp,...this.#o}),this.#G(this.#l[0],this.#l[1],this.#l[2],0),await new Promise(l=>{let h=()=>{n===this.#N&&(this.#_=!1),l()};this.#X("loadedmetadata",()=>this.#I()),this.#X("canplay",()=>{i.readyState>=3&&h()}),this.#X("loadeddata",()=>{i.readyState>=3&&h()}),this.#X("error",()=>{this.#x=!0,this.#z(),h()}),i.src=e,i.load(),i.readyState>=3&&h()})}unload(){this.#N++,this.#z();for(let[e,r]of this.#y)this.#u?.removeEventListener(e,r);this.#y=[],this.#u&&(this.#u.removeAttribute("src"),this.#u.load()),Cn(this.#m),Cn(this.#g),Cn(this.#b),this.#u=this.#m=this.#g=this.#b=null,this.#d=null,this.#_=!1,this.#x=!1,this.#R=!1,this.#L=-1,this.#T=[NaN,NaN,NaN],this.#a=!1}setSourcePose(e,r=null,n=1){let i=this.#f;r?M.set(i,(r.x??r[0]??0)*n,(r.y??r[1]??0)*n,(r.z??r[2]??0)*n):M.set(i,0,0,0),M.transformMat4(i,i,e),this.#l=[i[0],i[1],i[2]];let s=this.#W("spatial");s>=0&&this.#G(i[0],i[1],i[2],s)}setListenerPose(e){if(!this.#e?.listener)return;let r=this.#W("listener");if(r<0)return;let n=this.#c,i=e[12],s=e[13],a=e[14],o=-e[8],l=-e[9],h=-e[10],c=e[4],p=e[5],d=e[6];if(this.#a&&fe(i,n[0])&&fe(s,n[1])&&fe(a,n[2])&&fe(o,n[3])&&fe(l,n[4])&&fe(h,n[5])&&fe(c,n[6])&&fe(p,n[7])&&fe(d,n[8]))return;n.set([i,s,a,o,l,h,c,p,d]),this.#a=!0;let u=this.#e.listener;me(u.positionX,i,this.#e,r),me(u.positionY,s,this.#e,r),me(u.positionZ,a,this.#e,r),me(u.forwardX,o,this.#e,r),me(u.forwardY,l,this.#e,r),me(u.forwardZ,h,this.#e,r),me(u.upX,c,this.#e,r),me(u.upY,p,this.#e,r),me(u.upZ,d,this.#e,r)}dispose(){typeof document<"u"&&document.removeEventListener("visibilitychange",this.#F),this.unload(),this.#A&&(this.#A.follow=null,this.#A.audio=null,this.#A=null),this.#t&&this.#e?.close?.().catch(()=>{}),this.#e=null,this.#n=null}#P(){if(this.#e)return this.#e;if(typeof AudioContext>"u")return null;try{return this.#e=new AudioContext,this.#n=this.#e.destination,this.#t=!0,Rn(this.#e.listener),this.#a=!1,this.#e}catch{return null}}#k(){this.#A&&(this.#A.audio=this.enabled&&this.#e?{context:this.#e,destination:this.#n}:null,this.#A.volume=this.#i)}#U(e){this.#k(),e.clock.speed!==this.#s&&this.setRate(e.clock.speed);let r=e.clock.time;this.#L>=0&&Math.abs(r-this.#L)>.25&&this.seek(r),this.#L=r;let n=e.clock.playing&&e.isReady&&!e.isBuffering;return!this.#r||!n||!this.#u?(this.#z(),!0):(this.#V(r),this.#B(r),!this.isBuffering)}#V(e){if(this.#x||this.#R||!this.#u||this.#w&&!this.#u.paused||this.#C)return;this.seek(e);let r=++this.#S;this.#C=!0;try{Promise.resolve(this.#u.play()).then(()=>{r!==this.#S||!this.#u||(this.#C=!1,this.#w=!0)}).catch(n=>this.#D(r,n))}catch(n){this.#D(r,n)}}#D(e,r){e!==this.#S||!this.#u||(this.#C=!1,this.#w=!1,r?.name==="NotAllowedError"?(this.#R=!0,this.#u.pause()):r?.name!=="AbortError"&&(this.#x=!0))}#z(){this.#S++,this.#C=!1,this.#w=!1,this.#q(),this.#u&&!this.#u.paused&&this.#u.pause()}#B(e){if(this.isBuffering||!this.#u||this.#e?.state!=="running"){this.#q();return}let r=this.#u.currentTime-e,n=this.#u.duration;Number.isFinite(n)&&n>0&&(r=Ip(r,n));let i=ho();if(r<-lo?this.#M||=i:r>-ao&&(this.#M=0),r>lo||this.#M&&i-this.#M>Ap){this.seek(e);return}this.#E=r}#I(){if(this.#v===null||!this.#u||this.#u.readyState<1)return;let e=this.#u.duration,r=Number.isFinite(e)&&e>0?Op(this.#v,e):this.#v;Math.abs(this.#u.currentTime-r)>.005&&(this.#u.currentTime=r),this.#v=null}#q(){this.#E=0,this.#M=0}#O(e){let r=this.#g;r&&(e.panningModel&&(r.panningModel=e.panningModel),e.distanceModel&&(r.distanceModel=e.distanceModel),typeof e.refDistance=="number"&&(r.refDistance=e.refDistance),typeof e.maxDistance=="number"&&(r.maxDistance=e.maxDistance),typeof e.rolloffFactor=="number"&&(r.rolloffFactor=e.rolloffFactor))}#G(e,r,n,i){if(!this.#g||!this.#e)return;let[s,a,o]=this.#T;fe(e,s)&&fe(r,a)&&fe(n,o)||(this.#T=[e,r,n],me(this.#g.positionX,e,this.#e,i),me(this.#g.positionY,r,this.#e,i),me(this.#g.positionZ,n,this.#e,i))}#X(e,r){this.#y.push([e,r]),this.#u.addEventListener(e,r)}#W(e){let r=ho(),n=e==="listener"?this.#h:this.#p;return n&&r-n<Lp?-1:(e==="listener"?this.#h=r:this.#p=r,n?Math.min((r-n)/1e3,Cp):0)}};var Np=1,uo=.5,Fp=M.fromValues(0,0,-1);function yr(t,e="floor"){if(e==="eyes")return{eye:[0,0,0],target:[t[0],0,Math.min(t[2],-uo)]};let r=M.fromValues(t[0],0,t[2]);M.length(r)>uo?M.normalize(r,r):M.copy(r,Fp);let n=M.dot(r,t)+Np;return{eye:[t[0]-r[0]*n,t[1],t[2]-r[2]*n],target:[t[0],t[1],t[2]]}}var fo="gr-wt",mo=()=>globalThis.crypto?.randomUUID?.();function Dp(){try{let t=sessionStorage.getItem(fo);return t||sessionStorage.setItem(fo,t=crypto.randomUUID()),t}catch{return mo()}}function zp(t){let e=[];for(let r of[...t].sort((n,i)=>n-i)){let n=e.at(-1);n?.end===r?n.end=r+1:e.push({start:r,end:r+1})}return e}var qe=class{#e=mo();#n;#t=new Map;#r=0;#i=!1;#s=()=>{document.hidden&&this.#o()};dispose(){this.#i&&typeof document<"u"&&(document.removeEventListener("visibilitychange",this.#s),this.#i=!1),this.#o(),this.#t.clear()}[Symbol.dispose](){this.dispose()}track(e){if(!this.#e||!e.url||!e.token)return null;!this.#i&&typeof document<"u"&&(document.addEventListener("visibilitychange",this.#s),this.#i=!0),this.#n??=Dp();let r=`${e.url}`.replace(/\/*$/,"/watch-time"),n=this.#t.get(r)??{token:"",seconds:0,watched:new Set,reported:0};return n.token=e.token,this.#t.set(r,n),(i,s)=>{n.seconds+=i,n.watched.add(Math.floor(s)),this.#r+=i,this.#r>=5&&this.#o()}}#o(){this.#r=0;for(let[e,r]of this.#t){let n=Math.round(r.seconds);n!==r.reported&&(r.reported=n,fetch(e,{method:"POST",headers:{"Content-Type":"application/json","X-VIEW-TOKEN":r.token},body:JSON.stringify({sessionId:this.#n,viewId:this.#e,seconds:n,ranges:zp(r.watched)}),keepalive:!0,credentials:"omit",referrerPolicy:"no-referrer"}).catch(()=>{}))}}},go=new qe;var Ln={alpha:!0,premultipliedAlpha:!0,depth:!0,stencil:!1,antialias:!1,powerPreference:"high-performance",xrCompatible:!0};function xr(){let t=document.createElement("canvas");return t.style.cssText="display:block;width:100%;height:100%;touch-action:none",t}function vr(t,e){if(!e)return O.identity(t);let r=e.rotation?[e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.w]:[0,0,0,1],n=e.translation?[e.translation.x,e.translation.y,e.translation.z]:[0,0,0],i=e.scale?[e.scale.x,e.scale.y,e.scale.z]:[1,1,1];return O.fromRotationTranslationScale(t,r,n,i)}var kn=(t,e,r=0,n=.1)=>e?Math.min(Math.max((t-e)/1e3,0),n):r,An=Symbol("gracia.sharedDevices"),it=class t{static reportWatchTime=!0;#e;#n;#t;#r;#i=null;#s=null;#o="#000";#l=null;#c=null;#a=null;#h=null;#p=null;#f;#d;#u;#m;#g;xrScale;#b={vr:!1,ar:!1};#y=null;#_=!1;#x=null;#R=!1;#w=!1;#C=0;#v=0;#S=!1;#E=!1;#M=0;#L=null;#T=null;#N=void 0;#A=new qe;#F=null;#P=0;#k=O.create();#U=O.create();#V=O.create();#D=M.create();onProgress=null;onReady=null;onError=null;onFrame=null;onEnded=null;onModeChange=null;static async create(e,{container:r,device:n=null,audio:i=null,backend:s="pure",xrBackend:a="auto",xrScale:o,plugins:l=[],maxSplatsCount:h=0}={}){if(!r)throw new Error("container element required");let c=a!=="webgl"&&"XRGPUBinding"in globalThis,p=n??await t.#z(e,c),d=navigator.gpu.getPreferredCanvasFormat(),u=xr();r.appendChild(u);let g=null,f=null;if(s==="hybrid"){if(f=u.getContext("webgl2",Ln),!f)throw new Error("WebGL2 not available")}else{if(g=u.getContext("webgpu"),!g)throw new Error("WebGPU canvas context not available");g.configure({device:p,format:d,alphaMode:"premultiplied"})}let m=await e.create({device:p,format:d,gl:f,path:s,maxSplatsCount:h}),y=new t({player:m,device:p,format:d,canvas:u,surface:g,gl:f,audio:new nt(i??{}),plugins:l.filter(Boolean),spawnOf:e.spawnOf,xrBackend:a,xrScale:o,gpuXR:c});return await y.checkXR(),y}static#z(e,r){let n=e[An];n||(n=new Map,e[An]=n);let i=n.get(r);if(!i){let s=()=>{n.get(r)===i&&(n.delete(r),n.size===0&&delete e[An])};i=e.requestDevice({xrCompatible:r,onError:a=>{}}).then(a=>(a?.lost?.then(s,s),a),a=>{throw s(),a}),n.set(r,i)}return i}constructor(e){this.#e=e.player,this.#n=e.device,this.#t=e.format,this.#r=e.canvas,e.surface&&(this.#i=e.canvas),e.gl&&(this.#s=e.canvas),this.#l=e.surface,this.#c=e.gl,this.#f=e.audio.attach(this.#e),this.#d=e.plugins,this.#u=e.spawnOf,this.#m=e.xrBackend,this.xrScale=e.xrScale,this.#g=e.gpuXR,this.#e.camera.attach(this.#r),this.#K(),this.#n?.lost?.then(r=>{this.#w||r?.reason==="destroyed"||(this.#R=!0,this.#O(),this.#l?.unconfigure?.(),this.exitXR(),this.onError?.(new Error(`WebGPU device lost: ${r?.message||r?.reason||"unknown"}`),"gpu"))})}get player(){return this.#e}get device(){return this.#n}get canvas(){return this.#r}get audio(){return this.#f}get camera(){return this.#e.camera}get xr(){return this.#y}get source(){return this.#L}get objects(){return this.#e.objects}get backend(){return this.#e.path}get mode(){return this.#y?this.#y.mode:this.#e.path==="hybrid"?"hw":"pw"}get xrBackend(){return this.#y?.api??(this.#g?"webgpu":"webgl")}get audioEnabled(){return this.#f.enabled}enableAudio(){this.#f.enable()}disableAudio(){this.#f.disable()}setVolume(e){this.#f.setVolume(e)}async checkXR(){let e=async r=>await navigator.xr?.isSessionSupported(r).catch(()=>!1)??!1;this.#b={vr:await e("immersive-vr"),ar:await e("immersive-ar")}}supports(e){return e==="pw"||e==="hw"?!0:!!this.#b[e]&&(this.#m!=="webgpu"||this.#g)}start(){this.#w||(this.#S=!0,this.#B())}stop(){this.#S=!1,this.#O()}setBackground(e){this.#o=e||"#000",this.#r.style.background=this.#o}setBackend(e){if(e!=="pure"&&e!=="hybrid")throw new Error(`Unknown backend "${e}"`);if(this.#w||this.#y||e===this.#e.path)return;let r=this.mode,n;if(e==="hybrid"){if(this.#l?.unconfigure?.(),!this.#s){let s=xr(),a=s.getContext("webgl2",Ln);if(!a)throw new Error("WebGL2 not available");this.#s=s,this.#c=a}n=this.#s}else{if(!this.#i){let s=xr(),a=s.getContext("webgpu");if(!a)throw new Error("WebGPU canvas context not available");this.#i=s,this.#l=a}this.#l.configure({device:this.#n,format:this.#t,alphaMode:"premultiplied"}),n=this.#i}let i=this.#r;n.width=i.width,n.height=i.height,n.style.background=this.#o,n.style.visibility=i.style.visibility,this.#e.camera.detach(),this.#p?.unobserve(i),i.replaceWith(n),this.#r=n,this.#p?.observe(n),this.#e.camera.attach(n),this.#e.usePath(e,{gl:this.#c}),this.onModeChange?.(this.mode,r)}setInitialTransform(e){vr(this.#k,e),this.#e.camera.framed=!1;for(let r of this.#d)r.onSource?.(this.#L,this.#H({initialTransform:e??null}))}async open(e){if(this.#w)return;let r={...e,slowMo:e.slowMo??!0},n=++this.#M,i=()=>n===this.#M;this.#O(),this.#e.clear(),this.#f.unload(),this.#T=null,this.#L=r,this.#N=void 0,this.#E=!0,this.#P=0,this.#F=t.reportWatchTime?this.#A.track(r):null,this.#j(!1),vr(this.#k,r.initialTransform),this.setBackground(r.background??"#000"),r.controls&&this.#e.camera.setMode(r.controls),r.slowMo||this.#e.setSpeed(1),this.#e.camera.framed=!1;for(let s of this.#d)s.onSource?.(r,this.#H());try{if(r.audio&&this.#f.load(r.audio),r.staticUrl){let s=await(await fetch(r.staticUrl)).arrayBuffer();if(!i())return;let a=new File([s],"static.sog");if(this.#T=await this.#e.add({file:a,type:"static"}),!i())return;r.staticTransform&&this.#T.setTransform(vr(O.create(),r.staticTransform))}await this.#e.add(r)}catch(s){if(!i())return;this.#E=!1,this.onError?.(s instanceof Error?s:new Error(String(s)),"load");return}i()&&this.#B()}async add(e,{transform:r=null,visibility:n=1,play:i=!0}={}){if(this.#w)return null;let s=await this.#e.add(e);if(this.#w)return this.#e.remove(s),null;if(r){let a=r.length===16?r:vr(O.create(),r);s.setTransform(a)}return n!==1&&s.setVisibility(n),i&&s.isVideo&&s.play(),this.#S=!0,this.#B(),s}remove(e){this.#w||!e||(this.#e.remove(e),this.#T===e&&(this.#T=null),this.#e.objects.length||(this.#S=!1,this.#O()))}close(){if(!this.#w){++this.#M,this.#O(),this.#e.clear(),this.#f.unload(),this.#T=null,this.#L=null,this.#F=null,this.#E=!1,this.#S=!1;for(let e of this.#d)e.onSource?.(null,this.#H())}}async enterXR(e="vr",{scale:r=this.xrScale}={}){if(this.#w)throw new Error("Player disposed");if(this.#y)return this.#y;if(this.#R)throw new Error("WebGPU device lost");if(this.#_)throw new Error("XR session already starting");if(!this.supports(e))throw new Error(`${e.toUpperCase()} not supported`);let n=this.mode;this.#_=!0,this.#O(),this.#e.camera.detach();let i=[...new Set(this.#d.flatMap(l=>l.xrFeatures??[]))],s=()=>this.#c??(this.#a??=xr().getContext("webgl2",Ln)),a=null,o=!1;try{a=await this.#e.enterXR({mode:e,features:i,gl:s,scale:r}),a.onEnd=()=>{o=!0};let l=a.api==="webgpu"?{device:this.#n,format:a.binding.getPreferredColorFormat()}:null,h={...this.#H(),xr:a,gpu:l,spawnOf:this.#u,manipulator:null};for(let c of this.#d)await c.onXRStart?.(h);if(o||a.ended)throw new Error("XR session ended")}catch(l){if(a){a.onEnd=null;for(let h of this.#d)h.onXREnd?.();a.exit()}throw this.#I(),l}finally{this.#_=!1}return this.#q(a),this.onModeChange?.(e,n),a}async exitXR(){let e=this.#y,r=this.#x;e&&(await e.exit(),await r?.promise)}dispose(){if(this.#w)return;this.#w=!0,++this.#M,this.#O();let e=this.#y,r=this.#x;this.#y=null,this.#x=null,e&&(e.onFrame=e.onDraw=e.onReset=e.onEnd=null,e.exit()),r?.resolve();for(let n of this.#d)n.dispose?.();this.#e.camera.detach(),this.#p?.disconnect(),this.#f.dispose(),this.#A.dispose(),this.#e.dispose(),this.#l?.unconfigure?.(),this.#h?.getContext("webgpu")?.unconfigure?.(),this.#a?.getExtension("WEBGL_lose_context")?.loseContext(),this.#a=null,this.#i?.remove(),this.#s?.remove()}[Symbol.dispose](){this.dispose()}#B(){!this.#y&&!this.#C&&!this.#R&&!this.#w&&(this.#C=requestAnimationFrame(this.#G))}#I(){this.#e.camera.attach(this.#r),(this.#S||this.#E)&&this.#B()}#q(e){let r=0,n,i=new Promise(s=>{n=s});e.onReset=()=>{for(let s of this.#d)s.onXRReset?.()},e.onDraw=s=>{for(let a of this.#d)a.onXRDraw?.(s)},e.onFrame=({now:s,frame:a,pose:o,space:l})=>{let h=kn(s,r,.013888888888888888);r=s,this.#Y(s);let c={dt:h,now:s,frame:a,pose:o,space:l,sources:a.session.inputSources,xr:e,player:this.#e,placement:null,roomMatrix:null,scale:1,hands:null,manipulator:null,layers:[],uiActive:this.#d.some(p=>p.uiActive),uiDragging:this.#d.some(p=>p.uiDragging)};for(let p of this.#d)p.onXRInput?.(c);c.placement&&(e.placement=c.placement);for(let p of this.#d)p.onXRFrame?.(c);e.binding&&c.layers.length?e.layers=c.layers:e.binding&&e.layers.length&&(e.layers=[]),this.#Z(o.transform.matrix,c.placement??this.#k,c.scale),this.#$(s)},e.onEnd=()=>{for(let s of this.#d)s.onXREnd?.();if(this.#y===e){let s=e.mode;this.#y=null,this.#x=null,this.#I(),this.onModeChange?.(this.mode,s)}n()},this.#y=e,this.#x={promise:i,resolve:n}}#O(){this.#C&&cancelAnimationFrame(this.#C),this.#C=0,this.#v=0}#G=e=>{this.#C=requestAnimationFrame(this.#G);let r=kn(e,this.#v,1/60);if(this.#v=e,this.#Y(e),!this.#S&&!this.#E)return this.#O();let n=this.#e.camera;n.update(r);let{width:i,height:s}=this.#r;if(i&&s){this.#X(e,i,s);let a=n.framed?n.pose(this.#U):null;if(this.#j(n.framed),a){this.#Z(a,this.#k,1);let o=n.projection(this.#V,i/s,!1);for(let l of this.#d)l.onScreenFrame?.({dt:r,canvas:this.#r,pose:a,projection:o,player:this.#e,splatsMask:this.#W})}}this.#$(e)};#X(e,r,n){if(this.#e.path==="pure"){let s=this.#l.getCurrentTexture();this.#e.frame({now:e,width:r,height:n,color:s,model:this.#k});return}let i=this.#c;i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clearDepth(1),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.disable(i.DEPTH_TEST),this.#e.frame({now:e,width:r,height:n,model:this.#k})}#W=()=>{if(!this.#T||this.#e.path!=="pure")return this.#r;let e=Math.max(1,this.#r.width>>2),r=Math.max(1,this.#r.height>>2);this.#h||(this.#h=new OffscreenCanvas(e,r),this.#h.getContext("webgpu").configure({device:this.#n,format:this.#t,alphaMode:"premultiplied"})),this.#h.width!==e&&(this.#h.width=e),this.#h.height!==r&&(this.#h.height=r);let n=this.#h.getContext("webgpu").getCurrentTexture();return this.#e.frame({width:e,height:r,color:n,model:this.#k,filter:s=>s!==this.#T})?this.#h:null};#Y(e){if(!this.#E)return;let r=this.#e;if(!r.isReady||!this.#f.isLoaded){let n=r.error;n&&(this.#E=!1,this.onError?.(Object.assign(new Error(n.message),n),"load"));return}this.#E=!1,this.#N=r.viewpoint("vr")??r.viewpoint("display"),this.#Q(),r.play(),this.#P=e;for(let n of this.#d)n.onReady?.(this.#H());this.onProgress?.(100),this.onReady?.()}#Q(){let e=this.#L,r=this.#e;if(this.#y||r.camera.framed||r.viewpoint("display",this.#k)||!e?.initialTransform&&!e?.sceneCenter&&e?.origin!=="eyes")return;let n=r.box(this.#k),i=r.objects.length===1?r.objects[0].pivot(this.#k):null,s=null;if(e.sceneCenter?(M.set(this.#D,e.sceneCenter.x,e.sceneCenter.y,e.sceneCenter.z),s=M.transformMat4(this.#D,this.#D,this.#k)):i?s=i:n&&(s=M.lerp(this.#D,n.min,n.max,.5)),!s)return;let a=i??s;n&&r.camera.setBBox(n,r.portalBox?.(this.#k)??null,a,!1);let{eye:o,target:l}=yr(s,e.origin??"floor");r.camera.setView(o,l,a)}#$(e){let r=this.#e;this.#E&&this.onProgress?.(Math.round(r.progress*100)),this.#J(e),r.clock.ended&&(r.clock.ended=!1,this.onEnded?.(this.#L)),this.onFrame?.()}#J(e){let r=this.#e,n=r.clock.playing&&r.isReady&&!r.isBuffering;n&&this.#P>0&&this.#F?.(kn(e,this.#P,0,1),r.clock.time),this.#P=n?e:0}#Z(e,r,n=1){let i=this.#L?.audioPosition,s=i?[i.x,i.y,i.z]:null;if(!s){let a=this.#e.box();a&&(s=M.lerp(this.#D,a.min,a.max,.5))}s&&this.#f.setSourcePose(r,s,n!==1?1/n:1),this.#f.setListenerPose(e)}#H(e=null){return{app:this,player:this.#e,device:this.#n,source:this.#L,model:this.#k,viewpoint:this.#N??null,...e}}#j(e){this.#r.style.visibility=e?"visible":"hidden"}#K(){this.#p=new ResizeObserver(([e])=>{if(!e)return;let r=this.#r,n=Math.min(Math.max(devicePixelRatio||1,1),2),i=Math.round(e.contentRect.width*n),s=Math.round(e.contentRect.height*n);i>0&&s>0&&(r.width!==i||r.height!==s)&&(r.width=i,r.height=s)}),this.#p.observe(this.#r)}};async function st(t="@gracia/web-sdk/wasm"){for(let e=0;;e++)try{return(await import(t)).GraciaWebPlayer}catch{await new Promise(n=>setTimeout(n,1e3))}}var we=Object.freeze([1,.75,.5,.25]);async function br(t,e,r){let n=`${t.replace(/\/+$/,"")}/${e}`,i=await fetch(n,{headers:{"X-VIEW-TOKEN":r}});if(!i.ok)throw new Error(`Streaming metadata fetch failed: ${i.status} ${i.statusText}`);let s=await i.json();return{metadata:s.metadata??null,audioFileLink:s.audioFileLink??null}}async function He(t,e){let r=e.replace(/\/+$/,"");return Promise.all(t.map(async(n,i)=>{let{metadata:s,audioFileLink:a}=await br(r,n.streamingId,n.token);return{id:n.streamingId,label:n.label??s?.name??n.streamingId,url:`${r}/${n.streamingId}/`,token:n.token,displayName:s?.name??void 0,audio:a&&s?.withAudio!==!1?a:void 0,initialTransform:s?.initialSpawn??null,bounds:s?.bounds??null,sceneCenter:s?.sceneCenter??null,origin:s?.isPOV?"eyes":"floor",slowMo:s?.slowMoAllowed??!0,locked:!1,scaleLocked:!0,autoSwitchToNext:!0,resetPositionOnStart:n.settings?.resetPositionOnStart,...n.rawMetadata}}))}var On=M.fromValues(0,1,0),In=M.fromValues(0,0,-1),Dt=O.fromScaling(O.create(),[1,1,-1]),Nn=O.multiply(O.create(),Dt,O.fromTranslation(O.create(),[0,1,-1])),Bp=O.create(),Gp=.04,Up=.5,Xp=1,Vp=Math.PI/6,xo=(t,e,r)=>Math.min(Math.max(t,e),r),Wp=(t,e,r)=>e===r?t>=r?1:0:xo((t-e)/(r-e),0,1),qp=t=>Math.atan2(Math.sin(t),Math.cos(t));function yo(t,e){let r=e?.rotation?[e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.w]:[0,0,0,1],n=e?.translation?[e.translation.x,e.translation.y,e.translation.z]:[0,0,0],i=e?.scale?[e.scale.x,e.scale.y,e.scale.z]:[1,1,1];return O.fromRotationTranslationScale(t,r,n,i)}function Fn(t,e,r){return O.fromQuat(t,e),t[12]=r.x??r[0],t[13]=r.y??r[1],t[14]=r.z??r[2],t}function Hp(t,e,r,n,i,s,a,o){return O.fromTranslation(t,e),O.scale(t,t,n),O.translate(t,t,i),O.multiply(t,t,O.fromQuat(a,r)),O.translate(t,t,M.negate(o,i)),O.multiply(t,t,s)}var ot=class{#e=M.create();#n=U.create();#t=1;#r=M.create();#i=O.clone(Nn);#s=O.clone(Nn);#o=null;#l=!1;#c=!1;#a;#h=O.create();#p=null;#f=!1;#d=O.create();#u=O.create();#m="none";#g=M.create();#b={mid:M.create(),dist:0,axX:0,axZ:0};#y="undecided";#_=0;#x=0;#R=!1;#w=!1;#C=!1;#v=M.create();#S=M.create();#E=M.create();#M=U.create();#L=O.create();#T=O.create();constructor(e=null){this.#a=e}get position(){return this.#e}get scale(){return this.#t}get sceneTransform(){return this.#i}get scaleLocked(){return this.#R}set scaleLocked(e){this.#R=!!e}setCenter(e,r,n){M.set(this.#r,e,r,n)}setSceneTransform(e,r=null,n=null){let i=typeof r=="string"?r:n??"floor",s=r&&typeof r=="object"?r:null;if(this.#o=e,this.#l=!!e&&i==="eyes"&&!s,this.#c=this.#l,this.#f=!!s,!e&&!s){this.#p=null,this.#A(Nn);return}let a=this.#h;if(e?yo(a,e):O.identity(a),s){let o=typeof s.length=="number"&&s.length===16?s:Fn(this.#L,U.set(this.#M,s.rotation[0],s.rotation[1],s.rotation[2],s.rotation[3]),s.position);this.#p=O.multiply(O.create(),a,o),this.#N(Bp)}else this.#p=null,this.#A(Dt)}spawn(e){if(!this.#f||!e)return!1;this.#f=!1;let r=e.orientation;return U.set(this.#M,r.x,r.y,r.z,r.w),this.#N(Fn(this.#L,this.#M,e.position)),!0}#N(e){if(O.copy(this.#s,Dt),O.copy(this.#i,Dt),this.#p&&this.#a){let r=this.#a(this.#T,this.#p,e);O.multiply(this.#s,this.#s,r),O.multiply(this.#i,this.#i,r)}O.multiply(this.#i,this.#i,this.#h)}resetToInitial(){M.set(this.#e,0,0,0),this.#t=1,U.identity(this.#n),this.reanchor()}reanchor(){this.#c=this.#l}anchor(e){if(!this.#c||!e)return!1;this.#c=!1;let r=e.orientation;return U.set(this.#M,r.x,r.y,r.z,r.w),M.transformQuat(this.#v,In,this.#M),U.setAxisAngle(this.#M,On,Math.atan2(-this.#v[0],-this.#v[2])),Fn(this.#L,this.#M,e.position),O.multiply(this.#L,Dt,this.#L),this.#A(this.#L),!0}#A(e){O.copy(this.#s,e),this.#o?(yo(this.#i,this.#o),O.multiply(this.#i,e,this.#i)):O.copy(this.#i,e)}reset(){this.#m="none"}isHeld(e){return this.#m==="dual"||this.#m===e}update(e,r,n,i,s=!0,a=null){for(let d of n)this.#U(d,i,a);let o=e.gripTransform?.position,l=r.gripTransform?.position,h=s&&e.active&&e.gripping&&!!o,c=s&&r.active&&r.gripping&&!!l,p=h&&e.grabRestart||c&&r.grabRestart;h&&c?this.#k(o,l,p):h?this.#P("left",o,p):c?this.#P("right",l,p):this.reset()}buildModelMatrix(){return this.#F(this.#d,this.#i)}buildRoomMatrix(){return this.#F(this.#u,this.#s)}#F(e,r){return M.transformMat4(this.#v,this.#r,this.#i),M.set(this.#S,this.#t,this.#t,-this.#t),Hp(e,this.#e,this.#n,this.#S,this.#v,r,this.#L,this.#E)}#P(e,r,n){if(n||this.#m!==e){this.#m=e,M.set(this.#g,r.x,r.y,r.z);return}M.set(this.#v,r.x-this.#g[0],r.y-this.#g[1],r.z-this.#g[2]),M.set(this.#g,r.x,r.y,r.z),!(M.squaredLength(this.#v)>.01)&&M.add(this.#e,this.#e,this.#v)}#k(e,r,n){M.set(this.#v,(e.x+r.x)*.5,(e.y+r.y)*.5,(e.z+r.z)*.5);let i=Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z),s=i||1,a=(r.x-e.x)/s,o=(r.z-e.z)/s,l=this.#b;if(n||this.#m!=="dual"){this.#m="dual",M.copy(l.mid,this.#v),l.dist=i,l.axX=a,l.axZ=o,this.#y="undecided",this.#_=0,this.#x=0;return}let h=0;l.dist>.03&&i>.03&&(h=Math.abs(Math.log(i/l.dist)));let c=l.axX,p=l.axZ;l.axX=a,l.axZ=o;let d=Wp(Math.min(Math.hypot(c,p),Math.hypot(a,o)),.08,.33),u=d>0?qp(Math.atan2(o,a)-Math.atan2(p,c))*d:0;if(this.#y==="undecided"){this.#R||(this.#_+=h),this.#x+=Math.abs(u);let g=Gp;(this.#_>=g||this.#x>=g)&&(this.#y=this.#_>=this.#x?"scale":"rotate")}if(this.#y==="scale"&&!this.#R&&l.dist>.03&&i>.03){let g=this.#t;this.#t=xo(g*(i/l.dist),.01,100);let f=this.#t-g;M.transformMat4(this.#S,this.#r,this.#i),this.#e[0]-=this.#S[0]*f,this.#e[1]-=this.#S[1]*f,this.#e[2]+=this.#S[2]*f}this.#y==="rotate"&&Math.abs(u)>5e-4&&(U.setAxisAngle(this.#M,On,u),U.multiply(this.#n,this.#M,this.#n)),M.sub(this.#E,this.#v,l.mid),M.add(this.#e,this.#e,this.#E),M.copy(l.mid,this.#v),l.dist=i}#U(e,r,n){let i=e.gamepad;if(!i?.axes||i.axes.length<2)return;let s=i.axes.length>=4?2:0;this.#V(i.axes[s],-i.axes[s+1],r,n);let a=i.buttons?.[3]?.pressed??!1;e.handedness==="left"?(a&&!this.#w&&this.resetToInitial(),this.#w=a):(a&&!this.#C&&this.resetToInitial(),this.#C=a)}#V(e,r,n,i){if(Math.hypot(e,r)<=Up)return;if(Math.abs(r)<=Math.abs(e)){U.setAxisAngle(this.#M,On,-Math.sign(e)*Vp*n),U.multiply(this.#n,this.#M,this.#n);return}if(!i)return;let s=i.orientation;U.set(this.#M,s.x,s.y,s.z,s.w),M.transformQuat(this.#v,In,this.#M),this.#v[1]=0;let a=M.length(this.#v);a>1e-6?M.scale(this.#v,this.#v,1/a):M.copy(this.#v,In),M.scaleAndAdd(this.#e,this.#e,this.#v,-r*Xp*n)}};var Yp=M.fromValues(1,0,0),_r=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z),vo=t=>({x:t[0],y:t[1],z:t[2]}),bo=t=>({x:t[0],y:t[1],z:t[2],w:t[3]}),Dn=class{on=!1;#e=-1;update(e){this.#e<0?this.#e=e:this.#e=e>this.#e?e:(this.#e+e)*.5,this.on=this.#e<(this.on?.018:.015)}reset(){this.on=!1,this.#e=-1}},zn=class t{static#e=30;static#n=300;static#t=.02;#r=!1;#i=0;#s=null;tapped=!1;update(e,r){if(this.tapped=!1,e&&!this.#r)this.#i=performance.now(),this.#s=r?{x:r.x,y:r.y,z:r.z}:null;else if(!e&&this.#r){let n=performance.now()-this.#i,i=this.#s&&r?_r(r,this.#s):0;n>=t.#e&&n<=t.#n&&i<t.#t&&(this.tapped=!0)}this.#r=e}reset(){this.#r=!1,this.tapped=!1,this.#s=null}},wr=class t{static#e=30;static#n=300;#t=!1;#r=0;tapped=!1;update(e){if(this.tapped=!1,e&&!this.#t)this.#r=performance.now(),this.#t=!0;else if(!e&&this.#t){let r=performance.now()-this.#r;r>=t.#e&&r<=t.#n&&(this.tapped=!0),this.#t=!1}}reset(){this.#t=!1,this.tapped=!1}},Bn=class{#e=[!1,!1];update(e){if(!e||e.length<=6)return 0;let r=e[5]?.pressed??!1,n=e[6]?.pressed??!1,i=r&&!this.#e[0]?-1:n&&!this.#e[1]?1:0;return this.#e[0]=r,this.#e[1]=n,i}reset(){this.#e[0]=this.#e[1]=!1}};function _o(){return{active:!1,gripping:!1,grabRestart:!1,triggerPressed:!1,menuPressed:!1,microSwipe:0,isTransientPointer:!1,rayTransform:null,gripTransform:null,indexTip:null,thumbTip:null,isHandProfile:!1}}var at=class{#e=U.setAxisAngle(U.create(),Yp,-.8);left=_o();right=_o();stickSrcs=[];#n=null;#t=null;#r;#i=M.create();#s=U.create();#o;#l=new wr;#c=new wr;constructor({directGrab:e=!1}={}){this.#o=e;let r=n=>({side:n,pinch:new Dn,tap:new zn,swipe:new Bn,smooth:M.create(),smoothActive:!1,rayPos:M.create(),rayOri:U.create(),rayActive:!1});this.#r=new Map([[this.left,r("left")],[this.right,r("right")]])}#a(e){e.active=e.gripping=e.isHandProfile=e.grabRestart=e.triggerPressed=e.menuPressed=e.isTransientPointer=!1,e.microSwipe=0,e.rayTransform=e.gripTransform=e.indexTip=e.thumbTip=null}read(e,r,n,i){this.#a(this.left),this.#a(this.right),this.stickSrcs.length=0;let s=null,a=null;for(let o of n||[]){if(o.targetRayMode==="transient-pointer"){let h=e.getPose(o.targetRaySpace,r);if(!h)continue;let p=((o.gripSpace?e.getPose(o.gripSpace,r):null)??h).transform,d=this.#h(o,p.position,s,a);this.#p(d,h.transform,p,o,i),d===this.left?s=o:a=o;continue}o.gripSpace&&!o.hand&&o.gamepad?.axes?.length>=2&&!o.profiles?.some(h=>h.includes("hand"))&&this.stickSrcs.push(o);let l=o.handedness==="left"?this.left:o.handedness==="right"?this.right:null;!l||l.active||(o.hand?this.#f(l,o,e,r,i):o.gripSpace&&this.#d(l,o,e,r,i))}this.#n=s,this.#t=a,(s||a)&&(this.stickSrcs.length=0,s||(this.left.gripping=!1),a||(this.right.gripping=!1)),i.uiActive?(this.#l.reset(),this.#c.reset()):(this.#l.update(!!s),this.#c.update(!!a)),this.#l.tapped&&(this.left.menuPressed=!0),this.#c.tapped&&(this.right.menuPressed=!0);for(let[o,l]of this.#r)o.indexTip||(l.pinch.reset(),l.tap.reset(),l.swipe.reset(),l.smoothActive=!1,l.rayActive=!1)}#h(e,r,n,i){if(e.handedness==="left")return this.left;if(e.handedness==="right")return this.right;if(n&&!i)return this.right;if(i&&!n)return this.left;let s=this.left.gripTransform?.position,a=this.right.gripTransform?.position,o=s?_r(r,s):1/0,l=a?_r(r,a):1/0;return o<=l?this.left:this.right}#p(e,r,n,i,{isHeld:s,hitTest:a,uiActive:o}){e.rayTransform=r,e.gripTransform=n,e.active=e.triggerPressed=e.isTransientPointer=!0;let{side:l}=this.#r.get(e),h=l==="left"?this.#n:this.#t,c=h!=null&&h!==i,p=h===i;!c&&s(l)?e.gripping=!0:o||(this.#o&&p||!this.#o&&a&&a(r)||s(l==="left"?"right":"left"))&&(e.gripping=!0,c&&(e.grabRestart=!0))}#f(e,r,n,i,{isHeld:s,uiActive:a,viewerPose:o}){let l=r.hand.get("wrist");if(!l)return;let h=n.getJointPose?.(l,i);if(!h)return;e.gripTransform=h.transform;let c=this.#u(r.hand,"index-finger-tip",n,i),p=this.#u(r.hand,"thumb-tip",n,i),d=this.#u(r.hand,"index-finger-phalanx-proximal",n,i);c&&(e.indexTip=c.transform.position),p&&(e.thumbTip=p.transform.position);let u=this.#r.get(e);if(d){let f=h.transform.orientation;U.set(this.#s,f.x,f.y,f.z,f.w),U.multiply(this.#s,this.#s,this.#e);let m=d.transform.position;M.set(this.#i,m.x,m.y,m.z),u.rayActive?(M.lerp(u.rayPos,u.rayPos,this.#i,.5),U.slerp(u.rayOri,u.rayOri,this.#s,.5)):(M.copy(u.rayPos,this.#i),U.copy(u.rayOri,this.#s),u.rayActive=!0),e.rayTransform={position:vo(u.rayPos),orientation:bo(u.rayOri)}}else e.rayTransform=c?.transform??null,u.rayActive=!1;if(c&&p)u.pinch.update(_r(c.transform.position,p.transform.position)),e.gripping=e.triggerPressed=u.pinch.on;else{u.pinch.reset();let f=r.gamepad?.buttons?.[0];e.gripping=f?f.pressed||f.value>.5:!1,e.triggerPressed=e.gripping}a?(u.tap.reset(),s(u.side)||(e.gripping=!1)):(u.tap.update(u.pinch.on,h.transform.position),u.tap.tapped&&(e.menuPressed=!0)),e.gripping&&!s(u.side)&&!this.#g(h.transform.position,o)&&(e.gripping=!1),e.active=!0,e.microSwipe=u.swipe.update(r.gamepad?.buttons);let g=h.transform.position;M.set(this.#i,g.x,g.y,g.z),u.smoothActive||(M.copy(u.smooth,this.#i),u.smoothActive=!0),M.lerp(u.smooth,u.smooth,this.#i,.4),e.gripTransform={position:vo(u.smooth),orientation:h.transform.orientation}}#d(e,r,n,i,{isHeld:s,uiActive:a,viewerPose:o}){let l=n.getPose(r.gripSpace,i);l&&(e.gripTransform=l.transform);let h=n.getPose(r.targetRaySpace,i);if(h&&(e.rayTransform=h.transform),!e.gripTransform&&!e.rayTransform)return;if(e.isHandProfile=r.profiles?.some(d=>d.includes("hand"))??!1,r.targetRayMode==="tracked-pointer"&&r.gamepad?.buttons?.[0]){let d=r.gamepad.buttons[0],u=d.pressed||d.value>.5;e.gripping=e.isHandProfile?u:r.gamepad?.buttons?.[1]?.pressed??!1}else e.gripping=r.gamepad?.buttons?.[1]?.pressed??!1;e.triggerPressed=r.gamepad?.buttons?.[0]?.pressed??!1;let c=r.gamepad?.buttons;e.menuPressed=!!(c?.[4]?.pressed||c?.[5]?.pressed||c?.[12]?.pressed);let{side:p}=this.#r.get(e);e.isHandProfile&&e.gripping&&!s(p)&&(a||!this.#g(e.gripTransform?.position,o))&&(e.gripping=!1),e.gripping&&!e.gripTransform&&(e.gripping=!1),e.active=!0,e.isHandProfile&&e.rayTransform&&(e.rayTransform=this.#m(e.rayTransform.orientation,e.rayTransform.position))}#u(e,r,n,i){let s=e.get(r);return s?n.getJointPose?.(s,i)??null:null}#m(e,r){return U.set(this.#s,e.x,e.y,e.z,e.w),U.multiply(this.#s,this.#s,this.#e),{position:r,orientation:bo(this.#s)}}#g(e,r){if(!r||!e)return!0;let n=r.position,i=r.orientation;M.set(this.#i,e.x-n.x,e.y-n.y,e.z-n.z),U.set(this.#s,i.x,i.y,i.z,i.w),U.invert(this.#s,this.#s),M.transformQuat(this.#i,this.#i,this.#s);let s=Math.hypot(this.#i[0],this.#i[2]);return s<.05||this.#i[1]>-1.19*s}};function $p(t){return t?t.min&&t.max?{minX:t.min[0],minY:t.min[1],minZ:t.min[2],maxX:t.max[0],maxY:t.max[1],maxZ:t.max[2]}:t:null}var lt=class{xrFeatures=["hand-tracking"];#e=null;#n=null;#t=null;#r=null;#i=null;#s=null;#o=null;#l={locked:!1,scaleLocked:!0};#c=!0;#a=!1;#h=!1;#p=!1;constructor(e=null,{directGrab:r=!1,spawnOf:n=null,locked:i=!1,scaleLocked:s=!0}={}){this.#l={locked:!!i,scaleLocked:!!s},e&&this.#d(e,{directGrab:r,spawnOf:n})}onSource(e,{viewpoint:r=null,initialTransform:n}={}){this.#i=e,this.#s=r,this.#o=n!==void 0?n:e?.initialTransform??null,this.#u(e),this.#r?.setSceneTransform(this.#o,r,e?.origin),this.#c=!0,this.#m()}onReady({source:e,viewpoint:r}){this.#i=e,this.#s=r,this.#o=e?.initialTransform??null,this.#r&&(this.#r.setSceneTransform(this.#o,r,e?.origin),e?.resetPositionOnStart!==!1&&this.resetToInitial(),this.invalidateBBox())}onXRStart(e){let{xr:r,player:n,source:i,viewpoint:s,spawnOf:a}=e;this.#i=i??this.#i,this.#s=s??this.#s,this.#d(n,{directGrab:r?.device==="visionos",spawnOf:a}),this.#u(this.#i);let o=this.#o??this.#i?.initialTransform??null;this.setInitialTransform(o,this.#s,this.#i?.origin),e.manipulator=this}onXRInput(e){if(!this.#r)return;let r=this.update(e.dt,e.frame,e.space,e.sources,!!e.uiActive,!!e.uiDragging);e.placement=r,e.roomMatrix=this.roomMatrix,e.scale=this.scale,e.hands={left:this.leftHand,right:this.rightHand},e.manipulator=this}onXRReset(){this.reanchor()}onXREnd(){this.reset(),this.#n=null,this.#t=null,this.#r=null,this.#e=null,this.#a=!1}dispose(){this.onXREnd()}setOverlay(e){this.#n=e,this.#c=!0}get#f(){return this.#n?this.#n.hasBBox:this.#a}reset(){this.#r?.reset(),this.#h=this.#p=!1}invalidateBBox(){this.#c=!0}setInitialTransform(e,r=null,n=null){this.#o=e??null,this.#r?.setSceneTransform(e,r,n),this.#c=!0,this.#m()}reanchor(){this.#r?.reanchor()}get scene(){return this.#n?.scene??null}get scale(){return this.#r?.scale??1}get modelMatrix(){return this.#r?this.#r.buildModelMatrix():null}get roomMatrix(){return this.#r?this.#r.buildRoomMatrix():null}get leftHand(){return this.#t?.left??null}get rightHand(){return this.#t?.right??null}get locked(){return this.#l.locked}set locked(e){this.#l.locked=!!e,this.#l.locked&&this.#r?.reset()}get scaleLocked(){return this.#r?this.#r.scaleLocked:this.#l.scaleLocked}set scaleLocked(e){this.#l.scaleLocked=!!e,this.#r&&(this.#r.scaleLocked=this.#l.scaleLocked)}resetToInitial(){this.#r?.resetToInitial(),this.#r?.reset()}update(e,r,n,i,s,a=!1){let o=r.getViewerPose(n);this.#r.anchor(o?.transform??null)&&(this.#c=!0),this.#t.read(r,n,i,{isHeld:c=>this.#r.isHeld(c),hitTest:c=>this.#n?.hitTest(c)??!1,uiActive:s,viewerPose:o?.transform??null}),this.#r.spawn(o?.transform??null)&&(this.#c=!0),(this.#c||!this.#f)&&this.#g();let l=this.#t.left,h=this.#t.right;if(l.held=h.held=!1,!this.#l.locked){this.#r.update(l,h,this.#t.stickSrcs,e,this.#f&&!a,o?.transform??null);let c=this.#r.isHeld("left"),p=this.#r.isHeld("right");l.held=c&&this.#h,h.held=p&&this.#p,this.#h=c,this.#p=p}return this.#m(),this.#r.buildModelMatrix()}#d(e,{directGrab:r=!1,spawnOf:n=null}={}){this.#e=e,this.#t=new at({directGrab:r}),this.#r=new ot(n),this.#r.scaleLocked=this.#l.scaleLocked,this.#c=!0,this.#a=!1,this.#h=this.#p=!1}#u(e){this.#l={locked:e?.locked??this.#l.locked,scaleLocked:e?.scaleLocked??this.#l.scaleLocked},this.#r&&(this.#r.scaleLocked=this.#l.scaleLocked,this.#l.locked&&this.#r.reset())}#m(){this.#r&&this.#f&&this.#n?.applyTransform(this.#r.position,this.#r.scale)}#g(){let e=$p(this.#e?.box?.());if(e){if(this.#n){let{cx:r,cy:n,cz:i}=this.#n.rebuildBBox(e,this.#r.sceneTransform);this.#r.setCenter(r,n,i)}else this.#r.setCenter((e.minX+e.maxX)*.5,(e.minY+e.maxY)*.5,(e.minZ+e.maxZ)*.5),this.#a=!0;this.#c=!1}}};import{useEffect as Gn,useMemo as Sr,useReducer as Zp,useRef as Mr,useState as jp}from"react";var wo={app:null,overlay:null,isContentReady:!1,isLoading:!1,progress:0,mode:"pw",error:null,isPlaying:!1,isBuffering:!1,currentTime:0,duration:0,controlsType:"orbit",isMuted:!0,hasSounds:!1,volume:1,speed:1};function Kp(t,e){switch(e.type){case"init":return{...t,app:e.app,overlay:e.overlay};case"frame":{let{isPlaying:r,isBuffering:n,currentTime:i,duration:s,isMuted:a,speed:o,hasSounds:l}=e,h=s>0?s:t.duration;return t.isPlaying===r&&t.isBuffering===n&&t.currentTime===i&&t.duration===h&&t.isMuted===a&&t.speed===o&&t.hasSounds===l?t:{...t,isPlaying:r,isBuffering:n,currentTime:i,duration:h,isMuted:a,speed:o,hasSounds:l}}case"progress":return t.progress===e.value?t:{...t,progress:e.value};case"ready":return{...t,isContentReady:!0,isLoading:!1,progress:100};case"mode":return t.mode===e.mode?t:{...t,mode:e.mode};case"error":return{...t,error:e.error,isLoading:!1};case"open":return{...t,error:null,isLoading:!0,progress:0,...e.controlsType?{controlsType:e.controlsType}:{}};case"close":return{...t,isLoading:!1,progress:0};case"reset":return{...wo,mode:t.mode};case"seek":return{...t,currentTime:e.time};case"camera_controls":return t.controlsType===e.controlsType?t:{...t,controlsType:e.controlsType};case"set_volume":return{...t,volume:e.volume}}}var Un=new Set(["vr","ar"]);function Er(t){let{containerRef:e,device:r=null,mode:n="pw",xrBackend:i="auto",xrScale:s,manipulator:a,overlay:o,boundaryRenderer:l,plugins:h,moduleUrl:c,moduleFactory:p,onReady:d,onProgress:u,onModeChange:g,onXRStart:f,onXREnd:m,eventLogger:y}=t,[v,_]=Zp(Kp,{...wo,mode:n}),[b,x]=jp({vr:!1,ar:!1}),S=Mr(null),C=Mr(v);C.current=v;let L=Mr({onReady:d,onProgress:u,onModeChange:g,onXRStart:f,onXREnd:m,eventLogger:y});L.current={onReady:d,onProgress:u,onModeChange:g,onXRStart:f,onXREnd:m,eventLogger:y};let N=Mr(s);N.current=s,Gn(()=>{let R=e.current;if(!R)return;let z=!1;return(async()=>{try{if(!p&&!c)throw new Error("[gr-react] Either moduleUrl or moduleFactory must be provided");let W=p?await p():await st(c);if(z)return;let ee=o??null;ee&&(l&&(ee.onBoundaryToggle=I=>l.setVisible(I)),ee.eventLogger={event:(I,$)=>L.current.eventLogger?.event?.(I,{...$,mode:C.current.mode}),error:(I,$)=>L.current.eventLogger?.error?.(I,{...$,mode:C.current.mode})});let k=[a===!1?null:a??new lt,l,ee,...h??[]].filter(Boolean),G=await it.create(W,{container:R,device:r,backend:n==="hw"?"hybrid":"pure",xrBackend:i,xrScale:N.current,plugins:k});if(z){G.dispose();return}G.xrScale=N.current,S.current=G,x({vr:G.supports("vr"),ar:G.supports("ar")}),G.onProgress=I=>{_({type:"progress",value:I}),L.current.onProgress?.(I)},G.onReady=()=>{_({type:"ready"}),G.audioEnabled&&G.enableAudio(),L.current.onReady?.()},G.onFrame=()=>{let I=G.player;I&&_({type:"frame",isPlaying:I.clock.playing,isBuffering:I.isBuffering||G.audio.isBuffering,currentTime:I.clock.time,duration:I.duration,isMuted:!G.audioEnabled,speed:I.clock.speed,hasSounds:I.hasSounds})},G.onModeChange=(I,$)=>{_({type:"mode",mode:I}),L.current.onModeChange?.(I,$);let Ie=Un.has($),tt=Un.has(I);Ie&&!tt&&L.current.onXREnd?.(),!Ie&&tt&&L.current.onXRStart?.()},G.onError=(I,$)=>{_({type:"error",error:I}),L.current.eventLogger?.error?.(I,{phase:$??"xr",mode:C.current.mode})},G.start(),_({type:"init",app:G,overlay:ee}),_({type:"camera_controls",controlsType:G.camera.mode})}catch(W){let ee=W instanceof Error?W:new Error(String(W));_({type:"error",error:ee}),L.current.eventLogger?.error?.(ee,{phase:"init",mode:C.current.mode})}})(),()=>{z=!0;let W=S.current;W&&(W.stop(),W.dispose()),S.current=null,_({type:"reset"})}},[e,r,a,o,l,h,n,i,p,c]);let{app:T}=v;Gn(()=>{T&&(T.xrScale=s)},[T,s]),Gn(()=>{let R=navigator.xr;if(!R||!T)return;let z=async()=>{await T.checkXR(),x({vr:T.supports("vr"),ar:T.supports("ar")})};return R.addEventListener("devicechange",z),()=>R.removeEventListener("devicechange",z)},[T]);let B=Sr(()=>{let R=Un.has(v.mode),z=T?.xrBackend??"webgl",W=async(k="vr")=>{await T?.enterXR(k)},ee=async()=>{await T?.exitXR()},Le=async k=>{T&&(k==="vr"||k==="ar"?(T.xr&&await T.exitXR(),await T.enterXR(k)):(T.xr&&await T.exitXR(),T.setBackend(k==="hw"?"hybrid":"pure")))};return{vrSupported:b.vr,arSupported:b.ar,isActive:R,backend:z,enter:W,exit:ee,setMode:Le}},[T,v.mode,b.vr,b.ar]),F=Sr(()=>({play:()=>T?.player.play(),pause:()=>T?.player.pause(),togglePlay:()=>{let R=T?.player;if(!R)return;let z=!R.clock.playing;z?R.play():R.pause(),L.current.eventLogger?.event?.("play_pause",{playing:z,mode:C.current.mode})},seek:R=>{_({type:"seek",time:R}),T?.player.seek(R),L.current.eventLogger?.event?.("seek",{position:R,mode:C.current.mode})},setSpeed:R=>{T?.player.setSpeed(R),L.current.eventLogger?.event?.("speed",{speed:R,mode:C.current.mode})},setVolume:R=>{_({type:"set_volume",volume:R}),T?.setVolume(R)},toggleMute:()=>{let R=!T?.audioEnabled;R?T?.enableAudio():T?.disableAudio(),L.current.eventLogger?.event?.("mute_toggle",{muted:!R,mode:C.current.mode})},setAudio:R=>{T?.audio.load(R)}}),[T]),w=Sr(()=>({controlsType:v.controlsType,zoom:R=>T?.camera.zoom(R),reset:()=>{T?.camera.reset(),L.current.eventLogger?.event?.("reset",{mode:C.current.mode})},setControls:R=>{if(!T)return;T.camera.setMode(R);let z=T.camera.mode;_({type:"camera_controls",controlsType:z}),L.current.eventLogger?.event?.("camera_controls",{controls:z,requestedControls:R,mode:C.current.mode})}}),[T,v.controlsType]),P=Sr(()=>({open(R){T&&(_({type:"open",controlsType:R.controls}),T.open(R))},close(){T?.close(),_({type:"close"})},dispose(){T&&(T.stop(),T.dispose())}}),[T]);return{app:T,player:T?.player??null,device:T?.device??null,overlay:v.overlay,isInitialized:T!==null,isLoading:v.isLoading,isContentReady:v.isContentReady,progress:v.progress,mode:v.mode,error:v.error,isRebuffering:v.isContentReady&&(v.isLoading||v.isBuffering),...P,playback:{isPlaying:v.isPlaying,isBuffering:v.isBuffering,currentTime:v.currentTime,duration:v.duration,isMuted:v.isMuted,hasSounds:v.hasSounds,volume:v.volume,speed:v.speed,...F},camera:w,xr:B}}import{useCallback as zt,useEffect as So,useRef as Tr,useState as Mo}from"react";function Pr(t,e={}){let{app:r,overlay:n,open:i}=t,[s,a]=Mo([]),[o,l]=Mo(-1),h=Tr(s);h.current=s;let c=Tr(o);c.current=o;let p=Tr(e.onSceneEnd);p.current=e.onSceneEnd;let d=Tr(i);d.current=i;let u=zt(_=>{let b=h.current;if(_<0||_>=b.length)return;let x=b[_];c.current=_,l(_),n&&(n.sceneIndex=_),d.current(x)},[n]),g=zt(_=>{let b=(_??[]).map(x=>({...x,slowMo:x.slowMo??!0}));h.current=b,c.current=-1,a(b),l(-1),n&&(n.sources=b)},[n]);So(()=>{if(n)return n.sources=h.current,c.current>=0&&(n.sceneIndex=c.current),n.onSceneChange=(_,b)=>u(b),()=>{n.onSceneChange=null}},[n,u]),So(()=>{if(r)return r.onEnded=_=>{let b=c.current,x=_??h.current[b];x&&p.current?.(x,b),(x?.autoSwitchToNext??!0)&&b>=0&&b<h.current.length-1&&u(b+1)},()=>{r.onEnded=null}},[r,u]);let f=zt(()=>u(c.current+1),[u]),m=zt(()=>u(c.current-1),[u]),y=zt(async(_,b)=>{let x=await He(_,b);g(x),x.length>0&&u(0)},[g,u]),v=o>=0&&o<s.length?s[o]:null;return{sources:s,index:o,total:s.length,currentSource:v,hasNext:o>=0&&o<s.length-1,hasPrev:o>0,hasAudio:!!v?.audio||t.playback.hasSounds,setSources:g,loadFromApi:y,next:f,prev:m,goTo:u}}import{jsx as V,jsxs as Qp}from"react/jsx-runtime";function Eo(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{d:"M5.74023 18.7266V5.17188C5.74023 4.68359 5.86068 4.32552 6.10156 4.09766C6.34245 3.86328 6.62891 3.74609 6.96094 3.74609C7.25391 3.74609 7.55339 3.83073 7.85938 4L19.2363 10.6504C19.64 10.8848 19.9199 11.0964 20.0762 11.2852C20.2389 11.4674 20.3203 11.6888 20.3203 11.9492C20.3203 12.2031 20.2389 12.4245 20.0762 12.6133C19.9199 12.8021 19.64 13.0137 19.2363 13.248L7.85938 19.8984C7.55339 20.0677 7.25391 20.1523 6.96094 20.1523C6.62891 20.1523 6.34245 20.0352 6.10156 19.8008C5.86068 19.5664 5.74023 19.2083 5.74023 18.7266Z"})})}function To(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{d:"M7.3418 20.0254C6.91211 20.0254 6.58659 19.9147 6.36523 19.6934C6.15039 19.472 6.04297 19.1465 6.04297 18.7168V5.17188C6.04297 4.74219 6.15039 4.41992 6.36523 4.20508C6.58659 3.98372 6.91211 3.87305 7.3418 3.87305H9.56836C9.99154 3.87305 10.3138 3.97721 10.5352 4.18555C10.7565 4.39388 10.8672 4.72266 10.8672 5.17188V18.7168C10.8672 19.1465 10.7565 19.472 10.5352 19.6934C10.3138 19.9147 9.99154 20.0254 9.56836 20.0254H7.3418ZM14.4414 20.0254C14.0117 20.0254 13.6862 19.9147 13.4648 19.6934C13.2435 19.472 13.1328 19.1465 13.1328 18.7168V5.17188C13.1328 4.74219 13.2435 4.41992 13.4648 4.20508C13.6862 3.98372 14.0117 3.87305 14.4414 3.87305H16.6582C17.0879 3.87305 17.4102 3.97721 17.625 4.18555C17.8464 4.39388 17.957 4.72266 17.957 5.17188V18.7168C17.957 19.1465 17.8464 19.472 17.625 19.6934C17.4102 19.9147 17.0879 20.0254 16.6582 20.0254H14.4414Z"})})}function Po(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{d:"M8.03125 15.5391C7.5 15.5391 7.10156 15.4036 6.83594 15.1328C6.57031 14.8568 6.4375 14.4375 6.4375 13.875V10.8828C6.4375 10.362 6.55208 9.97135 6.78125 9.71094L15.6875 18.6094C15.625 18.8333 15.5208 18.9974 15.375 19.1016C15.2292 19.2057 15.0547 19.2578 14.8516 19.2578C14.6745 19.2578 14.5052 19.2188 14.3438 19.1406C14.1823 19.0625 14.0104 18.9375 13.8281 18.7656L10.4531 15.6094C10.401 15.5625 10.3359 15.5391 10.2578 15.5391H8.03125ZM15.7422 14.3984L10.3203 8.99219H10.5547C10.6016 8.99219 10.6458 8.97135 10.6875 8.92969L13.8281 6.01562C14.0312 5.82812 14.2057 5.69271 14.3516 5.60938C14.4974 5.52083 14.6615 5.47656 14.8438 5.47656C15.1094 5.47656 15.3255 5.56771 15.4922 5.75C15.6589 5.92708 15.7422 6.14323 15.7422 6.39844V14.3984ZM18.4453 20.0781L5.05469 6.70312C4.9401 6.58854 4.88281 6.44792 4.88281 6.28125C4.88281 6.10938 4.9401 5.96615 5.05469 5.85156C5.17448 5.73177 5.31771 5.67448 5.48438 5.67969C5.65104 5.67969 5.79427 5.73698 5.91406 5.85156L19.2891 19.2266C19.4089 19.3464 19.4688 19.487 19.4688 19.6484C19.4688 19.8151 19.4089 19.9583 19.2891 20.0781C19.1797 20.1979 19.0391 20.2578 18.8672 20.2578C18.7005 20.2578 18.5599 20.1979 18.4453 20.0781Z"})})}function Ro(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{d:"M11.7031 19.2578C11.5208 19.2578 11.349 19.2188 11.1875 19.1406C11.026 19.0625 10.8568 18.9375 10.6797 18.7656L7.35156 15.6094C7.29948 15.5625 7.23438 15.5391 7.15625 15.5391H4.91406C4.38802 15.5391 3.98438 15.3958 3.70312 15.1094C3.42188 14.8229 3.28125 14.3958 3.28125 13.8281V10.9219C3.28125 10.3594 3.42188 9.9349 3.70312 9.64844C3.98438 9.35677 4.38802 9.21094 4.91406 9.21094H7.15625C7.23438 9.21094 7.29948 9.1875 7.35156 9.14062L10.6797 6.01562C10.8828 5.82812 11.0547 5.69271 11.1953 5.60938C11.3411 5.52083 11.5052 5.47656 11.6875 5.47656C11.9531 5.47656 12.1693 5.56771 12.3359 5.75C12.5026 5.92708 12.5859 6.14323 12.5859 6.39844V18.3828C12.5859 18.6328 12.5026 18.8411 12.3359 19.0078C12.1745 19.1745 11.9635 19.2578 11.7031 19.2578ZM15.375 15.6875C15.2188 15.5781 15.1302 15.4375 15.1094 15.2656C15.0885 15.0938 15.138 14.9245 15.2578 14.7578C15.4818 14.4401 15.6562 14.0755 15.7812 13.6641C15.9062 13.2474 15.9688 12.8125 15.9688 12.3594C15.9688 11.9062 15.9062 11.4714 15.7812 11.0547C15.6615 10.638 15.487 10.2734 15.2578 9.96094C15.1328 9.79948 15.0807 9.63281 15.1016 9.46094C15.1276 9.28385 15.2188 9.14062 15.375 9.03125C15.5104 8.9375 15.6589 8.90625 15.8203 8.9375C15.9818 8.96875 16.1146 9.0599 16.2188 9.21094C16.5208 9.60677 16.7552 10.0807 16.9219 10.6328C17.0938 11.1849 17.1797 11.7604 17.1797 12.3594C17.1797 12.9583 17.0938 13.5339 16.9219 14.0859C16.7552 14.638 16.5208 15.112 16.2188 15.5078C16.1146 15.6589 15.9818 15.75 15.8203 15.7812C15.6589 15.8073 15.5104 15.776 15.375 15.6875ZM18.2734 17.7266C18.1328 17.6276 18.0521 17.4974 18.0312 17.3359C18.0104 17.1693 18.0547 17.0052 18.1641 16.8438C18.5859 16.2344 18.9141 15.5443 19.1484 14.7734C19.388 13.9974 19.5078 13.1927 19.5078 12.3594C19.5078 11.526 19.3906 10.7214 19.1562 9.94531C18.9219 9.16927 18.5911 8.47917 18.1641 7.875C18.0495 7.71354 18.0026 7.55208 18.0234 7.39062C18.0495 7.22396 18.1328 7.09115 18.2734 6.99219C18.4193 6.89323 18.5729 6.85938 18.7344 6.89062C18.8958 6.92188 19.0286 7.01302 19.1328 7.16406C19.638 7.84115 20.0286 8.63542 20.3047 9.54688C20.5807 10.4583 20.7188 11.3958 20.7188 12.3594C20.7188 13.3229 20.5781 14.2578 20.2969 15.1641C20.0208 16.0703 19.6328 16.8672 19.1328 17.5547C19.0286 17.7057 18.8958 17.7969 18.7344 17.8281C18.5729 17.8542 18.4193 17.8203 18.2734 17.7266Z"})})}function Fe(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{d:"M5.42188 13.1953V6.4375C5.42188 5.625 5.6224 5.01302 6.02344 4.60156C6.42969 4.1901 7.03646 3.98438 7.84375 3.98438H11.4297V9.71875C11.4297 10.7031 11.9219 11.1953 12.9062 11.1953H18.5625V18.2891C18.5625 19.1016 18.3594 19.7109 17.9531 20.1172C17.5521 20.5286 16.9479 20.7344 16.1406 20.7344H9.78125C10 20.3646 10.1667 19.9688 10.2812 19.5469C10.401 19.125 10.4609 18.6901 10.4609 18.2422C10.4609 17.5495 10.3307 16.8984 10.0703 16.2891C9.8099 15.6797 9.44792 15.1432 8.98438 14.6797C8.52083 14.2161 7.98438 13.8542 7.375 13.5938C6.76562 13.3281 6.11458 13.1953 5.42188 13.1953ZM12.9297 10.125C12.6432 10.125 12.5 9.98438 12.5 9.70312V4.07031C12.6615 4.09635 12.8255 4.16667 12.9922 4.28125C13.1589 4.39062 13.3333 4.53906 13.5156 4.72656L17.8203 9.10938C18.0078 9.30208 18.1562 9.47917 18.2656 9.64062C18.375 9.80208 18.4427 9.96354 18.4688 10.125H12.9297ZM5.42188 22.2109C4.88021 22.2109 4.36979 22.1068 3.89062 21.8984C3.41146 21.6953 2.98958 21.4115 2.625 21.0469C2.26042 20.6823 1.97396 20.2604 1.76562 19.7812C1.55729 19.3021 1.45312 18.7891 1.45312 18.2422C1.45312 17.6953 1.55729 17.1849 1.76562 16.7109C1.97396 16.2318 2.26042 15.8099 2.625 15.4453C2.98958 15.0755 3.41146 14.7891 3.89062 14.5859C4.36979 14.3776 4.88021 14.2734 5.42188 14.2734C5.96875 14.2734 6.48177 14.3776 6.96094 14.5859C7.4401 14.7891 7.86198 15.0729 8.22656 15.4375C8.59115 15.8021 8.875 16.224 9.07812 16.7031C9.28646 17.1823 9.39062 17.6953 9.39062 18.2422C9.39062 18.7839 9.28646 19.2943 9.07812 19.7734C8.86979 20.2526 8.58073 20.6745 8.21094 21.0391C7.84635 21.4036 7.42448 21.6901 6.94531 21.8984C6.46615 22.1068 5.95833 22.2109 5.42188 22.2109ZM5.42188 20.7266C5.56771 20.7266 5.68229 20.6823 5.76562 20.5938C5.85417 20.5052 5.89844 20.3906 5.89844 20.25V18.7188H7.42969C7.57031 18.7188 7.6849 18.6745 7.77344 18.5859C7.86198 18.5026 7.90625 18.388 7.90625 18.2422C7.90625 18.0964 7.86198 17.9818 7.77344 17.8984C7.6849 17.8099 7.57031 17.7656 7.42969 17.7656H5.89844V16.2344C5.89844 16.0938 5.85417 15.9792 5.76562 15.8906C5.68229 15.8021 5.56771 15.7578 5.42188 15.7578C5.27604 15.7578 5.15885 15.8021 5.07031 15.8906C4.98698 15.9792 4.94531 16.0938 4.94531 16.2344V17.7656H3.41406C3.27344 17.7656 3.15885 17.8099 3.07031 17.8984C2.98177 17.9818 2.9375 18.0964 2.9375 18.2422C2.9375 18.388 2.98177 18.5026 3.07031 18.5859C3.15885 18.6745 3.27344 18.7188 3.41406 18.7188H4.94531V20.25C4.94531 20.3906 4.98698 20.5052 5.07031 20.5938C5.15885 20.6823 5.27604 20.7266 5.42188 20.7266Z"})})}function Co(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M5.75 6.5A3.75 3.75 0 0 0 2 10.25v3.5a3.75 3.75 0 0 0 3.75 3.75h7.5A3.75 3.75 0 0 0 17 13.75v-.46l2.9 2.16A1.25 1.25 0 0 0 22 14.45v-4.9a1.25 1.25 0 0 0-2.1-1L17 10.71v-.46a3.75 3.75 0 0 0-3.75-3.75h-7.5ZM6 8h7a2.5 2.5 0 0 1 2.5 2.5v3A2.5 2.5 0 0 1 13 16H6a2.5 2.5 0 0 1-2.5-2.5v-3A2.5 2.5 0 0 1 6 8Zm11 4.6v-1.2l3.5-2.61v6.42L17 12.6Z"})})}function Rr(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M5.25 6.75C3.46 6.75 2 8.21 2 10v4c0 1.79 1.46 3.25 3.25 3.25h3.24c.83 0 1.55-.54 1.8-1.33l.52-1.67h2.38l.52 1.67c.25.79.97 1.33 1.8 1.33h3.24c1.79 0 3.25-1.46 3.25-3.25v-4c0-1.79-1.46-3.25-3.25-3.25H5.25Zm.67 3.42c-.84 0-1.52.68-1.52 1.52v.62c0 .84.68 1.52 1.52 1.52h1.96c.84 0 1.52-.68 1.52-1.52v-.62c0-.84-.68-1.52-1.52-1.52H5.92Zm10.2 0c-.84 0-1.52.68-1.52 1.52v.62c0 .84.68 1.52 1.52 1.52h1.96c.84 0 1.52-.68 1.52-1.52v-.62c0-.84-.68-1.52-1.52-1.52h-1.96Z"})})}function Cr(){return Qp("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:[V("path",{d:"M5.5 3.75c-.97 0-1.75.78-1.75 1.75v2.25c0 .41-.34.75-.75.75s-.75-.34-.75-.75V5.5A3.25 3.25 0 0 1 5.5 2.25h2.25c.41 0 .75.34.75.75s-.34.75-.75.75H5.5ZM16.25 3c0-.41.34-.75.75-.75h1.5a3.25 3.25 0 0 1 3.25 3.25v2.25c0 .41-.34.75-.75.75s-.75-.34-.75-.75V5.5c0-.97-.78-1.75-1.75-1.75H17c-.41 0-.75-.34-.75-.75ZM3 15.5c.41 0 .75.34.75.75v2.25c0 .97.78 1.75 1.75 1.75h2.25c.41 0 .75.34.75.75s-.34.75-.75.75H5.5a3.25 3.25 0 0 1-3.25-3.25v-2.25c0-.41.34-.75.75-.75ZM21 15.5c.41 0 .75.34.75.75v2.25a3.25 3.25 0 0 1-3.25 3.25H17c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h1.5c.97 0 1.75-.78 1.75-1.75v-2.25c0-.41.34-.75.75-.75Z"}),V("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12 7.25a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5Zm0 1.5a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5Z"})]})}function Lo(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:V("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5ZM8.97 8.97a.75.75 0 0 1 1.06 0L12 10.94l1.97-1.97a.75.75 0 1 1 1.06 1.06L13.06 12l1.97 1.97a.75.75 0 0 1-1.06 1.06L12 13.06l-1.97 1.97a.75.75 0 0 1-1.06-1.06L10.94 12l-1.97-1.97a.75.75 0 0 1 0-1.06Z"})})}function ko(){return V("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:V("path",{d:"m480-236 93-93q12-12 29-12t29 12q12 12 12 29t-12 29L508-148q-6 6-13 8.5t-15 2.5q-8 0-15-2.5t-13-8.5L329-271q-12-12-12-29t12-29q12-12 29-12t29 12l93 93Zm0-484-93 93q-12 12-29 12t-29-12q-12-12-12-29t12-29l123-123q6-6 13-8.5t15-2.5q8 0 15 2.5t13 8.5l123 123q12 12 12 29t-12 29q-12 12-29 12t-29-12l-93-93Z"})})}function Ao({active:t=!1}){return V("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:t?V("path",{d:"M240-240h-80q-17 0-28.5-11.5T120-280q0-17 11.5-28.5T160-320h120q17 0 28.5 11.5T320-280v120q0 17-11.5 28.5T280-120q-17 0-28.5-11.5T240-160v-80Zm480 0v80q0 17-11.5 28.5T680-120q-17 0-28.5-11.5T640-160v-120q0-17 11.5-28.5T680-320h120q17 0 28.5 11.5T840-280q0 17-11.5 28.5T800-240h-80ZM240-720v-80q0-17 11.5-28.5T280-840q17 0 28.5 11.5T320-800v120q0 17-11.5 28.5T280-640H160q-17 0-28.5-11.5T120-680q0-17 11.5-28.5T160-720h80Zm480 0h80q17 0 28.5 11.5T840-680q0 17-11.5 28.5T800-640H680q-17 0-28.5-11.5T640-680v-120q0-17 11.5-28.5T680-840q17 0 28.5 11.5T720-800v80Z"}):V("path",{d:"M200-200h80q17 0 28.5 11.5T320-160q0 17-11.5 28.5T280-120H160q-17 0-28.5-11.5T120-160v-120q0-17 11.5-28.5T160-320q17 0 28.5 11.5T200-280v80Zm560 0v-80q0-17 11.5-28.5T800-320q17 0 28.5 11.5T840-280v120q0 17-11.5 28.5T800-120H680q-17 0-28.5-11.5T640-160q0-17 11.5-28.5T680-200h80ZM200-760v80q0 17-11.5 28.5T160-640q-17 0-28.5-11.5T120-680v-120q0-17 11.5-28.5T160-840h120q17 0 28.5 11.5T320-800q0 17-11.5 28.5T280-760h-80Zm560 0h-80q-17 0-28.5-11.5T640-800q0-17 11.5-28.5T680-840h120q17 0 28.5 11.5T840-800v120q0 17-11.5 28.5T800-640q-17 0-28.5-11.5T760-680v-80Z"})})}function Lr(){return V("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:V("path",{d:"m432-480 156 156q11 11 11 28t-11 28q-11 11-28 11t-28-11L348-452q-6-6-8.5-13t-2.5-15q0-8 2.5-15t8.5-13l184-184q11-11 28-11t28 11q11 11 11 28t-11 28L432-480Z"})})}function kr(){return V("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:V("path",{d:"M504-480 348-636q-11-11-11-28t11-28q11-11 28-11t28 11l184 184q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L404-268q-11 11-28 11t-28-11q-11-11-11-28t11-28l156-156Z"})})}function Oo(){return V("svg",{className:"gr-player__icon",viewBox:"0 0 20 20","aria-hidden":"true",children:V("path",{d:"M3.33333 10.8333V9.16667H9.66667L13.8333 5H11.6667V3.33333H16.6667V8.33333H15V6.16667L10.3333 10.8333H3.33333ZM11.6667 16.6667V15H13.8333L11.1667 12.375L12.375 11.1667L15 13.8333V11.6667H16.6667V16.6667H11.6667Z"})})}var Io=[{type:"orbit",label:"Orbit",hint:`Left-click drag to orbit / Right-click drag to pan
Scroll to zoom / WASD to fly`},{type:"look",label:"Look",hint:`Left-click drag to look around / Right-click drag to pan
W/S forward & back / A/D strafe / R/F up & down / Q/E roll`}];var ye={PW:"pw",HW:"hw",VR:"vr",AR:"ar"},q0=[ye.VR,ye.AR];function ct(t){return t===ye.VR||t===ye.AR}var Jp=[".mint",".grv",".sog"],Ar=".head",Y0=[...Jp,Ar].join(","),No="Open file",Or="local://",eu="static",tu="grv",ru=".sog";function Xn(t){return t.toLowerCase().endsWith(ru)}function Vn(t){return Xn(t)?{type:eu}:t.toLowerCase().endsWith(".grv")?{type:tu}:{}}function De(t){return typeof t?.url=="string"&&t.url.startsWith(Or)}var Se=.1,ge=1,nu=.035,Bt=[...we].sort((t,e)=>t-e),Wn=(t,e,r)=>Math.min(r,Math.max(e,t)),Gt=t=>Math.round(Wn(Number.isFinite(t)?t:1,Se,ge)*100)/100,qn=t=>`${Gt(t)}\xD7`,Ir=t=>(Wn(Number.isFinite(t)?t:1,Se,ge)-Se)/(ge-Se),Fo=t=>Bt.find(e=>Math.abs(e-t)<.002)??null,Do=(t,e=!0)=>{let r=Se+Wn(t,0,1)*(ge-Se);return(e?Bt.find(i=>Math.abs(r-i)<=nu):void 0)??Gt(r)};var zo="stepper";var iu="@gracia/web-sdk/wasm",su="https://market.gracia.ai/api/v1/streaming/content";function Bo(){return typeof __GRACIA_MODULE_URL__=="string"?__GRACIA_MODULE_URL__:iu}function Go(){return typeof __GRACIA_STREAMING_BASE_URL__=="string"?__GRACIA_STREAMING_BASE_URL__:su}function ou(){return typeof navigator>"u"?!1:!!navigator.gpu}var au={xr:"xr-failed",scenario:"invalid-scenario",fullscreen:"fullscreen-failed","local-file":"local-file-failed"};function lu(t){let e=t.match(/http\s+(-?\d+)/i);return e?Number(e[1]):null}function Uo(t){return t===401||t===403?"access-denied":t===404?"not-found":t>=500?"server-error":"network"}function cu(t,e){let r=e&&au[e];if(r)return r;let n=t;if(n.code==="newer-opset")return"newer-scene";if(n.code==="missing-head")return"head-hash-scene";if(n.code==="http"&&typeof n.httpStatus=="number")return Uo(n.httpStatus);let i=t.message.toLowerCase();if(i.includes("needs a newer player"))return"newer-scene";if(i.includes("needs its head"))return"head-hash-scene";if(i.includes("webgpu")||i.includes("not supported")||i.includes("getcontext"))return"unsupported-browser";let s=lu(i);return s!==null?Uo(s):i.includes("failed to fetch dynamically imported module")?"load-failed":i.includes("forbidden")||i.includes("unauthorized")?"access-denied":ou()?"unknown":"unsupported-browser"}var hu=new Set(["unsupported-browser","newer-scene","head-hash-scene","not-found","access-denied","xr-failed","fullscreen-failed","local-file-failed","invalid-scenario"]),pu=new Set(["xr-failed","fullscreen-failed","local-file-failed"]);function uu(t,e){let r=!hu.has(t);return t==="unsupported-browser"?{presentation:"blocking",recoverable:r}:pu.has(t)?{presentation:"toast",recoverable:r}:{presentation:e?"toast":"blocking",recoverable:r}}var du={"unsupported-browser":{title:"This browser can\u2019t run the player",body:"The player requires WebGPU. Open it in a supported browser and device."},"newer-scene":{title:"This scene needs a newer player",body:"This version of the player can\u2019t play it."},"head-hash-scene":{title:"This scene needs its head",body:"It plays only with its head file."},network:{title:"Connection lost",body:"We couldn\u2019t reach the stream. Check your connection and try again."},"not-found":{title:"Scene not found",body:"This content is no longer available."},"access-denied":{title:"Access denied",body:"You don\u2019t have permission to view this content."},"server-error":{title:"Something went wrong",body:"The server had a problem loading this scene. Please try again."},"load-failed":{title:"Couldn\u2019t load the scene",body:"We couldn\u2019t load this scene. Please try again."},"xr-failed":{title:"Couldn\u2019t enter immersive mode",body:"Immersive mode isn\u2019t available right now."},"fullscreen-failed":{title:"Couldn\u2019t enter fullscreen",body:"Fullscreen isn\u2019t available right now."},"local-file-failed":{title:"Couldn\u2019t open the file",body:"We couldn\u2019t open that file. Try a different one."},"invalid-scenario":{title:"Couldn\u2019t play this story",body:"Its scenes are linked incorrectly, so it can\u2019t be played through."},unknown:{title:"Something went wrong",body:"We couldn\u2019t load this scene. Please try again."}};function fu(t){return du[t]}function Xo(t,e,r){let n=cu(t,r);return{kind:n,cause:t,...uu(n,e),...fu(n)}}var Vo=t=>({sceneOrder:t?.sceneOrder,scenarioName:t?.scenarioName,nextSceneOrders:t?.nextSceneOrders,modalTitle:t?.modalTitle}),Wo=(t,e)=>t.map((r,n)=>({...r,...Vo(e[n])})),qo=t=>t.map((e,r)=>e.sceneOrder??r),xe=(t,e)=>e===-1?t.root:t.byOrder.get(e),Ut=(t,e)=>xe(t,e)?.next??[],Ho=(t,e)=>{let r=t?.roots?.length?t.roots:e.slice(0,1),{defaultRoot:n}=t??{};return n===void 0?r:[n,...r.filter(i=>i!==n)]},mu=t=>{let e=(r,n)=>{if(n.has(r))return 0;n.add(r);let i=Ut(t,r).reduce((s,a)=>Math.max(s,e(a,n)),0);return n.delete(r),i+1};return e(-1,new Set)-1},Xt=(t,e)=>{if(!t.length)return null;let r=t.map(o=>Vo(o)),n=qo(r),i=new Map(r.map((o,l)=>[n[l],{order:n[l],scenarioName:o.scenarioName,modalTitle:o.modalTitle,next:o.nextSceneOrders??n.slice(l+1,l+2)}])),s=Ho(e,n),a={byOrder:i,order:n,root:{order:-1,modalTitle:e?.modalTitle,next:s},depth:0,isBranching:r.some(o=>o.nextSceneOrders)||s.length>1};return{...a,depth:mu(a)}},Yo=t=>[...t.order.filter((e,r)=>t.order.indexOf(e)!==r).map(e=>`sceneOrder ${e} is used by more than one scene`),...[t.root,...t.byOrder.values()].flatMap(e=>e.next.filter(r=>!t.byOrder.has(r)).map(r=>e.order===-1?`root ${r} is not a scene of the pack`:`scene ${e.order} links to ${r}, which is not a scene of the pack`))],Hn=(t,e,r)=>{let n=[[e]],i=new Set([e]);for(let s of n){let a=s[s.length-1];if(a===r)return s;for(let o of Ut(t,a))i.has(o)||(i.add(o),n.push([...s,o]))}return null},Ye=(t,e,r)=>{let n=e.indexOf(r),i=n>=0?e[n+1]:void 0;return i!==void 0&&Ut(t,r).includes(i)?i:void 0},Vt=(t,e)=>{let r=[],n=new Set,i=-1,s=null;for(;i!==void 0&&xe(t,i)&&!n.has(i);){n.add(i),i!==-1&&r.push(i);let a=Ut(t,i);if(a.length===0)break;if(a.length===1){i=a[0];continue}let o=Ye(t,e,i);if(o===void 0){s=i;break}i=o}return{scenes:r,openFork:s}},$o=(t,e,r)=>Ut(t,e).map(n=>({order:n,label:r(n)})),Zo=(t,e)=>Xt(t,e)?.isBranching?t.map(r=>({...r,autoSwitchToNext:!1})):t,jo=(t,e)=>{let r=qo(t),n=Ho(e,r);return n.length===1?r.indexOf(n[0]):null};var Ko=(t,e,r,n)=>{let i=[],s=new Set,a=-1;for(;a!==void 0&&!s.has(a);){s.add(a),a!==-1&&i.push({order:a,label:String(i.filter(c=>c.order!==void 0).length+1),isActive:a===r});let l=xe(t,a)?.next??[];if(l.length===0)break;if(l.length===1){a=l[0];continue}let h=Ye(t,e,a);i.push({isFork:!0,forkFrom:a,...a===n&&{isOpen:!0},...h!==void 0&&{taken:h,branchNumber:l.indexOf(h)+1}}),a=h}let o=t.depth+i.filter(l=>l.isFork).length;for(;i.length<o;)i.push({});return i};var Qo="data:font/woff2;base64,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";var Jo=`@font-face {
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
`;var ea="gracia-player-default-styles",Yn=Jo.replace('url("./assets/GolosText-Regular.woff2")',`url("${Qo}")`);function Nr(t){if(typeof document>"u")return;let e=typeof ShadowRoot<"u"&&t instanceof ShadowRoot?t:t?.head??document.head;if(e.querySelector(`#${ea}`))return;let r=document.createElement("style");r.id=ea,r.textContent=Yn,e.appendChild(r)}function j(...t){let e=[];for(let r of t)if(r){if(typeof r=="string"){e.push(r);continue}for(let[n,i]of Object.entries(r))i&&e.push(n)}return e.join(" ")}function ae(t){return t.label??t.displayName??t.id??t.url??"Untitled"}function $n(t){return!Number.isFinite(t)||t<0?"0:00":`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`}function Me(t){return t instanceof Error?t:new Error(String(t))}function ta(t,e){return{event:(r,n)=>t?.event?.(r,n),error:(r,n)=>{t?.error?.(r,n),e?.(r,n)}}}import{jsx as ra,jsxs as xu}from"react/jsx-runtime";var le=({variant:t="primary",className:e,type:r="button",children:n,...i})=>{let s=Array.isArray(t)?t:[t];return ra("button",{type:r,className:j("gr-player__button",...s.map(a=>`gr-player__button--${a}`),e),...i,children:n})},ze=({variant:t="icon",srLabel:e,children:r,...n})=>xu(le,{variant:t,...n,children:[r,e&&ra("span",{className:"gr-player__sr",children:e})]});import{jsx as Wt,jsxs as vu}from"react/jsx-runtime";var ht=({icon:t,title:e,body:r,detail:n,action:i,className:s,role:a,ariaLive:o})=>Wt("div",{className:s,role:a,"aria-live":o,children:vu("div",{className:"gr-player__state-message",children:[Wt("div",{className:"gr-player__state-icon",children:t}),Wt("h2",{children:e}),Wt("p",{children:r}),n&&Wt("span",{className:"gr-player__sr",children:n}),i]})});import{jsx as na}from"react/jsx-runtime";var Zn=({message:t})=>na("div",{className:"gr-player__error",role:"alert",children:na("span",{className:"gr-player__error-text",children:t})});import{jsx as ia}from"react/jsx-runtime";var jn=({title:t,body:e,detail:r,action:n})=>ia(ht,{icon:ia(Lo,{}),title:t,body:e,detail:r,action:n,className:"gr-player__error-screen",role:"alert",ariaLive:"assertive"});import{jsx as sa}from"react/jsx-runtime";var Kn=()=>sa("div",{className:"gr-player__loader",role:"status","aria-live":"polite",children:sa("div",{className:"gr-player__spinner"})});import{forwardRef as ff,useImperativeHandle as mf,useRef as Ol}from"react";import{createContext as bu,useContext as _u}from"react";var oa=bu(null),Qn=oa.Provider,Y=()=>{let t=_u(oa);if(!t)throw new Error("usePlayerContext must be used within a PlayerProvider");return t};var Fr=(t,e,r)=>Math.min(Math.max(t,e),r),wu=t=>t<=0?0:t>=1?1:t,aa=75,la=64,ca=8;var Su=new Float64Array(3),qt=t=>typeof t=="number"&&Number.isFinite(t),Mu=t=>!!t&&qt(t.x)&&qt(t.y)&&qt(t.z),ti=t=>Fr(Math.abs(t??90),1,360)*Math.PI/360,ha=t=>t>=Math.PI-1e-6,pa=(t,e)=>Array.from({length:65},(r,n)=>{let i=-e+n/64*2*e;return[Math.sin(i)*t,Math.cos(i)*t]});function Br(t,e){if(ha(ti(t.angleDeg)))return 0;let r=Math.min(e[0],e[2]),n=Fr(t.tiltDeg??0,-75,75)*Math.PI/180;return Fr(2*e[1]*Math.tan(n),-.9*r,.9*r)}function ua(t){switch(t?.type){case"box":case"sphere":return!0;case"sector":return(t.angleDeg==null||qt(t.angleDeg))&&(t.tiltDeg==null||qt(t.tiltDeg));case"polygon":return!!da(t);default:return!1}}function Gr(t,e){let r=[e[0],e[1],e[2]];switch(t.type){case"sphere":return Fu(r);case"sector":return Br(t,r)?Iu(t,r):Ou(t,r);case"polygon":return Nu(t,r);default:return Au(r)}}function Eu(t,e){let r=Math.abs(t[0])-e[0],n=Math.abs(t[2])-e[2];return Math.hypot(Math.max(r,0),Math.max(n,0))+Math.min(Math.max(r,n),0)}function Tu(t,e){let r=Math.hypot(t[0]/e[0],t[1]/e[1],t[2]/e[2]);if(r===0)return-Math.min(e[0],e[1],e[2]);let n=Math.hypot(t[0]/(e[0]*e[0]),t[1]/(e[1]*e[1]),t[2]/(e[2]*e[2]));return r*(r-1)/n}function Pu(t,e,r){let n=Math.abs(e)-r;return Math.min(Math.max(t,n),0)+Math.hypot(Math.max(t,0),Math.max(n,0))}function Jn(t){let e=t.length/2,r=0;for(let n=0;n<e;n++){let i=(n+1)%e*2;r+=t[n*2]*t[i+1]-t[i]*t[n*2+1]}return r/2}var Be=(t,e,r,n,i,s)=>(r-t)*(s-e)-(n-e)*(i-t);function pt(t,e,r,n,i,s){let a=i-r,o=s-n,l=wu(((t-r)*a+(e-n)*o)/(a*a+o*o));return Math.hypot(t-r-a*l,e-n-o*l)}function Ru(t,e,r){let n=t.length/2,i=e*2,s=(e+1)%n*2,a=r*2,o=(r+1)%n*2,l=Be(t[a],t[a+1],t[o],t[o+1],t[i],t[i+1]),h=Be(t[a],t[a+1],t[o],t[o+1],t[s],t[s+1]),c=Be(t[i],t[i+1],t[s],t[s+1],t[a],t[a+1]),p=Be(t[i],t[i+1],t[s],t[s+1],t[o],t[o+1]);return l*h<0&&c*p<0?0:Math.min(pt(t[i],t[i+1],t[a],t[a+1],t[o],t[o+1]),pt(t[s],t[s+1],t[a],t[a+1],t[o],t[o+1]),pt(t[a],t[a+1],t[i],t[i+1],t[s],t[s+1]),pt(t[o],t[o+1],t[i],t[i+1],t[s],t[s+1]))}function Cu(t){let e=t.length/2;for(let r=0;r<e;r++){let n=(r+e-1)%e*2,i=r*2,s=(r+1)%e*2;if(Math.hypot(t[s]-t[i],t[s+1]-t[i+1])<.001||pt(t[s],t[s+1],t[n],t[n+1],t[i],t[i+1])<.001||pt(t[n],t[n+1],t[i],t[i+1],t[s],t[s+1])<.001)return!1}for(let r=0;r<e;r++)for(let n=r+2;n<e;n++)if(!(r===0&&n===e-1)&&Ru(t,r,n)<.001)return!1;return!0}function Lu(t,e,r,n){for(let i=0;i<e.length;i++)t[i]=e[i]+(r[i]-e[i])*n;return t}function da(t){let{layers:e}=t;if(!Array.isArray(e)||e.length<2||e.length>8)return null;let r=Array.isArray(e[0])?e[0].length:0;if(r<3||r>64||!e.every(o=>Array.isArray(o)&&o.length===r&&o.every(Mu)))return null;let n=e.map(o=>Float64Array.from(o.flatMap(l=>[l.x,l.y,l.z])));for(let o=1;o<n.length;o++)for(let l=0;l<r;l++)if(n[o][l*3+1]-n[o-1][l*3+1]<.001)return null;let i=n.map(Dr),s=Math.sign(Jn(i[0])),a=new Float64Array(r*2);for(let o=0;o<i.length-1;o++)for(let l=o?1:0;l<=8;l++){Lu(a,i[o],i[o+1],l/8);let h=Jn(a);if(Math.abs(h)<1e-6||Math.sign(h)!==s||!Cu(a))return null}return s>0?n:n.map(ku)}function Dr(t){let e=t.length/3,r=new Float64Array(e*2);for(let n=0;n<e;n++)r[n*2]=t[n*3],r[n*2+1]=t[n*3+2];return r}function ku(t){let e=t.length/3,r=new Float64Array(t.length);for(let n=0;n<e;n++)r.set(t.subarray((e-1-n)*3,(e-n)*3),n*3);return r}function ei(t){let e=t.length/2,r=Math.sign(Jn(t))||1,n=Array.from({length:e},(l,h)=>h),i=[],s=l=>t[l*2],a=l=>t[l*2+1],o=(l,h,c)=>{if(Be(s(l),a(l),s(h),a(h),s(c),a(c))*r<=1e-6*1e-6)return!1;for(let p of n){if(p===l||p===h||p===c)continue;let d=Be(s(l),a(l),s(h),a(h),s(p),a(p))*r,u=Be(s(h),a(h),s(c),a(c),s(p),a(p))*r,g=Be(s(c),a(c),s(l),a(l),s(p),a(p))*r;if(d>=0&&u>=0&&g>=0)return!1}return!0};for(;n.length>3;){let l=n.length,h=!1;for(let c=0;c<l;c++){let p=n[(c+l-1)%l],d=n[c],u=n[(c+1)%l];if(o(p,d,u)){i.push(p,d,u),n.splice(c,1),h=!0;break}}if(!h)break}return n.length===3&&i.push(n[0],n[1],n[2]),i}function Au(t){let e=new Float32Array([-t[0],-t[2],t[0],-t[2],t[0],t[2],-t[0],t[2]]);return fa(r=>Eu(r,t),e,[0,1,2,3],t[1])}function Ou(t,e){let r=Math.min(e[0],e[2]),n=ti(t.angleDeg),i=ha(n),s=Math.sin(n),a=Math.cos(n),o=h=>{let c=Math.hypot(h[0],h[2])-r;if(i)return c;let p=Math.abs(h[0]),d=Fr(p*s+h[2]*a,0,r),u=Math.hypot(p-s*d,h[2]-a*d);return Math.max(c,u*Math.sign(a*p-s*h[2]))},l=i?si(r,r):Float32Array.from([0,0,...pa(r,n).flat()]);return fa(o,l,i?[]:[0,1,65],e[1])}function Iu(t,e){let r=e[1],n=Math.min(e[0],e[2]),i=ti(t.angleDeg),s=Br(t,e),a=pa(n,i),o=(h,c)=>{let p=-r+2*r*h,d=s*h,u=[0,p,d],g=([f,m],y)=>u.push(f*y,p,d+(m-d)*y);for(let f=1;f<c;f++)g(a[0],f/c);for(let[f,m]of a)u.push(f,p,m);for(let f=c-1;f>0;f--)g(a[64],f/c);return Float64Array.from(u)},l=[o(0,1),o(1,1)];return ma([o(0,16),o(1,16)],l,()=>ii(l,[0,1,65]))}function Nu(t,e){let r=da(t).map(n=>n.map((i,s)=>i*2*e[s%3]));return ma(r,[r[0],r[r.length-1]],()=>ii(r))}function fa(t,e,r,n){let i=[zr(e,-n),zr(e,n)];return ri(s=>Pu(t(s),s[1],n),i,()=>ni(i,i,!0),()=>ii(i,r))}function ma(t,e,r){let n=Du(t,e);return ri(i=>zu(i,n),e.map(i=>Float32Array.from(i)),()=>ni(t,e,!0),r)}function Fu(t){return ri(e=>Tu(e,t),[zr(si(t[0],t[2]),-t[1])],()=>Uu(t),()=>Xu(t))}function ri(t,e,r,n){let i=null,s=null;return{signedDistance:t,outlines:e,get mesh(){return i??=r()},get lines(){return s??=n()}}}function Du(t,[e,r]){let n=t[0].length/3,i=(h,c)=>h.subarray(c*3,c*3+3),s=[],a=(h,c,p)=>s.push(...h,...c,...p);for(let h=0;h<t.length-1;h++)for(let c=0;c<n;c++){let p=(c+1)%n;a(i(t[h],c),i(t[h+1],c),i(t[h+1],p)),a(i(t[h],c),i(t[h+1],p),i(t[h],p))}let o=ei(Dr(r));for(let h=0;h<o.length;h+=3)a(i(r,o[h]),i(r,o[h+2]),i(r,o[h+1]));let l=ei(Dr(e));for(let h=0;h<l.length;h+=3)a(i(e,l[h]),i(e,l[h+1]),i(e,l[h+2]));return Float64Array.from(s)}function zu(t,e){let r=0,n=Number.POSITIVE_INFINITY;for(let i=0;i<e.length;i+=9)r+=Gu(t,e,i),n=Math.min(n,Bu(t,e,i,Su));return Math.abs(r)>2*Math.PI?-n:n}function $e(t,e,r,n,i){for(let s=0;s<3;s++)t[s]=e[r+s]+(e[r+3+s]-e[r+s])*n+(e[r+6+s]-e[r+s])*i}function Bu(t,e,r,n){let i=e[r+3]-e[r],s=e[r+4]-e[r+1],a=e[r+5]-e[r+2],o=e[r+6]-e[r],l=e[r+7]-e[r+1],h=e[r+8]-e[r+2],c=i*(t[0]-e[r])+s*(t[1]-e[r+1])+a*(t[2]-e[r+2]),p=o*(t[0]-e[r])+l*(t[1]-e[r+1])+h*(t[2]-e[r+2]),d=i*(t[0]-e[r+3])+s*(t[1]-e[r+4])+a*(t[2]-e[r+5]),u=o*(t[0]-e[r+3])+l*(t[1]-e[r+4])+h*(t[2]-e[r+5]),g=i*(t[0]-e[r+6])+s*(t[1]-e[r+7])+a*(t[2]-e[r+8]),f=o*(t[0]-e[r+6])+l*(t[1]-e[r+7])+h*(t[2]-e[r+8]),m=d*f-g*u,y=g*p-c*f,v=c*u-d*p;if(c<=0&&p<=0)$e(n,e,r,0,0);else if(d>=0&&u<=d)$e(n,e,r,1,0);else if(v<=0&&c>=0&&d<=0)$e(n,e,r,c/(c-d),0);else if(f>=0&&g<=f)$e(n,e,r,0,1);else if(y<=0&&p>=0&&f<=0)$e(n,e,r,0,p/(p-f));else if(m<=0&&u-d>=0&&g-f>=0){let _=(u-d)/(u-d+(g-f));$e(n,e,r,1-_,_)}else{let _=1/(m+y+v);$e(n,e,r,y*_,v*_)}return Math.hypot(t[0]-n[0],t[1]-n[1],t[2]-n[2])}function Gu(t,e,r){let n=e[r]-t[0],i=e[r+1]-t[1],s=e[r+2]-t[2],a=e[r+3]-t[0],o=e[r+4]-t[1],l=e[r+5]-t[2],h=e[r+6]-t[0],c=e[r+7]-t[1],p=e[r+8]-t[2],d=Math.sqrt(n*n+i*i+s*s),u=Math.sqrt(a*a+o*o+l*l),g=Math.sqrt(h*h+c*c+p*p),f=n*(o*p-l*c)-i*(a*p-l*h)+s*(a*c-o*h),m=n*a+i*o+s*l,y=a*h+o*c+l*p,v=h*n+c*i+p*s;return 2*Math.atan2(f,d*u*g+m*g+y*d+v*u)}function ni(t,e,r){let n=t[0].length/3,i=[],s=[],a=[],o=Number.POSITIVE_INFINITY;for(let f of t)for(let m=1;m<f.length;m+=3)o=Math.min(o,f[m]);let l=(f,m)=>{let y=m*3,v=(m+1)%n*3;return Math.hypot(f[v]-f[y],f[v+1]-f[y+1],f[v+2]-f[y+2])},h=f=>{let m=0;for(let y=0;y<n;y++)m+=l(f,y);return m},c=t.reduce((f,m)=>h(m)>h(f)?m:f),p=new Float64Array(n*2),d=[0];for(let f=0;f<n;f++){let m=f*3,y=(f+1)%n*3,v=0,_=0,b=0;for(let C of t)v+=C[y]-C[m],_+=C[y+2]-C[m+2],b=Math.max(b,l(C,f));let x=Math.hypot(v,_);x>1e-6&&(p[f*2]=v/x,p[f*2+1]=_/x);let S=(c[y]-c[m])*p[f*2]+(c[y+2]-c[m+2])*p[f*2+1];d.push(d[f]+(r?S:b))}let u=(f,m,y,v,_)=>{let b=m%n*3,x=y*3,S=r?d[y]+(f[b]-c[x])*p[y*2]+(f[b+2]-c[x+2])*p[y*2+1]:d[y+v];i.push(f[b],f[b+1],f[b+2]),s.push(S*_,f[b+1]-o,_)};for(let f=0;f<t.length-1;f++)for(let m=0;m<n;m++){let y=i.length/3,v=r?1:l(t[f],m),_=r?1:l(t[f+1],m);u(t[f],m,m,0,v),u(t[f],m+1,m,1,v),u(t[f+1],m+1,m,1,_),u(t[f+1],m,m,0,_),a.push(y,y+1,y+2,y,y+2,y+3)}let g=a.length;for(let f of[...e].reverse()){let m=i.length/3;for(let y=0;y<f.length;y+=3)i.push(f[y],f[y+1],f[y+2]),s.push(0,f[y+1]-o,1);for(let y of ei(Dr(f)))a.push(m+y)}return{positions:new Float32Array(i),grid:new Float32Array(s),indices:new Uint32Array(a),capStart:g}}function zr(t,e){let r=t.length/2,n=new Float32Array(r*3);for(let i=0;i<r;i++)n.set([t[i*2],e,t[i*2+1]],i*3);return n}function ii(t,e=Array.from({length:t[0].length/3},(r,n)=>n)){let r=t[0].length/3,n=[],i=(s,a)=>n.push(s[a*3],s[a*3+1],s[a*3+2]);for(let s of t)for(let a=0;a<r;a++)i(s,a),i(s,(a+1)%r);for(let s=0;s<t.length-1;s++)for(let a of e)i(t[s],a),i(t[s+1],a);return new Float32Array(n)}function si(t,e){let r=new Float32Array(128);for(let n=0;n<64;n++){let i=n/64*2*Math.PI;r[n*2]=Math.sin(i)*t,r[n*2+1]=Math.cos(i)*e}return r}function Uu(t){let e=[];for(let r=0;r<=24;r++){let n=-Math.PI/2+r/24*Math.PI,i=Math.cos(n);e.push(zr(si(t[0]*i,t[2]*i),t[1]*Math.sin(n)))}return ni(e,[],!1)}function Xu(t){let e=[],r=n=>{for(let i=0;i<64;i++)e.push(...n(i/64*2*Math.PI),...n((i+1)/64*2*Math.PI))};return r(n=>[Math.cos(n)*t[0],Math.sin(n)*t[1],0]),r(n=>[Math.cos(n)*t[0],0,Math.sin(n)*t[2]]),r(n=>[0,Math.cos(n)*t[1],Math.sin(n)*t[2]]),new Float32Array(e)}var xa=.75,va=.35,ba=.9,Vu=.1,Wu=.15,ga=3,qu=.5,oi=[1,.72,.05],Xr=Float32Array.of(1,.08,.04,.9),Hu=.001,ai=new Float32Array(0),Yu=.25,$u=1e-5,Ee=Nt.create(),_a=(t,e,r)=>{if(e===r)return t>=r?1:0;let n=(t-e)/(r-e);return n<=0?0:n>=1?1:n},Zu=(t,e,r)=>Math.abs(t[0]-e[0])<=r&&Math.abs(t[1]-e[1])<=r&&Math.abs(t[2]-e[2])<=r;function ju(t,e,r,n){M.set(e,t[12],t[13],t[14]);let i=Math.hypot(t[0],t[1],t[2]),s=Math.hypot(t[4],t[5],t[6]),a=Math.hypot(t[8],t[9],t[10]);O.determinant(t)<0&&(i=-i),M.set(n,i,s,a);let o=i?1/i:0,l=s?1/s:0,h=a?1/a:0;Ee[0]=t[0]*o,Ee[1]=t[1]*o,Ee[2]=t[2]*o,Ee[3]=t[4]*l,Ee[4]=t[5]*l,Ee[5]=t[6]*l,Ee[6]=t[8]*h,Ee[7]=t[9]*h,Ee[8]=t[10]*h,U.normalize(r,U.fromMat3(r,Ee))}var Ze={ramp:[[xa,...oi,.12],[0,...Xr]],reach:Number.POSITIVE_INFINITY,dark:{from:va,to:0,max:ba}},Ht={ramp:[[xa,...oi,.7],[.2,...oi,.9],[-.3,...Xr]],reach:4.5,dark:{from:.3,to:-.5,max:ba}},Ur=t=>typeof t=="number"&&Number.isFinite(t),li=t=>!!t&&Ur(t.x)&&Ur(t.y)&&Ur(t.z),Ku=t=>li(t)&&Ur(t.w);function hi(t){return!t||typeof t!="object"||!ua(t)||!li(t.position)||!Ku(t.rotation)||!li(t.scale)?!1:t.scale.x>0&&t.scale.y>0&&t.scale.z>0}var pi=(t,e,r)=>{let n=_a(r,t,e);return n*n*(3-2*n)};function Qu(t,e=Ze.ramp,r=new Float32Array(4)){if(t>=e[0][0])return r.fill(0);let n=1;for(;n<e.length-1&&t<e[n][0];)n++;let i=e[n-1],s=e[n],a=pi(i[0],s[0],t);for(let o=0;o<4;o++)r[o]=i[o+1]+(s[o+1]-i[o+1])*a;return r}var Ju=t=>pi(va,0,t),ed=(t,{dark:e}=Ze)=>e.max*pi(e.from,e.to,t),td=t=>1-_a(t,ga,ga+qu);function rd(t,e,r){r.set(t);let n=Xr[3]*td(e);return n>t[3]&&(r.set(Xr),r[3]=n),r}function ya(t,e,r){if(e[3]>0){t[3]===0&&(t.set(e),t[3]=0);for(let n=0;n<4;n++)t[n]+=(e[n]-t[n])*r}else t[3]-=t[3]*r;t[3]<Hu&&(t[3]=0)}var ut=(t,e,r,n)=>(t[e]=r[n],t[e+1]=r[n+1],t[e+2]=r[n+2],e+3),ci=class{#e;#n=null;#t=M.create();#r=M.create();#i=M.create();#s=U.create();#o=ai;#l=ai;#c=M.create();#a=O.create();#h=M.create();#p=U.create();#f=U.create();#d=M.create();#u=1;#m=M.create();#g=O.create();constructor(e){this.#e=e,M.set(this.#r,e.position.x,e.position.y,e.position.z),M.set(this.#i,e.scale.x,e.scale.y,e.scale.z),U.set(this.#s,e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.w),U.normalize(this.#s,this.#s),this.setRoomMatrix(null)}setRoomMatrix(e){return O.fromRotationTranslationScale(this.#a,this.#s,this.#r,this.#i),e&&O.multiply(this.#a,e,this.#a),ju(this.#a,this.#h,this.#p,this.#d),U.invert(this.#f,this.#p),this.#u=this.#d[0]<0?-1:1,M.set(this.#d,Math.abs(this.#d[0])*.5,Math.abs(this.#d[1])*.5,Math.abs(this.#d[2])*.5),M.set(this.#m,this.#u,1,1),O.fromRotationTranslationScale(this.#g,this.#p,this.#h,this.#m),(!this.#n||!Zu(this.#t,this.#d,$u))&&this.#b(),this}signedDistance(e){return this.#n.signedDistance(this.#_(e))}get mesh(){return this.#n.mesh}get meshMatrix(){return this.#g}outlineRibbon(e,r=!1){let n=e*.5,i=this.#o,s=this.#l,a=0,o=0;for(let l of this.#n.outlines){let h=l.length/3;for(let c=0;c<h;c++)this.#y(l,c,h,n,(a+c)*6);for(let c=0;c<h;c++){let p=(a+c)*6,d=(a+(c+1)%h)*6;o=ut(s,o,i,p),o=ut(s,o,i,d),o=ut(s,o,i,d+3),o=ut(s,o,i,p),o=ut(s,o,i,d+3),o=ut(s,o,i,p+3)}if(a+=h,r)break}return s.subarray(0,o)}#b(){M.copy(this.#t,this.#d),this.#n=Gr(this.#e,this.#d);let e=this.#n.outlines.reduce((r,n)=>r+n.length/3,0);this.#o=new Float32Array(e*6),this.#l=new Float32Array(e*18)}#y(e,r,n,i,s){let a=(r+n-1)%n*3,o=(r+1)%n*3,l=e[r*3],h=e[r*3+1],c=e[r*3+2],p=l-e[a],d=c-e[a+2],u=e[o]-l,g=e[o+2]-c,f=Math.hypot(p,d),m=Math.hypot(u,g),y=d/f+g/m,v=-p/f-u/m,_=Math.hypot(y,v),b=i/(_*Math.max(_/2,Yu));this.#x(s,l+y*b,h,c+v*b),this.#x(s+3,l-y*b,h,c-v*b)}#_(e){return M.sub(this.#c,e,this.#h),M.transformQuat(this.#c,this.#c,this.#f),this.#c[0]*=this.#u,this.#c}#x(e,r,n,i){M.set(this.#c,r*this.#u,n,i),M.transformQuat(this.#c,this.#c,this.#p),M.add(this.#c,this.#c,this.#h),this.#o.set(this.#c,e)}},dt=class{#e=null;#n=Ze;#t=0;#r=new Float32Array(4);#i=new Float32Array(4);#s=0;#o=0;#l=new Float32Array(4);#c=new Float32Array(4);#a=!1;#h=null;#p=!1;#f=M.create();get active(){return!!this.#e}get darkness(){return this.#t}get outline(){return this.#r}get surface(){return this.#i}get aboveSplats(){return this.#s}get reach(){return this.#n.reach}get outside(){return this.#o}get mesh(){return this.#e?.mesh??null}get meshMatrix(){return this.#e?.meshMatrix??null}setBounds(e){return this.#e=hi(e)?new ci(e):null,this.#d()}setRoomMatrix(e){return this.#e?.setRoomMatrix(e),this}setHidden(e){return this.#p=e,this.#d()}queueIntro(){return this.#a=!0,this}reset(e=this.#n){return this.#n=e,this.#a=!1,this.#d()}update(e,r){if(!this.#e||this.#p)return this.#d();this.#a?(this.#a=!1,this.#h=0):this.#h!==null&&(this.#h+=r),M.set(this.#f,e.x??e[0]??0,e.y??e[1]??0,e.z??e[2]??0);let n=-this.#e.signedDistance(this.#f),i=Qu(n,this.#n.ramp,this.#l),s=this.#h===null?i:rd(i,this.#h,this.#c),a=1-Math.exp(-r/Wu);ya(this.#r,s,a),ya(this.#i,i,a),this.#s+=(Ju(n)-this.#s)*a,this.#o+=((n<0?1:0)-this.#o)*a;let o=ed(n,this.#n);return this.#t+=(o-this.#t)*(1-Math.exp(-r/Vu)),this}ribbon(e){let r=this.#i[3]===0;return this.#e?.outlineRibbon(e,r)??ai}#d(){return this.#t=0,this.#r.fill(0),this.#i.fill(0),this.#s=0,this.#o=0,this.#h=null,this}};var ft=class{#e;#n=null;#t;#r;#i;constructor(e,{linear:r=!1}={}){this.#e=e,this.#i=r,this.#t=new e.PerspectiveCamera(50,1,.01,1e4),this.#t.matrixAutoUpdate=!1,this.#r=new e.WebGLRenderTarget(1,1)}get renderer(){return this.#n}init(e){if(!e||this.#n?.getContext()===e)return this.#n;this.#n?.dispose();let r=new this.#e.WebGLRenderer({context:e,canvas:e.canvas});return r.autoClear=!1,this.#i?(r.outputColorSpace=this.#e.LinearSRGBColorSpace,r.setClearColor(0,0)):(r.setRenderTarget(this.#r),r.setRenderTarget(null)),this.#n=r,r}renderEye(e,r,n,i,s,a,o,l,{scissor:h=!1,clearDepth:c=!1}={}){let p=this.#n;if(!p)return;let d=this.#t;d.projectionMatrix.fromArray(i.projectionMatrix),d.projectionMatrixInverse.copy(d.projectionMatrix).invert(),d.matrix.fromArray(i.transform.matrix),d.matrixWorld.copy(d.matrix),d.matrixWorldInverse.fromArray(i.transform.inverse.matrix),p.resetState(),p.setRenderTargetFramebuffer(this.#r,n),p.setRenderTarget(this.#r),p.setViewport(s,a,o,l),h&&(p.setScissor(s,a,o,l),p.setScissorTest(!0)),c&&p.clearDepth(),p.render(e,d),p.resetState(),r.bindFramebuffer(r.FRAMEBUFFER,n)}renderDirect(e,r,n){let i=this.#n;if(!i)return;let s=this.#t;s.projectionMatrix.fromArray(r),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.matrixWorld.fromArray(n),i.render(e,s)}dispose(){this.#n?.dispose(),this.#n=null,this.#r.dispose()}};var nd=`
struct Draw { mvp: mat4x4f, color: vec4f }
@group(0) @binding(0) var<uniform> draw: Draw;
struct Out { @builtin(position) pos: vec4f, @location(0) color: vec4f }

@vertex fn vs_plain(@location(0) p: vec3f) -> Out {
    return Out(draw.mvp * vec4f(p, 1.0), draw.color);
}
@vertex fn vs_color(@location(0) p: vec3f, @location(1) c: vec4f) -> Out {
    return Out(draw.mvp * vec4f(p, 1.0), draw.color * c);
}
@fragment fn fs(in: Out) -> @location(0) vec4f { return in.color; }`,id={color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}},Ge=256,wa=20,sd=t=>t.isMesh?"triangle-list":t.isLineSegments?"line-list":t.isLine?"line-strip":null,mt=class{#e;#n;#t;#r;#i=new Map;#s=new Map;#o=null;#l=null;#c=null;#a=0;#h=null;#p;#f;constructor(e,r,n){this.#e=r,this.#n=n,this.#p=new e.Matrix4,this.#f=new e.Matrix4,this.#t=r.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{hasDynamicOffset:!0,minBindingSize:wa*4}}]}),this.#r=r.createShaderModule({code:nd})}renderPass(e,r,n,i,s,a=0){(a===0||!this.#h)&&(this.#h=this.#d(s));let o=this.#h;if(!o.length)return;this.#b(o.length*Math.max(2,a+1));let l=this.#l,h=a*o.length;this.#p.fromArray(n),this.#p.multiply(this.#f.fromArray(r.transform.inverse.matrix));let c=i.viewport;e.setViewport(c.x,c.y,c.width,c.height,0,1),o.forEach((p,d)=>{let u=h+d;l.set(this.#f.multiplyMatrices(this.#p,p.object.matrixWorld).elements,u*(Ge/4)),l.set(p.color,u*(Ge/4)+16),e.setPipeline(p.pipeline),e.setBindGroup(0,this.#c,[u*Ge]),e.setVertexBuffer(0,p.geo.position),p.geo.color&&e.setVertexBuffer(1,p.geo.color),p.geo.index?(e.setIndexBuffer(p.geo.index,p.geo.indexFormat),e.drawIndexed(p.geo.count)):e.draw(p.geo.count)}),this.#e.queue.writeBuffer(this.#o,h*Ge,l,h*(Ge/4),o.length*(Ge/4))}dispose(){for(let e of this.#s.values())e.position.destroy(),e.color?.destroy(),e.index?.destroy();this.#s.clear(),this.#o?.destroy(),this.#o=this.#l=this.#c=this.#h=null,this.#a=0,this.#i.clear()}#d(e){e.updateMatrixWorld();let r=[];return e.traverseVisible(n=>{let i=n.material,s=sd(n);if(!s||!i||Array.isArray(i)||i.visible===!1)return;let a=this.#u(n.geometry,!!i.vertexColors);if(!a)return;let o=i.color??{r:1,g:1,b:1};r.push({object:n,geo:a,pipeline:this.#g(s,a),transparent:!!i.transparent,order:n.renderOrder??0,color:[o.r,o.g,o.b,i.transparent?i.opacity:1]})}),r.sort((n,i)=>Number(n.transparent)-Number(i.transparent)||n.order-i.order)}#u(e,r){let n=e?.attributes?.position;if(!n||n.isInterleavedBufferAttribute)return null;let i=r?e.attributes.color:null,s=this.#s.get(e),a=`${n.version}/${i?.version??-1}/${e.index?.version??-1}`,o=Math.min(e.index?e.index.count:n.count,e.drawRange?.count??1/0);return s&&s.version===a?(s.count=o,s):(s={version:a,position:this.#m(s?.position??null,n.array,GPUBufferUsage.VERTEX),color:i?this.#m(s?.color??null,i.array,GPUBufferUsage.VERTEX):(s?.color?.destroy(),null),colorFormat:i?i.itemSize===4?"float32x4":"float32x3":null,index:e.index?this.#m(s?.index??null,e.index.array,GPUBufferUsage.INDEX):(s?.index?.destroy(),null),indexFormat:e.index?.array instanceof Uint32Array?"uint32":"uint16",count:o},this.#s.set(e,s),s)}#m(e,r,n){let i=Math.max(Math.ceil(r.byteLength/4)*4,4),s=e&&e.size>=i?e:(e?.destroy(),this.#e.createBuffer({size:i,usage:n|GPUBufferUsage.COPY_DST}));if(r.byteLength)if((r.byteLength&3)===0)this.#e.queue.writeBuffer(s,0,r.buffer,r.byteOffset,r.byteLength);else{let a=new Uint8Array(i);a.set(new Uint8Array(r.buffer,r.byteOffset,r.byteLength)),this.#e.queue.writeBuffer(s,0,a)}return s}#g(e,r){let n=e==="line-strip"&&r.index?r.indexFormat:void 0,i=`${e}/${r.colorFormat}/${n}`,s=this.#i.get(i);if(s)return s;let a=[{arrayStride:12,attributes:[{shaderLocation:0,offset:0,format:"float32x3"}]}];return r.colorFormat&&a.push({arrayStride:r.colorFormat==="float32x4"?16:12,attributes:[{shaderLocation:1,offset:0,format:r.colorFormat}]}),s=this.#e.createRenderPipeline({layout:this.#e.createPipelineLayout({bindGroupLayouts:[this.#t]}),vertex:{module:this.#r,entryPoint:r.colorFormat?"vs_color":"vs_plain",buffers:a},fragment:{module:this.#r,entryPoint:"fs",targets:[{format:this.#n,blend:id}]},primitive:{topology:e,cullMode:"none",stripIndexFormat:n}}),this.#i.set(i,s),s}#b(e){e<=this.#a||(this.#a=Math.max(e,this.#a*2,32),this.#o?.destroy(),this.#l=new Float32Array(Ge/4*this.#a),this.#o=this.#e.createBuffer({size:this.#a*Ge,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.#c=this.#e.createBindGroup({layout:this.#t,entries:[{binding:0,resource:{buffer:this.#o,size:wa*4}}]}))}};var od=.01,ui=.002,Sa=.25,ad=.005,ld=.3,cd=.4,hd=.7,pd=.3,ud=.8,di=2,dd="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;background:none!important",fd=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,md=`
uniform float uOpacity;
void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uOpacity); }`,Ea=`
varying vec3 vWorld;
vec4 project() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    return projectionMatrix * viewMatrix * world;
}`,Ma=`${Ea}
attribute vec3 grid;
varying vec3 vGrid;
void main() {
    vGrid = grid;
    gl_Position = project();
}`,gd=`${Ea}
void main() { gl_Position = project(); }`,Ta=`
uniform float uReachInv;
uniform sampler2D uSplats;
uniform vec2 uScreen;
uniform float uMask;
varying vec3 vWorld;
float shown() {
    float near = 1.0 - smoothstep(0.5, 1.0, distance(vWorld, cameraPosition) * uReachInv);
    return near * (1.0 - uMask * texture2D(uSplats, gl_FragCoord.xy / uScreen).a);
}`,yd=`${Ta}
uniform vec3 uColor;
uniform float uOpacity;
void main() { gl_FragColor = vec4(uColor, uOpacity * shown()); }`,Pa=`${Ta}
uniform vec3 uColor;
uniform float uOpacity;
varying vec3 vGrid;
vec4 muted(float alpha) {
    float grey = dot(uColor, vec3(0.2126, 0.7152, 0.0722));
    return vec4(mix(uColor, vec3(grey), ${pd.toFixed(3)}), uOpacity * alpha * ${ud.toFixed(3)} * shown());
}`,xd=`${Pa}
void main() {
    vec2 cells = vec2(vGrid.x / max(vGrid.z, 1e-5), vGrid.y) / ${Sa.toFixed(3)};
    vec2 cellsPerPixel = fwidth(cells);
    vec2 toLine = abs(fract(cells + 0.5) - 0.5);
    float halfLine = ${(.5*ad/Sa).toFixed(4)};
    vec2 onLine = 1.0 - smoothstep(vec2(halfLine), halfLine + cellsPerPixel, toLine);
    float moire = 1.0 - smoothstep(0.2, 0.5, max(cellsPerPixel.x, cellsPerPixel.y));
    float lines = max(onLine.x, onLine.y) * moire * ${hd.toFixed(3)};
    gl_FragColor = muted(max(lines, ${ld.toFixed(3)}));
}`,vd=`${Pa}
void main() {
    gl_FragColor = muted(${cd.toFixed(3)});
}`,gt=class{#e;#n=new dt;#t;#r;#i;#s;#o;#l;#c;#a=null;#h;#p;#f;#d=[0,0];#u=1;#m=null;#g;#b;#y;#_=null;#x=!1;#R=!0;#w=!1;constructor(e){this.#e=e,this.#t=new ft(e,{linear:!0}),this.#p=new e.Texture,this.#p.generateMipmaps=!1,this.#p.minFilter=this.#p.magFilter=e.LinearFilter,this.#f=new e.DataTexture(new Uint8Array(4),1,1),this.#f.needsUpdate=!0,this.#h={uReachInv:{value:0},uSplats:{value:this.#f},uScreen:{value:new e.Vector2(1,1)},uMask:{value:1}};let r=(l,h,c,p=e.DoubleSide)=>new e.ShaderMaterial({uniforms:l,vertexShader:h,fragmentShader:c,transparent:!0,depthTest:!1,depthWrite:!1,side:p}),n=(l,h,c)=>{let p=new e.Mesh(l,h);return p.frustumCulled=!1,p.visible=!1,p.renderOrder=c,p},i={value:new e.Color},s=l=>{let h={uOpacity:{value:0},uColor:i,...this.#h},c=n(new e.BufferGeometry,[r(h,Ma,xd),r(h,Ma,vd)],l);return c.matrixAutoUpdate=!1,c},a=new e.BufferGeometry;a.setAttribute("position",new e.BufferAttribute(new Float32Array(0),3)),this.#i=n(new e.PlaneGeometry(2,2),r({uOpacity:{value:0}},fd,md,e.FrontSide),10),this.#o=s(11),this.#s=n(a,r({uColor:{value:new e.Color},uOpacity:{value:0},...this.#h},gd,yd),12),this.#c=s(0),this.#r=new e.Scene().add(this.#i,this.#o,this.#s),this.#l=new e.Scene().add(this.#c);let o=l=>new e.MeshBasicMaterial({color:0,transparent:!0,depthTest:!1,depthWrite:!1,side:l});this.#b=n(new e.BoxGeometry(di,di,di),o(e.BackSide),10),this.#y=n(a,o(e.DoubleSide),12),this.#g=new e.Scene().add(this.#b,this.#y),this.#n.reset(Ht)}get boundary(){return this.#n}get visible(){return this.#R}setVisible(e){this.#R=!!e,this.#n.setHidden(!this.#R),this.sync(this.#n)}setBounds(e){this.#n.setBounds(e),this.sync(this.#n)}onSource(e){this.setBounds(e?.bounds??null)}onScreenFrame({dt:e,canvas:r,pose:n,projection:i,player:s,splatsMask:a}){this.#w||!s.isReady||(this.#n.setRoomMatrix(null).update([n[12],n[13],n[14]],e),this.sync(this.#n),this.renderOver(r,{matrixWorld:n,projectionMatrix:i},a))}onXRStart({xr:e,gpu:r}){this.#w=!0,this.#m?.remove(),this.#n.reset(Ze).queueIntro(),this.init(e.gl,r)}onXRFrame({dt:e,pose:r,roomMatrix:n,player:i}){i.isReady&&(this.#n.setRoomMatrix(n).update(r.transform.position,e),this.sync(this.#n))}onXRDraw(e){if(e.pass==="view")this.renderView(e.renderPass,e.view,e.projection,e.sub,e.eye);else if(e.pass==="beforeEye"){let{gl:r,framebuffer:n,view:i,viewport:s}=e;this.renderUnderlay(r,n,i,s.x,s.y,s.width,s.height)}else if(e.pass==="eye"){let{gl:r,framebuffer:n,view:i,viewport:s}=e;this.renderEye(r,n,i,s.x,s.y,s.width,s.height)}}onXREnd(){this.#w=!1,this.#C(),this.#n.reset(Ht),this.sync(this.#n)}init(e,r=null){if(r){this.#_?.dispose(),this.#_=new mt(this.#e,r.device,r.format);return}this.#t.init(e)}sync(e){this.#E(this.#i,e.darkness),this.#u=1-e.outside,this.#h.uReachInv.value=this.#u/e.reach;let r=e.outline;this.#E(this.#s,r[3]),this.#s.visible&&(this.#L(this.#s,r),this.#T(e.ribbon(od))),this.#S(e),this.#M(this.#b,this.#i),this.#M(this.#y,this.#s),this.#x=this.#i.visible||this.#s.visible||this.#o.visible||this.#c.visible,this.#x||this.#m?.remove()}renderUnderlay(e,r,n,i,s,a,o){this.#c.visible&&(this.#h.uSplats.value=this.#f,this.#t.renderEye(this.#l,e,r,n,i,s,a,o))}renderEye(e,r,n,i,s,a,o){this.#x&&(this.#h.uSplats.value=this.#f,this.#t.renderEye(this.#r,e,r,n,i,s,a,o))}renderView(e,r,n,i,s){!this.#_||!this.#x||(s===0&&this.#b.position.copy(r.transform.position),this.#_.renderPass(e,r,n,i,this.#g,s))}renderOver(e,r,n){if(!this.#x)return;let i=this.#m??=_d(),s=i.getContext("webgl2");if(!s)return;i.previousSibling!==e&&e.after(i);let a=this.#t.init(s),{width:o,height:l}=e;(i.width!==o||i.height!==l)&&a.setSize(o,l,!1),this.#h.uScreen.value.set(o,l);let h=this.#u>ui?n?.():null;this.#h.uSplats.value=h?this.#v(h):this.#f,this.#h.uMask.value=this.#u,a.clear(),this.#t.renderDirect(this.#l,r.projectionMatrix,r.matrixWorld),this.#t.renderDirect(this.#r,r.projectionMatrix,r.matrixWorld)}dispose(){this.#C(),this.#m?.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),this.#m=null;for(let e of[this.#i,this.#s,this.#o,this.#c]){e.geometry.dispose();for(let r of[e.material].flat())r.dispose()}this.#p.dispose(),this.#f.dispose(),this.#x=!1}#C(){this.#t.dispose(),this.#_?.dispose(),this.#_=null,this.#m?.remove()}#v(e){let[r,n]=this.#d;return(e.width!==r||e.height!==n)&&(this.#p.dispose(),this.#d=[e.width,e.height]),this.#p.image=e,this.#p.needsUpdate=!0,this.#p}#S(e){let r=e.surface,n=r[3]>ui?e.mesh:null,i=n?r[3]:0;if(this.#E(this.#o,i*e.aboveSplats),this.#E(this.#c,i*(1-e.aboveSplats)),!!n){if(this.#L(this.#o,r),n!==this.#a){this.#a=n;let s=bd(this.#e,n);for(let a of[this.#o,this.#c])a.geometry.dispose(),a.geometry=s}this.#o.matrix.fromArray(e.meshMatrix),this.#c.matrix.fromArray(e.meshMatrix)}}#E(e,r){e.visible=r>ui,fi(e).uOpacity.value=r}#M(e,r){let{uOpacity:n,uColor:i}=fi(r);e.visible=r.visible,e.material.opacity=n.value,i&&e.material.color.copy(i.value)}#L(e,[r,n,i]){fi(e).uColor.value.setRGB(r,n,i,this.#e.LinearSRGBColorSpace)}#T(e){let r=this.#s.geometry,n=r.getAttribute("position");if(n.array.length<e.length)r.dispose(),r.setAttribute("position",new this.#e.BufferAttribute(e.slice(),3));else{if(r.drawRange.count===e.length/3&&e.every((i,s)=>n.array[s]===i))return;n.array.set(e),n.needsUpdate=!0}r.setDrawRange(0,e.length/3)}};function fi(t){return[t.material].flat()[0].uniforms}function bd(t,e){let r=new t.BufferGeometry;return r.setAttribute("position",new t.BufferAttribute(e.positions,3)),r.setAttribute("grid",new t.BufferAttribute(e.grid,3)),r.setIndex(new t.BufferAttribute(e.indices,1)),r.addGroup(0,e.capStart,0),r.addGroup(e.capStart,e.indices.length-e.capStart,1),r}function _d(){let t=document.createElement("canvas");return t.style.cssText=dd,t.getContext("webgl2",{depth:!1}),t}import{signal as A}from"@preact/signals-core";import{Container as X,Fullscreen as Dd,Image as zd,Svg as Z,Text as re}from"@react-three/uikit";import{forwardHtmlEvents as wd}from"@pmndrs/pointer-events";import{createRoot as Sd}from"@react-three/fiber";var Vr=class{#e;#n;#t;#r;#i;#s;#o=null;#l=null;#c;#a;#h=null;#p=null;#f=null;#d=!1;#u=!1;#m=!1;#g=!1;#b=!1;#y=!1;constructor(e,{pixelWidth:r,pixelHeight:n,cursorFactory:i,react:s=!1}){this.#i=e,this.#s=i,this.#d=s,this.#e=r*2,this.#n=n*2,this.#t=document.createElement("canvas"),this.#t.width=this.#e,this.#t.height=this.#n,this.#r=new e.WebGLRenderer({canvas:this.#t,alpha:!0,antialias:!0,premultipliedAlpha:!1}),this.#r.setClearColor(0,0),this.#r.setSize(this.#e,this.#n,!1),this.#c=new e.Scene,this.#a=new e.OrthographicCamera(0,r,n,0,.1,10),this.#a.position.z=5}get canvas(){return this.#t}get scene(){return this.#c}get pixelWidth(){return this.#e/2}get pixelHeight(){return this.#n/2}get internalWidth(){return this.#e}get internalHeight(){return this.#n}get pointer(){return this.#o}get ptrPressed(){return this.#m}get reactPending(){return this.#d}set linear(e){this.#u=e,this.#r.outputColorSpace=e?this.#i.LinearSRGBColorSpace:this.#i.SRGBColorSpace}async mountReact(e,r=null){if(this.#y)return;let n=Sd(this.#t);if(this.#h=n,await n.configure({frameloop:"never",orthographic:!0,size:{width:this.#e/2,height:this.#n/2},dpr:2,gl:this.#r,linear:this.#u,events:()=>({enabled:!1,priority:0,handlers:{}}),onCreated:()=>r?.()}),this.#y){n.unmount();return}if(this.#p=n.render(e),r){let i=this.#p.getState(),s=i.invalidate;i.set({invalidate:(a=1)=>(r(),s(a))})}this.#c=this.#p.getState().scene,this.#f=wd(this.#t,()=>this.#p.getState().camera,this.#c,{batchEvents:!1}),this.#d=!1}patchCanvasForXR(){let e=this.pixelWidth,r=this.pixelHeight;this.#t.getBoundingClientRect=()=>({x:0,y:0,left:0,top:0,right:e,bottom:r,width:e,height:r,toJSON(){}});let n=new Set;this.#t.setPointerCapture=i=>n.add(i),this.#t.releasePointerCapture=i=>n.delete(i),this.#t.hasPointerCapture=i=>n.has(i)}setPointer(e,r,n,i=!1){if(!this.#o){if(!this.#c)return;this.#o={x:e,y:r,pressed:n};let l=this.#s(this.#i);l.position.z=.06,this.#c.add(l),this.#l={mesh:l,sx:e,sy:this.pixelHeight-r}}let s=this.#o;s.x=e,s.y=r,s.pressed=n;let a=this.#l,o=this.pixelHeight-r;a.sx=e,a.sy=o,a.mesh.visible=!0,this.#p?a.mesh.position.set(a.sx-this.pixelWidth/2,a.sy-this.pixelHeight/2,.06):a.mesh.position.set(a.sx,a.sy,.06),a.mesh.material.opacity=n?1:.7,i&&this.#_(e,r,n)}clearPointer(e=!1){e&&this.#o&&(this.#g?this.#b=!0:this.#x()),this.#o=null,this.#l&&(this.#l.mesh.visible=!1)}renderScene(){this.#d||(this.#f?.update(),this.#p?this.#p.getState().advance(performance.now(),!0):this.#r&&this.#r.render(this.#c,this.#a))}clampAlpha(e){let r=this.#r.getContext();r.colorMask(!1,!1,!1,!0),r.clearColor(0,0,0,e),r.clear(r.COLOR_BUFFER_BIT),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0)}initFlat(){let e=!1,r=n=>{let i=this.#t.getBoundingClientRect();return{x:(n.clientX-i.left)/i.width*this.pixelWidth,y:(n.clientY-i.top)/i.height*this.pixelHeight}};this.#t.addEventListener("pointerdown",n=>{e=!0,this.#t.setPointerCapture(n.pointerId);let i=r(n);this.setPointer(i.x,i.y,!0)}),this.#t.addEventListener("pointermove",n=>{let i=r(n);this.setPointer(i.x,i.y,e)}),this.#t.addEventListener("pointerup",n=>{e=!1;let i=r(n);this.setPointer(i.x,i.y,!1)}),this.#t.addEventListener("pointerleave",()=>{e=!1,this.clearPointer()})}renderFlat(){this.renderScene()}dispose(){if(this.#y=!0,this.#f?.destroy(),this.#f=null,this.#h&&(this.#h.unmount(),this.#h=null,this.#p=null),this.#r){let e=this.#r.getContext();this.#r.dispose(),e?.isContextLost?.()||this.#r.forceContextLoss(),this.#r.forceContextLoss=()=>{},this.#r=null}}#_(e,r,n){let i=this.#m;this.#m=n;let s={clientX:e,clientY:r,pointerId:1,pointerType:"mouse",isPrimary:!0};this.#g=!0,n&&!i&&this.#t.dispatchEvent(new PointerEvent("pointerdown",{...s,button:0,buttons:1,bubbles:!0})),this.#t.dispatchEvent(new PointerEvent("pointermove",{...s,buttons:n?1:0,bubbles:!0})),!n&&i&&this.#t.dispatchEvent(new PointerEvent("pointerup",{...s,button:0,buttons:0,bubbles:!0})),this.#g=!1,this.#b&&(this.#b=!1,this.#x())}#x(){let e={pointerId:1,pointerType:"mouse",isPrimary:!0};this.#m&&this.#t.dispatchEvent(new PointerEvent("pointerup",{...e,button:0,buttons:0,bubbles:!0})),this.#t.dispatchEvent(new PointerEvent("pointerleave",{...e,bubbles:!1})),this.#m=!1}};var Md=`attribute vec2 a_pos;
varying vec2 v_uv;
uniform mat4 u_mvp;
void main() {
    v_uv = a_pos + 0.5;
    gl_Position = u_mvp * vec4(a_pos, 0.0, 1.0);
}`,Ed=`precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform float u_alpha;
void main() {
    vec4 c = texture2D(u_tex, v_uv);
    gl_FragColor = vec4(c.rgb, c.a * u_alpha);
}`,Wr=class{#e;#n;#t;#r;#i;#s;#o;constructor(e,r,n){this.#e=e;let i=e.createShader(e.VERTEX_SHADER);e.shaderSource(i,Md),e.compileShader(i);let s=e.createShader(e.FRAGMENT_SHADER);e.shaderSource(s,Ed),e.compileShader(s),this.#n=e.createProgram(),e.attachShader(this.#n,i),e.attachShader(this.#n,s),e.linkProgram(this.#n),e.deleteShader(i),e.deleteShader(s),this.#s=e.getUniformLocation(this.#n,"u_mvp"),this.#o=e.getUniformLocation(this.#n,"u_alpha"),e.useProgram(this.#n),e.uniform1i(e.getUniformLocation(this.#n,"u_tex"),0);let a=e.getAttribLocation(this.#n,"a_pos");this.#t=e.createVertexArray(),e.bindVertexArray(this.#t),this.#r=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.#r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-.5,-.5,.5,-.5,-.5,.5,.5,.5]),e.STATIC_DRAW),e.enableVertexAttribArray(a),e.vertexAttribPointer(a,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),this.#i=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.#i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,r,n,0,e.RGBA,e.UNSIGNED_BYTE,null),e.generateMipmap(e.TEXTURE_2D)}upload(e){let r=this.#e;r.bindTexture(r.TEXTURE_2D,this.#i),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D)}renderEye(e,r,n,i,s,a){let o=this.#e;o.viewport(r,n,i,s),o.enable(o.BLEND),o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA),o.useProgram(this.#n),o.uniformMatrix4fv(this.#s,!1,e),o.uniform1f(this.#o,a),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,this.#i),o.bindVertexArray(this.#t),o.drawArrays(o.TRIANGLE_STRIP,0,4),o.bindVertexArray(null),o.disable(o.BLEND),o.useProgram(null)}dispose(){let e=this.#e;e.deleteProgram(this.#n),e.deleteVertexArray(this.#t),e.deleteBuffer(this.#r),e.deleteTexture(this.#i)}};var Td=`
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
}`,Pd={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}},mi=256,Ra=20,Ca=2,qr=class{#e;#n;#t;#r=new Float32Array(Ra);#i;#s;#o;#l;constructor(e,r,n,i){this.#e=e,this.#o=n,this.#l=i,this.#n=e.createTexture({size:[n,i],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),this.#t=e.createBuffer({size:mi*Ca,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let s=e.createShaderModule({code:Td});this.#i=e.createRenderPipeline({layout:"auto",vertex:{module:s,entryPoint:"vs"},fragment:{module:s,entryPoint:"fs",targets:[{format:r,blend:Pd}]},primitive:{topology:"triangle-strip",cullMode:"none"}});let a=this.#n.createView(),o=e.createSampler({magFilter:"linear",minFilter:"linear"});this.#s=Array.from({length:Ca},(l,h)=>e.createBindGroup({layout:this.#i.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.#t,offset:h*mi,size:Ra*4}},{binding:1,resource:a},{binding:2,resource:o}]}))}upload(e){this.#e.queue.copyExternalImageToTexture({source:e},{texture:this.#n,premultipliedAlpha:!0},[this.#o,this.#l])}renderPass(e,r,n,i,s=0){this.#r.set(r,0),this.#r[16]=i,this.#e.queue.writeBuffer(this.#t,s*mi,this.#r);let a=n.viewport;e.setViewport(a.x,a.y,a.width,a.height,0,1),e.setPipeline(this.#i),e.setBindGroup(0,this.#s[s]),e.draw(4)}dispose(){this.#n.destroy(),this.#t.destroy()}};function La(t,e,r){t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,r),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}function Rd(t,e,r,n){if(!t.READ_FRAMEBUFFER)return{upload(o,l,h){h?.(),La(t,o,e)},dispose(){}};let i=t.createTexture();t.bindTexture(t.TEXTURE_2D,i),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8??t.RGBA,r,n,0,t.RGBA,t.UNSIGNED_BYTE,null);let s=t.createFramebuffer();t.bindFramebuffer(t.READ_FRAMEBUFFER,s),t.framebufferTexture2D(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null);let a=!1;return{upload(o,l,h){(l||!a)&&(h?.(),La(t,i,e),a=!0),t.bindFramebuffer(t.READ_FRAMEBUFFER,s),t.bindTexture(t.TEXTURE_2D,o),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.copyTexSubImage2D(t.TEXTURE_2D,0,0,0,0,0,r,n),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)},dispose(){t.deleteFramebuffer(s),t.deleteTexture(i)}}}function Cd(t,e,r,n){let i=t.createTexture?.({size:n,format:e,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC|GPUTextureUsage.RENDER_ATTACHMENT})??null,s=!1;return{upload(a,o,l,h){if(!i){l?.(),t.queue.copyExternalImageToTexture({source:r},{texture:a,premultipliedAlpha:!0},n);return}if((o||!s)&&(l?.(),t.queue.copyExternalImageToTexture({source:r},{texture:i,premultipliedAlpha:!0},n),s=!0),h){h().copyTextureToTexture({texture:i},{texture:a},n);return}let c=t.createCommandEncoder({label:"XRQuadCopy"});c.copyTextureToTexture({texture:i},{texture:a},n),t.queue.submit([c.finish()])},dispose(){i?.destroy()}}}var Hr=class{#e=null;#n=null;#t=null;#r=null;#i=!1;#s=null;#o=null;#l;#c;#a;#h;#p;#f;#d;#u;#m;#g;#b;#y;#_;constructor(e,{worldWidth:r,worldHeight:n,internalWidth:i,internalHeight:s,canvas:a}){this.#b=r,this.#y=n,this.#m=i,this.#g=s,this.#_=a,this.#l=new e.Matrix4,this.#c=new e.Matrix4,this.#a=new e.Matrix4,this.#h=new e.Vector3,this.#p=new e.Quaternion,this.#f=new e.Vector3(r,n,1),this.#d=new e.Vector3,this.#u=new e.Vector3}get projected(){return!!this.#r}get layer(){return this.#e}get pose(){return this.#s??null}async init(e,r,n,i,s=null){if(this.#i=!1,r)try{return this.#n=r,this.#e=r.createQuadLayer({space:n,viewPixelWidth:this.#m,viewPixelHeight:this.#g,layout:"mono",isStatic:!1,width:this.#b/2,height:this.#y/2,...s&&{colorFormat:s.format,textureUsage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST}}),this.#t=s?Cd(s.device,s.format,this.#_,[this.#m,this.#g]):Rd(i,this.#_,this.#m,this.#g),this.stash(),this.#e}catch{this.#t?.dispose(),this.#t=this.#e=this.#n=null}return this.#r=s?new qr(s.device,s.format,this.#m,this.#g):new Wr(i,this.#m,this.#g),null}stash(){this.#o=null,this.#e&&(this.#e.transform=new XRRigidTransform({x:0,y:-1e3,z:0},{x:0,y:0,z:0,w:1}))}applyPose(e,r,n,i,s,a,o){let l=new XRRigidTransform({x:e,y:r,z:n},{x:i,y:s,z:a,w:o});this.#s=l,this.#o=l}hitTest(e,r,n=null){if(!this.#s)return null;let i=this.#s.position,s=this.#s.orientation;if(this.#p.set(s.x,s.y,s.z,s.w).invert(),this.#d.copy(e).sub(this.#h.set(i.x,i.y,i.z)).applyQuaternion(this.#p),this.#u.copy(r).applyQuaternion(this.#p),Math.abs(this.#u.z)<1e-6)return null;let a=-this.#d.z/this.#u.z;if(a<0)return null;let o=this.#d.x+this.#u.x*a,l=this.#d.y+this.#u.y*a;return Math.abs(o)>this.#b*.5||Math.abs(l)>this.#y*.5?null:(n?.copy(e).addScaledVector(r,a),{u:o/this.#b+.5,v:.5-l/this.#y,distance:a})}upload(e,{redraw:r=!0,render:n=null,getEncoder:i=null}={}){if(!this.#e)return(r||!this.#i)&&(n?.(),this.#r?.upload(this.#_),this.#i=!0),this.#o=null,!0;this.#o&&(this.#e.transform=this.#o,this.#o=null);let s=null;try{s=this.#n.getSubImage(this.#e,e)?.colorTexture??null}catch{return!1}return s?(this.#t.upload(s,r,n,i),!0):!1}renderEye(e,r,n,i,s,a,o,l){!this.#r||!l||!this.#s||this.#r.renderEye(this.#x(r,r.projectionMatrix),n,i,s,a,o)}renderPass(e,r,n,i,s,a,o){!this.#r||!o||!this.#s||this.#r.renderPass(e,this.#x(r,n),i,a,s)}dispose(){try{this.#e?.destroy?.()}catch{}this.#t?.dispose(),this.#r?.dispose(),this.#t=this.#r=this.#e=this.#n=null,this.#i=!1}#x(e,r){let n=this.#s.position,i=this.#s.orientation;return this.#h.set(n.x,n.y,n.z),this.#p.set(i.x,i.y,i.z,i.w),this.#l.compose(this.#h,this.#p,this.#f),this.#a.fromArray(e.transform.inverse.matrix),this.#c.multiplyMatrices(this.#a,this.#l),this.#a.fromArray(r),this.#c.premultiply(this.#a).elements}};function Yr(t,e,r){let n=Math.sqrt(t*t+e*e+r*r)||1,i=Math.atan2(t/n,r/n)+Math.PI,s=Math.asin(e/n),a=i/2,o=s/2,l=Math.cos(a),h=Math.sin(a),c=Math.cos(o),p=Math.sin(o);return{qx:l*p,qy:h*c,qz:-h*p,qw:l*c}}function yi(t,e,r,n){let i=e.transform.position,s=e.transform.orientation,a=Math.atan2(2*(s.w*s.y+s.x*s.z),1-2*(s.y*s.y+s.z*s.z)),o=i.x-Math.sin(a)*r,l=i.y+n,h=i.z-Math.cos(a)*r,{qx:c,qy:p,qz:d,qw:u}=Yr(o-i.x,l-i.y,h-i.z);t.applyPose(o,l,h,c,p,d,u)}var gi=class{#e;#n;#t;#r;#i;#s;#o;constructor(e,r,n){let{qx:i,qy:s,qz:a,qw:o}=Yr(0,n,-r);this.#e=new e.Vector3(0,n,-r),this.#n=new e.Quaternion(i,s,a,o),this.#t=this.#e.clone(),this.#r=this.#n.clone(),this.#i=new e.Vector3,this.#s=new e.Quaternion,this.#o=new e.Vector3(0,1,0)}reset(){this.#t.copy(this.#e),this.#r.copy(this.#n)}remember(e,{position:r,orientation:n}){let i=this.#l(e).invert();this.#t.set(r.x,r.y,r.z).sub(this.#i).applyQuaternion(i),this.#r.set(n.x,n.y,n.z,n.w).premultiply(i)}place(e){let r=this.#l(e),n=this.#t.clone().applyQuaternion(r).add(this.#i),i=this.#r.clone().premultiply(r);return{x:n.x,y:n.y,z:n.z,qx:i.x,qy:i.y,qz:i.z,qw:i.w}}#l(e){let r=e.transform.position,n=e.transform.orientation,i=Math.atan2(2*(n.x*n.z+n.w*n.y),1-2*(n.x*n.x+n.y*n.y));return this.#i.set(r.x,r.y,r.z),this.#s.setFromAxisAngle(this.#o,i)}},Te=class{#e;#n;#t=!1;#r=!1;#i;#s=null;#o=null;#l=!1;#c=null;#a=!1;#h=!1;#p=!1;#f=!0;#d="";#u=1;#m=null;#g;#b;#y;alpha=1;onDragTick=null;onDragEnd=null;constructor(e,r){this.#i=new gi(e,r.quadZ??.5,r.quadY??-.5),this.#g=new e.Vector3,this.#b=new e.Vector3,this.#y=new e.Quaternion,this.#e=new Vr(e,r),this.#n=new Hr(e,{worldWidth:r.worldWidth,worldHeight:r.worldHeight,internalWidth:this.#e.internalWidth,internalHeight:this.#e.internalHeight,canvas:this.#e.canvas})}get canvas(){return this.#e.canvas}get scene(){return this.#e.scene}get pixelWidth(){return this.#e.pixelWidth}get pixelHeight(){return this.#e.pixelHeight}async mountReact(e){let r=await this.#e.mountReact(e,()=>this.markDirty());return this.#f=!0,r}get projected(){return this.#n.projected}get layer(){return this.#n.layer}get pose(){return this.#n.pose}hitTest(e,r,n=null){let i=this.#n.hitTest(e,r,n);return i?{x:i.u*this.pixelWidth,y:i.v*this.pixelHeight,distance:i.distance}:null}get visible(){return this.#t}get placing(){return this.#r}get session(){return this.#s}get interacting(){return this.#t&&(this.#h||this.#l||this.#p||!!this.#o)}get dragging(){return this.#l}set dragging(e){this.#l=e}get panelDragging(){return this.#p}set panelDragging(e){this.#p=e,e||this.onDragEnd?.()}setPointer(e,r,n){let i=this.#m;(!i||n!==i.pressed||Math.abs(e-i.x)>.25||Math.abs(r-i.y)>.25)&&(this.#f=!0),this.#m={x:e,y:r,pressed:n},this.#e.setPointer(e,r,n,!!this.#s)}clearPointer(){this.#m&&(this.#m=null,this.#f=!0),this.#e.clearPointer(!!this.#s)}markDirty(){this.#f=!0}setStateKey(e){e!==this.#d&&(this.#d=e,this.#f=!0)}initFlat(){this.#t=!0,this.#e.initFlat()}renderFlat(){this.#t&&this.#e.renderFlat()}async init(e,r,n,i,s=null){return this.#s=e,this.#f=!0,this.#e.patchCanvasForXR(),this.#e.linear=!!s,this.#n.init(e,r,n,i,s)}show(){this.#r=!0,this.#f=!0}recenter(){this.#i.reset(),this.#t&&this.show()}hide(){this.#e.clearPointer(!!this.#s),this.#l=!1,this.#c=null,this.#o=null,this.#p=!1,this.onDragEnd?.(),this.#t=this.#r=!1,this.#n.stash()}applyPose(e,r,n,i,s,a,o){this.#n.applyPose(e,r,n,i,s,a,o)}updatePosition(e){if(!this.#r||!e)return;this.#r=!1,this.#t=!0;let{x:r,y:n,z:i,qx:s,qy:a,qz:o,qw:l}=this.#i.place(e);this.applyPose(r,n,i,s,a,o,l)}drawContent(e,r=null){if(!this.#t||this.#e.reactPending)return;let n=this.#f||this.alpha!==this.#u,i=()=>{this.#f=!1,this.#u=this.alpha,this.#e.renderScene(),this.alpha<1&&!this.#n.projected&&this.#e.clampAlpha(this.alpha)};this.#n.upload(e,{redraw:n,render:i,getEncoder:r})}renderEye(e,r,n,i,s,a){this.#n.renderEye(e,r,n,i,s,a,this.alpha,this.#t)}renderPass(e,r,n,i,s){this.#n.renderPass(e,r,n,i,s,this.alpha,this.#t)}handleInput(e,r,n,i=null){if(!this.#s)return!1;let s=!1,a=!1,o=null,l=null;for(let[c,p]of[["left",e],["right",r]]){if(p?.menuPressed&&(s=!0),!p?.active||!this.#t||!p.rayTransform||p.held)continue;let d=i?i[c]:this.#_(p);if(d){let u={hand:p,hit:d,side:c,trigger:!!p.triggerPressed};c==="left"?o=u:l=u}}let h=!!(o||l);if(this.#p){if(this.#n.pose&&n?.transform&&this.onDragTick){let c=this.onDragTick(e,r,n,this.#c,this.#n.pose);c?(this.applyPose(c.x,c.y,c.z,c.qx,c.qy,c.qz,c.qw),this.#i.remember(n,this.#n.pose)):(this.#p=!1,this.onDragEnd?.())}}else{let c=null;if(this.#o){let p=this.#o==="left"?o:l,d=this.#o==="left"?e:r,u=!!d?.triggerPressed;c=p||(u?{hand:d,hit:null,side:this.#o,trigger:u}:null),u||(this.#o=null)}if(!c){let p=this.#c;c=p==="left"?o||l:p==="right"?l||o:o||l}if(c){if(this.#c=c.side??this.#c,c.hit){let p=this.#e.ptrPressed;this.setPointer(c.hit.x,c.hit.y,c.trigger),c.trigger&&!p&&!this.#o&&(this.#o=this.#c)}else this.#e.pointer?this.setPointer(this.#e.pointer.x,this.#e.pointer.y,c.trigger):this.clearPointer();c.hand?.isTransientPointer&&(a=!0)}else this.clearPointer(),this.#c=null;this.#h=!!(o||l)}return s&&!this.#a&&(this.#t||this.#r?h||this.hide():this.show()),this.#a=s,a}dispose(){this.#t=!1,this.#s=null,this.#e.dispose(),this.#n.dispose()}#_(e){let r=e.rayTransform.position,n=e.rayTransform.orientation;return this.#g.set(r.x,r.y,r.z),this.#b.set(0,0,-1).applyQuaternion(this.#y.set(n.x,n.y,n.z,n.w)),this.hitTest(this.#g,this.#b)}};import{signal as yt}from"@preact/signals-core";import{Container as he,Fullscreen as Ld,Svg as ka,Text as xi}from"@react-three/uikit";import{Fragment as Fd,jsx as te,jsxs as vt}from"react/jsx-runtime";var pe=9684710,je=1122603,kd=2636615,Aa={backgroundColor:1849416},Yt=680,bt=320,vi=26,Oa=52,wi=14,$t=26,bi=40,_i=22,xt=16,Na=28,Ia=42+Na+14,Ad=(bt-wi*2)/we.length,Od=.02,Id=30,$r=(...t)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${t.map(e=>`<path d="${e}" fill="#93c6e6"/>`).join("")}</svg>`),Zr={bounds:$r("M3 3h18v18H3zm2 2v14h14V5zm7 2a2 2 0 1 0 0 4 2 2 0 1 0 0-4zm-3.5 10c0-2 1.6-4 3.5-4s3.5 2 3.5 4z"),rays:$r("M0 11h24v2H0z","M17 6h2v12h-2z","M13.545 8.959 21.041 16.455 22.455 15.041 14.959 7.545z","M14.959 16.455 22.455 8.959 21.041 7.545 13.545 15.041z"),speed:$r("M10 7.5v9l6-4.5z","M11 4.07V2.05c-2.01.2-3.84 1-5.32 2.21L7.1 5.69c1.11-.86 2.44-1.44 3.9-1.62zM5.69 7.1 4.26 5.68C3.05 7.16 2.25 8.99 2.05 11h2.02c.18-1.46.76-2.79 1.62-3.9zM4.07 13H2.05c.2 2.01 1 3.84 2.21 5.32l1.43-1.43c-.86-1.1-1.44-2.43-1.62-3.89zm1.61 6.74C7.16 20.95 9 21.75 11 21.95v-2.02c-1.46-.18-2.79-.76-3.9-1.62l-1.42 1.43zM22 12c0 5.16-3.92 9.42-8.95 9.95v-2.02C16.97 19.41 20 16.05 20 12s-3.03-7.41-6.95-7.93V2.05C18.08 2.58 22 6.84 22 12z"),close:$r("M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z")},Nd=[{key:"boundary",label:"SHOW BOUNDARIES",icon:Zr.bounds,toggle:"onBoundaryToggle"},{key:"rays",label:"SHOW POINTER RAYS",icon:Zr.rays,toggle:"onRaysToggle"}],Si=t=>t===1?"NORMAL":`${t.toFixed(2)}X`,jr=class{#e;#n=null;#t;#r;#i;#s;#o;#l;#c;onSpeedSelect=null;onBoundaryToggle=null;onRaysToggle=null;onClose=null;constructor(e,r={}){this.#t=Nd.filter(n=>r[n.key]),this.#r=vi+Oa*this.#t.length+Ia,this.#e=new Te(e,{pixelWidth:bt,pixelHeight:this.#r,worldWidth:bt/Yt,worldHeight:this.#r/Yt,react:!0,cursorFactory:n=>{let i=new n.Mesh(new n.CircleGeometry(5,32),new n.MeshBasicMaterial({color:pe,transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1}));return i.renderOrder=999,i}}),this.#e.alpha=.9,this.#i=new e.Quaternion().setFromAxisAngle(new e.Vector3(0,1,0),e.MathUtils.degToRad(-Id)),this.#s=new e.Quaternion,this.#o=new e.Quaternion,this.#l=new e.Vector3,this.#c=new e.Vector3,this.#a().catch(n=>{})}get quad(){return this.#e}placeBeside(e){let r=e.pose;if(!r)return;let{position:n,orientation:i}=r,s=this.#s.set(i.x,i.y,i.z,i.w),a=this.#o.copy(s).multiply(this.#i),o=this.#l.set(e.pixelWidth/Yt/2+Od,(e.pixelHeight-this.#r)/Yt/2,0).applyQuaternion(s),l=this.#c.set(bt/Yt/2,0,0).applyQuaternion(a).add(o);this.#e.applyPose(n.x+l.x,n.y+l.y,n.z+l.z,a.x,a.y,a.z,a.w)}update(e){let r=this.#n;r&&(this.#t.forEach((n,i)=>{let s=!!e[n.key];r.switches[i].knobL.value=s?bi-xt-3:3,r.switches[i].trackC.value=s?pe:kd,r.switches[i].knobC.value=s?je:pe}),r.speedD.value=e.slowMo?"flex":"none",we.forEach((n,i)=>{let s=n===e.speed;r.speeds[i].onD.value=s?"flex":"none",r.speeds[i].c.value=s?je:pe}),this.#e.setStateKey(`${e.speed}|${!!e.slowMo}|${!!e.boundary}|${!!e.rays}`))}dispose(){this.#e.dispose()}async#a(){let e=this.#n={switches:this.#t.map(()=>({knobL:yt(bi-xt-3),trackC:yt(pe),knobC:yt(je)})),speedD:yt("flex"),speeds:we.map(s=>({onD:yt(s===1?"flex":"none"),c:yt(s===1?je:pe)}))},r=()=>te(he,{positionType:"absolute",positionLeft:0,positionTop:0,width:bt,height:.5,backgroundColor:pe,backgroundOpacity:.3,pointerEvents:"none"}),n=({icon:s,children:a})=>vt(Fd,{children:[te(ka,{src:s,width:20,height:20,pointerEvents:"none"}),te(xi,{fontSize:12,fontWeight:"bold",color:pe,flexGrow:1,marginLeft:12,pointerEvents:"none",children:a})]}),i=vt(Ld,{flexDirection:"column",children:[vt(he,{flexDirection:"column",backgroundColor:je,children:[te(he,{height:vi,flexShrink:0,paddingLeft:12,alignItems:"center",backgroundColor:pe,backgroundOpacity:.85,children:te(xi,{fontSize:11,fontWeight:"bold",color:je,children:"SETTINGS"})}),this.#t.map((s,a)=>vt(he,{height:Oa,flexShrink:0,paddingX:wi,flexDirection:"row",alignItems:"center",hover:Aa,onClick:()=>this[s.toggle]?.(),children:[a>0&&te(r,{}),te(n,{icon:s.icon,children:s.label}),te(he,{width:bi,height:_i,borderRadius:_i/2,backgroundColor:e.switches[a].trackC,pointerEvents:"none",children:te(he,{positionType:"absolute",positionLeft:e.switches[a].knobL,positionTop:(_i-xt)/2,width:xt,height:xt,borderRadius:xt/2,backgroundColor:e.switches[a].knobC})})]},s.key)),vt(he,{height:Ia,flexShrink:0,paddingX:wi,paddingTop:12,flexDirection:"column",gap:10,display:e.speedD,children:[this.#t.length>0&&te(r,{}),te(he,{height:20,flexDirection:"row",alignItems:"center",children:te(n,{icon:Zr.speed,children:"PLAYBACK SPEED"})}),te(he,{height:Na,flexDirection:"row",borderWidth:1,borderColor:pe,borderOpacity:.6,children:we.map((s,a)=>vt(he,{width:Ad,height:"100%",alignItems:"center",justifyContent:"center",hover:Aa,onClick:()=>this.onSpeedSelect?.(s),children:[te(he,{positionType:"absolute",positionLeft:0,positionTop:0,width:"100%",height:"100%",backgroundColor:pe,backgroundOpacity:.85,display:e.speeds[a].onD,pointerEvents:"none"}),a>0&&te(he,{positionType:"absolute",positionLeft:0,positionTop:0,width:.5,height:"100%",backgroundColor:pe,backgroundOpacity:.3,pointerEvents:"none"}),te(xi,{fontSize:11,fontWeight:"bold",color:e.speeds[a].c,pointerEvents:"none",children:Si(s)})]},s))})]})]}),te(he,{positionType:"absolute",positionLeft:bt-$t-4,positionTop:(vi-$t)/2,width:$t,height:$t,borderRadius:$t/2,backgroundColor:je,backgroundOpacity:.8,borderWidth:1,borderColor:pe,borderOpacity:.3,hover:{borderOpacity:.7},alignItems:"center",justifyContent:"center",zIndexOffset:10,onClick:()=>this.onClose?.(),children:te(ka,{src:Zr.close,width:12,height:12,pointerEvents:"none"})})]});await this.#e.mountReact(i)}};import{Fragment as Ja,jsx as E,jsxs as ne}from"react/jsx-runtime";var Mi=(t,e,r)=>Math.min(Math.max(t,e),r),Bd=t=>t<=0?0:t>=1?1:t,Qe=9684710,en=1122603,Gd=661021,Ud=2636615,Xd=4086636,Vd=1849416;function tn(t,e){if(typeof t=="number"&&Number.isFinite(t)){let r=t&16777215;return{num:r,hex:`#${r.toString(16).padStart(6,"0")}`}}if(typeof t=="string"){let r=t.trim().replace(/^#/,"");if(r.length===3&&(r=r[0]+r[0]+r[1]+r[1]+r[2]+r[2]),/^[0-9a-fA-F]{6}$/.test(r))return{num:Number.parseInt(r,16),hex:`#${r.toLowerCase()}`}}return tn(e,0)}function Kr(t,e,r){let n=t>>16&255,i=t>>8&255,s=t&255,a=e>>16&255,o=e>>8&255,l=e&255;return Math.round(n+(a-n)*r)<<16|Math.round(i+(o-i)*r)<<8|Math.round(s+(l-s)*r)}function Wd({backgroundColor:t=en,borderColor:e=Qe,tint:r=Qe}={}){let n=tn(t,en),i=tn(e,Qe),s=tn(r,Qe),a=n.num===en&&s.num===Qe,o=(.299*(n.num>>16&255)+.587*(n.num>>8&255)+.114*(n.num&255))/255,l=a?Gd:Kr(n.num,0,o<.5?.38:.08),h=a?Vd:Kr(n.num,s.num,.14),c=a?Ud:Kr(n.num,s.num,.2),p=a?Xd:Kr(n.num,s.num,.35);return{bg:n.num,bgHex:n.hex,border:i.num,tint:s.num,tintHex:s.hex,pnl:l,pnlHex:`#${l.toString(16).padStart(6,"0")}`,hovBg:{backgroundColor:h},slate:c,preview:p}}var q=680,Pi=248,ve=34,Ae=48,jt=ve+Ae,el=Ae,Zt=26,qd=Pi+el,Fa=32,ie=88,ke=60,Hd=Pi-ke,Ue=(q-ie)/7,Pe=Math.round(q/3),tl=12,Q=34,ue=ie+tl,wt=q-ie-tl*2,Yd=jt+50,Ri=wt-Q,Xe=24,Qr=18,rl=ue+Xe,nl=Ri-Xe*2,Da={phase:"off",start:0,end:1,gap:0},_t=48,za=t=>{let e=t?_t:0;return{strip:t,mainY:jt+e,trkY:Yd+e,btnY:Hd+e,bodyH:Pi+e,panelH:qd+e}},Ke=24,rn=q/7,Ei="-",Ba=18,Ga=4,Ua=3,Xa=.85,Va=20,Wa=20,qa=12,Ha=.55,$d=t=>Math.min(1,t/rn),Jr=(t,e,r)=>Math.max(r,Math.round(t*e)),Kt=(t,e)=>e?rl+nl*t:ue+Ri*t,Ti=(t,e)=>Bd((t-(e?rl:ue))/(e?nl:Ri)),Ya=t=>Kt(t,!0)-Xe,$a=t=>Kt(t,!0)+Q,K=(t,e)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${t}" fill="${e}"/></svg>`),Zd=(t,e)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${wt*2}" height="${Q*2}" viewBox="0 0 ${wt} ${Q}"><defs><pattern id="h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.5" height="6" fill="${t}" fill-opacity="0.2"/></pattern></defs><rect width="100%" height="100%" fill="${e}"/><rect width="100%" height="100%" fill="url(#h)"/></svg>`),Za="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z",ja="M8.76 21.6 7.221 20.1177 8.949 18.4235H8.76c-2.106 0-3.8925-.7191-5.3595-2.1573C1.9335 14.8279 1.2 13.0765 1.2 11.0118s.7335-3.81621 2.2005-5.25444C4.8675 4.31912 6.654 3.60001 8.76 3.60001h6.48c2.106 0 3.8925.71911 5.3595 2.15735C22.0665 7.19559 22.8 8.94707 22.8 11.0118s-.7335 3.8161-2.2005 5.2544c-1.467 1.4382-3.2535 2.1573-5.3595 2.1573v-2.1176c1.494 0 2.7675-.5162 3.8205-1.5485 1.053-1.0324 1.5795-2.2809 1.5795-3.7456s-.5265-2.71326-1.5795-3.74562c-1.053-1.03235-2.3265-1.54853-3.8205-1.54853H8.76c-1.494 0-2.7675.51618-3.8205 1.54853C3.8865 8.29854 3.36 9.54707 3.36 11.0118s.5265 2.722 1.5795 3.772c1.053 1.05 2.3265 1.628 3.8205 1.7339h.432l-1.944-1.9059 1.512-1.4824 4.32 4.2353L8.76 21.6Z",jd=(t,e)=>({play:K("M8 5v14l11-7z",t),pause:K("M6 4h4v16H6zm8 0h4v16h-4z",t),spin:K("M12 2a10 10 0 1 1-10 10h3a7 7 0 1 0 7-7z",t),bulb:K("M9 21c0 .5.4 1 1 1h4c.6 0 1-.5 1-1v-1H9zm3-19C8.1 2 5 5.1 5 9c0 2.4 1.2 4.5 3 5.7V17c0 .5.4 1 1 1h6c.6 0 1-.5 1-1v-2.3c1.8-1.3 3-3.4 3-5.7 0-3.9-3.1-7-7-7z",t),mute:K("M7 9v6h4l5 5V4l-5 5H7z",t),vol:K("M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.8-1-3.3-2.5-4v8c1.5-.7 2.5-2.2 2.5-4zM14 3.2v2.1c2.9.9 5 3.5 5 6.7s-2.1 5.8-5 6.7v2.1c4-.9 7-4.5 7-8.8s-3-7.9-7-8.8z",t),loop:K(ja,t),loopOn:K(ja,e),settings:K(Za,t),settingsOn:K(Za,e),reset:K("M12 5V1L7 6l5 5V7c3.3 0 6 2.7 6 6s-2.7 6-6 6-6-2.7-6-6H4c0 4.4 3.6 8 8 8s8-3.6 8-8-3.6-8-8-8z",t),exit:K("M17 7l-1.4 1.4L18.2 11H8v2h10.2l-2.6 2.6L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z",t),grip:K("M15.5 15.4V8.6L18.9 12l-3.4 3.4zM8.5 8.6v6.8L5.1 12l3.4-3.4z",t),close:K("M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z",t),scale:K("M21 11V3h-8l3.29 3.29-10 10L3 13v8h8l-3.29-3.29 10-10z",t),lock:K("M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z",t),unlk:K("M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10z",t),fork:K("M14 4l2.29 2.29-2.88 2.88 1.42 1.42 2.88-2.88L20 10V4h-6zm-4 0H4v6l2.29-2.29 4.71 4.7V20h2v-8.41l-5.29-5.3L10 4z",t),arrL:K("M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20v-2z",t),arrR:K("M12 4l-1.4 1.4L16.2 11H4v2h12.2l-5.6 5.6L12 20l8-8z",t)}),Ka=.9,Kd=-.55,Qa=.866,St=class{_quad;_sig=null;#e;#n=null;#t=Da;#r=null;#i=null;#s;#o;#l;#c;#a=new Array(Ke).fill(null);#h=0;onPlayPause=null;onSeek=null;onPresetCycle=null;onExit=null;onClose=null;onSceneNav=null;onSceneSelect=null;onSceneAction=null;onMuteToggle=null;onScaleLockToggle=null;onLockToggle=null;onReset=null;onAbLoopToggle=null;onAbLoopSet=null;onSettingsToggle=null;constructor(e,{strip:r=!1,backgroundColor:n=en,borderColor:i=Qe,tint:s=Qe}={}){let a=Wd({backgroundColor:n,borderColor:i,tint:s});this.#c=a;let{panelH:o}=za(r);this._quad=new Te(e,{react:!0,pixelWidth:q,pixelHeight:o,worldWidth:1,worldHeight:o/q,quadZ:Ka,quadY:Kd,cursorFactory:l=>{let h=new l.Mesh(new l.CircleGeometry(5,32),new l.MeshBasicMaterial({color:a.tint,transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1}));return h.renderOrder=999,h}}),this.#e=e,this.#l=za(r),this.#s=new e.Vector3,this.#o=new e.Quaternion,this._quad.alpha=.9,this._quad.onDragTick=(l,h,c,p,d)=>this.#p(l,h,c,p,d),this._quad.onDragEnd=()=>{this.#n=null,this._quad.alpha=.9},this.#g().catch(l=>{})}get quad(){return this._quad}render(e){let r=this._sig;if(!this._quad.visible||!r)return;let n=r.loadingD.value==="flex",i=n?20:r.spinFast.value?14:6;if(r.spinD.value==="flex"||n){r.spinR.value-=e*i;let s=performance.now();s-this.#h>=66&&(this.#h=s,this._quad.markDirty())}}_createBaseSignals(){return{loadingD:A("none"),contentD:A("flex"),playD:A("flex"),pauseD:A("none"),spinD:A("none"),spinR:A(0),spinFast:A(!1)}}_updatePlayback(e,{loading:r,playing:n,spinning:i,buffering:s,progress:a}){e.loadingD.value=r?"flex":"none",e.contentD.value=r?"none":"flex",e.playD.value=!i&&!n?"flex":"none",e.pauseD.value=!i&&n?"flex":"none",e.spinD.value=i?"flex":"none",e.spinFast.value=i&&!s,this._quad.dragging||this._setProgress(a)}_seekFromEvent(e){this._seekTo(e.point.x+this._quad.pixelWidth/2)}#p(e,r,n,i,s){let a=this.#e,o=this.#n,l=o?.side??i??"right",h=l==="left"?e:r;if(!h?.triggerPressed)return this.#n=null,null;let c=h.rayTransform?.orientation;if(!c){let x=s.position,S=s.orientation;return{x:x.x,y:x.y,z:x.z,qx:S.x,qy:S.y,qz:S.z,qw:S.w}}let p=this.#s.set(0,0,-1).applyQuaternion(this.#o.set(c.x,c.y,c.z,c.w));if(!o){let x=n.transform.position,S=new a.Vector3(x.x,x.y,x.z),C=s.position,L=new a.Vector3(C.x,C.y,C.z).sub(S);this.#n={side:l,R:L.length()||Ka,oQ:new a.Quaternion().setFromUnitVectors(p.clone(),L.normalize()),eye:S};let N=s.orientation;return{x:C.x,y:C.y,z:C.z,qx:N.x,qy:N.y,qz:N.z,qw:N.w}}if(p.applyQuaternion(o.oQ),Math.abs(p.y)>Qa){p.y=Math.sign(p.y)*Qa;let x=Math.sqrt(p.x*p.x+p.z*p.z)||1e-6,S=Math.sqrt(1-p.y*p.y)/x;p.x*=S,p.z*=S}let d=o.eye,u=o.R,g=d.x+p.x*u,f=d.y+p.y*u,m=d.z+p.z*u,{qx:y,qy:v,qz:_,qw:b}=Yr(p.x,p.y,p.z);return{x:g,y:f,z:m,qx:y,qy:v,qz:_,qw:b}}update({loading:e=!1,playing:r=!1,spinning:n=!1,buffering:i=!1,progress:s=0,timeText:a="0:00 / 0:00",presetName:o=null,muted:l=!1,locked:h=!1,scaleLocked:c=!0,abLoop:p=Da,speed:d=1,settingsOpen:u=!1,sceneText:g=null,sceneLabel:f=null,bannerText:m=null,scenario:y=null}){let v=this._sig;if(!v)return;p.phase!=="active"&&(this.#i=null),p.phase!=="setB"&&(this.#r=null);let _=this.#i;if(this.#t=_?{...p,start:_.start,end:_.end}:p,this._updatePlayback(v,{loading:e,playing:r,spinning:n,buffering:i,progress:s}),this.#u(v),v.playTextD.value=n?"none":"flex",v.playLbl.value=r?"PAUSE":"PLAY",v.timeT.value=a,o!=null&&(v.presetT.value=o),v.icA.value=l?"none":"flex",v.icB.value=l?"flex":"none",v.muteLbl.value=l?"UNMUTE":"MUTE",v.sclLkLbl.value=c?"UNLOCK SCALE":"LOCK SCALE",v.lockA.value=h?"none":"flex",v.lockB.value=h?"flex":"none",v.lockLbl.value=h?"UNLOCK SCENE":"LOCK SCENE",v.spdTagD.value=d===1?"none":"flex",v.spdTagT.value=Si(d),v.settingsOnD.value=u?"flex":"none",v.settingsOffD.value=u?"none":"flex",v.settingsTxtC.value=u?this.#c.bg:this.#c.tint,f!=null){let b=String(f);v.sceneSub.value=b.length>Fa?`${b.slice(0,Fa-2)}...`:b}m!=null&&(v.bannerT.value=m),this.#f(y,g,e?0:s),this._quad.setStateKey(`${e}|${r}|${n}|${i}|${a}|${o}|${l}|${h}|${c}|${d}|${u}|${this.#t.phase}|${this.#t.start.toFixed(3)}|${this.#t.end.toFixed(3)}|${g}|${f}|${m}|${y?.chips?.length??0}|${y?.prompt?.order??""}`)}#f(e,r,n){let i=this._sig,s=e?.chips??[],a=s.filter(u=>!u.isFork);if(a.length){let u=Math.max(1,a.findIndex(g=>g.isActive)+1);i.sceneT.value=`${u}/${a.length}`}else r!=null&&(i.sceneT.value=r);if(!i.slots)return;let o=Math.max(0,s.findIndex(u=>u.isActive)),l=Math.min(s.length,Ke),h=l?q/l:rn,c=s.length<=Ke?0:Math.min(Math.max(0,o-(Ke>>1)),s.length-Ke),p=$d(h),d=Jr(Ba,p,10);for(let u=0;u<Ke;u++){let g=s[c+u]??null,f=i.slots[u],m=!!g&&(g.order!==void 0||g.forkFrom!==void 0);f.d.value=u<l?"flex":"none",f.sepD.value=u>0&&u<l?"flex":"none",f.x.value=u*h,f.w.value=h,f.lbl.value=g?.isFork?Ei:g?.label??Ei,f.lblD.value=g?.isFork?"none":"flex",f.lblFs.value=Jr(Va,p,10),f.icD.value=g?.isFork?"flex":"none",f.icS.value=Jr(Wa,p,10),f.badge.value=g?.branchNumber?String(g.branchNumber):"",f.badgeD.value=g?.branchNumber?"flex":"none",f.badgeS.value=d,f.badgeFs.value=Jr(qa,p,8),f.badgeX.value=(u+1)*h-d-Ga;let y=!g?.isFork&&!!g?.isActive;f.progD.value=y?"flex":"none",f.progW.value=y?h*n:0,f.lblOpa.value=m&&!g?.isActive?Ha:1,f.lblFw.value=g?.isActive?"bold":"normal",f.opa.value=m?1:.35,this.#a[u]=g}}#d(){let{phase:e,start:r,end:n,gap:i}=this.#t,s=this.#r==null?null:Mi(this.#r,r+i,1);return{a:e==="off"?null:r,b:e==="active"?n:s}}#u(e){let{phase:r,start:n}=this.#t,i=r!=="off",{b:s}=this.#d(),a=Ya(n),o=$a(s??1);e.abOnD.value=i?"flex":"none",e.abOffD.value=i?"none":"flex",e.abTxtC.value=i?this.#c.bg:this.#c.tint,e.abLbl.value=r==="setB"?"A/B LOOP (2/2)":"A/B LOOP",e.abAL.value=a,e.abBL.value=o,e.abBD.value=s==null?"none":"flex",e.abMarkerPE.value=r==="active"?"auto":"none",e.abPreW.value=a-ue,e.abHoverD.value=this.#r==null?"none":"flex",e.abHoverL.value=a+Xe,e.abHoverW.value=Math.max(0,o-a-Xe)}#m(e){let{a:r,b:n}=this.#d(),i=e+(Q-Qr)/2,s=a=>i<a+Xe&&a<i+Qr;return r!=null&&s(Ya(r))||n!=null&&s($a(n))}_seekTo(e){let{phase:r,start:n,end:i}=this.#t,s=Mi(Ti(e-Q/2,r!=="off"),n,i);this._setProgress(s),this.onSeek?.(s)}_setProgress(e){let r=this._sig;if(!r)return;let{phase:n,start:i,end:s}=this.#t,a=n!=="off",o=Kt(Mi(e,i,s),a),l=Kt(i,a);r.thumbL.value=o,r.fillL.value=l,r.fillW.value=Math.max(0,o+Q-l),r.thumbIconD.value=this.#m(o)?"none":"flex"}async#g(){let{strip:e,mainY:r,trkY:n,btnY:i,bodyH:s,panelH:a}=this.#l,o=this.#c,l=jd(o.tintHex,o.bgHex),h=Zd(o.tintHex,o.pnlHex),c=this._sig={...this._createBaseSignals(),playTextD:A("flex"),playLbl:A("PAUSE"),fillL:A(ue),fillW:A(Q),thumbL:A(ue),thumbS:A(1),thumbIconD:A("flex"),timeT:A("0:00 / 0:00"),sceneT:A("1/5"),sceneSub:A("SCENE"),icA:A("flex"),icB:A("none"),muteLbl:A("MUTE"),sclLkLbl:A("LOCK SCALE"),lockA:A("flex"),lockB:A("none"),lockLbl:A("LOCK SCENE"),abLbl:A("A/B LOOP"),abOnD:A("none"),abOffD:A("flex"),abTxtC:A(o.tint),abAL:A(ue),abBD:A("none"),abBL:A(ue),abMarkerPE:A("none"),abPreW:A(0),abHoverD:A("none"),abHoverL:A(ue),abHoverW:A(0),presetT:A("OFF"),bannerT:A(""),spdTagD:A("none"),spdTagT:A(""),settingsOnD:A("none"),settingsOffD:A("flex"),settingsTxtC:A(o.tint),...e&&{slots:Array.from({length:Ke},(w,P)=>({d:A("none"),sepD:A("none"),x:A(P*rn),w:A(rn),lbl:A(Ei),lblD:A("flex"),lblFs:A(Va),lblFw:A("normal"),lblOpa:A(Ha),icD:A("none"),icS:A(Wa),badge:A(""),badgeD:A("none"),badgeS:A(Ba),badgeFs:A(qa),badgeX:A(0),progD:A("none"),progW:A(0),opa:A(.35)}))}},p=({x:w,y:P,w:R,h:z,z:W=0})=>E(X,{positionType:"absolute",positionLeft:w,positionTop:P,width:R,height:z,backgroundColor:o.border,backgroundOpacity:.3,zIndexOffset:W,pointerEvents:"none"}),d=({slot:w,index:P})=>ne(Ja,{children:[E(X,{positionType:"absolute",positionLeft:w.x,positionTop:0,width:w.w,height:_t,backgroundColor:o.bg,hover:o.hovBg,display:w.d,onClick:()=>{let R=this.#a[P];R?.forkFrom!==void 0?this.onSceneAction?.(R.forkFrom):R?.order!==void 0&&this.onSceneSelect?.(R.order)}}),ne(X,{positionType:"absolute",positionLeft:w.x,positionTop:0,width:w.w,height:_t,alignItems:"center",justifyContent:"center",gap:4,pointerEvents:"none",display:w.d,opacity:w.opa,zIndexOffset:2,children:[E(re,{fontSize:w.lblFs,fontWeight:w.lblFw,color:o.tint,opacity:w.lblOpa,display:w.lblD,children:w.lbl}),E(Z,{src:l.fork,width:w.icS,height:w.icS,display:w.icD,transformRotateZ:-90})]}),E(X,{positionType:"absolute",positionLeft:w.badgeX,positionTop:Ga,width:w.badgeS,height:w.badgeS,borderRadius:3,backgroundColor:o.tint,backgroundOpacity:Xa,alignItems:"center",justifyContent:"center",display:w.badgeD,zIndexOffset:2,pointerEvents:"none",children:E(re,{fontSize:w.badgeFs,fontWeight:"bold",color:o.bg,zIndexOffset:3,children:w.badge})}),E(X,{positionType:"absolute",positionLeft:w.x,positionTop:_t-Ua,width:w.progW,height:Ua,backgroundColor:o.tint,backgroundOpacity:Xa,display:w.progD,zIndexOffset:2,pointerEvents:"none"}),E(X,{positionType:"absolute",positionLeft:w.x,positionTop:0,width:.5,height:_t,backgroundColor:o.border,backgroundOpacity:.3,display:w.sepD,zIndexOffset:3,pointerEvents:"none"})]}),u=({idx:w,left:P=ie+w*Ue,width:R=Ue,onClick:z,active:W=null,children:ee})=>ne(X,{positionType:"absolute",positionLeft:P,positionTop:i,width:R,height:ke,backgroundColor:o.bg,hover:o.hovBg,onClick:z,children:[W&&E(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:R,height:ke,backgroundColor:o.tint,display:W,pointerEvents:"none"}),E(X,{width:"100%",height:"100%",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:4,pointerEvents:"none",children:ee})]}),g=this._quad,f=w=>w.point.x+g.pixelWidth/2,m=w=>Ti(f(w)-Xe/2-Q,!0),y=()=>{c.thumbS.value=1.08},v=()=>{this.#r=null,g.dragging||(c.thumbS.value=1)},_=w=>{if(this.#t.phase==="setB"){this.#r=null,this.onAbLoopSet?.(this.#t.start,m(w));return}w.target.setPointerCapture(w.pointerId),g.dragging=!0,this._seekFromEvent(w)},b=w=>{this.#t.phase==="setB"?this.#r=m(w):g.dragging&&this._seekFromEvent(w)},x=()=>{g.dragging=!1,c.thumbS.value=1},S=w=>P=>{P.target.setPointerCapture(P.pointerId);let{start:R,end:z}=this.#t,W=f(P)-Kt(w==="a"?R:z,!0);this.#i={marker:w,grab:W,start:R,end:z}},C=w=>{let P=this.#i;if(!P)return;let R=Ti(f(w)-P.grab,!0),z=this.#t.gap;P.marker==="a"?P.start=Math.min(R,P.end-z):P.end=Math.max(R,P.start+z)},L=()=>{let w=this.#i;w&&(this.#i=null,this.onAbLoopSet?.(w.start,w.end))},N=({label:w,left:P,display:R,onPointerDown:z})=>E(X,{positionType:"absolute",positionLeft:P,positionTop:n,width:Xe,height:Q,backgroundColor:o.bg,borderWidth:1,borderColor:o.border,hover:o.hovBg,alignItems:"center",justifyContent:"center",display:R,pointerEvents:c.abMarkerPE,zIndex:1,zIndexOffset:8,onPointerDown:z,onPointerMove:C,onPointerUp:L,children:E(re,{fontSize:13,fontWeight:"bold",color:o.tint,pointerEvents:"none",children:w})}),T=w=>{w.target.setPointerCapture(w.pointerId),g.panelDragging=!0,g.alpha=.3},B=()=>{g.panelDragging=!1},F=ne(Dd,{backgroundColor:o.bg,children:[ne(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:q,height:a,display:c.contentD,children:[E(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:q,height:ve,backgroundColor:o.tint,backgroundOpacity:.85}),E(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:q,height:ve,alignItems:"center",justifyContent:"center",children:E(re,{fontSize:13,fontWeight:"bold",color:o.bg,children:c.bannerT})}),E(X,{positionType:"absolute",positionLeft:0,positionTop:ve,width:Pe,height:Ae,backgroundColor:o.bg,hover:o.hovBg,onClick:()=>this.onSceneNav?.(-1)}),E(X,{positionType:"absolute",positionLeft:0,positionTop:ve,width:Pe,height:Ae,alignItems:"center",justifyContent:"center",pointerEvents:"none",children:E(Z,{src:l.arrL,width:28,height:28})}),E(p,{x:Pe,y:ve,w:.5,h:Ae}),ne(X,{positionType:"absolute",positionLeft:Pe,positionTop:ve,width:q-Pe*2,height:Ae,flexDirection:"column",alignItems:"center",justifyContent:"center",gap:2,overflow:"hidden",children:[E(re,{fontSize:22,color:o.tint,children:c.sceneT}),E(re,{fontSize:10,color:o.tint,opacity:.45,children:c.sceneSub})]}),E(p,{x:q-Pe,y:ve,w:.5,h:Ae}),E(X,{positionType:"absolute",positionLeft:q-Pe,positionTop:ve,width:Pe,height:Ae,backgroundColor:o.bg,hover:o.hovBg,onClick:()=>this.onSceneNav?.(1)}),E(X,{positionType:"absolute",positionLeft:q-Pe,positionTop:ve,width:Pe,height:Ae,alignItems:"center",justifyContent:"center",pointerEvents:"none",children:E(Z,{src:l.arrR,width:28,height:28})}),E(p,{x:0,y:jt,w:q,h:.5}),e&&ne(Ja,{children:[E(X,{positionType:"absolute",positionLeft:0,positionTop:jt,width:q,height:_t,children:c.slots.map((w,P)=>E(d,{slot:w,index:P},P))}),E(p,{x:0,y:jt,w:q,h:.5,z:10}),E(p,{x:0,y:r,w:q,h:.5,z:10})]}),E(X,{positionType:"absolute",positionLeft:0,positionTop:r,width:ie,height:i-r,backgroundColor:o.bg,hover:o.hovBg,onClick:()=>this.onPlayPause?.()}),ne(X,{positionType:"absolute",positionLeft:0,positionTop:r,width:ie,height:i-r,flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,pointerEvents:"none",children:[E(Z,{display:c.playD,src:l.play,width:20,height:24,marginLeft:2}),E(Z,{display:c.pauseD,src:l.pause,width:20,height:24}),E(Z,{display:c.spinD,src:l.spin,width:28,height:28,transformRotateZ:c.spinR}),E(re,{fontSize:13,fontWeight:"bold",color:o.tint,display:c.playTextD,children:c.playLbl})]}),E(p,{x:ie,y:r,w:.5,h:s-r}),ne(X,{positionType:"absolute",positionLeft:ie+16,positionTop:r+14,width:240,height:20,flexDirection:"row",alignItems:"center",gap:10,children:[E(re,{fontSize:14,color:o.tint,children:c.timeT}),E(X,{height:18,paddingX:6,alignItems:"center",borderWidth:1,borderColor:o.border,borderOpacity:.6,display:c.spdTagD,children:E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:c.spdTagT})})]}),E(X,{positionType:"absolute",positionLeft:ue,positionTop:n,width:wt,height:Q,backgroundColor:o.pnl,onPointerEnter:y,onPointerLeave:v,onPointerDown:_,onPointerMove:b,onPointerUp:x}),E(zd,{src:h,positionType:"absolute",positionLeft:ue,positionTop:n,width:wt,height:Q,objectFit:"fill",keepAspectRatio:!1,zIndexOffset:1,pointerEvents:"none"}),E(X,{positionType:"absolute",positionLeft:c.abHoverL,positionTop:n,width:c.abHoverW,height:Q,backgroundColor:o.preview,display:c.abHoverD,zIndex:1,zIndexOffset:2,pointerEvents:"none"}),E(X,{positionType:"absolute",positionLeft:ue,positionTop:n,width:c.abPreW,height:Q,backgroundColor:o.slate,display:c.abOnD,zIndex:1,zIndexOffset:3,pointerEvents:"none"}),E(X,{positionType:"absolute",positionLeft:c.fillL,positionTop:n,width:c.fillW,height:Q,backgroundColor:o.tint,backgroundOpacity:.85,zIndex:1,zIndexOffset:4,pointerEvents:"none"}),E(X,{positionType:"absolute",positionLeft:ue,positionTop:n,width:wt,height:Q,borderWidth:1,borderColor:o.border,borderOpacity:.6,zIndex:1,zIndexOffset:5,pointerEvents:"none"}),E(X,{positionType:"absolute",positionLeft:c.thumbL,positionTop:n,width:Q,height:Q,backgroundColor:o.bg,borderWidth:1,borderColor:o.border,zIndex:1,zIndexOffset:6,transformScaleX:c.thumbS,transformScaleY:c.thumbS,pointerEvents:"none"}),E(X,{positionType:"absolute",positionLeft:c.thumbL,positionTop:n,width:Q,height:Q,alignItems:"center",justifyContent:"center",zIndex:1,zIndexOffset:7,transformScaleX:c.thumbS,transformScaleY:c.thumbS,pointerEvents:"none",children:E(Z,{display:c.thumbIconD,src:l.grip,width:Qr,height:Qr})}),E(N,{label:"A",left:c.abAL,display:c.abOnD,onPointerDown:S("a")}),E(N,{label:"B",left:c.abBL,display:c.abBD,onPointerDown:S("b")}),E(p,{x:0,y:i,w:q,h:.5}),ne(u,{left:0,width:ie,active:c.settingsOnD,onClick:()=>this.onSettingsToggle?.(),children:[E(Z,{display:c.settingsOffD,src:l.settings,width:20,height:20}),E(Z,{display:c.settingsOnD,src:l.settingsOn,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:c.settingsTxtC,children:"SETTINGS"})]}),ne(u,{idx:0,onClick:()=>this.onPresetCycle?.(),children:[E(Z,{src:l.bulb,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:c.presetT})]}),E(p,{x:ie+Ue,y:i,w:.5,h:ke}),ne(u,{idx:1,onClick:()=>this.onMuteToggle?.(),children:[E(Z,{display:c.icA,src:l.mute,width:20,height:20}),E(Z,{display:c.icB,src:l.vol,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:c.muteLbl})]}),E(p,{x:ie+Ue*2,y:i,w:.5,h:ke}),ne(u,{idx:2,onClick:()=>this.onScaleLockToggle?.(),children:[E(Z,{src:l.scale,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:c.sclLkLbl})]}),E(p,{x:ie+Ue*3,y:i,w:.5,h:ke}),ne(u,{idx:3,active:c.abOnD,onClick:()=>this.onAbLoopToggle?.(),children:[E(Z,{display:c.abOffD,src:l.loop,width:20,height:20}),E(Z,{display:c.abOnD,src:l.loopOn,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:c.abTxtC,children:c.abLbl})]}),E(p,{x:ie+Ue*4,y:i,w:.5,h:ke}),ne(u,{idx:4,onClick:()=>this.onLockToggle?.(),children:[E(Z,{display:c.lockA,src:l.unlk,width:20,height:20}),E(Z,{display:c.lockB,src:l.lock,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:c.lockLbl})]}),E(p,{x:ie+Ue*5,y:i,w:.5,h:ke}),ne(u,{idx:5,onClick:()=>this.onReset?.(),children:[E(Z,{src:l.reset,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:"RESET SCENE"})]}),E(p,{x:ie+Ue*6,y:i,w:.5,h:ke}),ne(u,{idx:6,onClick:()=>this.onExit?.(),children:[E(Z,{src:l.exit,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:"EXIT"})]}),E(p,{x:0,y:s,w:q,h:.5}),E(X,{positionType:"absolute",positionLeft:0,positionTop:s+1,width:q,height:el-1,backgroundColor:o.bg,hover:o.hovBg,alignItems:"center",justifyContent:"center",onPointerDown:T,onPointerUp:B,children:E(re,{fontSize:12,color:o.tint,opacity:.45,pointerEvents:"none",children:"DRAG TO MOVE THE MENU"})}),E(X,{positionType:"absolute",positionLeft:q-Zt-4,positionTop:(ve-Zt)/2,width:Zt,height:Zt,borderRadius:Zt/2,backgroundColor:o.bg,backgroundOpacity:.8,borderWidth:1,borderColor:o.border,borderOpacity:.3,hover:{borderOpacity:.7},alignItems:"center",justifyContent:"center",zIndexOffset:10,onClick:()=>this.onClose?.(),children:E(Z,{src:l.close,width:12,height:12,pointerEvents:"none"})}),E(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:q,height:.5,backgroundColor:o.border,backgroundOpacity:.3,zIndexOffset:10}),E(X,{positionType:"absolute",positionLeft:0,positionTop:a-.5,width:q,height:.5,backgroundColor:o.border,backgroundOpacity:.3,zIndexOffset:10}),E(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:.5,height:a,backgroundColor:o.border,backgroundOpacity:.3,zIndexOffset:10}),E(X,{positionType:"absolute",positionLeft:q-.5,positionTop:0,width:.5,height:a,backgroundColor:o.border,backgroundOpacity:.3,zIndexOffset:10})]}),E(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:q,height:a,backgroundColor:o.bg,backgroundOpacity:1,display:c.loadingD,alignItems:"center",justifyContent:"center",children:E(Z,{src:l.spin,width:64,height:64,transformRotateZ:c.spinR,pointerEvents:"none"})})]});await g.mountReact(F)}};import{computed as il,signal as be}from"@preact/signals-core";import{Container as Oe,Fullscreen as Qd,Svg as Jd,Text as nn}from"@react-three/uikit";import{Fragment as s1,jsx as J,jsxs as Li}from"react/jsx-runtime";var Ve=9684710,sn=1122603,Jt=4,se=680,We=72,Et=56,sl=We+Et*Jt,Mt=24,Ci=80,Qt=26,e1=3,t1=40,r1=48,ol=.85,n1={backgroundColor:1849416},al=.8,ki=.9,Ai=-.1,i1="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z" fill="#93c6e6"/></svg>'),ll=(t,e)=>{let r=String(t).toUpperCase();return r.length>e?`${r.slice(0,e-2)}...`:r},cl="CHOOSE WHAT HAPPENS NEXT",on=class{#e;#n=null;#t=new Array(Jt).fill(null);onSelect=null;onDismiss=null;constructor(e){this.#e=new Te(e,{pixelWidth:se,pixelHeight:sl,worldWidth:al,worldHeight:al*sl/se,quadZ:ki,quadY:Ai,react:!0,cursorFactory:r=>{let n=new r.Mesh(new r.CircleGeometry(5,32),new r.MeshBasicMaterial({color:Ve,transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1}));return n.renderOrder=999,n}}),this.#e.alpha=1,this.#r().catch(r=>{})}get quad(){return this.#e}update({prompt:e,secondsLeft:r,timeoutSec:n}){let i=this.#n;if(!i)return;let s=e?.options??[];i.title.value=ll(e?.title||cl,t1),i.rows.value=Math.min(s.length,Jt);let a=s.length>0&&r!==null;i.secondsD.value=a?"flex":"none",i.seconds.value=a?`${r} S`:"",i.progressW.value=a?se*Math.min(1,Math.max(0,1-r/n)):0,i.closeD.value=e?.isReopened?"flex":"none";for(let o=0;o<Jt;o++){let l=s[o],h=i.options[o],c=!!l&&l.order===e?.selected;h.d.value=l?"flex":"none",l&&(h.lbl.value=ll(l.label,r1)),h.fillD.value=c?"flex":"none",h.lblD.value=l&&!c?"flex":"none",h.lblActD.value=c?"flex":"none",this.#t[o]=l?.order??null}this.#e.setStateKey(`${e?.title??""}|${e?.selected??""}|${!!e?.isReopened}|${s.length}|${r??""}`)}dispose(){this.#e.dispose()}async#r(){let e=be(0),r=this.#n={title:be(cl),rows:e,seconds:be(""),secondsD:be("none"),progressW:be(0),closeD:be("none"),options:Array.from({length:Jt},()=>({d:be("none"),fillD:be("none"),lbl:be(""),lblD:be("flex"),lblActD:be("none")}))},n=il(()=>We+Et*e.value),i=il(()=>n.value-.5),s=({x:l,y:h,w:c,h:p,display:d})=>J(Oe,{positionType:"absolute",positionLeft:l,positionTop:h,width:c,height:p,backgroundColor:Ve,backgroundOpacity:.3,display:d,zIndexOffset:3,pointerEvents:"none"}),a=({row:l,index:h})=>{let c=We+h*Et;return Li(s1,{children:[J(Oe,{positionType:"absolute",positionLeft:0,positionTop:c,width:se,height:Et,backgroundColor:sn,hover:n1,display:l.d,onClick:()=>{let p=this.#t[h];p!=null&&this.onSelect?.(p)}}),J(Oe,{positionType:"absolute",positionLeft:0,positionTop:c,width:se,height:Et,backgroundColor:Ve,backgroundOpacity:ol,display:l.fillD,zIndexOffset:1,pointerEvents:"none"}),Li(Oe,{positionType:"absolute",positionLeft:Mt,positionTop:c,width:se-Mt*2,height:Et,alignItems:"center",justifyContent:"center",wordBreak:"keep-all",display:l.d,zIndexOffset:2,pointerEvents:"none",children:[J(nn,{fontSize:15,fontWeight:"bold",color:Ve,display:l.lblD,children:l.lbl}),J(nn,{fontSize:15,fontWeight:"bold",color:sn,display:l.lblActD,children:l.lbl})]}),h>0&&J(s,{x:0,y:c,w:se,h:.5,display:l.d})]})},o=Li(Qd,{backgroundOpacity:0,children:[J(Oe,{positionType:"absolute",positionLeft:0,positionTop:0,width:se,height:n,backgroundColor:sn}),J(Oe,{positionType:"absolute",positionLeft:Mt,positionTop:0,width:se-Mt*2-Ci,height:We,alignItems:"center",pointerEvents:"none",children:J(nn,{fontSize:20,fontWeight:"bold",color:Ve,children:r.title})}),J(Oe,{positionType:"absolute",positionLeft:se-Mt-Ci,positionTop:0,width:Ci,height:We,alignItems:"center",justifyContent:"flex-end",display:r.secondsD,pointerEvents:"none",children:J(nn,{fontSize:20,fontWeight:"bold",color:Ve,children:r.seconds})}),J(Oe,{positionType:"absolute",positionLeft:se-Mt-Qt,positionTop:(We-Qt)/2,width:Qt,height:Qt,borderRadius:Qt/2,backgroundColor:sn,backgroundOpacity:.8,borderWidth:1,borderColor:Ve,borderOpacity:.3,hover:{borderOpacity:.7},alignItems:"center",justifyContent:"center",display:r.closeD,zIndexOffset:10,onClick:()=>this.onDismiss?.(),children:J(Jd,{src:i1,width:12,height:12,pointerEvents:"none"})}),J(s,{x:0,y:We,w:se,h:.5}),J(Oe,{positionType:"absolute",positionLeft:0,positionTop:We,width:r.progressW,height:e1,backgroundColor:Ve,backgroundOpacity:ol,display:r.secondsD,zIndexOffset:4,pointerEvents:"none"}),r.options.map((l,h)=>J(a,{row:l,index:h},h)),J(s,{x:0,y:0,w:se,h:.5}),J(s,{x:0,y:i,w:se,h:.5}),J(s,{x:0,y:0,w:.5,h:n}),J(s,{x:se-.5,y:0,w:.5,h:n})]});await this.#e.mountReact(o)}};var an=class{#e;#n;#t;#r=null;#i;#s;#o;constructor(e){this.#e=e,this.#n=new e.Scene,this.#t=new e.Group,this.#n.add(this.#t),this.#i=new e.Vector3,this.#s=new e.Vector3,this.#o=new e.Raycaster}get scene(){return this.#n}get anchor(){return this.#t}get bboxMesh(){return this.#r}get hasBBox(){return!!this.#r}rebuildBBox(e,r){let n=this.#e;this.#r&&(this.#t.remove(this.#r),this.#r.geometry.dispose(),this.#r.material.dispose());let i=(e.minX+e.maxX)/2,s=(e.minY+e.maxY)/2,a=(e.minZ+e.maxZ)/2,o=new n.Box3(new n.Vector3(e.minX,e.minY,e.minZ),new n.Vector3(e.maxX,e.maxY,e.maxZ)).applyMatrix4(new n.Matrix4().fromArray(r)),l=o.getSize(new n.Vector3).max(new n.Vector3(.1,.1,.1)),h=o.getCenter(new n.Vector3),c=new n.BoxGeometry(l.x,l.y,l.z);return this.#r=new n.Mesh(c,new n.MeshBasicMaterial({visible:!1,side:n.DoubleSide})),this.#r.position.copy(h),this.#t.add(this.#r),{cx:i,cy:s,cz:a}}applyTransform(e,r){this.#t.position.set(e[0],e[1],e[2]),this.#t.scale.set(r,r,-r),this.#t.quaternion.identity(),this.#t.updateMatrixWorld(!0)}hitTest(e){if(!this.#r)return!1;let r=e.position,n=e.orientation;return this.#i.set(r.x,r.y,r.z),this.#s.set(-2*(n.w*n.y+n.x*n.z),-2*(n.y*n.z-n.w*n.x),2*(n.x*n.x+n.y*n.y)-1),this.#o.set(this.#i,this.#s),this.#o.intersectObject(this.#r,!1).length>0}dispose(){this.#r&&(this.#t.remove(this.#r),this.#r.geometry.dispose(),this.#r.material.dispose(),this.#r=null)}};var ln=class t{#e;#n;#t;#r;#i;#s;static#o=1.5;static#l=.04;static#c=.15;static#a=4;static#h=20;static#p=.003;static#f=.001;static#d=.7;constructor(e,r){this.#e=e,this.#n=this.#u(),this.#t=this.#u(),this.#r=this.#m(),this.#i=this.#m(),this.#s=new e.Vector3,r.add(this.#n.group,this.#t.group,this.#r,this.#i)}update(e,r,n,i=!0){this.#g(this.#n,this.#r,i?e:null,n?.[0]),this.#g(this.#t,this.#i,i?r:null,n?.[1])}dispose(){for(let e of[this.#n,this.#t])e.mesh.geometry.dispose(),e.mesh.material.dispose();for(let e of[this.#r,this.#i])e.geometry.dispose(),e.material.dispose()}#u(){let e=this.#e,r=t.#a,n=t.#h,i=t.#o,s=t.#l,a=t.#c,o=t.#p,l=t.#f,h=t.#d,c=n+1,p=r+1,d=c*p,u=new Float32Array(d*3),g=new Float32Array(d*4),f=[];for(let b=0;b<c;b++){let x=b/n,S=-s-x*i,C=o+(l-o)*x,L=Math.min(x/a,1),N=1-x,T=h*L*N;for(let B=0;B<=r;B++){let F=B/r*Math.PI*2,w=b*p+B;u[w*3]=Math.cos(F)*C,u[w*3+1]=Math.sin(F)*C,u[w*3+2]=S,g[w*4]=1,g[w*4+1]=1,g[w*4+2]=1,g[w*4+3]=T}}for(let b=0;b<n;b++)for(let x=0;x<r;x++){let S=b*p+x,C=S+1,L=S+p,N=L+1;f.push(S,L,C,C,L,N)}let m=new e.BufferGeometry;m.setAttribute("position",new e.BufferAttribute(u,3)),m.setAttribute("color",new e.BufferAttribute(g,4)),m.setIndex(f);let y=new e.MeshBasicMaterial({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!1,side:e.DoubleSide}),v=new e.Mesh(m,y);v.frustumCulled=!1,v.renderOrder=998;let _=new e.Group;return _.add(v),_.visible=!1,{mesh:v,group:_}}#m(){let e=this.#e,r=new e.RingGeometry(.004,.008,24),n=new e.MeshBasicMaterial({color:16777215,transparent:!0,opacity:.7,depthWrite:!1,depthTest:!1,side:e.DoubleSide}),i=new e.Mesh(r,n);return i.frustumCulled=!1,i.renderOrder=999,i.visible=!1,i}#g(e,r,n,i){if(!n?.active||!n.rayTransform||n.isTransientPointer){e.group.visible=!1,r.visible=!1;return}let s=n.rayTransform.position,a=n.rayTransform.orientation;e.group.position.set(s.x,s.y,s.z),e.group.quaternion.set(a.x,a.y,a.z,a.w),e.group.visible=!0,e.group.updateMatrixWorld(!0);let o=n.triggerPressed??!1;if(e.mesh.material.color.setRGB(o?.4:1,o?.75:1,1),i){let l=this.#s.set(s.x,s.y,s.z).distanceTo(i),h=t.#l+t.#o;e.mesh.scale.z=Math.min(1,l/h),r.position.copy(i),r.quaternion.set(a.x,a.y,a.z,a.w),r.visible=!0,r.updateMatrixWorld(!0)}else e.mesh.scale.z=1,r.visible=!1}};import{Fullscreen as o1}from"@react-three/uikit";import{jsx as p1}from"react/jsx-runtime";var a1=0,l1=.55,c1=4,h1=3,Oi=.7,Ii=0,cn=class{#e;constructor(e){this.#e=new Te(e,{pixelWidth:64,pixelHeight:48,worldWidth:c1,worldHeight:h1,quadZ:Oi,quadY:Ii,react:!0}),this.#e.alpha=l1,this.#e.mountReact(p1(o1,{backgroundColor:a1})).catch(r=>{})}get quad(){return this.#e}dispose(){this.#e.dispose()}};var Ni=(t,e,r)=>Math.min(Math.max(t,e),r),u1=t=>t<=0?0:t>=1?1:t,hn=(t,e)=>e||!t?t:{...t,rayTransform:null},er=t=>t?.menuPressed?{...t,menuPressed:!1}:t,Tt=Object.keys(Ot),hl=t=>!Number.isFinite(t)||t<0?"0:00":`${~~(t/60)}:${String(~~t%60).padStart(2,"0")}`,Fi=t=>t.toUpperCase(),pl=t=>Math.max(.1,t*.01),Pt=class{xrFeatures=["hand-tracking"];#e;#n;#t=null;#r=null;#i=null;#s=null;#o=!1;#l=null;#c=!1;#a=null;#h=null;#p=null;#f=null;#d=null;#u=null;#m=null;#g=0;#b=0;#y=0;#_=Tt.indexOf("off");#x=Fi("off");#R=1;#w=!0;#C=!0;#v="off";#S=[];#E=0;#M=!0;#L=null;#T=null;#N=null;#A=null;#F=null;#P=null;#k=null;#U=null;#V=null;#D=null;#z=null;#B=null;#I=null;constructor(e,{rays:r=!0}={}){this.#e=e,this.#n=r}get manipulator(){return this.#a}set manipulator(e){this.#a=e}get uiActive(){return this.#G?!0:!this.#M&&!!(this.#t?.quad.interacting||this.#r?.quad.interacting)}get uiDragging(){if(this.#M)return!1;let e=this.#t?.quad;return(e?.dragging||e?.panelDragging)??!1}get quads(){return this.#O}get#q(){return[this.#t?.quad,this.#r?.quad,this.#i?.quad].filter(Boolean)}get#O(){return[this.#t?.quad,this.#r?.quad,this.#s?.quad,this.#i?.quad].filter(Boolean)}set sources(e){this.#S=e??[],this.#E=Math.min(this.#E,Math.max(0,this.#S.length-1))}get sources(){return this.#S}set sceneIndex(e){this.#S.length&&(this.#E=Math.max(0,Math.min(this.#S.length-1,e)),this.#M=!0)}get sceneIndex(){return this.#E}set onSceneChange(e){this.#A=e}get onSceneChange(){return this.#A}set onPresetChange(e){this.#N=e}get onPresetChange(){return this.#N}set boundaryVisible(e){this.#w=e}get boundaryVisible(){return this.#w}set onBoundaryToggle(e){this.#F=e}get onBoundaryToggle(){return this.#F}set raysVisible(e){this.#C=e}get raysVisible(){return this.#C}set scenario(e){let r=!!e?.prompt&&!this.#T?.prompt,n=!e?.prompt&&!!this.#T?.prompt;this.#T=e,r?this.#X():n&&(this.#i?.quad.hide(),this.#s?.quad.hide(),this.#W(!1)),this.#Y()}get scenario(){return this.#T}set bannerText(e){this.#L=e}get bannerText(){return this.#L}set eventLogger(e){this.#P=e}get eventLogger(){return this.#P}syncPreset(e){let r=Tt.indexOf(e);r<0||(this.#_=r,this.#x=Fi(e))}onSource(e){this.#h=e,this.#M=!!e}onReady({source:e}){this.#h=e}async onXRStart({app:e,xr:r,player:n,gpu:i,source:s,manipulator:a=null}){this.#p=e,this.#h=s,a&&(this.#a=a),await this.init(n,r.session,r.binding,r.space,r.gl,i)}onXRFrame(e){e.manipulator&&!this.#a&&(this.#a=e.manipulator,this.#I&&this.#a.setOverlay(this.#I)),this.frame(e.dt,e.frame,e.pose,e.player,e.hands);for(let r of this.#O)r.layer&&(r.visible||r.placing)&&e.layers.push(r.layer)}onXRDraw(e){if(e.pass==="view")this.renderView(e.renderPass,e.view,e.projection,e.sub,e.eye);else if(e.pass==="views")this.renderViews(e.eyes,e.frame);else if(e.pass==="eye"){let{gl:r,framebuffer:n,view:i,viewport:s}=e;this.renderEye(r,n,i,s.x,s.y,s.width,s.height)}}onXRReset(){this.onRefReset()}onXREnd(){this.dispose()}async init(e,r,n,i,s,a=null){this.#f=e,this.#m=a?.device??null;let o=this.#e,l=!!this.#T;this.#t=new St(o,{strip:l}),this.#r=new jr(o,{boundary:!!this.#F,rays:this.#n}),l&&(this.#i=new on(o),this.#s=new cn(o)),this.#k=new o.Vector3,this.#U=new o.Vector3,this.#V=new o.Quaternion,this.#D=[new o.Vector3,new o.Vector3],this.#z=new o.Vector3,this.#H(e,r);let h=this.#n?new an(o):null;this.#I=h,h&&(this.#a?.setOverlay(h),this.#B=new ln(o,h.scene)),this.#te(e,Tt[this.#_],this.#R),a&&h?this.#u=new mt(o,a.device,a.format):h&&s&&(this.#d=new ft(o),this.#d.init(s));let c=await Promise.all([this.#t.quad.init(r,n,i,s,a),this.#r.quad.init(r,n,i,s,a),this.#s?.quad.init(r,n,i,s,a),this.#i?.quad.init(r,n,i,s,a)]);return this.#T?.prompt&&this.#X(),this.#g=setTimeout(()=>{this.#c=!0,this.#Y()},1e3),c.filter(Boolean)}frame(e,r,n,i,s=null){this.#ne(i);let a=this.#t?.quad,o=s?.left??this.#a?.leftHand,l=s?.right??this.#a?.rightHand;a?.updatePosition(n),this.#r&&this.#Q(a,n),this.#i&&this.#$(n),this.#J(n,o,l),a?.panelDragging&&this.#a?.reset(),this.#O.some(h=>h.visible||h.placing)&&(this.#ie(e,i),this.#t?.render(e)),this.#se(e);for(let h of this.#O)(!this.#m||h.projected)&&h.drawContent(r)}renderEye(e,r,n,i,s,a,o){for(let l of this.#O)l.renderEye(e,n,i,s,a,o);!this.#d||!this.#I||this.#d.renderEye(this.#I.scene,e,r,n,i,s,a,o,{scissor:!0,clearDepth:!0})}renderView(e,r,n,i,s){for(let a of this.#O)a.renderPass(e,r,n,i,s);!this.#u||!this.#I||this.#u.renderPass(e,r,n,i,this.#I.scene,s)}renderViews(e,r){if(!this.#m)return;let n=null,i=()=>n??=this.#m.createCommandEncoder({label:"XRQuads"});for(let s of this.#O)s.projected||s.drawContent(r,i);n&&this.#m.queue.submit([n.finish()])}onRefReset(){this.#t?.quad.recenter(),this.#s?.quad.visible&&this.#s.quad.show(),this.#i?.quad.visible&&(this.#o=!0,this.#i.quad.show())}dispose(){clearTimeout(this.#g),this.#c=!1,this.#v!=="off"&&this.#ee(this.#f),this.#B?.dispose(),this.#B=null,this.#I?.dispose(),this.#I=null,this.#d?.dispose(),this.#d=null,this.#t?.quad.dispose(),this.#t=null,this.#r?.dispose(),this.#r=null,this.#i?.dispose(),this.#i=null,this.#s?.dispose(),this.#s=null,this.#o=!1,this.#W(!1),this.#l=null,this.#u?.dispose(),this.#u=null,this.#m=null,this.#a?.setOverlay(null),this.#a=null,this.#b=0}get#G(){return!!this.#i?.quad.visible}#X(){this.#o=!0,this.#i?.quad.show(),this.#s?.quad.show(),this.#W(!0)}#W(e){let r=this.#a;r&&(e?(this.#l===null&&(this.#l=r.locked),r.locked=!0):this.#l!==null&&(r.locked=this.#l,this.#l=null))}#Y(){!this.#c||this.#T?.prompt?.isStart||(this.#c=!1,this.#t?.quad.show())}#Q(e,r){let n=this.#r.quad;n.visible&&!e?.visible&&n.hide(),n.updatePosition(r),n.visible&&e&&this.#r.placeBeside(e)}#$(e){let r=this.#i.quad,n=this.#s?.quad;n&&e&&(n.updatePosition(e),n.visible&&yi(n,e,Oi,Ii));let i=r.placing;r.updatePosition(e),i&&this.#o&&e&&(this.#o=!1,yi(r,e,ki,Ai))}#J(e,r,n){let i=this.#t?.quad,s=this.#r?.quad,a=this.#i?.quad,o=this.#G,{held:l,left:h,right:c}=this.#Z(r,n),p=(g,f)=>l?l===f:g?.quad===f,d=g=>({left:h?.quad===g?h.hit:null,right:c?.quad===g?c.hit:null}),u=(g,f)=>o?er(hn(g,!1)):hn(g,f);i?.handleInput(u(r,p(h,i)),u(n,p(c,i)),e,d(i)),s?.handleInput(er(u(r,p(h,s))),er(u(n,p(c,s))),e,d(s)),a?.handleInput(er(hn(r,p(h,a))),er(hn(n,p(c,a))),e,d(a)),this.#B?.update(r,n,[h?.point??null,c?.point??null],this.#C&&!!(i?.visible||a?.visible))}#Z(e,r){let n=this.#G?[this.#i.quad]:this.#q.filter(o=>o.visible);if(!n.length)return{held:null,left:null,right:null};let i=n.find(o=>o.panelDragging||o.dragging)??null,s=i?[i]:n,a={held:i,left:null,right:null};for(let[o,l]of[["left",e],["right",r]]){if(!l?.active||!l.rayTransform||l.held)continue;let h=l.rayTransform.position,c=l.rayTransform.orientation;this.#k.set(h.x,h.y,h.z),this.#U.set(0,0,-1).applyQuaternion(this.#V.set(c.x,c.y,c.z,c.w));let p=o==="left"?0:1,d=null;for(let u of s){let g=u.hitTest(this.#k,this.#U,this.#z);!g||d&&g.distance>=d.hit.distance||(this.#D[p].copy(this.#z),d={quad:u,hit:g,point:this.#D[p]})}a[o]=d}return a}#H(e,r){let n=this.#t,i=this.#r;n.onPlayPause=()=>{if(e?.isBuffering)return;let s=e?.clock?.playing??!1;s?e.pause():e.play(),this.#P?.event?.("play_pause",{playing:!s})},n.onSeek=s=>{e?.seek?.(s*(e?.duration??0)),this.#P?.event?.("seek",{position:s})},n.onPresetCycle=()=>{let s=Tt[(this.#_+1)%Tt.length];this.#te(e,s,this.#R),this.#N?.(s),this.#P?.event?.("preset_cycle",{preset:s})},n.onExit=()=>{this.#P?.event?.("exit"),r?.end()},n.onClose=()=>n.quad.hide(),n.onSceneNav=s=>{let a=this.#T;if(a){this.#P?.event?.("scene_nav",{dir:s}),s>0?a.stepForward():a.stepBack();return}if(!this.#S.length)return;let o=Ni(this.#E+s,0,this.#S.length-1);o!==this.#E&&(this.#E=o,this.#M=!0,this.#A?.(this.#S[o],o),this.#P?.event?.("scene_nav",{index:o,label:this.#S[o]?.label,dir:s}))},n.onSceneSelect=s=>{this.#P?.event?.("scene_select",{order:s}),this.#T?.goTo(s)},n.onSceneAction=s=>{this.#P?.event?.("scene_action",{order:s}),this.#T?.reopenFork(s)},this.#i&&(this.#i.onSelect=s=>{this.#P?.event?.("prompt_select",{order:s}),this.#T?.choose(s)},this.#i.onDismiss=()=>{this.#P?.event?.("prompt_dismiss"),this.#T?.dismissPrompt()}),n.onSettingsToggle=()=>{i.quad.visible?i.quad.hide():i.quad.show()},i.onClose=()=>i.quad.hide(),i.onSpeedSelect=s=>{e?.setSpeed(s),this.#P?.event?.("speed",{speed:s})},i.onBoundaryToggle=()=>{this.#w=!this.#w,this.#F?.(this.#w),this.#P?.event?.("boundaries_toggle",{shown:this.#w})},i.onRaysToggle=()=>{this.#C=!this.#C,this.#P?.event?.("rays_toggle",{shown:this.#C})},n.onMuteToggle=()=>{let s=!(this.#p?.audioEnabled??!1);s?this.#p?.enableAudio():this.#p?.disableAudio(),this.#P?.event?.("mute_toggle",{muted:!s})},n.onReset=()=>{this.#a?.resetToInitial(),this.#P?.event?.("reset")},n.onLockToggle=()=>{this.#a&&(this.#a.locked=!this.#a.locked,this.#P?.event?.("lock_toggle",{locked:this.#a.locked}))},n.onAbLoopToggle=()=>{this.#v==="off"?this.#j(e):this.#ee(e),this.#P?.event?.("ab_loop_toggle",{enabled:this.#v!=="off"})},n.onAbLoopSet=(s,a)=>{if(this.#v==="off")return;let o=e.duration;this.#K(e,s*o,a*o),this.#v="active",this.#P?.event?.("ab_loop_set",e.clock.range)},n.onScaleLockToggle=()=>{this.#a&&(this.#a.scaleLocked=!this.#a.scaleLocked,this.#P?.event?.("scale_lock_toggle",{scaleLocked:this.#a.scaleLocked}))}}#j(e){let r=e?.duration??0;r<=0||(this.#K(e,e.clock.time,r),this.#v="setB")}#K(e,r,n){let i=e.duration,s=pl(i),a=Ni(r,0,i-s);e.loop(a,Ni(n,a+s,i))}#ee(e){e?.unloop?.(),this.#v="off"}#te(e,r,n=1){let i=Tt.indexOf(r);if(i<0)return;this.#_=i,this.#x=Fi(r);let s=Ot[r];s?e?.setEnvLighting?.(ur(s),n):e?.clearEnvLighting?.()}get#re(){return{locked:this.#a?.locked??!1,scaleLocked:this.#a?.scaleLocked??!0}}#ne(e){!this.#M||!e.isReady||(this.#M=!1,this.#v="off")}#ie(e,r){let n=!(this.#p?.audioEnabled??!1),i=r?.clock?.speed??1,s=this.#S.length?`${this.#E+1}/${this.#S.length}`:"1/1",a=(this.#S[this.#E]?.label??this.#h?.label??"SCENE").toUpperCase();if(this.#M)this.#t?.update({loading:!0,muted:n,...this.#re,sceneText:s,sceneLabel:a,bannerText:this.#L,scenario:this.#T});else{let o=r?.isBuffering??!1,l=r?.duration??0;l>0&&(this.#y=l);let h=this.#y,c=r?.clock?.time??0,p=u=>u/(h||1),d=r?.clock?.looped?r.clock.range:{start:0,end:h||1};this.#t?.update({loading:!1,playing:r?.clock?.playing??!1,spinning:o,buffering:o,progress:u1(p(c)),timeText:`${hl(c)} / ${hl(h)}`,presetName:this.#x,muted:n,...this.#re,speed:i,settingsOpen:!!this.#r?.quad.visible,abLoop:{phase:this.#v,start:p(d.start),end:p(d.end),gap:p(pl(h))},sceneText:s,sceneLabel:a,bannerText:this.#L,scenario:this.#T})}this.#r?.update({speed:i,slowMo:this.#S[this.#E]?.slowMo??this.#h?.slowMo,boundary:this.#w,rays:this.#C}),this.#i?.update({prompt:this.#T?.prompt??null,secondsLeft:this.#T?.secondsLeft??null,timeoutSec:this.#T?.choiceTimeoutSec??1})}#se(e){if(this.#G)return;if(this.#b>0){this.#b-=e;return}let r=this.#a?.leftHand.microSwipe||this.#a?.rightHand.microSwipe;r&&(this.#b=.45,this.#t?.onSceneNav(r))}};import{useState as d1}from"react";import*as f1 from"three";function Di(){let[t]=d1(()=>new gt(f1));return t}import{useEffect as ul,useRef as m1,useState as g1}from"react";function zi(t,e,r){let[n,i]=g1(!1);ul(()=>{let o=t.current;if(!o)return;let l=()=>i(!0),h=c=>{c.touches.length>1&&l()};return o.addEventListener("pointerdown",l),o.addEventListener("wheel",l),o.addEventListener("touchmove",h),()=>{o.removeEventListener("pointerdown",l),o.removeEventListener("wheel",l),o.removeEventListener("touchmove",h)}},[t]);let s=m1(e);return ul(()=>{s.current!==e&&(s.current=e,i(!1))},[e]),{hasInteracted:n,resetView:()=>{r.reset(),i(!1)}}}import{useEffect as y1,useState as x1}from"react";var v1=500;function Bi(t,e=v1){let[r,n]=x1(!1);return y1(()=>{if(!t){n(!1);return}let i=setTimeout(()=>n(!0),e);return()=>clearTimeout(i)},[t,e]),t&&r}import{useEffect as b1,useRef as _1}from"react";var tr=(t,e,r)=>{let n=_1(r);n.current=r,b1(()=>{if(!e)return;let i=a=>{t.current?.contains(a.target)||n.current()},s=a=>{a.code==="Escape"&&n.current()};return document.addEventListener("pointerdown",i),document.addEventListener("keydown",s),()=>{document.removeEventListener("pointerdown",i),document.removeEventListener("keydown",s)}},[t,e])};import{useEffect as w1,useRef as S1,useState as M1}from"react";var E1=2e3;function Gi({coreError:t,interactionError:e,isSceneReady:r,currentSource:n,open:i,clearError:s}){let[a,o]=M1(null),l=S1(new WeakMap);e?.phase&&l.current.set(e.error,e.phase);let h=t&&e?.error===t?e.phase:t?l.current.get(t):void 0,c=t?{error:t,phase:h}:e,p=c?Xo(c.error,r,c.phase):null,d=p?.presentation==="blocking",u=p?.presentation==="toast"&&p.cause!==a?p:null,g=u?.cause??null;return w1(()=>{if(!g)return;let y=setTimeout(()=>{o(g),s()},E1);return()=>clearTimeout(y)},[g,s]),{playerError:p,isBlocking:!!d,toast:u,retry:()=>n?i(n):window.location.reload(),dismiss:()=>{u&&o(u.cause),s()}}}import{useCallback as T1,useEffect as P1,useState as R1}from"react";function Ui(t,e){let[r,n]=R1(!1),i=T1(async()=>{let s=t.current;if(!(!s||typeof document>"u"))try{document.fullscreenElement===s?await document.exitFullscreen():await s.requestFullscreen()}catch(a){e(Me(a),{phase:"fullscreen"})}},[e,t]);return P1(()=>{if(typeof document>"u")return;let s=()=>n(document.fullscreenElement===t.current);return s(),document.addEventListener("fullscreenchange",s),()=>document.removeEventListener("fullscreenchange",s)},[t]),{isFullscreen:r,toggleFullscreen:i}}import{useRef as C1}from"react";function dl(t){return{url:`${Or}${t.name}`,label:t.name,file:t,...Vn(t.name)}}async function L1(t){return Xn(t.name)?dl(await t.getFile()):{url:`${Or}${t.name}`,label:t.name,file:t,...Vn(t.name)}}function k1(){return typeof window>"u"?null:window.showOpenFilePicker??null}async function fl(t,e,r){let n=t.find(a=>!a.name.endsWith(Ar));if(!n)return null;let i=t.find(a=>a.name===n.name+Ar),s=await e(n);return i?{...s,head:await(await r(i)).arrayBuffer()}:s}function A1(t){return t instanceof DOMException&&t.name==="AbortError"}function O1(t){let e=[...t.currentTarget.files??[]];return t.currentTarget.value="",fl(e,dl,r=>r)}function Xi({localFiles:t,logger:e,reportError:r,playlist:n,clearError:i}){let s=C1(null),a=!!t,o=c=>{i();let p=[...n.sources,c];n.setSources(p),n.goTo(p.length-1),e.event?.("local_file_open",{label:ae(c)})};return{enabled:a,fileInputProps:{ref:s,multiple:!0,onChange:async c=>{try{let p=await O1(c);p&&o(p)}catch(p){r(Me(p),{phase:"local-file"})}}},localLabel:No,openLocalFile:async()=>{if(!a)return;let c=k1();if(!c){s.current?.click();return}try{let p=await c({multiple:!0}),d=await fl(p,L1,u=>u.getFile());d&&o(d)}catch(p){A1(p)||r(Me(p),{phase:"local-file"})}}}}import{useRef as Vi}from"react";function Wi(t){let{containerRef:e,muted:r=!1,moduleFactory:n,overlay:i,boundaryRenderer:s,xrBackend:a,xrScale:o,eventLogger:l,onReady:h,onProgress:c,onModeChange:p,onXRStart:d,onXREnd:u,onSceneEnd:g}=t,f=Vi({onReady:h,onProgress:c,onModeChange:p,onXRStart:d,onXREnd:u});f.current={onReady:h,onProgress:c,onModeChange:p,onXRStart:d,onXREnd:u};let m=Vi(null),y=Vi(!1),v=Er({containerRef:e,moduleFactory:n,moduleUrl:n?void 0:Bo(),overlay:i,boundaryRenderer:s,xrBackend:a,xrScale:o,eventLogger:l,onReady(){y.current||(y.current=!0,r||m.current?.app?.enableAudio()),f.current.onReady?.()},onProgress:b=>f.current.onProgress?.(b),onModeChange:(b,x)=>f.current.onModeChange?.(b,x),onXRStart:()=>f.current.onXRStart?.(),onXREnd:()=>f.current.onXREnd?.()});m.current=v;let _=Pr(v,{onSceneEnd:g});return{gracia:v,playlist:_}}import{useCallback as qi,useMemo as ml,useState as I1}from"react";function N1(t){switch(t){case"init":case"load":case"xr":case"streaming":case"scenario":case"fullscreen":case"local-file":return t;default:return}}function Hi(t,e){let[r,n]=I1(null),i=ml(()=>ta(t,e),[t,e]),s=qi((h,c)=>{n({error:h,phase:N1(c?.phase)})},[]),a=ml(()=>({event:(h,c)=>i.event?.(h,c),error:(h,c)=>{s(h,c),i.error?.(h,c)}}),[i,s]),o=qi((h,c)=>{s(h,c),i.error?.(h,c)},[i,s]),l=qi(()=>n(null),[]);return{interactionError:r,logger:a,reportError:o,clearError:l}}import{useEffect as yl,useRef as H1}from"react";import{useEffect as F1,useRef as D1}from"react";function Yi({isInitialized:t,sources:e,streaming:r,scenario:n,playlist:i,reportError:s}){let a=D1(s);a.current=s,F1(()=>{if(!t)return;let o=!1,l=h=>{if(o||h.length===0)return;let c=Xt(h,n),p=c.isBranching?Yo(c):[];if(p.length){a.current(new Error(`Invalid scenario: ${p.join("; ")}`),{phase:"scenario"});return}let d=Zo(h,n);i.setSources(d);let u=jo(d,n);u!==null&&i.goTo(u)};if(r?.length)return He(r,Go()).then(h=>l(Wo(h,r))).catch(h=>{o||a.current(Me(h),{phase:"streaming"})}),()=>{o=!0};l(e)},[t,e,r,n,i.setSources,i.goTo])}import{useCallback as Re,useEffect as rr,useMemo as pn,useRef as un,useState as $i}from"react";var Zi=15,z1=.3;function ji({playlist:t,pack:e,timeLeft:r,onFork:n,onHold:i,onChoose:s,onDismiss:a}){let{sources:o,index:l,goTo:h}=t,c=pn(()=>Xt(o,e),[o,e]),p=c?.order??[],d=l>=0?p[l]??l:-1,u=Re(k=>h(p.indexOf(k)),[h,p]),[g,f]=$i([-1]),[m,y]=$i(null),[v,_]=$i(null);rr(()=>{f([-1]),y(null)},[o]);let b=un(m);b.current=m;let x=un(a);x.current=a;let S=un(i);S.current=i,rr(()=>{l<0||!c||(f(k=>{let{scenes:G,openFork:I}=Vt(c,k);return G.includes(d)?k:I!==null&&xe(c,I).next.includes(d)?k.includes(I)?[...k,d]:[...k,I,d]:Hn(c,-1,d)??[-1,d]}),b.current&&(y(null),x.current?.()))},[l,d,c]);let C=Re(k=>{let G=o[p.indexOf(k)];return(c?xe(c,k)?.scenarioName:void 0)||(G?ae(G):`Scene ${k+1}`)},[c,o,p]),L=Re((k,G=!1)=>{let I=c?xe(c,k):void 0;if(!c||!I||I.next.length<2)return;let $=Ye(c,g,k);y({from:k,...I.modalTitle&&{title:I.modalTitle},options:$o(c,k,C),...$!==void 0&&{selected:$},...G&&{isReopened:!0}}),n?.(k,G)},[c,g,C,n]),N=Re(k=>L(k,!0),[L]),T=Re(()=>{y(null),a?.()},[a]),B=Re(k=>{let G=c?xe(c,k)?.next:void 0;if(!c||!G?.length)return;if(G.length===1){u(G[0]);return}let I=Ye(c,g,k);if(I!==void 0){u(I);return}S.current?.(),b.current?.from!==k&&L(k)},[c,g,u,L]),F=Re(k=>{c?.isBranching&&B(c.order[k]??k)},[c,B]),w=Re((k,G=!1)=>{let I=m?.from;I!==void 0&&(G||s?.(I,k,c?xe(c,k)?.scenarioName:void 0),f($=>{let Ie=$.indexOf(I);if(Ie>=0)return[...$.slice(0,Ie+1),k];if(!c)return[...$,I,k];let{scenes:tt}=Vt(c,$);return tt.includes(I)?$[$.length-1]===I?[...$,k]:[...$,I,k]:[...Hn(c,-1,I)??[-1,I],k]})),y(null),u(k)},[m,c,u,s]);rr(()=>{!c||l<0||b.current||r===void 0||r>z1||Ye(c,g,d)===void 0&&L(d)},[c,l,d,g,r,L]),rr(()=>{!c||l>=0||b.current||Vt(c,g).openFork===-1&&L(-1)},[c,l,g,L]);let P=un(w);P.current=w,rr(()=>{if(!m||m.isReopened){_(null);return}_(Zi);let k=setInterval(()=>_(I=>I===null?null:Math.max(0,I-1)),1e3),G=setTimeout(()=>P.current(m.options[0].order,!0),Zi*1e3);return()=>{clearInterval(k),clearTimeout(G)}},[m]);let R=pn(()=>c?Ko(c,g,d,m?.from).map(k=>{if(k.isFork)return{...k,question:xe(c,k.forkFrom)?.modalTitle,answer:k.taken===void 0?void 0:C(k.taken)};let G=o[c.order.indexOf(k.order)];return k.order===void 0||!G?k:{...k,title:ae(G)}}):[],[c,g,d,m?.from,C,o]),z=pn(()=>c?Vt(c,g):null,[c,g]),W=pn(()=>m&&{...m,isStart:m.from===-1},[m]),ee=Re(()=>{let k=z?.scenes.indexOf(d)??-1;z&&k>0&&u(z.scenes[k-1])},[z,d,u]),Le=Re(()=>{b.current||B(d)},[B,d]);return{isInteractive:!!c?.isBranching,chips:R,prompt:W,secondsLeft:v,choiceTimeoutSec:Zi,stepBack:ee,stepForward:Le,choose:w,reopenFork:N,dismissPrompt:T,goTo:u,handleSceneEnd:F}}import{useEffect as B1,useRef as gl}from"react";function Ki({currentSource:t,index:e,onSceneChange:r}){let n=gl(r);n.current=r;let i=gl(null);B1(()=>{if(!t||e<0)return;let s=`${e}:${ae(t)}`;i.current!==s&&(i.current=s,n.current?.(t,e))},[t,e])}import{useEffect as G1,useState as U1}from"react";var X1=500;function Qi(t,e,r){let[n,i]=U1(!1),s=ct(t.mode)?t.mode:null;G1(()=>{(!s||!t.xr.isActive)&&i(!1)},[s,t.xr.isActive]);let a=c=>{r(),i(!0),t.xr.setMode(c).catch(p=>{i(!1),e(Me(p),{phase:"xr",target:c})})},o=()=>{i(!1),t.xr.setMode(ye.PW).catch(c=>{e(Me(c),{phase:"xr",target:ye.PW})})},h=Bi(n&&!t.error,X1)&&t.xr.isActive?s:null;return{enter:a,exit:o,activeScreenMode:h}}import{useRef as V1}from"react";import*as W1 from"three";function q1(t){if(t===!1)return null;let{bannerText:e="EARLY BETA"}=t??{};try{let r=new Pt(W1);return r.bannerText=e,r}catch{return null}}function Ji(t){let e=V1(void 0);return e.current===void 0&&(e.current=q1(t)),e.current}function es(t,e){let{sources:r=[],streaming:n,scenario:i,muted:s=!1,cameraControls:a=!1,sceneSelector:o,moduleFactory:l,onReady:h,onProgress:c,onModeChange:p,onXRStart:d,onXREnd:u,onSceneChange:g,onError:f,eventLogger:m,localFiles:y,xrOverlay:v,xrBackend:_,xrScale:b}=t,x=Ji(v),S=Di(),{interactionError:C,logger:L,reportError:N,clearError:T}=Hi(m,f);yl(()=>{Nr()},[]);let B=H1(()=>{}),{gracia:F,playlist:w}=Wi({containerRef:e.container,muted:s,moduleFactory:l,overlay:x,boundaryRenderer:S,xrBackend:_,xrScale:b,eventLogger:L,onReady:h,onProgress:c,onModeChange:p,onXRStart:d,onXREnd:u,onSceneEnd:(cr,rt)=>B.current(rt)});Yi({isInitialized:F.isInitialized,sources:r,streaming:n,scenario:i,playlist:w,reportError:N});let P=F.isContentReady&&!F.isLoading,{playback:R}=F,z=ji({playlist:w,pack:i,timeLeft:P&&R.duration>0?R.duration-R.currentTime:void 0,onFork:(cr,rt)=>{rt&&R.pause(),L.event?.("scenario_prompt",{from:cr,reopened:rt})},onHold:()=>{R.pause(),F.player?.seek(R.duration)},onChoose:(cr,rt,Kl)=>L.event?.("scenario_choose",{from:cr,to:rt,scenarioName:Kl}),onDismiss:()=>R.play()});B.current=z.handleSceneEnd,yl(()=>{x&&(x.scenario=z.isInteractive?z:null)}),Ki({currentSource:w.currentSource,index:w.index,onSceneChange:g});let{fileInputProps:W,enabled:ee,localLabel:Le,openLocalFile:k}=Xi({localFiles:y,logger:L,reportError:N,playlist:w,clearError:T}),{isFullscreen:G,toggleFullscreen:I}=Ui(e.root,N),{playerError:$,isBlocking:Ie,toast:tt,retry:$l,dismiss:Zl}=Gi({coreError:F.error,interactionError:C,isSceneReady:P,currentSource:w.currentSource,open:F.open,clearError:T}),jl=!$&&!z.prompt&&(!F.isInitialized||!P),_n=Qi(F,N,T);return{contextValue:{gracia:F,playlist:w,scenario:z,config:{sceneSelector:o,cameraControls:a},refs:e,presentation:{isBusy:jl,isSceneReady:P,isBlocking:Ie,playerError:$,toast:tt,retry:$l,dismiss:Zl},shell:{isFullscreen:G,toggleFullscreen:I,localFilesEnabled:ee,fileInputProps:W,openLocalFile:k,localLabel:Le},xr:{enter:_n.enter,exit:_n.exit,activeScreenMode:Ie?null:_n.activeScreenMode}},gracia:F,playlist:w,openLocalFile:k,toggleFullscreen:I}}import{useEffect as xl,useRef as vl,useState as Y1}from"react";import{jsx as oe,jsxs as nr}from"react/jsx-runtime";var $1=t=>{let e=r=>{let n=t.sources[r];return String(n.id??n.url??r)};return{segments:t.sources.map((r,n)=>({key:e(n),isActive:n===t.index})),rows:t.sources.map((r,n)=>({key:e(n),marker:De(r)?oe(Fe,{}):n+1,title:ae(r),isActive:n===t.index,select:()=>t.goTo(n)})),hasPrev:t.hasPrev,hasNext:t.hasNext,prev:t.prev,next:t.next}},Z1=t=>{let e=t.chips.filter(o=>o.order!==void 0||o.isFork),r=e.findIndex(o=>o.isActive),i=e.some(o=>o.isFork&&o.taken===void 0)?t.chips:e,s=0,a=i.map((o,l)=>o.isFork?{key:`fork-${o.forkFrom}`,marker:oe(Oo,{}),title:o.question||"Choose what happens next",detail:o.branchNumber===void 0?"Not chosen":String(o.branchNumber),hint:o.answer,isActive:!!o.isOpen,select:()=>t.reopenFork(o.forkFrom)}:(s+=1,o.order===void 0?{key:`blank-${l}`,marker:s,title:"\u2013",isActive:!1,isBlank:!0,select:()=>{}}:{key:String(o.order),marker:o.label,title:o.title??`Scene ${o.label}`,isActive:!!o.isActive,select:()=>t.goTo(o.order)}));return{segments:i.map((o,l)=>({key:o.order===void 0?`blank-${l}`:String(o.order),isActive:!!o.isActive,isBlank:o.order===void 0,isFork:o.isFork})).filter(o=>!o.isFork),rows:a,hasPrev:r>0&&e.slice(0,r).some(o=>o.order!==void 0),hasNext:r>=0&&r<e.length-1,prev:t.stepBack,next:t.stepForward}},ts=()=>{let{playlist:t,scenario:e}=Y(),r=vl(null),n=vl(t.index),[i,s]=Y1(!1),a=t.currentSource,o=a?ae(a):"Select scene",l=t.total>1,h=e.isInteractive?Z1(e):$1(t);return xl(()=>{n.current!==t.index&&(n.current=t.index,s(!1))},[t.index]),xl(()=>{if(!i)return;let c=p=>{r.current&&!r.current.contains(p.target)&&s(!1)};return document.addEventListener("click",c),()=>document.removeEventListener("click",c)},[i]),nr("div",{ref:r,className:"gr-player__scene",children:[nr("div",{className:"gr-player__scene-inner",children:[nr("button",{className:"gr-player__scene-main",type:"button",disabled:!l,onClick:()=>s(!i),"aria-haspopup":"menu","aria-expanded":i,children:[oe(ko,{}),nr("span",{className:"gr-player__scene-main-copy",children:[oe("span",{className:"gr-player__scene-copy",children:oe("span",{className:"gr-player__scene-label",children:o})}),l&&oe("span",{className:"gr-player__scene-segments","aria-hidden":"true",children:h.segments.map(c=>oe("span",{className:j("gr-player__scene-segment",c.isActive&&"is-active",c.isBlank&&"gr-player__scene-segment--blank")},c.key))})]})]}),oe("button",{className:"gr-player__scene-nav",type:"button",disabled:!h.hasPrev,onClick:()=>h.prev(),"aria-label":"Previous scene",children:oe(Lr,{})}),oe("button",{className:"gr-player__scene-nav",type:"button",disabled:!h.hasNext,onClick:()=>h.next(),"aria-label":"Next scene",children:oe(kr,{})})]}),i&&l&&oe("div",{className:"gr-player__scene-menu",children:h.rows.map(c=>nr("button",{type:"button",className:j("gr-player__scene-item",c.isActive&&"is-active"),disabled:c.isBlank,title:c.hint,"aria-label":c.isBlank?`Scene ${c.marker}, not reached yet`:void 0,onClick:()=>{c.select(),s(!1)},children:[oe("span",{children:c.marker}),oe("strong",{children:c.title}),c.detail&&oe("small",{children:c.detail})]},c.key))})]})};import{jsx as _e,jsxs as rs}from"react/jsx-runtime";var bl=()=>{let{playlist:t}=Y(),e=t.currentSource,r=De(e);return _e("div",{className:"gr-player__scene gr-player__scene--stepper",children:rs("div",{className:"gr-player__scene-inner",children:[_e("button",{className:"gr-player__scene-nav",type:"button",disabled:!t.hasPrev,onClick:()=>t.prev(),"aria-label":"Previous scene",children:_e(Lr,{})}),_e("div",{className:"gr-player__scene-main",children:rs("span",{className:"gr-player__scene-main-copy",children:[r&&e?rs("span",{className:"gr-player__scene-count gr-player__scene-count--local",children:[_e(Fe,{}),_e("span",{className:"gr-player__scene-label",children:ae(e)})]}):_e("span",{className:"gr-player__scene-count",children:t.index>=0?`${t.index+1} of ${t.total}`:`${t.total} scenes`}),_e("span",{className:"gr-player__scene-segments","aria-hidden":"true",children:t.sources.map((n,i)=>_e("span",{className:j("gr-player__scene-segment",i===t.index&&"is-active",De(n)&&"gr-player__scene-segment--local")},n.id??n.url??i))})]})}),_e("button",{className:"gr-player__scene-nav",type:"button",disabled:!t.hasNext,onClick:()=>t.next(),"aria-label":"Next scene",children:_e(kr,{})})]})})};import{useEffect as j1,useRef as K1}from"react";import{jsx as ir}from"react/jsx-runtime";var _l=()=>{let{playlist:t}=Y(),e=K1(null),r=t.index;return j1(()=>{e.current?.querySelector(`.gr-player__scene-tab[data-scene-index="${r}"]`)?.scrollIntoView({block:"nearest",inline:"nearest"})},[r]),ir("div",{className:"gr-player__scene",children:ir("div",{className:"gr-player__scene-inner",children:ir("div",{ref:e,className:"gr-player__scene-tabs-scroll",children:t.sources.map((n,i)=>ir("button",{type:"button","data-scene-index":i,className:j("gr-player__scene-tab",i===t.index&&"is-active",De(n)&&"gr-player__scene-tab--local"),onClick:()=>t.goTo(i),"aria-label":`Open ${ae(n)}`,"aria-current":i===t.index?"true":void 0,children:De(n)?ir(Fe,{}):i+1},n.id??n.url??i))})})})};import{jsx as J1}from"react/jsx-runtime";var Q1={tabs:_l,stepper:bl,menu:ts},dn=()=>{let{config:t,scenario:e}=Y(),{sceneSelector:r=zo}=t,n=e.isInteractive?ts:Q1[r];return J1(n,{})};import{useRef as wl,useState as ef}from"react";import{jsx as fn,jsxs as tf}from"react/jsx-runtime";var ns=({progress:t,duration:e,onSeek:r,disabled:n=!1})=>{let i=wl(null),s=wl(!1),[a,o]=ef(0),l=p=>{if(!i.current)return 0;let d=i.current.getBoundingClientRect();return Math.min(1,Math.max(0,(p.clientX-d.left)/d.width))},h=p=>{e>0&&r(l(p)*e)},c=n?void 0:{onPointerDown(p){s.current=!0,p.currentTarget.setPointerCapture(p.pointerId),h(p)},onPointerMove(p){o(l(p)),s.current&&h(p)},onPointerLeave(){o(0)},onPointerUp(p){s.current=!1,p.currentTarget.releasePointerCapture(p.pointerId)},onPointerCancel(){s.current=!1}};return fn("div",{className:"gr-player__seek-shell","aria-disabled":n||void 0,children:tf("div",{ref:i,className:"gr-player__seek",role:"slider","aria-valuemin":0,"aria-valuemax":Math.max(e,0),"aria-valuenow":Math.round(t*Math.max(e,0)),"aria-disabled":n||void 0,tabIndex:n?-1:0,...c,children:[fn("span",{className:"gr-player__seek-fill",style:{width:`${t*100}%`}}),fn("span",{className:"gr-player__seek-hover",style:{width:`${a*100}%`}}),fn("span",{className:"gr-player__seek-thumb",style:{left:`${t*100}%`}})]})})};import{useRef as mn,useState as Sl}from"react";import{jsx as Ce,jsxs as Rt}from"react/jsx-runtime";var rf=Bt.filter(t=>t>Se&&t<ge),Ml=()=>{let{gracia:t,presentation:e}=Y(),{isSceneReady:r}=e,{speed:n,setSpeed:i}=t.playback,[s,a]=Sl(!1),[o,l]=Sl(0),h=mn(null),c=mn(null),p=mn(!1),d=mn(null);tr(h,s,()=>a(!1));let u=Math.abs(n-ge)>.005,g=Fo(n),f=Ir(n),m=qn(n),y=x=>{p.current&&d.current===x||!p.current&&Math.abs(n-x)<.001||(d.current=x,i(x))},v=x=>{let S=c.current?.getBoundingClientRect();return!S||S.width<=0?0:Math.min(1,Math.max(0,(x.clientX-S.left)/S.width))},_=x=>{let S=v(x);l(S),y(Do(S,!x.altKey))},b=x=>{let S=x.altKey||x.shiftKey?.01:.05,C={ArrowLeft:n-S,ArrowDown:n-S,ArrowRight:n+S,ArrowUp:n+S,Home:Se,End:ge};x.key in C&&(x.preventDefault(),y(Gt(C[x.key])))};return Rt("div",{ref:h,className:"gr-player__speed",children:[Ce(le,{variant:"secondary",className:j("gr-player__button--speed",u&&"is-modified"),onClick:r?()=>a(x=>!x):void 0,"aria-label":`Playback speed ${m}`,"aria-haspopup":"dialog","aria-expanded":s,"aria-disabled":!r||void 0,title:"Playback speed",children:m}),s&&r&&Rt("div",{className:"gr-player__speed-panel",role:"dialog","aria-label":"Playback speed",children:[Rt("div",{className:"gr-player__speed-head",children:[Ce("span",{className:"gr-player__speed-title",children:"Playback speed"}),Rt("div",{className:"gr-player__speed-actions",children:[Ce("span",{className:"gr-player__speed-value",children:m}),Ce("button",{type:"button",className:"gr-player__speed-reset",disabled:!u,onClick:()=>y(ge),children:"Reset"})]})]}),Rt("div",{className:"gr-player__speed-control",children:[Rt("div",{ref:c,className:j("gr-player__speed-track",g!==null&&"is-snapped"),role:"slider","aria-label":"Playback speed","aria-valuemin":Se,"aria-valuemax":ge,"aria-valuenow":Gt(n),"aria-valuetext":m,tabIndex:0,onPointerDown:x=>{p.current=!0,x.currentTarget.setPointerCapture(x.pointerId),_(x)},onPointerMove:x=>{l(v(x)),p.current&&_(x)},onPointerLeave:()=>l(0),onPointerUp:x=>{p.current=!1,d.current=null,x.currentTarget.hasPointerCapture(x.pointerId)&&x.currentTarget.releasePointerCapture(x.pointerId)},onPointerCancel:()=>{p.current=!1,d.current=null},onDoubleClick:()=>y(ge),onKeyDown:b,children:[Ce("span",{className:"gr-player__speed-fill",style:{width:`${f*100}%`}}),Ce("span",{className:"gr-player__speed-hover",style:{width:`${o*100}%`}}),rf.map(x=>Ce("span",{className:j("gr-player__speed-divider",g===x&&"is-snapped"),style:{left:`${Ir(x)*100}%`}},x)),Ce("span",{className:"gr-player__speed-thumb",style:{left:`clamp(2.5px, ${f*100}%, calc(100% - 2.5px))`}})]}),Ce("div",{className:"gr-player__speed-scale",children:Bt.map(x=>Ce("button",{type:"button",className:j("gr-player__speed-mark",x===ge&&"is-edge-right",g===x&&"is-active"),style:{left:`${Ir(x)*100}%`},onClick:()=>y(x),children:qn(x)},x))})]})]})]})};import{jsx as de,jsxs as is}from"react/jsx-runtime";function nf(t,e){return e>0?Math.min(1,Math.max(0,t/e)):0}var El=()=>{let{gracia:t,playlist:e,presentation:r,shell:n}=Y(),{isSceneReady:i}=r,{isFullscreen:s,toggleFullscreen:a}=n,{playback:o}=t,l=nf(o.currentTime,o.duration);return is("div",{className:"gr-player__controls",children:[de(le,{className:"gr-player__button--play",onClick:i?()=>o.togglePlay():void 0,"aria-label":o.isPlaying?"Pause":"Play","aria-disabled":!i||void 0,children:o.isPlaying?de(To,{}):de(Eo,{})}),de(dn,{}),e.hasAudio&&de(ze,{className:"gr-player__mute",onClick:i?()=>o.toggleMute():void 0,"aria-label":o.isMuted?"Unmute":"Mute","aria-disabled":!i||void 0,children:o.isMuted?de(Po,{}):de(Ro,{})}),is("div",{className:"gr-player__seek-group",children:[de(ns,{progress:l,duration:o.duration,onSeek:h=>o.seek(h),disabled:!i}),is("div",{className:"gr-player__time",children:[de("span",{className:"gr-player__time-current",children:$n(o.currentTime)}),de("span",{className:"gr-player__time-total",children:$n(o.duration)})]})]}),e.currentSource?.slowMo&&de(Ml,{}),de(ze,{variant:["icon","secondary"],className:"gr-player__fullscreen",onClick:a,"aria-label":s?"Exit fullscreen":"Enter fullscreen","aria-pressed":s,title:s?"Exit fullscreen":"Enter fullscreen",children:de(Ao,{active:s})})]})};import{useEffect as sf,useRef as of,useState as af}from"react";import{jsx as sr,jsxs as ss}from"react/jsx-runtime";var Tl=()=>{let{gracia:t,config:e,presentation:r}=Y(),{isSceneReady:n,isBlocking:i}=r,[s,a]=af(!1),o=of(null),l=e.cameraControls&&n&&!i&&!ct(t.mode);if(sf(()=>{l||a(!1)},[l]),tr(o,s,()=>a(!1)),!l)return null;let{controlsType:h,setControls:c}=t.camera;return ss("div",{ref:o,className:"gr-player__camera-control",children:[sr(ze,{className:"gr-player__button--camera",onClick:()=>a(p=>!p),"aria-label":"Camera controls","aria-expanded":s,title:"Camera controls",srLabel:"Camera controls",children:sr(Co,{})}),s&&ss("div",{className:"gr-player__camera-panel",role:"menu","aria-label":"Camera controls",children:[sr("div",{className:"gr-player__camera-title",children:"Camera"}),Io.map(p=>ss("button",{className:j("gr-player__camera-option",p.type===h&&"is-active"),type:"button",role:"menuitemradio","aria-checked":p.type===h,onClick:()=>c(p.type),children:[sr("span",{className:"gr-player__camera-label",children:p.label}),sr("span",{className:"gr-player__camera-hint",children:p.hint})]},p.type))]})]})};import{jsx as or,jsxs as cf}from"react/jsx-runtime";var os=({className:t})=>{let{gracia:e,presentation:r,xr:n}=Y(),{isSceneReady:i,isBlocking:s}=r,{enter:a}=n;if(s)return null;let o=e.xr.arSupported?ye.AR:e.xr.vrSupported?ye.VR:null;if(!o)return null;let l=o===ye.AR;return or("div",{className:["gr-player__xr-actions",t].filter(Boolean).join(" "),children:or(lf,{active:e.mode===o,disabled:!i,icon:l?or(Cr,{}):or(Rr,{}),label:l?"View in AR":"Play in VR",mode:o,onEnter:a})})},lf=({active:t,disabled:e,icon:r,label:n,mode:i,onEnter:s})=>cf(le,{className:"gr-player__button--xr",onClick:e?void 0:()=>s(i),"aria-disabled":e||void 0,"aria-pressed":t||void 0,title:n,children:[or("span",{children:n}),r]});import{jsx as Ct,jsxs as as}from"react/jsx-runtime";var Pl=()=>{let{gracia:t,playlist:e,refs:r,presentation:n,shell:i}=Y(),{isBlocking:s}=n,{localFilesEnabled:a,openLocalFile:o,localLabel:l}=i,{hasInteracted:h,resetView:c}=zi(r.container,e.index,t.camera);return as("div",{className:"gr-player__top",children:[as("div",{className:"gr-player__top-left",children:[a&&Ct(ze,{className:"gr-player__button--local",onClick:o,"aria-label":l,title:l,srLabel:"Open local file",children:Ct(Fe,{})}),Ct(os,{className:"gr-player__xr-actions--desktop"})]}),as("div",{className:"gr-player__top-right",children:[Ct(Tl,{}),Ct(os,{className:"gr-player__xr-actions--mobile"}),!s&&h&&Ct(le,{variant:"secondary",className:"gr-player__reset",onClick:c,children:"Reset View"})]})]})};import{jsx as ls,jsxs as Rl}from"react/jsx-runtime";var gn=()=>{let{presentation:t}=Y(),{isBlocking:e,toast:r}=t;return Rl("div",{className:"gr-player__overlay",children:[ls(Pl,{}),!e&&Rl("div",{className:"gr-player__bottom",children:[r&&ls(Zn,{message:r.title}),ls(El,{})]})]})};import{jsx as Je}from"react/jsx-runtime";var Cl=({onExit:t})=>Je(le,{className:"gr-player__xr-exit",onClick:t,children:"Back to 2D"}),Ll=({onExit:t})=>Je(ht,{icon:Je(Cr,{}),title:"Running in AR",body:"View the scene in AR mode on your device",action:Je(Cl,{onExit:t}),className:"gr-player__xr-active",role:"status",ariaLive:"polite"}),kl=({onExit:t})=>Je(ht,{icon:Je(Rr,{}),title:"Running in VR",body:"Put on your VR-headset and explore the scene",action:Je(Cl,{onExit:t}),className:"gr-player__xr-active",role:"status",ariaLive:"polite"}),cs={ar:Ll,vr:kl};import{Fragment as hf,jsx as Lt,jsxs as pf}from"react/jsx-runtime";var hs=()=>{let{gracia:t,presentation:e,xr:r}=Y(),{isBusy:n,isBlocking:i,playerError:s}=e,{retry:a}=e,{activeScreenMode:o,exit:l}=r,h=o?cs[o]:null;return pf(hf,{children:[n&&Lt(Kn,{}),i&&s&&Lt(jn,{title:s.title,body:s.body,detail:s.cause.message,action:s.recoverable?Lt(le,{className:"gr-player__state-action",onClick:a,children:"Try again"}):void 0}),h&&Lt(h,{onExit:l}),!n&&t.isRebuffering&&Lt("div",{className:"gr-player__rebuffer-spinner",children:Lt("div",{className:"gr-player__spinner"})})]})};import{useId as df}from"react";var Al='data:image/svg+xml,<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">%0A<g id="Frame 2087329768">%0A<path id="Vector" d="M3.58369 22L2 20.4163L10.4163 12L2 3.58369L3.58369 2L12 10.4163L20.4163 2L22 3.58369L13.5837 12L22 20.4163L20.4163 22L12 13.5837L3.58369 22Z" fill="%23E9F2FF" fill-opacity="0.3" style="fill:%23E9F2FF;fill:color(display-p3 0.9137 0.9490 1.0000);fill-opacity:0.3;"/>%0A</g>%0A</svg>%0A';import{jsx as kt,jsxs as ps}from"react/jsx-runtime";var us=()=>{let{gracia:t,scenario:e}=Y(),{prompt:r,secondsLeft:n,choiceTimeoutSec:i,choose:s,dismissPrompt:a}=e,o=df();return!r||ct(t.mode)?null:kt("div",{className:"gr-player__prompt",children:ps("div",{className:"gr-player__prompt-panel",role:"dialog","aria-modal":"true","aria-labelledby":o,children:[ps("div",{className:"gr-player__prompt-head",children:[kt("h2",{id:o,className:"gr-player__prompt-title",children:r.title||"Choose what happens next"}),r.isReopened&&kt("button",{type:"button",className:"gr-player__prompt-close",onClick:a,"aria-label":"Close",children:kt("img",{src:Al,width:"24",height:"24",alt:""})})]}),ps("div",{className:"gr-player__prompt-options",children:[n!==null&&kt("div",{className:"gr-player__prompt-countdown",style:{width:`${n/i*100}%`},"aria-hidden":"true"}),r.options.map(l=>kt("button",{type:"button",className:j("gr-player__prompt-option",l.order===r.selected&&"is-selected"),onClick:()=>s(l.order),children:l.label},l.order))]})]})})};import{jsx as At,jsxs as yf}from"react/jsx-runtime";var gf=[],ar=ff(function(e,r){let{controls:n=!0,className:i,style:s,children:a,sources:o=gf,...l}=e,h=Ol(null),c=Ol(null),{contextValue:p,gracia:d,playlist:u,openLocalFile:g,toggleFullscreen:f}=es({...l,sources:o},{root:h,container:c}),{presentation:m,shell:y}=p,{isBusy:v}=m,{isFullscreen:_}=y;return mf(r,()=>({gracia:d,playlist:u,get cameraControlsType(){return d.camera.controlsType},play:()=>d.playback.play(),pause:()=>d.playback.pause(),seek:b=>d.playback.seek(b),open:b=>d.open(typeof b=="string"?{url:b,label:"Scene"}:b),close:()=>d.close(),next:()=>u.next(),prev:()=>u.prev(),goTo:b=>u.goTo(b),resetCamera:()=>d.camera.reset(),setCameraControls:b=>d.camera.setControls(b),setMode:b=>d.xr.setMode(b),toggleFullscreen:f,openLocalFile:g}),[d,g,u,f]),At(Qn,{value:p,children:yf("section",{ref:h,className:j("gr-player",i,{"gr-player--loading":v,"gr-player--ready":d.isContentReady,"gr-player--scenes-single":u.total<=1,"gr-player--scenes-multiple":u.total>1,"gr-player--fullscreen":_,"gr-player--error":m.isBlocking}),style:s,children:[At("div",{ref:c,className:"gr-player__canvas"}),At("input",{className:"gr-player__file-input",type:"file",...y.fileInputProps}),At(hs,{}),n&&At(gn,{}),At(us,{}),typeof a=="function"?a({gracia:d,playlist:u}):a]})})});import{createRef as xf}from"react";import{flushSync as vf}from"react-dom";import{createRoot as bf}from"react-dom/client";import{jsx as _f}from"react/jsx-runtime";function Il(t,e){let r=xf(),n=bf(t),i=e,s=!0,a=()=>{vf(()=>{n.render(_f(ar,{...i,ref:r}))})};return a(),{get player(){return r.current},update(o){s&&(i=o,a())},unmount(){s&&(s=!1,r.current?.close(),n.unmount())},async openLocalFile(){await r.current?.openLocalFile()}}}import{Box3 as Xl,BufferGeometry as Ff,Float32BufferAttribute as Df,Matrix4 as Vl,Mesh as zf,MeshBasicMaterial as Bf,Quaternion as Gf,Sphere as Uf,Vector3 as et,Vector4 as Wl}from"three";var Nl=["pointerdown","keydown","touchend"];function lr(t){if(!t)return null;if(t.type==="AudioListener")return t;let e=t.children;if(!Array.isArray(e))return null;for(let r=0;r<e.length;r++){let n=lr(e[r]);if(n)return n}return null}var yn=class{#e;#n;#t;#r=null;#i=null;#s=null;#o=null;#l=!1;constructor(e,{audioListener:r=null,autoAudio:n=!0}={}){this.#e=e,this.#t=r,this.#n=n}get listener(){return this.#t??this.#r}setListener(e){this.#t=e??null,this.#r=null,this.#n&&this.#c()&&this.#p(this.#t)}sync(e,r,n,i=null){let s=this.#a(r,n,i);return this.#n&&this.#c()&&(s?.context?(this.#p(s),s.context.state==="suspended"&&this.#d(e?.domElement)):this.#e.hasSounds&&(e?.xr?.isPresenting?this.#f():this.#d(e?.domElement))),s?(s.updateMatrixWorld?.(),s.matrixWorld.elements):(i??n).matrixWorld.elements}unlock(){if(this.#l||!this.#n||!this.#c())return;let e=this.listener;if(e?.context){this.#p(e),e.context.state==="suspended"&&e.context.resume?.().catch(()=>{});return}(this.#e.hasSounds||this.#s)&&this.#f()}dispose(){this.#l=!0,this.#u(),this.#e&&this.#i&&this.#e.audio===this.#i&&(this.#e.audio=null),this.#i=null,this.#s?.close?.().catch(()=>{}),this.#s=null,this.#r=null}#c(){return!this.#e.audio||this.#e.audio===this.#i}#a(e,r,n){if(this.#t)return this.#t;let i=this.#r;return i&&(this.#h(i,r,e)||n&&i.parent)?i:(this.#r=lr(r)??(n&&n!==r?lr(n):null)??lr(r?.parent)??lr(e),this.#r)}#h(e,r,n){let i=e;for(;i;){if(i===r||i===n)return!0;i=i.parent}return!1}#p(e){if(!e?.context)return;let r=e.getInput?.()??e.gain??e.context.destination;if(this.#i&&this.#i.context===e.context&&this.#i.destination===r){this.#e.audio=this.#i;return}this.#s?.close?.().catch(()=>{}),this.#s=null,this.#i={context:e.context,destination:r},this.#e.audio=this.#i}#f(){if(!this.#s){let e=globalThis.AudioContext;if(!e)return;try{this.#s=new e}catch{return}}this.#s.state==="suspended"&&this.#s.resume?.().catch(()=>{}),(!this.#i||this.#i.context!==this.#s)&&(this.#i={context:this.#s,destination:this.#s.destination}),this.#e.audio=this.#i}#d(e){let r=e??(typeof window<"u"?window:null);if(!(!r?.addEventListener||this.#o===r)){this.#u(),this.#o=r;for(let n of Nl)r.addEventListener(n,this.#m,{passive:!0})}}#u(){let e=this.#o;if(e){for(let r of Nl)e.removeEventListener(r,this.#m);this.#o=null}}#m=()=>{this.unlock();let e=this.#i?.context??this.listener?.context;e&&e.state!=="suspended"&&this.#u()}};import{LessEqualDepth as wf,NoBlending as Fl,NormalBlending as Sf}from"three";function ds(t,e,r,n,i){if(n&&r.viewport){let a=r.viewport;return{x:a.x,y:a.y,width:a.z,height:a.w}}if(t.getCurrentViewport){let a=t.getCurrentViewport(i.vp);return{x:a.x,y:a.y,width:a.z,height:a.w}}let s=e.getParameter(e.VIEWPORT);return s?{x:s[0],y:s[1],width:s[2],height:s[3]}:null}function fs(t,e){if(zl(t))return null;let r=t.getScissorTest?t.getScissorTest():e.isEnabled?.(e.SCISSOR_TEST);return{rt:t.getRenderTarget?.()??null,face:t.getActiveCubeFace?.()??0,mip:t.getActiveMipmapLevel?.()??0,scissor:r?e.getParameter(e.SCISSOR_BOX):null}}function ms(t,e,{saved:r,viewport:n,splats:i,uploaded:s,scratch:a}){if(!zl(t)){Ef(t,r,n,a);return}let{state:o}=t;o.useProgram(null),o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.depth.setFunc(wf),i?(o.buffers.color.setMask(!0),o.disable(e.CULL_FACE),o.buffers.stencil.setTest(!1),o.setBlending(Sf,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,!0),o.setBlending(Fl),Dl(o,e,4),s&&Mf(o,e)):(o.setBlending(Fl),Dl(o,e,1)),o.viewport(a.vp.set(n.x,n.y,n.width,n.height))}function zl(t){let e=t.state;return!!(e?.useProgram&&e.buffers?.depth&&e.buffers?.color&&e.buffers?.stencil&&e.setBlending&&e.activeTexture&&e.unbindTexture)}function Dl(t,e,r){t.activeTexture(e.TEXTURE0+r);for(let n=r-1;n>=0;n--)t.activeTexture(e.TEXTURE0+n),t.unbindTexture()}function Mf(t,e){t.pixelStorei&&(t.pixelStorei(e.UNPACK_ALIGNMENT,1),t.pixelStorei(e.UNPACK_ROW_LENGTH,0),t.pixelStorei(e.UNPACK_SKIP_ROWS,0),t.pixelStorei(e.UNPACK_SKIP_PIXELS,0),t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1))}function Ef(t,e,r,n){t.resetState?.(),e?.rt&&t.setRenderTarget?.(e.rt,e.face,e.mip),t.state?.viewport?.(n.vp.set(r.x,r.y,r.width,r.height)),e?.scissor&&(t.state?.scissor?.(n.scissor.set(e.scissor[0],e.scissor[1],e.scissor[2],e.scissor[3])),t.state?.setScissorTest?.(!0))}import{Color as Tf}from"three";var gs=Symbol("gracia.wgpuPass"),Pf=16,Rf=4,Cf=2,Lf=`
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
@fragment fn resolveRev(@builtin(position) pos: vec4<f32>) -> @builtin(frag_depth) f32 { return resolve(pos, true); }`,kf=t=>t==="depth24plus-stencil8"||t==="depth32float-stencil8",ys=(t,e,r="all")=>t.createView({dimension:"2d",baseArrayLayer:e,arrayLayerCount:1,aspect:r});function xs(t){t&&(t.pipeline=null,Array.isArray(t.bindingGroups)&&(t.bindingGroups.length=0))}function Af(t){let e=typeof MessageChannel=="function"?new MessageChannel:null;e?.port1.unref?.(),e?.port2.unref?.();let r=null,n=!1,i=()=>{if(n||!r)return;let s=r;r=null,t(s)};return e&&(e.port1.onmessage=i),{schedule(s){n||(r=s,e?e.port2.postMessage(0):setTimeout(i,0))},flush:i,filter(s){r&&(r=r.filter(s),r.length||(r=null))},clear(){r=null},cancel(){n=!0,r=null,e?.port1.close(),e?.port2.close()}}}function xn(t){if(t.viewport&&t.viewportValue){let e=t.viewportValue;return{x:e.x,y:e.y,width:e.z,height:e.w}}return{x:0,y:0,width:t.width,height:t.height}}function Of(t){return t?.isArrayCamera&&t.cameras?.length>=2?t.cameras:null}function Gl(t,e,r){if(!r)return[xn(e)];let n=e.renderTarget;if(n?.texture?.isArrayTexture&&(n.texture.image?.depth??1)>1)return r.map(()=>xn(e));let i=!n||n.isPostProcessingRenderTarget?t.getPixelRatio?.()??1:1;return r.map(({viewport:s})=>s?{x:Math.floor(s.x*i),y:Math.floor(s.y*i),width:Math.floor(s.z*i),height:Math.floor(s.w*i)}:xn(e))}function Bl({renderer:t,rc:e,camera:r,cams:n,player:i,model:s,listener:a,colorFormat:o,pipelined:l}){if(n){let d=n[0].viewport?.z>0?n[0].viewport.z:e.width,u=n[0].viewport?.w>0?n[0].viewport.w:e.height;return d<=0||u<=0?null:i.prepare({width:d,height:u,model:s,listener:a,colorFormat:o,pipelined:l,camera:{pose:n[0].matrixWorld.elements,projection:n[0].projectionMatrix.elements,rightPose:n[1].matrixWorld.elements,rightProjection:n[1].projectionMatrix.elements}})?{width:d,height:u}:null}t.xr?.isPresenting||r.updateMatrixWorld();let{width:h,height:c}=xn(e);return h<=0||c<=0?null:i.prepare({width:h,height:c,model:s,listener:a,colorFormat:o,pipelined:l,camera:{pose:r.matrixWorld.elements,projection:r.projectionMatrix.elements}})?{width:h,height:c}:null}function If(t,e,r){if(e.storeMultisampledDepthBuffer!==!1)return;e.storeMultisampledDepthBuffer=!0;let n=t.getOutputRenderTarget?.();n&&(n.storeMultisampledDepthBuffer=!0);for(let i of r.layerDescriptors??[])i.depthStencilAttachment&&(i.depthStencilAttachment.depthStoreOp="store")}function Nf({renderer:t,rc:e,rcData:r,cams:n,player:i,target:s}){if(n&&r.bundleEncoders?.length){let o=Math.min(n.length,r.bundleEncoders.length);for(let l=0;l<o;l++)i.draw({bundle:r.bundleEncoders[l],eye:l,...s}),xs(r.bundleSets?.[l]);return!0}if(!r.currentPass)return!0;let a=Gl(t,e,n);for(let o=0;o<a.length;o++)i.draw({pass:r.currentPass,eye:o,viewport:a[o],...s});return xs(r.currentSets),!0}var vs=class{#e;#n=null;#t=[];#r=null;#i=null;#s=null;#o=null;#l=new Map;#c=new WeakMap;#a=new WeakMap;constructor(e){this.#e=e}prepare(e,r,n,i,s,a){let o=r?e.backend.get?.(r):null,l=o?.msaaTextures?.[0]??o?.texture;if(!l)return null;if((l.sampleCount??1)<=1){let u=this.#a.get(l);(!u||u.length!==n)&&(u=Array.from({length:n},(f,m)=>ys(l,m)),this.#a.set(l,u));let g=l.format??o.format??(a?"depth32float":"depth24plus");return{views:u,format:g,width:l.width??i,height:l.height??s}}let h=globalThis.GPUTextureUsage?.TEXTURE_BINDING??Rf;if(((l.usage??h)&h)===0)return null;let c=a?"depth32float":"depth24plus";this.#h(i,s,n,c);let p=this.#p(c,a),d=this.#e.createCommandEncoder({label:"GraciaDepthResolve"});for(let u=0;u<n;u++){let g=o.msaaTextures?.[u]??o.texture,f=this.#c.get(g);f||(f=this.#e.createBindGroup({layout:this.#s,entries:[{binding:0,resource:ys(g,0,"depth-only")}]}),this.#c.set(g,f));let m=d.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:this.#t[u],depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:a?0:1}});m.setPipeline(p),m.setBindGroup(0,f),m.draw(3),m.end()}return this.#e.queue.submit([d.finish()]),{views:this.#t,format:c,width:i,height:s}}#h(e,r,n,i){this.#n&&this.#n.width===e&&this.#n.height===r&&this.#t.length===n&&this.#r===i||(this.dispose(),this.#r=i,this.#n=this.#e.createTexture({label:"GraciaResolvedDepth",size:{width:e,height:r,depthOrArrayLayers:n},format:i,usage:globalThis.GPUTextureUsage?.RENDER_ATTACHMENT??Pf}),this.#t=Array.from({length:n},(s,a)=>ys(this.#n,a)))}#p(e,r){let n=`${e}|${r?1:0}`,i=this.#l.get(n);if(i)return i;if(!this.#s){let s=globalThis.GPUShaderStage?.FRAGMENT??Cf;this.#s=this.#e.createBindGroupLayout({entries:[{binding:0,visibility:s,texture:{sampleType:"depth",multisampled:!0}}]}),this.#o=this.#e.createPipelineLayout({bindGroupLayouts:[this.#s]}),this.#i=this.#e.createShaderModule({code:Lf})}return i=this.#e.createRenderPipeline({label:"GraciaDepthResolve",layout:this.#o,vertex:{module:this.#i,entryPoint:"vs"},fragment:{module:this.#i,entryPoint:r?"resolveRev":"resolveStd",targets:[]},depthStencil:{format:e,depthWriteEnabled:!0,depthCompare:"always"}}),this.#l.set(n,i),i}dispose(){this.#n?.destroy?.(),this.#n=null,this.#t=[],this.#r=null}},bs=class t{#e;#n;#t;#r;#i=new Tf;#s;#o;#l;#c=new Set;#a=[];#h=null;#p=null;#f=!1;#d=null;#u=null;#m=null;#g=new WeakMap;#b=new Set;#y=new Map;#_=!1;static acquire(e,r){let n=e[gs];return n||(n=new t(e),e[gs]=n),n.#c.add(r),r.trackRendererPass(n),n}constructor(e){this.#e=e,this.#n=e.backend.device,this.#t=new vs(this.#n),this.#r=Af(r=>{for(let{player:n,width:i,height:s}of r)n.preprocess?.(i,s,!1)}),this.#s=e._renderOutputLayers,e._renderOutputLayers=(r,n)=>this.#S(this.#s,r,n),this.#o=typeof e._renderScene=="function"?e._renderScene:null,this.#o&&(e._renderScene=(r,n,i=!0)=>this.#C(this.#o,r,n,i)),this.#l=typeof e.backend.beginRender=="function"?e.backend.beginRender:null,this.#l&&(e.backend.beginRender=r=>this.#R(this.#l,r))}flushDeferred(){this.#r.flush()}enqueue(e,r){if(!this.#y.has(e)){let n=()=>this.#x();this.#y.set(e,n),e.addEventListener?.("dispose",n)}this.#h!==e&&(this.#a=[],this.#h=e),this.#a.push(r)}releaseOwner(e){this.#c.delete(e),this.#a=this.#a.filter(r=>r.player!==e.player),this.#r.filter(r=>r.player!==e.player),this.#c.size===0&&this.dispose()}dispose(){if(this.#_)return;this.#_=!0,this.#r.cancel(),this.#w(),this.#d=null,this.#m=null,this.#a=[],this.#h=null,this.#x();for(let[r,n]of this.#y)r.removeEventListener?.("dispose",n);this.#y.clear();let e=this.#e;e._renderOutputLayers=this.#s,this.#o&&(e._renderScene=this.#o),this.#l&&(e.backend.beginRender=this.#l),delete e[gs]}#x(){this.#r.clear(),this.#t.dispose(),this.#p=null;for(let e of this.#b)e.dispose?.();this.#b.clear()}#R(e,r){let n=this.#e.backend,i=this.#d;if(!i||r.fullscreenPass!==!0||r.width&&i.width!==r.width||r.height&&i.height!==r.height)return e.call(n,r);let s=i.views.length>1?r.activeCubeFace??0:0,a=i.views[s];if(!a)return e.call(n,r);let o={view:a,depthReadOnly:!0,...i.stencil&&{stencilReadOnly:!0}},l=this.#n,h=l.createCommandEncoder;l.createCommandEncoder=(...c)=>{let p=h.apply(l,c),d=p.beginRenderPass;return p.beginRenderPass=u=>d.call(p,{...u,depthStencilAttachment:o}),p};try{e.call(n,r)}finally{l.createCommandEncoder=h}this.#u={rc:r,depth:r.depth,stencil:r.stencil,depthTexture:r.depthTexture},r.depth=!0,r.stencil=i.stencil,r.depthTexture=null,this.#m=i.format}#w(){let e=this.#u;e&&(this.#u=null,e.rc.depth=e.depth,e.rc.stencil=e.stencil,e.rc.depthTexture=e.depthTexture)}#C(e,r,n,i){let s=this.#e;if(!(i!==!1&&!s.xr?.isPresenting&&this.#p!==null&&(s.autoClear===!1||s.autoClearColor===!1)))return e.call(s,r,n,i);let o={auto:s.autoClear,color:s.autoClearColor,depth:s.autoClearDepth,stencil:s.autoClearStencil,alpha:s.getClearAlpha?.()??1};s.getClearColor?.(this.#i),s.autoClear=!0,s.autoClearColor=!0,o.auto||(s.autoClearDepth=!1,s.autoClearStencil=!1),s.setClearColor?.(0,0),this.#f=!0;try{return e.call(s,r,n,i)}finally{this.#f=!1,s.setClearColor?.(this.#i,o.alpha),s.autoClear=o.auto,s.autoClearColor=o.color,s.autoClearDepth=o.depth,s.autoClearStencil=o.stencil}}#v(e){if(!e?.material?.clone)return e;let r=this.#g.get(e);if(r)r.material.fragmentNode!==e.material.fragmentNode&&(r.material.fragmentNode=e.material.fragmentNode,r.material.needsUpdate=!0);else{let n=e.material.clone();n.transparent=!0,n.premultipliedAlpha=!0,n.depthTest=!1,n.depthWrite=!1,r=new e.constructor(n),this.#g.set(e,r),this.#b.add(n)}return r}#S(e,r,n){let i=this.#h===n&&this.#a.length>0,s=this.#f?this.#v(r):r;if(!i){this.#f||(this.#p=null),e.call(this.#e,s,n);return}let a=this.#a;this.#a=[],this.#h=null,this.#p=n;let o=n.texture?.isArrayTexture?Math.max(1,n.texture.image?.depth??1):1,l=this.#t.prepare(this.#e,a[0].depthTexture,o,n.width,n.height,a[0].reversedDepth);s?.material&&(s.material.depthTest=!1,s.material.depthWrite=!1,s.material.stencilWrite=!1,s.material.stencilWriteMask=0),this.#d=l?{...l,stencil:kf(l.format)}:null,this.#m=null;let h=s.onAfterRender;s.onAfterRender=(...c)=>{h?.apply(s,c);let p=this.#m;this.#m=null,this.#w(),this.#E(o>1?this.#e._activeCubeFace??0:0,o,a,p)};try{e.call(this.#e,s,n)}finally{s.onAfterRender=h,this.#d=null,this.#m=null,this.#w()}if(this.#e.xr?.isPresenting)this.#r.schedule(a);else for(let{player:c}of a)c.preprocess?.(0,0,!1)}#E(e,r,n,i){let s=this.#e._currentRenderContext,a=s?this.#e.backend.get?.(s):null,o=a?.currentPass;if(!o)return;let l=this.#e.backend.utils,h=l?.getCurrentColorFormat?.(s)??"bgra8unorm",c=i??l?.getCurrentDepthStencilFormat?.(s)??null,p=l?.getSampleCountRenderContext?.(s)??(s.sampleCount||1);for(let d of n){let u=r>1?e:0,g=r>1?e+1:d.viewports.length;for(let f=u;f<g;f++)d.player.draw({pass:o,eye:f,viewport:d.viewports[f]??d.viewports[0],colorFormat:h,depthFormat:c,sampleCount:p,reversedDepth:d.reversedDepth})}xs(a.currentSets)}};function Ul({renderer:t,camera:e,player:r,coord:n,model:i,listener:s}){let a=t.backend,o=t._currentRenderContext,l=o?a.get?.(o):null;if(!l||!n.claimWebGPUEncoder(l.encoder))return!1;let h=Of(e),c=o.renderTarget,p=!!t.reversedDepthBuffer;if(!!c?.isPostProcessingRenderTarget&&typeof t._renderOutputLayers=="function"&&!!a.device){let y=bs.acquire(t,n),v=!!t.xr?.isPresenting;v&&y.flushDeferred(),If(t,c,l);let _=Bl({renderer:t,rc:o,camera:e,cams:h,player:r,model:i,listener:s,colorFormat:"rgba8unorm",pipelined:v});return _&&y.enqueue(c,{player:r,width:_.width,height:_.height,viewports:Gl(t,o,h),reversedDepth:p,depthTexture:o.depthTexture??c.depthTexture??null}),!0}let u=a.utils,g=u?.getCurrentColorFormat?.(o)??"bgra8unorm",f=u?.getCurrentDepthStencilFormat?.(o)??null,m=u?.getSampleCountRenderContext?.(o)??(o.sampleCount||1);return Bl({renderer:t,rc:o,camera:e,cams:h,player:r,model:i,listener:s,colorFormat:g,pipelined:!1})?Nf({renderer:t,rc:o,rcData:l,cams:h,player:r,target:{colorFormat:g,depthFormat:f,sampleCount:m,reversedDepth:p}}):!0}var Yl=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),_s=Symbol("gracia.threeCoord");function Xf(t){let e=typeof t=="string"?{url:t}:{...t};if(e.type)return e;let r=(e.file?.name??e.url??"").split(/[?#]/)[0].toLowerCase();return r.endsWith(".sog")?e.type="static":r.endsWith(".grv")&&(e.type="grv"),e}function vn(t){for(let e=t;e;e=e.parent)if(!e.visible)return!1;return!0}function ql(t){let e=t;for(;e.parent;)e=e.parent;return e}function Hl(t,e){let r=!1;for(let n=t;n;n=n.parent){if(!n.visible)return!1;n===e&&(r=!0)}return r}var ws=class t{player;scratch={vp:new Wl,scissor:new Wl};#e=new Set;#n=new Set;#t=null;#r=null;#i=-1;#s=null;#o=null;#l=null;#c=null;static attach(e,r){let n=e[_s];return n||(n=new t(e),e[_s]=n),n.#e.add(r),n}constructor(e){this.player=e}trackRendererPass(e){this.#n.add(e)}detach(e){if(this.#e.delete(e),!(this.#e.size>0)){for(let r of this.#n)r.releaseOwner(this);this.#n.clear(),this.#t=null,this.#s=null,this.#l=null,delete this.player[_s]}}claimWebGPUEncoder(e){return e&&this.#t===e?!1:(e&&(this.#t=e),!0)}claimWebGLFrame(e,r,n){return this.#r===e&&this.#i===r&&this.#s===n?!1:(this.#r=e,this.#i=r,this.#s=n,!0)}claimWebGLStereo(e,r){return(e!==null?this.#o===e:r>0)?!1:(this.#o=e,!0)}clearWebGLStereo(){this.#o=null}claimWebGLShadow(e,r){return this.#l===e&&this.#c===r?!1:(this.#l=e,this.#c=r,!0)}syncPeers(e,r,n){let i=e&&Hl(r,e)?e:ql(r).isScene?ql(r):null,s=!1;for(let a of this.#e){if(!a.object)continue;s=!0;let o=i?Hl(a,i):vn(a);a.syncObject(o)}return s?Yl:n}},bn=class extends zf{isSplatsObject=!0;#e;#n;#t=null;#r;#i;#s=new Vl;#o=!1;#l=1;#c=!0;#a=null;#h=0;#p=Promise.resolve(null);#f=!1;constructor(e,{source:r=null,audioListener:n=null,autoAudio:i=!0,enableMesh:s=!1,visibility:a=1,autoPlay:o=!0}={}){let l=new Ff;l.setAttribute("position",new Df([0,0,0,0,0,0,0,0,0],3)),l.setDrawRange(0,0),super(l,new Bf({colorWrite:!1,depthWrite:!1,transparent:!0})),this.#e=e,this.#n=ws.attach(e,this),this.#r=new yn(e,{audioListener:n,autoAudio:i}),this.#c=o,this.frustumCulled=!1,this.renderOrder=1e3,this.visibility=a,this.enableMesh=s,this.onBeforeRender=this.#g,this.onBeforeShadow=this.#m,this.addEventListener("removed",()=>this.#t?.setVisibility(0)),this.addEventListener("added",()=>{this.#t&&this.syncObject(vn(this))}),r&&this.load(r)}get enableMesh(){return this.#o}set enableMesh(e){this.#o=!!e,this.castShadow=this.#o}get visibility(){return this.#l}set visibility(e){this.#l=Math.min(1,Math.max(0,Number.isFinite(e)?e:1)),this.#t&&this.#t.setVisibility(vn(this)?this.#l:0)}get player(){return this.#e}get object(){return this.#t}get ready(){return this.#p}get audioListener(){return this.#r.listener}get isVideo(){return this.#t?this.#t.isVideo:this.#e.duration>0}get isReady(){return this.#t?this.#t.isReady:this.#e.isReady}get isBuffering(){return this.#t?this.#t.isBuffering:this.#e.isBuffering}get duration(){return this.#t?this.#t.duration:this.#e.duration}get progress(){return this.#t?this.#t.progress:this.#e.progress}get error(){return this.#t?this.#t.error:this.#e.error}get playing(){return this.#t?this.#t.playing:this.#e.clock?.playing??!1}get currentTime(){return this.#t?this.#t.time:this.#e.clock?.time??0}get speed(){return this.#t?this.#t.speed:this.#e.clock?.speed??1}load(e,{play:r=this.#c}={}){if(this.#f)return Promise.resolve(null);let n=++this.#h;this.#d();let i=Xf(e),s=Promise.resolve(this.#e.add(i)).then(a=>this.#f||n!==this.#h?(a&&this.#e.remove(a),null):(this.#t=a,this.#i=void 0,this.syncObject(vn(this)),this.#a&&a.setEnvLighting?.(this.#a.coefs,this.#a.scale),r&&a.isVideo&&a.play?.(),a));return this.#p=s,s}unload(){++this.#h,this.#d(),this.#p=Promise.resolve(null)}play(){this.#t?this.#t.play?.():this.#e.play?.()}pause(){this.#t?this.#t.pause?.():this.#e.pause?.()}seek(e){this.#t?this.#t.seek?.(e):this.#e.seek?.(e)}setSpeed(e){this.#t?this.#t.setSpeed?.(e):this.#e.setSpeed?.(e)}loop(e,r){this.#t?this.#t.loop?.(e,r):this.#e.loop?.(e,r)}unloop(){this.#t?this.#t.unloop?.():this.#e.unloop?.()}setEnvLighting(e,r=1){this.#a={coefs:Float32Array.from(e),scale:r},this.#t?this.#t.setEnvLighting?.(this.#a.coefs,r):this.#e.setEnvLighting?.(this.#a.coefs,r)}clearEnvLighting(){this.#a=null,this.#t?this.#t.clearEnvLighting?.():this.#e.clearEnvLighting?.()}getViewpoint(e="display"){this.updateWorldMatrix(!0,!1);let r=this.#t?this.#t.viewpoint?.(e):this.#e.viewpoint?.(e,this.matrixWorld.elements);if(!r)return null;let n=new Vl().fromArray(r),i=new et,s=new Gf;return n.decompose(i,s,new et),{position:i,quaternion:s}}getPivot(){this.updateWorldMatrix(!0,!1);let e=this.#t?this.#t.pivot?.():this.#e.objects?.[0]?.pivot?.(this.matrixWorld.elements);return e?new et(e[0],e[1],e[2]):null}setAudioListener(e){this.#r.setListener(e)}unlockAudio(){this.#r.unlock()}syncAudio(e,r,n,i=null){return this.#r.sync(e,r,n,i)}syncObject(e){this.#t&&(this.updateWorldMatrix(!0,!1),this.#t.setTransform(this.matrixWorld.elements),this.#t.setVisibility(e?this.#l:0),this.updateBounds())}updateBounds(){let e=this.#t??this.#e.objects?.[0]??null;if(e===this.#i||(this.#i=void 0,!(this.#t?this.#t.isReady:this.#e.isReady)))return;let r=this.#t?.scene?.getBBox?.(),n=r?new Xl(new et(r.minX,r.minY,r.minZ),new et(r.maxX,r.maxY,r.maxZ)):this.#u();n&&(this.geometry.boundingBox=n,this.geometry.boundingSphere=new Uf,n.getBoundingSphere(this.geometry.boundingSphere),this.#i=e)}dispose(){this.#f||(this.#f=!0,++this.#h,this.#d(),this.#n.detach(this),this.#r.dispose(),this.geometry.dispose(),this.material.dispose())}[Symbol.dispose](){this.dispose()}#d(){this.#t&&(this.#e.remove?.(this.#t),this.#t=null,this.#i=void 0)}#u(){let e=this.#e.box?.();return e?new Xl(new et(...e.min),new et(...e.max)):null}#m=(e,r,n,i)=>{if(e.backend?.isWebGPUBackend||!this.#o)return;let s=e.info?.render?.frame??null;this.#n.claimWebGLShadow(i,s)&&this.#R(e,i)};#g=(e,r,n)=>{if(r?.overrideMaterial)return;if(e.backend?.isWebGPUBackend){this.#b(e,r,n);return}let i=e.xr,s=i?.isPresenting?i.getCamera():null,a=s?.cameras,o=Array.isArray(a)?a.indexOf(n):-1,l=e.info?.render?.frame??null;this.#t&&l!==null&&!this.#n.claimWebGLFrame(l,o,n)||this.#y(e,r,n,i,s,a,o)};#b(e,r,n){if(this.#e.path!=="pure")return;this.updateWorldMatrix(!0,!1);let i=this.#n.syncPeers(r,this,this.matrixWorld.elements),s=e.xr?.isPresenting?e.xr.getCamera?.():null,a=this.#r.sync(e,r,n,s);Ul({renderer:e,camera:n,player:this.#e,coord:this.#n,model:i,listener:a}),this.updateBounds()}#y(e,r,n,i,s,a,o){let l=e.getContext(),h=a?.length>=2&&o>=0,c=ds(e,l,n,h,this.#n.scratch);if(!c||c.width===0||c.height===0)return;let p=fs(e,l);this.updateWorldMatrix(!0,!1);let d=this.#n.syncPeers(r,this,this.matrixWorld.elements),u=h?this.#_(e,r,n,i,s,a,o,c,d):this.#x(e,r,n,i,s,c,d);ms(e,l,{saved:p,viewport:c,splats:!0,uploaded:u,scratch:this.#n.scratch}),this.updateBounds()}#_(e,r,n,i,s,a,o,l,h){let c=e.info?.render?.frame,p=c??i.getFrame?.()??null;if(!this.#n.claimWebGLStereo(p,o))return this.#e.renderView({viewport:l,eye:o,mesh:this.#o}),!1;let d=this.#r.sync(e,r,n,s);return this.#e.frame({width:l.width,height:l.height,viewport:l,eye:o,mesh:this.#o,model:h,listener:d,camera:{pose:a[0].matrixWorld.elements,projection:a[0].projectionMatrix.elements,rightPose:a[1].matrixWorld.elements,rightProjection:a[1].projectionMatrix.elements}}),!0}#x(e,r,n,i,s,a,o){this.#n.clearWebGLStereo(),i?.isPresenting||n.updateMatrixWorld();let l=this.#r.sync(e,r,n,s);return this.#e.frame({width:a.width,height:a.height,viewport:a,eye:0,mesh:this.#o,model:o,listener:l,camera:{pose:n.matrixWorld.elements,projection:n.projectionMatrix.elements}}),!0}#R(e,r){let n=e.getContext(),i=ds(e,n,r,!1,this.#n.scratch);if(!i||i.width===0||i.height===0)return;let s=fs(e,n);this.updateWorldMatrix(!0,!1);let a=this.#n.syncPeers(null,this,this.matrixWorld.elements);r.updateMatrixWorld(),this.#s.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),a!==Yl&&this.#s.multiply(this.matrixWorld),n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL),n.depthMask(!0),this.#e.renderMesh(this.#s.elements,i),ms(e,n,{saved:s,viewport:i,splats:!1,uploaded:!1,scratch:this.#n.scratch})}};export{gt as BoundaryRenderer,Ot as ENV_PRESETS,nt as ExternalAudio,Yn as GRACIA_PLAYER_DEFAULT_CSS,it as GraciaApp,ar as GraciaReactPlayer,pr as GraciaSplats,St as ModernControls,we as PLAYBACK_SPEEDS,la as POLYGON_MAX_CORNERS,ca as POLYGON_MAX_LAYERS,Ht as SCREEN_LOOK,aa as SECTOR_TILT_MAX,dt as SceneBoundary,lt as SceneManipulator,bn as SplatsObject,qe as WatchTime,ot as XRControls,at as XRInputReader,Pt as XROverlay,Ze as XR_LOOK,Gr as boundsShape,He as buildApiSources,ur as envCoefsFromPreset,br as fetchStreamingMetadata,Nr as installGraciaPlayerStyles,hi as isValidBounds,st as loadGraciaModule,st as loadGraciaPlayer,Il as mountGraciaPlayer,yr as screenView,Br as sectorApexShift,Er as useGraciaPlayer,Pr as useGraciaPlaylist,go as watchTime};
