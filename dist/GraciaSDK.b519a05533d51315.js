var _l=Object.defineProperty;var ar=(t,e)=>{for(var r in e)_l(t,r,{get:e[r],enumerable:!0})};var lr=class{#e;#i;#t;#r=null;#n=null;#s=null;#o=null;#h=!1;enableMesh=!1;constructor(e,r,n){this.#e=e,this.#i=r,this.#t=n,this.#d(),this.#a()}get player(){return this.#e}set entity(e){if(this.#n?.node?.destroy(),this.#n=null,this.#r=e,!e)return;let r=new this.#i.root.constructor("_SplatShadow",this.#i);r.addComponent("render",{type:"box",castShadows:!0,receiveShadows:!1});let n=r.render.meshInstances[0];n.visible=!1,n.cull=!1,e.addChild(r),this.#n=n}get entity(){return this.#r}dispose(){this.#n?.node?.destroy(),this.#n=null,this.#o&&(this.#i.renderer.setMeshInstanceMatrices=this.#o[0],this.#i.graphicsDevice.draw=this.#o[1],this.#o=null)}renderFrame(){let e=this.#i.graphicsDevice,r=e.width,n=e.height;if(!r||!n)return;let i=this.#r?.getWorldTransform().data,s=this.#t?.getWorldTransform().data,a=this.#t?.camera?.projectionMatrix.data;this.#e.frame({width:r,height:n,viewport:{x:0,y:0,width:r,height:n},mesh:this.enableMesh,...i?{model:i}:{},...s&&a?{camera:{pose:s,projection:a},listener:s}:{}}),this.#d()}#a(){let{renderer:e,graphicsDevice:r}=this.#i,n=e.setMeshInstanceMatrices,i=r.draw;this.#o=[n,i];let s=this;e.setMeshInstanceMatrices=function(...a){return a[0]===s.#n&&(s.#h=!0),n.apply(this,a)},r.draw=function(...a){let o=s.#h;if(s.#h=!1,o){s.enableMesh&&s.#e.isReady&&s.#l();return}return i.apply(this,a)}}#l(){let e=this.#i.graphicsDevice,r=e.gl,n=r.getParameter(r.VIEWPORT),i=e.scope.resolve("matrix_viewProjection").value;!i||!n||(this.#s||(this.#s=new(this.#r.getWorldTransform()).constructor),this.#s.data.set(i),this.#s.mul(this.#r.getWorldTransform()),this.#e.renderMesh(this.#s.data,{x:n[0],y:n[1],width:n[2],height:n[3]}),this.#d())}#d(){let e=this.#i.graphicsDevice;e.shader=null,e.boundVao=null,e.textureUnit=-1;let r=e.textureUnits;if(r)for(let n=0;n<r.length;n++)r[n][0]=r[n][1]=r[n][2]=null}};var Rt={daylight:{ambient:[3.62,3.54,3.37],topDown:[.5,.45,.4]},cloudy:{ambient:[3.19,3.26,3.44],topDown:[.05,.05,.07]},sunset:{ambient:[4.08,3.01,1.95],topDown:[.25,.12,.02],frontBack:[.15,.06,0],leftRight:[-.3,-.12,0]},indoor:{ambient:[3.72,3.37,2.84],topDown:[.3,.25,.15]},shade:{ambient:[3.12,3.3,3.72],topDown:[.1,.15,.3]},night:{ambient:[2.48,2.66,3.01],topDown:[.08,.1,.15]},off:null};function cr(t){let e=new Float32Array(12);return e.set(t.ambient,0),e.set(t.topDown,3),t.frontBack&&e.set(t.frontBack,6),t.leftRight&&e.set(t.leftRight,9),e}var F=1e-6,Y=typeof Float32Array<"u"?Float32Array:Array,Oe=Math.random;var h0=Math.PI/180;Math.hypot||(Math.hypot=function(){for(var t=0,e=arguments.length;e--;)t+=arguments[e]*arguments[e];return Math.sqrt(t)});var kt={};ar(kt,{add:()=>ql,adjoint:()=>Ll,clone:()=>Ml,copy:()=>Sl,create:()=>fn,determinant:()=>kl,equals:()=>Zl,exactEquals:()=>Yl,frob:()=>Ul,fromMat2d:()=>Dl,fromMat4:()=>wl,fromQuat:()=>Bl,fromRotation:()=>Fl,fromScaling:()=>zl,fromTranslation:()=>Nl,fromValues:()=>Tl,identity:()=>El,invert:()=>Rl,mul:()=>$l,multiply:()=>ss,multiplyScalar:()=>Wl,multiplyScalarAndAdd:()=>Hl,normalFromMat4:()=>Gl,projection:()=>Vl,rotate:()=>Ol,scale:()=>Il,set:()=>Pl,str:()=>Xl,sub:()=>jl,subtract:()=>os,translate:()=>Al,transpose:()=>Cl});function fn(){var t=new Y(9);return Y!=Float32Array&&(t[1]=0,t[2]=0,t[3]=0,t[5]=0,t[6]=0,t[7]=0),t[0]=1,t[4]=1,t[8]=1,t}function wl(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[4],t[4]=e[5],t[5]=e[6],t[6]=e[8],t[7]=e[9],t[8]=e[10],t}function Ml(t){var e=new Y(9);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function Sl(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function Tl(t,e,r,n,i,s,a,o,l){var h=new Y(9);return h[0]=t,h[1]=e,h[2]=r,h[3]=n,h[4]=i,h[5]=s,h[6]=a,h[7]=o,h[8]=l,h}function Pl(t,e,r,n,i,s,a,o,l,h){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t[4]=s,t[5]=a,t[6]=o,t[7]=l,t[8]=h,t}function El(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function Cl(t,e){if(t===e){var r=e[1],n=e[2],i=e[5];t[1]=e[3],t[2]=e[6],t[3]=r,t[5]=e[7],t[6]=n,t[7]=i}else t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8];return t}function Rl(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],p=c*a-o*h,u=-c*s+o*l,d=h*s-a*l,g=r*p+n*u+i*d;return g?(g=1/g,t[0]=p*g,t[1]=(-c*n+i*h)*g,t[2]=(o*n-i*a)*g,t[3]=u*g,t[4]=(c*r-i*l)*g,t[5]=(-o*r+i*s)*g,t[6]=d*g,t[7]=(-h*r+n*l)*g,t[8]=(a*r-n*s)*g,t):null}function Ll(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t[0]=a*c-o*h,t[1]=i*h-n*c,t[2]=n*o-i*a,t[3]=o*l-s*c,t[4]=r*c-i*l,t[5]=i*s-r*o,t[6]=s*h-a*l,t[7]=n*l-r*h,t[8]=r*a-n*s,t}function kl(t){var e=t[0],r=t[1],n=t[2],i=t[3],s=t[4],a=t[5],o=t[6],l=t[7],h=t[8];return e*(h*s-a*l)+r*(-h*i+a*o)+n*(l*i-s*o)}function ss(t,e,r){var n=e[0],i=e[1],s=e[2],a=e[3],o=e[4],l=e[5],h=e[6],c=e[7],p=e[8],u=r[0],d=r[1],g=r[2],m=r[3],f=r[4],y=r[5],_=r[6],b=r[7],x=r[8];return t[0]=u*n+d*a+g*h,t[1]=u*i+d*o+g*c,t[2]=u*s+d*l+g*p,t[3]=m*n+f*a+y*h,t[4]=m*i+f*o+y*c,t[5]=m*s+f*l+y*p,t[6]=_*n+b*a+x*h,t[7]=_*i+b*o+x*c,t[8]=_*s+b*l+x*p,t}function Al(t,e,r){var n=e[0],i=e[1],s=e[2],a=e[3],o=e[4],l=e[5],h=e[6],c=e[7],p=e[8],u=r[0],d=r[1];return t[0]=n,t[1]=i,t[2]=s,t[3]=a,t[4]=o,t[5]=l,t[6]=u*n+d*a+h,t[7]=u*i+d*o+c,t[8]=u*s+d*l+p,t}function Ol(t,e,r){var n=e[0],i=e[1],s=e[2],a=e[3],o=e[4],l=e[5],h=e[6],c=e[7],p=e[8],u=Math.sin(r),d=Math.cos(r);return t[0]=d*n+u*a,t[1]=d*i+u*o,t[2]=d*s+u*l,t[3]=d*a-u*n,t[4]=d*o-u*i,t[5]=d*l-u*s,t[6]=h,t[7]=c,t[8]=p,t}function Il(t,e,r){var n=r[0],i=r[1];return t[0]=n*e[0],t[1]=n*e[1],t[2]=n*e[2],t[3]=i*e[3],t[4]=i*e[4],t[5]=i*e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function Nl(t,e){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=e[0],t[7]=e[1],t[8]=1,t}function Fl(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=r,t[2]=0,t[3]=-r,t[4]=n,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function zl(t,e){return t[0]=e[0],t[1]=0,t[2]=0,t[3]=0,t[4]=e[1],t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function Dl(t,e){return t[0]=e[0],t[1]=e[1],t[2]=0,t[3]=e[2],t[4]=e[3],t[5]=0,t[6]=e[4],t[7]=e[5],t[8]=1,t}function Bl(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=r+r,o=n+n,l=i+i,h=r*a,c=n*a,p=n*o,u=i*a,d=i*o,g=i*l,m=s*a,f=s*o,y=s*l;return t[0]=1-p-g,t[3]=c-y,t[6]=u+f,t[1]=c+y,t[4]=1-h-g,t[7]=d-m,t[2]=u-f,t[5]=d+m,t[8]=1-h-p,t}function Gl(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],p=e[9],u=e[10],d=e[11],g=e[12],m=e[13],f=e[14],y=e[15],_=r*o-n*a,b=r*l-i*a,x=r*h-s*a,w=n*l-i*o,S=n*h-s*o,M=i*h-s*l,k=c*m-p*g,N=c*f-u*g,z=c*y-d*g,O=p*f-u*m,C=p*y-d*m,v=u*y-d*f,T=_*v-b*C+x*O+w*z-S*N+M*k;return T?(T=1/T,t[0]=(o*v-l*C+h*O)*T,t[1]=(l*z-a*v-h*N)*T,t[2]=(a*C-o*z+h*k)*T,t[3]=(i*C-n*v-s*O)*T,t[4]=(r*v-i*z+s*N)*T,t[5]=(n*z-r*C-s*k)*T,t[6]=(m*M-f*S+y*w)*T,t[7]=(f*x-g*M-y*b)*T,t[8]=(g*S-m*x+y*_)*T,t):null}function Vl(t,e,r){return t[0]=2/e,t[1]=0,t[2]=0,t[3]=0,t[4]=-2/r,t[5]=0,t[6]=-1,t[7]=1,t[8]=1,t}function Xl(t){return"mat3("+t[0]+", "+t[1]+", "+t[2]+", "+t[3]+", "+t[4]+", "+t[5]+", "+t[6]+", "+t[7]+", "+t[8]+")"}function Ul(t){return Math.hypot(t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8])}function ql(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t[4]=e[4]+r[4],t[5]=e[5]+r[5],t[6]=e[6]+r[6],t[7]=e[7]+r[7],t[8]=e[8]+r[8],t}function os(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t[3]=e[3]-r[3],t[4]=e[4]-r[4],t[5]=e[5]-r[5],t[6]=e[6]-r[6],t[7]=e[7]-r[7],t[8]=e[8]-r[8],t}function Wl(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t[4]=e[4]*r,t[5]=e[5]*r,t[6]=e[6]*r,t[7]=e[7]*r,t[8]=e[8]*r,t}function Hl(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t[3]=e[3]+r[3]*n,t[4]=e[4]+r[4]*n,t[5]=e[5]+r[5]*n,t[6]=e[6]+r[6]*n,t[7]=e[7]+r[7]*n,t[8]=e[8]+r[8]*n,t}function Yl(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]&&t[4]===e[4]&&t[5]===e[5]&&t[6]===e[6]&&t[7]===e[7]&&t[8]===e[8]}function Zl(t,e){var r=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=e[0],u=e[1],d=e[2],g=e[3],m=e[4],f=e[5],y=e[6],_=e[7],b=e[8];return Math.abs(r-p)<=F*Math.max(1,Math.abs(r),Math.abs(p))&&Math.abs(n-u)<=F*Math.max(1,Math.abs(n),Math.abs(u))&&Math.abs(i-d)<=F*Math.max(1,Math.abs(i),Math.abs(d))&&Math.abs(s-g)<=F*Math.max(1,Math.abs(s),Math.abs(g))&&Math.abs(a-m)<=F*Math.max(1,Math.abs(a),Math.abs(m))&&Math.abs(o-f)<=F*Math.max(1,Math.abs(o),Math.abs(f))&&Math.abs(l-y)<=F*Math.max(1,Math.abs(l),Math.abs(y))&&Math.abs(h-_)<=F*Math.max(1,Math.abs(h),Math.abs(_))&&Math.abs(c-b)<=F*Math.max(1,Math.abs(c),Math.abs(b))}var $l=ss,jl=os;var A={};ar(A,{add:()=>Ic,adjoint:()=>ic,clone:()=>Kl,copy:()=>Jl,create:()=>Ql,determinant:()=>sc,equals:()=>Dc,exactEquals:()=>zc,frob:()=>Oc,fromQuat:()=>Mc,fromQuat2:()=>xc,fromRotation:()=>fc,fromRotationTranslation:()=>cs,fromRotationTranslationScale:()=>_c,fromRotationTranslationScaleOrigin:()=>wc,fromScaling:()=>uc,fromTranslation:()=>dc,fromValues:()=>ec,fromXRotation:()=>mc,fromYRotation:()=>gc,fromZRotation:()=>yc,frustum:()=>Sc,getRotation:()=>bc,getScaling:()=>hs,getTranslation:()=>vc,identity:()=>as,invert:()=>nc,lookAt:()=>Lc,mul:()=>Bc,multiply:()=>ls,multiplyScalar:()=>Nc,multiplyScalarAndAdd:()=>Fc,ortho:()=>Cc,orthoNO:()=>ds,orthoZO:()=>Rc,perspective:()=>Tc,perspectiveFromFieldOfView:()=>Ec,perspectiveNO:()=>ps,perspectiveZO:()=>Pc,rotate:()=>lc,rotateX:()=>cc,rotateY:()=>hc,rotateZ:()=>pc,scale:()=>ac,set:()=>tc,str:()=>Ac,sub:()=>Gc,subtract:()=>us,targetTo:()=>kc,translate:()=>oc,transpose:()=>rc});function Ql(){var t=new Y(16);return Y!=Float32Array&&(t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0),t[0]=1,t[5]=1,t[10]=1,t[15]=1,t}function Kl(t){var e=new Y(16);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function Jl(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function ec(t,e,r,n,i,s,a,o,l,h,c,p,u,d,g,m){var f=new Y(16);return f[0]=t,f[1]=e,f[2]=r,f[3]=n,f[4]=i,f[5]=s,f[6]=a,f[7]=o,f[8]=l,f[9]=h,f[10]=c,f[11]=p,f[12]=u,f[13]=d,f[14]=g,f[15]=m,f}function tc(t,e,r,n,i,s,a,o,l,h,c,p,u,d,g,m,f){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t[4]=s,t[5]=a,t[6]=o,t[7]=l,t[8]=h,t[9]=c,t[10]=p,t[11]=u,t[12]=d,t[13]=g,t[14]=m,t[15]=f,t}function as(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function rc(t,e){if(t===e){var r=e[1],n=e[2],i=e[3],s=e[6],a=e[7],o=e[11];t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=r,t[6]=e[9],t[7]=e[13],t[8]=n,t[9]=s,t[11]=e[14],t[12]=i,t[13]=a,t[14]=o}else t[0]=e[0],t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=e[1],t[5]=e[5],t[6]=e[9],t[7]=e[13],t[8]=e[2],t[9]=e[6],t[10]=e[10],t[11]=e[14],t[12]=e[3],t[13]=e[7],t[14]=e[11],t[15]=e[15];return t}function nc(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],p=e[9],u=e[10],d=e[11],g=e[12],m=e[13],f=e[14],y=e[15],_=r*o-n*a,b=r*l-i*a,x=r*h-s*a,w=n*l-i*o,S=n*h-s*o,M=i*h-s*l,k=c*m-p*g,N=c*f-u*g,z=c*y-d*g,O=p*f-u*m,C=p*y-d*m,v=u*y-d*f,T=_*v-b*C+x*O+w*z-S*N+M*k;return T?(T=1/T,t[0]=(o*v-l*C+h*O)*T,t[1]=(i*C-n*v-s*O)*T,t[2]=(m*M-f*S+y*w)*T,t[3]=(u*S-p*M-d*w)*T,t[4]=(l*z-a*v-h*N)*T,t[5]=(r*v-i*z+s*N)*T,t[6]=(f*x-g*M-y*b)*T,t[7]=(c*M-u*x+d*b)*T,t[8]=(a*C-o*z+h*k)*T,t[9]=(n*z-r*C-s*k)*T,t[10]=(g*S-m*x+y*_)*T,t[11]=(p*x-c*S-d*_)*T,t[12]=(o*N-a*O-l*k)*T,t[13]=(r*O-n*N+i*k)*T,t[14]=(m*b-g*w-f*_)*T,t[15]=(c*w-p*b+u*_)*T,t):null}function ic(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],p=e[9],u=e[10],d=e[11],g=e[12],m=e[13],f=e[14],y=e[15];return t[0]=o*(u*y-d*f)-p*(l*y-h*f)+m*(l*d-h*u),t[1]=-(n*(u*y-d*f)-p*(i*y-s*f)+m*(i*d-s*u)),t[2]=n*(l*y-h*f)-o*(i*y-s*f)+m*(i*h-s*l),t[3]=-(n*(l*d-h*u)-o*(i*d-s*u)+p*(i*h-s*l)),t[4]=-(a*(u*y-d*f)-c*(l*y-h*f)+g*(l*d-h*u)),t[5]=r*(u*y-d*f)-c*(i*y-s*f)+g*(i*d-s*u),t[6]=-(r*(l*y-h*f)-a*(i*y-s*f)+g*(i*h-s*l)),t[7]=r*(l*d-h*u)-a*(i*d-s*u)+c*(i*h-s*l),t[8]=a*(p*y-d*m)-c*(o*y-h*m)+g*(o*d-h*p),t[9]=-(r*(p*y-d*m)-c*(n*y-s*m)+g*(n*d-s*p)),t[10]=r*(o*y-h*m)-a*(n*y-s*m)+g*(n*h-s*o),t[11]=-(r*(o*d-h*p)-a*(n*d-s*p)+c*(n*h-s*o)),t[12]=-(a*(p*f-u*m)-c*(o*f-l*m)+g*(o*u-l*p)),t[13]=r*(p*f-u*m)-c*(n*f-i*m)+g*(n*u-i*p),t[14]=-(r*(o*f-l*m)-a*(n*f-i*m)+g*(n*l-i*o)),t[15]=r*(o*u-l*p)-a*(n*u-i*p)+c*(n*l-i*o),t}function sc(t){var e=t[0],r=t[1],n=t[2],i=t[3],s=t[4],a=t[5],o=t[6],l=t[7],h=t[8],c=t[9],p=t[10],u=t[11],d=t[12],g=t[13],m=t[14],f=t[15],y=e*a-r*s,_=e*o-n*s,b=e*l-i*s,x=r*o-n*a,w=r*l-i*a,S=n*l-i*o,M=h*g-c*d,k=h*m-p*d,N=h*f-u*d,z=c*m-p*g,O=c*f-u*g,C=p*f-u*m;return y*C-_*O+b*z+x*N-w*k+S*M}function ls(t,e,r){var n=e[0],i=e[1],s=e[2],a=e[3],o=e[4],l=e[5],h=e[6],c=e[7],p=e[8],u=e[9],d=e[10],g=e[11],m=e[12],f=e[13],y=e[14],_=e[15],b=r[0],x=r[1],w=r[2],S=r[3];return t[0]=b*n+x*o+w*p+S*m,t[1]=b*i+x*l+w*u+S*f,t[2]=b*s+x*h+w*d+S*y,t[3]=b*a+x*c+w*g+S*_,b=r[4],x=r[5],w=r[6],S=r[7],t[4]=b*n+x*o+w*p+S*m,t[5]=b*i+x*l+w*u+S*f,t[6]=b*s+x*h+w*d+S*y,t[7]=b*a+x*c+w*g+S*_,b=r[8],x=r[9],w=r[10],S=r[11],t[8]=b*n+x*o+w*p+S*m,t[9]=b*i+x*l+w*u+S*f,t[10]=b*s+x*h+w*d+S*y,t[11]=b*a+x*c+w*g+S*_,b=r[12],x=r[13],w=r[14],S=r[15],t[12]=b*n+x*o+w*p+S*m,t[13]=b*i+x*l+w*u+S*f,t[14]=b*s+x*h+w*d+S*y,t[15]=b*a+x*c+w*g+S*_,t}function oc(t,e,r){var n=r[0],i=r[1],s=r[2],a,o,l,h,c,p,u,d,g,m,f,y;return e===t?(t[12]=e[0]*n+e[4]*i+e[8]*s+e[12],t[13]=e[1]*n+e[5]*i+e[9]*s+e[13],t[14]=e[2]*n+e[6]*i+e[10]*s+e[14],t[15]=e[3]*n+e[7]*i+e[11]*s+e[15]):(a=e[0],o=e[1],l=e[2],h=e[3],c=e[4],p=e[5],u=e[6],d=e[7],g=e[8],m=e[9],f=e[10],y=e[11],t[0]=a,t[1]=o,t[2]=l,t[3]=h,t[4]=c,t[5]=p,t[6]=u,t[7]=d,t[8]=g,t[9]=m,t[10]=f,t[11]=y,t[12]=a*n+c*i+g*s+e[12],t[13]=o*n+p*i+m*s+e[13],t[14]=l*n+u*i+f*s+e[14],t[15]=h*n+d*i+y*s+e[15]),t}function ac(t,e,r){var n=r[0],i=r[1],s=r[2];return t[0]=e[0]*n,t[1]=e[1]*n,t[2]=e[2]*n,t[3]=e[3]*n,t[4]=e[4]*i,t[5]=e[5]*i,t[6]=e[6]*i,t[7]=e[7]*i,t[8]=e[8]*s,t[9]=e[9]*s,t[10]=e[10]*s,t[11]=e[11]*s,t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function lc(t,e,r,n){var i=n[0],s=n[1],a=n[2],o=Math.hypot(i,s,a),l,h,c,p,u,d,g,m,f,y,_,b,x,w,S,M,k,N,z,O,C,v,T,I;return o<F?null:(o=1/o,i*=o,s*=o,a*=o,l=Math.sin(r),h=Math.cos(r),c=1-h,p=e[0],u=e[1],d=e[2],g=e[3],m=e[4],f=e[5],y=e[6],_=e[7],b=e[8],x=e[9],w=e[10],S=e[11],M=i*i*c+h,k=s*i*c+a*l,N=a*i*c-s*l,z=i*s*c-a*l,O=s*s*c+h,C=a*s*c+i*l,v=i*a*c+s*l,T=s*a*c-i*l,I=a*a*c+h,t[0]=p*M+m*k+b*N,t[1]=u*M+f*k+x*N,t[2]=d*M+y*k+w*N,t[3]=g*M+_*k+S*N,t[4]=p*z+m*O+b*C,t[5]=u*z+f*O+x*C,t[6]=d*z+y*O+w*C,t[7]=g*z+_*O+S*C,t[8]=p*v+m*T+b*I,t[9]=u*v+f*T+x*I,t[10]=d*v+y*T+w*I,t[11]=g*v+_*T+S*I,e!==t&&(t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t)}function cc(t,e,r){var n=Math.sin(r),i=Math.cos(r),s=e[4],a=e[5],o=e[6],l=e[7],h=e[8],c=e[9],p=e[10],u=e[11];return e!==t&&(t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[4]=s*i+h*n,t[5]=a*i+c*n,t[6]=o*i+p*n,t[7]=l*i+u*n,t[8]=h*i-s*n,t[9]=c*i-a*n,t[10]=p*i-o*n,t[11]=u*i-l*n,t}function hc(t,e,r){var n=Math.sin(r),i=Math.cos(r),s=e[0],a=e[1],o=e[2],l=e[3],h=e[8],c=e[9],p=e[10],u=e[11];return e!==t&&(t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*i-h*n,t[1]=a*i-c*n,t[2]=o*i-p*n,t[3]=l*i-u*n,t[8]=s*n+h*i,t[9]=a*n+c*i,t[10]=o*n+p*i,t[11]=l*n+u*i,t}function pc(t,e,r){var n=Math.sin(r),i=Math.cos(r),s=e[0],a=e[1],o=e[2],l=e[3],h=e[4],c=e[5],p=e[6],u=e[7];return e!==t&&(t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*i+h*n,t[1]=a*i+c*n,t[2]=o*i+p*n,t[3]=l*i+u*n,t[4]=h*i-s*n,t[5]=c*i-a*n,t[6]=p*i-o*n,t[7]=u*i-l*n,t}function dc(t,e){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=e[0],t[13]=e[1],t[14]=e[2],t[15]=1,t}function uc(t,e){return t[0]=e[0],t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=e[1],t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=e[2],t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function fc(t,e,r){var n=r[0],i=r[1],s=r[2],a=Math.hypot(n,i,s),o,l,h;return a<F?null:(a=1/a,n*=a,i*=a,s*=a,o=Math.sin(e),l=Math.cos(e),h=1-l,t[0]=n*n*h+l,t[1]=i*n*h+s*o,t[2]=s*n*h-i*o,t[3]=0,t[4]=n*i*h-s*o,t[5]=i*i*h+l,t[6]=s*i*h+n*o,t[7]=0,t[8]=n*s*h+i*o,t[9]=i*s*h-n*o,t[10]=s*s*h+l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t)}function mc(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=n,t[6]=r,t[7]=0,t[8]=0,t[9]=-r,t[10]=n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function gc(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=0,t[2]=-r,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=r,t[9]=0,t[10]=n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function yc(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=r,t[2]=0,t[3]=0,t[4]=-r,t[5]=n,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function cs(t,e,r){var n=e[0],i=e[1],s=e[2],a=e[3],o=n+n,l=i+i,h=s+s,c=n*o,p=n*l,u=n*h,d=i*l,g=i*h,m=s*h,f=a*o,y=a*l,_=a*h;return t[0]=1-(d+m),t[1]=p+_,t[2]=u-y,t[3]=0,t[4]=p-_,t[5]=1-(c+m),t[6]=g+f,t[7]=0,t[8]=u+y,t[9]=g-f,t[10]=1-(c+d),t[11]=0,t[12]=r[0],t[13]=r[1],t[14]=r[2],t[15]=1,t}function xc(t,e){var r=new Y(3),n=-e[0],i=-e[1],s=-e[2],a=e[3],o=e[4],l=e[5],h=e[6],c=e[7],p=n*n+i*i+s*s+a*a;return p>0?(r[0]=(o*a+c*n+l*s-h*i)*2/p,r[1]=(l*a+c*i+h*n-o*s)*2/p,r[2]=(h*a+c*s+o*i-l*n)*2/p):(r[0]=(o*a+c*n+l*s-h*i)*2,r[1]=(l*a+c*i+h*n-o*s)*2,r[2]=(h*a+c*s+o*i-l*n)*2),cs(t,e,r),t}function vc(t,e){return t[0]=e[12],t[1]=e[13],t[2]=e[14],t}function hs(t,e){var r=e[0],n=e[1],i=e[2],s=e[4],a=e[5],o=e[6],l=e[8],h=e[9],c=e[10];return t[0]=Math.hypot(r,n,i),t[1]=Math.hypot(s,a,o),t[2]=Math.hypot(l,h,c),t}function bc(t,e){var r=new Y(3);hs(r,e);var n=1/r[0],i=1/r[1],s=1/r[2],a=e[0]*n,o=e[1]*i,l=e[2]*s,h=e[4]*n,c=e[5]*i,p=e[6]*s,u=e[8]*n,d=e[9]*i,g=e[10]*s,m=a+c+g,f=0;return m>0?(f=Math.sqrt(m+1)*2,t[3]=.25*f,t[0]=(p-d)/f,t[1]=(u-l)/f,t[2]=(o-h)/f):a>c&&a>g?(f=Math.sqrt(1+a-c-g)*2,t[3]=(p-d)/f,t[0]=.25*f,t[1]=(o+h)/f,t[2]=(u+l)/f):c>g?(f=Math.sqrt(1+c-a-g)*2,t[3]=(u-l)/f,t[0]=(o+h)/f,t[1]=.25*f,t[2]=(p+d)/f):(f=Math.sqrt(1+g-a-c)*2,t[3]=(o-h)/f,t[0]=(u+l)/f,t[1]=(p+d)/f,t[2]=.25*f),t}function _c(t,e,r,n){var i=e[0],s=e[1],a=e[2],o=e[3],l=i+i,h=s+s,c=a+a,p=i*l,u=i*h,d=i*c,g=s*h,m=s*c,f=a*c,y=o*l,_=o*h,b=o*c,x=n[0],w=n[1],S=n[2];return t[0]=(1-(g+f))*x,t[1]=(u+b)*x,t[2]=(d-_)*x,t[3]=0,t[4]=(u-b)*w,t[5]=(1-(p+f))*w,t[6]=(m+y)*w,t[7]=0,t[8]=(d+_)*S,t[9]=(m-y)*S,t[10]=(1-(p+g))*S,t[11]=0,t[12]=r[0],t[13]=r[1],t[14]=r[2],t[15]=1,t}function wc(t,e,r,n,i){var s=e[0],a=e[1],o=e[2],l=e[3],h=s+s,c=a+a,p=o+o,u=s*h,d=s*c,g=s*p,m=a*c,f=a*p,y=o*p,_=l*h,b=l*c,x=l*p,w=n[0],S=n[1],M=n[2],k=i[0],N=i[1],z=i[2],O=(1-(m+y))*w,C=(d+x)*w,v=(g-b)*w,T=(d-x)*S,I=(1-(u+y))*S,U=(f+_)*S,H=(g+b)*M,q=(f-_)*M,G=(1-(u+m))*M;return t[0]=O,t[1]=C,t[2]=v,t[3]=0,t[4]=T,t[5]=I,t[6]=U,t[7]=0,t[8]=H,t[9]=q,t[10]=G,t[11]=0,t[12]=r[0]+k-(O*k+T*N+H*z),t[13]=r[1]+N-(C*k+I*N+q*z),t[14]=r[2]+z-(v*k+U*N+G*z),t[15]=1,t}function Mc(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=r+r,o=n+n,l=i+i,h=r*a,c=n*a,p=n*o,u=i*a,d=i*o,g=i*l,m=s*a,f=s*o,y=s*l;return t[0]=1-p-g,t[1]=c+y,t[2]=u-f,t[3]=0,t[4]=c-y,t[5]=1-h-g,t[6]=d+m,t[7]=0,t[8]=u+f,t[9]=d-m,t[10]=1-h-p,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Sc(t,e,r,n,i,s,a){var o=1/(r-e),l=1/(i-n),h=1/(s-a);return t[0]=s*2*o,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s*2*l,t[6]=0,t[7]=0,t[8]=(r+e)*o,t[9]=(i+n)*l,t[10]=(a+s)*h,t[11]=-1,t[12]=0,t[13]=0,t[14]=a*s*2*h,t[15]=0,t}function ps(t,e,r,n,i){var s=1/Math.tan(e/2),a;return t[0]=s/r,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,i!=null&&i!==1/0?(a=1/(n-i),t[10]=(i+n)*a,t[14]=2*i*n*a):(t[10]=-1,t[14]=-2*n),t}var Tc=ps;function Pc(t,e,r,n,i){var s=1/Math.tan(e/2),a;return t[0]=s/r,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,i!=null&&i!==1/0?(a=1/(n-i),t[10]=i*a,t[14]=i*n*a):(t[10]=-1,t[14]=-n),t}function Ec(t,e,r,n){var i=Math.tan(e.upDegrees*Math.PI/180),s=Math.tan(e.downDegrees*Math.PI/180),a=Math.tan(e.leftDegrees*Math.PI/180),o=Math.tan(e.rightDegrees*Math.PI/180),l=2/(a+o),h=2/(i+s);return t[0]=l,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=h,t[6]=0,t[7]=0,t[8]=-((a-o)*l*.5),t[9]=(i-s)*h*.5,t[10]=n/(r-n),t[11]=-1,t[12]=0,t[13]=0,t[14]=n*r/(r-n),t[15]=0,t}function ds(t,e,r,n,i,s,a){var o=1/(e-r),l=1/(n-i),h=1/(s-a);return t[0]=-2*o,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*l,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=2*h,t[11]=0,t[12]=(e+r)*o,t[13]=(i+n)*l,t[14]=(a+s)*h,t[15]=1,t}var Cc=ds;function Rc(t,e,r,n,i,s,a){var o=1/(e-r),l=1/(n-i),h=1/(s-a);return t[0]=-2*o,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*l,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=h,t[11]=0,t[12]=(e+r)*o,t[13]=(i+n)*l,t[14]=s*h,t[15]=1,t}function Lc(t,e,r,n){var i,s,a,o,l,h,c,p,u,d,g=e[0],m=e[1],f=e[2],y=n[0],_=n[1],b=n[2],x=r[0],w=r[1],S=r[2];return Math.abs(g-x)<F&&Math.abs(m-w)<F&&Math.abs(f-S)<F?as(t):(c=g-x,p=m-w,u=f-S,d=1/Math.hypot(c,p,u),c*=d,p*=d,u*=d,i=_*u-b*p,s=b*c-y*u,a=y*p-_*c,d=Math.hypot(i,s,a),d?(d=1/d,i*=d,s*=d,a*=d):(i=0,s=0,a=0),o=p*a-u*s,l=u*i-c*a,h=c*s-p*i,d=Math.hypot(o,l,h),d?(d=1/d,o*=d,l*=d,h*=d):(o=0,l=0,h=0),t[0]=i,t[1]=o,t[2]=c,t[3]=0,t[4]=s,t[5]=l,t[6]=p,t[7]=0,t[8]=a,t[9]=h,t[10]=u,t[11]=0,t[12]=-(i*g+s*m+a*f),t[13]=-(o*g+l*m+h*f),t[14]=-(c*g+p*m+u*f),t[15]=1,t)}function kc(t,e,r,n){var i=e[0],s=e[1],a=e[2],o=n[0],l=n[1],h=n[2],c=i-r[0],p=s-r[1],u=a-r[2],d=c*c+p*p+u*u;d>0&&(d=1/Math.sqrt(d),c*=d,p*=d,u*=d);var g=l*u-h*p,m=h*c-o*u,f=o*p-l*c;return d=g*g+m*m+f*f,d>0&&(d=1/Math.sqrt(d),g*=d,m*=d,f*=d),t[0]=g,t[1]=m,t[2]=f,t[3]=0,t[4]=p*f-u*m,t[5]=u*g-c*f,t[6]=c*m-p*g,t[7]=0,t[8]=c,t[9]=p,t[10]=u,t[11]=0,t[12]=i,t[13]=s,t[14]=a,t[15]=1,t}function Ac(t){return"mat4("+t[0]+", "+t[1]+", "+t[2]+", "+t[3]+", "+t[4]+", "+t[5]+", "+t[6]+", "+t[7]+", "+t[8]+", "+t[9]+", "+t[10]+", "+t[11]+", "+t[12]+", "+t[13]+", "+t[14]+", "+t[15]+")"}function Oc(t){return Math.hypot(t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8],t[9],t[10],t[11],t[12],t[13],t[14],t[15])}function Ic(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t[4]=e[4]+r[4],t[5]=e[5]+r[5],t[6]=e[6]+r[6],t[7]=e[7]+r[7],t[8]=e[8]+r[8],t[9]=e[9]+r[9],t[10]=e[10]+r[10],t[11]=e[11]+r[11],t[12]=e[12]+r[12],t[13]=e[13]+r[13],t[14]=e[14]+r[14],t[15]=e[15]+r[15],t}function us(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t[3]=e[3]-r[3],t[4]=e[4]-r[4],t[5]=e[5]-r[5],t[6]=e[6]-r[6],t[7]=e[7]-r[7],t[8]=e[8]-r[8],t[9]=e[9]-r[9],t[10]=e[10]-r[10],t[11]=e[11]-r[11],t[12]=e[12]-r[12],t[13]=e[13]-r[13],t[14]=e[14]-r[14],t[15]=e[15]-r[15],t}function Nc(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t[4]=e[4]*r,t[5]=e[5]*r,t[6]=e[6]*r,t[7]=e[7]*r,t[8]=e[8]*r,t[9]=e[9]*r,t[10]=e[10]*r,t[11]=e[11]*r,t[12]=e[12]*r,t[13]=e[13]*r,t[14]=e[14]*r,t[15]=e[15]*r,t}function Fc(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t[3]=e[3]+r[3]*n,t[4]=e[4]+r[4]*n,t[5]=e[5]+r[5]*n,t[6]=e[6]+r[6]*n,t[7]=e[7]+r[7]*n,t[8]=e[8]+r[8]*n,t[9]=e[9]+r[9]*n,t[10]=e[10]+r[10]*n,t[11]=e[11]+r[11]*n,t[12]=e[12]+r[12]*n,t[13]=e[13]+r[13]*n,t[14]=e[14]+r[14]*n,t[15]=e[15]+r[15]*n,t}function zc(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]&&t[4]===e[4]&&t[5]===e[5]&&t[6]===e[6]&&t[7]===e[7]&&t[8]===e[8]&&t[9]===e[9]&&t[10]===e[10]&&t[11]===e[11]&&t[12]===e[12]&&t[13]===e[13]&&t[14]===e[14]&&t[15]===e[15]}function Dc(t,e){var r=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=t[9],u=t[10],d=t[11],g=t[12],m=t[13],f=t[14],y=t[15],_=e[0],b=e[1],x=e[2],w=e[3],S=e[4],M=e[5],k=e[6],N=e[7],z=e[8],O=e[9],C=e[10],v=e[11],T=e[12],I=e[13],U=e[14],H=e[15];return Math.abs(r-_)<=F*Math.max(1,Math.abs(r),Math.abs(_))&&Math.abs(n-b)<=F*Math.max(1,Math.abs(n),Math.abs(b))&&Math.abs(i-x)<=F*Math.max(1,Math.abs(i),Math.abs(x))&&Math.abs(s-w)<=F*Math.max(1,Math.abs(s),Math.abs(w))&&Math.abs(a-S)<=F*Math.max(1,Math.abs(a),Math.abs(S))&&Math.abs(o-M)<=F*Math.max(1,Math.abs(o),Math.abs(M))&&Math.abs(l-k)<=F*Math.max(1,Math.abs(l),Math.abs(k))&&Math.abs(h-N)<=F*Math.max(1,Math.abs(h),Math.abs(N))&&Math.abs(c-z)<=F*Math.max(1,Math.abs(c),Math.abs(z))&&Math.abs(p-O)<=F*Math.max(1,Math.abs(p),Math.abs(O))&&Math.abs(u-C)<=F*Math.max(1,Math.abs(u),Math.abs(C))&&Math.abs(d-v)<=F*Math.max(1,Math.abs(d),Math.abs(v))&&Math.abs(g-T)<=F*Math.max(1,Math.abs(g),Math.abs(T))&&Math.abs(m-I)<=F*Math.max(1,Math.abs(m),Math.abs(I))&&Math.abs(f-U)<=F*Math.max(1,Math.abs(f),Math.abs(U))&&Math.abs(y-H)<=F*Math.max(1,Math.abs(y),Math.abs(H))}var Bc=ls,Gc=us;var D={};ar(D,{add:()=>Vh,calculateW:()=>Lh,clone:()=>zh,conjugate:()=>Ih,copy:()=>Bh,create:()=>yn,dot:()=>Gs,equals:()=>Yh,exactEquals:()=>Hh,exp:()=>Fs,fromEuler:()=>Nh,fromMat3:()=>Ds,fromValues:()=>Dh,getAngle:()=>Ph,getAxisAngle:()=>Th,identity:()=>Sh,invert:()=>Oh,len:()=>qh,length:()=>Vs,lerp:()=>Uh,ln:()=>zs,mul:()=>Xh,multiply:()=>Ns,normalize:()=>xn,pow:()=>kh,random:()=>Ah,rotateX:()=>Eh,rotateY:()=>Ch,rotateZ:()=>Rh,rotationTo:()=>Zh,scale:()=>Bs,set:()=>Gh,setAxes:()=>jh,setAxisAngle:()=>Is,slerp:()=>ur,sqlerp:()=>$h,sqrLen:()=>Wh,squaredLength:()=>Xs,str:()=>Fh});var P={};ar(P,{add:()=>qc,angle:()=>hh,bezier:()=>rh,ceil:()=>Wc,clone:()=>Vc,copy:()=>Xc,create:()=>hr,cross:()=>At,dist:()=>xh,distance:()=>xs,div:()=>yh,divide:()=>ys,dot:()=>dr,equals:()=>fh,exactEquals:()=>uh,floor:()=>Hc,forEach:()=>_h,fromValues:()=>pr,hermite:()=>th,inverse:()=>Jc,len:()=>gn,length:()=>fs,lerp:()=>eh,max:()=>Zc,min:()=>Yc,mul:()=>gh,multiply:()=>gs,negate:()=>Kc,normalize:()=>mn,random:()=>nh,rotateX:()=>ah,rotateY:()=>lh,rotateZ:()=>ch,round:()=>$c,scale:()=>jc,scaleAndAdd:()=>Qc,set:()=>Uc,sqrDist:()=>vh,sqrLen:()=>bh,squaredDistance:()=>vs,squaredLength:()=>bs,str:()=>dh,sub:()=>mh,subtract:()=>ms,transformMat3:()=>sh,transformMat4:()=>ih,transformQuat:()=>oh,zero:()=>ph});function hr(){var t=new Y(3);return Y!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t}function Vc(t){var e=new Y(3);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function fs(t){var e=t[0],r=t[1],n=t[2];return Math.hypot(e,r,n)}function pr(t,e,r){var n=new Y(3);return n[0]=t,n[1]=e,n[2]=r,n}function Xc(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t}function Uc(t,e,r,n){return t[0]=e,t[1]=r,t[2]=n,t}function qc(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t}function ms(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t}function gs(t,e,r){return t[0]=e[0]*r[0],t[1]=e[1]*r[1],t[2]=e[2]*r[2],t}function ys(t,e,r){return t[0]=e[0]/r[0],t[1]=e[1]/r[1],t[2]=e[2]/r[2],t}function Wc(t,e){return t[0]=Math.ceil(e[0]),t[1]=Math.ceil(e[1]),t[2]=Math.ceil(e[2]),t}function Hc(t,e){return t[0]=Math.floor(e[0]),t[1]=Math.floor(e[1]),t[2]=Math.floor(e[2]),t}function Yc(t,e,r){return t[0]=Math.min(e[0],r[0]),t[1]=Math.min(e[1],r[1]),t[2]=Math.min(e[2],r[2]),t}function Zc(t,e,r){return t[0]=Math.max(e[0],r[0]),t[1]=Math.max(e[1],r[1]),t[2]=Math.max(e[2],r[2]),t}function $c(t,e){return t[0]=Math.round(e[0]),t[1]=Math.round(e[1]),t[2]=Math.round(e[2]),t}function jc(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t}function Qc(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t}function xs(t,e){var r=e[0]-t[0],n=e[1]-t[1],i=e[2]-t[2];return Math.hypot(r,n,i)}function vs(t,e){var r=e[0]-t[0],n=e[1]-t[1],i=e[2]-t[2];return r*r+n*n+i*i}function bs(t){var e=t[0],r=t[1],n=t[2];return e*e+r*r+n*n}function Kc(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t}function Jc(t,e){return t[0]=1/e[0],t[1]=1/e[1],t[2]=1/e[2],t}function mn(t,e){var r=e[0],n=e[1],i=e[2],s=r*r+n*n+i*i;return s>0&&(s=1/Math.sqrt(s)),t[0]=e[0]*s,t[1]=e[1]*s,t[2]=e[2]*s,t}function dr(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function At(t,e,r){var n=e[0],i=e[1],s=e[2],a=r[0],o=r[1],l=r[2];return t[0]=i*l-s*o,t[1]=s*a-n*l,t[2]=n*o-i*a,t}function eh(t,e,r,n){var i=e[0],s=e[1],a=e[2];return t[0]=i+n*(r[0]-i),t[1]=s+n*(r[1]-s),t[2]=a+n*(r[2]-a),t}function th(t,e,r,n,i,s){var a=s*s,o=a*(2*s-3)+1,l=a*(s-2)+s,h=a*(s-1),c=a*(3-2*s);return t[0]=e[0]*o+r[0]*l+n[0]*h+i[0]*c,t[1]=e[1]*o+r[1]*l+n[1]*h+i[1]*c,t[2]=e[2]*o+r[2]*l+n[2]*h+i[2]*c,t}function rh(t,e,r,n,i,s){var a=1-s,o=a*a,l=s*s,h=o*a,c=3*s*o,p=3*l*a,u=l*s;return t[0]=e[0]*h+r[0]*c+n[0]*p+i[0]*u,t[1]=e[1]*h+r[1]*c+n[1]*p+i[1]*u,t[2]=e[2]*h+r[2]*c+n[2]*p+i[2]*u,t}function nh(t,e){e=e||1;var r=Oe()*2*Math.PI,n=Oe()*2-1,i=Math.sqrt(1-n*n)*e;return t[0]=Math.cos(r)*i,t[1]=Math.sin(r)*i,t[2]=n*e,t}function ih(t,e,r){var n=e[0],i=e[1],s=e[2],a=r[3]*n+r[7]*i+r[11]*s+r[15];return a=a||1,t[0]=(r[0]*n+r[4]*i+r[8]*s+r[12])/a,t[1]=(r[1]*n+r[5]*i+r[9]*s+r[13])/a,t[2]=(r[2]*n+r[6]*i+r[10]*s+r[14])/a,t}function sh(t,e,r){var n=e[0],i=e[1],s=e[2];return t[0]=n*r[0]+i*r[3]+s*r[6],t[1]=n*r[1]+i*r[4]+s*r[7],t[2]=n*r[2]+i*r[5]+s*r[8],t}function oh(t,e,r){var n=r[0],i=r[1],s=r[2],a=r[3],o=e[0],l=e[1],h=e[2],c=i*h-s*l,p=s*o-n*h,u=n*l-i*o,d=i*u-s*p,g=s*c-n*u,m=n*p-i*c,f=a*2;return c*=f,p*=f,u*=f,d*=2,g*=2,m*=2,t[0]=o+c+d,t[1]=l+p+g,t[2]=h+u+m,t}function ah(t,e,r,n){var i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[0],s[1]=i[1]*Math.cos(n)-i[2]*Math.sin(n),s[2]=i[1]*Math.sin(n)+i[2]*Math.cos(n),t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function lh(t,e,r,n){var i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[2]*Math.sin(n)+i[0]*Math.cos(n),s[1]=i[1],s[2]=i[2]*Math.cos(n)-i[0]*Math.sin(n),t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function ch(t,e,r,n){var i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[0]*Math.cos(n)-i[1]*Math.sin(n),s[1]=i[0]*Math.sin(n)+i[1]*Math.cos(n),s[2]=i[2],t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function hh(t,e){var r=t[0],n=t[1],i=t[2],s=e[0],a=e[1],o=e[2],l=Math.sqrt(r*r+n*n+i*i),h=Math.sqrt(s*s+a*a+o*o),c=l*h,p=c&&dr(t,e)/c;return Math.acos(Math.min(Math.max(p,-1),1))}function ph(t){return t[0]=0,t[1]=0,t[2]=0,t}function dh(t){return"vec3("+t[0]+", "+t[1]+", "+t[2]+")"}function uh(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]}function fh(t,e){var r=t[0],n=t[1],i=t[2],s=e[0],a=e[1],o=e[2];return Math.abs(r-s)<=F*Math.max(1,Math.abs(r),Math.abs(s))&&Math.abs(n-a)<=F*Math.max(1,Math.abs(n),Math.abs(a))&&Math.abs(i-o)<=F*Math.max(1,Math.abs(i),Math.abs(o))}var mh=ms,gh=gs,yh=ys,xh=xs,vh=vs,gn=fs,bh=bs,_h=(function(){var t=hr();return function(e,r,n,i,s,a){var o,l;for(r||(r=3),n||(n=0),i?l=Math.min(i*r+n,e.length):l=e.length,o=n;o<l;o+=r)t[0]=e[o],t[1]=e[o+1],t[2]=e[o+2],s(t,t,a),e[o]=t[0],e[o+1]=t[1],e[o+2]=t[2];return e}})();function wh(){var t=new Y(4);return Y!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0,t[3]=0),t}function _s(t){var e=new Y(4);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function ws(t,e,r,n){var i=new Y(4);return i[0]=t,i[1]=e,i[2]=r,i[3]=n,i}function Ms(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t}function Ss(t,e,r,n,i){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t}function Ts(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t}function Ps(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t}function Es(t){var e=t[0],r=t[1],n=t[2],i=t[3];return Math.hypot(e,r,n,i)}function Cs(t){var e=t[0],r=t[1],n=t[2],i=t[3];return e*e+r*r+n*n+i*i}function Rs(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=r*r+n*n+i*i+s*s;return a>0&&(a=1/Math.sqrt(a)),t[0]=r*a,t[1]=n*a,t[2]=i*a,t[3]=s*a,t}function Ls(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3]}function ks(t,e,r,n){var i=e[0],s=e[1],a=e[2],o=e[3];return t[0]=i+n*(r[0]-i),t[1]=s+n*(r[1]-s),t[2]=a+n*(r[2]-a),t[3]=o+n*(r[3]-o),t}function As(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]}function Os(t,e){var r=t[0],n=t[1],i=t[2],s=t[3],a=e[0],o=e[1],l=e[2],h=e[3];return Math.abs(r-a)<=F*Math.max(1,Math.abs(r),Math.abs(a))&&Math.abs(n-o)<=F*Math.max(1,Math.abs(n),Math.abs(o))&&Math.abs(i-l)<=F*Math.max(1,Math.abs(i),Math.abs(l))&&Math.abs(s-h)<=F*Math.max(1,Math.abs(s),Math.abs(h))}var p0=(function(){var t=wh();return function(e,r,n,i,s,a){var o,l;for(r||(r=4),n||(n=0),i?l=Math.min(i*r+n,e.length):l=e.length,o=n;o<l;o+=r)t[0]=e[o],t[1]=e[o+1],t[2]=e[o+2],t[3]=e[o+3],s(t,t,a),e[o]=t[0],e[o+1]=t[1],e[o+2]=t[2],e[o+3]=t[3];return e}})();function yn(){var t=new Y(4);return Y!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t[3]=1,t}function Sh(t){return t[0]=0,t[1]=0,t[2]=0,t[3]=1,t}function Is(t,e,r){r=r*.5;var n=Math.sin(r);return t[0]=n*e[0],t[1]=n*e[1],t[2]=n*e[2],t[3]=Math.cos(r),t}function Th(t,e){var r=Math.acos(e[3])*2,n=Math.sin(r/2);return n>F?(t[0]=e[0]/n,t[1]=e[1]/n,t[2]=e[2]/n):(t[0]=1,t[1]=0,t[2]=0),r}function Ph(t,e){var r=Gs(t,e);return Math.acos(2*r*r-1)}function Ns(t,e,r){var n=e[0],i=e[1],s=e[2],a=e[3],o=r[0],l=r[1],h=r[2],c=r[3];return t[0]=n*c+a*o+i*h-s*l,t[1]=i*c+a*l+s*o-n*h,t[2]=s*c+a*h+n*l-i*o,t[3]=a*c-n*o-i*l-s*h,t}function Eh(t,e,r){r*=.5;var n=e[0],i=e[1],s=e[2],a=e[3],o=Math.sin(r),l=Math.cos(r);return t[0]=n*l+a*o,t[1]=i*l+s*o,t[2]=s*l-i*o,t[3]=a*l-n*o,t}function Ch(t,e,r){r*=.5;var n=e[0],i=e[1],s=e[2],a=e[3],o=Math.sin(r),l=Math.cos(r);return t[0]=n*l-s*o,t[1]=i*l+a*o,t[2]=s*l+n*o,t[3]=a*l-i*o,t}function Rh(t,e,r){r*=.5;var n=e[0],i=e[1],s=e[2],a=e[3],o=Math.sin(r),l=Math.cos(r);return t[0]=n*l+i*o,t[1]=i*l-n*o,t[2]=s*l+a*o,t[3]=a*l-s*o,t}function Lh(t,e){var r=e[0],n=e[1],i=e[2];return t[0]=r,t[1]=n,t[2]=i,t[3]=Math.sqrt(Math.abs(1-r*r-n*n-i*i)),t}function Fs(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=Math.sqrt(r*r+n*n+i*i),o=Math.exp(s),l=a>0?o*Math.sin(a)/a:0;return t[0]=r*l,t[1]=n*l,t[2]=i*l,t[3]=o*Math.cos(a),t}function zs(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=Math.sqrt(r*r+n*n+i*i),o=a>0?Math.atan2(a,s)/a:0;return t[0]=r*o,t[1]=n*o,t[2]=i*o,t[3]=.5*Math.log(r*r+n*n+i*i+s*s),t}function kh(t,e,r){return zs(t,e),Bs(t,t,r),Fs(t,t),t}function ur(t,e,r,n){var i=e[0],s=e[1],a=e[2],o=e[3],l=r[0],h=r[1],c=r[2],p=r[3],u,d,g,m,f;return d=i*l+s*h+a*c+o*p,d<0&&(d=-d,l=-l,h=-h,c=-c,p=-p),1-d>F?(u=Math.acos(d),g=Math.sin(u),m=Math.sin((1-n)*u)/g,f=Math.sin(n*u)/g):(m=1-n,f=n),t[0]=m*i+f*l,t[1]=m*s+f*h,t[2]=m*a+f*c,t[3]=m*o+f*p,t}function Ah(t){var e=Oe(),r=Oe(),n=Oe(),i=Math.sqrt(1-e),s=Math.sqrt(e);return t[0]=i*Math.sin(2*Math.PI*r),t[1]=i*Math.cos(2*Math.PI*r),t[2]=s*Math.sin(2*Math.PI*n),t[3]=s*Math.cos(2*Math.PI*n),t}function Oh(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=r*r+n*n+i*i+s*s,o=a?1/a:0;return t[0]=-r*o,t[1]=-n*o,t[2]=-i*o,t[3]=s*o,t}function Ih(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t[3]=e[3],t}function Ds(t,e){var r=e[0]+e[4]+e[8],n;if(r>0)n=Math.sqrt(r+1),t[3]=.5*n,n=.5/n,t[0]=(e[5]-e[7])*n,t[1]=(e[6]-e[2])*n,t[2]=(e[1]-e[3])*n;else{var i=0;e[4]>e[0]&&(i=1),e[8]>e[i*3+i]&&(i=2);var s=(i+1)%3,a=(i+2)%3;n=Math.sqrt(e[i*3+i]-e[s*3+s]-e[a*3+a]+1),t[i]=.5*n,n=.5/n,t[3]=(e[s*3+a]-e[a*3+s])*n,t[s]=(e[s*3+i]+e[i*3+s])*n,t[a]=(e[a*3+i]+e[i*3+a])*n}return t}function Nh(t,e,r,n){var i=.5*Math.PI/180;e*=i,r*=i,n*=i;var s=Math.sin(e),a=Math.cos(e),o=Math.sin(r),l=Math.cos(r),h=Math.sin(n),c=Math.cos(n);return t[0]=s*l*c-a*o*h,t[1]=a*o*c+s*l*h,t[2]=a*l*h-s*o*c,t[3]=a*l*c+s*o*h,t}function Fh(t){return"quat("+t[0]+", "+t[1]+", "+t[2]+", "+t[3]+")"}var zh=_s,Dh=ws,Bh=Ms,Gh=Ss,Vh=Ts,Xh=Ns,Bs=Ps,Gs=Ls,Uh=ks,Vs=Es,qh=Vs,Xs=Cs,Wh=Xs,xn=Rs,Hh=As,Yh=Os,Zh=(function(){var t=hr(),e=pr(1,0,0),r=pr(0,1,0);return function(n,i,s){var a=dr(i,s);return a<-.999999?(At(t,e,i),gn(t)<1e-6&&At(t,r,i),mn(t,t),Is(n,t,Math.PI),n):a>.999999?(n[0]=0,n[1]=0,n[2]=0,n[3]=1,n):(At(t,i,s),n[0]=t[0],n[1]=t[1],n[2]=t[2],n[3]=1+a,xn(n,n))}})(),$h=(function(){var t=yn(),e=yn();return function(r,n,i,s,a,o){return ur(t,n,a,o),ur(e,i,s,o),ur(r,t,e,2*o*(1-o)),r}})(),jh=(function(){var t=fn();return function(e,r,n,i){return t[0]=n[0],t[3]=n[1],t[6]=n[2],t[1]=i[0],t[4]=i[1],t[7]=i[2],t[2]=-r[0],t[5]=-r[1],t[8]=-r[2],xn(e,Ds(e,t))}})();var Qh={panningModel:"HRTF",distanceModel:"inverse",refDistance:1,maxDistance:100,rolloffFactor:1},Kh=.1,Jh=40,Us=.01,qs=.08,ep=1.5,Ws=.05,tp=2e3,vn=(t,e,r)=>Math.min(Math.max(t,e),r),ge=(t,e)=>Math.abs(t-e)<1e-4,Hs=()=>typeof performance<"u"?performance.now():Date.now(),rp=(t,e)=>e>0?(t%e+e)%e:t,np=(t,e)=>e>0?t-e*Math.round(t/e):t;function Ys(){typeof navigator<"u"&&navigator.audioSession&&(navigator.audioSession.type="playback")}function ye(t,e,r,n=0){t&&(n>0?t.linearRampToValueAtTime(e,r.currentTime+n):t.setValueAtTime(e,r.currentTime))}function bn(t){for(let e of["positionX","positionY","positionZ","orientationX","orientationY","orientationZ","forwardX","forwardY","forwardZ","upX","upY","upZ"])if(t[e])try{t[e].automationRate="k-rate"}catch{}}function _n(t){try{t?.disconnect()}catch{}}var Je=class{#e=null;#i=null;#t=!0;#r=!1;#n=1;#s=1;#o={};#h=[0,0,0];#a=new Float32Array(9);#l=!1;#d=0;#p=0;#f=P.create();#u=null;#c=null;#m=null;#y=null;#_=null;#S=[];#g=!1;#x=!1;#P=!1;#w=!1;#b=!1;#E=null;#v=0;#M=0;#L=0;#k=-1;#T=[NaN,NaN,NaN];#A=0;#C=null;constructor({context:e=null,destination:r=null,panner:n=null}={}){e&&(this.#e=e,this.#i=r??e.destination,this.#t=!1,bn(e.listener)),n&&(this.#o={...n}),Ys(),typeof document<"u"&&document.addEventListener("visibilitychange",this.#X)}#X=()=>{document.hidden?this.#I():this.#e&&this.#e.state!=="running"&&this.#r&&this.#e.resume().catch(()=>{})};get context(){return this.#e}get destination(){return this.#i}get enabled(){return this.#r&&this.#e?.state==="running"&&!this.#P}get isLoaded(){return!this.#g||!this.#r||this.#e?.state!=="running"||this.#P}get isBuffering(){return!this.#r||!this.#c||this.#x||this.#P?!1:!this.#w||this.#b||this.#c.paused||this.#c.readyState<3||this.#c.seeking||this.#E!==null||this.#L>0}get clockRate(){return!this.#r||!this.#c||this.#x||this.#P||Math.abs(this.#M)<Us?1:1+vn(ep*this.#M,-Ws,Ws)}attach(e){return this.#C=e,e.follow={ready:()=>this.#z(e),rate:()=>this.clockRate},this.#O(),this}enable(){this.#r=!0,this.#P=!1,Ys();let e=this.#R();e&&e.state!=="running"&&e.resume().catch(()=>{}),this.#O()}disable(){this.#r=!1,this.#I(),this.#O()}setVolume(e){this.#n=vn(e,0,1),this.#_&&this.#e&&this.#_.gain.setTargetAtTime(this.#n,this.#e.currentTime,.01),this.#C&&(this.#C.volume=this.#n)}setRate(e){this.#s=vn(Number.isFinite(e)?e:1,.1,4),this.#c&&(this.#c.playbackRate=this.#s)}setPanner(e){e&&(Object.assign(this.#o,e),this.#U(e))}seek(e){this.#B(),this.#E=Number.isFinite(e)?Math.max(0,e):0,this.#F()}async load(e){if(e===this.#u&&this.#c&&!this.#x)return;this.unload();let r=this.#R();if(!r)return;this.#u=e,this.#g=!0,this.#x=!1,this.#P=!1;let n=++this.#A,i=new Audio;i.crossOrigin="anonymous",i.preload="auto",i.loop=!0,i.preservesPitch=!0,i.playbackRate=this.#s;let s=r.createPanner();bn(s);let a=r.createGain();a.gain.setValueAtTime(this.#n,r.currentTime);let o=r.createMediaElementSource(i);o.connect(s),s.connect(a),a.connect(this.#i),this.#c=i,this.#m=o,this.#y=s,this.#_=a,this.#U({...Qh,...this.#o}),this.#q(this.#h[0],this.#h[1],this.#h[2],0),await new Promise(l=>{let h=()=>{n===this.#A&&(this.#g=!1),l()};this.#G("loadedmetadata",()=>this.#F()),this.#G("canplay",()=>{i.readyState>=3&&h()}),this.#G("loadeddata",()=>{i.readyState>=3&&h()}),this.#G("error",()=>{this.#x=!0,this.#I(),h()}),i.src=e,i.load(),i.readyState>=3&&h()})}unload(){this.#A++,this.#I();for(let[e,r]of this.#S)this.#c?.removeEventListener(e,r);this.#S=[],this.#c&&(this.#c.removeAttribute("src"),this.#c.load()),_n(this.#m),_n(this.#y),_n(this.#_),this.#c=this.#m=this.#y=this.#_=null,this.#u=null,this.#g=!1,this.#x=!1,this.#P=!1,this.#k=-1,this.#T=[NaN,NaN,NaN],this.#l=!1}setSourcePose(e,r=null,n=1){let i=this.#f;r?P.set(i,(r.x??r[0]??0)*n,(r.y??r[1]??0)*n,(r.z??r[2]??0)*n):P.set(i,0,0,0),P.transformMat4(i,i,e),this.#h=[i[0],i[1],i[2]];let s=this.#V("spatial");s>=0&&this.#q(i[0],i[1],i[2],s)}setListenerPose(e){if(!this.#e?.listener)return;let r=this.#V("listener");if(r<0)return;let n=this.#a,i=e[12],s=e[13],a=e[14],o=-e[8],l=-e[9],h=-e[10],c=e[4],p=e[5],u=e[6];if(this.#l&&ge(i,n[0])&&ge(s,n[1])&&ge(a,n[2])&&ge(o,n[3])&&ge(l,n[4])&&ge(h,n[5])&&ge(c,n[6])&&ge(p,n[7])&&ge(u,n[8]))return;n.set([i,s,a,o,l,h,c,p,u]),this.#l=!0;let d=this.#e.listener;ye(d.positionX,i,this.#e,r),ye(d.positionY,s,this.#e,r),ye(d.positionZ,a,this.#e,r),ye(d.forwardX,o,this.#e,r),ye(d.forwardY,l,this.#e,r),ye(d.forwardZ,h,this.#e,r),ye(d.upX,c,this.#e,r),ye(d.upY,p,this.#e,r),ye(d.upZ,u,this.#e,r)}dispose(){typeof document<"u"&&document.removeEventListener("visibilitychange",this.#X),this.unload(),this.#C&&(this.#C.follow=null,this.#C.audio=null,this.#C=null),this.#t&&this.#e?.close?.().catch(()=>{}),this.#e=null,this.#i=null}#R(){if(this.#e)return this.#e;if(typeof AudioContext>"u")return null;try{return this.#e=new AudioContext,this.#i=this.#e.destination,this.#t=!0,bn(this.#e.listener),this.#l=!1,this.#e}catch{return null}}#O(){this.#C&&(this.#C.audio=this.enabled&&this.#e?{context:this.#e,destination:this.#i}:null,this.#C.volume=this.#n)}#z(e){this.#O(),e.clock.speed!==this.#s&&this.setRate(e.clock.speed);let r=e.clock.time;this.#k>=0&&Math.abs(r-this.#k)>.25&&this.seek(r),this.#k=r;let n=e.clock.playing&&e.isReady&&!e.isBuffering;return!this.#r||!n||!this.#c?(this.#I(),!0):(this.#N(r),this.#W(r),!this.isBuffering)}#N(e){if(this.#x||this.#P||!this.#c||this.#w&&!this.#c.paused||this.#b)return;this.seek(e);let r=++this.#v;this.#b=!0;try{Promise.resolve(this.#c.play()).then(()=>{r!==this.#v||!this.#c||(this.#b=!1,this.#w=!0)}).catch(n=>this.#D(r,n))}catch(n){this.#D(r,n)}}#D(e,r){e!==this.#v||!this.#c||(this.#b=!1,this.#w=!1,r?.name==="NotAllowedError"?(this.#P=!0,this.#c.pause()):r?.name!=="AbortError"&&(this.#x=!0))}#I(){this.#v++,this.#b=!1,this.#w=!1,this.#B(),this.#c&&!this.#c.paused&&this.#c.pause()}#W(e){if(this.isBuffering||!this.#c||this.#e?.state!=="running"){this.#B();return}let r=this.#c.currentTime-e,n=this.#c.duration;Number.isFinite(n)&&n>0&&(r=np(r,n));let i=Hs();if(r<-qs?this.#L||=i:r>-Us&&(this.#L=0),r>qs||this.#L&&i-this.#L>tp){this.seek(e);return}this.#M=r}#F(){if(this.#E===null||!this.#c||this.#c.readyState<1)return;let e=this.#c.duration,r=Number.isFinite(e)&&e>0?rp(this.#E,e):this.#E;Math.abs(this.#c.currentTime-r)>.005&&(this.#c.currentTime=r),this.#E=null}#B(){this.#M=0,this.#L=0}#U(e){let r=this.#y;r&&(e.panningModel&&(r.panningModel=e.panningModel),e.distanceModel&&(r.distanceModel=e.distanceModel),typeof e.refDistance=="number"&&(r.refDistance=e.refDistance),typeof e.maxDistance=="number"&&(r.maxDistance=e.maxDistance),typeof e.rolloffFactor=="number"&&(r.rolloffFactor=e.rolloffFactor))}#q(e,r,n,i){if(!this.#y||!this.#e)return;let[s,a,o]=this.#T;ge(e,s)&&ge(r,a)&&ge(n,o)||(this.#T=[e,r,n],ye(this.#y.positionX,e,this.#e,i),ye(this.#y.positionY,r,this.#e,i),ye(this.#y.positionZ,n,this.#e,i))}#G(e,r){this.#S.push([e,r]),this.#c.addEventListener(e,r)}#V(e){let r=Hs(),n=e==="listener"?this.#d:this.#p;return n&&r-n<Jh?-1:(e==="listener"?this.#d=r:this.#p=r,n?Math.min((r-n)/1e3,Kh):0)}};var ip=1,Zs=.5,sp=P.fromValues(0,0,-1);function fr(t,e="floor"){if(e==="eyes")return{eye:[0,0,0],target:[t[0],0,Math.min(t[2],-Zs)]};let r=P.fromValues(t[0],0,t[2]);P.length(r)>Zs?P.normalize(r,r):P.copy(r,sp);let n=P.dot(r,t)+ip;return{eye:[t[0]-r[0]*n,t[1],t[2]-r[2]*n],target:[t[0],t[1],t[2]]}}var $s="gr-wt",js=()=>globalThis.crypto?.randomUUID?.();function op(){try{let t=sessionStorage.getItem($s);return t||sessionStorage.setItem($s,t=crypto.randomUUID()),t}catch{return js()}}function ap(t){let e=[];for(let r of[...t].sort((n,i)=>n-i)){let n=e.at(-1);n?.end===r?n.end=r+1:e.push({start:r,end:r+1})}return e}var Xe=class{#e=js();#i;#t=new Map;#r=0;#n=!1;#s=()=>{document.hidden&&this.#o()};dispose(){this.#n&&typeof document<"u"&&(document.removeEventListener("visibilitychange",this.#s),this.#n=!1),this.#o(),this.#t.clear()}[Symbol.dispose](){this.dispose()}track(e){if(!this.#e||!e.url||!e.token)return null;!this.#n&&typeof document<"u"&&(document.addEventListener("visibilitychange",this.#s),this.#n=!0),this.#i??=op();let r=`${e.url}`.replace(/\/*$/,"/watch-time"),n=this.#t.get(r)??{token:"",seconds:0,watched:new Set,reported:0};return n.token=e.token,this.#t.set(r,n),(i,s)=>{n.seconds+=i,n.watched.add(Math.floor(s)),this.#r+=i,this.#r>=5&&this.#o()}}#o(){this.#r=0;for(let[e,r]of this.#t){let n=Math.round(r.seconds);n!==r.reported&&(r.reported=n,fetch(e,{method:"POST",headers:{"Content-Type":"application/json","X-VIEW-TOKEN":r.token},body:JSON.stringify({sessionId:this.#i,viewId:this.#e,seconds:n,ranges:ap(r.watched)}),keepalive:!0,credentials:"omit",referrerPolicy:"no-referrer"}).catch(()=>{}))}}},Qs=new Xe;var wn={alpha:!0,premultipliedAlpha:!0,depth:!0,stencil:!1,antialias:!1,powerPreference:"high-performance",xrCompatible:!0};function mr(){let t=document.createElement("canvas");return t.style.cssText="display:block;width:100%;height:100%;touch-action:none",t}function Mn(t,e){if(!e)return A.identity(t);let r=e.rotation?[e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.w]:[0,0,0,1],n=e.translation?[e.translation.x,e.translation.y,e.translation.z]:[0,0,0],i=e.scale?[e.scale.x,e.scale.y,e.scale.z]:[1,1,1];return A.fromRotationTranslationScale(t,r,n,i)}var Sn=(t,e,r=0,n=.1)=>e?Math.min(Math.max((t-e)/1e3,0),n):r,et=class t{static reportWatchTime=!0;#e;#i;#t;#r;#n;#s=null;#o=null;#h="#000";#a=null;#l=null;#d=null;#p=null;#f=null;#u;#c;#m;#y;#_;#S={vr:!1,ar:!1};#g=null;#x=0;#P=0;#w=!1;#b=!1;#E=0;#v=null;#M=null;#L=void 0;#k=new Xe;#T=null;#A=0;#C=A.create();#X=A.create();#R=A.create();#O=P.create();onProgress=null;onReady=null;onError=null;onFrame=null;onEnded=null;onModeChange=null;static async create(e,{container:r,device:n=null,audio:i=null,backend:s="pure",xrBackend:a="auto",plugins:o=[],maxSplatsCount:l=0}={}){if(!r)throw new Error("container element required");let h=a!=="webgl"&&"XRGPUBinding"in globalThis,c=!n,p=n??await e.requestDevice({xrCompatible:h,onError:_=>{}}),u=navigator.gpu.getPreferredCanvasFormat(),d=mr();r.appendChild(d);let g=null,m=null;if(s==="hybrid"){if(m=d.getContext("webgl2",wn),!m)throw new Error("WebGL2 not available")}else{if(g=d.getContext("webgpu"),!g)throw new Error("WebGPU canvas context not available");g.configure({device:p,format:u,alphaMode:"premultiplied"})}let f=await e.create({device:p,format:u,gl:m,path:s,maxSplatsCount:l}),y=new t({player:f,device:p,ownsDevice:c,format:u,canvas:d,surface:g,gl:m,audio:new Je(i??{}),plugins:o.filter(Boolean),spawnOf:e.spawnOf,xrBackend:a,gpuXR:h});return await y.checkXR(),y}constructor(e){this.#e=e.player,this.#i=e.device,this.#t=e.ownsDevice,this.#r=e.format,this.#n=e.canvas,e.surface&&(this.#s=e.canvas),e.gl&&(this.#o=e.canvas),this.#a=e.surface,this.#l=e.gl,this.#u=e.audio.attach(this.#e),this.#c=e.plugins,this.#m=e.spawnOf,this.#y=e.xrBackend,this.#_=e.gpuXR,this.#e.camera.attach(this.#n),this.#Y()}get player(){return this.#e}get device(){return this.#i}get canvas(){return this.#n}get audio(){return this.#u}get camera(){return this.#e.camera}get xr(){return this.#g}get source(){return this.#v}get backend(){return this.#e.path}get mode(){return this.#g?this.#g.mode:this.#e.path==="hybrid"?"hw":"pw"}get xrBackend(){return this.#g?.api??(this.#_?"webgpu":"webgl")}get audioEnabled(){return this.#u.enabled}enableAudio(){this.#u.enable()}disableAudio(){this.#u.disable()}setVolume(e){this.#u.setVolume(e)}async checkXR(){let e=async r=>await navigator.xr?.isSessionSupported(r).catch(()=>!1)??!1;this.#S={vr:await e("immersive-vr"),ar:await e("immersive-ar")}}supports(e){return e==="pw"||e==="hw"?!0:!!this.#S[e]&&(this.#y!=="webgpu"||this.#_)}start(){this.#w=!0,this.#z()}stop(){this.#w=!1,this.#N()}setBackground(e){this.#h=e||"#000",this.#n.style.background=this.#h}setBackend(e){if(e!=="pure"&&e!=="hybrid")throw new Error(`Unknown backend "${e}"`);if(this.#g||e===this.#e.path)return;let r=this.mode,n;if(e==="hybrid"){if(this.#a?.unconfigure?.(),!this.#o){let s=mr(),a=s.getContext("webgl2",wn);if(!a)throw new Error("WebGL2 not available");this.#o=s,this.#l=a}n=this.#o}else{if(!this.#s){let s=mr(),a=s.getContext("webgpu");if(!a)throw new Error("WebGPU canvas context not available");this.#s=s,this.#a=a}this.#a.configure({device:this.#i,format:this.#r,alphaMode:"premultiplied"}),n=this.#s}let i=this.#n;n.width=i.width,n.height=i.height,n.style.background=this.#h,n.style.visibility=i.style.visibility,this.#e.camera.detach(),this.#f?.unobserve(i),i.replaceWith(n),this.#n=n,this.#f?.observe(n),this.#e.camera.attach(n),this.#e.usePath(e,{gl:this.#l}),this.onModeChange?.(this.mode,r)}setInitialTransform(e){Mn(this.#C,e),this.#e.camera.framed=!1;for(let r of this.#c)r.onSource?.(this.#v,this.#V({initialTransform:e??null}))}async open(e){let r=++this.#E,n=()=>r===this.#E;this.#N(),this.#e.clear(),this.#u.unload(),this.#M=null,this.#v=e,this.#L=void 0,this.#b=!0,this.#A=0,this.#T=t.reportWatchTime?this.#k.track(e):null,this.#H(!1),Mn(this.#C,e.initialTransform),this.setBackground(e.background??"#000"),e.controls&&this.#e.camera.setMode(e.controls),e.slowMo||this.#e.setSpeed(1),this.#e.camera.framed=!1;for(let i of this.#c)i.onSource?.(e,this.#V());try{if(e.audio&&this.#u.load(e.audio),e.staticUrl){let i=await(await fetch(e.staticUrl)).arrayBuffer();if(!n())return;let s=new File([i],"static.sog");if(this.#M=await this.#e.add({file:s,type:"static"}),!n())return;e.staticTransform&&this.#M.setTransform(Mn(A.create(),e.staticTransform))}await this.#e.add(e)}catch(i){if(!n())return;this.#b=!1,this.onError?.(i instanceof Error?i:new Error(String(i)),"load");return}n()&&this.#z()}close(){++this.#E,this.#N(),this.#e.clear(),this.#u.unload(),this.#M=null,this.#v=null,this.#T=null,this.#b=!1,this.#w=!1;for(let e of this.#c)e.onSource?.(null,this.#V())}async enterXR(e="vr"){if(this.#g)return this.#g;if(!this.supports(e))throw new Error(`${e.toUpperCase()} not supported`);let r=this.mode;this.#N(),this.#e.camera.detach();let n=[...new Set(this.#c.flatMap(h=>h.xrFeatures??[]))],i=this.#l??(this.#d??=mr().getContext("webgl2",wn)),s=await this.#e.enterXR({mode:e,features:n,gl:i}),a=s.api==="webgpu"?{device:this.#i,format:s.binding.getPreferredColorFormat()}:null,o={...this.#V(),xr:s,gpu:a,spawnOf:this.#m,manipulator:null};try{for(let h of this.#c)await h.onXRStart?.(o)}catch(h){for(let c of this.#c)c.onXREnd?.();throw s.exit(),this.#e.camera.attach(this.#n),(this.#w||this.#b)&&this.#z(),h}let l=0;return s.onReset=()=>{for(let h of this.#c)h.onXRReset?.()},s.onDraw=h=>{for(let c of this.#c)c.onXRDraw?.(h)},s.onFrame=({now:h,frame:c,pose:p,space:u})=>{let d=Sn(h,l,.013888888888888888);l=h,this.#F(h);let g={dt:d,now:h,frame:c,pose:p,space:u,sources:c.session.inputSources,xr:s,player:this.#e,placement:null,roomMatrix:null,scale:1,hands:null,manipulator:null,layers:[],uiActive:this.#c.some(m=>m.uiActive),uiDragging:this.#c.some(m=>m.uiDragging)};for(let m of this.#c)m.onXRInput?.(g);g.placement&&(s.placement=g.placement);for(let m of this.#c)m.onXRFrame?.(g);s.binding&&g.layers.length?s.layers=g.layers:s.binding&&s.layers.length&&(s.layers=[]),this.#G(p.transform.matrix,g.placement??this.#C,g.scale),this.#U(h)},s.onEnd=()=>{for(let c of this.#c)c.onXREnd?.();if(this.#g!==s)return;let h=s.mode;this.#g=null,this.#e.camera.attach(this.#n),(this.#w||this.#b)&&this.#z(),this.onModeChange?.(this.mode,h)},this.#g=s,this.onModeChange?.(e,r),s}async exitXR(){let e=this.#g;if(e)try{await e.session?.end()}catch{}}dispose(){++this.#E,this.#N();let e=this.#g;this.#g=null,e&&(e.onFrame=e.onDraw=e.onReset=e.onEnd=null,e.exit());for(let r of this.#c)r.dispose?.();this.#e.camera.detach(),this.#f?.disconnect(),this.#u.dispose(),this.#k.dispose(),this.#e.dispose(),this.#s?.remove(),this.#o?.remove(),this.#t&&this.#i?.destroy?.()}[Symbol.dispose](){this.dispose()}#z(){!this.#g&&!this.#x&&(this.#x=requestAnimationFrame(this.#D))}#N(){this.#x&&cancelAnimationFrame(this.#x),this.#x=0,this.#P=0}#D=e=>{this.#x=requestAnimationFrame(this.#D);let r=Sn(e,this.#P,1/60);if(this.#P=e,this.#F(e),!this.#w&&!this.#b)return this.#N();let n=this.#e.camera;n.update(r);let{width:i,height:s}=this.#n;if(i&&s){this.#I(e,i,s);let a=n.framed?n.pose(this.#X):null;if(this.#H(n.framed),a){this.#G(a,this.#C,1);let o=n.projection(this.#R,i/s,!1);for(let l of this.#c)l.onScreenFrame?.({dt:r,canvas:this.#n,pose:a,projection:o,player:this.#e,splatsMask:this.#W})}}this.#U(e)};#I(e,r,n){if(this.#e.path==="pure"){let s=this.#a.getCurrentTexture();this.#e.frame({now:e,width:r,height:n,color:s,model:this.#C});return}let i=this.#l;i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clearDepth(1),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.disable(i.DEPTH_TEST),this.#e.frame({now:e,width:r,height:n,model:this.#C})}#W=()=>{if(!this.#M||this.#e.path!=="pure")return this.#n;let e=Math.max(1,this.#n.width>>2),r=Math.max(1,this.#n.height>>2);this.#p||(this.#p=new OffscreenCanvas(e,r),this.#p.getContext("webgpu").configure({device:this.#i,format:this.#r,alphaMode:"premultiplied"})),this.#p.width!==e&&(this.#p.width=e),this.#p.height!==r&&(this.#p.height=r);let n=this.#p.getContext("webgpu").getCurrentTexture();return this.#e.frame({width:e,height:r,color:n,model:this.#C,filter:s=>s!==this.#M})?this.#p:null};#F(e){if(!this.#b)return;let r=this.#e;if(!r.isReady||!this.#u.isLoaded){let n=r.error;n&&(this.#b=!1,this.onError?.(Object.assign(new Error(n.message),n),"load"));return}this.#b=!1,this.#L=r.viewpoint("vr")??r.viewpoint("display"),this.#B(),r.play(),this.#A=e;for(let n of this.#c)n.onReady?.(this.#V());this.onProgress?.(100),this.onReady?.()}#B(){let e=this.#v,r=this.#e;if(this.#g||r.camera.framed||r.viewpoint("display",this.#C)||!e?.initialTransform&&!e?.sceneCenter&&e?.origin!=="eyes")return;let n=r.box(this.#C),i=r.objects.length===1?r.objects[0].pivot(this.#C):null,s=null;if(e.sceneCenter?(P.set(this.#O,e.sceneCenter.x,e.sceneCenter.y,e.sceneCenter.z),s=P.transformMat4(this.#O,this.#O,this.#C)):i?s=i:n&&(s=P.lerp(this.#O,n.min,n.max,.5)),!s)return;let a=i??s;n&&r.camera.setBBox(n,r.portalBox?.(this.#C)??null,a,!1);let{eye:o,target:l}=fr(s,e.origin??"floor");r.camera.setView(o,l,a)}#U(e){let r=this.#e;this.#b&&this.onProgress?.(Math.round(r.progress*100)),this.#q(e),r.clock.ended&&(r.clock.ended=!1,this.onEnded?.(this.#v)),this.onFrame?.()}#q(e){let r=this.#e,n=r.clock.playing&&r.isReady&&!r.isBuffering;n&&this.#A>0&&this.#T?.(Sn(e,this.#A,0,1),r.clock.time),this.#A=n?e:0}#G(e,r,n=1){let i=this.#v?.audioPosition,s=i?[i.x,i.y,i.z]:null;if(!s){let a=this.#e.box();a&&(s=P.lerp(this.#O,a.min,a.max,.5))}s&&this.#u.setSourcePose(r,s,n!==1?1/n:1),this.#u.setListenerPose(e)}#V(e=null){return{app:this,player:this.#e,device:this.#i,source:this.#v,model:this.#C,viewpoint:this.#L??null,...e}}#H(e){this.#n.style.visibility=e?"visible":"hidden"}#Y(){this.#f=new ResizeObserver(([e])=>{if(!e)return;let r=this.#n,n=Math.min(Math.max(devicePixelRatio||1,1),2),i=Math.round(e.contentRect.width*n),s=Math.round(e.contentRect.height*n);i>0&&s>0&&(r.width!==i||r.height!==s)&&(r.width=i,r.height=s)}),this.#f.observe(this.#n)}};async function tt(t="@gracia/web-sdk/wasm"){for(let e=0;;e++)try{return(await import(t)).GraciaWebPlayer}catch{await new Promise(n=>setTimeout(n,1e3))}}var Se=Object.freeze([1,.75,.5,.25]);async function gr(t,e,r){let n=`${t.replace(/\/+$/,"")}/${e}`,i=await fetch(n,{headers:{"X-VIEW-TOKEN":r}});if(!i.ok)throw new Error(`Streaming metadata fetch failed: ${i.status} ${i.statusText}`);let s=await i.json();return{metadata:s.metadata??null,audioFileLink:s.audioFileLink??null}}async function Ue(t,e){let r=e.replace(/\/+$/,"");return Promise.all(t.map(async(n,i)=>{let{metadata:s,audioFileLink:a}=await gr(r,n.streamingId,n.token);return{id:n.streamingId,label:n.label??s?.name??n.streamingId,url:`${r}/${n.streamingId}/`,token:n.token,displayName:s?.name??void 0,audio:a&&s?.withAudio!==!1?a:void 0,initialTransform:s?.initialSpawn??null,bounds:s?.bounds??null,sceneCenter:s?.sceneCenter??null,origin:s?.isPOV?"eyes":"floor",slowMo:s?.slowMoAllowed??!1,locked:!1,scaleLocked:!0,autoSwitchToNext:!0,resetPositionOnStart:n.settings?.resetPositionOnStart,...n.rawMetadata}}))}var Tn=P.fromValues(0,1,0),Pn=P.fromValues(0,0,-1),Ot=A.fromScaling(A.create(),[1,1,-1]),En=A.multiply(A.create(),Ot,A.fromTranslation(A.create(),[0,1,-1])),lp=A.create(),cp=.04,hp=.5,pp=1,dp=Math.PI/6,Js=(t,e,r)=>Math.min(Math.max(t,e),r),up=(t,e,r)=>e===r?t>=r?1:0:Js((t-e)/(r-e),0,1),fp=t=>Math.atan2(Math.sin(t),Math.cos(t)),ee=P.create(),rt=P.create(),Rn=P.create(),pe=D.create(),qe=A.create(),mp=A.create();function Ks(t,e){let r=e?.rotation?[e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.w]:[0,0,0,1],n=e?.translation?[e.translation.x,e.translation.y,e.translation.z]:[0,0,0],i=e?.scale?[e.scale.x,e.scale.y,e.scale.z]:[1,1,1];return A.fromRotationTranslationScale(t,r,n,i)}function Cn(t,e,r){return A.fromQuat(t,e),t[12]=r.x??r[0],t[13]=r.y??r[1],t[14]=r.z??r[2],t}function gp(t,e,r,n,i,s){return A.fromTranslation(t,e),A.scale(t,t,n),A.translate(t,t,i),A.multiply(t,t,A.fromQuat(qe,r)),A.translate(t,t,P.negate(Rn,i)),A.multiply(t,t,s)}var nt=class{#e=P.create();#i=D.create();#t=1;#r=P.create();#n=A.clone(En);#s=A.clone(En);#o=null;#h=!1;#a=!1;#l;#d=A.create();#p=null;#f=!1;#u=A.create();#c=A.create();#m="none";#y=P.create();#_={mid:P.create(),dist:0,axX:0,axZ:0};#S="undecided";#g=0;#x=0;#P=!1;#w=!1;#b=!1;constructor(e=null){this.#l=e}get position(){return this.#e}get scale(){return this.#t}get sceneTransform(){return this.#n}get scaleLocked(){return this.#P}set scaleLocked(e){this.#P=!!e}setCenter(e,r,n){P.set(this.#r,e,r,n)}setSceneTransform(e,r=null,n=null){let i=typeof r=="string"?r:n??"floor",s=r&&typeof r=="object"?r:null;if(this.#o=e,this.#h=!!e&&i==="eyes"&&!s,this.#a=this.#h,this.#f=!!s,!e&&!s){this.#p=null,this.#v(En);return}let a=this.#d;if(e?Ks(a,e):A.identity(a),s){let o=typeof s.length=="number"&&s.length===16?s:Cn(qe,D.set(pe,s.rotation[0],s.rotation[1],s.rotation[2],s.rotation[3]),s.position);this.#p=A.multiply(A.create(),a,o),this.#E(lp)}else this.#p=null,this.#v(Ot)}spawn(e){if(!this.#f||!e)return!1;this.#f=!1;let r=e.orientation;return D.set(pe,r.x,r.y,r.z,r.w),this.#E(Cn(qe,pe,e.position)),!0}#E(e){if(A.copy(this.#s,Ot),A.copy(this.#n,Ot),this.#p&&this.#l){let r=this.#l(mp,this.#p,e);A.multiply(this.#s,this.#s,r),A.multiply(this.#n,this.#n,r)}A.multiply(this.#n,this.#n,this.#d)}resetToInitial(){P.set(this.#e,0,0,0),this.#t=1,D.identity(this.#i),this.reanchor()}reanchor(){this.#a=this.#h}anchor(e){if(!this.#a||!e)return!1;this.#a=!1;let r=e.orientation;return D.set(pe,r.x,r.y,r.z,r.w),P.transformQuat(ee,Pn,pe),D.setAxisAngle(pe,Tn,Math.atan2(-ee[0],-ee[2])),Cn(qe,pe,e.position),A.multiply(qe,Ot,qe),this.#v(qe),!0}#v(e){A.copy(this.#s,e),this.#o?(Ks(this.#n,this.#o),A.multiply(this.#n,e,this.#n)):A.copy(this.#n,e)}reset(){this.#m="none"}isHeld(e){return this.#m==="dual"||this.#m===e}update(e,r,n,i,s=!0,a=null){for(let u of n)this.#T(u,i,a);let o=e.gripTransform?.position,l=r.gripTransform?.position,h=s&&e.active&&e.gripping&&!!o,c=s&&r.active&&r.gripping&&!!l,p=h&&e.grabRestart||c&&r.grabRestart;h&&c?this.#k(o,l,p):h?this.#L("left",o,p):c?this.#L("right",l,p):this.reset()}buildModelMatrix(){return this.#M(this.#u,this.#n)}buildRoomMatrix(){return this.#M(this.#c,this.#s)}#M(e,r){return P.transformMat4(ee,this.#r,this.#n),P.set(rt,this.#t,this.#t,-this.#t),gp(e,this.#e,this.#i,rt,ee,r)}#L(e,r,n){if(n||this.#m!==e){this.#m=e,P.set(this.#y,r.x,r.y,r.z);return}P.set(ee,r.x-this.#y[0],r.y-this.#y[1],r.z-this.#y[2]),P.set(this.#y,r.x,r.y,r.z),!(P.squaredLength(ee)>.01)&&P.add(this.#e,this.#e,ee)}#k(e,r,n){P.set(ee,(e.x+r.x)*.5,(e.y+r.y)*.5,(e.z+r.z)*.5);let i=Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z),s=i||1,a=(r.x-e.x)/s,o=(r.z-e.z)/s,l=this.#_;if(n||this.#m!=="dual"){this.#m="dual",P.copy(l.mid,ee),l.dist=i,l.axX=a,l.axZ=o,this.#S="undecided",this.#g=0,this.#x=0;return}let h=0;l.dist>.03&&i>.03&&(h=Math.abs(Math.log(i/l.dist)));let c=l.axX,p=l.axZ;l.axX=a,l.axZ=o;let u=up(Math.min(Math.hypot(c,p),Math.hypot(a,o)),.08,.33),d=u>0?fp(Math.atan2(o,a)-Math.atan2(p,c))*u:0;if(this.#S==="undecided"){this.#P||(this.#g+=h),this.#x+=Math.abs(d);let g=cp;(this.#g>=g||this.#x>=g)&&(this.#S=this.#g>=this.#x?"scale":"rotate")}if(this.#S==="scale"&&!this.#P&&l.dist>.03&&i>.03){let g=this.#t;this.#t=Js(g*(i/l.dist),.01,100);let m=this.#t-g;P.transformMat4(rt,this.#r,this.#n),this.#e[0]-=rt[0]*m,this.#e[1]-=rt[1]*m,this.#e[2]+=rt[2]*m}this.#S==="rotate"&&Math.abs(d)>5e-4&&(D.setAxisAngle(pe,Tn,d),D.multiply(this.#i,pe,this.#i)),P.sub(Rn,ee,l.mid),P.add(this.#e,this.#e,Rn),P.copy(l.mid,ee),l.dist=i}#T(e,r,n){let i=e.gamepad;if(!i?.axes||i.axes.length<2)return;let s=i.axes.length>=4?2:0;this.#A(i.axes[s],-i.axes[s+1],r,n);let a=i.buttons?.[3]?.pressed??!1;e.handedness==="left"?(a&&!this.#w&&this.resetToInitial(),this.#w=a):(a&&!this.#b&&this.resetToInitial(),this.#b=a)}#A(e,r,n,i){if(Math.hypot(e,r)<=hp)return;if(Math.abs(r)<=Math.abs(e)){D.setAxisAngle(pe,Tn,-Math.sign(e)*dp*n),D.multiply(this.#i,pe,this.#i);return}if(!i)return;let s=i.orientation;D.set(pe,s.x,s.y,s.z,s.w),P.transformQuat(ee,Pn,pe),ee[1]=0;let a=P.length(ee);a>1e-6?P.scale(ee,ee,1/a):P.copy(ee,Pn),P.scaleAndAdd(this.#e,this.#e,ee,-r*pp*n)}};var yp=P.fromValues(1,0,0),yr=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z),eo=t=>({x:t[0],y:t[1],z:t[2]}),to=t=>({x:t[0],y:t[1],z:t[2],w:t[3]}),Ln=class{on=!1;#e=-1;update(e){this.#e<0?this.#e=e:this.#e=e>this.#e?e:(this.#e+e)*.5,this.on=this.#e<(this.on?.018:.015)}reset(){this.on=!1,this.#e=-1}},kn=class t{static#e=30;static#i=300;static#t=.02;#r=!1;#n=0;#s=null;tapped=!1;update(e,r){if(this.tapped=!1,e&&!this.#r)this.#n=performance.now(),this.#s=r?{x:r.x,y:r.y,z:r.z}:null;else if(!e&&this.#r){let n=performance.now()-this.#n,i=this.#s&&r?yr(r,this.#s):0;n>=t.#e&&n<=t.#i&&i<t.#t&&(this.tapped=!0)}this.#r=e}reset(){this.#r=!1,this.tapped=!1,this.#s=null}},xr=class t{static#e=30;static#i=300;#t=!1;#r=0;tapped=!1;update(e){if(this.tapped=!1,e&&!this.#t)this.#r=performance.now(),this.#t=!0;else if(!e&&this.#t){let r=performance.now()-this.#r;r>=t.#e&&r<=t.#i&&(this.tapped=!0),this.#t=!1}}reset(){this.#t=!1,this.tapped=!1}},An=class{#e=[!1,!1];update(e){if(!e||e.length<=6)return 0;let r=e[5]?.pressed??!1,n=e[6]?.pressed??!1,i=r&&!this.#e[0]?-1:n&&!this.#e[1]?1:0;return this.#e[0]=r,this.#e[1]=n,i}reset(){this.#e[0]=this.#e[1]=!1}};function ro(){return{active:!1,gripping:!1,grabRestart:!1,triggerPressed:!1,menuPressed:!1,microSwipe:0,isTransientPointer:!1,rayTransform:null,gripTransform:null,indexTip:null,thumbTip:null,isHandProfile:!1}}var it=class{#e=D.setAxisAngle(D.create(),yp,-.8);left=ro();right=ro();stickSrcs=[];#i=null;#t=null;#r;#n=P.create();#s=D.create();#o;#h=new xr;#a=new xr;constructor({directGrab:e=!1}={}){this.#o=e;let r=n=>({side:n,pinch:new Ln,tap:new kn,swipe:new An,smooth:P.create(),smoothActive:!1,rayPos:P.create(),rayOri:D.create(),rayActive:!1});this.#r=new Map([[this.left,r("left")],[this.right,r("right")]])}#l(e){e.active=e.gripping=e.isHandProfile=e.grabRestart=e.triggerPressed=e.menuPressed=e.isTransientPointer=!1,e.microSwipe=0,e.rayTransform=e.gripTransform=e.indexTip=e.thumbTip=null}read(e,r,n,i){this.#l(this.left),this.#l(this.right),this.stickSrcs.length=0;let s=null,a=null;for(let o of n||[]){if(o.targetRayMode==="transient-pointer"){let h=e.getPose(o.targetRaySpace,r);if(!h)continue;let p=((o.gripSpace?e.getPose(o.gripSpace,r):null)??h).transform,u=this.#d(o,p.position,s,a);this.#p(u,h.transform,p,o,i),u===this.left?s=o:a=o;continue}o.gripSpace&&!o.hand&&o.gamepad?.axes?.length>=2&&!o.profiles?.some(h=>h.includes("hand"))&&this.stickSrcs.push(o);let l=o.handedness==="left"?this.left:o.handedness==="right"?this.right:null;!l||l.active||(o.hand?this.#f(l,o,e,r,i):o.gripSpace&&this.#u(l,o,e,r,i))}this.#i=s,this.#t=a,(s||a)&&(this.stickSrcs.length=0,s||(this.left.gripping=!1),a||(this.right.gripping=!1)),i.uiActive?(this.#h.reset(),this.#a.reset()):(this.#h.update(!!s),this.#a.update(!!a)),this.#h.tapped&&(this.left.menuPressed=!0),this.#a.tapped&&(this.right.menuPressed=!0);for(let[o,l]of this.#r)o.indexTip||(l.pinch.reset(),l.tap.reset(),l.swipe.reset(),l.smoothActive=!1,l.rayActive=!1)}#d(e,r,n,i){if(e.handedness==="left")return this.left;if(e.handedness==="right")return this.right;if(n&&!i)return this.right;if(i&&!n)return this.left;let s=this.left.gripTransform?.position,a=this.right.gripTransform?.position,o=s?yr(r,s):1/0,l=a?yr(r,a):1/0;return o<=l?this.left:this.right}#p(e,r,n,i,{isHeld:s,hitTest:a,uiActive:o}){e.rayTransform=r,e.gripTransform=n,e.active=e.triggerPressed=e.isTransientPointer=!0;let{side:l}=this.#r.get(e),h=l==="left"?this.#i:this.#t,c=h!=null&&h!==i,p=h===i;!c&&s(l)?e.gripping=!0:o||(this.#o&&p||!this.#o&&a&&a(r)||s(l==="left"?"right":"left"))&&(e.gripping=!0,c&&(e.grabRestart=!0))}#f(e,r,n,i,{isHeld:s,uiActive:a,viewerPose:o}){let l=r.hand.get("wrist");if(!l)return;let h=n.getJointPose?.(l,i);if(!h)return;e.gripTransform=h.transform;let c=this.#c(r.hand,"index-finger-tip",n,i),p=this.#c(r.hand,"thumb-tip",n,i),u=this.#c(r.hand,"index-finger-phalanx-proximal",n,i);c&&(e.indexTip=c.transform.position),p&&(e.thumbTip=p.transform.position);let d=this.#r.get(e);if(u){let m=h.transform.orientation;D.set(this.#s,m.x,m.y,m.z,m.w),D.multiply(this.#s,this.#s,this.#e);let f=u.transform.position;P.set(this.#n,f.x,f.y,f.z),d.rayActive?(P.lerp(d.rayPos,d.rayPos,this.#n,.5),D.slerp(d.rayOri,d.rayOri,this.#s,.5)):(P.copy(d.rayPos,this.#n),D.copy(d.rayOri,this.#s),d.rayActive=!0),e.rayTransform={position:eo(d.rayPos),orientation:to(d.rayOri)}}else e.rayTransform=c?.transform??null,d.rayActive=!1;if(c&&p)d.pinch.update(yr(c.transform.position,p.transform.position)),e.gripping=e.triggerPressed=d.pinch.on;else{d.pinch.reset();let m=r.gamepad?.buttons?.[0];e.gripping=m?m.pressed||m.value>.5:!1,e.triggerPressed=e.gripping}a?(d.tap.reset(),s(d.side)||(e.gripping=!1)):(d.tap.update(d.pinch.on,h.transform.position),d.tap.tapped&&(e.menuPressed=!0)),e.gripping&&!s(d.side)&&!this.#y(h.transform.position,o)&&(e.gripping=!1),e.active=!0,e.microSwipe=d.swipe.update(r.gamepad?.buttons);let g=h.transform.position;P.set(this.#n,g.x,g.y,g.z),d.smoothActive||(P.copy(d.smooth,this.#n),d.smoothActive=!0),P.lerp(d.smooth,d.smooth,this.#n,.4),e.gripTransform={position:eo(d.smooth),orientation:h.transform.orientation}}#u(e,r,n,i,{isHeld:s,uiActive:a,viewerPose:o}){let l=n.getPose(r.gripSpace,i);l&&(e.gripTransform=l.transform);let h=n.getPose(r.targetRaySpace,i);if(h&&(e.rayTransform=h.transform),!e.gripTransform&&!e.rayTransform)return;if(e.isHandProfile=r.profiles?.some(u=>u.includes("hand"))??!1,r.targetRayMode==="tracked-pointer"&&r.gamepad?.buttons?.[0]){let u=r.gamepad.buttons[0],d=u.pressed||u.value>.5;e.gripping=e.isHandProfile?d:r.gamepad?.buttons?.[1]?.pressed??!1}else e.gripping=r.gamepad?.buttons?.[1]?.pressed??!1;e.triggerPressed=r.gamepad?.buttons?.[0]?.pressed??!1;let c=r.gamepad?.buttons;e.menuPressed=!!(c?.[4]?.pressed||c?.[5]?.pressed||c?.[12]?.pressed);let{side:p}=this.#r.get(e);e.isHandProfile&&e.gripping&&!s(p)&&(a||!this.#y(e.gripTransform?.position,o))&&(e.gripping=!1),e.gripping&&!e.gripTransform&&(e.gripping=!1),e.active=!0,e.isHandProfile&&e.rayTransform&&(e.rayTransform=this.#m(e.rayTransform.orientation,e.rayTransform.position))}#c(e,r,n,i){let s=e.get(r);return s?n.getJointPose?.(s,i)??null:null}#m(e,r){return D.set(this.#s,e.x,e.y,e.z,e.w),D.multiply(this.#s,this.#s,this.#e),{position:r,orientation:to(this.#s)}}#y(e,r){if(!r||!e)return!0;let n=r.position,i=r.orientation;P.set(this.#n,e.x-n.x,e.y-n.y,e.z-n.z),D.set(this.#s,i.x,i.y,i.z,i.w),D.invert(this.#s,this.#s),P.transformQuat(this.#n,this.#n,this.#s);let s=Math.hypot(this.#n[0],this.#n[2]);return s<.05||this.#n[1]>-1.19*s}};function xp(t){return t?t.min&&t.max?{minX:t.min[0],minY:t.min[1],minZ:t.min[2],maxX:t.max[0],maxY:t.max[1],maxZ:t.max[2]}:t:null}var st=class{xrFeatures=["hand-tracking"];#e=null;#i=null;#t=null;#r=null;#n=null;#s=null;#o=null;#h={locked:!1,scaleLocked:!0};#a=!0;#l=!1;#d=!1;#p=!1;constructor(e=null,{directGrab:r=!1,spawnOf:n=null,locked:i=!1,scaleLocked:s=!0}={}){this.#h={locked:!!i,scaleLocked:!!s},e&&this.#u(e,{directGrab:r,spawnOf:n})}onSource(e,{viewpoint:r=null,initialTransform:n}={}){this.#n=e,this.#s=r,this.#o=n!==void 0?n:e?.initialTransform??null,this.#c(e),this.#r?.setSceneTransform(this.#o,r,e?.origin),this.#a=!0,this.#m()}onReady({source:e,viewpoint:r}){this.#n=e,this.#s=r,this.#o=e?.initialTransform??null,this.#r&&(this.#r.setSceneTransform(this.#o,r,e?.origin),e?.resetPositionOnStart!==!1&&this.resetToInitial(),this.invalidateBBox())}onXRStart(e){let{xr:r,player:n,source:i,viewpoint:s,spawnOf:a}=e;this.#n=i??this.#n,this.#s=s??this.#s,this.#u(n,{directGrab:r?.device==="visionos",spawnOf:a}),this.#c(this.#n);let o=this.#o??this.#n?.initialTransform??null;this.setInitialTransform(o,this.#s,this.#n?.origin),e.manipulator=this}onXRInput(e){if(!this.#r)return;let r=this.update(e.dt,e.frame,e.space,e.sources,!!e.uiActive,!!e.uiDragging);e.placement=r,e.roomMatrix=this.roomMatrix,e.scale=this.scale,e.hands={left:this.leftHand,right:this.rightHand},e.manipulator=this}onXRReset(){this.reanchor()}onXREnd(){this.reset(),this.#i=null,this.#t=null,this.#r=null,this.#e=null,this.#l=!1}dispose(){this.onXREnd()}setOverlay(e){this.#i=e,this.#a=!0}get#f(){return this.#i?this.#i.hasBBox:this.#l}reset(){this.#r?.reset(),this.#d=this.#p=!1}invalidateBBox(){this.#a=!0}setInitialTransform(e,r=null,n=null){this.#o=e??null,this.#r?.setSceneTransform(e,r,n),this.#a=!0,this.#m()}reanchor(){this.#r?.reanchor()}get scene(){return this.#i?.scene??null}get scale(){return this.#r?.scale??1}get modelMatrix(){return this.#r?this.#r.buildModelMatrix():null}get roomMatrix(){return this.#r?this.#r.buildRoomMatrix():null}get leftHand(){return this.#t?.left??null}get rightHand(){return this.#t?.right??null}get locked(){return this.#h.locked}set locked(e){this.#h.locked=!!e,this.#h.locked&&this.#r?.reset()}get scaleLocked(){return this.#r?this.#r.scaleLocked:this.#h.scaleLocked}set scaleLocked(e){this.#h.scaleLocked=!!e,this.#r&&(this.#r.scaleLocked=this.#h.scaleLocked)}resetToInitial(){this.#r?.resetToInitial(),this.#r?.reset()}update(e,r,n,i,s,a=!1){let o=r.getViewerPose(n);this.#r.anchor(o?.transform??null)&&(this.#a=!0),this.#t.read(r,n,i,{isHeld:c=>this.#r.isHeld(c),hitTest:c=>this.#i?.hitTest(c)??!1,uiActive:s,viewerPose:o?.transform??null}),this.#r.spawn(o?.transform??null)&&(this.#a=!0),(this.#a||!this.#f)&&this.#y();let l=this.#t.left,h=this.#t.right;if(l.held=h.held=!1,!this.#h.locked){this.#r.update(l,h,this.#t.stickSrcs,e,this.#f&&!a,o?.transform??null);let c=this.#r.isHeld("left"),p=this.#r.isHeld("right");l.held=c&&this.#d,h.held=p&&this.#p,this.#d=c,this.#p=p}return this.#m(),this.#r.buildModelMatrix()}#u(e,{directGrab:r=!1,spawnOf:n=null}={}){this.#e=e,this.#t=new it({directGrab:r}),this.#r=new nt(n),this.#r.scaleLocked=this.#h.scaleLocked,this.#a=!0,this.#l=!1,this.#d=this.#p=!1}#c(e){this.#h={locked:e?.locked??this.#h.locked,scaleLocked:e?.scaleLocked??this.#h.scaleLocked},this.#r&&(this.#r.scaleLocked=this.#h.scaleLocked,this.#h.locked&&this.#r.reset())}#m(){this.#r&&this.#f&&this.#i?.applyTransform(this.#r.position,this.#r.scale)}#y(){let e=xp(this.#e?.box?.());if(e){if(this.#i){let{cx:r,cy:n,cz:i}=this.#i.rebuildBBox(e,this.#r.sceneTransform);this.#r.setCenter(r,n,i)}else this.#r.setCenter((e.minX+e.maxX)*.5,(e.minY+e.maxY)*.5,(e.minZ+e.maxZ)*.5),this.#l=!0;this.#a=!1}}};import{useEffect as no,useMemo as vr,useReducer as vp,useRef as On,useState as bp}from"react";var io={app:null,overlay:null,isContentReady:!1,isLoading:!1,progress:0,mode:"pw",error:null,isPlaying:!1,isBuffering:!1,currentTime:0,duration:0,controlsType:"orbit",isMuted:!0,hasSounds:!1,volume:1,speed:1};function _p(t,e){switch(e.type){case"init":return{...t,app:e.app,overlay:e.overlay};case"frame":{let{isPlaying:r,isBuffering:n,currentTime:i,duration:s,isMuted:a,speed:o,hasSounds:l}=e,h=s>0?s:t.duration;return t.isPlaying===r&&t.isBuffering===n&&t.currentTime===i&&t.duration===h&&t.isMuted===a&&t.speed===o&&t.hasSounds===l?t:{...t,isPlaying:r,isBuffering:n,currentTime:i,duration:h,isMuted:a,speed:o,hasSounds:l}}case"progress":return t.progress===e.value?t:{...t,progress:e.value};case"ready":return{...t,isContentReady:!0,isLoading:!1,progress:100};case"mode":return t.mode===e.mode?t:{...t,mode:e.mode};case"error":return{...t,error:e.error,isLoading:!1};case"open":return{...t,error:null,isLoading:!0,progress:0,...e.controlsType?{controlsType:e.controlsType}:{}};case"close":return{...t,isLoading:!1,progress:0};case"reset":return{...io,mode:t.mode};case"seek":return{...t,currentTime:e.time};case"camera_controls":return t.controlsType===e.controlsType?t:{...t,controlsType:e.controlsType};case"set_volume":return{...t,volume:e.volume}}}var In=new Set(["vr","ar"]);function br(t){let{containerRef:e,mode:r="pw",xrBackend:n="auto",manipulator:i,overlay:s,boundaryRenderer:a,plugins:o,moduleUrl:l,moduleFactory:h,onReady:c,onProgress:p,onModeChange:u,onXRStart:d,onXREnd:g,eventLogger:m}=t,[f,y]=vp(_p,{...io,mode:r}),[_,b]=bp({vr:!1,ar:!1}),x=On(null),w=On(f);w.current=f;let S=On({onReady:c,onProgress:p,onModeChange:u,onXRStart:d,onXREnd:g,eventLogger:m});S.current={onReady:c,onProgress:p,onModeChange:u,onXRStart:d,onXREnd:g,eventLogger:m},no(()=>{let C=e.current;if(!C)return;let v=!1;return(async()=>{try{if(!h&&!l)throw new Error("[gr-react] Either moduleUrl or moduleFactory must be provided");let T=h?await h():await tt(l);if(v)return;let I=s??null;I&&(a&&(I.onBoundaryToggle=G=>a.setVisible(G)),I.eventLogger={event:(G,R)=>S.current.eventLogger?.event?.(G,{...R,mode:w.current.mode}),error:(G,R)=>S.current.eventLogger?.error?.(G,{...R,mode:w.current.mode})});let H=[i===!1?null:i??new st,a,I,...o??[]].filter(Boolean),q=await et.create(T,{container:C,backend:r==="hw"?"hybrid":"pure",xrBackend:n,plugins:H});if(v){q.dispose();return}x.current=q,b({vr:q.supports("vr"),ar:q.supports("ar")}),q.onProgress=G=>{y({type:"progress",value:G}),S.current.onProgress?.(G)},q.onReady=()=>{y({type:"ready"}),q.audioEnabled&&q.enableAudio(),S.current.onReady?.()},q.onFrame=()=>{let G=q.player;G&&y({type:"frame",isPlaying:G.clock.playing,isBuffering:G.isBuffering||q.audio.isBuffering,currentTime:G.clock.time,duration:G.duration,isMuted:!q.audioEnabled,speed:G.clock.speed,hasSounds:G.hasSounds})},q.onModeChange=(G,R)=>{y({type:"mode",mode:G}),S.current.onModeChange?.(G,R);let $=In.has(R),V=In.has(G);$&&!V&&S.current.onXREnd?.(),!$&&V&&S.current.onXRStart?.()},q.onError=(G,R)=>{y({type:"error",error:G}),S.current.eventLogger?.error?.(G,{phase:R??"xr",mode:w.current.mode})},q.start(),y({type:"init",app:q,overlay:I}),y({type:"camera_controls",controlsType:q.camera.mode})}catch(T){let I=T instanceof Error?T:new Error(String(T));y({type:"error",error:I}),S.current.eventLogger?.error?.(I,{phase:"init",mode:w.current.mode})}})(),()=>{v=!0;let T=x.current;T&&(T.stop(),T.dispose()),x.current=null,y({type:"reset"})}},[e,i,s,a,o,r,n,h,l]);let{app:M}=f;no(()=>{let C=navigator.xr;if(!C||!M)return;let v=async()=>{await M.checkXR(),b({vr:M.supports("vr"),ar:M.supports("ar")})};return C.addEventListener("devicechange",v),()=>C.removeEventListener("devicechange",v)},[M]);let k=vr(()=>{let C=In.has(f.mode),v=M?.xrBackend??"webgl",T=async(H="vr")=>{await M?.enterXR(H)},I=async()=>{await M?.exitXR()},U=async H=>{M&&(H==="vr"||H==="ar"?(M.xr&&await M.exitXR(),await M.enterXR(H)):(M.xr&&await M.exitXR(),M.setBackend(H==="hw"?"hybrid":"pure")))};return{vrSupported:_.vr,arSupported:_.ar,isActive:C,backend:v,enter:T,exit:I,setMode:U}},[M,f.mode,_.vr,_.ar]),N=vr(()=>({play:()=>M?.player.play(),pause:()=>M?.player.pause(),togglePlay:()=>{let C=M?.player;if(!C)return;let v=!C.clock.playing;v?C.play():C.pause(),S.current.eventLogger?.event?.("play_pause",{playing:v,mode:w.current.mode})},seek:C=>{y({type:"seek",time:C}),M?.player.seek(C),S.current.eventLogger?.event?.("seek",{position:C,mode:w.current.mode})},setSpeed:C=>{M?.player.setSpeed(C),S.current.eventLogger?.event?.("speed",{speed:C,mode:w.current.mode})},setVolume:C=>{y({type:"set_volume",volume:C}),M?.setVolume(C)},toggleMute:()=>{let C=!M?.audioEnabled;C?M?.enableAudio():M?.disableAudio(),S.current.eventLogger?.event?.("mute_toggle",{muted:!C,mode:w.current.mode})},setAudio:C=>{M?.audio.load(C)}}),[M]),z=vr(()=>({controlsType:f.controlsType,zoom:C=>M?.camera.zoom(C),reset:()=>{M?.camera.reset(),S.current.eventLogger?.event?.("reset",{mode:w.current.mode})},setControls:C=>{if(!M)return;M.camera.setMode(C);let v=M.camera.mode;y({type:"camera_controls",controlsType:v}),S.current.eventLogger?.event?.("camera_controls",{controls:v,requestedControls:C,mode:w.current.mode})}}),[M,f.controlsType]),O=vr(()=>({open(C){M&&(y({type:"open",controlsType:C.controls}),M.open(C))},close(){M?.close(),y({type:"close"})},dispose(){M&&(M.stop(),M.dispose())}}),[M]);return{app:M,player:M?.player??null,device:M?.device??null,overlay:f.overlay,isInitialized:M!==null,isLoading:f.isLoading,isContentReady:f.isContentReady,progress:f.progress,mode:f.mode,error:f.error,isRebuffering:f.isContentReady&&(f.isLoading||f.isBuffering),...O,playback:{isPlaying:f.isPlaying,isBuffering:f.isBuffering,currentTime:f.currentTime,duration:f.duration,isMuted:f.isMuted,hasSounds:f.hasSounds,volume:f.volume,speed:f.speed,...N},camera:z,xr:k}}import{useCallback as It,useEffect as so,useRef as _r,useState as oo}from"react";function wr(t,e={}){let{app:r,overlay:n,open:i}=t,[s,a]=oo([]),[o,l]=oo(-1),h=_r(s);h.current=s;let c=_r(o);c.current=o;let p=_r(e.onSceneEnd);p.current=e.onSceneEnd;let u=_r(i);u.current=i;let d=It(b=>{let x=h.current;if(b<0||b>=x.length)return;let w=x[b];c.current=b,l(b),n&&(n.sceneIndex=b),u.current(w)},[n]),g=It(b=>{let x=b??[];h.current=x,c.current=-1,a(x),l(-1),n&&(n.sources=x)},[n]);so(()=>{if(n)return n.sources=h.current,c.current>=0&&(n.sceneIndex=c.current),n.onSceneChange=(b,x)=>d(x),()=>{n.onSceneChange=null}},[n,d]),so(()=>{if(r)return r.onEnded=b=>{let x=c.current,w=b??h.current[x];w&&p.current?.(w,x),(w?.autoSwitchToNext??!0)&&x>=0&&x<h.current.length-1&&d(x+1)},()=>{r.onEnded=null}},[r,d]);let m=It(()=>d(c.current+1),[d]),f=It(()=>d(c.current-1),[d]),y=It(async(b,x)=>{let w=await Ue(b,x);g(w),w.length>0&&d(0)},[g,d]),_=o>=0&&o<s.length?s[o]:null;return{sources:s,index:o,total:s.length,currentSource:_,hasNext:o>=0&&o<s.length-1,hasPrev:o>0,hasAudio:!!_?.audio||t.playback.hasSounds,setSources:g,loadFromApi:y,next:m,prev:f,goTo:d}}import{jsx as X,jsxs as wp}from"react/jsx-runtime";function ao(){return X("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:X("path",{d:"M5.74023 18.7266V5.17188C5.74023 4.68359 5.86068 4.32552 6.10156 4.09766C6.34245 3.86328 6.62891 3.74609 6.96094 3.74609C7.25391 3.74609 7.55339 3.83073 7.85938 4L19.2363 10.6504C19.64 10.8848 19.9199 11.0964 20.0762 11.2852C20.2389 11.4674 20.3203 11.6888 20.3203 11.9492C20.3203 12.2031 20.2389 12.4245 20.0762 12.6133C19.9199 12.8021 19.64 13.0137 19.2363 13.248L7.85938 19.8984C7.55339 20.0677 7.25391 20.1523 6.96094 20.1523C6.62891 20.1523 6.34245 20.0352 6.10156 19.8008C5.86068 19.5664 5.74023 19.2083 5.74023 18.7266Z"})})}function lo(){return X("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:X("path",{d:"M7.3418 20.0254C6.91211 20.0254 6.58659 19.9147 6.36523 19.6934C6.15039 19.472 6.04297 19.1465 6.04297 18.7168V5.17188C6.04297 4.74219 6.15039 4.41992 6.36523 4.20508C6.58659 3.98372 6.91211 3.87305 7.3418 3.87305H9.56836C9.99154 3.87305 10.3138 3.97721 10.5352 4.18555C10.7565 4.39388 10.8672 4.72266 10.8672 5.17188V18.7168C10.8672 19.1465 10.7565 19.472 10.5352 19.6934C10.3138 19.9147 9.99154 20.0254 9.56836 20.0254H7.3418ZM14.4414 20.0254C14.0117 20.0254 13.6862 19.9147 13.4648 19.6934C13.2435 19.472 13.1328 19.1465 13.1328 18.7168V5.17188C13.1328 4.74219 13.2435 4.41992 13.4648 4.20508C13.6862 3.98372 14.0117 3.87305 14.4414 3.87305H16.6582C17.0879 3.87305 17.4102 3.97721 17.625 4.18555C17.8464 4.39388 17.957 4.72266 17.957 5.17188V18.7168C17.957 19.1465 17.8464 19.472 17.625 19.6934C17.4102 19.9147 17.0879 20.0254 16.6582 20.0254H14.4414Z"})})}function co(){return X("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:X("path",{d:"M8.03125 15.5391C7.5 15.5391 7.10156 15.4036 6.83594 15.1328C6.57031 14.8568 6.4375 14.4375 6.4375 13.875V10.8828C6.4375 10.362 6.55208 9.97135 6.78125 9.71094L15.6875 18.6094C15.625 18.8333 15.5208 18.9974 15.375 19.1016C15.2292 19.2057 15.0547 19.2578 14.8516 19.2578C14.6745 19.2578 14.5052 19.2188 14.3438 19.1406C14.1823 19.0625 14.0104 18.9375 13.8281 18.7656L10.4531 15.6094C10.401 15.5625 10.3359 15.5391 10.2578 15.5391H8.03125ZM15.7422 14.3984L10.3203 8.99219H10.5547C10.6016 8.99219 10.6458 8.97135 10.6875 8.92969L13.8281 6.01562C14.0312 5.82812 14.2057 5.69271 14.3516 5.60938C14.4974 5.52083 14.6615 5.47656 14.8438 5.47656C15.1094 5.47656 15.3255 5.56771 15.4922 5.75C15.6589 5.92708 15.7422 6.14323 15.7422 6.39844V14.3984ZM18.4453 20.0781L5.05469 6.70312C4.9401 6.58854 4.88281 6.44792 4.88281 6.28125C4.88281 6.10938 4.9401 5.96615 5.05469 5.85156C5.17448 5.73177 5.31771 5.67448 5.48438 5.67969C5.65104 5.67969 5.79427 5.73698 5.91406 5.85156L19.2891 19.2266C19.4089 19.3464 19.4688 19.487 19.4688 19.6484C19.4688 19.8151 19.4089 19.9583 19.2891 20.0781C19.1797 20.1979 19.0391 20.2578 18.8672 20.2578C18.7005 20.2578 18.5599 20.1979 18.4453 20.0781Z"})})}function ho(){return X("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:X("path",{d:"M11.7031 19.2578C11.5208 19.2578 11.349 19.2188 11.1875 19.1406C11.026 19.0625 10.8568 18.9375 10.6797 18.7656L7.35156 15.6094C7.29948 15.5625 7.23438 15.5391 7.15625 15.5391H4.91406C4.38802 15.5391 3.98438 15.3958 3.70312 15.1094C3.42188 14.8229 3.28125 14.3958 3.28125 13.8281V10.9219C3.28125 10.3594 3.42188 9.9349 3.70312 9.64844C3.98438 9.35677 4.38802 9.21094 4.91406 9.21094H7.15625C7.23438 9.21094 7.29948 9.1875 7.35156 9.14062L10.6797 6.01562C10.8828 5.82812 11.0547 5.69271 11.1953 5.60938C11.3411 5.52083 11.5052 5.47656 11.6875 5.47656C11.9531 5.47656 12.1693 5.56771 12.3359 5.75C12.5026 5.92708 12.5859 6.14323 12.5859 6.39844V18.3828C12.5859 18.6328 12.5026 18.8411 12.3359 19.0078C12.1745 19.1745 11.9635 19.2578 11.7031 19.2578ZM15.375 15.6875C15.2188 15.5781 15.1302 15.4375 15.1094 15.2656C15.0885 15.0938 15.138 14.9245 15.2578 14.7578C15.4818 14.4401 15.6562 14.0755 15.7812 13.6641C15.9062 13.2474 15.9688 12.8125 15.9688 12.3594C15.9688 11.9062 15.9062 11.4714 15.7812 11.0547C15.6615 10.638 15.487 10.2734 15.2578 9.96094C15.1328 9.79948 15.0807 9.63281 15.1016 9.46094C15.1276 9.28385 15.2188 9.14062 15.375 9.03125C15.5104 8.9375 15.6589 8.90625 15.8203 8.9375C15.9818 8.96875 16.1146 9.0599 16.2188 9.21094C16.5208 9.60677 16.7552 10.0807 16.9219 10.6328C17.0938 11.1849 17.1797 11.7604 17.1797 12.3594C17.1797 12.9583 17.0938 13.5339 16.9219 14.0859C16.7552 14.638 16.5208 15.112 16.2188 15.5078C16.1146 15.6589 15.9818 15.75 15.8203 15.7812C15.6589 15.8073 15.5104 15.776 15.375 15.6875ZM18.2734 17.7266C18.1328 17.6276 18.0521 17.4974 18.0312 17.3359C18.0104 17.1693 18.0547 17.0052 18.1641 16.8438C18.5859 16.2344 18.9141 15.5443 19.1484 14.7734C19.388 13.9974 19.5078 13.1927 19.5078 12.3594C19.5078 11.526 19.3906 10.7214 19.1562 9.94531C18.9219 9.16927 18.5911 8.47917 18.1641 7.875C18.0495 7.71354 18.0026 7.55208 18.0234 7.39062C18.0495 7.22396 18.1328 7.09115 18.2734 6.99219C18.4193 6.89323 18.5729 6.85938 18.7344 6.89062C18.8958 6.92188 19.0286 7.01302 19.1328 7.16406C19.638 7.84115 20.0286 8.63542 20.3047 9.54688C20.5807 10.4583 20.7188 11.3958 20.7188 12.3594C20.7188 13.3229 20.5781 14.2578 20.2969 15.1641C20.0208 16.0703 19.6328 16.8672 19.1328 17.5547C19.0286 17.7057 18.8958 17.7969 18.7344 17.8281C18.5729 17.8542 18.4193 17.8203 18.2734 17.7266Z"})})}function Ie(){return X("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:X("path",{d:"M5.42188 13.1953V6.4375C5.42188 5.625 5.6224 5.01302 6.02344 4.60156C6.42969 4.1901 7.03646 3.98438 7.84375 3.98438H11.4297V9.71875C11.4297 10.7031 11.9219 11.1953 12.9062 11.1953H18.5625V18.2891C18.5625 19.1016 18.3594 19.7109 17.9531 20.1172C17.5521 20.5286 16.9479 20.7344 16.1406 20.7344H9.78125C10 20.3646 10.1667 19.9688 10.2812 19.5469C10.401 19.125 10.4609 18.6901 10.4609 18.2422C10.4609 17.5495 10.3307 16.8984 10.0703 16.2891C9.8099 15.6797 9.44792 15.1432 8.98438 14.6797C8.52083 14.2161 7.98438 13.8542 7.375 13.5938C6.76562 13.3281 6.11458 13.1953 5.42188 13.1953ZM12.9297 10.125C12.6432 10.125 12.5 9.98438 12.5 9.70312V4.07031C12.6615 4.09635 12.8255 4.16667 12.9922 4.28125C13.1589 4.39062 13.3333 4.53906 13.5156 4.72656L17.8203 9.10938C18.0078 9.30208 18.1562 9.47917 18.2656 9.64062C18.375 9.80208 18.4427 9.96354 18.4688 10.125H12.9297ZM5.42188 22.2109C4.88021 22.2109 4.36979 22.1068 3.89062 21.8984C3.41146 21.6953 2.98958 21.4115 2.625 21.0469C2.26042 20.6823 1.97396 20.2604 1.76562 19.7812C1.55729 19.3021 1.45312 18.7891 1.45312 18.2422C1.45312 17.6953 1.55729 17.1849 1.76562 16.7109C1.97396 16.2318 2.26042 15.8099 2.625 15.4453C2.98958 15.0755 3.41146 14.7891 3.89062 14.5859C4.36979 14.3776 4.88021 14.2734 5.42188 14.2734C5.96875 14.2734 6.48177 14.3776 6.96094 14.5859C7.4401 14.7891 7.86198 15.0729 8.22656 15.4375C8.59115 15.8021 8.875 16.224 9.07812 16.7031C9.28646 17.1823 9.39062 17.6953 9.39062 18.2422C9.39062 18.7839 9.28646 19.2943 9.07812 19.7734C8.86979 20.2526 8.58073 20.6745 8.21094 21.0391C7.84635 21.4036 7.42448 21.6901 6.94531 21.8984C6.46615 22.1068 5.95833 22.2109 5.42188 22.2109ZM5.42188 20.7266C5.56771 20.7266 5.68229 20.6823 5.76562 20.5938C5.85417 20.5052 5.89844 20.3906 5.89844 20.25V18.7188H7.42969C7.57031 18.7188 7.6849 18.6745 7.77344 18.5859C7.86198 18.5026 7.90625 18.388 7.90625 18.2422C7.90625 18.0964 7.86198 17.9818 7.77344 17.8984C7.6849 17.8099 7.57031 17.7656 7.42969 17.7656H5.89844V16.2344C5.89844 16.0938 5.85417 15.9792 5.76562 15.8906C5.68229 15.8021 5.56771 15.7578 5.42188 15.7578C5.27604 15.7578 5.15885 15.8021 5.07031 15.8906C4.98698 15.9792 4.94531 16.0938 4.94531 16.2344V17.7656H3.41406C3.27344 17.7656 3.15885 17.8099 3.07031 17.8984C2.98177 17.9818 2.9375 18.0964 2.9375 18.2422C2.9375 18.388 2.98177 18.5026 3.07031 18.5859C3.15885 18.6745 3.27344 18.7188 3.41406 18.7188H4.94531V20.25C4.94531 20.3906 4.98698 20.5052 5.07031 20.5938C5.15885 20.6823 5.27604 20.7266 5.42188 20.7266Z"})})}function po(){return X("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:X("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M5.75 6.5A3.75 3.75 0 0 0 2 10.25v3.5a3.75 3.75 0 0 0 3.75 3.75h7.5A3.75 3.75 0 0 0 17 13.75v-.46l2.9 2.16A1.25 1.25 0 0 0 22 14.45v-4.9a1.25 1.25 0 0 0-2.1-1L17 10.71v-.46a3.75 3.75 0 0 0-3.75-3.75h-7.5ZM6 8h7a2.5 2.5 0 0 1 2.5 2.5v3A2.5 2.5 0 0 1 13 16H6a2.5 2.5 0 0 1-2.5-2.5v-3A2.5 2.5 0 0 1 6 8Zm11 4.6v-1.2l3.5-2.61v6.42L17 12.6Z"})})}function Mr(){return X("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:X("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M5.25 6.75C3.46 6.75 2 8.21 2 10v4c0 1.79 1.46 3.25 3.25 3.25h3.24c.83 0 1.55-.54 1.8-1.33l.52-1.67h2.38l.52 1.67c.25.79.97 1.33 1.8 1.33h3.24c1.79 0 3.25-1.46 3.25-3.25v-4c0-1.79-1.46-3.25-3.25-3.25H5.25Zm.67 3.42c-.84 0-1.52.68-1.52 1.52v.62c0 .84.68 1.52 1.52 1.52h1.96c.84 0 1.52-.68 1.52-1.52v-.62c0-.84-.68-1.52-1.52-1.52H5.92Zm10.2 0c-.84 0-1.52.68-1.52 1.52v.62c0 .84.68 1.52 1.52 1.52h1.96c.84 0 1.52-.68 1.52-1.52v-.62c0-.84-.68-1.52-1.52-1.52h-1.96Z"})})}function Sr(){return wp("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:[X("path",{d:"M5.5 3.75c-.97 0-1.75.78-1.75 1.75v2.25c0 .41-.34.75-.75.75s-.75-.34-.75-.75V5.5A3.25 3.25 0 0 1 5.5 2.25h2.25c.41 0 .75.34.75.75s-.34.75-.75.75H5.5ZM16.25 3c0-.41.34-.75.75-.75h1.5a3.25 3.25 0 0 1 3.25 3.25v2.25c0 .41-.34.75-.75.75s-.75-.34-.75-.75V5.5c0-.97-.78-1.75-1.75-1.75H17c-.41 0-.75-.34-.75-.75ZM3 15.5c.41 0 .75.34.75.75v2.25c0 .97.78 1.75 1.75 1.75h2.25c.41 0 .75.34.75.75s-.34.75-.75.75H5.5a3.25 3.25 0 0 1-3.25-3.25v-2.25c0-.41.34-.75.75-.75ZM21 15.5c.41 0 .75.34.75.75v2.25a3.25 3.25 0 0 1-3.25 3.25H17c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h1.5c.97 0 1.75-.78 1.75-1.75v-2.25c0-.41.34-.75.75-.75Z"}),X("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12 7.25a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5Zm0 1.5a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5Z"})]})}function uo(){return X("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:X("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5ZM8.97 8.97a.75.75 0 0 1 1.06 0L12 10.94l1.97-1.97a.75.75 0 1 1 1.06 1.06L13.06 12l1.97 1.97a.75.75 0 0 1-1.06 1.06L12 13.06l-1.97 1.97a.75.75 0 0 1-1.06-1.06L10.94 12l-1.97-1.97a.75.75 0 0 1 0-1.06Z"})})}function fo(){return X("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:X("path",{d:"m480-236 93-93q12-12 29-12t29 12q12 12 12 29t-12 29L508-148q-6 6-13 8.5t-15 2.5q-8 0-15-2.5t-13-8.5L329-271q-12-12-12-29t12-29q12-12 29-12t29 12l93 93Zm0-484-93 93q-12 12-29 12t-29-12q-12-12-12-29t12-29l123-123q6-6 13-8.5t15-2.5q8 0 15 2.5t13 8.5l123 123q12 12 12 29t-12 29q-12 12-29 12t-29-12l-93-93Z"})})}function mo({active:t=!1}){return X("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:t?X("path",{d:"M240-240h-80q-17 0-28.5-11.5T120-280q0-17 11.5-28.5T160-320h120q17 0 28.5 11.5T320-280v120q0 17-11.5 28.5T280-120q-17 0-28.5-11.5T240-160v-80Zm480 0v80q0 17-11.5 28.5T680-120q-17 0-28.5-11.5T640-160v-120q0-17 11.5-28.5T680-320h120q17 0 28.5 11.5T840-280q0 17-11.5 28.5T800-240h-80ZM240-720v-80q0-17 11.5-28.5T280-840q17 0 28.5 11.5T320-800v120q0 17-11.5 28.5T280-640H160q-17 0-28.5-11.5T120-680q0-17 11.5-28.5T160-720h80Zm480 0h80q17 0 28.5 11.5T840-680q0 17-11.5 28.5T800-640H680q-17 0-28.5-11.5T640-680v-120q0-17 11.5-28.5T680-840q17 0 28.5 11.5T720-800v80Z"}):X("path",{d:"M200-200h80q17 0 28.5 11.5T320-160q0 17-11.5 28.5T280-120H160q-17 0-28.5-11.5T120-160v-120q0-17 11.5-28.5T160-320q17 0 28.5 11.5T200-280v80Zm560 0v-80q0-17 11.5-28.5T800-320q17 0 28.5 11.5T840-280v120q0 17-11.5 28.5T800-120H680q-17 0-28.5-11.5T640-160q0-17 11.5-28.5T680-200h80ZM200-760v80q0 17-11.5 28.5T160-640q-17 0-28.5-11.5T120-680v-120q0-17 11.5-28.5T160-840h120q17 0 28.5 11.5T320-800q0 17-11.5 28.5T280-760h-80Zm560 0h-80q-17 0-28.5-11.5T640-800q0-17 11.5-28.5T680-840h120q17 0 28.5 11.5T840-800v120q0 17-11.5 28.5T800-640q-17 0-28.5-11.5T760-680v-80Z"})})}function Tr(){return X("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:X("path",{d:"m432-480 156 156q11 11 11 28t-11 28q-11 11-28 11t-28-11L348-452q-6-6-8.5-13t-2.5-15q0-8 2.5-15t8.5-13l184-184q11-11 28-11t28 11q11 11 11 28t-11 28L432-480Z"})})}function Pr(){return X("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:X("path",{d:"M504-480 348-636q-11-11-11-28t11-28q11-11 28-11t28 11l184 184q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L404-268q-11 11-28 11t-28-11q-11-11-11-28t11-28l156-156Z"})})}function go(){return X("svg",{className:"gr-player__icon",viewBox:"0 0 20 20","aria-hidden":"true",children:X("path",{d:"M3.33333 10.8333V9.16667H9.66667L13.8333 5H11.6667V3.33333H16.6667V8.33333H15V6.16667L10.3333 10.8333H3.33333ZM11.6667 16.6667V15H13.8333L11.1667 12.375L12.375 11.1667L15 13.8333V11.6667H16.6667V16.6667H11.6667Z"})})}var yo=[{type:"orbit",label:"Orbit",hint:`Left-click drag to orbit / Right-click drag to pan
Scroll to zoom / WASD to fly`},{type:"look",label:"Look",hint:`Left-click drag to look around / Right-click drag to pan
W/S forward & back / A/D strafe / R/F up & down / Q/E roll`}];var xe={PW:"pw",HW:"hw",VR:"vr",AR:"ar"},af=[xe.VR,xe.AR];function ot(t){return t===xe.VR||t===xe.AR}var Nn=[".mint",".grv",".sog"],Nt=".head",xo=[...Nn,Nt].join(","),vo="Open file",Er="local://",Mp="static",Sp="grv",Tp=".sog";function Fn(t){return t.toLowerCase().endsWith(Tp)}function zn(t){return Fn(t)?{type:Mp}:t.toLowerCase().endsWith(".grv")?{type:Sp}:{}}function Ne(t){return typeof t?.url=="string"&&t.url.startsWith(Er)}var Cr=t=>`${t}x`,bo=Se.map(t=>({speed:t,label:t===1?"Normal":Cr(t)}));var _o="stepper";var Pp="@gracia/web-sdk/wasm",Ep="https://market.gracia.ai/api/v1/streaming/content";function wo(){return typeof __GRACIA_MODULE_URL__=="string"?__GRACIA_MODULE_URL__:Pp}function Mo(){return typeof __GRACIA_STREAMING_BASE_URL__=="string"?__GRACIA_STREAMING_BASE_URL__:Ep}function Cp(){return typeof navigator>"u"?!1:!!navigator.gpu}var Rp={xr:"xr-failed",scenario:"invalid-scenario",fullscreen:"fullscreen-failed","local-file":"local-file-failed"};function Lp(t){let e=t.match(/http\s+(-?\d+)/i);return e?Number(e[1]):null}function So(t){return t===401||t===403?"access-denied":t===404?"not-found":t>=500?"server-error":"network"}function kp(t,e){let r=e&&Rp[e];if(r)return r;let n=t;if(n.code==="newer-opset")return"newer-scene";if(n.code==="missing-head")return"head-hash-scene";if(n.code==="http"&&typeof n.httpStatus=="number")return So(n.httpStatus);let i=t.message.toLowerCase();if(i.includes("needs a newer player"))return"newer-scene";if(i.includes("needs its head"))return"head-hash-scene";if(i.includes("webgpu")||i.includes("not supported")||i.includes("getcontext"))return"unsupported-browser";let s=Lp(i);return s!==null?So(s):i.includes("failed to fetch dynamically imported module")?"load-failed":i.includes("forbidden")||i.includes("unauthorized")?"access-denied":Cp()?"unknown":"unsupported-browser"}var Ap=new Set(["unsupported-browser","newer-scene","head-hash-scene","not-found","access-denied","xr-failed","fullscreen-failed","local-file-failed","invalid-scenario"]),Op=new Set(["xr-failed","fullscreen-failed","local-file-failed"]);function Ip(t,e){let r=!Ap.has(t);return t==="unsupported-browser"?{presentation:"blocking",recoverable:r}:Op.has(t)?{presentation:"toast",recoverable:r}:{presentation:e?"toast":"blocking",recoverable:r}}var Np={"unsupported-browser":{title:"This browser can\u2019t run the player",body:"The player requires WebGPU. Open it in a supported browser and device."},"newer-scene":{title:"This scene needs a newer player",body:"This version of the player can\u2019t play it."},"head-hash-scene":{title:"This scene needs its head",body:"It plays only with its head file."},network:{title:"Connection lost",body:"We couldn\u2019t reach the stream. Check your connection and try again."},"not-found":{title:"Scene not found",body:"This content is no longer available."},"access-denied":{title:"Access denied",body:"You don\u2019t have permission to view this content."},"server-error":{title:"Something went wrong",body:"The server had a problem loading this scene. Please try again."},"load-failed":{title:"Couldn\u2019t load the scene",body:"We couldn\u2019t load this scene. Please try again."},"xr-failed":{title:"Couldn\u2019t enter immersive mode",body:"Immersive mode isn\u2019t available right now."},"fullscreen-failed":{title:"Couldn\u2019t enter fullscreen",body:"Fullscreen isn\u2019t available right now."},"local-file-failed":{title:"Couldn\u2019t open the file",body:"We couldn\u2019t open that file. Try a different one."},"invalid-scenario":{title:"Couldn\u2019t play this story",body:"Its scenes are linked incorrectly, so it can\u2019t be played through."},unknown:{title:"Something went wrong",body:"We couldn\u2019t load this scene. Please try again."}};function Fp(t){return Np[t]}function To(t,e,r){let n=kp(t,r);return{kind:n,cause:t,...Ip(n,e),...Fp(n)}}var Po=t=>({sceneOrder:t?.sceneOrder,scenarioName:t?.scenarioName,nextSceneOrders:t?.nextSceneOrders,modalTitle:t?.modalTitle}),Eo=(t,e)=>t.map((r,n)=>({...r,...Po(e[n])})),Co=t=>t.map((e,r)=>e.sceneOrder??r),ve=(t,e)=>e===-1?t.root:t.byOrder.get(e),Ft=(t,e)=>ve(t,e)?.next??[],Ro=(t,e)=>{let r=t?.roots?.length?t.roots:e.slice(0,1),{defaultRoot:n}=t??{};return n===void 0?r:[n,...r.filter(i=>i!==n)]},zp=t=>{let e=(r,n)=>{if(n.has(r))return 0;n.add(r);let i=Ft(t,r).reduce((s,a)=>Math.max(s,e(a,n)),0);return n.delete(r),i+1};return e(-1,new Set)-1},zt=(t,e)=>{if(!t.length)return null;let r=t.map(o=>Po(o)),n=Co(r),i=new Map(r.map((o,l)=>[n[l],{order:n[l],scenarioName:o.scenarioName,modalTitle:o.modalTitle,next:o.nextSceneOrders??n.slice(l+1,l+2)}])),s=Ro(e,n),a={byOrder:i,order:n,root:{order:-1,modalTitle:e?.modalTitle,next:s},depth:0,isBranching:r.some(o=>o.nextSceneOrders)||s.length>1};return{...a,depth:zp(a)}},Lo=t=>[...t.order.filter((e,r)=>t.order.indexOf(e)!==r).map(e=>`sceneOrder ${e} is used by more than one scene`),...[t.root,...t.byOrder.values()].flatMap(e=>e.next.filter(r=>!t.byOrder.has(r)).map(r=>e.order===-1?`root ${r} is not a scene of the pack`:`scene ${e.order} links to ${r}, which is not a scene of the pack`))],Dn=(t,e,r)=>{let n=[[e]],i=new Set([e]);for(let s of n){let a=s[s.length-1];if(a===r)return s;for(let o of Ft(t,a))i.has(o)||(i.add(o),n.push([...s,o]))}return null},We=(t,e,r)=>{let n=e.indexOf(r),i=n>=0?e[n+1]:void 0;return i!==void 0&&Ft(t,r).includes(i)?i:void 0},Dt=(t,e)=>{let r=[],n=new Set,i=-1,s=null;for(;i!==void 0&&ve(t,i)&&!n.has(i);){n.add(i),i!==-1&&r.push(i);let a=Ft(t,i);if(a.length===0)break;if(a.length===1){i=a[0];continue}let o=We(t,e,i);if(o===void 0){s=i;break}i=o}return{scenes:r,openFork:s}},ko=(t,e,r)=>Ft(t,e).map(n=>({order:n,label:r(n)})),Ao=(t,e)=>zt(t,e)?.isBranching?t.map(r=>({...r,autoSwitchToNext:!1})):t,Oo=(t,e)=>{let r=Co(t),n=Ro(e,r);return n.length===1?r.indexOf(n[0]):null};var Io=(t,e,r,n)=>{let i=[],s=new Set,a=-1;for(;a!==void 0&&!s.has(a);){s.add(a),a!==-1&&i.push({order:a,label:String(i.filter(c=>c.order!==void 0).length+1),isActive:a===r});let l=ve(t,a)?.next??[];if(l.length===0)break;if(l.length===1){a=l[0];continue}let h=We(t,e,a);i.push({isFork:!0,forkFrom:a,...a===n&&{isOpen:!0},...h!==void 0&&{taken:h,branchNumber:l.indexOf(h)+1}}),a=h}let o=t.depth+i.filter(l=>l.isFork).length;for(;i.length<o;)i.push({});return i};var No="data:font/woff2;base64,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";var Fo=`@font-face {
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
    --gr-player-control-size: 48px;
    --gr-player-ui-font-size: 16px;
    --gr-player-time-display: none;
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
    .gr-player__speed-option,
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
    padding: 16px;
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

.gr-player__camera-title,
.gr-player__speed-title {
    padding: 7px 12px 3px;
    color: rgba(233, 242, 255, 0.42);
    font-size: calc(var(--gr-player-ui-font-size) - 6px);
    font-weight: 600;
    letter-spacing: 0;
    text-transform: uppercase;
}

.gr-player__camera-option,
.gr-player__speed-option {
    position: relative;
    width: 100%;
    padding: 10px 12px;
    border: 0.5px solid transparent;
    border-radius: var(--gr-player-radius-compact);
    background: transparent;
    box-shadow: none;
    color: var(--gr-player-muted);
    text-align: left;
    display: flex;
    cursor: pointer;
}

.gr-player__camera-option {
    min-height: 74px;
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
}

.gr-player__camera-option:hover,
.gr-player__speed-option:hover {
    background: rgba(233, 242, 255, 0.08);
    color: var(--gr-player-text);
}

.gr-player__camera-option.is-active,
.gr-player__speed-option.is-active {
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
    min-width: 64px;
    padding: 0 12px;
    font-size: calc(var(--gr-player-ui-font-size) - 2px);
    font-variant-numeric: tabular-nums;
}

.gr-player__speed-panel {
    bottom: calc(100% + 8px);
    right: 0;
    width: 148px;
}

.gr-player__speed-option {
    min-height: 40px;
    align-items: center;
    font-size: calc(var(--gr-player-ui-font-size) - 3px);
    font-variant-numeric: tabular-nums;
}

.gr-player__bottom {
    width: 100%;
}

.gr-player__controls {
    display: flex;
    align-items: stretch;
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

.gr-player__seek-shell {
    flex: 1;
    min-width: 80px;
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
    min-height: var(--gr-player-control-size);
    color: var(--gr-player-muted);
    font-size: calc(var(--gr-player-ui-font-size) - 3px);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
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
        padding: 12px;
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
        padding: 12px;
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
        --gr-player-mobile-controls-height: calc(var(--gr-player-control-size) * 2 + 8px);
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
        --gr-player-mobile-controls-height: var(--gr-player-control-size);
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

    .gr-player__seek-shell {
        order: 3;
        flex: 1 1 0;
        width: auto;
        min-width: 0;
        max-width: none;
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
        display: none;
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
    .gr-player__prompt,
    .gr-player__prompt-panel {
        animation: none;
    }

    .gr-player__prompt-countdown,
    .gr-player__prompt-option {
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
`;var zo="gracia-player-default-styles",Bn=Fo.replace('url("./assets/GolosText-Regular.woff2")',`url("${No}")`);function Rr(t){if(typeof document>"u")return;let e=typeof ShadowRoot<"u"&&t instanceof ShadowRoot?t:t?.head??document.head;if(e.querySelector(`#${zo}`))return;let r=document.createElement("style");r.id=zo,r.textContent=Bn,e.appendChild(r)}function ne(...t){let e=[];for(let r of t)if(r){if(typeof r=="string"){e.push(r);continue}for(let[n,i]of Object.entries(r))i&&e.push(n)}return e.join(" ")}function ce(t){return t.label??t.displayName??t.id??t.url??"Untitled"}function Gn(t){return!Number.isFinite(t)||t<0?"0:00":`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`}function Te(t){return t instanceof Error?t:new Error(String(t))}function Do(t,e){return{event:(r,n)=>t?.event?.(r,n),error:(r,n)=>{t?.error?.(r,n),e?.(r,n)}}}import{jsx as Bo,jsxs as Gp}from"react/jsx-runtime";var he=({variant:t="primary",className:e,type:r="button",children:n,...i})=>{let s=Array.isArray(t)?t:[t];return Bo("button",{type:r,className:ne("gr-player__button",...s.map(a=>`gr-player__button--${a}`),e),...i,children:n})},Fe=({variant:t="icon",srLabel:e,children:r,...n})=>Gp(he,{variant:t,...n,children:[r,e&&Bo("span",{className:"gr-player__sr",children:e})]});import{jsx as Bt,jsxs as Vp}from"react/jsx-runtime";var at=({icon:t,title:e,body:r,detail:n,action:i,className:s,role:a,ariaLive:o})=>Bt("div",{className:s,role:a,"aria-live":o,children:Vp("div",{className:"gr-player__state-message",children:[Bt("div",{className:"gr-player__state-icon",children:t}),Bt("h2",{children:e}),Bt("p",{children:r}),n&&Bt("span",{className:"gr-player__sr",children:n}),i]})});import{jsx as Go}from"react/jsx-runtime";var Vn=({message:t})=>Go("div",{className:"gr-player__error",role:"alert",children:Go("span",{className:"gr-player__error-text",children:t})});import{jsx as Vo}from"react/jsx-runtime";var Xn=({title:t,body:e,detail:r,action:n})=>Vo(at,{icon:Vo(uo,{}),title:t,body:e,detail:r,action:n,className:"gr-player__error-screen",role:"alert",ariaLive:"assertive"});import{jsx as Xo}from"react/jsx-runtime";var Un=()=>Xo("div",{className:"gr-player__loader",role:"status","aria-live":"polite",children:Xo("div",{className:"gr-player__spinner"})});import{forwardRef as Nu,useImperativeHandle as Fu,useRef as fl}from"react";import{createContext as Xp,useContext as Up}from"react";var Uo=Xp(null),qn=Uo.Provider,Z=()=>{let t=Up(Uo);if(!t)throw new Error("usePlayerContext must be used within a PlayerProvider");return t};var Lr=(t,e,r)=>Math.min(Math.max(t,e),r),qp=t=>t<=0?0:t>=1?1:t,qo=75,Wo=64,Ho=8;var Wp=new Float64Array(3),Gt=t=>typeof t=="number"&&Number.isFinite(t),Hp=t=>!!t&&Gt(t.x)&&Gt(t.y)&&Gt(t.z),Yn=t=>Lr(Math.abs(t??90),1,360)*Math.PI/360,Yo=t=>t>=Math.PI-1e-6,Zo=(t,e)=>Array.from({length:65},(r,n)=>{let i=-e+n/64*2*e;return[Math.sin(i)*t,Math.cos(i)*t]});function Or(t,e){if(Yo(Yn(t.angleDeg)))return 0;let r=Math.min(e[0],e[2]),n=Lr(t.tiltDeg??0,-75,75)*Math.PI/180;return Lr(2*e[1]*Math.tan(n),-.9*r,.9*r)}function $o(t){switch(t?.type){case"box":case"sphere":return!0;case"sector":return(t.angleDeg==null||Gt(t.angleDeg))&&(t.tiltDeg==null||Gt(t.tiltDeg));case"polygon":return!!jo(t);default:return!1}}function Ir(t,e){let r=[e[0],e[1],e[2]];switch(t.type){case"sphere":return i1(r);case"sector":return Or(t,r)?r1(t,r):t1(t,r);case"polygon":return n1(t,r);default:return e1(r)}}function Yp(t,e){let r=Math.abs(t[0])-e[0],n=Math.abs(t[2])-e[2];return Math.hypot(Math.max(r,0),Math.max(n,0))+Math.min(Math.max(r,n),0)}function Zp(t,e){let r=Math.hypot(t[0]/e[0],t[1]/e[1],t[2]/e[2]);if(r===0)return-Math.min(e[0],e[1],e[2]);let n=Math.hypot(t[0]/(e[0]*e[0]),t[1]/(e[1]*e[1]),t[2]/(e[2]*e[2]));return r*(r-1)/n}function $p(t,e,r){let n=Math.abs(e)-r;return Math.min(Math.max(t,n),0)+Math.hypot(Math.max(t,0),Math.max(n,0))}function Wn(t){let e=t.length/2,r=0;for(let n=0;n<e;n++){let i=(n+1)%e*2;r+=t[n*2]*t[i+1]-t[i]*t[n*2+1]}return r/2}var ze=(t,e,r,n,i,s)=>(r-t)*(s-e)-(n-e)*(i-t);function lt(t,e,r,n,i,s){let a=i-r,o=s-n,l=qp(((t-r)*a+(e-n)*o)/(a*a+o*o));return Math.hypot(t-r-a*l,e-n-o*l)}function jp(t,e,r){let n=t.length/2,i=e*2,s=(e+1)%n*2,a=r*2,o=(r+1)%n*2,l=ze(t[a],t[a+1],t[o],t[o+1],t[i],t[i+1]),h=ze(t[a],t[a+1],t[o],t[o+1],t[s],t[s+1]),c=ze(t[i],t[i+1],t[s],t[s+1],t[a],t[a+1]),p=ze(t[i],t[i+1],t[s],t[s+1],t[o],t[o+1]);return l*h<0&&c*p<0?0:Math.min(lt(t[i],t[i+1],t[a],t[a+1],t[o],t[o+1]),lt(t[s],t[s+1],t[a],t[a+1],t[o],t[o+1]),lt(t[a],t[a+1],t[i],t[i+1],t[s],t[s+1]),lt(t[o],t[o+1],t[i],t[i+1],t[s],t[s+1]))}function Qp(t){let e=t.length/2;for(let r=0;r<e;r++){let n=(r+e-1)%e*2,i=r*2,s=(r+1)%e*2;if(Math.hypot(t[s]-t[i],t[s+1]-t[i+1])<.001||lt(t[s],t[s+1],t[n],t[n+1],t[i],t[i+1])<.001||lt(t[n],t[n+1],t[i],t[i+1],t[s],t[s+1])<.001)return!1}for(let r=0;r<e;r++)for(let n=r+2;n<e;n++)if(!(r===0&&n===e-1)&&jp(t,r,n)<.001)return!1;return!0}function Kp(t,e,r,n){for(let i=0;i<e.length;i++)t[i]=e[i]+(r[i]-e[i])*n;return t}function jo(t){let{layers:e}=t;if(!Array.isArray(e)||e.length<2||e.length>8)return null;let r=Array.isArray(e[0])?e[0].length:0;if(r<3||r>64||!e.every(o=>Array.isArray(o)&&o.length===r&&o.every(Hp)))return null;let n=e.map(o=>Float64Array.from(o.flatMap(l=>[l.x,l.y,l.z])));for(let o=1;o<n.length;o++)for(let l=0;l<r;l++)if(n[o][l*3+1]-n[o-1][l*3+1]<.001)return null;let i=n.map(kr),s=Math.sign(Wn(i[0])),a=new Float64Array(r*2);for(let o=0;o<i.length-1;o++)for(let l=o?1:0;l<=8;l++){Kp(a,i[o],i[o+1],l/8);let h=Wn(a);if(Math.abs(h)<1e-6||Math.sign(h)!==s||!Qp(a))return null}return s>0?n:n.map(Jp)}function kr(t){let e=t.length/3,r=new Float64Array(e*2);for(let n=0;n<e;n++)r[n*2]=t[n*3],r[n*2+1]=t[n*3+2];return r}function Jp(t){let e=t.length/3,r=new Float64Array(t.length);for(let n=0;n<e;n++)r.set(t.subarray((e-1-n)*3,(e-n)*3),n*3);return r}function Hn(t){let e=t.length/2,r=Math.sign(Wn(t))||1,n=Array.from({length:e},(l,h)=>h),i=[],s=l=>t[l*2],a=l=>t[l*2+1],o=(l,h,c)=>{if(ze(s(l),a(l),s(h),a(h),s(c),a(c))*r<=1e-6*1e-6)return!1;for(let p of n){if(p===l||p===h||p===c)continue;let u=ze(s(l),a(l),s(h),a(h),s(p),a(p))*r,d=ze(s(h),a(h),s(c),a(c),s(p),a(p))*r,g=ze(s(c),a(c),s(l),a(l),s(p),a(p))*r;if(u>=0&&d>=0&&g>=0)return!1}return!0};for(;n.length>3;){let l=n.length,h=!1;for(let c=0;c<l;c++){let p=n[(c+l-1)%l],u=n[c],d=n[(c+1)%l];if(o(p,u,d)){i.push(p,u,d),n.splice(c,1),h=!0;break}}if(!h)break}return n.length===3&&i.push(n[0],n[1],n[2]),i}function e1(t){let e=new Float32Array([-t[0],-t[2],t[0],-t[2],t[0],t[2],-t[0],t[2]]);return Qo(r=>Yp(r,t),e,[0,1,2,3],t[1])}function t1(t,e){let r=Math.min(e[0],e[2]),n=Yn(t.angleDeg),i=Yo(n),s=Math.sin(n),a=Math.cos(n),o=h=>{let c=Math.hypot(h[0],h[2])-r;if(i)return c;let p=Math.abs(h[0]),u=Lr(p*s+h[2]*a,0,r),d=Math.hypot(p-s*u,h[2]-a*u);return Math.max(c,d*Math.sign(a*p-s*h[2]))},l=i?Qn(r,r):Float32Array.from([0,0,...Zo(r,n).flat()]);return Qo(o,l,i?[]:[0,1,65],e[1])}function r1(t,e){let r=e[1],n=Math.min(e[0],e[2]),i=Yn(t.angleDeg),s=Or(t,e),a=Zo(n,i),o=(h,c)=>{let p=-r+2*r*h,u=s*h,d=[0,p,u],g=([m,f],y)=>d.push(m*y,p,u+(f-u)*y);for(let m=1;m<c;m++)g(a[0],m/c);for(let[m,f]of a)d.push(m,p,f);for(let m=c-1;m>0;m--)g(a[64],m/c);return Float64Array.from(d)},l=[o(0,1),o(1,1)];return Ko([o(0,16),o(1,16)],l,()=>jn(l,[0,1,65]))}function n1(t,e){let r=jo(t).map(n=>n.map((i,s)=>i*2*e[s%3]));return Ko(r,[r[0],r[r.length-1]],()=>jn(r))}function Qo(t,e,r,n){let i=[Ar(e,-n),Ar(e,n)];return Zn(s=>$p(t(s),s[1],n),i,()=>$n(i,i,!0),()=>jn(i,r))}function Ko(t,e,r){let n=s1(t,e);return Zn(i=>o1(i,n),e.map(i=>Float32Array.from(i)),()=>$n(t,e,!0),r)}function i1(t){return Zn(e=>Zp(e,t),[Ar(Qn(t[0],t[2]),-t[1])],()=>c1(t),()=>h1(t))}function Zn(t,e,r,n){let i=null,s=null;return{signedDistance:t,outlines:e,get mesh(){return i??=r()},get lines(){return s??=n()}}}function s1(t,[e,r]){let n=t[0].length/3,i=(h,c)=>h.subarray(c*3,c*3+3),s=[],a=(h,c,p)=>s.push(...h,...c,...p);for(let h=0;h<t.length-1;h++)for(let c=0;c<n;c++){let p=(c+1)%n;a(i(t[h],c),i(t[h+1],c),i(t[h+1],p)),a(i(t[h],c),i(t[h+1],p),i(t[h],p))}let o=Hn(kr(r));for(let h=0;h<o.length;h+=3)a(i(r,o[h]),i(r,o[h+2]),i(r,o[h+1]));let l=Hn(kr(e));for(let h=0;h<l.length;h+=3)a(i(e,l[h]),i(e,l[h+1]),i(e,l[h+2]));return Float64Array.from(s)}function o1(t,e){let r=0,n=Number.POSITIVE_INFINITY;for(let i=0;i<e.length;i+=9)r+=l1(t,e,i),n=Math.min(n,a1(t,e,i,Wp));return Math.abs(r)>2*Math.PI?-n:n}function He(t,e,r,n,i){for(let s=0;s<3;s++)t[s]=e[r+s]+(e[r+3+s]-e[r+s])*n+(e[r+6+s]-e[r+s])*i}function a1(t,e,r,n){let i=e[r+3]-e[r],s=e[r+4]-e[r+1],a=e[r+5]-e[r+2],o=e[r+6]-e[r],l=e[r+7]-e[r+1],h=e[r+8]-e[r+2],c=i*(t[0]-e[r])+s*(t[1]-e[r+1])+a*(t[2]-e[r+2]),p=o*(t[0]-e[r])+l*(t[1]-e[r+1])+h*(t[2]-e[r+2]),u=i*(t[0]-e[r+3])+s*(t[1]-e[r+4])+a*(t[2]-e[r+5]),d=o*(t[0]-e[r+3])+l*(t[1]-e[r+4])+h*(t[2]-e[r+5]),g=i*(t[0]-e[r+6])+s*(t[1]-e[r+7])+a*(t[2]-e[r+8]),m=o*(t[0]-e[r+6])+l*(t[1]-e[r+7])+h*(t[2]-e[r+8]),f=u*m-g*d,y=g*p-c*m,_=c*d-u*p;if(c<=0&&p<=0)He(n,e,r,0,0);else if(u>=0&&d<=u)He(n,e,r,1,0);else if(_<=0&&c>=0&&u<=0)He(n,e,r,c/(c-u),0);else if(m>=0&&g<=m)He(n,e,r,0,1);else if(y<=0&&p>=0&&m<=0)He(n,e,r,0,p/(p-m));else if(f<=0&&d-u>=0&&g-m>=0){let b=(d-u)/(d-u+(g-m));He(n,e,r,1-b,b)}else{let b=1/(f+y+_);He(n,e,r,y*b,_*b)}return Math.hypot(t[0]-n[0],t[1]-n[1],t[2]-n[2])}function l1(t,e,r){let n=e[r]-t[0],i=e[r+1]-t[1],s=e[r+2]-t[2],a=e[r+3]-t[0],o=e[r+4]-t[1],l=e[r+5]-t[2],h=e[r+6]-t[0],c=e[r+7]-t[1],p=e[r+8]-t[2],u=Math.sqrt(n*n+i*i+s*s),d=Math.sqrt(a*a+o*o+l*l),g=Math.sqrt(h*h+c*c+p*p),m=n*(o*p-l*c)-i*(a*p-l*h)+s*(a*c-o*h),f=n*a+i*o+s*l,y=a*h+o*c+l*p,_=h*n+c*i+p*s;return 2*Math.atan2(m,u*d*g+f*g+y*u+_*d)}function $n(t,e,r){let n=t[0].length/3,i=[],s=[],a=[],o=Number.POSITIVE_INFINITY;for(let m of t)for(let f=1;f<m.length;f+=3)o=Math.min(o,m[f]);let l=(m,f)=>{let y=f*3,_=(f+1)%n*3;return Math.hypot(m[_]-m[y],m[_+1]-m[y+1],m[_+2]-m[y+2])},h=m=>{let f=0;for(let y=0;y<n;y++)f+=l(m,y);return f},c=t.reduce((m,f)=>h(f)>h(m)?f:m),p=new Float64Array(n*2),u=[0];for(let m=0;m<n;m++){let f=m*3,y=(m+1)%n*3,_=0,b=0,x=0;for(let M of t)_+=M[y]-M[f],b+=M[y+2]-M[f+2],x=Math.max(x,l(M,m));let w=Math.hypot(_,b);w>1e-6&&(p[m*2]=_/w,p[m*2+1]=b/w);let S=(c[y]-c[f])*p[m*2]+(c[y+2]-c[f+2])*p[m*2+1];u.push(u[m]+(r?S:x))}let d=(m,f,y,_,b)=>{let x=f%n*3,w=y*3,S=r?u[y]+(m[x]-c[w])*p[y*2]+(m[x+2]-c[w+2])*p[y*2+1]:u[y+_];i.push(m[x],m[x+1],m[x+2]),s.push(S*b,m[x+1]-o,b)};for(let m=0;m<t.length-1;m++)for(let f=0;f<n;f++){let y=i.length/3,_=r?1:l(t[m],f),b=r?1:l(t[m+1],f);d(t[m],f,f,0,_),d(t[m],f+1,f,1,_),d(t[m+1],f+1,f,1,b),d(t[m+1],f,f,0,b),a.push(y,y+1,y+2,y,y+2,y+3)}let g=a.length;for(let m of[...e].reverse()){let f=i.length/3;for(let y=0;y<m.length;y+=3)i.push(m[y],m[y+1],m[y+2]),s.push(0,m[y+1]-o,1);for(let y of Hn(kr(m)))a.push(f+y)}return{positions:new Float32Array(i),grid:new Float32Array(s),indices:new Uint32Array(a),capStart:g}}function Ar(t,e){let r=t.length/2,n=new Float32Array(r*3);for(let i=0;i<r;i++)n.set([t[i*2],e,t[i*2+1]],i*3);return n}function jn(t,e=Array.from({length:t[0].length/3},(r,n)=>n)){let r=t[0].length/3,n=[],i=(s,a)=>n.push(s[a*3],s[a*3+1],s[a*3+2]);for(let s of t)for(let a=0;a<r;a++)i(s,a),i(s,(a+1)%r);for(let s=0;s<t.length-1;s++)for(let a of e)i(t[s],a),i(t[s+1],a);return new Float32Array(n)}function Qn(t,e){let r=new Float32Array(128);for(let n=0;n<64;n++){let i=n/64*2*Math.PI;r[n*2]=Math.sin(i)*t,r[n*2+1]=Math.cos(i)*e}return r}function c1(t){let e=[];for(let r=0;r<=24;r++){let n=-Math.PI/2+r/24*Math.PI,i=Math.cos(n);e.push(Ar(Qn(t[0]*i,t[2]*i),t[1]*Math.sin(n)))}return $n(e,[],!1)}function h1(t){let e=[],r=n=>{for(let i=0;i<64;i++)e.push(...n(i/64*2*Math.PI),...n((i+1)/64*2*Math.PI))};return r(n=>[Math.cos(n)*t[0],Math.sin(n)*t[1],0]),r(n=>[Math.cos(n)*t[0],0,Math.sin(n)*t[2]]),r(n=>[0,Math.cos(n)*t[1],Math.sin(n)*t[2]]),new Float32Array(e)}var ta=.75,ra=.35,na=.9,p1=.1,d1=.15,Jo=3,u1=.5,Kn=[1,.72,.05],Fr=Float32Array.of(1,.08,.04,.9),f1=.001,Jn=new Float32Array(0),m1=.25,g1=1e-5,Pe=kt.create(),ia=(t,e,r)=>{if(e===r)return t>=r?1:0;let n=(t-e)/(r-e);return n<=0?0:n>=1?1:n},y1=(t,e,r)=>Math.abs(t[0]-e[0])<=r&&Math.abs(t[1]-e[1])<=r&&Math.abs(t[2]-e[2])<=r;function x1(t,e,r,n){P.set(e,t[12],t[13],t[14]);let i=Math.hypot(t[0],t[1],t[2]),s=Math.hypot(t[4],t[5],t[6]),a=Math.hypot(t[8],t[9],t[10]);A.determinant(t)<0&&(i=-i),P.set(n,i,s,a);let o=i?1/i:0,l=s?1/s:0,h=a?1/a:0;Pe[0]=t[0]*o,Pe[1]=t[1]*o,Pe[2]=t[2]*o,Pe[3]=t[4]*l,Pe[4]=t[5]*l,Pe[5]=t[6]*l,Pe[6]=t[8]*h,Pe[7]=t[9]*h,Pe[8]=t[10]*h,D.normalize(r,D.fromMat3(r,Pe))}var Ye={ramp:[[ta,...Kn,.12],[0,...Fr]],reach:Number.POSITIVE_INFINITY,dark:{from:ra,to:0,max:na}},Vt={ramp:[[ta,...Kn,.7],[.2,...Kn,.9],[-.3,...Fr]],reach:4.5,dark:{from:.3,to:-.5,max:na}},Nr=t=>typeof t=="number"&&Number.isFinite(t),ei=t=>!!t&&Nr(t.x)&&Nr(t.y)&&Nr(t.z),v1=t=>ei(t)&&Nr(t.w);function ri(t){return!t||typeof t!="object"||!$o(t)||!ei(t.position)||!v1(t.rotation)||!ei(t.scale)?!1:t.scale.x>0&&t.scale.y>0&&t.scale.z>0}var ni=(t,e,r)=>{let n=ia(r,t,e);return n*n*(3-2*n)};function b1(t,e=Ye.ramp,r=new Float32Array(4)){if(t>=e[0][0])return r.fill(0);let n=1;for(;n<e.length-1&&t<e[n][0];)n++;let i=e[n-1],s=e[n],a=ni(i[0],s[0],t);for(let o=0;o<4;o++)r[o]=i[o+1]+(s[o+1]-i[o+1])*a;return r}var _1=t=>ni(ra,0,t),w1=(t,{dark:e}=Ye)=>e.max*ni(e.from,e.to,t),M1=t=>1-ia(t,Jo,Jo+u1);function S1(t,e,r){r.set(t);let n=Fr[3]*M1(e);return n>t[3]&&(r.set(Fr),r[3]=n),r}function ea(t,e,r){if(e[3]>0){t[3]===0&&(t.set(e),t[3]=0);for(let n=0;n<4;n++)t[n]+=(e[n]-t[n])*r}else t[3]-=t[3]*r;t[3]<f1&&(t[3]=0)}var ct=(t,e,r,n)=>(t[e]=r[n],t[e+1]=r[n+1],t[e+2]=r[n+2],e+3),ti=class{#e;#i=null;#t=P.create();#r=P.create();#n=P.create();#s=D.create();#o=Jn;#h=Jn;#a=P.create();#l=A.create();#d=P.create();#p=D.create();#f=D.create();#u=P.create();#c=1;#m=P.create();#y=A.create();constructor(e){this.#e=e,P.set(this.#r,e.position.x,e.position.y,e.position.z),P.set(this.#n,e.scale.x,e.scale.y,e.scale.z),D.set(this.#s,e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.w),D.normalize(this.#s,this.#s),this.setRoomMatrix(null)}setRoomMatrix(e){return A.fromRotationTranslationScale(this.#l,this.#s,this.#r,this.#n),e&&A.multiply(this.#l,e,this.#l),x1(this.#l,this.#d,this.#p,this.#u),D.invert(this.#f,this.#p),this.#c=this.#u[0]<0?-1:1,P.set(this.#u,Math.abs(this.#u[0])*.5,Math.abs(this.#u[1])*.5,Math.abs(this.#u[2])*.5),P.set(this.#m,this.#c,1,1),A.fromRotationTranslationScale(this.#y,this.#p,this.#d,this.#m),(!this.#i||!y1(this.#t,this.#u,g1))&&this.#_(),this}signedDistance(e){return this.#i.signedDistance(this.#g(e))}get mesh(){return this.#i.mesh}get meshMatrix(){return this.#y}outlineRibbon(e,r=!1){let n=e*.5,i=this.#o,s=this.#h,a=0,o=0;for(let l of this.#i.outlines){let h=l.length/3;for(let c=0;c<h;c++)this.#S(l,c,h,n,(a+c)*6);for(let c=0;c<h;c++){let p=(a+c)*6,u=(a+(c+1)%h)*6;o=ct(s,o,i,p),o=ct(s,o,i,u),o=ct(s,o,i,u+3),o=ct(s,o,i,p),o=ct(s,o,i,u+3),o=ct(s,o,i,p+3)}if(a+=h,r)break}return s.subarray(0,o)}#_(){P.copy(this.#t,this.#u),this.#i=Ir(this.#e,this.#u);let e=this.#i.outlines.reduce((r,n)=>r+n.length/3,0);this.#o=new Float32Array(e*6),this.#h=new Float32Array(e*18)}#S(e,r,n,i,s){let a=(r+n-1)%n*3,o=(r+1)%n*3,l=e[r*3],h=e[r*3+1],c=e[r*3+2],p=l-e[a],u=c-e[a+2],d=e[o]-l,g=e[o+2]-c,m=Math.hypot(p,u),f=Math.hypot(d,g),y=u/m+g/f,_=-p/m-d/f,b=Math.hypot(y,_),x=i/(b*Math.max(b/2,m1));this.#x(s,l+y*x,h,c+_*x),this.#x(s+3,l-y*x,h,c-_*x)}#g(e){return P.sub(this.#a,e,this.#d),P.transformQuat(this.#a,this.#a,this.#f),this.#a[0]*=this.#c,this.#a}#x(e,r,n,i){P.set(this.#a,r*this.#c,n,i),P.transformQuat(this.#a,this.#a,this.#p),P.add(this.#a,this.#a,this.#d),this.#o.set(this.#a,e)}},ht=class{#e=null;#i=Ye;#t=0;#r=new Float32Array(4);#n=new Float32Array(4);#s=0;#o=0;#h=new Float32Array(4);#a=new Float32Array(4);#l=!1;#d=null;#p=!1;#f=P.create();get active(){return!!this.#e}get darkness(){return this.#t}get outline(){return this.#r}get surface(){return this.#n}get aboveSplats(){return this.#s}get reach(){return this.#i.reach}get outside(){return this.#o}get mesh(){return this.#e?.mesh??null}get meshMatrix(){return this.#e?.meshMatrix??null}setBounds(e){return this.#e=ri(e)?new ti(e):null,this.#u()}setRoomMatrix(e){return this.#e?.setRoomMatrix(e),this}setHidden(e){return this.#p=e,this.#u()}queueIntro(){return this.#l=!0,this}reset(e=this.#i){return this.#i=e,this.#l=!1,this.#u()}update(e,r){if(!this.#e||this.#p)return this.#u();this.#l?(this.#l=!1,this.#d=0):this.#d!==null&&(this.#d+=r),P.set(this.#f,e.x??e[0]??0,e.y??e[1]??0,e.z??e[2]??0);let n=-this.#e.signedDistance(this.#f),i=b1(n,this.#i.ramp,this.#h),s=this.#d===null?i:S1(i,this.#d,this.#a),a=1-Math.exp(-r/d1);ea(this.#r,s,a),ea(this.#n,i,a),this.#s+=(_1(n)-this.#s)*a,this.#o+=((n<0?1:0)-this.#o)*a;let o=w1(n,this.#i);return this.#t+=(o-this.#t)*(1-Math.exp(-r/p1)),this}ribbon(e){let r=this.#n[3]===0;return this.#e?.outlineRibbon(e,r)??Jn}#u(){return this.#t=0,this.#r.fill(0),this.#n.fill(0),this.#s=0,this.#o=0,this.#d=null,this}};var pt=class{#e;#i=null;#t;#r;#n;constructor(e,{linear:r=!1}={}){this.#e=e,this.#n=r,this.#t=new e.PerspectiveCamera(50,1,.01,1e4),this.#t.matrixAutoUpdate=!1,this.#r=new e.WebGLRenderTarget(1,1)}get renderer(){return this.#i}init(e){if(!e||this.#i?.getContext()===e)return this.#i;this.#i?.dispose();let r=new this.#e.WebGLRenderer({context:e,canvas:e.canvas});return r.autoClear=!1,this.#n?(r.outputColorSpace=this.#e.LinearSRGBColorSpace,r.setClearColor(0,0)):(r.setRenderTarget(this.#r),r.setRenderTarget(null)),this.#i=r,r}renderEye(e,r,n,i,s,a,o,l,{scissor:h=!1,clearDepth:c=!1}={}){let p=this.#i;if(!p)return;let u=this.#t;u.projectionMatrix.fromArray(i.projectionMatrix),u.projectionMatrixInverse.copy(u.projectionMatrix).invert(),u.matrix.fromArray(i.transform.matrix),u.matrixWorld.copy(u.matrix),u.matrixWorldInverse.fromArray(i.transform.inverse.matrix),p.resetState(),p.setRenderTargetFramebuffer(this.#r,n),p.setRenderTarget(this.#r),p.setViewport(s,a,o,l),h&&(p.setScissor(s,a,o,l),p.setScissorTest(!0)),c&&p.clearDepth(),p.render(e,u),p.resetState(),r.bindFramebuffer(r.FRAMEBUFFER,n)}renderDirect(e,r,n){let i=this.#i;if(!i)return;let s=this.#t;s.projectionMatrix.fromArray(r),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.matrixWorld.fromArray(n),i.render(e,s)}dispose(){this.#i?.dispose(),this.#i=null,this.#r.dispose()}};var T1=`
struct Draw { mvp: mat4x4f, color: vec4f }
@group(0) @binding(0) var<uniform> draw: Draw;
struct Out { @builtin(position) pos: vec4f, @location(0) color: vec4f }

@vertex fn vs_plain(@location(0) p: vec3f) -> Out {
    return Out(draw.mvp * vec4f(p, 1.0), draw.color);
}
@vertex fn vs_color(@location(0) p: vec3f, @location(1) c: vec4f) -> Out {
    return Out(draw.mvp * vec4f(p, 1.0), draw.color * c);
}
@fragment fn fs(in: Out) -> @location(0) vec4f { return in.color; }`,P1={color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}},Xt=256,sa=20,E1=t=>t.isMesh?"triangle-list":t.isLineSegments?"line-list":t.isLine?"line-strip":null,dt=class{#e;#i;#t;#r;#n=new Map;#s=new WeakMap;#o=null;#h=null;#a=0;#l;#d;constructor(e,r,n){this.#e=r,this.#i=n,this.#l=new e.Matrix4,this.#d=new e.Matrix4,this.#t=r.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{hasDynamicOffset:!0,minBindingSize:sa*4}}]}),this.#r=r.createShaderModule({code:T1})}render(e,r){let n=this.#p(r);if(!n.length)return;this.#m(n.length*e.length);let i=new Float32Array(Xt/4*n.length*e.length),s=this.#e.createCommandEncoder({label:"XROverlay"});e.forEach(({view:a,projection:o,sub:l},h)=>{this.#l.fromArray(o),this.#l.multiply(this.#d.fromArray(a.transform.inverse.matrix));let c=s.beginRenderPass({colorAttachments:[{view:l.colorTexture.createView(l.getViewDescriptor()),loadOp:"load",storeOp:"store"}]}),p=l.viewport;c.setViewport(p.x,p.y,p.width,p.height,0,1),n.forEach((u,d)=>{let g=h*n.length+d;i.set(this.#d.multiplyMatrices(this.#l,u.object.matrixWorld).elements,g*(Xt/4)),i.set(u.color,g*(Xt/4)+16),c.setPipeline(u.pipeline),c.setBindGroup(0,this.#h,[g*Xt]),c.setVertexBuffer(0,u.geo.position),u.geo.color&&c.setVertexBuffer(1,u.geo.color),u.geo.index?(c.setIndexBuffer(u.geo.index,u.geo.indexFormat),c.drawIndexed(u.geo.count)):c.draw(u.geo.count)}),c.end()}),this.#e.queue.writeBuffer(this.#o,0,i),this.#e.queue.submit([s.finish()])}dispose(){this.#o?.destroy(),this.#o=this.#h=null,this.#n.clear()}#p(e){e.updateMatrixWorld();let r=[];return e.traverseVisible(n=>{let i=n.material,s=E1(n);if(!s||!i||Array.isArray(i)||i.visible===!1)return;let a=this.#f(n.geometry,!!i.vertexColors);if(!a)return;let o=i.color??{r:1,g:1,b:1};r.push({object:n,geo:a,pipeline:this.#c(s,a),transparent:!!i.transparent,order:n.renderOrder??0,color:[o.r,o.g,o.b,i.transparent?i.opacity:1]})}),r.sort((n,i)=>Number(n.transparent)-Number(i.transparent)||n.order-i.order)}#f(e,r){let n=e?.attributes?.position;if(!n||n.isInterleavedBufferAttribute)return null;let i=r?e.attributes.color:null,s=this.#s.get(e),a=`${n.version}/${i?.version??-1}/${e.index?.version??-1}`;return s&&s.version===a||(s?.destroy(),s={version:a,position:this.#u(n.array,GPUBufferUsage.VERTEX),color:i?this.#u(i.array,GPUBufferUsage.VERTEX):null,colorFormat:i?i.itemSize===4?"float32x4":"float32x3":null,index:e.index?this.#u(e.index.array,GPUBufferUsage.INDEX):null,indexFormat:e.index?.array instanceof Uint32Array?"uint32":"uint16",count:Math.min(e.index?e.index.count:n.count,e.drawRange?.count??1/0),destroy(){this.position.destroy(),this.color?.destroy(),this.index?.destroy()}},this.#s.set(e,s)),s}#u(e,r){let n=Math.ceil(e.byteLength/4)*4,i=this.#e.createBuffer({size:n,usage:r,mappedAtCreation:!0});return new Uint8Array(i.getMappedRange()).set(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),i.unmap(),i}#c(e,r){let n=e==="line-strip"&&r.index?r.indexFormat:void 0,i=`${e}/${r.colorFormat}/${n}`,s=this.#n.get(i);if(s)return s;let a=[{arrayStride:12,attributes:[{shaderLocation:0,offset:0,format:"float32x3"}]}];return r.colorFormat&&a.push({arrayStride:r.colorFormat==="float32x4"?16:12,attributes:[{shaderLocation:1,offset:0,format:r.colorFormat}]}),s=this.#e.createRenderPipeline({layout:this.#e.createPipelineLayout({bindGroupLayouts:[this.#t]}),vertex:{module:this.#r,entryPoint:r.colorFormat?"vs_color":"vs_plain",buffers:a},fragment:{module:this.#r,entryPoint:"fs",targets:[{format:this.#i,blend:P1}]},primitive:{topology:e,cullMode:"none",stripIndexFormat:n}}),this.#n.set(i,s),s}#m(e){e<=this.#a||(this.#a=Math.max(e,this.#a*2,32),this.#o?.destroy(),this.#o=this.#e.createBuffer({size:this.#a*Xt,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.#h=this.#e.createBindGroup({layout:this.#t,entries:[{binding:0,resource:{buffer:this.#o,size:sa*4}}]}))}};var C1=.01,ii=.002,oa=.25,R1=.005,L1=.3,k1=.4,A1=.7,O1=.3,I1=.8,si=2,N1="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;background:none!important",F1=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,z1=`
uniform float uOpacity;
void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uOpacity); }`,la=`
varying vec3 vWorld;
vec4 project() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    return projectionMatrix * viewMatrix * world;
}`,aa=`${la}
attribute vec3 grid;
varying vec3 vGrid;
void main() {
    vGrid = grid;
    gl_Position = project();
}`,D1=`${la}
void main() { gl_Position = project(); }`,ca=`
uniform float uReachInv;
uniform sampler2D uSplats;
uniform vec2 uScreen;
uniform float uMask;
varying vec3 vWorld;
float shown() {
    float near = 1.0 - smoothstep(0.5, 1.0, distance(vWorld, cameraPosition) * uReachInv);
    return near * (1.0 - uMask * texture2D(uSplats, gl_FragCoord.xy / uScreen).a);
}`,B1=`${ca}
uniform vec3 uColor;
uniform float uOpacity;
void main() { gl_FragColor = vec4(uColor, uOpacity * shown()); }`,ha=`${ca}
uniform vec3 uColor;
uniform float uOpacity;
varying vec3 vGrid;
vec4 muted(float alpha) {
    float grey = dot(uColor, vec3(0.2126, 0.7152, 0.0722));
    return vec4(mix(uColor, vec3(grey), ${O1.toFixed(3)}), uOpacity * alpha * ${I1.toFixed(3)} * shown());
}`,G1=`${ha}
void main() {
    vec2 cells = vec2(vGrid.x / max(vGrid.z, 1e-5), vGrid.y) / ${oa.toFixed(3)};
    vec2 cellsPerPixel = fwidth(cells);
    vec2 toLine = abs(fract(cells + 0.5) - 0.5);
    float halfLine = ${(.5*R1/oa).toFixed(4)};
    vec2 onLine = 1.0 - smoothstep(vec2(halfLine), halfLine + cellsPerPixel, toLine);
    float moire = 1.0 - smoothstep(0.2, 0.5, max(cellsPerPixel.x, cellsPerPixel.y));
    float lines = max(onLine.x, onLine.y) * moire * ${A1.toFixed(3)};
    gl_FragColor = muted(max(lines, ${L1.toFixed(3)}));
}`,V1=`${ha}
void main() {
    gl_FragColor = muted(${k1.toFixed(3)});
}`,ut=class{#e;#i=new ht;#t;#r;#n;#s;#o;#h;#a;#l=null;#d;#p;#f;#u=[0,0];#c=1;#m=null;#y;#_;#S;#g=null;#x=!1;#P=!0;#w=!1;constructor(e){this.#e=e,this.#t=new pt(e,{linear:!0}),this.#p=new e.Texture,this.#p.generateMipmaps=!1,this.#p.minFilter=this.#p.magFilter=e.LinearFilter,this.#f=new e.DataTexture(new Uint8Array(4),1,1),this.#f.needsUpdate=!0,this.#d={uReachInv:{value:0},uSplats:{value:this.#f},uScreen:{value:new e.Vector2(1,1)},uMask:{value:1}};let r=(l,h,c,p=e.DoubleSide)=>new e.ShaderMaterial({uniforms:l,vertexShader:h,fragmentShader:c,transparent:!0,depthTest:!1,depthWrite:!1,side:p}),n=(l,h,c)=>{let p=new e.Mesh(l,h);return p.frustumCulled=!1,p.visible=!1,p.renderOrder=c,p},i={value:new e.Color},s=l=>{let h={uOpacity:{value:0},uColor:i,...this.#d},c=n(new e.BufferGeometry,[r(h,aa,G1),r(h,aa,V1)],l);return c.matrixAutoUpdate=!1,c},a=new e.BufferGeometry;a.setAttribute("position",new e.BufferAttribute(new Float32Array(0),3)),this.#n=n(new e.PlaneGeometry(2,2),r({uOpacity:{value:0}},F1,z1,e.FrontSide),10),this.#o=s(11),this.#s=n(a,r({uColor:{value:new e.Color},uOpacity:{value:0},...this.#d},D1,B1),12),this.#a=s(0),this.#r=new e.Scene().add(this.#n,this.#o,this.#s),this.#h=new e.Scene().add(this.#a);let o=l=>new e.MeshBasicMaterial({color:0,transparent:!0,depthTest:!1,depthWrite:!1,side:l});this.#_=n(new e.BoxGeometry(si,si,si),o(e.BackSide),10),this.#S=n(a,o(e.DoubleSide),12),this.#y=new e.Scene().add(this.#_,this.#S),this.#i.reset(Vt)}get boundary(){return this.#i}get visible(){return this.#P}setVisible(e){this.#P=!!e,this.#i.setHidden(!this.#P),this.sync(this.#i)}setBounds(e){this.#i.setBounds(e),this.sync(this.#i)}onSource(e){this.setBounds(e?.bounds??null)}onScreenFrame({dt:e,canvas:r,pose:n,projection:i,player:s,splatsMask:a}){this.#w||!s.isReady||(this.#i.setRoomMatrix(null).update([n[12],n[13],n[14]],e),this.sync(this.#i),this.renderOver(r,{matrixWorld:n,projectionMatrix:i},a))}onXRStart({xr:e,gpu:r}){this.#w=!0,this.#m?.remove(),this.#i.reset(Ye).queueIntro(),this.init(e.gl,r)}onXRFrame({dt:e,pose:r,roomMatrix:n,player:i}){i.isReady&&(this.#i.setRoomMatrix(n).update(r.transform.position,e),this.sync(this.#i))}onXRDraw(e){if(e.pass==="views")this.renderViews(e.eyes);else if(e.pass==="beforeEye"){let{gl:r,framebuffer:n,view:i,viewport:s}=e;this.renderUnderlay(r,n,i,s.x,s.y,s.width,s.height)}else if(e.pass==="eye"){let{gl:r,framebuffer:n,view:i,viewport:s}=e;this.renderEye(r,n,i,s.x,s.y,s.width,s.height)}}onXREnd(){this.#w=!1,this.#b(),this.#i.reset(Vt),this.sync(this.#i)}init(e,r=null){if(r){this.#g?.dispose(),this.#g=new dt(this.#e,r.device,r.format);return}this.#t.init(e)}sync(e){this.#M(this.#n,e.darkness),this.#c=1-e.outside,this.#d.uReachInv.value=this.#c/e.reach;let r=e.outline;this.#M(this.#s,r[3]),this.#s.visible&&(this.#k(this.#s,r),this.#T(e.ribbon(C1))),this.#v(e),this.#L(this.#_,this.#n),this.#L(this.#S,this.#s),this.#x=this.#n.visible||this.#s.visible||this.#o.visible||this.#a.visible,this.#x||this.#m?.remove()}renderUnderlay(e,r,n,i,s,a,o){this.#a.visible&&(this.#d.uSplats.value=this.#f,this.#t.renderEye(this.#h,e,r,n,i,s,a,o))}renderEye(e,r,n,i,s,a,o){this.#x&&(this.#d.uSplats.value=this.#f,this.#t.renderEye(this.#r,e,r,n,i,s,a,o))}renderViews(e){!this.#g||!this.#x||(this.#_.position.copy(e[0].view.transform.position),this.#g.render(e,this.#y))}renderOver(e,r,n){if(!this.#x)return;let i=this.#m??=U1(),s=i.getContext("webgl2");if(!s)return;i.previousSibling!==e&&e.after(i);let a=this.#t.init(s),{width:o,height:l}=e;(i.width!==o||i.height!==l)&&a.setSize(o,l,!1),this.#d.uScreen.value.set(o,l);let h=this.#c>ii?n?.():null;this.#d.uSplats.value=h?this.#E(h):this.#f,this.#d.uMask.value=this.#c,a.clear(),this.#t.renderDirect(this.#h,r.projectionMatrix,r.matrixWorld),this.#t.renderDirect(this.#r,r.projectionMatrix,r.matrixWorld)}dispose(){this.#b();for(let e of[this.#n,this.#s,this.#o,this.#a]){e.geometry.dispose();for(let r of[e.material].flat())r.dispose()}this.#p.dispose(),this.#f.dispose(),this.#x=!1}#b(){this.#t.dispose(),this.#g?.dispose(),this.#g=null,this.#m?.remove()}#E(e){let[r,n]=this.#u;return(e.width!==r||e.height!==n)&&(this.#p.dispose(),this.#u=[e.width,e.height]),this.#p.image=e,this.#p.needsUpdate=!0,this.#p}#v(e){let r=e.surface,n=r[3]>ii?e.mesh:null,i=n?r[3]:0;if(this.#M(this.#o,i*e.aboveSplats),this.#M(this.#a,i*(1-e.aboveSplats)),!!n){if(this.#k(this.#o,r),n!==this.#l){this.#l=n;let s=X1(this.#e,n);for(let a of[this.#o,this.#a])a.geometry.dispose(),a.geometry=s}this.#o.matrix.fromArray(e.meshMatrix),this.#a.matrix.fromArray(e.meshMatrix)}}#M(e,r){e.visible=r>ii,oi(e).uOpacity.value=r}#L(e,r){let{uOpacity:n,uColor:i}=oi(r);e.visible=r.visible,e.material.opacity=n.value,i&&e.material.color.copy(i.value)}#k(e,[r,n,i]){oi(e).uColor.value.setRGB(r,n,i,this.#e.LinearSRGBColorSpace)}#T(e){let r=this.#s.geometry,n=r.getAttribute("position");n.array.length<e.length?(r.dispose(),r.setAttribute("position",new this.#e.BufferAttribute(e.slice(),3))):(n.array.set(e),n.needsUpdate=!0),r.setDrawRange(0,e.length/3)}};function oi(t){return[t.material].flat()[0].uniforms}function X1(t,e){let r=new t.BufferGeometry;return r.setAttribute("position",new t.BufferAttribute(e.positions,3)),r.setAttribute("grid",new t.BufferAttribute(e.grid,3)),r.setIndex(new t.BufferAttribute(e.indices,1)),r.addGroup(0,e.capStart,0),r.addGroup(e.capStart,e.indices.length-e.capStart,1),r}function U1(){let t=document.createElement("canvas");return t.style.cssText=N1,t.getContext("webgl2",{depth:!1}),t}import{signal as L}from"@preact/signals-core";import{Container as B,Fullscreen as id,Image as sd,Svg as j,Text as re}from"@react-three/uikit";import{forwardHtmlEvents as q1}from"@pmndrs/pointer-events";import{createRoot as W1}from"@react-three/fiber";var zr=class{#e;#i;#t;#r;#n;#s;#o=null;#h=null;#a;#l;#d=null;#p=null;#f=null;#u=!1;#c=!1;#m=!1;#y=!1;#_=!1;#S;#g;#x;#P;#w;#b;constructor(e,{pixelWidth:r,pixelHeight:n,worldWidth:i,worldHeight:s,cursorFactory:a,react:o=!1}){this.#n=e,this.#s=a,this.#u=o,this.#e=r*2,this.#i=n*2,this.#t=document.createElement("canvas"),this.#t.width=this.#e,this.#t.height=this.#i,this.#r=new e.WebGLRenderer({canvas:this.#t,alpha:!0,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0}),this.#r.setClearColor(0,0),this.#r.setSize(this.#e,this.#i,!1),this.#a=new e.Scene,this.#l=new e.OrthographicCamera(0,r,n,0,.1,10),this.#l.position.z=5,this.#S=new e.Raycaster,this.#g=new e.Vector3,this.#x=new e.Vector3,this.#P=new e.Quaternion,this.#w=new e.Mesh(new e.PlaneGeometry(i,s),new e.MeshBasicMaterial({visible:!1,side:e.DoubleSide}));let l=new e.SphereGeometry(.008,8,8),h=()=>new e.MeshBasicMaterial({color:65280,depthTest:!1});this.#b=[0,1].map(()=>{let c=new e.Mesh(l,h());return c.renderOrder=1001,c.visible=!1,c})}get canvas(){return this.#t}get scene(){return this.#a}get pixelWidth(){return this.#e/2}get pixelHeight(){return this.#i/2}get internalWidth(){return this.#e}get internalHeight(){return this.#i}get pointer(){return this.#o}get ptrPressed(){return this.#m}get reactPending(){return this.#u}get hitMesh(){return this.#w}get hitSpheres(){return this.#b}set linear(e){this.#c=e,this.#r.outputColorSpace=e?this.#n.LinearSRGBColorSpace:this.#n.SRGBColorSpace}async mountReact(e){this.#d=W1(this.#t),await this.#d.configure({frameloop:"never",orthographic:!0,size:{width:this.#e/2,height:this.#i/2},dpr:2,gl:this.#r,linear:this.#c,events:()=>({enabled:!1,priority:0,handlers:{}})}),this.#p=this.#d.render(e),this.#a=this.#p.getState().scene,this.#f=q1(this.#t,()=>this.#p.getState().camera,this.#a,{batchEvents:!1}),this.#u=!1}patchCanvasForXR(){let e=this.pixelWidth,r=this.pixelHeight;this.#t.getBoundingClientRect=()=>({x:0,y:0,left:0,top:0,right:e,bottom:r,width:e,height:r,toJSON(){}});let n=new Set;this.#t.setPointerCapture=i=>n.add(i),this.#t.releasePointerCapture=i=>n.delete(i),this.#t.hasPointerCapture=i=>n.has(i)}setPointer(e,r,n,i=!1){if(!this.#o){if(!this.#a)return;this.#o={x:e,y:r,pressed:n};let h=this.#s(this.#n);h.position.z=.06,this.#a.add(h),this.#h={mesh:h,sx:e,sy:this.pixelHeight-r}}let s=this.#o;s.x=e,s.y=r,s.pressed=n;let a=this.#h,o=this.pixelHeight-r,l=a.mesh.visible?.6:1;a.sx+=(e-a.sx)*l,a.sy+=(o-a.sy)*l,a.mesh.visible=!0,this.#p?a.mesh.position.set(a.sx-this.pixelWidth/2,a.sy-this.pixelHeight/2,.06):a.mesh.position.set(a.sx,a.sy,.06),a.mesh.material.opacity=n?1:.7,i&&this.#E(e,r,n)}clearPointer(e=!1){e&&this.#o&&(this.#y?this.#_=!0:this.#v()),this.#o=null,this.#h&&(this.#h.mesh.visible=!1)}renderScene(){this.#u||(this.#f?.update(),this.#p?this.#p.getState().advance(performance.now(),!0):this.#r&&this.#r.render(this.#a,this.#l))}clampAlpha(e){let r=this.#r.getContext();r.colorMask(!1,!1,!1,!0),r.clearColor(0,0,0,e),r.clear(r.COLOR_BUFFER_BIT),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0)}initFlat(){let e=!1,r=n=>{let i=this.#t.getBoundingClientRect();return{x:(n.clientX-i.left)/i.width*this.pixelWidth,y:(n.clientY-i.top)/i.height*this.pixelHeight}};this.#t.addEventListener("pointerdown",n=>{e=!0,this.#t.setPointerCapture(n.pointerId);let i=r(n);this.setPointer(i.x,i.y,!0)}),this.#t.addEventListener("pointermove",n=>{let i=r(n);this.setPointer(i.x,i.y,e)}),this.#t.addEventListener("pointerup",n=>{e=!1;let i=r(n);this.setPointer(i.x,i.y,!1)}),this.#t.addEventListener("pointerleave",()=>{e=!1,this.clearPointer()})}renderFlat(){this.#u||(this.#f?.update(),this.#p?this.#p.getState().advance(performance.now(),!0):this.#r&&this.#r.render(this.#a,this.#l))}castRay(e,r){let n=e.rayTransform.position,i=e.rayTransform.orientation;return this.#g.set(n.x,n.y,n.z),this.#x.set(0,0,-1).applyQuaternion(this.#P.set(i.x,i.y,i.z,i.w)),this.rayHitQuad(this.#g,this.#x,r)}rayHitQuad(e,r,n=0){let i=this.pixelWidth,s=this.pixelHeight,a=this.#b[n];this.#S.ray.origin.copy(e),this.#S.ray.direction.copy(r);let o=this.#S.intersectObject(this.#w);if(o.length===0)return a.visible=!1,null;let l=o[0].point,h=o[0].uv;if(!h)return a.visible=!1,null;let c=h.x*i,p=(1-h.y)*s;return c<0||c>i||p<0||p>s?(a.visible=!1,null):(a.position.copy(l),a.visible=!0,a.updateMatrixWorld(!0),{x:c,y:p})}dispose(){this.#f?.destroy(),this.#f=null,this.#d&&(this.#d.unmount(),this.#d=null,this.#p=null),this.#r?.dispose(),this.#r=null}#E(e,r,n){let i=this.#m;this.#m=n;let s={clientX:e,clientY:r,pointerId:1,pointerType:"mouse",isPrimary:!0};this.#y=!0,n&&!i&&this.#t.dispatchEvent(new PointerEvent("pointerdown",{...s,button:0,buttons:1,bubbles:!0})),this.#t.dispatchEvent(new PointerEvent("pointermove",{...s,buttons:n?1:0,bubbles:!0})),!n&&i&&this.#t.dispatchEvent(new PointerEvent("pointerup",{...s,button:0,buttons:0,bubbles:!0})),this.#y=!1,this.#_&&(this.#_=!1,this.#v())}#v(){let e={pointerId:1,pointerType:"mouse",isPrimary:!0};this.#m&&this.#t.dispatchEvent(new PointerEvent("pointerup",{...e,button:0,buttons:0,bubbles:!0})),this.#t.dispatchEvent(new PointerEvent("pointerleave",{...e,bubbles:!1})),this.#m=!1}};var H1=`attribute vec2 a_pos;
varying vec2 v_uv;
uniform mat4 u_mvp;
void main() {
    v_uv = a_pos + 0.5;
    gl_Position = u_mvp * vec4(a_pos, 0.0, 1.0);
}`,Y1=`precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform float u_alpha;
void main() {
    vec4 c = texture2D(u_tex, v_uv);
    gl_FragColor = vec4(c.rgb, c.a * u_alpha);
}`,Dr=class{#e;#i;#t;#r;#n;#s;#o;constructor(e,r,n){this.#e=e;let i=e.createShader(e.VERTEX_SHADER);e.shaderSource(i,H1),e.compileShader(i);let s=e.createShader(e.FRAGMENT_SHADER);e.shaderSource(s,Y1),e.compileShader(s),this.#i=e.createProgram(),e.attachShader(this.#i,i),e.attachShader(this.#i,s),e.linkProgram(this.#i),e.deleteShader(i),e.deleteShader(s),this.#s=e.getUniformLocation(this.#i,"u_mvp"),this.#o=e.getUniformLocation(this.#i,"u_alpha"),e.useProgram(this.#i),e.uniform1i(e.getUniformLocation(this.#i,"u_tex"),0),e.uniform1f(this.#o,1);let a=e.getAttribLocation(this.#i,"a_pos");this.#t=e.createVertexArray(),e.bindVertexArray(this.#t),this.#r=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.#r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-.5,-.5,.5,-.5,.5,.5,-.5,-.5,.5,.5,-.5,.5]),e.STATIC_DRAW),e.enableVertexAttribArray(a),e.vertexAttribPointer(a,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),this.#n=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.#n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,r,n,0,e.RGBA,e.UNSIGNED_BYTE,null),e.generateMipmap(e.TEXTURE_2D)}upload(e){let r=this.#e;r.bindTexture(r.TEXTURE_2D,this.#n),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D)}renderEye(e,r,n,i,s,a){let o=this.#e;o.viewport(r,n,i,s),o.enable(o.BLEND),o.blendFunc(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA),o.useProgram(this.#i),o.uniformMatrix4fv(this.#s,!1,e),o.uniform1f(this.#o,a),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,this.#n),o.bindVertexArray(this.#t),o.drawArrays(o.TRIANGLES,0,6),o.bindVertexArray(null),o.disable(o.BLEND),o.useProgram(null)}dispose(){let e=this.#e;e.deleteProgram(this.#i),e.deleteVertexArray(this.#t),e.deleteBuffer(this.#r),e.deleteTexture(this.#n)}};var Z1=`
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
}`,$1={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}},Ut=256,j1=80,ai=2,Br=class{#e;#i;#t;#r;#n;#s;#o;constructor(e,r,n,i){this.#e=e,this.#s=n,this.#o=i,this.#i=e.createTexture({size:[n,i],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),this.#t=e.createBuffer({size:Ut*ai,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let s=e.createShaderModule({code:Z1});this.#r=e.createRenderPipeline({layout:"auto",vertex:{module:s,entryPoint:"vs"},fragment:{module:s,entryPoint:"fs",targets:[{format:r,blend:$1}]},primitive:{topology:"triangle-strip",cullMode:"none"}});let a=this.#i.createView(),o=e.createSampler({magFilter:"linear",minFilter:"linear"});this.#n=Array.from({length:ai},(l,h)=>e.createBindGroup({layout:this.#r.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.#t,offset:h*Ut,size:j1}},{binding:1,resource:a},{binding:2,resource:o}]}))}upload(e){this.#e.queue.copyExternalImageToTexture({source:e},{texture:this.#i,premultipliedAlpha:!0},[this.#s,this.#o])}render(e,r,n){let i=new Float32Array(Ut/4*ai);e.forEach((a,o)=>{i.set(r(a),o*Ut/4),i[o*Ut/4+16]=n}),this.#e.queue.writeBuffer(this.#t,0,i);let s=this.#e.createCommandEncoder({label:"XRPanel"});e.forEach(({sub:a},o)=>{let l=s.beginRenderPass({colorAttachments:[{view:a.colorTexture.createView(a.getViewDescriptor()),loadOp:"load",storeOp:"store"}]}),h=a.viewport;l.setViewport(h.x,h.y,h.width,h.height,0,1),l.setPipeline(this.#r),l.setBindGroup(0,this.#n[o]),l.draw(4),l.end()}),this.#e.queue.submit([s.finish()])}dispose(){this.#i.destroy(),this.#t.destroy()}};var Gr=class{#e=null;#i=null;#t=null;#r=null;#n=null;#s=null;#o=null;#h;#a;#l;#d;#p;#f;#u;#c;#m;#y;#_;constructor(e,{worldWidth:r,worldHeight:n,internalWidth:i,internalHeight:s,canvas:a}){this.#m=r,this.#y=n,this.#u=i,this.#c=s,this.#_=a,this.#h=new e.Matrix4,this.#a=new e.Matrix4,this.#l=new e.Matrix4,this.#d=new e.Vector3,this.#p=new e.Quaternion,this.#f=new e.Vector3(r,n,1)}get projected(){return!!this.#n}get layer(){return this.#t}get pose(){return this.#s??null}async init(e,r,n,i,s=null){if(this.#e=i,this.#i=s?.device??null,r)try{return this.#r=r,this.#t=r.createQuadLayer({space:n,viewPixelWidth:this.#u,viewPixelHeight:this.#c,layout:"mono",isStatic:!1,width:this.#m/2,height:this.#y/2,...s&&{colorFormat:s.format,textureUsage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST}}),this.stash(),this.#t}catch{this.#t=null,this.#r=null}return this.#n=s?new Br(s.device,s.format,this.#u,this.#c):new Dr(i,this.#u,this.#c),null}stash(){this.#o=null,this.#t&&(this.#t.transform=new XRRigidTransform({x:0,y:-1e3,z:0},{x:0,y:0,z:0,w:1}))}applyPose(e,r,n,i,s,a,o){let l=new XRRigidTransform({x:e,y:r,z:n},{x:i,y:s,z:a,w:o});this.#s=l,this.#o=l}upload(e){if(this.#t){this.#o&&(this.#t.transform=this.#o,this.#o=null);let r=null;try{r=this.#r.getSubImage(this.#t,e)?.colorTexture??null}catch{return}if(!r)return;this.#i?this.#i.queue.copyExternalImageToTexture({source:this.#_},{texture:r,premultipliedAlpha:!0},[this.#u,this.#c]):this.#g(r)}else this.#n?.upload(this.#_),this.#o=null}renderEye(e,r,n,i,s,a,o,l){!this.#n||!l||!this.#s||this.#n.renderEye(this.#S(r,r.projectionMatrix),n,i,s,a,o)}renderViews(e,r,n){!this.#n||!n||!this.#s||this.#n.render(e,i=>this.#S(i.view,i.projection),r)}dispose(){this.#n?.dispose(),this.#n=this.#t=this.#r=this.#e=null}#S(e,r){let n=this.#s.position,i=this.#s.orientation;return this.#d.set(n.x,n.y,n.z),this.#p.set(i.x,i.y,i.z,i.w),this.#h.compose(this.#d,this.#p,this.#f),this.#l.fromArray(e.transform.inverse.matrix),this.#a.multiplyMatrices(this.#l,this.#h),this.#l.fromArray(r),this.#a.premultiply(this.#l).elements}#g(e){if(!e)return;let r=this.#e;r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,this.#_),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}};function Vr(t,e,r){let n=Math.sqrt(t*t+e*e+r*r)||1,i=Math.atan2(t/n,r/n)+Math.PI,s=Math.asin(e/n),a=i/2,o=s/2,l=Math.cos(a),h=Math.sin(a),c=Math.cos(o),p=Math.sin(o);return{qx:l*p,qy:h*c,qz:-h*p,qw:l*c}}function ci(t,e,r,n){let i=e.transform.position,s=e.transform.orientation,a=Math.atan2(2*(s.w*s.y+s.x*s.z),1-2*(s.y*s.y+s.z*s.z)),o=i.x-Math.sin(a)*r,l=i.y+n,h=i.z-Math.cos(a)*r,{qx:c,qy:p,qz:u,qw:d}=Vr(o-i.x,l-i.y,h-i.z);t.applyPose(o,l,h,c,p,u,d)}var li=class{#e;#i;#t;#r;#n;#s;#o;constructor(e,r,n){let{qx:i,qy:s,qz:a,qw:o}=Vr(0,n,-r);this.#e=new e.Vector3(0,n,-r),this.#i=new e.Quaternion(i,s,a,o),this.#t=this.#e.clone(),this.#r=this.#i.clone(),this.#n=new e.Vector3,this.#s=new e.Quaternion,this.#o=new e.Vector3(0,1,0)}reset(){this.#t.copy(this.#e),this.#r.copy(this.#i)}remember(e,{position:r,orientation:n}){let i=this.#h(e).invert();this.#t.set(r.x,r.y,r.z).sub(this.#n).applyQuaternion(i),this.#r.set(n.x,n.y,n.z,n.w).premultiply(i)}place(e){let r=this.#h(e),n=this.#t.clone().applyQuaternion(r).add(this.#n),i=this.#r.clone().premultiply(r);return{x:n.x,y:n.y,z:n.z,qx:i.x,qy:i.y,qz:i.z,qw:i.w}}#h(e){let r=e.transform.position,n=e.transform.orientation,i=Math.atan2(2*(n.x*n.z+n.w*n.y),1-2*(n.x*n.x+n.y*n.y));return this.#n.set(r.x,r.y,r.z),this.#s.setFromAxisAngle(this.#o,i)}},Ee=class{#e;#i;#t=!1;#r=!1;#n;#s=null;#o=null;#h=!1;#a=null;#l=!1;#d=!1;#p=!1;alpha=1;onDragTick=null;onDragEnd=null;constructor(e,r){this.#n=new li(e,r.quadZ??.5,r.quadY??-.5),this.#e=new zr(e,r),this.#i=new Gr(e,{worldWidth:r.worldWidth,worldHeight:r.worldHeight,internalWidth:this.#e.internalWidth,internalHeight:this.#e.internalHeight,canvas:this.#e.canvas})}get canvas(){return this.#e.canvas}get scene(){return this.#e.scene}get pixelWidth(){return this.#e.pixelWidth}get pixelHeight(){return this.#e.pixelHeight}get hitMesh(){return this.#e.hitMesh}get hitSpheres(){return this.#e.hitSpheres}async mountReact(e){return this.#e.mountReact(e)}rayHitQuad(e,r,n){return this.#e.rayHitQuad(e,r,n)}get layer(){return this.#i.layer}get pose(){return this.#i.pose}get visible(){return this.#t}get placing(){return this.#r}get session(){return this.#s}get interacting(){return this.#t&&(this.#d||this.#h||this.#p||!!this.#o)}get dragging(){return this.#h}set dragging(e){this.#h=e}get panelDragging(){return this.#p}set panelDragging(e){this.#p=e,e||this.onDragEnd?.()}setPointer(e,r,n){this.#e.setPointer(e,r,n,!!this.#s)}clearPointer(){this.#e.clearPointer(!!this.#s)}initFlat(){this.#t=!0,this.#e.initFlat()}renderFlat(){this.#t&&this.#e.renderFlat()}async init(e,r,n,i,s=null){return this.#s=e,this.#e.patchCanvasForXR(),this.#e.linear=!!s,this.#i.init(e,r,n,i,s)}show(){this.#r=!0}recenter(){this.#n.reset(),this.#t&&this.show()}hide(){this.#e.clearPointer(!!this.#s),this.#h=!1,this.#a=null,this.#o=null,this.#p=!1,this.onDragEnd?.(),this.#t=this.#r=!1;for(let e of this.#e.hitSpheres)e.visible=!1;this.#i.stash()}applyPose(e,r,n,i,s,a,o){this.#i.applyPose(e,r,n,i,s,a,o);let l=this.#e.hitMesh;l.position.set(e,r,n),l.quaternion.set(i,s,a,o),l.updateMatrixWorld(!0)}updatePosition(e){if(!this.#r||!e)return;this.#r=!1,this.#t=!0;let{x:r,y:n,z:i,qx:s,qy:a,qz:o,qw:l}=this.#n.place(e);this.applyPose(r,n,i,s,a,o,l)}drawContent(e){!this.#t||this.#e.reactPending||(this.#e.renderScene(),this.alpha<1&&!this.#i.projected&&this.#e.clampAlpha(this.alpha),this.#i.upload(e))}renderEye(e,r,n,i,s,a){this.#i.renderEye(e,r,n,i,s,a,this.alpha,this.#t)}renderViews(e){this.#i.renderViews(e,this.alpha,this.#t)}handleInput(e,r,n){if(!this.#s)return!1;let i=!1,s=!1,a=null,o=null;for(let h of this.#e.hitSpheres)h.visible=!1;for(let[h,c]of[["left",e],["right",r]]){if(c?.menuPressed&&(i=!0),!c?.active||!this.#t||!c.rayTransform||c.held)continue;let p=h==="left"?0:1,u=this.#e.castRay(c,p);if(u){let d={hand:c,hit:u,side:h,trigger:!!c.triggerPressed};h==="left"?a=d:o=d}}let l=!!(a||o);if(this.#p){if(this.#i.pose&&n?.transform&&this.onDragTick){let h=this.onDragTick(e,r,n,this.#a,this.#i.pose);h?(this.applyPose(h.x,h.y,h.z,h.qx,h.qy,h.qz,h.qw),this.#n.remember(n,this.#i.pose)):(this.#p=!1,this.onDragEnd?.())}}else{let h=null;if(this.#o){let c=this.#o==="left"?a:o,p=this.#o==="left"?e:r,u=!!p?.triggerPressed;h=c||(u?{hand:p,hit:null,side:this.#o,trigger:u}:null),u||(this.#o=null)}if(!h){let c=this.#a;h=c==="left"?a||o:c==="right"?o||a:a||o}if(h){this.#a=h.side??this.#a;let c=this.#a==="left"?1:0;if(this.#e.hitSpheres[c].visible=!1,h.hit){let p=this.#e.ptrPressed;this.setPointer(h.hit.x,h.hit.y,h.trigger),h.trigger&&!p&&!this.#o&&(this.#o=this.#a)}else this.#e.pointer?this.setPointer(this.#e.pointer.x,this.#e.pointer.y,h.trigger):this.clearPointer();h.hand?.isTransientPointer&&(s=!0)}else this.clearPointer(),this.#a=null;this.#d=!!(a||o)}return i&&!this.#l&&(this.#t||this.#r?l||this.hide():this.show()),this.#l=i,s}dispose(){this.#t=!1,this.#s=null,this.#e.dispose(),this.#i.dispose()}};import{signal as ft}from"@preact/signals-core";import{Container as ue,Fullscreen as Q1,Svg as pa,Text as hi}from"@react-three/uikit";import{Fragment as nd,jsx as te,jsxs as gt}from"react/jsx-runtime";var fe=9684710,Ze=1122603,K1=2636615,da={backgroundColor:1849416},qt=680,yt=320,pi=26,ua=52,fi=14,Wt=26,di=40,ui=22,mt=16,ma=28,fa=42+ma+14,J1=(yt-fi*2)/Se.length,ed=.02,td=30,Xr=(...t)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${t.map(e=>`<path d="${e}" fill="#93c6e6"/>`).join("")}</svg>`),Ur={bounds:Xr("M3 3h18v18H3zm2 2v14h14V5zm7 2a2 2 0 1 0 0 4 2 2 0 1 0 0-4zm-3.5 10c0-2 1.6-4 3.5-4s3.5 2 3.5 4z"),rays:Xr("M0 11h24v2H0z","M17 6h2v12h-2z","M13.545 8.959 21.041 16.455 22.455 15.041 14.959 7.545z","M14.959 16.455 22.455 8.959 21.041 7.545 13.545 15.041z"),speed:Xr("M10 7.5v9l6-4.5z","M11 4.07V2.05c-2.01.2-3.84 1-5.32 2.21L7.1 5.69c1.11-.86 2.44-1.44 3.9-1.62zM5.69 7.1 4.26 5.68C3.05 7.16 2.25 8.99 2.05 11h2.02c.18-1.46.76-2.79 1.62-3.9zM4.07 13H2.05c.2 2.01 1 3.84 2.21 5.32l1.43-1.43c-.86-1.1-1.44-2.43-1.62-3.89zm1.61 6.74C7.16 20.95 9 21.75 11 21.95v-2.02c-1.46-.18-2.79-.76-3.9-1.62l-1.42 1.43zM22 12c0 5.16-3.92 9.42-8.95 9.95v-2.02C16.97 19.41 20 16.05 20 12s-3.03-7.41-6.95-7.93V2.05C18.08 2.58 22 6.84 22 12z"),close:Xr("M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z")},rd=[{key:"boundary",label:"SHOW BOUNDARIES",icon:Ur.bounds,toggle:"onBoundaryToggle"},{key:"rays",label:"SHOW POINTER RAYS",icon:Ur.rays,toggle:"onRaysToggle"}],mi=t=>t===1?"NORMAL":`${t.toFixed(2)}X`,qr=class{#e;#i=null;#t;#r;#n;#s;#o;#h;#a;onSpeedSelect=null;onBoundaryToggle=null;onRaysToggle=null;onClose=null;constructor(e,r={}){this.#t=rd.filter(n=>r[n.key]),this.#r=pi+ua*this.#t.length+fa,this.#e=new Ee(e,{pixelWidth:yt,pixelHeight:this.#r,worldWidth:yt/qt,worldHeight:this.#r/qt,react:!0,cursorFactory:n=>{let i=new n.Mesh(new n.CircleGeometry(5,32),new n.MeshBasicMaterial({color:fe,transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1}));return i.renderOrder=999,i}}),this.#e.alpha=.9,this.#n=new e.Quaternion().setFromAxisAngle(new e.Vector3(0,1,0),e.MathUtils.degToRad(-td)),this.#s=new e.Quaternion,this.#o=new e.Quaternion,this.#h=new e.Vector3,this.#a=new e.Vector3,this.#l().catch(n=>{})}get quad(){return this.#e}placeBeside(e){let r=e.pose;if(!r)return;let{position:n,orientation:i}=r,s=this.#s.set(i.x,i.y,i.z,i.w),a=this.#o.copy(s).multiply(this.#n),o=this.#h.set(e.pixelWidth/qt/2+ed,(e.pixelHeight-this.#r)/qt/2,0).applyQuaternion(s),l=this.#a.set(yt/qt/2,0,0).applyQuaternion(a).add(o);this.#e.applyPose(n.x+l.x,n.y+l.y,n.z+l.z,a.x,a.y,a.z,a.w)}update(e){let r=this.#i;r&&(this.#t.forEach((n,i)=>{let s=!!e[n.key];r.switches[i].knobL.value=s?di-mt-3:3,r.switches[i].trackC.value=s?fe:K1,r.switches[i].knobC.value=s?Ze:fe}),r.speedD.value=e.slowMo?"flex":"none",Se.forEach((n,i)=>{let s=n===e.speed;r.speeds[i].onD.value=s?"flex":"none",r.speeds[i].c.value=s?Ze:fe}))}dispose(){this.#e.dispose()}async#l(){let e=this.#i={switches:this.#t.map(()=>({knobL:ft(di-mt-3),trackC:ft(fe),knobC:ft(Ze)})),speedD:ft("flex"),speeds:Se.map(s=>({onD:ft(s===1?"flex":"none"),c:ft(s===1?Ze:fe)}))},r=()=>te(ue,{positionType:"absolute",positionLeft:0,positionTop:0,width:yt,height:.5,backgroundColor:fe,backgroundOpacity:.3,pointerEvents:"none"}),n=({icon:s,children:a})=>gt(nd,{children:[te(pa,{src:s,width:20,height:20,pointerEvents:"none"}),te(hi,{fontSize:12,fontWeight:"bold",color:fe,flexGrow:1,marginLeft:12,pointerEvents:"none",children:a})]}),i=gt(Q1,{flexDirection:"column",children:[gt(ue,{flexDirection:"column",backgroundColor:Ze,children:[te(ue,{height:pi,flexShrink:0,paddingLeft:12,alignItems:"center",backgroundColor:fe,backgroundOpacity:.85,children:te(hi,{fontSize:11,fontWeight:"bold",color:Ze,children:"SETTINGS"})}),this.#t.map((s,a)=>gt(ue,{height:ua,flexShrink:0,paddingX:fi,flexDirection:"row",alignItems:"center",hover:da,onClick:()=>this[s.toggle]?.(),children:[a>0&&te(r,{}),te(n,{icon:s.icon,children:s.label}),te(ue,{width:di,height:ui,borderRadius:ui/2,backgroundColor:e.switches[a].trackC,pointerEvents:"none",children:te(ue,{positionType:"absolute",positionLeft:e.switches[a].knobL,positionTop:(ui-mt)/2,width:mt,height:mt,borderRadius:mt/2,backgroundColor:e.switches[a].knobC})})]},s.key)),gt(ue,{height:fa,flexShrink:0,paddingX:fi,paddingTop:12,flexDirection:"column",gap:10,display:e.speedD,children:[this.#t.length>0&&te(r,{}),te(ue,{height:20,flexDirection:"row",alignItems:"center",children:te(n,{icon:Ur.speed,children:"PLAYBACK SPEED"})}),te(ue,{height:ma,flexDirection:"row",borderWidth:1,borderColor:fe,borderOpacity:.6,children:Se.map((s,a)=>gt(ue,{width:J1,height:"100%",alignItems:"center",justifyContent:"center",hover:da,onClick:()=>this.onSpeedSelect?.(s),children:[te(ue,{positionType:"absolute",positionLeft:0,positionTop:0,width:"100%",height:"100%",backgroundColor:fe,backgroundOpacity:.85,display:e.speeds[a].onD,pointerEvents:"none"}),a>0&&te(ue,{positionType:"absolute",positionLeft:0,positionTop:0,width:.5,height:"100%",backgroundColor:fe,backgroundOpacity:.3,pointerEvents:"none"}),te(hi,{fontSize:11,fontWeight:"bold",color:e.speeds[a].c,pointerEvents:"none",children:mi(s)})]},s))})]})]}),te(ue,{positionType:"absolute",positionLeft:yt-Wt-4,positionTop:(pi-Wt)/2,width:Wt,height:Wt,borderRadius:Wt/2,backgroundColor:Ze,backgroundOpacity:.8,borderWidth:1,borderColor:fe,borderOpacity:.3,hover:{borderOpacity:.7},alignItems:"center",justifyContent:"center",zIndexOffset:10,onClick:()=>this.onClose?.(),children:te(pa,{src:Ur.close,width:12,height:12,pointerEvents:"none"})})]});await this.#e.mountReact(i)}};import{Fragment as Oa,jsx as E,jsxs as ie}from"react/jsx-runtime";var gi=(t,e,r)=>Math.min(Math.max(t,e),r),od=t=>t<=0?0:t>=1?1:t,je=9684710,Zr=1122603,ad=661021,ld=2636615,cd=4086636,hd=1849416;function $r(t,e){if(typeof t=="number"&&Number.isFinite(t)){let r=t&16777215;return{num:r,hex:`#${r.toString(16).padStart(6,"0")}`}}if(typeof t=="string"){let r=t.trim().replace(/^#/,"");if(r.length===3&&(r=r[0]+r[0]+r[1]+r[1]+r[2]+r[2]),/^[0-9a-fA-F]{6}$/.test(r))return{num:Number.parseInt(r,16),hex:`#${r.toLowerCase()}`}}return $r(e,0)}function Wr(t,e,r){let n=t>>16&255,i=t>>8&255,s=t&255,a=e>>16&255,o=e>>8&255,l=e&255;return Math.round(n+(a-n)*r)<<16|Math.round(i+(o-i)*r)<<8|Math.round(s+(l-s)*r)}function pd({backgroundColor:t=Zr,borderColor:e=je,tint:r=je}={}){let n=$r(t,Zr),i=$r(e,je),s=$r(r,je),a=n.num===Zr&&s.num===je,o=(.299*(n.num>>16&255)+.587*(n.num>>8&255)+.114*(n.num&255))/255,l=a?ad:Wr(n.num,0,o<.5?.38:.08),h=a?hd:Wr(n.num,s.num,.14),c=a?ld:Wr(n.num,s.num,.2),p=a?cd:Wr(n.num,s.num,.35);return{bg:n.num,bgHex:n.hex,border:i.num,tint:s.num,tintHex:s.hex,pnl:l,pnlHex:`#${l.toString(16).padStart(6,"0")}`,hovBg:{backgroundColor:h},slate:c,preview:p}}var W=680,vi=248,be=34,ke=48,Yt=be+ke,Ia=ke,Ht=26,dd=vi+Ia,ga=32,se=88,Le=60,ud=vi-Le,De=(W-se)/7,Ce=Math.round(W/3),Na=12,K=34,me=se+Na,vt=W-se-Na*2,fd=Yt+50,bi=vt-K,Be=24,Hr=18,Fa=me+Be,za=bi-Be*2,ya={phase:"off",start:0,end:1,gap:0},xt=48,xa=t=>{let e=t?xt:0;return{strip:t,mainY:Yt+e,trkY:fd+e,btnY:ud+e,bodyH:vi+e,panelH:dd+e}},$e=24,jr=W/7,yi="-",va=18,ba=4,_a=3,wa=.85,Ma=20,Sa=20,Ta=12,Pa=.55,md=t=>Math.min(1,t/jr),Yr=(t,e,r)=>Math.max(r,Math.round(t*e)),Zt=(t,e)=>e?Fa+za*t:me+bi*t,xi=(t,e)=>od((t-(e?Fa:me))/(e?za:bi)),Ea=t=>Zt(t,!0)-Be,Ca=t=>Zt(t,!0)+K,Q=(t,e)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${t}" fill="${e}"/></svg>`),gd=(t,e)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${vt*2}" height="${K*2}" viewBox="0 0 ${vt} ${K}"><defs><pattern id="h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.5" height="6" fill="${t}" fill-opacity="0.2"/></pattern></defs><rect width="100%" height="100%" fill="${e}"/><rect width="100%" height="100%" fill="url(#h)"/></svg>`),Ra="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z",La="M8.76 21.6 7.221 20.1177 8.949 18.4235H8.76c-2.106 0-3.8925-.7191-5.3595-2.1573C1.9335 14.8279 1.2 13.0765 1.2 11.0118s.7335-3.81621 2.2005-5.25444C4.8675 4.31912 6.654 3.60001 8.76 3.60001h6.48c2.106 0 3.8925.71911 5.3595 2.15735C22.0665 7.19559 22.8 8.94707 22.8 11.0118s-.7335 3.8161-2.2005 5.2544c-1.467 1.4382-3.2535 2.1573-5.3595 2.1573v-2.1176c1.494 0 2.7675-.5162 3.8205-1.5485 1.053-1.0324 1.5795-2.2809 1.5795-3.7456s-.5265-2.71326-1.5795-3.74562c-1.053-1.03235-2.3265-1.54853-3.8205-1.54853H8.76c-1.494 0-2.7675.51618-3.8205 1.54853C3.8865 8.29854 3.36 9.54707 3.36 11.0118s.5265 2.722 1.5795 3.772c1.053 1.05 2.3265 1.628 3.8205 1.7339h.432l-1.944-1.9059 1.512-1.4824 4.32 4.2353L8.76 21.6Z",yd=(t,e)=>({play:Q("M8 5v14l11-7z",t),pause:Q("M6 4h4v16H6zm8 0h4v16h-4z",t),spin:Q("M12 2a10 10 0 1 1-10 10h3a7 7 0 1 0 7-7z",t),bulb:Q("M9 21c0 .5.4 1 1 1h4c.6 0 1-.5 1-1v-1H9zm3-19C8.1 2 5 5.1 5 9c0 2.4 1.2 4.5 3 5.7V17c0 .5.4 1 1 1h6c.6 0 1-.5 1-1v-2.3c1.8-1.3 3-3.4 3-5.7 0-3.9-3.1-7-7-7z",t),mute:Q("M7 9v6h4l5 5V4l-5 5H7z",t),vol:Q("M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.8-1-3.3-2.5-4v8c1.5-.7 2.5-2.2 2.5-4zM14 3.2v2.1c2.9.9 5 3.5 5 6.7s-2.1 5.8-5 6.7v2.1c4-.9 7-4.5 7-8.8s-3-7.9-7-8.8z",t),loop:Q(La,t),loopOn:Q(La,e),settings:Q(Ra,t),settingsOn:Q(Ra,e),reset:Q("M12 5V1L7 6l5 5V7c3.3 0 6 2.7 6 6s-2.7 6-6 6-6-2.7-6-6H4c0 4.4 3.6 8 8 8s8-3.6 8-8-3.6-8-8-8z",t),exit:Q("M17 7l-1.4 1.4L18.2 11H8v2h10.2l-2.6 2.6L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z",t),grip:Q("M15.5 15.4V8.6L18.9 12l-3.4 3.4zM8.5 8.6v6.8L5.1 12l3.4-3.4z",t),close:Q("M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z",t),scale:Q("M21 11V3h-8l3.29 3.29-10 10L3 13v8h8l-3.29-3.29 10-10z",t),lock:Q("M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z",t),unlk:Q("M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10z",t),fork:Q("M14 4l2.29 2.29-2.88 2.88 1.42 1.42 2.88-2.88L20 10V4h-6zm-4 0H4v6l2.29-2.29 4.71 4.7V20h2v-8.41l-5.29-5.3L10 4z",t),arrL:Q("M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20v-2z",t),arrR:Q("M12 4l-1.4 1.4L16.2 11H4v2h12.2l-5.6 5.6L12 20l8-8z",t)}),ka=.9,xd=-.55,Aa=.866,bt=class{_quad;_sig=null;#e;#i=null;#t=ya;#r=null;#n=null;#s;#o;#h;#a;#l=new Array($e).fill(null);onPlayPause=null;onSeek=null;onPresetCycle=null;onExit=null;onClose=null;onSceneNav=null;onSceneSelect=null;onSceneAction=null;onMuteToggle=null;onScaleLockToggle=null;onLockToggle=null;onReset=null;onAbLoopToggle=null;onAbLoopSet=null;onSettingsToggle=null;constructor(e,{strip:r=!1,backgroundColor:n=Zr,borderColor:i=je,tint:s=je}={}){let a=pd({backgroundColor:n,borderColor:i,tint:s});this.#a=a;let{panelH:o}=xa(r);this._quad=new Ee(e,{react:!0,pixelWidth:W,pixelHeight:o,worldWidth:1,worldHeight:o/W,quadZ:ka,quadY:xd,cursorFactory:l=>{let h=new l.Mesh(new l.CircleGeometry(5,32),new l.MeshBasicMaterial({color:a.tint,transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1}));return h.renderOrder=999,h}}),this.#e=e,this.#h=xa(r),this.#s=new e.Vector3,this.#o=new e.Quaternion,this._quad.alpha=.9,this._quad.onDragTick=(l,h,c,p,u)=>this.#d(l,h,c,p,u),this._quad.onDragEnd=()=>{this.#i=null,this._quad.alpha=.9},this.#m().catch(l=>{})}get quad(){return this._quad}render(e){let r=this._sig;if(!this._quad.visible||!r)return;let n=r.loadingD.value==="flex",i=n?20:r.spinFast.value?14:6;(r.spinD.value==="flex"||n)&&(r.spinR.value-=e*i)}_createBaseSignals(){return{loadingD:L("none"),contentD:L("flex"),playD:L("flex"),pauseD:L("none"),spinD:L("none"),spinR:L(0),spinFast:L(!1)}}_updatePlayback(e,{loading:r,playing:n,spinning:i,buffering:s,progress:a}){e.loadingD.value=r?"flex":"none",e.contentD.value=r?"none":"flex",e.playD.value=!i&&!n?"flex":"none",e.pauseD.value=!i&&n?"flex":"none",e.spinD.value=i?"flex":"none",e.spinFast.value=i&&!s,this._quad.dragging||this._setProgress(a)}_seekFromEvent(e){this._seekTo(e.point.x+this._quad.pixelWidth/2)}#d(e,r,n,i,s){let a=this.#e,o=this.#i,l=o?.side??i??"right",h=l==="left"?e:r;if(!h?.triggerPressed)return this.#i=null,null;let c=h.rayTransform?.orientation;if(!c){let w=s.position,S=s.orientation;return{x:w.x,y:w.y,z:w.z,qx:S.x,qy:S.y,qz:S.z,qw:S.w}}let p=this.#s.set(0,0,-1).applyQuaternion(this.#o.set(c.x,c.y,c.z,c.w));if(!o){let w=n.transform.position,S=new a.Vector3(w.x,w.y,w.z),M=s.position,k=new a.Vector3(M.x,M.y,M.z).sub(S);this.#i={side:l,R:k.length()||ka,oQ:new a.Quaternion().setFromUnitVectors(p.clone(),k.normalize()),eye:S};let N=s.orientation;return{x:M.x,y:M.y,z:M.z,qx:N.x,qy:N.y,qz:N.z,qw:N.w}}if(p.applyQuaternion(o.oQ),Math.abs(p.y)>Aa){p.y=Math.sign(p.y)*Aa;let w=Math.sqrt(p.x*p.x+p.z*p.z)||1e-6,S=Math.sqrt(1-p.y*p.y)/w;p.x*=S,p.z*=S}let u=o.eye,d=o.R,g=u.x+p.x*d,m=u.y+p.y*d,f=u.z+p.z*d,{qx:y,qy:_,qz:b,qw:x}=Vr(p.x,p.y,p.z);return{x:g,y:m,z:f,qx:y,qy:_,qz:b,qw:x}}update({loading:e=!1,playing:r=!1,spinning:n=!1,buffering:i=!1,progress:s=0,timeText:a="0:00 / 0:00",presetName:o=null,muted:l=!1,locked:h=!1,scaleLocked:c=!0,abLoop:p=ya,speed:u=1,settingsOpen:d=!1,sceneText:g=null,sceneLabel:m=null,bannerText:f=null,scenario:y=null}){let _=this._sig;if(!_)return;p.phase!=="active"&&(this.#n=null),p.phase!=="setB"&&(this.#r=null);let b=this.#n;if(this.#t=b?{...p,start:b.start,end:b.end}:p,this._updatePlayback(_,{loading:e,playing:r,spinning:n,buffering:i,progress:s}),this.#u(_),_.playTextD.value=n?"none":"flex",_.playLbl.value=r?"PAUSE":"PLAY",_.timeT.value=a,o!=null&&(_.presetT.value=o),_.icA.value=l?"none":"flex",_.icB.value=l?"flex":"none",_.muteLbl.value=l?"UNMUTE":"MUTE",_.sclLkLbl.value=c?"UNLOCK SCALE":"LOCK SCALE",_.lockA.value=h?"none":"flex",_.lockB.value=h?"flex":"none",_.lockLbl.value=h?"UNLOCK SCENE":"LOCK SCENE",_.spdTagD.value=u===1?"none":"flex",_.spdTagT.value=mi(u),_.settingsOnD.value=d?"flex":"none",_.settingsOffD.value=d?"none":"flex",_.settingsTxtC.value=d?this.#a.bg:this.#a.tint,m!=null){let x=String(m);_.sceneSub.value=x.length>ga?`${x.slice(0,ga-2)}...`:x}f!=null&&(_.bannerT.value=f),this.#p(y,g,e?0:s)}#p(e,r,n){let i=this._sig,s=e?.chips??[],a=s.filter(d=>!d.isFork);if(a.length){let d=Math.max(1,a.findIndex(g=>g.isActive)+1);i.sceneT.value=`${d}/${a.length}`}else r!=null&&(i.sceneT.value=r);if(!i.slots)return;let o=Math.max(0,s.findIndex(d=>d.isActive)),l=Math.min(s.length,$e),h=l?W/l:jr,c=s.length<=$e?0:Math.min(Math.max(0,o-($e>>1)),s.length-$e),p=md(h),u=Yr(va,p,10);for(let d=0;d<$e;d++){let g=s[c+d]??null,m=i.slots[d],f=!!g&&(g.order!==void 0||g.forkFrom!==void 0);m.d.value=d<l?"flex":"none",m.sepD.value=d>0&&d<l?"flex":"none",m.x.value=d*h,m.w.value=h,m.lbl.value=g?.isFork?yi:g?.label??yi,m.lblD.value=g?.isFork?"none":"flex",m.lblFs.value=Yr(Ma,p,10),m.icD.value=g?.isFork?"flex":"none",m.icS.value=Yr(Sa,p,10),m.badge.value=g?.branchNumber?String(g.branchNumber):"",m.badgeD.value=g?.branchNumber?"flex":"none",m.badgeS.value=u,m.badgeFs.value=Yr(Ta,p,8),m.badgeX.value=(d+1)*h-u-ba;let y=!g?.isFork&&!!g?.isActive;m.progD.value=y?"flex":"none",m.progW.value=y?h*n:0,m.lblOpa.value=f&&!g?.isActive?Pa:1,m.lblFw.value=g?.isActive?"bold":"normal",m.opa.value=f?1:.35,this.#l[d]=g}}#f(){let{phase:e,start:r,end:n,gap:i}=this.#t,s=this.#r==null?null:gi(this.#r,r+i,1);return{a:e==="off"?null:r,b:e==="active"?n:s}}#u(e){let{phase:r,start:n}=this.#t,i=r!=="off",{b:s}=this.#f(),a=Ea(n),o=Ca(s??1);e.abOnD.value=i?"flex":"none",e.abOffD.value=i?"none":"flex",e.abTxtC.value=i?this.#a.bg:this.#a.tint,e.abLbl.value=r==="setB"?"A/B LOOP (2/2)":"A/B LOOP",e.abAL.value=a,e.abBL.value=o,e.abBD.value=s==null?"none":"flex",e.abMarkerPE.value=r==="active"?"auto":"none",e.abPreW.value=a-me,e.abHoverD.value=this.#r==null?"none":"flex",e.abHoverL.value=a+Be,e.abHoverW.value=Math.max(0,o-a-Be)}#c(e){let{a:r,b:n}=this.#f(),i=e+(K-Hr)/2,s=a=>i<a+Be&&a<i+Hr;return r!=null&&s(Ea(r))||n!=null&&s(Ca(n))}_seekTo(e){let{phase:r,start:n,end:i}=this.#t,s=gi(xi(e-K/2,r!=="off"),n,i);this._setProgress(s),this.onSeek?.(s)}_setProgress(e){let r=this._sig;if(!r)return;let{phase:n,start:i,end:s}=this.#t,a=n!=="off",o=Zt(gi(e,i,s),a),l=Zt(i,a);r.thumbL.value=o,r.fillL.value=l,r.fillW.value=Math.max(0,o+K-l),r.thumbIconD.value=this.#c(o)?"none":"flex"}async#m(){let{strip:e,mainY:r,trkY:n,btnY:i,bodyH:s,panelH:a}=this.#h,o=this.#a,l=yd(o.tintHex,o.bgHex),h=gd(o.tintHex,o.pnlHex),c=this._sig={...this._createBaseSignals(),playTextD:L("flex"),playLbl:L("PAUSE"),fillL:L(me),fillW:L(K),thumbL:L(me),thumbS:L(1),thumbIconD:L("flex"),timeT:L("0:00 / 0:00"),sceneT:L("1/5"),sceneSub:L("SCENE"),icA:L("flex"),icB:L("none"),muteLbl:L("MUTE"),sclLkLbl:L("LOCK SCALE"),lockA:L("flex"),lockB:L("none"),lockLbl:L("LOCK SCENE"),abLbl:L("A/B LOOP"),abOnD:L("none"),abOffD:L("flex"),abTxtC:L(o.tint),abAL:L(me),abBD:L("none"),abBL:L(me),abMarkerPE:L("none"),abPreW:L(0),abHoverD:L("none"),abHoverL:L(me),abHoverW:L(0),presetT:L("OFF"),bannerT:L(""),spdTagD:L("none"),spdTagT:L(""),settingsOnD:L("none"),settingsOffD:L("flex"),settingsTxtC:L(o.tint),...e&&{slots:Array.from({length:$e},(v,T)=>({d:L("none"),sepD:L("none"),x:L(T*jr),w:L(jr),lbl:L(yi),lblD:L("flex"),lblFs:L(Ma),lblFw:L("normal"),lblOpa:L(Pa),icD:L("none"),icS:L(Sa),badge:L(""),badgeD:L("none"),badgeS:L(va),badgeFs:L(Ta),badgeX:L(0),progD:L("none"),progW:L(0),opa:L(.35)}))}},p=({x:v,y:T,w:I,h:U,z:H=0})=>E(B,{positionType:"absolute",positionLeft:v,positionTop:T,width:I,height:U,backgroundColor:o.border,backgroundOpacity:.3,zIndexOffset:H,pointerEvents:"none"}),u=({slot:v,index:T})=>ie(Oa,{children:[E(B,{positionType:"absolute",positionLeft:v.x,positionTop:0,width:v.w,height:xt,backgroundColor:o.bg,hover:o.hovBg,display:v.d,onClick:()=>{let I=this.#l[T];I?.forkFrom!==void 0?this.onSceneAction?.(I.forkFrom):I?.order!==void 0&&this.onSceneSelect?.(I.order)}}),ie(B,{positionType:"absolute",positionLeft:v.x,positionTop:0,width:v.w,height:xt,alignItems:"center",justifyContent:"center",gap:4,pointerEvents:"none",display:v.d,opacity:v.opa,zIndexOffset:2,children:[E(re,{fontSize:v.lblFs,fontWeight:v.lblFw,color:o.tint,opacity:v.lblOpa,display:v.lblD,children:v.lbl}),E(j,{src:l.fork,width:v.icS,height:v.icS,display:v.icD,transformRotateZ:-90})]}),E(B,{positionType:"absolute",positionLeft:v.badgeX,positionTop:ba,width:v.badgeS,height:v.badgeS,borderRadius:3,backgroundColor:o.tint,backgroundOpacity:wa,alignItems:"center",justifyContent:"center",display:v.badgeD,zIndexOffset:2,pointerEvents:"none",children:E(re,{fontSize:v.badgeFs,fontWeight:"bold",color:o.bg,zIndexOffset:3,children:v.badge})}),E(B,{positionType:"absolute",positionLeft:v.x,positionTop:xt-_a,width:v.progW,height:_a,backgroundColor:o.tint,backgroundOpacity:wa,display:v.progD,zIndexOffset:2,pointerEvents:"none"}),E(B,{positionType:"absolute",positionLeft:v.x,positionTop:0,width:.5,height:xt,backgroundColor:o.border,backgroundOpacity:.3,display:v.sepD,zIndexOffset:3,pointerEvents:"none"})]}),d=({idx:v,left:T=se+v*De,width:I=De,onClick:U,active:H=null,children:q})=>ie(B,{positionType:"absolute",positionLeft:T,positionTop:i,width:I,height:Le,backgroundColor:o.bg,hover:o.hovBg,onClick:U,children:[H&&E(B,{positionType:"absolute",positionLeft:0,positionTop:0,width:I,height:Le,backgroundColor:o.tint,display:H,pointerEvents:"none"}),E(B,{width:"100%",height:"100%",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:4,pointerEvents:"none",children:q})]}),g=this._quad,m=v=>v.point.x+g.pixelWidth/2,f=v=>xi(m(v)-Be/2-K,!0),y=()=>{c.thumbS.value=1.08},_=()=>{this.#r=null,g.dragging||(c.thumbS.value=1)},b=v=>{if(this.#t.phase==="setB"){this.#r=null,this.onAbLoopSet?.(this.#t.start,f(v));return}v.target.setPointerCapture(v.pointerId),g.dragging=!0,this._seekFromEvent(v)},x=v=>{this.#t.phase==="setB"?this.#r=f(v):g.dragging&&this._seekFromEvent(v)},w=()=>{g.dragging=!1,c.thumbS.value=1},S=v=>T=>{T.target.setPointerCapture(T.pointerId);let{start:I,end:U}=this.#t,H=m(T)-Zt(v==="a"?I:U,!0);this.#n={marker:v,grab:H,start:I,end:U}},M=v=>{let T=this.#n;if(!T)return;let I=xi(m(v)-T.grab,!0),U=this.#t.gap;T.marker==="a"?T.start=Math.min(I,T.end-U):T.end=Math.max(I,T.start+U)},k=()=>{let v=this.#n;v&&(this.#n=null,this.onAbLoopSet?.(v.start,v.end))},N=({label:v,left:T,display:I,onPointerDown:U})=>E(B,{positionType:"absolute",positionLeft:T,positionTop:n,width:Be,height:K,backgroundColor:o.bg,borderWidth:1,borderColor:o.border,hover:o.hovBg,alignItems:"center",justifyContent:"center",display:I,pointerEvents:c.abMarkerPE,zIndex:1,zIndexOffset:8,onPointerDown:U,onPointerMove:M,onPointerUp:k,children:E(re,{fontSize:13,fontWeight:"bold",color:o.tint,pointerEvents:"none",children:v})}),z=v=>{v.target.setPointerCapture(v.pointerId),g.panelDragging=!0,g.alpha=.3},O=()=>{g.panelDragging=!1},C=ie(id,{backgroundColor:o.bg,children:[ie(B,{positionType:"absolute",positionLeft:0,positionTop:0,width:W,height:a,display:c.contentD,children:[E(B,{positionType:"absolute",positionLeft:0,positionTop:0,width:W,height:be,backgroundColor:o.tint,backgroundOpacity:.85}),E(B,{positionType:"absolute",positionLeft:0,positionTop:0,width:W,height:be,alignItems:"center",justifyContent:"center",children:E(re,{fontSize:13,fontWeight:"bold",color:o.bg,children:c.bannerT})}),E(B,{positionType:"absolute",positionLeft:0,positionTop:be,width:Ce,height:ke,backgroundColor:o.bg,hover:o.hovBg,onClick:()=>this.onSceneNav?.(-1)}),E(B,{positionType:"absolute",positionLeft:0,positionTop:be,width:Ce,height:ke,alignItems:"center",justifyContent:"center",pointerEvents:"none",children:E(j,{src:l.arrL,width:28,height:28})}),E(p,{x:Ce,y:be,w:.5,h:ke}),ie(B,{positionType:"absolute",positionLeft:Ce,positionTop:be,width:W-Ce*2,height:ke,flexDirection:"column",alignItems:"center",justifyContent:"center",gap:2,overflow:"hidden",children:[E(re,{fontSize:22,color:o.tint,children:c.sceneT}),E(re,{fontSize:10,color:o.tint,opacity:.45,children:c.sceneSub})]}),E(p,{x:W-Ce,y:be,w:.5,h:ke}),E(B,{positionType:"absolute",positionLeft:W-Ce,positionTop:be,width:Ce,height:ke,backgroundColor:o.bg,hover:o.hovBg,onClick:()=>this.onSceneNav?.(1)}),E(B,{positionType:"absolute",positionLeft:W-Ce,positionTop:be,width:Ce,height:ke,alignItems:"center",justifyContent:"center",pointerEvents:"none",children:E(j,{src:l.arrR,width:28,height:28})}),E(p,{x:0,y:Yt,w:W,h:.5}),e&&ie(Oa,{children:[E(B,{positionType:"absolute",positionLeft:0,positionTop:Yt,width:W,height:xt,children:c.slots.map((v,T)=>E(u,{slot:v,index:T},T))}),E(p,{x:0,y:Yt,w:W,h:.5,z:10}),E(p,{x:0,y:r,w:W,h:.5,z:10})]}),E(B,{positionType:"absolute",positionLeft:0,positionTop:r,width:se,height:i-r,backgroundColor:o.bg,hover:o.hovBg,onClick:()=>this.onPlayPause?.()}),ie(B,{positionType:"absolute",positionLeft:0,positionTop:r,width:se,height:i-r,flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,pointerEvents:"none",children:[E(j,{display:c.playD,src:l.play,width:20,height:24,marginLeft:2}),E(j,{display:c.pauseD,src:l.pause,width:20,height:24}),E(j,{display:c.spinD,src:l.spin,width:28,height:28,transformRotateZ:c.spinR}),E(re,{fontSize:13,fontWeight:"bold",color:o.tint,display:c.playTextD,children:c.playLbl})]}),E(p,{x:se,y:r,w:.5,h:s-r}),ie(B,{positionType:"absolute",positionLeft:se+16,positionTop:r+14,width:240,height:20,flexDirection:"row",alignItems:"center",gap:10,children:[E(re,{fontSize:14,color:o.tint,children:c.timeT}),E(B,{height:18,paddingX:6,alignItems:"center",borderWidth:1,borderColor:o.border,borderOpacity:.6,display:c.spdTagD,children:E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:c.spdTagT})})]}),E(B,{positionType:"absolute",positionLeft:me,positionTop:n,width:vt,height:K,backgroundColor:o.pnl,onPointerEnter:y,onPointerLeave:_,onPointerDown:b,onPointerMove:x,onPointerUp:w}),E(sd,{src:h,positionType:"absolute",positionLeft:me,positionTop:n,width:vt,height:K,objectFit:"fill",keepAspectRatio:!1,zIndexOffset:1,pointerEvents:"none"}),E(B,{positionType:"absolute",positionLeft:c.abHoverL,positionTop:n,width:c.abHoverW,height:K,backgroundColor:o.preview,display:c.abHoverD,zIndex:1,zIndexOffset:2,pointerEvents:"none"}),E(B,{positionType:"absolute",positionLeft:me,positionTop:n,width:c.abPreW,height:K,backgroundColor:o.slate,display:c.abOnD,zIndex:1,zIndexOffset:3,pointerEvents:"none"}),E(B,{positionType:"absolute",positionLeft:c.fillL,positionTop:n,width:c.fillW,height:K,backgroundColor:o.tint,backgroundOpacity:.85,zIndex:1,zIndexOffset:4,pointerEvents:"none"}),E(B,{positionType:"absolute",positionLeft:me,positionTop:n,width:vt,height:K,borderWidth:1,borderColor:o.border,borderOpacity:.6,zIndex:1,zIndexOffset:5,pointerEvents:"none"}),E(B,{positionType:"absolute",positionLeft:c.thumbL,positionTop:n,width:K,height:K,backgroundColor:o.bg,borderWidth:1,borderColor:o.border,zIndex:1,zIndexOffset:6,transformScaleX:c.thumbS,transformScaleY:c.thumbS,pointerEvents:"none"}),E(B,{positionType:"absolute",positionLeft:c.thumbL,positionTop:n,width:K,height:K,alignItems:"center",justifyContent:"center",zIndex:1,zIndexOffset:7,transformScaleX:c.thumbS,transformScaleY:c.thumbS,pointerEvents:"none",children:E(j,{display:c.thumbIconD,src:l.grip,width:Hr,height:Hr})}),E(N,{label:"A",left:c.abAL,display:c.abOnD,onPointerDown:S("a")}),E(N,{label:"B",left:c.abBL,display:c.abBD,onPointerDown:S("b")}),E(p,{x:0,y:i,w:W,h:.5}),ie(d,{left:0,width:se,active:c.settingsOnD,onClick:()=>this.onSettingsToggle?.(),children:[E(j,{display:c.settingsOffD,src:l.settings,width:20,height:20}),E(j,{display:c.settingsOnD,src:l.settingsOn,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:c.settingsTxtC,children:"SETTINGS"})]}),ie(d,{idx:0,onClick:()=>this.onPresetCycle?.(),children:[E(j,{src:l.bulb,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:c.presetT})]}),E(p,{x:se+De,y:i,w:.5,h:Le}),ie(d,{idx:1,onClick:()=>this.onMuteToggle?.(),children:[E(j,{display:c.icA,src:l.mute,width:20,height:20}),E(j,{display:c.icB,src:l.vol,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:c.muteLbl})]}),E(p,{x:se+De*2,y:i,w:.5,h:Le}),ie(d,{idx:2,onClick:()=>this.onScaleLockToggle?.(),children:[E(j,{src:l.scale,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:c.sclLkLbl})]}),E(p,{x:se+De*3,y:i,w:.5,h:Le}),ie(d,{idx:3,active:c.abOnD,onClick:()=>this.onAbLoopToggle?.(),children:[E(j,{display:c.abOffD,src:l.loop,width:20,height:20}),E(j,{display:c.abOnD,src:l.loopOn,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:c.abTxtC,children:c.abLbl})]}),E(p,{x:se+De*4,y:i,w:.5,h:Le}),ie(d,{idx:4,onClick:()=>this.onLockToggle?.(),children:[E(j,{display:c.lockA,src:l.unlk,width:20,height:20}),E(j,{display:c.lockB,src:l.lock,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:c.lockLbl})]}),E(p,{x:se+De*5,y:i,w:.5,h:Le}),ie(d,{idx:5,onClick:()=>this.onReset?.(),children:[E(j,{src:l.reset,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:"RESET SCENE"})]}),E(p,{x:se+De*6,y:i,w:.5,h:Le}),ie(d,{idx:6,onClick:()=>this.onExit?.(),children:[E(j,{src:l.exit,width:20,height:20}),E(re,{fontSize:10,fontWeight:"bold",color:o.tint,children:"EXIT"})]}),E(p,{x:0,y:s,w:W,h:.5}),E(B,{positionType:"absolute",positionLeft:0,positionTop:s+1,width:W,height:Ia-1,backgroundColor:o.bg,hover:o.hovBg,alignItems:"center",justifyContent:"center",onPointerDown:z,onPointerUp:O,children:E(re,{fontSize:12,color:o.tint,opacity:.45,pointerEvents:"none",children:"DRAG TO MOVE THE MENU"})}),E(B,{positionType:"absolute",positionLeft:W-Ht-4,positionTop:(be-Ht)/2,width:Ht,height:Ht,borderRadius:Ht/2,backgroundColor:o.bg,backgroundOpacity:.8,borderWidth:1,borderColor:o.border,borderOpacity:.3,hover:{borderOpacity:.7},alignItems:"center",justifyContent:"center",zIndexOffset:10,onClick:()=>this.onClose?.(),children:E(j,{src:l.close,width:12,height:12,pointerEvents:"none"})}),E(B,{positionType:"absolute",positionLeft:0,positionTop:0,width:W,height:.5,backgroundColor:o.border,backgroundOpacity:.3,zIndexOffset:10}),E(B,{positionType:"absolute",positionLeft:0,positionTop:a-.5,width:W,height:.5,backgroundColor:o.border,backgroundOpacity:.3,zIndexOffset:10}),E(B,{positionType:"absolute",positionLeft:0,positionTop:0,width:.5,height:a,backgroundColor:o.border,backgroundOpacity:.3,zIndexOffset:10}),E(B,{positionType:"absolute",positionLeft:W-.5,positionTop:0,width:.5,height:a,backgroundColor:o.border,backgroundOpacity:.3,zIndexOffset:10})]}),E(B,{positionType:"absolute",positionLeft:0,positionTop:0,width:W,height:a,backgroundColor:o.bg,backgroundOpacity:1,display:c.loadingD,alignItems:"center",justifyContent:"center",children:E(j,{src:l.spin,width:64,height:64,transformRotateZ:c.spinR,pointerEvents:"none"})})]});await g.mountReact(C)}};import{computed as Da,signal as _e}from"@preact/signals-core";import{Container as Ae,Fullscreen as vd,Svg as bd,Text as Qr}from"@react-three/uikit";import{Fragment as Pd,jsx as J,jsxs as wi}from"react/jsx-runtime";var Ge=9684710,Kr=1122603,jt=4,oe=680,Ve=72,wt=56,Ba=Ve+wt*jt,_t=24,_i=80,$t=26,_d=3,wd=40,Md=48,Ga=.85,Sd={backgroundColor:1849416},Va=.8,Mi=.9,Si=-.1,Td="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z" fill="#93c6e6"/></svg>'),Xa=(t,e)=>{let r=String(t).toUpperCase();return r.length>e?`${r.slice(0,e-2)}...`:r},Ua="CHOOSE WHAT HAPPENS NEXT",Jr=class{#e;#i=null;#t=new Array(jt).fill(null);onSelect=null;onDismiss=null;constructor(e){this.#e=new Ee(e,{pixelWidth:oe,pixelHeight:Ba,worldWidth:Va,worldHeight:Va*Ba/oe,quadZ:Mi,quadY:Si,react:!0,cursorFactory:r=>{let n=new r.Mesh(new r.CircleGeometry(5,32),new r.MeshBasicMaterial({color:Ge,transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1}));return n.renderOrder=999,n}}),this.#e.alpha=1,this.#r().catch(r=>{})}get quad(){return this.#e}update({prompt:e,secondsLeft:r,timeoutSec:n}){let i=this.#i;if(!i)return;let s=e?.options??[];i.title.value=Xa(e?.title||Ua,wd),i.rows.value=Math.min(s.length,jt);let a=s.length>0&&r!==null;i.secondsD.value=a?"flex":"none",i.seconds.value=a?`${r} S`:"",i.progressW.value=a?oe*Math.min(1,Math.max(0,1-r/n)):0,i.closeD.value=e?.isReopened?"flex":"none";for(let o=0;o<jt;o++){let l=s[o],h=i.options[o],c=!!l&&l.order===e?.selected;h.d.value=l?"flex":"none",l&&(h.lbl.value=Xa(l.label,Md)),h.fillD.value=c?"flex":"none",h.lblD.value=l&&!c?"flex":"none",h.lblActD.value=c?"flex":"none",this.#t[o]=l?.order??null}}dispose(){this.#e.dispose()}async#r(){let e=_e(0),r=this.#i={title:_e(Ua),rows:e,seconds:_e(""),secondsD:_e("none"),progressW:_e(0),closeD:_e("none"),options:Array.from({length:jt},()=>({d:_e("none"),fillD:_e("none"),lbl:_e(""),lblD:_e("flex"),lblActD:_e("none")}))},n=Da(()=>Ve+wt*e.value),i=Da(()=>n.value-.5),s=({x:l,y:h,w:c,h:p,display:u})=>J(Ae,{positionType:"absolute",positionLeft:l,positionTop:h,width:c,height:p,backgroundColor:Ge,backgroundOpacity:.3,display:u,zIndexOffset:3,pointerEvents:"none"}),a=({row:l,index:h})=>{let c=Ve+h*wt;return wi(Pd,{children:[J(Ae,{positionType:"absolute",positionLeft:0,positionTop:c,width:oe,height:wt,backgroundColor:Kr,hover:Sd,display:l.d,onClick:()=>{let p=this.#t[h];p!=null&&this.onSelect?.(p)}}),J(Ae,{positionType:"absolute",positionLeft:0,positionTop:c,width:oe,height:wt,backgroundColor:Ge,backgroundOpacity:Ga,display:l.fillD,zIndexOffset:1,pointerEvents:"none"}),wi(Ae,{positionType:"absolute",positionLeft:_t,positionTop:c,width:oe-_t*2,height:wt,alignItems:"center",justifyContent:"center",wordBreak:"keep-all",display:l.d,zIndexOffset:2,pointerEvents:"none",children:[J(Qr,{fontSize:15,fontWeight:"bold",color:Ge,display:l.lblD,children:l.lbl}),J(Qr,{fontSize:15,fontWeight:"bold",color:Kr,display:l.lblActD,children:l.lbl})]}),h>0&&J(s,{x:0,y:c,w:oe,h:.5,display:l.d})]})},o=wi(vd,{backgroundOpacity:0,children:[J(Ae,{positionType:"absolute",positionLeft:0,positionTop:0,width:oe,height:n,backgroundColor:Kr}),J(Ae,{positionType:"absolute",positionLeft:_t,positionTop:0,width:oe-_t*2-_i,height:Ve,alignItems:"center",pointerEvents:"none",children:J(Qr,{fontSize:20,fontWeight:"bold",color:Ge,children:r.title})}),J(Ae,{positionType:"absolute",positionLeft:oe-_t-_i,positionTop:0,width:_i,height:Ve,alignItems:"center",justifyContent:"flex-end",display:r.secondsD,pointerEvents:"none",children:J(Qr,{fontSize:20,fontWeight:"bold",color:Ge,children:r.seconds})}),J(Ae,{positionType:"absolute",positionLeft:oe-_t-$t,positionTop:(Ve-$t)/2,width:$t,height:$t,borderRadius:$t/2,backgroundColor:Kr,backgroundOpacity:.8,borderWidth:1,borderColor:Ge,borderOpacity:.3,hover:{borderOpacity:.7},alignItems:"center",justifyContent:"center",display:r.closeD,zIndexOffset:10,onClick:()=>this.onDismiss?.(),children:J(bd,{src:Td,width:12,height:12,pointerEvents:"none"})}),J(s,{x:0,y:Ve,w:oe,h:.5}),J(Ae,{positionType:"absolute",positionLeft:0,positionTop:Ve,width:r.progressW,height:_d,backgroundColor:Ge,backgroundOpacity:Ga,display:r.secondsD,zIndexOffset:4,pointerEvents:"none"}),r.options.map((l,h)=>J(a,{row:l,index:h},h)),J(s,{x:0,y:0,w:oe,h:.5}),J(s,{x:0,y:i,w:oe,h:.5}),J(s,{x:0,y:0,w:.5,h:n}),J(s,{x:oe-.5,y:0,w:.5,h:n})]});await this.#e.mountReact(o)}};var en=class{#e;#i;#t;#r=null;#n;#s;#o;constructor(e){this.#e=e,this.#i=new e.Scene,this.#t=new e.Group,this.#i.add(this.#t),this.#n=new e.Vector3,this.#s=new e.Vector3,this.#o=new e.Raycaster}get scene(){return this.#i}get anchor(){return this.#t}get bboxMesh(){return this.#r}get hasBBox(){return!!this.#r}rebuildBBox(e,r){let n=this.#e;this.#r&&(this.#t.remove(this.#r),this.#r.geometry.dispose(),this.#r.material.dispose());let i=(e.minX+e.maxX)/2,s=(e.minY+e.maxY)/2,a=(e.minZ+e.maxZ)/2,o=new n.Box3(new n.Vector3(e.minX,e.minY,e.minZ),new n.Vector3(e.maxX,e.maxY,e.maxZ)).applyMatrix4(new n.Matrix4().fromArray(r)),l=o.getSize(new n.Vector3).max(new n.Vector3(.1,.1,.1)),h=o.getCenter(new n.Vector3),c=new n.BoxGeometry(l.x,l.y,l.z);return this.#r=new n.Mesh(c,new n.MeshBasicMaterial({visible:!1,side:n.DoubleSide})),this.#r.position.copy(h),this.#t.add(this.#r),{cx:i,cy:s,cz:a}}applyTransform(e,r){this.#t.position.set(e[0],e[1],e[2]),this.#t.scale.set(r,r,-r),this.#t.quaternion.identity(),this.#t.updateMatrixWorld(!0)}hitTest(e){if(!this.#r)return!1;let r=e.position,n=e.orientation;return this.#n.set(r.x,r.y,r.z),this.#s.set(-2*(n.w*n.y+n.x*n.z),-2*(n.y*n.z-n.w*n.x),2*(n.x*n.x+n.y*n.y)-1),this.#o.set(this.#n,this.#s),this.#o.intersectObject(this.#r,!1).length>0}};var tn=class t{#e;#i;#t;#r;#n;#s;static#o=1.5;static#h=.04;static#a=.15;static#l=4;static#d=20;static#p=.003;static#f=.001;static#u=.7;constructor(e,r){this.#e=e,this.#i=this.#c(),this.#t=this.#c(),this.#r=this.#m(),this.#n=this.#m(),this.#s=new e.Vector3,r.add(this.#i.group,this.#t.group,this.#r,this.#n)}update(e,r,n,i=!0){this.#y(this.#i,this.#r,i?e:null,n?.[0]),this.#y(this.#t,this.#n,i?r:null,n?.[1])}dispose(){for(let e of[this.#i,this.#t])e.mesh.geometry.dispose(),e.mesh.material.dispose();for(let e of[this.#r,this.#n])e.geometry.dispose(),e.material.dispose()}#c(){let e=this.#e,r=t.#l,n=t.#d,i=t.#o,s=t.#h,a=t.#a,o=t.#p,l=t.#f,h=t.#u,c=n+1,p=r+1,u=c*p,d=new Float32Array(u*3),g=new Float32Array(u*4),m=[];for(let x=0;x<c;x++){let w=x/n,S=-s-w*i,M=o+(l-o)*w,k=Math.min(w/a,1),N=1-w,z=h*k*N;for(let O=0;O<=r;O++){let C=O/r*Math.PI*2,v=x*p+O;d[v*3]=Math.cos(C)*M,d[v*3+1]=Math.sin(C)*M,d[v*3+2]=S,g[v*4]=1,g[v*4+1]=1,g[v*4+2]=1,g[v*4+3]=z}}for(let x=0;x<n;x++)for(let w=0;w<r;w++){let S=x*p+w,M=S+1,k=S+p,N=k+1;m.push(S,k,M,M,k,N)}let f=new e.BufferGeometry;f.setAttribute("position",new e.BufferAttribute(d,3)),f.setAttribute("color",new e.BufferAttribute(g,4)),f.setIndex(m);let y=new e.MeshBasicMaterial({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!1,side:e.DoubleSide}),_=new e.Mesh(f,y);_.frustumCulled=!1,_.renderOrder=998;let b=new e.Group;return b.add(_),b.visible=!1,{mesh:_,group:b}}#m(){let e=this.#e,r=new e.RingGeometry(.004,.008,24),n=new e.MeshBasicMaterial({color:16777215,transparent:!0,opacity:.7,depthWrite:!1,depthTest:!1,side:e.DoubleSide}),i=new e.Mesh(r,n);return i.frustumCulled=!1,i.renderOrder=999,i.visible=!1,i}#y(e,r,n,i){if(!n?.active||!n.rayTransform||n.isTransientPointer){e.group.visible=!1,r.visible=!1;return}let s=n.rayTransform.position,a=n.rayTransform.orientation;e.group.position.set(s.x,s.y,s.z),e.group.quaternion.set(a.x,a.y,a.z,a.w),e.group.visible=!0,e.group.updateMatrixWorld(!0);let o=n.triggerPressed??!1;if(e.mesh.material.color.setRGB(o?.4:1,o?.75:1,1),i?.visible){let l=this.#s.set(s.x,s.y,s.z).distanceTo(i.position),h=t.#h+t.#o;e.mesh.scale.z=Math.min(1,l/h),r.position.copy(i.position),r.quaternion.set(a.x,a.y,a.z,a.w),r.visible=!0,r.updateMatrixWorld(!0)}else e.mesh.scale.z=1,r.visible=!1}};import{Fullscreen as Ed}from"@react-three/uikit";import{jsx as Ad}from"react/jsx-runtime";var Cd=0,Rd=.55,Ld=4,kd=3,Ti=.7,Pi=0,rn=class{#e;constructor(e){this.#e=new Ee(e,{pixelWidth:64,pixelHeight:48,worldWidth:Ld,worldHeight:kd,quadZ:Ti,quadY:Pi,react:!0}),this.#e.alpha=Rd,this.#e.mountReact(Ad(Ed,{backgroundColor:Cd})).catch(r=>{})}get quad(){return this.#e}dispose(){this.#e.dispose()}};var Ei=(t,e,r)=>Math.min(Math.max(t,e),r),Od=t=>t<=0?0:t>=1?1:t,nn=(t,e)=>e||!t?t:{...t,rayTransform:null},Qt=t=>t?.menuPressed?{...t,menuPressed:!1}:t,Mt=Object.keys(Rt),qa=t=>!Number.isFinite(t)||t<0?"0:00":`${~~(t/60)}:${String(~~t%60).padStart(2,"0")}`,Ci=t=>t.toUpperCase(),Wa=t=>Math.max(.1,t*.01),St=class{xrFeatures=["hand-tracking"];#e;#i;#t=null;#r=null;#n=null;#s=null;#o=!1;#h=null;#a=!1;#l=null;#d=null;#p=null;#f=null;#u=null;#c=null;#m=!1;#y=0;#_=0;#S=0;#g=Mt.indexOf("off");#x=Ci("off");#P=1;#w=!0;#b=!0;#E="off";#v=[];#M=0;#L=!0;#k=null;#T=null;#A=null;#C=null;#X=null;#R=null;#O=null;#z=null;#N=null;#D=null;#I=null;constructor(e,{rays:r=!0}={}){this.#e=e,this.#i=r}get manipulator(){return this.#l}set manipulator(e){this.#l=e}get uiActive(){return this.#B?!0:!this.#L&&!!(this.#t?.quad.interacting||this.#r?.quad.interacting)}get uiDragging(){if(this.#L)return!1;let e=this.#t?.quad;return(e?.dragging||e?.panelDragging)??!1}get quads(){return this.#F}get#W(){return[this.#t?.quad,this.#r?.quad,this.#n?.quad].filter(Boolean)}get#F(){return[this.#t?.quad,this.#r?.quad,this.#s?.quad,this.#n?.quad].filter(Boolean)}set sources(e){this.#v=e??[],this.#M=Math.min(this.#M,Math.max(0,this.#v.length-1))}get sources(){return this.#v}set sceneIndex(e){this.#v.length&&(this.#M=Math.max(0,Math.min(this.#v.length-1,e)),this.#L=!0)}get sceneIndex(){return this.#M}set onSceneChange(e){this.#C=e}get onSceneChange(){return this.#C}set onPresetChange(e){this.#A=e}get onPresetChange(){return this.#A}set boundaryVisible(e){this.#w=e}get boundaryVisible(){return this.#w}set onBoundaryToggle(e){this.#X=e}get onBoundaryToggle(){return this.#X}set raysVisible(e){this.#b=e}get raysVisible(){return this.#b}set scenario(e){let r=!!e?.prompt&&!this.#T?.prompt,n=!e?.prompt&&!!this.#T?.prompt;this.#T=e,r?this.#U():n&&(this.#n?.quad.hide(),this.#s?.quad.hide(),this.#q(!1)),this.#G()}get scenario(){return this.#T}set bannerText(e){this.#k=e}get bannerText(){return this.#k}set eventLogger(e){this.#R=e}get eventLogger(){return this.#R}syncPreset(e){let r=Mt.indexOf(e);r<0||(this.#g=r,this.#x=Ci(e))}onSource(e){this.#d=e,this.#L=!!e}onReady({source:e}){this.#d=e}async onXRStart({app:e,xr:r,player:n,gpu:i,source:s,manipulator:a=null}){this.#p=e,this.#d=s,a&&(this.#l=a),await this.init(n,r.session,r.binding,r.space,r.gl,i)}onXRFrame(e){e.manipulator&&!this.#l&&(this.#l=e.manipulator,this.#I&&this.#l.setOverlay(this.#I)),this.frame(e.dt,e.frame,e.pose,e.player,e.hands);for(let r of this.#F)r.layer&&(r.visible||r.placing)&&e.layers.push(r.layer)}onXRDraw(e){if(e.pass==="views")this.renderViews(e.eyes,e.frame);else if(e.pass==="eye"){let{gl:r,framebuffer:n,view:i,viewport:s}=e;this.renderEye(r,n,i,s.x,s.y,s.width,s.height)}}onXRReset(){this.onRefReset()}onXREnd(){this.dispose()}async init(e,r,n,i,s,a=null){this.#f=e,this.#m=!!a;let o=this.#e,l=!!this.#T;this.#t=new bt(o,{strip:l}),this.#r=new qr(o,{boundary:!!this.#X,rays:this.#i}),l&&(this.#n=new Jr(o),this.#s=new rn(o)),this.#O=new o.Vector3,this.#z=new o.Vector3,this.#N=new o.Quaternion,this.#J(e,r);let h=this.#i?new en(o):null;if(this.#I=h,h){this.#l?.setOverlay(h);for(let p of this.#W){p.hitMesh&&h.scene.add(p.hitMesh);for(let u of p.hitSpheres)h.scene.add(u)}this.#D=new tn(o,h.scene)}this.#j(e,Mt[this.#g],this.#P),a&&h?this.#c=new dt(o,a.device,a.format):h&&s&&(this.#u=new pt(o),this.#u.init(s));let c=await Promise.all([this.#t.quad.init(r,n,i,s,a),this.#r.quad.init(r,n,i,s,a),this.#s?.quad.init(r,n,i,s,a),this.#n?.quad.init(r,n,i,s,a)]);return this.#T?.prompt&&this.#U(),this.#y=setTimeout(()=>{this.#a=!0,this.#G()},1e3),c.filter(Boolean)}frame(e,r,n,i,s=null){this.#te(i);let a=this.#t?.quad,o=s?.left??this.#l?.leftHand,l=s?.right??this.#l?.rightHand;if(a?.updatePosition(n),this.#r&&this.#V(a,n),this.#n&&this.#H(n),this.#Y(n,o,l),a?.panelDragging&&this.#l?.reset(),this.#re(e,i),this.#t?.render(e),!this.#m)for(let h of this.#F)h.drawContent(r)}renderEye(e,r,n,i,s,a,o){for(let l of this.#F)l.renderEye(e,n,i,s,a,o);!this.#u||!this.#I||this.#u.renderEye(this.#I.scene,e,r,n,i,s,a,o,{scissor:!0,clearDepth:!0})}renderViews(e,r){for(let n of this.#F)n.drawContent(r),n.renderViews(e);this.#c?.render(e,this.#I.scene)}onRefReset(){this.#t?.quad.recenter(),this.#s?.quad.visible&&this.#s.quad.show(),this.#n?.quad.visible&&(this.#o=!0,this.#n.quad.show())}dispose(){clearTimeout(this.#y),this.#a=!1,this.#E!=="off"&&this.#$(this.#f),this.#D?.dispose(),this.#D=null,this.#I=null,this.#u?.dispose(),this.#u=null,this.#t?.quad.dispose(),this.#t=null,this.#r?.dispose(),this.#r=null,this.#n?.dispose(),this.#n=null,this.#s?.dispose(),this.#s=null,this.#o=!1,this.#h=null,this.#c?.dispose(),this.#c=null,this.#l?.setOverlay(null),this.#l=null,this.#_=0}get#B(){return!!this.#n?.quad.visible}#U(){this.#o=!0,this.#n?.quad.show(),this.#s?.quad.show(),this.#q(!0)}#q(e){let r=this.#l;r&&(e?(this.#h===null&&(this.#h=r.locked),r.locked=!0):this.#h!==null&&(r.locked=this.#h,this.#h=null))}#G(){!this.#a||this.#T?.prompt?.isStart||(this.#a=!1,this.#t?.quad.show())}#V(e,r){let n=this.#r.quad;n.visible&&!e?.visible&&n.hide(),n.updatePosition(r),n.visible&&e&&this.#r.placeBeside(e)}#H(e){let r=this.#n.quad,n=this.#s?.quad;n&&e&&(n.updatePosition(e),n.visible&&ci(n,e,Ti,Pi));let i=r.placing;r.updatePosition(e),i&&this.#o&&e&&(this.#o=!1,ci(r,e,Mi,Si))}#Y(e,r,n){let i=this.#t?.quad,s=this.#r?.quad,a=this.#n?.quad,o=this.#B,l=this.#K(r,n),h=(c,p)=>o?Qt(nn(c,!1)):nn(c,p);i?.handleInput(h(r,l.left===i),h(n,l.right===i),e),s?.handleInput(Qt(h(r,l.left===s)),Qt(h(n,l.right===s)),e),a?.handleInput(Qt(nn(r,l.left===a)),Qt(nn(n,l.right===a)),e),this.#D?.update(r,n,[l.left?.hitSpheres[0]??null,l.right?.hitSpheres[1]??null],this.#b&&!!(i?.visible||a?.visible))}#K(e,r){let n={left:null,right:null},i=this.#B?[this.#n.quad]:this.#W.filter(a=>a.visible);if(!i.length)return n;let s=i.find(a=>a.panelDragging||a.dragging);if(s)return{left:s,right:s};for(let[a,o]of[["left",e],["right",r]]){if(!o?.active||!o.rayTransform||o.held)continue;let l=o.rayTransform.position,h=o.rayTransform.orientation;this.#O.set(l.x,l.y,l.z),this.#z.set(0,0,-1).applyQuaternion(this.#N.set(h.x,h.y,h.z,h.w));let c=a==="left"?0:1,p=null,u=1/0;for(let d of i){if(!d.rayHitQuad(this.#O,this.#z,c))continue;let g=this.#O.distanceTo(d.hitSpheres[c].position);g<u&&(u=g,p=d)}n[a]=p}return n}#J(e,r){let n=this.#t,i=this.#r;n.onPlayPause=()=>{if(e?.isBuffering)return;let s=e?.clock?.playing??!1;s?e.pause():e.play(),this.#R?.event?.("play_pause",{playing:!s})},n.onSeek=s=>{e?.seek?.(s*(e?.duration??0)),this.#R?.event?.("seek",{position:s})},n.onPresetCycle=()=>{let s=Mt[(this.#g+1)%Mt.length];this.#j(e,s,this.#P),this.#A?.(s),this.#R?.event?.("preset_cycle",{preset:s})},n.onExit=()=>{this.#R?.event?.("exit"),r?.end()},n.onClose=()=>n.quad.hide(),n.onSceneNav=s=>{let a=this.#T;if(a){this.#R?.event?.("scene_nav",{dir:s}),s>0?a.stepForward():a.stepBack();return}if(!this.#v.length)return;let o=Ei(this.#M+s,0,this.#v.length-1);o!==this.#M&&(this.#M=o,this.#L=!0,this.#C?.(this.#v[o],o),this.#R?.event?.("scene_nav",{index:o,label:this.#v[o]?.label,dir:s}))},n.onSceneSelect=s=>{this.#R?.event?.("scene_select",{order:s}),this.#T?.goTo(s)},n.onSceneAction=s=>{this.#R?.event?.("scene_action",{order:s}),this.#T?.reopenFork(s)},this.#n&&(this.#n.onSelect=s=>{this.#R?.event?.("prompt_select",{order:s}),this.#T?.choose(s)},this.#n.onDismiss=()=>{this.#R?.event?.("prompt_dismiss"),this.#T?.dismissPrompt()}),n.onSettingsToggle=()=>{i.quad.visible?i.quad.hide():i.quad.show()},i.onClose=()=>i.quad.hide(),i.onSpeedSelect=s=>{e?.setSpeed(s),this.#R?.event?.("speed",{speed:s})},i.onBoundaryToggle=()=>{this.#w=!this.#w,this.#X?.(this.#w),this.#R?.event?.("boundaries_toggle",{shown:this.#w})},i.onRaysToggle=()=>{this.#b=!this.#b,this.#R?.event?.("rays_toggle",{shown:this.#b})},n.onMuteToggle=()=>{let s=!(this.#p?.audioEnabled??!1);s?this.#p?.enableAudio():this.#p?.disableAudio(),this.#R?.event?.("mute_toggle",{muted:!s})},n.onReset=()=>{this.#l?.resetToInitial(),this.#R?.event?.("reset")},n.onLockToggle=()=>{this.#l&&(this.#l.locked=!this.#l.locked,this.#R?.event?.("lock_toggle",{locked:this.#l.locked}))},n.onAbLoopToggle=()=>{this.#E==="off"?this.#ee(e):this.#$(e),this.#R?.event?.("ab_loop_toggle",{enabled:this.#E!=="off"})},n.onAbLoopSet=(s,a)=>{if(this.#E==="off")return;let o=e.duration;this.#Z(e,s*o,a*o),this.#E="active",this.#R?.event?.("ab_loop_set",e.clock.range)},n.onScaleLockToggle=()=>{this.#l&&(this.#l.scaleLocked=!this.#l.scaleLocked,this.#R?.event?.("scale_lock_toggle",{scaleLocked:this.#l.scaleLocked}))}}#ee(e){let r=e?.duration??0;r<=0||(this.#Z(e,e.clock.time,r),this.#E="setB")}#Z(e,r,n){let i=e.duration,s=Wa(i),a=Ei(r,0,i-s);e.loop(a,Ei(n,a+s,i))}#$(e){e?.unloop?.(),this.#E="off"}#j(e,r,n=1){let i=Mt.indexOf(r);if(i<0)return;this.#g=i,this.#x=Ci(r);let s=Rt[r];s?e?.setEnvLighting?.(cr(s),n):e?.clearEnvLighting?.()}get#Q(){return{locked:this.#l?.locked??!1,scaleLocked:this.#l?.scaleLocked??!0}}#te(e){!this.#L||!e.isReady||(this.#L=!1,this.#E="off")}#re(e,r){let n=!(this.#p?.audioEnabled??!1),i=r?.clock?.speed??1,s=this.#v.length?`${this.#M+1}/${this.#v.length}`:"1/1",a=(this.#v[this.#M]?.label??this.#d?.label??"SCENE").toUpperCase();if(this.#L)this.#t?.update({loading:!0,muted:n,...this.#Q,sceneText:s,sceneLabel:a,bannerText:this.#k,scenario:this.#T});else{let o=r?.isBuffering??!1,l=r?.duration??0;l>0&&(this.#S=l);let h=this.#S,c=r?.clock?.time??0,p=d=>d/(h||1),u=r?.clock?.looped?r.clock.range:{start:0,end:h||1};this.#t?.update({loading:!1,playing:r?.clock?.playing??!1,spinning:o,buffering:o,progress:Od(p(c)),timeText:`${qa(c)} / ${qa(h)}`,presetName:this.#x,muted:n,...this.#Q,speed:i,settingsOpen:!!this.#r?.quad.visible,abLoop:{phase:this.#E,start:p(u.start),end:p(u.end),gap:p(Wa(h))},sceneText:s,sceneLabel:a,bannerText:this.#k,scenario:this.#T})}this.#r?.update({speed:i,slowMo:this.#v[this.#M]?.slowMo??this.#d?.slowMo,boundary:this.#w,rays:this.#b}),this.#n?.update({prompt:this.#T?.prompt??null,secondsLeft:this.#T?.secondsLeft??null,timeoutSec:this.#T?.choiceTimeoutSec??1}),this.#ne(e)}#ne(e){if(this.#B)return;if(this.#_>0){this.#_-=e;return}let r=this.#l?.leftHand.microSwipe||this.#l?.rightHand.microSwipe;r&&(this.#_=.45,this.#t?.onSceneNav(r))}};import{useState as Id}from"react";import*as Nd from"three";function Ri(){let[t]=Id(()=>new ut(Nd));return t}import{useEffect as Ha,useRef as Fd,useState as zd}from"react";function Li(t,e,r){let[n,i]=zd(!1);Ha(()=>{let o=t.current;if(!o)return;let l=()=>i(!0),h=c=>{c.touches.length>1&&l()};return o.addEventListener("pointerdown",l),o.addEventListener("wheel",l),o.addEventListener("touchmove",h),()=>{o.removeEventListener("pointerdown",l),o.removeEventListener("wheel",l),o.removeEventListener("touchmove",h)}},[t]);let s=Fd(e);return Ha(()=>{s.current!==e&&(s.current=e,i(!1))},[e]),{hasInteracted:n,resetView:()=>{r.reset(),i(!1)}}}import{useEffect as Dd,useState as Bd}from"react";var Gd=500;function ki(t,e=Gd){let[r,n]=Bd(!1);return Dd(()=>{if(!t){n(!1);return}let i=setTimeout(()=>n(!0),e);return()=>clearTimeout(i)},[t,e]),t&&r}import{useEffect as Vd,useRef as Xd}from"react";var Kt=(t,e,r)=>{let n=Xd(r);n.current=r,Vd(()=>{if(!e)return;let i=a=>{t.current?.contains(a.target)||n.current()},s=a=>{a.code==="Escape"&&n.current()};return document.addEventListener("pointerdown",i),document.addEventListener("keydown",s),()=>{document.removeEventListener("pointerdown",i),document.removeEventListener("keydown",s)}},[t,e])};import{useEffect as Ud,useRef as qd,useState as Wd}from"react";var Hd=2e3;function Ai({coreError:t,interactionError:e,isSceneReady:r,currentSource:n,open:i,clearError:s}){let[a,o]=Wd(null),l=qd(new WeakMap);e?.phase&&l.current.set(e.error,e.phase);let h=t&&e?.error===t?e.phase:t?l.current.get(t):void 0,c=t?{error:t,phase:h}:e,p=c?To(c.error,r,c.phase):null,u=p?.presentation==="blocking",d=p?.presentation==="toast"&&p.cause!==a?p:null,g=d?.cause??null;return Ud(()=>{if(!g)return;let y=setTimeout(()=>{o(g),s()},Hd);return()=>clearTimeout(y)},[g,s]),{playerError:p,isBlocking:!!u,toast:d,retry:()=>n?i(n):window.location.reload(),dismiss:()=>{d&&o(d.cause),s()}}}import{useCallback as Yd,useEffect as Zd,useState as $d}from"react";function Oi(t,e){let[r,n]=$d(!1),i=Yd(async()=>{let s=t.current;if(!(!s||typeof document>"u"))try{document.fullscreenElement===s?await document.exitFullscreen():await s.requestFullscreen()}catch(a){e(Te(a),{phase:"fullscreen"})}},[e,t]);return Zd(()=>{if(typeof document>"u")return;let s=()=>n(document.fullscreenElement===t.current);return s(),document.addEventListener("fullscreenchange",s),()=>document.removeEventListener("fullscreenchange",s)},[t]),{isFullscreen:r,toggleFullscreen:i}}import{useRef as jd}from"react";function Ya(t){return{url:`${Er}${t.name}`,label:t.name,file:t,...zn(t.name)}}async function Qd(t){return Fn(t.name)?Ya(await t.getFile()):{url:`${Er}${t.name}`,label:t.name,file:t,...zn(t.name)}}function Kd(){return typeof window>"u"?null:window.showOpenFilePicker??null}async function Za(t,e,r){let n=t.find(a=>!a.name.endsWith(Nt));if(!n)return null;let i=t.find(a=>a.name===n.name+Nt),s=await e(n);return i?{...s,head:await(await r(i)).arrayBuffer()}:s}function Jd(t){return t instanceof DOMException&&t.name==="AbortError"}function eu(t){let e=[...t.currentTarget.files??[]];return t.currentTarget.value="",Za(e,Ya,r=>r)}function Ii({localFiles:t,logger:e,reportError:r,playlist:n,clearError:i}){let s=jd(null),a=!!t,o=c=>{i();let p=[...n.sources,c];n.setSources(p),n.goTo(p.length-1),e.event?.("local_file_open",{label:ce(c)})};return{enabled:a,fileInputProps:{ref:s,accept:xo,multiple:!0,onChange:async c=>{try{let p=await eu(c);p&&o(p)}catch(p){r(Te(p),{phase:"local-file"})}}},localLabel:vo,openLocalFile:async()=>{if(!a)return;let c=Kd();if(!c){s.current?.click();return}try{let p=await c({multiple:!0,types:[{description:"Volumetric video",accept:{"application/octet-stream":[...Nn,Nt]}}]}),u=await Za(p,Qd,d=>d.getFile());u&&o(u)}catch(p){Jd(p)||r(Te(p),{phase:"local-file"})}}}}import{useRef as Ni}from"react";function Fi(t){let{containerRef:e,muted:r=!1,moduleFactory:n,overlay:i,boundaryRenderer:s,xrBackend:a,eventLogger:o,onReady:l,onProgress:h,onModeChange:c,onXRStart:p,onXREnd:u,onSceneEnd:d}=t,g=Ni({onReady:l,onProgress:h,onModeChange:c,onXRStart:p,onXREnd:u});g.current={onReady:l,onProgress:h,onModeChange:c,onXRStart:p,onXREnd:u};let m=Ni(null),f=Ni(!1),y=br({containerRef:e,moduleFactory:n,moduleUrl:n?void 0:wo(),overlay:i,boundaryRenderer:s,xrBackend:a,eventLogger:o,onReady(){f.current||(f.current=!0,r||m.current?.app?.enableAudio()),g.current.onReady?.()},onProgress:b=>g.current.onProgress?.(b),onModeChange:(b,x)=>g.current.onModeChange?.(b,x),onXRStart:()=>g.current.onXRStart?.(),onXREnd:()=>g.current.onXREnd?.()});m.current=y;let _=wr(y,{onSceneEnd:d});return{gracia:y,playlist:_}}import{useCallback as zi,useMemo as $a,useState as tu}from"react";function ru(t){switch(t){case"init":case"load":case"xr":case"streaming":case"scenario":case"fullscreen":case"local-file":return t;default:return}}function Di(t,e){let[r,n]=tu(null),i=$a(()=>Do(t,e),[t,e]),s=zi((h,c)=>{n({error:h,phase:ru(c?.phase)})},[]),a=$a(()=>({event:(h,c)=>i.event?.(h,c),error:(h,c)=>{s(h,c),i.error?.(h,c)}}),[i,s]),o=zi((h,c)=>{s(h,c),i.error?.(h,c)},[i,s]),l=zi(()=>n(null),[]);return{interactionError:r,logger:a,reportError:o,clearError:l}}import{useEffect as Qa,useRef as uu}from"react";import{useEffect as nu,useRef as iu}from"react";function Bi({isInitialized:t,sources:e,streaming:r,scenario:n,playlist:i,reportError:s}){let a=iu(s);a.current=s,nu(()=>{if(!t)return;let o=!1,l=h=>{if(o||h.length===0)return;let c=zt(h,n),p=c.isBranching?Lo(c):[];if(p.length){a.current(new Error(`Invalid scenario: ${p.join("; ")}`),{phase:"scenario"});return}let u=Ao(h,n);i.setSources(u);let d=Oo(u,n);d!==null&&i.goTo(d)};if(r?.length)return Ue(r,Mo()).then(h=>l(Eo(h,r))).catch(h=>{o||a.current(Te(h),{phase:"streaming"})}),()=>{o=!0};l(e)},[t,e,r,n,i.setSources,i.goTo])}import{useCallback as Re,useEffect as Jt,useMemo as sn,useRef as on,useState as Gi}from"react";var Vi=15,su=.3;function Xi({playlist:t,pack:e,timeLeft:r,onFork:n,onHold:i,onChoose:s,onDismiss:a}){let{sources:o,index:l,goTo:h}=t,c=sn(()=>zt(o,e),[o,e]),p=c?.order??[],u=l>=0?p[l]??l:-1,d=Re(R=>h(p.indexOf(R)),[h,p]),[g,m]=Gi([-1]),[f,y]=Gi(null),[_,b]=Gi(null);Jt(()=>{m([-1]),y(null)},[o]);let x=on(f);x.current=f;let w=on(a);w.current=a;let S=on(i);S.current=i,Jt(()=>{l<0||!c||(m(R=>{let{scenes:$,openFork:V}=Dt(c,R);return $.includes(u)?R:V!==null&&ve(c,V).next.includes(u)?R.includes(V)?[...R,u]:[...R,V,u]:Dn(c,-1,u)??[-1,u]}),x.current&&(y(null),w.current?.()))},[l,u,c]);let M=Re(R=>{let $=o[p.indexOf(R)];return(c?ve(c,R)?.scenarioName:void 0)||($?ce($):`Scene ${R+1}`)},[c,o,p]),k=Re((R,$=!1)=>{let V=c?ve(c,R):void 0;if(!c||!V||V.next.length<2)return;let le=We(c,g,R);y({from:R,...V.modalTitle&&{title:V.modalTitle},options:ko(c,R,M),...le!==void 0&&{selected:le},...$&&{isReopened:!0}}),n?.(R,$)},[c,g,M,n]),N=Re(R=>k(R,!0),[k]),z=Re(()=>{y(null),a?.()},[a]),O=Re(R=>{let $=c?ve(c,R)?.next:void 0;if(!c||!$?.length)return;if($.length===1){d($[0]);return}let V=We(c,g,R);if(V!==void 0){d(V);return}S.current?.(),x.current?.from!==R&&k(R)},[c,g,d,k]),C=Re(R=>{c?.isBranching&&O(c.order[R]??R)},[c,O]),v=Re((R,$=!1)=>{let V=f?.from;V!==void 0&&($||s?.(V,R,c?ve(c,R)?.scenarioName:void 0),m(le=>{let sr=le.indexOf(V);if(sr>=0)return[...le.slice(0,sr+1),R];if(!c)return[...le,V,R];let{scenes:dn}=Dt(c,le);return dn.includes(V)?le[le.length-1]===V?[...le,R]:[...le,V,R]:[...Dn(c,-1,V)??[-1,V],R]})),y(null),d(R)},[f,c,d,s]);Jt(()=>{!c||l<0||x.current||r===void 0||r>su||We(c,g,u)===void 0&&k(u)},[c,l,u,g,r,k]),Jt(()=>{!c||l>=0||x.current||Dt(c,g).openFork===-1&&k(-1)},[c,l,g,k]);let T=on(v);T.current=v,Jt(()=>{if(!f||f.isReopened){b(null);return}b(Vi);let R=setInterval(()=>b(V=>V===null?null:Math.max(0,V-1)),1e3),$=setTimeout(()=>T.current(f.options[0].order,!0),Vi*1e3);return()=>{clearInterval(R),clearTimeout($)}},[f]);let I=sn(()=>c?Io(c,g,u,f?.from).map(R=>{if(R.isFork)return{...R,question:ve(c,R.forkFrom)?.modalTitle,answer:R.taken===void 0?void 0:M(R.taken)};let $=o[c.order.indexOf(R.order)];return R.order===void 0||!$?R:{...R,title:ce($)}}):[],[c,g,u,f?.from,M,o]),U=sn(()=>c?Dt(c,g):null,[c,g]),H=sn(()=>f&&{...f,isStart:f.from===-1},[f]),q=Re(()=>{let R=U?.scenes.indexOf(u)??-1;U&&R>0&&d(U.scenes[R-1])},[U,u,d]),G=Re(()=>{x.current||O(u)},[O,u]);return{isInteractive:!!c?.isBranching,chips:I,prompt:H,secondsLeft:_,choiceTimeoutSec:Vi,stepBack:q,stepForward:G,choose:v,reopenFork:N,dismissPrompt:z,goTo:d,handleSceneEnd:C}}import{useEffect as ou,useRef as ja}from"react";function Ui({currentSource:t,index:e,onSceneChange:r}){let n=ja(r);n.current=r;let i=ja(null);ou(()=>{if(!t||e<0)return;let s=`${e}:${ce(t)}`;i.current!==s&&(i.current=s,n.current?.(t,e))},[t,e])}import{useEffect as au,useState as lu}from"react";var cu=500;function qi(t,e,r){let[n,i]=lu(!1),s=ot(t.mode)?t.mode:null;au(()=>{(!s||!t.xr.isActive)&&i(!1)},[s,t.xr.isActive]);let a=c=>{r(),i(!0),t.xr.setMode(c).catch(p=>{i(!1),e(Te(p),{phase:"xr",target:c})})},o=()=>{i(!1),t.xr.setMode(xe.PW).catch(c=>{e(Te(c),{phase:"xr",target:xe.PW})})},h=ki(n&&!t.error,cu)&&t.xr.isActive?s:null;return{enter:a,exit:o,activeScreenMode:h}}import{useRef as hu}from"react";import*as pu from"three";function du(t){if(t===!1)return null;let{bannerText:e="EARLY BETA"}=t??{};try{let r=new St(pu);return r.bannerText=e,r}catch{return null}}function Wi(t){let e=hu(void 0);return e.current===void 0&&(e.current=du(t)),e.current}function Hi(t,e){let{sources:r=[],streaming:n,scenario:i,muted:s=!1,cameraControls:a=!1,sceneSelector:o,moduleFactory:l,onReady:h,onProgress:c,onModeChange:p,onXRStart:u,onXREnd:d,onSceneChange:g,onError:m,eventLogger:f,localFiles:y,xrOverlay:_,xrBackend:b}=t,x=Wi(_),w=Ri(),{interactionError:S,logger:M,reportError:k,clearError:N}=Di(f,m);Qa(()=>{Rr()},[]);let z=uu(()=>{}),{gracia:O,playlist:C}=Fi({containerRef:e.container,muted:s,moduleFactory:l,overlay:x,boundaryRenderer:w,xrBackend:b,eventLogger:M,onReady:h,onProgress:c,onModeChange:p,onXRStart:u,onXREnd:d,onSceneEnd:(or,Ke)=>z.current(Ke)});Bi({isInitialized:O.isInitialized,sources:r,streaming:n,scenario:i,playlist:C,reportError:k});let v=O.isContentReady&&!O.isLoading,{playback:T}=O,I=Xi({playlist:C,pack:i,timeLeft:v&&T.duration>0?T.duration-T.currentTime:void 0,onFork:(or,Ke)=>{Ke&&T.pause(),M.event?.("scenario_prompt",{from:or,reopened:Ke})},onHold:()=>{T.pause(),O.player?.seek(T.duration)},onChoose:(or,Ke,bl)=>M.event?.("scenario_choose",{from:or,to:Ke,scenarioName:bl}),onDismiss:()=>T.play()});z.current=I.handleSceneEnd,Qa(()=>{x&&(x.scenario=I.isInteractive?I:null)}),Ui({currentSource:C.currentSource,index:C.index,onSceneChange:g});let{fileInputProps:U,enabled:H,localLabel:q,openLocalFile:G}=Ii({localFiles:y,logger:M,reportError:k,playlist:C,clearError:N}),{isFullscreen:R,toggleFullscreen:$}=Oi(e.root,k),{playerError:V,isBlocking:le,toast:sr,retry:dn,dismiss:xl}=Ai({coreError:O.error,interactionError:S,isSceneReady:v,currentSource:C.currentSource,open:O.open,clearError:N}),vl=!V&&!I.prompt&&(!O.isInitialized||!v),un=qi(O,k,N);return{contextValue:{gracia:O,playlist:C,scenario:I,config:{sceneSelector:o,cameraControls:a},refs:e,presentation:{isBusy:vl,isSceneReady:v,isBlocking:le,playerError:V,toast:sr,retry:dn,dismiss:xl},shell:{isFullscreen:R,toggleFullscreen:$,localFilesEnabled:H,fileInputProps:U,openLocalFile:G,localLabel:q},xr:{enter:un.enter,exit:un.exit,activeScreenMode:le?null:un.activeScreenMode}},gracia:O,playlist:C,openLocalFile:G,toggleFullscreen:$}}import{useEffect as Ka,useRef as Ja,useState as fu}from"react";import{jsx as ae,jsxs as er}from"react/jsx-runtime";var mu=t=>{let e=r=>{let n=t.sources[r];return String(n.id??n.url??r)};return{segments:t.sources.map((r,n)=>({key:e(n),isActive:n===t.index})),rows:t.sources.map((r,n)=>({key:e(n),marker:Ne(r)?ae(Ie,{}):n+1,title:ce(r),isActive:n===t.index,select:()=>t.goTo(n)})),hasPrev:t.hasPrev,hasNext:t.hasNext,prev:t.prev,next:t.next}},gu=t=>{let e=t.chips.filter(o=>o.order!==void 0||o.isFork),r=e.findIndex(o=>o.isActive),i=e.some(o=>o.isFork&&o.taken===void 0)?t.chips:e,s=0,a=i.map((o,l)=>o.isFork?{key:`fork-${o.forkFrom}`,marker:ae(go,{}),title:o.question||"Choose what happens next",detail:o.branchNumber===void 0?"Not chosen":String(o.branchNumber),hint:o.answer,isActive:!!o.isOpen,select:()=>t.reopenFork(o.forkFrom)}:(s+=1,o.order===void 0?{key:`blank-${l}`,marker:s,title:"\u2013",isActive:!1,isBlank:!0,select:()=>{}}:{key:String(o.order),marker:o.label,title:o.title??`Scene ${o.label}`,isActive:!!o.isActive,select:()=>t.goTo(o.order)}));return{segments:i.map((o,l)=>({key:o.order===void 0?`blank-${l}`:String(o.order),isActive:!!o.isActive,isBlank:o.order===void 0,isFork:o.isFork})).filter(o=>!o.isFork),rows:a,hasPrev:r>0&&e.slice(0,r).some(o=>o.order!==void 0),hasNext:r>=0&&r<e.length-1,prev:t.stepBack,next:t.stepForward}},Yi=()=>{let{playlist:t,scenario:e}=Z(),r=Ja(null),n=Ja(t.index),[i,s]=fu(!1),a=t.currentSource,o=a?ce(a):"Select scene",l=t.total>1,h=e.isInteractive?gu(e):mu(t);return Ka(()=>{n.current!==t.index&&(n.current=t.index,s(!1))},[t.index]),Ka(()=>{if(!i)return;let c=p=>{r.current&&!r.current.contains(p.target)&&s(!1)};return document.addEventListener("click",c),()=>document.removeEventListener("click",c)},[i]),er("div",{ref:r,className:"gr-player__scene",children:[er("div",{className:"gr-player__scene-inner",children:[er("button",{className:"gr-player__scene-main",type:"button",disabled:!l,onClick:()=>s(!i),"aria-haspopup":"menu","aria-expanded":i,children:[ae(fo,{}),er("span",{className:"gr-player__scene-main-copy",children:[ae("span",{className:"gr-player__scene-copy",children:ae("span",{className:"gr-player__scene-label",children:o})}),l&&ae("span",{className:"gr-player__scene-segments","aria-hidden":"true",children:h.segments.map(c=>ae("span",{className:ne("gr-player__scene-segment",c.isActive&&"is-active",c.isBlank&&"gr-player__scene-segment--blank")},c.key))})]})]}),ae("button",{className:"gr-player__scene-nav",type:"button",disabled:!h.hasPrev,onClick:()=>h.prev(),"aria-label":"Previous scene",children:ae(Tr,{})}),ae("button",{className:"gr-player__scene-nav",type:"button",disabled:!h.hasNext,onClick:()=>h.next(),"aria-label":"Next scene",children:ae(Pr,{})})]}),i&&l&&ae("div",{className:"gr-player__scene-menu",children:h.rows.map(c=>er("button",{type:"button",className:ne("gr-player__scene-item",c.isActive&&"is-active"),disabled:c.isBlank,title:c.hint,"aria-label":c.isBlank?`Scene ${c.marker}, not reached yet`:void 0,onClick:()=>{c.select(),s(!1)},children:[ae("span",{children:c.marker}),ae("strong",{children:c.title}),c.detail&&ae("small",{children:c.detail})]},c.key))})]})};import{jsx as we,jsxs as Zi}from"react/jsx-runtime";var el=()=>{let{playlist:t}=Z(),e=t.currentSource,r=Ne(e);return we("div",{className:"gr-player__scene gr-player__scene--stepper",children:Zi("div",{className:"gr-player__scene-inner",children:[we("button",{className:"gr-player__scene-nav",type:"button",disabled:!t.hasPrev,onClick:()=>t.prev(),"aria-label":"Previous scene",children:we(Tr,{})}),we("div",{className:"gr-player__scene-main",children:Zi("span",{className:"gr-player__scene-main-copy",children:[r&&e?Zi("span",{className:"gr-player__scene-count gr-player__scene-count--local",children:[we(Ie,{}),we("span",{className:"gr-player__scene-label",children:ce(e)})]}):we("span",{className:"gr-player__scene-count",children:t.index>=0?`${t.index+1} of ${t.total}`:`${t.total} scenes`}),we("span",{className:"gr-player__scene-segments","aria-hidden":"true",children:t.sources.map((n,i)=>we("span",{className:ne("gr-player__scene-segment",i===t.index&&"is-active",Ne(n)&&"gr-player__scene-segment--local")},n.id??n.url??i))})]})}),we("button",{className:"gr-player__scene-nav",type:"button",disabled:!t.hasNext,onClick:()=>t.next(),"aria-label":"Next scene",children:we(Pr,{})})]})})};import{useEffect as yu,useRef as xu}from"react";import{jsx as tr}from"react/jsx-runtime";var tl=()=>{let{playlist:t}=Z(),e=xu(null),r=t.index;return yu(()=>{e.current?.querySelector(`.gr-player__scene-tab[data-scene-index="${r}"]`)?.scrollIntoView({block:"nearest",inline:"nearest"})},[r]),tr("div",{className:"gr-player__scene",children:tr("div",{className:"gr-player__scene-inner",children:tr("div",{ref:e,className:"gr-player__scene-tabs-scroll",children:t.sources.map((n,i)=>tr("button",{type:"button","data-scene-index":i,className:ne("gr-player__scene-tab",i===t.index&&"is-active",Ne(n)&&"gr-player__scene-tab--local"),onClick:()=>t.goTo(i),"aria-label":`Open ${ce(n)}`,"aria-current":i===t.index?"true":void 0,children:Ne(n)?tr(Ie,{}):i+1},n.id??n.url??i))})})})};import{jsx as bu}from"react/jsx-runtime";var vu={tabs:tl,stepper:el,menu:Yi},an=()=>{let{config:t,scenario:e}=Z(),{sceneSelector:r=_o}=t,n=e.isInteractive?Yi:vu[r];return bu(n,{})};import{useRef as rl,useState as _u}from"react";import{jsx as ln,jsxs as wu}from"react/jsx-runtime";var $i=({progress:t,duration:e,onSeek:r,disabled:n=!1})=>{let i=rl(null),s=rl(!1),[a,o]=_u(0),l=p=>{if(!i.current)return 0;let u=i.current.getBoundingClientRect();return Math.min(1,Math.max(0,(p.clientX-u.left)/u.width))},h=p=>{e>0&&r(l(p)*e)},c=n?void 0:{onPointerDown(p){s.current=!0,p.currentTarget.setPointerCapture(p.pointerId),h(p)},onPointerMove(p){o(l(p)),s.current&&h(p)},onPointerLeave(){o(0)},onPointerUp(p){s.current=!1,p.currentTarget.releasePointerCapture(p.pointerId)},onPointerCancel(){s.current=!1}};return ln("div",{className:"gr-player__seek-shell","aria-disabled":n||void 0,children:wu("div",{ref:i,className:"gr-player__seek",role:"slider","aria-valuemin":0,"aria-valuemax":Math.max(e,0),"aria-valuenow":Math.round(t*Math.max(e,0)),"aria-disabled":n||void 0,tabIndex:n?-1:0,...c,children:[ln("span",{className:"gr-player__seek-fill",style:{width:`${t*100}%`}}),ln("span",{className:"gr-player__seek-hover",style:{width:`${a*100}%`}}),ln("span",{className:"gr-player__seek-thumb",style:{left:`${t*100}%`}})]})})};import{useRef as Mu,useState as Su}from"react";import{jsx as ji,jsxs as nl}from"react/jsx-runtime";var il=()=>{let{gracia:t,presentation:e}=Z(),{isSceneReady:r}=e,{speed:n,setSpeed:i}=t.playback,[s,a]=Su(!1),o=Mu(null);return Kt(o,s,()=>a(!1)),nl("div",{ref:o,className:"gr-player__speed",children:[ji(he,{variant:"secondary",className:"gr-player__button--speed",onClick:r?()=>a(l=>!l):void 0,"aria-label":`Playback speed ${Cr(n)}`,"aria-haspopup":"menu","aria-expanded":s,"aria-disabled":!r||void 0,title:"Playback speed",children:Cr(n)}),s&&nl("div",{className:"gr-player__speed-panel",role:"menu","aria-label":"Playback speed",children:[ji("div",{className:"gr-player__speed-title",children:"Speed"}),bo.map(l=>ji("button",{className:ne("gr-player__speed-option",l.speed===n&&"is-active"),type:"button",role:"menuitemradio","aria-checked":l.speed===n,onClick:()=>{i(l.speed),a(!1)},children:l.label},l.speed))]})]})};import{jsx as Me,jsxs as sl}from"react/jsx-runtime";function Tu(t,e){return e>0?Math.min(1,Math.max(0,t/e)):0}var ol=()=>{let{gracia:t,playlist:e,presentation:r,shell:n}=Z(),{isSceneReady:i}=r,{isFullscreen:s,toggleFullscreen:a}=n,{playback:o}=t,l=Tu(o.currentTime,o.duration);return sl("div",{className:"gr-player__controls",children:[Me(he,{className:"gr-player__button--play",onClick:i?()=>o.togglePlay():void 0,"aria-label":o.isPlaying?"Pause":"Play","aria-disabled":!i||void 0,children:o.isPlaying?Me(lo,{}):Me(ao,{})}),Me(an,{}),e.hasAudio&&Me(Fe,{className:"gr-player__mute",onClick:i?()=>o.toggleMute():void 0,"aria-label":o.isMuted?"Unmute":"Mute","aria-disabled":!i||void 0,children:o.isMuted?Me(co,{}):Me(ho,{})}),Me($i,{progress:l,duration:o.duration,onSeek:h=>o.seek(h),disabled:!i}),sl("div",{className:"gr-player__time",children:[Gn(o.currentTime)," / ",Gn(o.duration)]}),e.currentSource?.slowMo&&Me(il,{}),Me(Fe,{variant:["icon","secondary"],className:"gr-player__fullscreen",onClick:a,"aria-label":s?"Exit fullscreen":"Enter fullscreen","aria-pressed":s,title:s?"Exit fullscreen":"Enter fullscreen",children:Me(mo,{active:s})})]})};import{useEffect as Pu,useRef as Eu,useState as Cu}from"react";import{jsx as rr,jsxs as Qi}from"react/jsx-runtime";var al=()=>{let{gracia:t,config:e,presentation:r}=Z(),{isSceneReady:n,isBlocking:i}=r,[s,a]=Cu(!1),o=Eu(null),l=e.cameraControls&&n&&!i&&!ot(t.mode);if(Pu(()=>{l||a(!1)},[l]),Kt(o,s,()=>a(!1)),!l)return null;let{controlsType:h,setControls:c}=t.camera;return Qi("div",{ref:o,className:"gr-player__camera-control",children:[rr(Fe,{className:"gr-player__button--camera",onClick:()=>a(p=>!p),"aria-label":"Camera controls","aria-expanded":s,title:"Camera controls",srLabel:"Camera controls",children:rr(po,{})}),s&&Qi("div",{className:"gr-player__camera-panel",role:"menu","aria-label":"Camera controls",children:[rr("div",{className:"gr-player__camera-title",children:"Camera"}),yo.map(p=>Qi("button",{className:ne("gr-player__camera-option",p.type===h&&"is-active"),type:"button",role:"menuitemradio","aria-checked":p.type===h,onClick:()=>c(p.type),children:[rr("span",{className:"gr-player__camera-label",children:p.label}),rr("span",{className:"gr-player__camera-hint",children:p.hint})]},p.type))]})]})};import{jsx as nr,jsxs as Lu}from"react/jsx-runtime";var Ki=({className:t})=>{let{gracia:e,presentation:r,xr:n}=Z(),{isSceneReady:i,isBlocking:s}=r,{enter:a}=n;if(s)return null;let o=e.xr.arSupported?xe.AR:e.xr.vrSupported?xe.VR:null;if(!o)return null;let l=o===xe.AR;return nr("div",{className:["gr-player__xr-actions",t].filter(Boolean).join(" "),children:nr(Ru,{active:e.mode===o,disabled:!i,icon:l?nr(Sr,{}):nr(Mr,{}),label:l?"View in AR":"Play in VR",mode:o,onEnter:a})})},Ru=({active:t,disabled:e,icon:r,label:n,mode:i,onEnter:s})=>Lu(he,{className:"gr-player__button--xr",onClick:e?void 0:()=>s(i),"aria-disabled":e||void 0,"aria-pressed":t||void 0,title:n,children:[nr("span",{children:n}),r]});import{jsx as Tt,jsxs as Ji}from"react/jsx-runtime";var ll=()=>{let{gracia:t,playlist:e,refs:r,presentation:n,shell:i}=Z(),{isBlocking:s}=n,{localFilesEnabled:a,openLocalFile:o,localLabel:l}=i,{hasInteracted:h,resetView:c}=Li(r.container,e.index,t.camera);return Ji("div",{className:"gr-player__top",children:[Ji("div",{className:"gr-player__top-left",children:[a&&Tt(Fe,{className:"gr-player__button--local",onClick:o,"aria-label":l,title:l,srLabel:"Open local file",children:Tt(Ie,{})}),Tt(Ki,{className:"gr-player__xr-actions--desktop"})]}),Ji("div",{className:"gr-player__top-right",children:[Tt(al,{}),Tt(Ki,{className:"gr-player__xr-actions--mobile"}),!s&&h&&Tt(he,{variant:"secondary",className:"gr-player__reset",onClick:c,children:"Reset View"})]})]})};import{jsx as es,jsxs as cl}from"react/jsx-runtime";var cn=()=>{let{presentation:t}=Z(),{isBlocking:e,toast:r}=t;return cl("div",{className:"gr-player__overlay",children:[es(ll,{}),!e&&cl("div",{className:"gr-player__bottom",children:[r&&es(Vn,{message:r.title}),es(ol,{})]})]})};import{jsx as Qe}from"react/jsx-runtime";var hl=({onExit:t})=>Qe(he,{className:"gr-player__xr-exit",onClick:t,children:"Back to 2D"}),pl=({onExit:t})=>Qe(at,{icon:Qe(Sr,{}),title:"Running in AR",body:"View the scene in AR mode on your device",action:Qe(hl,{onExit:t}),className:"gr-player__xr-active",role:"status",ariaLive:"polite"}),dl=({onExit:t})=>Qe(at,{icon:Qe(Mr,{}),title:"Running in VR",body:"Put on your VR-headset and explore the scene",action:Qe(hl,{onExit:t}),className:"gr-player__xr-active",role:"status",ariaLive:"polite"}),ts={ar:pl,vr:dl};import{Fragment as ku,jsx as Pt,jsxs as Au}from"react/jsx-runtime";var rs=()=>{let{gracia:t,presentation:e,xr:r}=Z(),{isBusy:n,isBlocking:i,playerError:s}=e,{retry:a}=e,{activeScreenMode:o,exit:l}=r,h=o?ts[o]:null;return Au(ku,{children:[n&&Pt(Un,{}),i&&s&&Pt(Xn,{title:s.title,body:s.body,detail:s.cause.message,action:s.recoverable?Pt(he,{className:"gr-player__state-action",onClick:a,children:"Try again"}):void 0}),h&&Pt(h,{onExit:l}),!n&&t.isRebuffering&&Pt("div",{className:"gr-player__rebuffer-spinner",children:Pt("div",{className:"gr-player__spinner"})})]})};import{useId as Iu}from"react";var ul='data:image/svg+xml,<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">%0A<g id="Frame 2087329768">%0A<path id="Vector" d="M3.58369 22L2 20.4163L10.4163 12L2 3.58369L3.58369 2L12 10.4163L20.4163 2L22 3.58369L13.5837 12L22 20.4163L20.4163 22L12 13.5837L3.58369 22Z" fill="%23E9F2FF" fill-opacity="0.3" style="fill:%23E9F2FF;fill:color(display-p3 0.9137 0.9490 1.0000);fill-opacity:0.3;"/>%0A</g>%0A</svg>%0A';import{jsx as Et,jsxs as ns}from"react/jsx-runtime";var is=()=>{let{gracia:t,scenario:e}=Z(),{prompt:r,secondsLeft:n,choiceTimeoutSec:i,choose:s,dismissPrompt:a}=e,o=Iu();return!r||ot(t.mode)?null:Et("div",{className:"gr-player__prompt",children:ns("div",{className:"gr-player__prompt-panel",role:"dialog","aria-modal":"true","aria-labelledby":o,children:[ns("div",{className:"gr-player__prompt-head",children:[Et("h2",{id:o,className:"gr-player__prompt-title",children:r.title||"Choose what happens next"}),r.isReopened&&Et("button",{type:"button",className:"gr-player__prompt-close",onClick:a,"aria-label":"Close",children:Et("img",{src:ul,width:"24",height:"24",alt:""})})]}),ns("div",{className:"gr-player__prompt-options",children:[n!==null&&Et("div",{className:"gr-player__prompt-countdown",style:{width:`${n/i*100}%`},"aria-hidden":"true"}),r.options.map(l=>Et("button",{type:"button",className:ne("gr-player__prompt-option",l.order===r.selected&&"is-selected"),onClick:()=>s(l.order),children:l.label},l.order))]})]})})};import{jsx as Ct,jsxs as Du}from"react/jsx-runtime";var zu=[],ir=Nu(function(e,r){let{controls:n=!0,className:i,style:s,children:a,sources:o=zu,...l}=e,h=fl(null),c=fl(null),{contextValue:p,gracia:u,playlist:d,openLocalFile:g,toggleFullscreen:m}=Hi({...l,sources:o},{root:h,container:c}),{presentation:f,shell:y}=p,{isBusy:_}=f,{isFullscreen:b}=y;return Fu(r,()=>({gracia:u,playlist:d,get cameraControlsType(){return u.camera.controlsType},play:()=>u.playback.play(),pause:()=>u.playback.pause(),seek:x=>u.playback.seek(x),open:x=>u.open(typeof x=="string"?{url:x,label:"Scene"}:x),close:()=>u.close(),next:()=>d.next(),prev:()=>d.prev(),goTo:x=>d.goTo(x),resetCamera:()=>u.camera.reset(),setCameraControls:x=>u.camera.setControls(x),setMode:x=>u.xr.setMode(x),toggleFullscreen:m,openLocalFile:g}),[u,g,d,m]),Ct(qn,{value:p,children:Du("section",{ref:h,className:ne("gr-player",i,{"gr-player--loading":_,"gr-player--ready":u.isContentReady,"gr-player--scenes-single":d.total<=1,"gr-player--scenes-multiple":d.total>1,"gr-player--fullscreen":b,"gr-player--error":f.isBlocking}),style:s,children:[Ct("div",{ref:c,className:"gr-player__canvas"}),Ct("input",{className:"gr-player__file-input",type:"file",...y.fileInputProps}),Ct(rs,{}),n&&Ct(cn,{}),Ct(is,{}),typeof a=="function"?a({gracia:u,playlist:d}):a]})})});import{createRef as Bu}from"react";import{flushSync as Gu}from"react-dom";import{createRoot as Vu}from"react-dom/client";import{jsx as Xu}from"react/jsx-runtime";function ml(t,e){let r=Bu(),n=Vu(t),i=e,s=!0,a=()=>{Gu(()=>{n.render(Xu(ir,{...i,ref:r}))})};return a(),{get player(){return r.current},update(o){s&&(i=o,a())},unmount(){s&&(s=!1,r.current?.close(),n.unmount())},async openLocalFile(){await r.current?.openLocalFile()}}}import{Box3 as Uu,BufferGeometry as qu,Float32BufferAttribute as Wu,Matrix4 as Hu,Mesh as Yu,MeshBasicMaterial as Zu,Sphere as $u,Vector3 as gl,Vector4 as yl}from"three";var hn=class extends Yu{#e;#i;#t=new Hu;#r=new yl;#n=new yl;#s=null;enableMesh=!1;constructor(e){let r=new qu;r.setAttribute("position",new Wu([0,0,0],3)),super(r,new Zu({colorWrite:!1,depthWrite:!1,transparent:!0})),this.#e=e,this.frustumCulled=!1,this.castShadow=!0,this.renderOrder=1/0,this.onBeforeRender=this.#h,this.onBeforeShadow=this.#o}get player(){return this.#e}dispose(){this.geometry.dispose(),this.material.dispose()}#o=(e,r,n,i)=>{this.enableMesh&&this.#l(e,i)};#h=(e,r,n)=>{let i=e.getContext(),s=e.xr,a=s?.isPresenting?s.getCamera():null,o=a?.cameras,l=Array.isArray(o)?o.indexOf(n):-1,h=o?.length>=2&&l>=0,c=this.#a(e,i,n,h);if(!c||c.width===0||c.height===0)return;let p=this.#d(e,i);if(this.updateWorldMatrix(!0,!1),h){let u=e.info?.render?.frame,d=u??s.getFrame?.()??null;(d!==null?this.#s===d:l>0)?this.#e.renderView({viewport:c,eye:l,mesh:this.enableMesh}):(this.#s=d,this.#e.frame({width:c.width,height:c.height,viewport:c,eye:l,mesh:this.enableMesh,model:this.matrixWorld.elements,listener:a.matrixWorld.elements,camera:{pose:o[0].matrixWorld.elements,projection:o[0].projectionMatrix.elements,rightPose:o[1].matrixWorld.elements,rightProjection:o[1].projectionMatrix.elements}}))}else this.#s=null,s?.isPresenting||n.updateMatrixWorld(),this.#e.frame({width:c.width,height:c.height,viewport:c,eye:0,mesh:this.enableMesh,model:this.matrixWorld.elements,listener:n.matrixWorld.elements,camera:{pose:n.matrixWorld.elements,projection:n.projectionMatrix.elements}});this.#p(e,p,c),this.#f()};#a(e,r,n,i){if(i&&n.viewport){let a=n.viewport;return{x:a.x,y:a.y,width:a.z,height:a.w}}if(e.getCurrentViewport){let a=e.getCurrentViewport(this.#r);return{x:a.x,y:a.y,width:a.z,height:a.w}}let s=r.getParameter(r.VIEWPORT);return s?{x:s[0],y:s[1],width:s[2],height:s[3]}:null}#l(e,r){let n=e.getContext(),i=this.#a(e,n,r,!1);if(!i||i.width===0||i.height===0)return;let s=this.#d(e,n);this.updateWorldMatrix(!0,!1),r.updateMatrixWorld(),this.#t.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this.#t.multiply(this.matrixWorld),n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL),n.depthMask(!0),this.#e.renderMesh(this.#t.elements,i),this.#p(e,s,i)}#d(e,r){let n=e.getScissorTest?e.getScissorTest():r.isEnabled?.(r.SCISSOR_TEST);return{rt:e.getRenderTarget?.()??null,face:e.getActiveCubeFace?.()??0,mip:e.getActiveMipmapLevel?.()??0,scissor:n?r.getParameter(r.SCISSOR_BOX):null}}#p(e,r,n){e.resetState(),r.rt&&e.setRenderTarget(r.rt,r.face,r.mip),e.state?.viewport?.(this.#r.set(n.x,n.y,n.width,n.height)),r.scissor&&(e.state?.scissor?.(this.#n.set(r.scissor[0],r.scissor[1],r.scissor[2],r.scissor[3])),e.state?.setScissorTest?.(!0))}#f(){let e=this.#e.objects?.[0]??null;if(e===this.#i||(this.frustumCulled=!1,this.#i=void 0,!this.#e.isReady))return;let r=this.#e.box?.();if(!r)return;let n=new Uu(new gl(...r.min),new gl(...r.max));this.geometry.boundingBox=n,this.geometry.boundingSphere=new $u,n.getBoundingSphere(this.geometry.boundingSphere),this.frustumCulled=!0,this.#i=e}};import{ByteType as ju,DepthTexture as Qu,Object3D as Ku,RenderTarget as Ju,RGBAFormat as e0,UnsignedIntType as t0,Vector2 as r0}from"three";var n0=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST,pn=class{#e;#i;#t;#r;#n=new r0;root=new Ku;constructor(e,r){this.#e=e,this.#i=navigator.gpu.getPreferredCanvasFormat(),this.#s(r.backend);let{x:n,y:i}=r.getDrawingBufferSize(this.#n);this.#r=new Qu,this.#r.type=t0;let s=new Ju(n||1,i||1);s.depthTexture=this.#r,this.#i==="bgra8unorm"&&(s.texture.format=e0,s.texture.type=ju,s.texture.internalFormat="bgra8unorm"),this.#t=s}get player(){return this.#e}render(e,r,n,i){let{x:s,y:a}=e.getDrawingBufferSize(this.#n);if(s===0||a===0)return;let o=this.#t,l=e.backend;(o.width!==s||o.height!==a)&&(o.setSize(s,a),this.#s(l)),e.setRenderTarget(o),e.render(r,n),e.setRenderTarget(null);let h=l.data.get(o.texture)?.texture,c=l.data.get(this.#r)?.texture;if(!h||!c||h.width!==s||h.height!==a)return;this.root.updateWorldMatrix(!0,!1),n.updateMatrixWorld(),this.#e.frame({width:s,height:a,color:h,depth:c,model:this.root.matrixWorld.elements,listener:n.matrixWorld.elements,camera:{pose:n.matrixWorld.elements,projection:n.projectionMatrix.elements}}),i&&(e.autoClearColor=!1,e.autoClearDepth=!0,e.autoClearStencil=!0,e.setRenderTarget(o),e.render(i,n),e.setRenderTarget(null),e.autoClearColor=!0);let p=l.context.getCurrentTexture();if(p.usage&GPUTextureUsage.COPY_DST&&p.width===s&&p.height===a){let u=l.device.createCommandEncoder();u.copyTextureToTexture({texture:h},{texture:p},[s,a,1]),l.device.queue.submit([u.finish()])}}dispose(){this.#t.dispose()}#s(e){e.context.configure({device:e.device,format:this.#i,alphaMode:"premultiplied",usage:n0})}};export{ut as BoundaryRenderer,Rt as ENV_PRESETS,Je as ExternalAudio,Bn as GRACIA_PLAYER_DEFAULT_CSS,et as GraciaApp,ir as GraciaReactPlayer,lr as GraciaSplats,bt as ModernControls,Se as PLAYBACK_SPEEDS,Wo as POLYGON_MAX_CORNERS,Ho as POLYGON_MAX_LAYERS,Vt as SCREEN_LOOK,qo as SECTOR_TILT_MAX,ht as SceneBoundary,st as SceneManipulator,hn as SplatsMesh,pn as SplatsRendererW3,Xe as WatchTime,nt as XRControls,it as XRInputReader,St as XROverlay,Ye as XR_LOOK,Ir as boundsShape,Ue as buildApiSources,cr as envCoefsFromPreset,gr as fetchStreamingMetadata,Rr as installGraciaPlayerStyles,ri as isValidBounds,tt as loadGraciaModule,tt as loadGraciaPlayer,ml as mountGraciaPlayer,fr as screenView,Or as sectorApexShift,br as useGraciaPlayer,wr as useGraciaPlaylist,Qs as watchTime};
