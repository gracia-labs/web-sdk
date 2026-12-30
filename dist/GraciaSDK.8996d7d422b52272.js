var Cc=Object.defineProperty;var br=(t,e)=>{for(var r in e)Cc(t,r,{get:e[r],enumerable:!0})};var _r=class{#e;#n;#t;#r=null;#i=null;#s=null;#o=null;#c=!1;enableMesh=!1;constructor(e,r,n){this.#e=e,this.#n=r,this.#t=n,this.#p(),this.#l()}get player(){return this.#e}set entity(e){if(this.#i?.node?.destroy(),this.#i=null,this.#r=e,!e)return;let r=new this.#n.root.constructor("_SplatShadow",this.#n);r.addComponent("render",{type:"box",castShadows:!0,receiveShadows:!1});let n=r.render.meshInstances[0];n.visible=!1,n.cull=!1,e.addChild(r),this.#i=n}get entity(){return this.#r}dispose(){this.#i?.node?.destroy(),this.#i=null,this.#o&&(this.#n.renderer.setMeshInstanceMatrices=this.#o[0],this.#n.graphicsDevice.draw=this.#o[1],this.#o=null)}[Symbol.dispose](){this.dispose()}renderFrame(){let e=this.#n.graphicsDevice,r=e.width,n=e.height;if(!r||!n)return;let i=this.#r?.getWorldTransform().data,s=this.#t?.getWorldTransform().data,o=this.#t?.camera?.projectionMatrix.data;this.#e.beginFrame({width:r,height:n,mesh:this.enableMesh,...i?{model:i}:{},...s&&o?{camera:{pose:s,projection:o},listener:s}:{}}),this.#e.draw({viewport:{x:0,y:0,width:r,height:n},eye:0,writeMeshDepth:this.enableMesh}),this.#p()}#l(){let{renderer:e,graphicsDevice:r}=this.#n,n=e.setMeshInstanceMatrices,i=r.draw;this.#o=[n,i];let s=this;e.setMeshInstanceMatrices=function(...o){return o[0]===s.#i&&(s.#c=!0),n.apply(this,o)},r.draw=function(...o){let a=s.#c;if(s.#c=!1,a){s.enableMesh&&s.#e.isReady&&s.#a();return}return i.apply(this,o)}}#a(){let e=this.#n.graphicsDevice,r=e.gl,n=r.getParameter(r.VIEWPORT),i=e.scope.resolve("matrix_viewProjection").value;!i||!n||(this.#s||(this.#s=new(this.#r.getWorldTransform()).constructor),this.#s.data.set(i),this.#s.mul(this.#r.getWorldTransform()),this.#e.drawMesh({mvp:this.#s.data,viewport:{x:n[0],y:n[1],width:n[2],height:n[3]}}),this.#p())}#p(){let e=this.#n.graphicsDevice;e.shader=null,e.boundVao=null,e.textureUnit=-1;let r=e.textureUnits;if(r)for(let n=0;n<r.length;n++)r[n][0]=r[n][1]=r[n][2]=null}};var Dt={daylight:{ambient:[3.62,3.54,3.37],topDown:[.5,.45,.4]},cloudy:{ambient:[3.19,3.26,3.44],topDown:[.05,.05,.07]},sunset:{ambient:[4.08,3.01,1.95],topDown:[.25,.12,.02],frontBack:[.15,.06,0],leftRight:[-.3,-.12,0]},indoor:{ambient:[3.72,3.37,2.84],topDown:[.3,.25,.15]},shade:{ambient:[3.12,3.3,3.72],topDown:[.1,.15,.3]},night:{ambient:[2.48,2.66,3.01],topDown:[.08,.1,.15]},off:null};function wr(t,e=1){let r=new Float32Array(16);return r.set(t.ambient,0),r[3]=e,r.set(t.topDown,4),t.frontBack&&r.set(t.frontBack,8),t.leftRight&&r.set(t.leftRight,12),r}var D=1e-6,j=typeof Float32Array<"u"?Float32Array:Array,Fe=Math.random;var V0=Math.PI/180;Math.hypot||(Math.hypot=function(){for(var t=0,e=arguments.length;e--;)t+=arguments[e]*arguments[e];return Math.sqrt(t)});var Ne={};br(Ne,{add:()=>Qc,adjoint:()=>zc,clone:()=>kc,copy:()=>Ac,create:()=>An,determinant:()=>Bc,equals:()=>rh,exactEquals:()=>th,frob:()=>Kc,fromMat2d:()=>Hc,fromMat4:()=>Lc,fromQuat:()=>Yc,fromRotation:()=>Wc,fromScaling:()=>qc,fromTranslation:()=>Vc,fromValues:()=>Oc,identity:()=>Fc,invert:()=>Dc,mul:()=>nh,multiply:()=>Xs,multiplyScalar:()=>Jc,multiplyScalarAndAdd:()=>eh,normalFromMat4:()=>$c,projection:()=>jc,rotate:()=>Uc,scale:()=>Xc,set:()=>Ic,str:()=>Zc,sub:()=>ih,subtract:()=>Vs,translate:()=>Gc,transpose:()=>Nc});function An(){var t=new j(9);return j!=Float32Array&&(t[1]=0,t[2]=0,t[3]=0,t[5]=0,t[6]=0,t[7]=0),t[0]=1,t[4]=1,t[8]=1,t}function Lc(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[4],t[4]=e[5],t[5]=e[6],t[6]=e[8],t[7]=e[9],t[8]=e[10],t}function kc(t){var e=new j(9);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function Ac(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function Oc(t,e,r,n,i,s,o,a,l){var h=new j(9);return h[0]=t,h[1]=e,h[2]=r,h[3]=n,h[4]=i,h[5]=s,h[6]=o,h[7]=a,h[8]=l,h}function Ic(t,e,r,n,i,s,o,a,l,h){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t[4]=s,t[5]=o,t[6]=a,t[7]=l,t[8]=h,t}function Fc(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function Nc(t,e){if(t===e){var r=e[1],n=e[2],i=e[5];t[1]=e[3],t[2]=e[6],t[3]=r,t[5]=e[7],t[6]=n,t[7]=i}else t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8];return t}function Dc(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],p=c*o-a*h,d=-c*s+a*l,u=h*s-o*l,m=r*p+n*d+i*u;return m?(m=1/m,t[0]=p*m,t[1]=(-c*n+i*h)*m,t[2]=(a*n-i*o)*m,t[3]=d*m,t[4]=(c*r-i*l)*m,t[5]=(-a*r+i*s)*m,t[6]=u*m,t[7]=(-h*r+n*l)*m,t[8]=(o*r-n*s)*m,t):null}function zc(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t[0]=o*c-a*h,t[1]=i*h-n*c,t[2]=n*a-i*o,t[3]=a*l-s*c,t[4]=r*c-i*l,t[5]=i*s-r*a,t[6]=s*h-o*l,t[7]=n*l-r*h,t[8]=r*o-n*s,t}function Bc(t){var e=t[0],r=t[1],n=t[2],i=t[3],s=t[4],o=t[5],a=t[6],l=t[7],h=t[8];return e*(h*s-o*l)+r*(-h*i+o*a)+n*(l*i-s*a)}function Xs(t,e,r){var n=e[0],i=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=r[0],u=r[1],m=r[2],f=r[3],g=r[4],y=r[5],v=r[6],_=r[7],w=r[8];return t[0]=d*n+u*o+m*h,t[1]=d*i+u*a+m*c,t[2]=d*s+u*l+m*p,t[3]=f*n+g*o+y*h,t[4]=f*i+g*a+y*c,t[5]=f*s+g*l+y*p,t[6]=v*n+_*o+w*h,t[7]=v*i+_*a+w*c,t[8]=v*s+_*l+w*p,t}function Gc(t,e,r){var n=e[0],i=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=r[0],u=r[1];return t[0]=n,t[1]=i,t[2]=s,t[3]=o,t[4]=a,t[5]=l,t[6]=d*n+u*o+h,t[7]=d*i+u*a+c,t[8]=d*s+u*l+p,t}function Uc(t,e,r){var n=e[0],i=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=Math.sin(r),u=Math.cos(r);return t[0]=u*n+d*o,t[1]=u*i+d*a,t[2]=u*s+d*l,t[3]=u*o-d*n,t[4]=u*a-d*i,t[5]=u*l-d*s,t[6]=h,t[7]=c,t[8]=p,t}function Xc(t,e,r){var n=r[0],i=r[1];return t[0]=n*e[0],t[1]=n*e[1],t[2]=n*e[2],t[3]=i*e[3],t[4]=i*e[4],t[5]=i*e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function Vc(t,e){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=e[0],t[7]=e[1],t[8]=1,t}function Wc(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=r,t[2]=0,t[3]=-r,t[4]=n,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function qc(t,e){return t[0]=e[0],t[1]=0,t[2]=0,t[3]=0,t[4]=e[1],t[5]=0,t[6]=0,t[7]=0,t[8]=1,t}function Hc(t,e){return t[0]=e[0],t[1]=e[1],t[2]=0,t[3]=e[2],t[4]=e[3],t[5]=0,t[6]=e[4],t[7]=e[5],t[8]=1,t}function Yc(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=r+r,a=n+n,l=i+i,h=r*o,c=n*o,p=n*a,d=i*o,u=i*a,m=i*l,f=s*o,g=s*a,y=s*l;return t[0]=1-p-m,t[3]=c-y,t[6]=d+g,t[1]=c+y,t[4]=1-h-m,t[7]=u-f,t[2]=d-g,t[5]=u+f,t[8]=1-h-p,t}function $c(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],p=e[9],d=e[10],u=e[11],m=e[12],f=e[13],g=e[14],y=e[15],v=r*a-n*o,_=r*l-i*o,w=r*h-s*o,x=n*l-i*a,b=n*h-s*a,L=i*h-s*l,O=c*f-p*m,C=c*g-d*m,B=c*y-u*m,G=p*g-d*f,P=p*y-u*f,S=d*y-u*g,E=v*S-_*P+w*G+x*B-b*C+L*O;return E?(E=1/E,t[0]=(a*S-l*P+h*G)*E,t[1]=(l*B-o*S-h*C)*E,t[2]=(o*P-a*B+h*O)*E,t[3]=(i*P-n*S-s*G)*E,t[4]=(r*S-i*B+s*C)*E,t[5]=(n*B-r*P-s*O)*E,t[6]=(f*L-g*b+y*x)*E,t[7]=(g*w-m*L-y*_)*E,t[8]=(m*b-f*w+y*v)*E,t):null}function jc(t,e,r){return t[0]=2/e,t[1]=0,t[2]=0,t[3]=0,t[4]=-2/r,t[5]=0,t[6]=-1,t[7]=1,t[8]=1,t}function Zc(t){return"mat3("+t[0]+", "+t[1]+", "+t[2]+", "+t[3]+", "+t[4]+", "+t[5]+", "+t[6]+", "+t[7]+", "+t[8]+")"}function Kc(t){return Math.hypot(t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8])}function Qc(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t[4]=e[4]+r[4],t[5]=e[5]+r[5],t[6]=e[6]+r[6],t[7]=e[7]+r[7],t[8]=e[8]+r[8],t}function Vs(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t[3]=e[3]-r[3],t[4]=e[4]-r[4],t[5]=e[5]-r[5],t[6]=e[6]-r[6],t[7]=e[7]-r[7],t[8]=e[8]-r[8],t}function Jc(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t[4]=e[4]*r,t[5]=e[5]*r,t[6]=e[6]*r,t[7]=e[7]*r,t[8]=e[8]*r,t}function eh(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t[3]=e[3]+r[3]*n,t[4]=e[4]+r[4]*n,t[5]=e[5]+r[5]*n,t[6]=e[6]+r[6]*n,t[7]=e[7]+r[7]*n,t[8]=e[8]+r[8]*n,t}function th(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]&&t[4]===e[4]&&t[5]===e[5]&&t[6]===e[6]&&t[7]===e[7]&&t[8]===e[8]}function rh(t,e){var r=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],p=e[0],d=e[1],u=e[2],m=e[3],f=e[4],g=e[5],y=e[6],v=e[7],_=e[8];return Math.abs(r-p)<=D*Math.max(1,Math.abs(r),Math.abs(p))&&Math.abs(n-d)<=D*Math.max(1,Math.abs(n),Math.abs(d))&&Math.abs(i-u)<=D*Math.max(1,Math.abs(i),Math.abs(u))&&Math.abs(s-m)<=D*Math.max(1,Math.abs(s),Math.abs(m))&&Math.abs(o-f)<=D*Math.max(1,Math.abs(o),Math.abs(f))&&Math.abs(a-g)<=D*Math.max(1,Math.abs(a),Math.abs(g))&&Math.abs(l-y)<=D*Math.max(1,Math.abs(l),Math.abs(y))&&Math.abs(h-v)<=D*Math.max(1,Math.abs(h),Math.abs(v))&&Math.abs(c-_)<=D*Math.max(1,Math.abs(c),Math.abs(_))}var nh=Xs,ih=Vs;var A={};br(A,{add:()=>Xh,adjoint:()=>uh,clone:()=>oh,copy:()=>ah,create:()=>sh,determinant:()=>dh,equals:()=>Hh,exactEquals:()=>qh,frob:()=>Uh,fromQuat:()=>kh,fromQuat2:()=>Ph,fromRotation:()=>wh,fromRotationTranslation:()=>Hs,fromRotationTranslationScale:()=>Ch,fromRotationTranslationScaleOrigin:()=>Lh,fromScaling:()=>_h,fromTranslation:()=>bh,fromValues:()=>lh,fromXRotation:()=>Sh,fromYRotation:()=>Mh,fromZRotation:()=>Th,frustum:()=>Ah,getRotation:()=>Rh,getScaling:()=>Ys,getTranslation:()=>Eh,identity:()=>Ws,invert:()=>ph,lookAt:()=>zh,mul:()=>Yh,multiply:()=>qs,multiplyScalar:()=>Vh,multiplyScalarAndAdd:()=>Wh,ortho:()=>Nh,orthoNO:()=>js,orthoZO:()=>Dh,perspective:()=>Oh,perspectiveFromFieldOfView:()=>Fh,perspectiveNO:()=>$s,perspectiveZO:()=>Ih,rotate:()=>mh,rotateX:()=>yh,rotateY:()=>xh,rotateZ:()=>vh,scale:()=>gh,set:()=>ch,str:()=>Gh,sub:()=>$h,subtract:()=>Zs,targetTo:()=>Bh,translate:()=>fh,transpose:()=>hh});function sh(){var t=new j(16);return j!=Float32Array&&(t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0),t[0]=1,t[5]=1,t[10]=1,t[15]=1,t}function oh(t){var e=new j(16);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function ah(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function lh(t,e,r,n,i,s,o,a,l,h,c,p,d,u,m,f){var g=new j(16);return g[0]=t,g[1]=e,g[2]=r,g[3]=n,g[4]=i,g[5]=s,g[6]=o,g[7]=a,g[8]=l,g[9]=h,g[10]=c,g[11]=p,g[12]=d,g[13]=u,g[14]=m,g[15]=f,g}function ch(t,e,r,n,i,s,o,a,l,h,c,p,d,u,m,f,g){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t[4]=s,t[5]=o,t[6]=a,t[7]=l,t[8]=h,t[9]=c,t[10]=p,t[11]=d,t[12]=u,t[13]=m,t[14]=f,t[15]=g,t}function Ws(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function hh(t,e){if(t===e){var r=e[1],n=e[2],i=e[3],s=e[6],o=e[7],a=e[11];t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=r,t[6]=e[9],t[7]=e[13],t[8]=n,t[9]=s,t[11]=e[14],t[12]=i,t[13]=o,t[14]=a}else t[0]=e[0],t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=e[1],t[5]=e[5],t[6]=e[9],t[7]=e[13],t[8]=e[2],t[9]=e[6],t[10]=e[10],t[11]=e[14],t[12]=e[3],t[13]=e[7],t[14]=e[11],t[15]=e[15];return t}function ph(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],p=e[9],d=e[10],u=e[11],m=e[12],f=e[13],g=e[14],y=e[15],v=r*a-n*o,_=r*l-i*o,w=r*h-s*o,x=n*l-i*a,b=n*h-s*a,L=i*h-s*l,O=c*f-p*m,C=c*g-d*m,B=c*y-u*m,G=p*g-d*f,P=p*y-u*f,S=d*y-u*g,E=v*S-_*P+w*G+x*B-b*C+L*O;return E?(E=1/E,t[0]=(a*S-l*P+h*G)*E,t[1]=(i*P-n*S-s*G)*E,t[2]=(f*L-g*b+y*x)*E,t[3]=(d*b-p*L-u*x)*E,t[4]=(l*B-o*S-h*C)*E,t[5]=(r*S-i*B+s*C)*E,t[6]=(g*w-m*L-y*_)*E,t[7]=(c*L-d*w+u*_)*E,t[8]=(o*P-a*B+h*O)*E,t[9]=(n*B-r*P-s*O)*E,t[10]=(m*b-f*w+y*v)*E,t[11]=(p*w-c*b-u*v)*E,t[12]=(a*C-o*G-l*O)*E,t[13]=(r*G-n*C+i*O)*E,t[14]=(f*_-m*x-g*v)*E,t[15]=(c*x-p*_+d*v)*E,t):null}function uh(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],p=e[9],d=e[10],u=e[11],m=e[12],f=e[13],g=e[14],y=e[15];return t[0]=a*(d*y-u*g)-p*(l*y-h*g)+f*(l*u-h*d),t[1]=-(n*(d*y-u*g)-p*(i*y-s*g)+f*(i*u-s*d)),t[2]=n*(l*y-h*g)-a*(i*y-s*g)+f*(i*h-s*l),t[3]=-(n*(l*u-h*d)-a*(i*u-s*d)+p*(i*h-s*l)),t[4]=-(o*(d*y-u*g)-c*(l*y-h*g)+m*(l*u-h*d)),t[5]=r*(d*y-u*g)-c*(i*y-s*g)+m*(i*u-s*d),t[6]=-(r*(l*y-h*g)-o*(i*y-s*g)+m*(i*h-s*l)),t[7]=r*(l*u-h*d)-o*(i*u-s*d)+c*(i*h-s*l),t[8]=o*(p*y-u*f)-c*(a*y-h*f)+m*(a*u-h*p),t[9]=-(r*(p*y-u*f)-c*(n*y-s*f)+m*(n*u-s*p)),t[10]=r*(a*y-h*f)-o*(n*y-s*f)+m*(n*h-s*a),t[11]=-(r*(a*u-h*p)-o*(n*u-s*p)+c*(n*h-s*a)),t[12]=-(o*(p*g-d*f)-c*(a*g-l*f)+m*(a*d-l*p)),t[13]=r*(p*g-d*f)-c*(n*g-i*f)+m*(n*d-i*p),t[14]=-(r*(a*g-l*f)-o*(n*g-i*f)+m*(n*l-i*a)),t[15]=r*(a*d-l*p)-o*(n*d-i*p)+c*(n*l-i*a),t}function dh(t){var e=t[0],r=t[1],n=t[2],i=t[3],s=t[4],o=t[5],a=t[6],l=t[7],h=t[8],c=t[9],p=t[10],d=t[11],u=t[12],m=t[13],f=t[14],g=t[15],y=e*o-r*s,v=e*a-n*s,_=e*l-i*s,w=r*a-n*o,x=r*l-i*o,b=n*l-i*a,L=h*m-c*u,O=h*f-p*u,C=h*g-d*u,B=c*f-p*m,G=c*g-d*m,P=p*g-d*f;return y*P-v*G+_*B+w*C-x*O+b*L}function qs(t,e,r){var n=e[0],i=e[1],s=e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=e[8],d=e[9],u=e[10],m=e[11],f=e[12],g=e[13],y=e[14],v=e[15],_=r[0],w=r[1],x=r[2],b=r[3];return t[0]=_*n+w*a+x*p+b*f,t[1]=_*i+w*l+x*d+b*g,t[2]=_*s+w*h+x*u+b*y,t[3]=_*o+w*c+x*m+b*v,_=r[4],w=r[5],x=r[6],b=r[7],t[4]=_*n+w*a+x*p+b*f,t[5]=_*i+w*l+x*d+b*g,t[6]=_*s+w*h+x*u+b*y,t[7]=_*o+w*c+x*m+b*v,_=r[8],w=r[9],x=r[10],b=r[11],t[8]=_*n+w*a+x*p+b*f,t[9]=_*i+w*l+x*d+b*g,t[10]=_*s+w*h+x*u+b*y,t[11]=_*o+w*c+x*m+b*v,_=r[12],w=r[13],x=r[14],b=r[15],t[12]=_*n+w*a+x*p+b*f,t[13]=_*i+w*l+x*d+b*g,t[14]=_*s+w*h+x*u+b*y,t[15]=_*o+w*c+x*m+b*v,t}function fh(t,e,r){var n=r[0],i=r[1],s=r[2],o,a,l,h,c,p,d,u,m,f,g,y;return e===t?(t[12]=e[0]*n+e[4]*i+e[8]*s+e[12],t[13]=e[1]*n+e[5]*i+e[9]*s+e[13],t[14]=e[2]*n+e[6]*i+e[10]*s+e[14],t[15]=e[3]*n+e[7]*i+e[11]*s+e[15]):(o=e[0],a=e[1],l=e[2],h=e[3],c=e[4],p=e[5],d=e[6],u=e[7],m=e[8],f=e[9],g=e[10],y=e[11],t[0]=o,t[1]=a,t[2]=l,t[3]=h,t[4]=c,t[5]=p,t[6]=d,t[7]=u,t[8]=m,t[9]=f,t[10]=g,t[11]=y,t[12]=o*n+c*i+m*s+e[12],t[13]=a*n+p*i+f*s+e[13],t[14]=l*n+d*i+g*s+e[14],t[15]=h*n+u*i+y*s+e[15]),t}function gh(t,e,r){var n=r[0],i=r[1],s=r[2];return t[0]=e[0]*n,t[1]=e[1]*n,t[2]=e[2]*n,t[3]=e[3]*n,t[4]=e[4]*i,t[5]=e[5]*i,t[6]=e[6]*i,t[7]=e[7]*i,t[8]=e[8]*s,t[9]=e[9]*s,t[10]=e[10]*s,t[11]=e[11]*s,t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function mh(t,e,r,n){var i=n[0],s=n[1],o=n[2],a=Math.hypot(i,s,o),l,h,c,p,d,u,m,f,g,y,v,_,w,x,b,L,O,C,B,G,P,S,E,U;return a<D?null:(a=1/a,i*=a,s*=a,o*=a,l=Math.sin(r),h=Math.cos(r),c=1-h,p=e[0],d=e[1],u=e[2],m=e[3],f=e[4],g=e[5],y=e[6],v=e[7],_=e[8],w=e[9],x=e[10],b=e[11],L=i*i*c+h,O=s*i*c+o*l,C=o*i*c-s*l,B=i*s*c-o*l,G=s*s*c+h,P=o*s*c+i*l,S=i*o*c+s*l,E=s*o*c-i*l,U=o*o*c+h,t[0]=p*L+f*O+_*C,t[1]=d*L+g*O+w*C,t[2]=u*L+y*O+x*C,t[3]=m*L+v*O+b*C,t[4]=p*B+f*G+_*P,t[5]=d*B+g*G+w*P,t[6]=u*B+y*G+x*P,t[7]=m*B+v*G+b*P,t[8]=p*S+f*E+_*U,t[9]=d*S+g*E+w*U,t[10]=u*S+y*E+x*U,t[11]=m*S+v*E+b*U,e!==t&&(t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t)}function yh(t,e,r){var n=Math.sin(r),i=Math.cos(r),s=e[4],o=e[5],a=e[6],l=e[7],h=e[8],c=e[9],p=e[10],d=e[11];return e!==t&&(t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[4]=s*i+h*n,t[5]=o*i+c*n,t[6]=a*i+p*n,t[7]=l*i+d*n,t[8]=h*i-s*n,t[9]=c*i-o*n,t[10]=p*i-a*n,t[11]=d*i-l*n,t}function xh(t,e,r){var n=Math.sin(r),i=Math.cos(r),s=e[0],o=e[1],a=e[2],l=e[3],h=e[8],c=e[9],p=e[10],d=e[11];return e!==t&&(t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*i-h*n,t[1]=o*i-c*n,t[2]=a*i-p*n,t[3]=l*i-d*n,t[8]=s*n+h*i,t[9]=o*n+c*i,t[10]=a*n+p*i,t[11]=l*n+d*i,t}function vh(t,e,r){var n=Math.sin(r),i=Math.cos(r),s=e[0],o=e[1],a=e[2],l=e[3],h=e[4],c=e[5],p=e[6],d=e[7];return e!==t&&(t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*i+h*n,t[1]=o*i+c*n,t[2]=a*i+p*n,t[3]=l*i+d*n,t[4]=h*i-s*n,t[5]=c*i-o*n,t[6]=p*i-a*n,t[7]=d*i-l*n,t}function bh(t,e){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=e[0],t[13]=e[1],t[14]=e[2],t[15]=1,t}function _h(t,e){return t[0]=e[0],t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=e[1],t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=e[2],t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function wh(t,e,r){var n=r[0],i=r[1],s=r[2],o=Math.hypot(n,i,s),a,l,h;return o<D?null:(o=1/o,n*=o,i*=o,s*=o,a=Math.sin(e),l=Math.cos(e),h=1-l,t[0]=n*n*h+l,t[1]=i*n*h+s*a,t[2]=s*n*h-i*a,t[3]=0,t[4]=n*i*h-s*a,t[5]=i*i*h+l,t[6]=s*i*h+n*a,t[7]=0,t[8]=n*s*h+i*a,t[9]=i*s*h-n*a,t[10]=s*s*h+l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t)}function Sh(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=n,t[6]=r,t[7]=0,t[8]=0,t[9]=-r,t[10]=n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Mh(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=0,t[2]=-r,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=r,t[9]=0,t[10]=n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Th(t,e){var r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=r,t[2]=0,t[3]=0,t[4]=-r,t[5]=n,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Hs(t,e,r){var n=e[0],i=e[1],s=e[2],o=e[3],a=n+n,l=i+i,h=s+s,c=n*a,p=n*l,d=n*h,u=i*l,m=i*h,f=s*h,g=o*a,y=o*l,v=o*h;return t[0]=1-(u+f),t[1]=p+v,t[2]=d-y,t[3]=0,t[4]=p-v,t[5]=1-(c+f),t[6]=m+g,t[7]=0,t[8]=d+y,t[9]=m-g,t[10]=1-(c+u),t[11]=0,t[12]=r[0],t[13]=r[1],t[14]=r[2],t[15]=1,t}function Ph(t,e){var r=new j(3),n=-e[0],i=-e[1],s=-e[2],o=e[3],a=e[4],l=e[5],h=e[6],c=e[7],p=n*n+i*i+s*s+o*o;return p>0?(r[0]=(a*o+c*n+l*s-h*i)*2/p,r[1]=(l*o+c*i+h*n-a*s)*2/p,r[2]=(h*o+c*s+a*i-l*n)*2/p):(r[0]=(a*o+c*n+l*s-h*i)*2,r[1]=(l*o+c*i+h*n-a*s)*2,r[2]=(h*o+c*s+a*i-l*n)*2),Hs(t,e,r),t}function Eh(t,e){return t[0]=e[12],t[1]=e[13],t[2]=e[14],t}function Ys(t,e){var r=e[0],n=e[1],i=e[2],s=e[4],o=e[5],a=e[6],l=e[8],h=e[9],c=e[10];return t[0]=Math.hypot(r,n,i),t[1]=Math.hypot(s,o,a),t[2]=Math.hypot(l,h,c),t}function Rh(t,e){var r=new j(3);Ys(r,e);var n=1/r[0],i=1/r[1],s=1/r[2],o=e[0]*n,a=e[1]*i,l=e[2]*s,h=e[4]*n,c=e[5]*i,p=e[6]*s,d=e[8]*n,u=e[9]*i,m=e[10]*s,f=o+c+m,g=0;return f>0?(g=Math.sqrt(f+1)*2,t[3]=.25*g,t[0]=(p-u)/g,t[1]=(d-l)/g,t[2]=(a-h)/g):o>c&&o>m?(g=Math.sqrt(1+o-c-m)*2,t[3]=(p-u)/g,t[0]=.25*g,t[1]=(a+h)/g,t[2]=(d+l)/g):c>m?(g=Math.sqrt(1+c-o-m)*2,t[3]=(d-l)/g,t[0]=(a+h)/g,t[1]=.25*g,t[2]=(p+u)/g):(g=Math.sqrt(1+m-o-c)*2,t[3]=(a-h)/g,t[0]=(d+l)/g,t[1]=(p+u)/g,t[2]=.25*g),t}function Ch(t,e,r,n){var i=e[0],s=e[1],o=e[2],a=e[3],l=i+i,h=s+s,c=o+o,p=i*l,d=i*h,u=i*c,m=s*h,f=s*c,g=o*c,y=a*l,v=a*h,_=a*c,w=n[0],x=n[1],b=n[2];return t[0]=(1-(m+g))*w,t[1]=(d+_)*w,t[2]=(u-v)*w,t[3]=0,t[4]=(d-_)*x,t[5]=(1-(p+g))*x,t[6]=(f+y)*x,t[7]=0,t[8]=(u+v)*b,t[9]=(f-y)*b,t[10]=(1-(p+m))*b,t[11]=0,t[12]=r[0],t[13]=r[1],t[14]=r[2],t[15]=1,t}function Lh(t,e,r,n,i){var s=e[0],o=e[1],a=e[2],l=e[3],h=s+s,c=o+o,p=a+a,d=s*h,u=s*c,m=s*p,f=o*c,g=o*p,y=a*p,v=l*h,_=l*c,w=l*p,x=n[0],b=n[1],L=n[2],O=i[0],C=i[1],B=i[2],G=(1-(f+y))*x,P=(u+w)*x,S=(m-_)*x,E=(u-w)*b,U=(1-(d+y))*b,Y=(g+v)*b,H=(m+_)*L,I=(g-v)*L,W=(1-(d+f))*L;return t[0]=G,t[1]=P,t[2]=S,t[3]=0,t[4]=E,t[5]=U,t[6]=Y,t[7]=0,t[8]=H,t[9]=I,t[10]=W,t[11]=0,t[12]=r[0]+O-(G*O+E*C+H*B),t[13]=r[1]+C-(P*O+U*C+I*B),t[14]=r[2]+B-(S*O+Y*C+W*B),t[15]=1,t}function kh(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=r+r,a=n+n,l=i+i,h=r*o,c=n*o,p=n*a,d=i*o,u=i*a,m=i*l,f=s*o,g=s*a,y=s*l;return t[0]=1-p-m,t[1]=c+y,t[2]=d-g,t[3]=0,t[4]=c-y,t[5]=1-h-m,t[6]=u+f,t[7]=0,t[8]=d+g,t[9]=u-f,t[10]=1-h-p,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Ah(t,e,r,n,i,s,o){var a=1/(r-e),l=1/(i-n),h=1/(s-o);return t[0]=s*2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s*2*l,t[6]=0,t[7]=0,t[8]=(r+e)*a,t[9]=(i+n)*l,t[10]=(o+s)*h,t[11]=-1,t[12]=0,t[13]=0,t[14]=o*s*2*h,t[15]=0,t}function $s(t,e,r,n,i){var s=1/Math.tan(e/2),o;return t[0]=s/r,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,i!=null&&i!==1/0?(o=1/(n-i),t[10]=(i+n)*o,t[14]=2*i*n*o):(t[10]=-1,t[14]=-2*n),t}var Oh=$s;function Ih(t,e,r,n,i){var s=1/Math.tan(e/2),o;return t[0]=s/r,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,i!=null&&i!==1/0?(o=1/(n-i),t[10]=i*o,t[14]=i*n*o):(t[10]=-1,t[14]=-n),t}function Fh(t,e,r,n){var i=Math.tan(e.upDegrees*Math.PI/180),s=Math.tan(e.downDegrees*Math.PI/180),o=Math.tan(e.leftDegrees*Math.PI/180),a=Math.tan(e.rightDegrees*Math.PI/180),l=2/(o+a),h=2/(i+s);return t[0]=l,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=h,t[6]=0,t[7]=0,t[8]=-((o-a)*l*.5),t[9]=(i-s)*h*.5,t[10]=n/(r-n),t[11]=-1,t[12]=0,t[13]=0,t[14]=n*r/(r-n),t[15]=0,t}function js(t,e,r,n,i,s,o){var a=1/(e-r),l=1/(n-i),h=1/(s-o);return t[0]=-2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*l,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=2*h,t[11]=0,t[12]=(e+r)*a,t[13]=(i+n)*l,t[14]=(o+s)*h,t[15]=1,t}var Nh=js;function Dh(t,e,r,n,i,s,o){var a=1/(e-r),l=1/(n-i),h=1/(s-o);return t[0]=-2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*l,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=h,t[11]=0,t[12]=(e+r)*a,t[13]=(i+n)*l,t[14]=s*h,t[15]=1,t}function zh(t,e,r,n){var i,s,o,a,l,h,c,p,d,u,m=e[0],f=e[1],g=e[2],y=n[0],v=n[1],_=n[2],w=r[0],x=r[1],b=r[2];return Math.abs(m-w)<D&&Math.abs(f-x)<D&&Math.abs(g-b)<D?Ws(t):(c=m-w,p=f-x,d=g-b,u=1/Math.hypot(c,p,d),c*=u,p*=u,d*=u,i=v*d-_*p,s=_*c-y*d,o=y*p-v*c,u=Math.hypot(i,s,o),u?(u=1/u,i*=u,s*=u,o*=u):(i=0,s=0,o=0),a=p*o-d*s,l=d*i-c*o,h=c*s-p*i,u=Math.hypot(a,l,h),u?(u=1/u,a*=u,l*=u,h*=u):(a=0,l=0,h=0),t[0]=i,t[1]=a,t[2]=c,t[3]=0,t[4]=s,t[5]=l,t[6]=p,t[7]=0,t[8]=o,t[9]=h,t[10]=d,t[11]=0,t[12]=-(i*m+s*f+o*g),t[13]=-(a*m+l*f+h*g),t[14]=-(c*m+p*f+d*g),t[15]=1,t)}function Bh(t,e,r,n){var i=e[0],s=e[1],o=e[2],a=n[0],l=n[1],h=n[2],c=i-r[0],p=s-r[1],d=o-r[2],u=c*c+p*p+d*d;u>0&&(u=1/Math.sqrt(u),c*=u,p*=u,d*=u);var m=l*d-h*p,f=h*c-a*d,g=a*p-l*c;return u=m*m+f*f+g*g,u>0&&(u=1/Math.sqrt(u),m*=u,f*=u,g*=u),t[0]=m,t[1]=f,t[2]=g,t[3]=0,t[4]=p*g-d*f,t[5]=d*m-c*g,t[6]=c*f-p*m,t[7]=0,t[8]=c,t[9]=p,t[10]=d,t[11]=0,t[12]=i,t[13]=s,t[14]=o,t[15]=1,t}function Gh(t){return"mat4("+t[0]+", "+t[1]+", "+t[2]+", "+t[3]+", "+t[4]+", "+t[5]+", "+t[6]+", "+t[7]+", "+t[8]+", "+t[9]+", "+t[10]+", "+t[11]+", "+t[12]+", "+t[13]+", "+t[14]+", "+t[15]+")"}function Uh(t){return Math.hypot(t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8],t[9],t[10],t[11],t[12],t[13],t[14],t[15])}function Xh(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t[4]=e[4]+r[4],t[5]=e[5]+r[5],t[6]=e[6]+r[6],t[7]=e[7]+r[7],t[8]=e[8]+r[8],t[9]=e[9]+r[9],t[10]=e[10]+r[10],t[11]=e[11]+r[11],t[12]=e[12]+r[12],t[13]=e[13]+r[13],t[14]=e[14]+r[14],t[15]=e[15]+r[15],t}function Zs(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t[3]=e[3]-r[3],t[4]=e[4]-r[4],t[5]=e[5]-r[5],t[6]=e[6]-r[6],t[7]=e[7]-r[7],t[8]=e[8]-r[8],t[9]=e[9]-r[9],t[10]=e[10]-r[10],t[11]=e[11]-r[11],t[12]=e[12]-r[12],t[13]=e[13]-r[13],t[14]=e[14]-r[14],t[15]=e[15]-r[15],t}function Vh(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t[4]=e[4]*r,t[5]=e[5]*r,t[6]=e[6]*r,t[7]=e[7]*r,t[8]=e[8]*r,t[9]=e[9]*r,t[10]=e[10]*r,t[11]=e[11]*r,t[12]=e[12]*r,t[13]=e[13]*r,t[14]=e[14]*r,t[15]=e[15]*r,t}function Wh(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t[3]=e[3]+r[3]*n,t[4]=e[4]+r[4]*n,t[5]=e[5]+r[5]*n,t[6]=e[6]+r[6]*n,t[7]=e[7]+r[7]*n,t[8]=e[8]+r[8]*n,t[9]=e[9]+r[9]*n,t[10]=e[10]+r[10]*n,t[11]=e[11]+r[11]*n,t[12]=e[12]+r[12]*n,t[13]=e[13]+r[13]*n,t[14]=e[14]+r[14]*n,t[15]=e[15]+r[15]*n,t}function qh(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]&&t[4]===e[4]&&t[5]===e[5]&&t[6]===e[6]&&t[7]===e[7]&&t[8]===e[8]&&t[9]===e[9]&&t[10]===e[10]&&t[11]===e[11]&&t[12]===e[12]&&t[13]===e[13]&&t[14]===e[14]&&t[15]===e[15]}function Hh(t,e){var r=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],p=t[9],d=t[10],u=t[11],m=t[12],f=t[13],g=t[14],y=t[15],v=e[0],_=e[1],w=e[2],x=e[3],b=e[4],L=e[5],O=e[6],C=e[7],B=e[8],G=e[9],P=e[10],S=e[11],E=e[12],U=e[13],Y=e[14],H=e[15];return Math.abs(r-v)<=D*Math.max(1,Math.abs(r),Math.abs(v))&&Math.abs(n-_)<=D*Math.max(1,Math.abs(n),Math.abs(_))&&Math.abs(i-w)<=D*Math.max(1,Math.abs(i),Math.abs(w))&&Math.abs(s-x)<=D*Math.max(1,Math.abs(s),Math.abs(x))&&Math.abs(o-b)<=D*Math.max(1,Math.abs(o),Math.abs(b))&&Math.abs(a-L)<=D*Math.max(1,Math.abs(a),Math.abs(L))&&Math.abs(l-O)<=D*Math.max(1,Math.abs(l),Math.abs(O))&&Math.abs(h-C)<=D*Math.max(1,Math.abs(h),Math.abs(C))&&Math.abs(c-B)<=D*Math.max(1,Math.abs(c),Math.abs(B))&&Math.abs(p-G)<=D*Math.max(1,Math.abs(p),Math.abs(G))&&Math.abs(d-P)<=D*Math.max(1,Math.abs(d),Math.abs(P))&&Math.abs(u-S)<=D*Math.max(1,Math.abs(u),Math.abs(S))&&Math.abs(m-E)<=D*Math.max(1,Math.abs(m),Math.abs(E))&&Math.abs(f-U)<=D*Math.max(1,Math.abs(f),Math.abs(U))&&Math.abs(g-Y)<=D*Math.max(1,Math.abs(g),Math.abs(Y))&&Math.abs(y-H)<=D*Math.max(1,Math.abs(y),Math.abs(H))}var Yh=qs,$h=Zs;var z={};br(z,{add:()=>jp,calculateW:()=>zp,clone:()=>qp,conjugate:()=>Xp,copy:()=>Yp,create:()=>Fn,dot:()=>Mo,equals:()=>tu,exactEquals:()=>eu,exp:()=>bo,fromEuler:()=>Vp,fromMat3:()=>wo,fromValues:()=>Hp,getAngle:()=>Ip,getAxisAngle:()=>Op,identity:()=>Ap,invert:()=>Up,len:()=>Qp,length:()=>To,lerp:()=>Kp,ln:()=>_o,mul:()=>Zp,multiply:()=>vo,normalize:()=>Nn,pow:()=>Bp,random:()=>Gp,rotateX:()=>Fp,rotateY:()=>Np,rotateZ:()=>Dp,rotationTo:()=>ru,scale:()=>So,set:()=>$p,setAxes:()=>iu,setAxisAngle:()=>xo,slerp:()=>Pr,sqlerp:()=>nu,sqrLen:()=>Jp,squaredLength:()=>Po,str:()=>Wp});var M={};br(M,{add:()=>Qh,angle:()=>xp,bezier:()=>hp,ceil:()=>Jh,clone:()=>jh,copy:()=>Zh,create:()=>Sr,cross:()=>Bt,dist:()=>Pp,distance:()=>to,div:()=>Tp,divide:()=>eo,dot:()=>Tr,equals:()=>wp,exactEquals:()=>_p,floor:()=>ep,forEach:()=>Cp,fromValues:()=>Mr,hermite:()=>cp,inverse:()=>ap,len:()=>In,length:()=>Ks,lerp:()=>lp,max:()=>rp,min:()=>tp,mul:()=>Mp,multiply:()=>Js,negate:()=>op,normalize:()=>On,random:()=>pp,rotateX:()=>gp,rotateY:()=>mp,rotateZ:()=>yp,round:()=>np,scale:()=>ip,scaleAndAdd:()=>sp,set:()=>Kh,sqrDist:()=>Ep,sqrLen:()=>Rp,squaredDistance:()=>ro,squaredLength:()=>no,str:()=>bp,sub:()=>Sp,subtract:()=>Qs,transformMat3:()=>dp,transformMat4:()=>up,transformQuat:()=>fp,zero:()=>vp});function Sr(){var t=new j(3);return j!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t}function jh(t){var e=new j(3);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function Ks(t){var e=t[0],r=t[1],n=t[2];return Math.hypot(e,r,n)}function Mr(t,e,r){var n=new j(3);return n[0]=t,n[1]=e,n[2]=r,n}function Zh(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t}function Kh(t,e,r,n){return t[0]=e,t[1]=r,t[2]=n,t}function Qh(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t}function Qs(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t}function Js(t,e,r){return t[0]=e[0]*r[0],t[1]=e[1]*r[1],t[2]=e[2]*r[2],t}function eo(t,e,r){return t[0]=e[0]/r[0],t[1]=e[1]/r[1],t[2]=e[2]/r[2],t}function Jh(t,e){return t[0]=Math.ceil(e[0]),t[1]=Math.ceil(e[1]),t[2]=Math.ceil(e[2]),t}function ep(t,e){return t[0]=Math.floor(e[0]),t[1]=Math.floor(e[1]),t[2]=Math.floor(e[2]),t}function tp(t,e,r){return t[0]=Math.min(e[0],r[0]),t[1]=Math.min(e[1],r[1]),t[2]=Math.min(e[2],r[2]),t}function rp(t,e,r){return t[0]=Math.max(e[0],r[0]),t[1]=Math.max(e[1],r[1]),t[2]=Math.max(e[2],r[2]),t}function np(t,e){return t[0]=Math.round(e[0]),t[1]=Math.round(e[1]),t[2]=Math.round(e[2]),t}function ip(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t}function sp(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t}function to(t,e){var r=e[0]-t[0],n=e[1]-t[1],i=e[2]-t[2];return Math.hypot(r,n,i)}function ro(t,e){var r=e[0]-t[0],n=e[1]-t[1],i=e[2]-t[2];return r*r+n*n+i*i}function no(t){var e=t[0],r=t[1],n=t[2];return e*e+r*r+n*n}function op(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t}function ap(t,e){return t[0]=1/e[0],t[1]=1/e[1],t[2]=1/e[2],t}function On(t,e){var r=e[0],n=e[1],i=e[2],s=r*r+n*n+i*i;return s>0&&(s=1/Math.sqrt(s)),t[0]=e[0]*s,t[1]=e[1]*s,t[2]=e[2]*s,t}function Tr(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function Bt(t,e,r){var n=e[0],i=e[1],s=e[2],o=r[0],a=r[1],l=r[2];return t[0]=i*l-s*a,t[1]=s*o-n*l,t[2]=n*a-i*o,t}function lp(t,e,r,n){var i=e[0],s=e[1],o=e[2];return t[0]=i+n*(r[0]-i),t[1]=s+n*(r[1]-s),t[2]=o+n*(r[2]-o),t}function cp(t,e,r,n,i,s){var o=s*s,a=o*(2*s-3)+1,l=o*(s-2)+s,h=o*(s-1),c=o*(3-2*s);return t[0]=e[0]*a+r[0]*l+n[0]*h+i[0]*c,t[1]=e[1]*a+r[1]*l+n[1]*h+i[1]*c,t[2]=e[2]*a+r[2]*l+n[2]*h+i[2]*c,t}function hp(t,e,r,n,i,s){var o=1-s,a=o*o,l=s*s,h=a*o,c=3*s*a,p=3*l*o,d=l*s;return t[0]=e[0]*h+r[0]*c+n[0]*p+i[0]*d,t[1]=e[1]*h+r[1]*c+n[1]*p+i[1]*d,t[2]=e[2]*h+r[2]*c+n[2]*p+i[2]*d,t}function pp(t,e){e=e||1;var r=Fe()*2*Math.PI,n=Fe()*2-1,i=Math.sqrt(1-n*n)*e;return t[0]=Math.cos(r)*i,t[1]=Math.sin(r)*i,t[2]=n*e,t}function up(t,e,r){var n=e[0],i=e[1],s=e[2],o=r[3]*n+r[7]*i+r[11]*s+r[15];return o=o||1,t[0]=(r[0]*n+r[4]*i+r[8]*s+r[12])/o,t[1]=(r[1]*n+r[5]*i+r[9]*s+r[13])/o,t[2]=(r[2]*n+r[6]*i+r[10]*s+r[14])/o,t}function dp(t,e,r){var n=e[0],i=e[1],s=e[2];return t[0]=n*r[0]+i*r[3]+s*r[6],t[1]=n*r[1]+i*r[4]+s*r[7],t[2]=n*r[2]+i*r[5]+s*r[8],t}function fp(t,e,r){var n=r[0],i=r[1],s=r[2],o=r[3],a=e[0],l=e[1],h=e[2],c=i*h-s*l,p=s*a-n*h,d=n*l-i*a,u=i*d-s*p,m=s*c-n*d,f=n*p-i*c,g=o*2;return c*=g,p*=g,d*=g,u*=2,m*=2,f*=2,t[0]=a+c+u,t[1]=l+p+m,t[2]=h+d+f,t}function gp(t,e,r,n){var i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[0],s[1]=i[1]*Math.cos(n)-i[2]*Math.sin(n),s[2]=i[1]*Math.sin(n)+i[2]*Math.cos(n),t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function mp(t,e,r,n){var i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[2]*Math.sin(n)+i[0]*Math.cos(n),s[1]=i[1],s[2]=i[2]*Math.cos(n)-i[0]*Math.sin(n),t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function yp(t,e,r,n){var i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[0]*Math.cos(n)-i[1]*Math.sin(n),s[1]=i[0]*Math.sin(n)+i[1]*Math.cos(n),s[2]=i[2],t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function xp(t,e){var r=t[0],n=t[1],i=t[2],s=e[0],o=e[1],a=e[2],l=Math.sqrt(r*r+n*n+i*i),h=Math.sqrt(s*s+o*o+a*a),c=l*h,p=c&&Tr(t,e)/c;return Math.acos(Math.min(Math.max(p,-1),1))}function vp(t){return t[0]=0,t[1]=0,t[2]=0,t}function bp(t){return"vec3("+t[0]+", "+t[1]+", "+t[2]+")"}function _p(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]}function wp(t,e){var r=t[0],n=t[1],i=t[2],s=e[0],o=e[1],a=e[2];return Math.abs(r-s)<=D*Math.max(1,Math.abs(r),Math.abs(s))&&Math.abs(n-o)<=D*Math.max(1,Math.abs(n),Math.abs(o))&&Math.abs(i-a)<=D*Math.max(1,Math.abs(i),Math.abs(a))}var Sp=Qs,Mp=Js,Tp=eo,Pp=to,Ep=ro,In=Ks,Rp=no,Cp=(function(){var t=Sr();return function(e,r,n,i,s,o){var a,l;for(r||(r=3),n||(n=0),i?l=Math.min(i*r+n,e.length):l=e.length,a=n;a<l;a+=r)t[0]=e[a],t[1]=e[a+1],t[2]=e[a+2],s(t,t,o),e[a]=t[0],e[a+1]=t[1],e[a+2]=t[2];return e}})();function Lp(){var t=new j(4);return j!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0,t[3]=0),t}function io(t){var e=new j(4);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function so(t,e,r,n){var i=new j(4);return i[0]=t,i[1]=e,i[2]=r,i[3]=n,i}function oo(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t}function ao(t,e,r,n,i){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t}function lo(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t}function co(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t}function ho(t){var e=t[0],r=t[1],n=t[2],i=t[3];return Math.hypot(e,r,n,i)}function po(t){var e=t[0],r=t[1],n=t[2],i=t[3];return e*e+r*r+n*n+i*i}function uo(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=r*r+n*n+i*i+s*s;return o>0&&(o=1/Math.sqrt(o)),t[0]=r*o,t[1]=n*o,t[2]=i*o,t[3]=s*o,t}function fo(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3]}function go(t,e,r,n){var i=e[0],s=e[1],o=e[2],a=e[3];return t[0]=i+n*(r[0]-i),t[1]=s+n*(r[1]-s),t[2]=o+n*(r[2]-o),t[3]=a+n*(r[3]-a),t}function mo(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]}function yo(t,e){var r=t[0],n=t[1],i=t[2],s=t[3],o=e[0],a=e[1],l=e[2],h=e[3];return Math.abs(r-o)<=D*Math.max(1,Math.abs(r),Math.abs(o))&&Math.abs(n-a)<=D*Math.max(1,Math.abs(n),Math.abs(a))&&Math.abs(i-l)<=D*Math.max(1,Math.abs(i),Math.abs(l))&&Math.abs(s-h)<=D*Math.max(1,Math.abs(s),Math.abs(h))}var W0=(function(){var t=Lp();return function(e,r,n,i,s,o){var a,l;for(r||(r=4),n||(n=0),i?l=Math.min(i*r+n,e.length):l=e.length,a=n;a<l;a+=r)t[0]=e[a],t[1]=e[a+1],t[2]=e[a+2],t[3]=e[a+3],s(t,t,o),e[a]=t[0],e[a+1]=t[1],e[a+2]=t[2],e[a+3]=t[3];return e}})();function Fn(){var t=new j(4);return j!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t[3]=1,t}function Ap(t){return t[0]=0,t[1]=0,t[2]=0,t[3]=1,t}function xo(t,e,r){r=r*.5;var n=Math.sin(r);return t[0]=n*e[0],t[1]=n*e[1],t[2]=n*e[2],t[3]=Math.cos(r),t}function Op(t,e){var r=Math.acos(e[3])*2,n=Math.sin(r/2);return n>D?(t[0]=e[0]/n,t[1]=e[1]/n,t[2]=e[2]/n):(t[0]=1,t[1]=0,t[2]=0),r}function Ip(t,e){var r=Mo(t,e);return Math.acos(2*r*r-1)}function vo(t,e,r){var n=e[0],i=e[1],s=e[2],o=e[3],a=r[0],l=r[1],h=r[2],c=r[3];return t[0]=n*c+o*a+i*h-s*l,t[1]=i*c+o*l+s*a-n*h,t[2]=s*c+o*h+n*l-i*a,t[3]=o*c-n*a-i*l-s*h,t}function Fp(t,e,r){r*=.5;var n=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(r),l=Math.cos(r);return t[0]=n*l+o*a,t[1]=i*l+s*a,t[2]=s*l-i*a,t[3]=o*l-n*a,t}function Np(t,e,r){r*=.5;var n=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(r),l=Math.cos(r);return t[0]=n*l-s*a,t[1]=i*l+o*a,t[2]=s*l+n*a,t[3]=o*l-i*a,t}function Dp(t,e,r){r*=.5;var n=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(r),l=Math.cos(r);return t[0]=n*l+i*a,t[1]=i*l-n*a,t[2]=s*l+o*a,t[3]=o*l-s*a,t}function zp(t,e){var r=e[0],n=e[1],i=e[2];return t[0]=r,t[1]=n,t[2]=i,t[3]=Math.sqrt(Math.abs(1-r*r-n*n-i*i)),t}function bo(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=Math.sqrt(r*r+n*n+i*i),a=Math.exp(s),l=o>0?a*Math.sin(o)/o:0;return t[0]=r*l,t[1]=n*l,t[2]=i*l,t[3]=a*Math.cos(o),t}function _o(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=Math.sqrt(r*r+n*n+i*i),a=o>0?Math.atan2(o,s)/o:0;return t[0]=r*a,t[1]=n*a,t[2]=i*a,t[3]=.5*Math.log(r*r+n*n+i*i+s*s),t}function Bp(t,e,r){return _o(t,e),So(t,t,r),bo(t,t),t}function Pr(t,e,r,n){var i=e[0],s=e[1],o=e[2],a=e[3],l=r[0],h=r[1],c=r[2],p=r[3],d,u,m,f,g;return u=i*l+s*h+o*c+a*p,u<0&&(u=-u,l=-l,h=-h,c=-c,p=-p),1-u>D?(d=Math.acos(u),m=Math.sin(d),f=Math.sin((1-n)*d)/m,g=Math.sin(n*d)/m):(f=1-n,g=n),t[0]=f*i+g*l,t[1]=f*s+g*h,t[2]=f*o+g*c,t[3]=f*a+g*p,t}function Gp(t){var e=Fe(),r=Fe(),n=Fe(),i=Math.sqrt(1-e),s=Math.sqrt(e);return t[0]=i*Math.sin(2*Math.PI*r),t[1]=i*Math.cos(2*Math.PI*r),t[2]=s*Math.sin(2*Math.PI*n),t[3]=s*Math.cos(2*Math.PI*n),t}function Up(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],o=r*r+n*n+i*i+s*s,a=o?1/o:0;return t[0]=-r*a,t[1]=-n*a,t[2]=-i*a,t[3]=s*a,t}function Xp(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t[3]=e[3],t}function wo(t,e){var r=e[0]+e[4]+e[8],n;if(r>0)n=Math.sqrt(r+1),t[3]=.5*n,n=.5/n,t[0]=(e[5]-e[7])*n,t[1]=(e[6]-e[2])*n,t[2]=(e[1]-e[3])*n;else{var i=0;e[4]>e[0]&&(i=1),e[8]>e[i*3+i]&&(i=2);var s=(i+1)%3,o=(i+2)%3;n=Math.sqrt(e[i*3+i]-e[s*3+s]-e[o*3+o]+1),t[i]=.5*n,n=.5/n,t[3]=(e[s*3+o]-e[o*3+s])*n,t[s]=(e[s*3+i]+e[i*3+s])*n,t[o]=(e[o*3+i]+e[i*3+o])*n}return t}function Vp(t,e,r,n){var i=.5*Math.PI/180;e*=i,r*=i,n*=i;var s=Math.sin(e),o=Math.cos(e),a=Math.sin(r),l=Math.cos(r),h=Math.sin(n),c=Math.cos(n);return t[0]=s*l*c-o*a*h,t[1]=o*a*c+s*l*h,t[2]=o*l*h-s*a*c,t[3]=o*l*c+s*a*h,t}function Wp(t){return"quat("+t[0]+", "+t[1]+", "+t[2]+", "+t[3]+")"}var qp=io,Hp=so,Yp=oo,$p=ao,jp=lo,Zp=vo,So=co,Mo=fo,Kp=go,To=ho,Qp=To,Po=po,Jp=Po,Nn=uo,eu=mo,tu=yo,ru=(function(){var t=Sr(),e=Mr(1,0,0),r=Mr(0,1,0);return function(n,i,s){var o=Tr(i,s);return o<-.999999?(Bt(t,e,i),In(t)<1e-6&&Bt(t,r,i),On(t,t),xo(n,t,Math.PI),n):o>.999999?(n[0]=0,n[1]=0,n[2]=0,n[3]=1,n):(Bt(t,i,s),n[0]=t[0],n[1]=t[1],n[2]=t[2],n[3]=1+o,Nn(n,n))}})(),nu=(function(){var t=Fn(),e=Fn();return function(r,n,i,s,o,a){return Pr(t,n,o,a),Pr(e,i,s,a),Pr(r,t,e,2*a*(1-a)),r}})(),iu=(function(){var t=An();return function(e,r,n,i){return t[0]=n[0],t[3]=n[1],t[6]=n[2],t[1]=i[0],t[4]=i[1],t[7]=i[2],t[2]=-r[0],t[5]=-r[1],t[8]=-r[2],Nn(e,wo(e,t))}})();var su={panningModel:"HRTF",distanceModel:"inverse",refDistance:1,maxDistance:100,rolloffFactor:1},ou=.1,au=40,Eo=.01,Ro=.08,lu=1.5,Co=.05,cu=2e3,Dn=(t,e,r)=>Math.min(Math.max(t,e),r),ge=(t,e)=>Math.abs(t-e)<1e-4,Lo=()=>typeof performance<"u"?performance.now():Date.now(),hu=(t,e)=>e>0?(t%e+e)%e:t,pu=(t,e)=>e>0?t-e*Math.round(t/e):t;function ko(){typeof navigator<"u"&&navigator.audioSession&&(navigator.audioSession.type="playback")}function me(t,e,r,n=0){t&&(n>0?t.linearRampToValueAtTime(e,r.currentTime+n):t.setValueAtTime(e,r.currentTime))}function zn(t){for(let e of["positionX","positionY","positionZ","orientationX","orientationY","orientationZ","forwardX","forwardY","forwardZ","upX","upY","upZ"])if(t[e])try{t[e].automationRate="k-rate"}catch{}}function Bn(t){try{t?.disconnect()}catch{}}var ot=class{#e=null;#n=null;#t=!0;#r=!1;#i=1;#s=1;#o={};#c=[0,0,0];#l=new Float32Array(9);#a=!1;#p=0;#h=0;#u=M.create();#g=null;#d=null;#f=null;#m=null;#y=null;#b=[];#v=!1;#_=!1;#M=!1;#T=!1;#L=!1;#x=null;#w=0;#P=0;#S=0;#C=-1;#R=[NaN,NaN,NaN];#A=0;#O=null;constructor({context:e=null,destination:r=null,panner:n=null}={}){e&&(this.#e=e,this.#n=r??e.destination,this.#t=!1,zn(e.listener)),n&&(this.#o={...n}),ko(),typeof document<"u"&&document.addEventListener("visibilitychange",this.#k)}#k=()=>{document.hidden?this.#N():this.#e&&this.#e.state!=="running"&&this.#r&&this.#e.resume().catch(()=>{})};get context(){return this.#e}get destination(){return this.#n}get enabled(){return this.#r&&this.#e?.state==="running"&&!this.#M}get isLoaded(){return!this.#v||!this.#r||this.#e?.state!=="running"||this.#M}get isBuffering(){return!this.#r||!this.#d||this.#_||this.#M?!1:!this.#T||this.#L||this.#d.paused||this.#d.readyState<3||this.#d.seeking||this.#x!==null||this.#S>0}get clockRate(){return!this.#r||!this.#d||this.#_||this.#M||Math.abs(this.#P)<Eo?1:1+Dn(lu*this.#P,-Co,Co)}attach(e){return this.#O=e,e.follow={ready:()=>this.#D(e),rate:()=>this.clockRate},this.#F(),this}enable(){this.#r=!0,this.#M=!1,ko();let e=this.#E();e&&e.state!=="running"&&e.resume().catch(()=>{}),this.#F()}disable(){this.#r=!1,this.#N(),this.#F()}setVolume(e){this.#i=Dn(e,0,1),this.#y&&this.#e&&this.#y.gain.setTargetAtTime(this.#i,this.#e.currentTime,.01),this.#O&&(this.#O.volume=this.#i)}setRate(e){this.#s=Dn(Number.isFinite(e)?e:1,.1,4),this.#d&&(this.#d.playbackRate=this.#s)}setPanner(e){e&&(Object.assign(this.#o,e),this.#z(e))}seek(e){this.#q(),this.#x=Number.isFinite(e)?Math.max(0,e):0,this.#I()}async load(e){if(e===this.#g&&this.#d&&!this.#_)return;this.unload();let r=this.#E();if(!r)return;this.#g=e,this.#v=!0,this.#_=!1,this.#M=!1;let n=++this.#A,i=new Audio;i.crossOrigin="anonymous",i.preload="auto",i.loop=!0,i.preservesPitch=!0,i.playbackRate=this.#s;let s=r.createPanner();zn(s);let o=r.createGain();o.gain.setValueAtTime(this.#i,r.currentTime);let a=r.createMediaElementSource(i);a.connect(s),s.connect(o),o.connect(this.#n),this.#d=i,this.#f=a,this.#m=s,this.#y=o,this.#z({...su,...this.#o}),this.#X(this.#c[0],this.#c[1],this.#c[2],0),await new Promise(l=>{let h=()=>{n===this.#A&&(this.#v=!1),l()};this.#V("loadedmetadata",()=>this.#I()),this.#V("canplay",()=>{i.readyState>=3&&h()}),this.#V("loadeddata",()=>{i.readyState>=3&&h()}),this.#V("error",()=>{this.#_=!0,this.#N(),h()}),i.src=e,i.load(),i.readyState>=3&&h()})}unload(){this.#A++,this.#N();for(let[e,r]of this.#b)this.#d?.removeEventListener(e,r);this.#b=[],this.#d&&(this.#d.removeAttribute("src"),this.#d.load()),Bn(this.#f),Bn(this.#m),Bn(this.#y),this.#d=this.#f=this.#m=this.#y=null,this.#g=null,this.#v=!1,this.#_=!1,this.#M=!1,this.#C=-1,this.#R=[NaN,NaN,NaN],this.#a=!1}setSourcePose(e,r=null,n=1){let i=this.#u;r?M.set(i,(r.x??r[0]??0)*n,(r.y??r[1]??0)*n,(r.z??r[2]??0)*n):M.set(i,0,0,0),M.transformMat4(i,i,e),this.#c=[i[0],i[1],i[2]];let s=this.#B("spatial");s>=0&&this.#X(i[0],i[1],i[2],s)}setListenerPose(e){if(!this.#e?.listener)return;let r=this.#B("listener");if(r<0)return;let n=this.#l,i=e[12],s=e[13],o=e[14],a=-e[8],l=-e[9],h=-e[10],c=e[4],p=e[5],d=e[6];if(this.#a&&ge(i,n[0])&&ge(s,n[1])&&ge(o,n[2])&&ge(a,n[3])&&ge(l,n[4])&&ge(h,n[5])&&ge(c,n[6])&&ge(p,n[7])&&ge(d,n[8]))return;n.set([i,s,o,a,l,h,c,p,d]),this.#a=!0;let u=this.#e.listener;me(u.positionX,i,this.#e,r),me(u.positionY,s,this.#e,r),me(u.positionZ,o,this.#e,r),me(u.forwardX,a,this.#e,r),me(u.forwardY,l,this.#e,r),me(u.forwardZ,h,this.#e,r),me(u.upX,c,this.#e,r),me(u.upY,p,this.#e,r),me(u.upZ,d,this.#e,r)}dispose(){typeof document<"u"&&document.removeEventListener("visibilitychange",this.#k),this.unload(),this.#O&&(this.#O.follow=null,this.#O.audio=null,this.#O=null),this.#t&&this.#e?.close?.().catch(()=>{}),this.#e=null,this.#n=null}#E(){if(this.#e)return this.#e;if(typeof AudioContext>"u")return null;try{return this.#e=new AudioContext,this.#n=this.#e.destination,this.#t=!0,zn(this.#e.listener),this.#a=!1,this.#e}catch{return null}}#F(){this.#O&&(this.#O.audio=this.enabled&&this.#e?{context:this.#e,destination:this.#n}:null,this.#O.volume=this.#i)}#D(e){this.#F(),e.clock.speed!==this.#s&&this.setRate(e.clock.speed);let r=e.clock.time;this.#C>=0&&Math.abs(r-this.#C)>.25&&this.seek(r),this.#C=r;let n=e.clock.playing&&e.isReady&&!e.isBuffering;return!this.#r||!n||!this.#d?(this.#N(),!0):(this.#G(r),this.#U(r),!this.isBuffering)}#G(e){if(this.#_||this.#M||!this.#d||this.#T&&!this.#d.paused||this.#L)return;this.seek(e);let r=++this.#w;this.#L=!0;try{Promise.resolve(this.#d.play()).then(()=>{r!==this.#w||!this.#d||(this.#L=!1,this.#T=!0)}).catch(n=>this.#W(r,n))}catch(n){this.#W(r,n)}}#W(e,r){e!==this.#w||!this.#d||(this.#L=!1,this.#T=!1,r?.name==="NotAllowedError"?(this.#M=!0,this.#d.pause()):r?.name!=="AbortError"&&(this.#_=!0))}#N(){this.#w++,this.#L=!1,this.#T=!1,this.#q(),this.#d&&!this.#d.paused&&this.#d.pause()}#U(e){if(this.isBuffering||!this.#d||this.#e?.state!=="running"){this.#q();return}let r=this.#d.currentTime-e,n=this.#d.duration;Number.isFinite(n)&&n>0&&(r=pu(r,n));let i=Lo();if(r<-Ro?this.#S||=i:r>-Eo&&(this.#S=0),r>Ro||this.#S&&i-this.#S>cu){this.seek(e);return}this.#P=r}#I(){if(this.#x===null||!this.#d||this.#d.readyState<1)return;let e=this.#d.duration,r=Number.isFinite(e)&&e>0?hu(this.#x,e):this.#x;Math.abs(this.#d.currentTime-r)>.005&&(this.#d.currentTime=r),this.#x=null}#q(){this.#P=0,this.#S=0}#z(e){let r=this.#m;r&&(e.panningModel&&(r.panningModel=e.panningModel),e.distanceModel&&(r.distanceModel=e.distanceModel),typeof e.refDistance=="number"&&(r.refDistance=e.refDistance),typeof e.maxDistance=="number"&&(r.maxDistance=e.maxDistance),typeof e.rolloffFactor=="number"&&(r.rolloffFactor=e.rolloffFactor))}#X(e,r,n,i){if(!this.#m||!this.#e)return;let[s,o,a]=this.#R;ge(e,s)&&ge(r,o)&&ge(n,a)||(this.#R=[e,r,n],me(this.#m.positionX,e,this.#e,i),me(this.#m.positionY,r,this.#e,i),me(this.#m.positionZ,n,this.#e,i))}#V(e,r){this.#b.push([e,r]),this.#d.addEventListener(e,r)}#B(e){let r=Lo(),n=e==="listener"?this.#p:this.#h;return n&&r-n<au?-1:(e==="listener"?this.#p=r:this.#h=r,n?Math.min((r-n)/1e3,ou):0)}};var Ao="gr-outbox";var uu=new TextEncoder,Gt=new Set,Un=new Set,Gn=null,Oo=({url:t,body:e})=>`${t}
${e}`;function Io({url:t,body:e}){let r;try{r=JSON.parse(e).token}catch{}return JSON.stringify([t,r])}function Xn(t){return Gt.size>0&&(Gt.has(t.url)||Gt.has(Io(t)))}function Vn(t){try{let e=JSON.stringify(t);for(;uu.encode(e).length>204800;)t.shift(),e=JSON.stringify(t);localStorage.setItem(Ao,e)}catch{}}function Wn(){let t;try{t=JSON.parse(localStorage.getItem(Ao)??"[]")}catch{return[]}if(!Array.isArray(t))return[];let e=Date.now(),r=t.filter(n=>typeof n?.url=="string"&&typeof n.body=="string"&&Number.isFinite(n.at)&&e-n.at<6048e5);return r.length!==t.length&&Vn(r),r}function du(t,e){e===408||e===429||e>=500||(e===404&&Gt.add(t.url),e===410&&Gt.add(Io(t)),Vn(Wn().filter(r=>(r.url!==t.url||r.body!==t.body)&&!Xn(r))))}async function Fo(t){let e=Oo(t);Un.add(e);try{let{status:r}=await fetch(t.url,{method:"POST",body:t.body,keepalive:!0,credentials:"omit",referrerPolicy:"no-referrer"});du(t,r)}catch{}finally{Un.delete(e)}}function No(t,e){let r={url:t,body:e,at:Date.now()};Xn(r)||(Vn([...Wn(),r]),Fo(r))}async function fu(){let t=Wn().filter(e=>!Un.has(Oo(e)));for(let e of t)!Xn(e)&&Date.now()-e.at<6048e5&&await Fo(e)}function Do(){return Gn??=fu().finally(()=>{Gn=null}),Gn}var Xo="/api/v1/streaming",Vo=`${Xo}/playback`,gu="https://market.gracia.ai",zo="gr-viewer",Bo=6e4,mu=200,yu=32*1024,xu=new TextEncoder,vu=new Set(["pause","end","hide","close","tick"]),bu=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,_u="835fd13fa9fb8ce0",qn=t=>Math.round(t*1e3)/1e3;function Wo(t,e){try{let r=new URL(t,e);if(r.protocol==="https:"||r.protocol==="http:")return r}catch{}return null}var Go=t=>Wo(t,globalThis.document?.baseURI??globalThis.location?.href);function Uo(t,e){if(!t||typeof e!="string"||!e)return null;let r=t.pathname.split("/").filter(Boolean).at(-1);if(!r)return null;let n=t.pathname.lastIndexOf(`${Xo}/content/`),i=n>0?t.pathname.slice(0,n):"";return{endpoint:t.origin+i+Vo,id:{token:e,streamingId:r}}}function wu(t){let e=t.format;if(e==="sog"||t.file||!t.url)return null;if(e==="grv"&&t.playback?.url)return Uo(Go(t.playback.url),t.playback.token);let r=Go(t.url);return r?e==="grv"||!t.token?{endpoint:gu+Vo,id:{fileUrl:r.origin+r.pathname}}:Uo(r,t.token):null}function Su(){let t,e=!1;try{t=globalThis.window?.top?.location.href??globalThis.location?.href}catch{t=globalThis.document?.referrer,e=!0}let r=Wo(t);if(!r)return;let n=e&&r.pathname==="/"?r.origin:r.origin+r.pathname;return n.length<=2048?n:void 0}function Mu(){try{let t=localStorage.getItem(zo);if(t&&bu.test(t))return t;let e=crypto.randomUUID();return localStorage.setItem(zo,e),e}catch{return}}function Hn(t,e,r){let n=JSON.stringify({...e,events:r});if(xu.encode(n).length<=yu)return No(t,n);if(r.length<2)return;let i=r.length>>1;Hn(t,e,r.slice(0,i)),Hn(t,e,r.slice(i))}var Er=class{#e="2d";#n=null;#t=null;#r=!1;#i=null;#s=0;constructor(){Do()}open(e,r){let n=wu(e);if(n){if(!this.#n){let i=globalThis.crypto?.randomUUID?.();if(!i)return;this.#n={id:i,start:performance.now(),seq:0}}this.#t={...n,clock:r,detach:this.#o(r),pageUrl:Su(),events:[],played:!1},globalThis.document?.addEventListener("visibilitychange",this.#p),globalThis.addEventListener?.("pagehide",this.#h),globalThis.addEventListener?.("pageshow",this.#p),this.#r=globalThis.document?.visibilityState==="hidden"}}unload(){this.#t&&(this.#i!==null&&this.#a("unload"),this.#u(),this.#t.detach(),this.#t=null,this.#i=null,this.#s=0,globalThis.document?.removeEventListener("visibilitychange",this.#p),globalThis.removeEventListener?.("pagehide",this.#h),globalThis.removeEventListener?.("pageshow",this.#p))}close(){this.#l("close"),this.unload(),this.#n=null}setMode(e){e!==this.#e&&(this.#e=e,this.#a("mode"))}pause(){this.#i!==null&&this.#l("pause")}#o(e){let{pause:r,seek:n,tick:i}=e;return e.pause=()=>{let s=e.playing;r.call(e),s&&this.#l("pause")},e.seek=s=>{let o=e.time;n.call(e,s),this.#i!==null&&(this.#i=0),this.#a("seek",{from:o})},e.tick=(s,o,a)=>{let l=e.ended;i.call(e,s,o,a),!(this.#r||!e.playing)&&(o&&e.duration>0?this.#c(s,!l&&e.ended):this.#i!==null&&this.#l("wait"))},()=>Object.assign(e,{pause:r,seek:n,tick:i})}#c(e,r){let n=this.#i;if(this.#i=e,n===null)return this.#a("play");r&&this.#a("end",{pos:this.#t.clock.duration}),n>0&&(this.#s+=Math.max(0,e-n)),!(this.#s<Bo)&&(this.#s%=Bo,this.#a("tick"))}#l(e){this.#i=null,this.#a(e)}#a(e,{pos:r,from:n}={}){let i=this.#t;if(!i||!i.played&&e!=="play")return;let{clock:s}=i,o=this.#n;i.events.push({seq:o.seq++,type:e,t:Math.round(performance.now()-o.start),pos:qn(r??s.time),rate:s.speed,mode:this.#e,...n===void 0?{}:{from:qn(n)}});let a=!i.played;i.played=!0,(a||vu.has(e)||i.events.length>=mu)&&this.#u()}#p=()=>{globalThis.document?.visibilityState==="hidden"?this.#h():this.#r=!1};#h=()=>{this.#r||(this.#r=!0,this.#l("hide"))};#u(){let e=this.#t;if(!e.events.length)return;let r={...e.id,duration:qn(e.clock.duration),viewId:this.#n.id,viewerId:Mu(),pageUrl:e.pageUrl,sdk:_u,webdriver:globalThis.navigator?.webdriver===!0};Hn(e.endpoint,r,e.events.splice(0))}};var Tu=1,qo=.5,Pu=M.fromValues(0,0,-1);function Ho(t,e="floor"){if(e==="eyes")return{eye:[0,0,0],target:[t[0],0,Math.min(t[2],-qo)]};let r=M.fromValues(t[0],0,t[2]);M.length(r)>qo?M.normalize(r,r):M.copy(r,Pu);let n=M.dot(r,t)+Tu;return{eye:[t[0]-r[0]*n,t[1],t[2]-r[2]*n],target:[t[0],t[1],t[2]]}}var Eu="https://market.gracia.ai/api/v1/streaming/content";function De(t){let e=(t??"").split(/[?#]/)[0].toLowerCase();return e.endsWith(".grv")?"grv":e.endsWith(".sog")?"sog":"mint"}function Ut(t){return typeof t=="object"&&t!==null&&"streamingId"in t&&typeof t.streamingId=="string"}function Me(t){if(typeof t=="string")return{url:t,format:De(t)};let r="file"in t&&!!t.file?t.file.name:t.url,n=t.format??De(r);return{...t,format:n}}async function Yn(t,e,r,n){let i=`${t.replace(/\/+$/,"")}/${encodeURIComponent(e)}`,s=await fetch(i,{headers:{"X-VIEW-TOKEN":r},signal:n});if(!s.ok)throw Object.assign(new Error(`Streaming metadata fetch failed: ${s.status} ${s.statusText}`),{code:"http",httpStatus:s.status});let o=await s.json();return{metadata:o?.metadata??null,audioFileLink:o?.audioFileLink??null,grvUrl:typeof o?.grvUrl=="string"&&o.grvUrl.trim()||null}}async function at(t,e={}){let r=(e.streamingBaseUrl??Eu).replace(/\/+$/,""),{signal:n}=e;return Promise.all(t.map(async i=>{if(!Ut(i))return Me(i);let{metadata:s,audioFileLink:o,grvUrl:a}=await Yn(r,i.streamingId,i.token,n),l=`${r}/${encodeURIComponent(i.streamingId)}/`,{streamingId:h,token:c,settings:p,rawMetadata:d,...u}=i;return{...u,id:h,label:i.label??s?.name??h,displayName:s?.name??void 0,audioUrl:o&&s?.withAudio!==!1?o:void 0,bounds:s?.bounds??null,sceneCenter:s?.sceneCenter??null,origin:s?.isPOV?"eyes":"floor",slowMo:s?.slowMoAllowed??!0,rotationLimits:{pitch:[-89.4,0],move:!0,exclusive:!0,mode:"orbit"},locked:!1,scaleLocked:!0,autoSwitchToNext:s?.shouldTransitionToNextScene??!0,resetPositionOnStart:p?.resetPositionOnStart??s?.resetPositionOnStart??void 0,...a?{format:"grv",url:a,playback:{url:l,token:c},initialTransform:null}:{format:"mint",url:l,token:c,initialTransform:s?.initialSpawn??null},...d}}))}var $n={alpha:!0,premultipliedAlpha:!0,depth:!0,stencil:!1,antialias:!1,powerPreference:"high-performance",xrCompatible:!0};function Rr(){let t=document.createElement("canvas");return t.style.cssText="display:block;width:100%;height:100%;touch-action:none",t}function Cr(t,e){if(!e)return A.identity(t);let r=e.rotation?[e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.w]:[0,0,0,1],n=e.translation?[e.translation.x,e.translation.y,e.translation.z]:[0,0,0],i=e.scale?[e.scale.x,e.scale.y,e.scale.z]:[1,1,1];return A.fromRotationTranslationScale(t,r,n,i)}function Ru(t){let e=Ne.fromMat4(Ne.create(),t);return z.normalize(z.create(),z.fromMat3(z.create(),e))}function Yo(t,e,r=null){let n=Me(e),i=n.format??De(n.file?.name??n.url),s=r?{...n,...r}:n;return i==="sog"?s.bytes?t.openSogBytes(s.bytes,s):s.file?t.openSogFile(s.file,s):t.openSogUrl(s.url,s):i==="grv"?s.file?t.openGrvFile(s.file,s):t.openGrvStream(s.url,s):s.file?t.openMintFile(s.file,s):s.token?t.openMintApi(s.url,s.token,s):t.openMintStream(s.url,s)}var $o=(t,e,r=0,n=.1)=>e?Math.min(Math.max((t-e)/1e3,0),n):r,Cu=(t,e)=>t&&e?A.exactEquals(t,e):!t&&!e,Lu=(t,e)=>t.obj===e&&t.vis===e.visibility&&t.time===e.time&&Cu(t.tf,e.transform),jn=Symbol.for("gracia.sharedDevices");function ku(t,e){let r=t[jn];r||(r=new Map,t[jn]=r);let n=r.get(e);if(!n){let i=()=>{r.get(e)===n&&(r.delete(e),r.size===0&&delete t[jn])};n=t.requestDevice({xrCompatible:e,onError:s=>{}}).then(s=>(s?.lost?.then(i,i),s),s=>{throw i(),s}),r.set(e,n)}return n}var Au=Object.freeze({pitch:[-89.4,0],move:!0,mode:"orbit"}),lt=class t{#e;#n;#t;#r;#i=null;#s=null;#o="#000";#c=null;#l=null;#a=null;#p=null;#h;#u;#g;#d;#f;xrScale;#m={vr:!1,ar:!1};#y=null;#b=!1;#v=null;#_=!1;#M=!1;#T=0;#L=0;#x=!1;#w=!1;#P=0;#S=null;#C=null;#R=void 0;#A=new Er;#O=[];#k=A.create();#E=A.create();#F=M.create();#D=null;onProgress=null;onReady=null;onError=null;onFrame=null;onEnded=null;onRendererChange=null;onXRChange=null;static async create(e,{container:r,device:n=null,audio:i=null,renderer:s="auto",xrRenderer:o="auto",xrScale:a,plugins:l=[]}={}){if(!r)throw new Error("container element required");let h=s==="webgl"?"webgl":"webgpu",c=o!=="webgl"&&"XRGPUBinding"in globalThis,p=n??await ku(e,c),d=navigator.gpu.getPreferredCanvasFormat(),u=Rr();r.appendChild(u);let m=null,f=null,g;try{if(h==="webgl"){if(f=u.getContext("webgl2",$n),!f)throw new Error("WebGL2 not available")}else{if(m=u.getContext("webgpu"),!m)throw new Error("WebGPU canvas context not available");m.configure({device:p,format:d,alphaMode:"premultiplied"})}g=await e.create({device:p,format:d,gl:f,renderer:h})}catch(v){throw m?.unconfigure?.(),u.remove(),v}let y=new t({player:g,device:p,format:d,canvas:u,surface:m,gl:f,audio:new ot(i??{}),plugins:l.filter(Boolean),spawnOf:e.spawnOf,xrRenderer:o,xrScale:a,gpuXR:c});return await y.checkXR(),y}constructor(e){this.#e=e.player,this.#n=e.device,this.#t=e.format,this.#r=e.canvas,e.surface&&(this.#i=e.canvas),e.gl&&(this.#s=e.canvas),this.#c=e.surface,this.#l=e.gl,this.#h=e.audio.attach(this.#e),this.#u=e.plugins;let r=this.#u.find(n=>typeof n.resetToInitial=="function");if(r)for(let n of this.#u)"manipulator"in n&&!n.manipulator&&(n.manipulator=r);this.#g=e.spawnOf,this.#d=e.xrRenderer??"auto",this.xrScale=e.xrScale,this.#f=e.gpuXR,this.#e.camera.attach(this.#r),this.#$(),this.#W(),this.#n?.lost?.then(n=>{this.#M||n?.reason==="destroyed"||(this.#_=!0,this.#A.close(),this.#I(),this.#c?.unconfigure?.(),this.exitXR(),this.onError?.(new Error(`WebGPU device lost: ${n?.message||n?.reason||"unknown"}`),"gpu"))})}get player(){return this.#e}get device(){return this.#n}get canvas(){return this.#r}get audio(){return this.#h}get camera(){return this.#e.camera}get xr(){return this.#y}get source(){return this.#S}get objects(){return this.#e.objects}get renderer(){return this.#e.renderer==="webgl"?"webgl":"webgpu"}get xrMode(){return this.#y?this.#y.mode:"none"}get xrRenderer(){return this.#y?.api??(this.#f?"webgpu":"webgl")}get audioEnabled(){return this.#h.enabled}enableAudio(){this.#h.enable()}disableAudio(){this.#h.disable()}setVolume(e){this.#h.setVolume(e)}async checkXR(){let e=async r=>await navigator.xr?.isSessionSupported(r).catch(()=>!1)??!1;this.#m={vr:await e("immersive-vr"),ar:await e("immersive-ar")}}supportsXR(e){return e!=="vr"&&e!=="ar"?!1:!!this.#m[e]&&(this.#d!=="webgpu"||this.#f)}start(){this.#M||(this.#x=!0,this.#N())}stop(){this.#x=!1,this.#y||this.#A.pause(),this.#I()}setBackground(e){this.#o=e||"#000",this.#r.style.background=this.#o}setRenderer(e){if(e!=="webgpu"&&e!=="webgl")throw new Error(`Unknown renderer "${e}"`);if(this.#M||this.#y||e===this.#e.renderer)return;let r=this.renderer,n;if(e==="webgl"){if(this.#c?.unconfigure?.(),!this.#s){let s=Rr(),o=s.getContext("webgl2",$n);if(!o)throw new Error("WebGL2 not available");this.#s=s,this.#l=o}n=this.#s}else{if(!this.#i){let s=Rr(),o=s.getContext("webgpu");if(!o)throw new Error("WebGPU canvas context not available");this.#i=s,this.#c=o}this.#c.configure({device:this.#n,format:this.#t,alphaMode:"premultiplied"}),n=this.#i}let i=this.#r;n.width=i.width,n.height=i.height,n.style.background=this.#o,n.style.visibility=i.style.visibility,this.#e.camera.detach(),i.replaceWith(n),this.#r=n,this.#e.camera.attach(n),this.#e.setRenderer(e,{gl:this.#l}),this.#D=null,this.onRendererChange?.(e,r)}setInitialTransform(e){Cr(this.#k,e),this.#e.camera.framed=!1;for(let r of this.#u)r.onSource?.(this.#S,this.#H({initialTransform:e??null}))}#G(e){++this.#P,this.#I(),e?this.#A.unload():this.#A.close(),this.#e.clear(),this.#h.unload(),this.#C=null,this.#S=e,this.#R=void 0,this.#w=!!e}async open(e){if(this.#M)return;let r=Me(e),n={...r,slowMo:r.slowMo??!0};this.#G(n);let i=this.#P,s=()=>i===this.#P;this.#A.open(n,this.#e.clock),this.#K(!1),Cr(this.#k,n.initialTransform),this.setBackground(n.background??"#000"),n.controls&&this.#e.camera.configure({mode:n.controls}),this.#$(),n.slowMo||this.#e.setSpeed(1),this.#e.camera.framed=!1;for(let o of this.#u)o.onSource?.(n,this.#H());try{if(n.audioUrl&&this.#h.load(n.audioUrl).then(()=>{s()&&this.#B()}),n.staticUrl){let o=await this.#e.openSogUrl(n.staticUrl);if(!s()){this.#e.remove(o);return}this.#C=o,n.staticTransform&&this.#C.setTransform(Cr(A.create(),n.staticTransform))}await Yo(this.#e,n)}catch(o){if(!s())return;this.#A.unload(),this.#w=!1,this.onError?.(o instanceof Error?o:new Error(String(o)),"load");return}s()&&(this.#B(),this.#N())}async add(e,{transform:r=null,visibility:n=1,play:i=!0}={}){if(this.#M)return null;let s=await Yo(this.#e,e,{independentClock:!0});if(this.#M)return this.#e.remove(s),null;if(r){let o=r.length===16?r:Cr(A.create(),r);s.setTransform(o)}return n!==1&&s.setVisibility(n),i&&s.isDynamic&&s.play(),this.#x=!0,this.#N(),s}remove(e){this.#M||!e||(this.#e.remove(e),this.#C===e&&(this.#C=null),this.#e.objects.length||(this.#x=!1,this.#I()))}close(){if(!this.#M){this.#G(null),this.#$(),this.#x=!1;for(let e of this.#u)e.onSource?.(null,this.#H())}}async enterXR(e="vr",{scale:r=this.xrScale}={}){if(this.#M)throw new Error("Player disposed");if(this.#y)return this.#y;if(this.#_)throw new Error("WebGPU device lost");if(this.#b)throw new Error("XR session already starting");if(!this.supportsXR(e))throw new Error(`${e.toUpperCase()} not supported`);let n=this.xrMode;this.#b=!0,this.#I(),this.#e.camera.detach();let i=[...new Set(this.#u.flatMap(u=>u.xrFeatures??[]))],s=()=>this.#l??(this.#a??=Rr().getContext("webgl2",$n)),o=null,a=!1,l=!1,h=0,c,p=new Promise(u=>{c=u}),d={onReset:()=>{if(l)for(let u of this.#u)u.onXRReset?.()},onDraw:u=>{if(l)for(let m of this.#u)m.onXRDraw?.(u)},onFrame:({now:u,frame:m,pose:f,space:g})=>{if(!l)return;let y=$o(u,h,1/72);h=u,this.#B();let v={dt:y,now:u,frame:m,pose:f,space:g,sources:m.session.inputSources,xr:o,player:this.#e,placement:null,roomMatrix:null,scale:1,hands:null,manipulator:null,layers:[],uiActive:this.#u.some(_=>_.uiActive),uiDragging:this.#u.some(_=>_.uiDragging)};for(let _ of this.#u)_.onXRInput?.(v);v.placement&&(o.placement=v.placement);for(let _ of this.#u)_.onXRFrame?.(v);o.binding&&v.layers.length?o.layers=v.layers:o.binding&&o.layers.length&&(o.layers=[]),this.#Z(f.transform.matrix,v.placement??this.#k,v.scale),this.#j()},onEnd:()=>{if(!l){a=!0;return}for(let u of this.#u)u.onXREnd?.();if(this.#y===o){let u=o.mode;this.#y=null,this.#v=null,this.#A.setMode("2d"),this.#U(),this.onXRChange?.("none",u)}c()}};try{o=await this.#e.enterXR({mode:e,features:i,gl:s,scale:r,...d});let u=o.api==="webgpu"?{device:this.#n,format:o.binding.getPreferredColorFormat()}:null,m={...this.#H(),xr:o,gpu:u,spawnOf:this.#g,manipulator:null};for(let f of this.#u)await f.onXRStart?.(m);if(a||o.ended)throw new Error("XR session ended")}catch(u){if(o){o.onFrame=o.onDraw=o.onReset=o.onEnd=null;for(let m of this.#u)m.onXREnd?.();o.exit()}throw this.#U(),u}finally{this.#b=!1}return l=!0,this.#y=o,this.#v={promise:p,resolve:c},this.#A.setMode(e),this.onXRChange?.(e,n),o}async exitXR(){let e=this.#y,r=this.#v;e&&(await e.exit(),await r?.promise)}dispose(){if(this.#M)return;this.#M=!0,++this.#P,this.#I(),this.#A.close();for(let n of this.#O)n();this.#O=[];let e=this.#y,r=this.#v;this.#y=null,this.#v=null,e&&(e.onFrame=e.onDraw=e.onReset=e.onEnd=null,e.exit()),r?.resolve();for(let n of this.#u)n.dispose?.();this.#e.camera.detach(),this.#h.dispose(),this.#e.dispose(),this.#c?.unconfigure?.(),this.#p?.getContext("webgpu")?.unconfigure?.(),this.#a?.getExtension("WEBGL_lose_context")?.loseContext(),this.#a=null,this.#i?.remove(),this.#s?.remove()}[Symbol.dispose](){this.dispose()}#W(){typeof this.#e.on=="function"&&this.#O.push(this.#e.on("ready",()=>this.#B()),this.#e.on("error",({error:e})=>{this.#w&&(this.#A.unload(),this.#w=!1,this.onError?.(Object.assign(new Error(e.message),e),"load"))}),this.#e.on("ended",({object:e})=>{e===null&&(this.#e.clock.ended=!1,this.onEnded?.(this.#S))}))}#N(){!this.#y&&!this.#T&&!this.#_&&!this.#M&&(this.#T=requestAnimationFrame(this.#q))}#U(){this.#e.camera.attach(this.#r),this.#D=null,!this.#w&&this.#e.isReady&&this.#Y(),(this.#x||this.#w)&&this.#N()}#I(){this.#T&&cancelAnimationFrame(this.#T),this.#T=0,this.#L=0}#q=e=>{this.#T=requestAnimationFrame(this.#q);let r=$o(e,this.#L,1/60);if(this.#L=e,this.#B(),!this.#x&&!this.#w)return this.#I();let n=this.#e.camera;n.update(r),this.#Q();let{width:i,height:s}=this.#r;if(i&&s&&(this.#z(i,s)&&this.#X(e,i,s),this.#K(n.framed),n.framed)){let{pose:o,projection:a}=n.view({aspect:i/s,zeroToOne:!1});this.#Z(o,this.#k,1);for(let l of this.#u)l.onScreenFrame?.({dt:r,canvas:this.#r,pose:o,projection:a,player:this.#e,splatsMask:this.#V})}this.#j()};#z(e,r){let n=this.#e,i=n.objects;if(n.renderer!=="webgpu"||this.#w||!n.camera.framed||!i?.length||i.some(c=>!c.isReady||c.isBuffering||c.isDynamic&&c.playing))return this.#D=null,!0;let{pose:o,projection:a}=n.camera.view({aspect:e/r,zeroToOne:!0}),l=this.#D;return l&&l.width===e&&l.height===r&&l.time===n.clock.time&&A.exactEquals(l.pose,o)&&A.exactEquals(l.proj,a)&&A.exactEquals(l.model,this.#k)&&l.objs.length===i.length&&i.every((c,p)=>Lu(l.objs[p],c))?l.settle>0?(--l.settle,!0):!1:(this.#D={width:e,height:r,time:n.clock.time,pose:A.clone(o),proj:A.clone(a),model:A.clone(this.#k),objs:i.map(c=>({obj:c,vis:c.visibility,time:c.time,tf:c.transform?A.clone(c.transform):null})),settle:i.some(c=>c.isDynamic)?2:1},!0)}#X(e,r,n){if(this.#e.renderer==="webgpu"){let s=this.#c.getCurrentTexture();this.#e.renderFrame({now:e,width:r,height:n,target:s,model:this.#k});return}let i=this.#l;i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clearDepth(1),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.disable(i.DEPTH_TEST),this.#e.renderFrame({now:e,width:r,height:n,model:this.#k})}#V=()=>{if(!this.#C||this.#e.renderer!=="webgpu")return this.#r;let e=Math.max(1,this.#r.width>>2),r=Math.max(1,this.#r.height>>2);this.#p||(this.#p=new OffscreenCanvas(e,r),this.#p.getContext("webgpu").configure({device:this.#n,format:this.#t,alphaMode:"premultiplied"})),this.#p.width!==e&&(this.#p.width=e),this.#p.height!==r&&(this.#p.height=r);let n=this.#p.getContext("webgpu").getCurrentTexture();return this.#e.renderFrame({width:e,height:r,target:n,model:this.#k,filter:s=>s!==this.#C})?this.#p:null};#B(){if(!this.#w)return;let e=this.#e;if(!e.isReady||!this.#h.isLoaded){let r=e.error;r&&(this.#A.unload(),this.#w=!1,this.onError?.(Object.assign(new Error(r.message),r),"load"));return}this.#w=!1,this.#R=e.viewpoint("vr")??e.viewpoint("display"),this.#Y(),e.play();for(let r of this.#u)r.onReady?.(this.#H());this.onProgress?.(100),this.onReady?.()}#Y(){let e=this.#S,r=this.#e;if(this.#y||r.camera.framed||r.viewpoint("display",this.#k)||!e?.initialTransform&&!e?.sceneCenter&&e?.origin!=="eyes")return;let n=r.bounds(this.#k),i=r.pivot?.(this.#k)??null,s=null;if(e.sceneCenter?(M.set(this.#F,e.sceneCenter.x,e.sceneCenter.y,e.sceneCenter.z),s=M.transformMat4(this.#F,this.#F,this.#k)):i?s=i:n&&(s=M.lerp(this.#F,n.min,n.max,.5)),!s)return;let o=i??s;n&&r.camera.frame({bounds:n,adaptive:r.portalBounds?.(this.#k)??null,pivot:o,keepPose:!0});let{eye:a,target:l}=Ho(s,e.origin??"floor");A.targetTo(this.#E,a,l,[0,1,0]),r.camera.place({eye:a,orientation:Ru(this.#E),markFramed:!0})}#j(){let e=this.#e;this.#w&&this.onProgress?.(Math.round(e.progress*100)),e.clock.ended&&(e.clock.ended=!1,this.onEnded?.(this.#S)),this.onFrame?.()}#Z(e,r,n=1){let i=this.#S?.audioPosition,s=i?[i.x,i.y,i.z]:null;if(!s){let o=this.#e.bounds();o&&(s=M.lerp(this.#F,o.min,o.max,.5))}s&&this.#h.setSourcePose(r,s,n!==1?1/n:1),this.#h.setListenerPose(e)}#H(e=null){return{app:this,player:this.#e,device:this.#n,source:this.#S,model:this.#k,viewpoint:this.#R??null,...e}}#K(e){this.#r.style.visibility=e?"visible":"hidden"}#$(){let e=this.#S?.rotationLimits;this.#e.camera?.configure?.({limits:e===void 0?Au:e})}#Q(){let e=this.#r,r=Math.min(Math.max(globalThis.devicePixelRatio||1,1),2),n=Math.round((e.clientWidth||0)*r),i=Math.round((e.clientHeight||0)*r);n>0&&i>0&&(e.width!==n||e.height!==i)&&(e.width=n,e.height=i)}};async function Lr(t="@gracia/web-sdk/wasm",{retries:e=4,delayMs:r=1e3,signal:n=null}={}){for(let i=0;;i++){n?.throwIfAborted?.();try{return(await import(t)).GraciaWebPlayer}catch(s){if(i>=e||n?.aborted)throw s;await new Promise((o,a)=>{let l=setTimeout(()=>{n?.removeEventListener?.("abort",h),o()},r),h=()=>{clearTimeout(l),a(n.reason)};n?.addEventListener?.("abort",h,{once:!0})})}}}import{useCallback as Ou,useEffect as Zn,useMemo as Xt,useReducer as Iu,useRef as je,useState as Fu,useSyncExternalStore as Nu}from"react";var jo={app:null,isContentReady:!1,isLoading:!1,progress:0,renderer:"webgpu",xrMode:"none",error:null,isPlaying:!1,isBuffering:!1,duration:0,controlsType:"orbit",isMuted:!0,hasSounds:!1,volume:1,speed:1};function Du(t,e){switch(e.type){case"init":return{...t,app:e.app,renderer:e.renderer};case"frame":return{...t,isPlaying:e.isPlaying,isBuffering:e.isBuffering,duration:e.duration,isMuted:e.isMuted,speed:e.speed,hasSounds:e.hasSounds};case"progress":return t.progress===e.value?t:{...t,progress:e.value};case"ready":return{...t,isContentReady:!0,isLoading:!1,progress:100};case"renderer":return t.renderer===e.renderer?t:{...t,renderer:e.renderer};case"xr":return t.xrMode===e.xrMode?t:{...t,xrMode:e.xrMode};case"error":return{...t,error:e.error,isLoading:!1};case"open":return{...t,error:null,isLoading:!0,progress:0,duration:0,...e.controlsType?{controlsType:e.controlsType}:{}};case"close":return{...t,isContentReady:!1,isLoading:!1,progress:0,isPlaying:!1,isBuffering:!1,duration:0,hasSounds:!1};case"reset":return{...jo,renderer:t.renderer};case"camera_controls":return t.controlsType===e.controlsType?t:{...t,controlsType:e.controlsType};case"set_volume":return{...t,volume:e.volume}}}function kr(t){return Nu(t.subscribeTime,t.getTime,t.getTime)}function Ar(t){let{containerRef:e,device:r=null,renderer:n="auto",xrRenderer:i="auto",xrScale:s,plugins:o,wasmUrl:a,moduleFactory:l,onReady:h,onProgress:c,onRendererChange:p,onXRChange:d,onXRStart:u,onXREnd:m,eventLogger:f}=t,[g,y]=Iu(Du,{...jo,renderer:n==="webgl"?"webgl":"webgpu"}),[v,_]=Fu({vr:!1,ar:!1}),w=je(null),x=je(g);x.current=g;let b=je(0),L=je(new Set),O=Ou(I=>{if(b.current!==I){b.current=I;for(let W of L.current)W()}},[]),C=je({onReady:h,onProgress:c,onRendererChange:p,onXRChange:d,onXRStart:u,onXREnd:m,eventLogger:f});C.current={onReady:h,onProgress:c,onRendererChange:p,onXRChange:d,onXRStart:u,onXREnd:m,eventLogger:f};let B=je(s);B.current=s;let G=je(o);G.current=o,Zn(()=>{let I=e.current;if(!I)return;let W=!1,$e=new AbortController;return(async()=>{try{let xe=a??(typeof __GRACIA_MODULE_URL__=="string"?__GRACIA_MODULE_URL__:void 0);if(!l&&!xe)throw new Error("[gr-react] Either wasmUrl or moduleFactory must be provided");let ke=l?await l():await Lr(xe,{signal:$e.signal});if(W)return;let R=(G.current??[]).filter(Boolean),N=await lt.create(ke,{container:I,device:r,renderer:n,xrRenderer:i,xrScale:B.current,plugins:R});if(W){N.dispose();return}N.xrScale=B.current,w.current=N,_({vr:N.supportsXR("vr"),ar:N.supportsXR("ar")}),N.onProgress=F=>{y({type:"progress",value:F}),C.current.onProgress?.(F)},N.onReady=()=>{y({type:"ready"}),C.current.onReady?.()},N.onFrame=()=>{let F=N.player;if(!F)return;O(F.clock.time);let V=x.current,ve=F.clock.playing,nt=F.isBuffering||N.audio.isBuffering,yr=F.duration>0?F.duration:V.duration,xr=!N.audioEnabled,Nt=F.clock.speed,vr=F.hasSounds;V.isPlaying===ve&&V.isBuffering===nt&&V.duration===yr&&V.isMuted===xr&&V.speed===Nt&&V.hasSounds===vr||y({type:"frame",isPlaying:ve,isBuffering:nt,duration:yr,isMuted:xr,speed:Nt,hasSounds:vr})},N.onRendererChange=(F,V)=>{y({type:"renderer",renderer:F}),C.current.onRendererChange?.(F,V)},N.onXRChange=(F,V)=>{y({type:"xr",xrMode:F}),C.current.onXRChange?.(F,V),V!=="none"&&F==="none"&&C.current.onXREnd?.(),V==="none"&&F!=="none"&&C.current.onXRStart?.()},N.onError=(F,V)=>{y({type:"error",error:F}),C.current.eventLogger?.error?.(F,{phase:V??"xr",renderer:x.current.renderer,xr:x.current.xrMode})},N.start(),y({type:"init",app:N,renderer:N.renderer}),y({type:"camera_controls",controlsType:N.camera.mode})}catch(xe){if(W)return;let ke=xe instanceof Error?xe:new Error(String(xe));y({type:"error",error:ke}),C.current.eventLogger?.error?.(ke,{phase:"init",renderer:x.current.renderer,xr:x.current.xrMode})}})(),()=>{W=!0,$e.abort(),w.current?.dispose(),w.current=null,O(0),y({type:"reset"})}},[e,r,n,i,l,a,O]);let{app:P}=g;Zn(()=>{P&&(P.xrScale=s)},[P,s]),Zn(()=>{let I=navigator.xr;if(!I||!P)return;let W=async()=>{await P.checkXR(),_({vr:P.supportsXR("vr"),ar:P.supportsXR("ar")})};return I.addEventListener("devicechange",W),()=>I.removeEventListener("devicechange",W)},[P]);let S=Xt(()=>({vrSupported:v.vr,arSupported:v.ar,mode:g.xrMode,isActive:g.xrMode!=="none",renderer:P?.xrRenderer??"webgl",enter:async(I="vr")=>{P?.xr&&await P.exitXR(),await P?.enterXR(I)},exit:async()=>{await P?.exitXR()}}),[P,g.xrMode,v.vr,v.ar]),E=Xt(()=>({getTime:()=>b.current,subscribeTime:I=>(L.current.add(I),()=>{L.current.delete(I)}),play:()=>P?.player.play(),pause:()=>P?.player.pause(),togglePlay:()=>{let I=P?.player;if(!I)return;let W=!I.clock.playing;W?I.play():I.pause(),C.current.eventLogger?.event?.("play_pause",{playing:W,xr:x.current.xrMode})},seek:I=>{P?.player.seek(I),O(I),C.current.eventLogger?.event?.("seek",{position:I,xr:x.current.xrMode})},setSpeed:I=>{P?.player.setSpeed(I),C.current.eventLogger?.event?.("speed",{speed:I,xr:x.current.xrMode})},setVolume:I=>{y({type:"set_volume",volume:I}),P?.setVolume(I)},toggleMute:()=>{let I=!P?.audioEnabled;I?P?.enableAudio():P?.disableAudio(),C.current.eventLogger?.event?.("mute_toggle",{muted:!I,xr:x.current.xrMode})},setAudio:I=>{P?.audio.load(I)}}),[P,O]),U=Xt(()=>({controlsType:g.controlsType,zoom:I=>P?.camera.input({zoomFactor:I}),reset:()=>{P?.camera.reset(),C.current.eventLogger?.event?.("reset",{xr:x.current.xrMode})},setControls:I=>{if(!P)return;P.camera.configure({mode:I});let W=P.camera.mode;y({type:"camera_controls",controlsType:W}),C.current.eventLogger?.event?.("camera_controls",{controls:W,requestedControls:I,xr:x.current.xrMode})}}),[P,g.controlsType]),Y=Xt(()=>({open(I){if(!P)return;let W=Me(I);O(0),y({type:"open",controlsType:W.controls}),P.open(W)},close(){P?.close(),O(0),y({type:"close"})},setRenderer(I){P?.setRenderer(I)},dispose(){P?.dispose()}}),[P,O]),H=Xt(()=>({isPlaying:g.isPlaying,isBuffering:g.isBuffering,duration:g.duration,isMuted:g.isMuted,hasSounds:g.hasSounds,volume:g.volume,speed:g.speed,...E}),[g.isPlaying,g.isBuffering,g.duration,g.isMuted,g.hasSounds,g.volume,g.speed,E]);return{app:P,player:P?.player??null,device:P?.device??null,isInitialized:P!==null,isLoading:g.isLoading,isContentReady:g.isContentReady,progress:g.progress,renderer:g.renderer,xrMode:g.xrMode,error:g.error,isRebuffering:g.isContentReady&&(g.isLoading||g.isBuffering),...Y,playback:H,camera:U,xr:S}}import{useCallback as Vt,useEffect as Kn,useRef as ct,useState as Zo}from"react";function Or(t,e={}){let{app:r,open:n}=t,i=e.overlay??null,[s,o]=Zo([]),[a,l]=Zo(-1),h=ct(s);h.current=s;let c=ct(a);c.current=a;let p=ct(e.onSceneEnd);p.current=e.onSceneEnd;let d=ct(n);d.current=n;let u=ct(0),m=ct(!0);Kn(()=>(m.current=!0,()=>{m.current=!1,u.current++}),[]);let f=Vt(x=>{let b=h.current;if(x<0||x>=b.length)return;let L=b[x];c.current=x,l(x),i&&(i.sceneIndex=x),d.current(L)},[i]),g=Vt(x=>{let b=(x??[]).map(L=>({...L,slowMo:L.slowMo??!0}));h.current=b,c.current=-1,o(b),l(-1),i&&(i.sources=b)},[i]);Kn(()=>{if(i)return i.sources=h.current,c.current>=0&&(i.sceneIndex=c.current),i.onSceneChange=(x,b)=>f(b),()=>{i.onSceneChange=null}},[i,f]),Kn(()=>{if(r)return r.onEnded=x=>{let b=c.current,L=x??h.current[b];L&&p.current?.(L,b),(L?.autoSwitchToNext??!0)&&b>=0&&b<h.current.length-1&&f(b+1)},()=>{r.onEnded=null}},[r,f]);let y=Vt(()=>f(c.current+1),[f]),v=Vt(()=>f(c.current-1),[f]),_=Vt(async(x,b)=>{let L=++u.current,O=await at(x,{streamingBaseUrl:b});!m.current||L!==u.current||(g(O),O.length>0&&f(0))},[g,f]),w=a>=0&&a<s.length?s[a]:null;return{sources:s,index:a,total:s.length,currentSource:w,hasNext:a>=0&&a<s.length-1,hasPrev:a>0,hasAudio:!!w?.audioUrl||t.playback.hasSounds,setSources:g,load:_,next:y,prev:v,goTo:f}}import{jsx as q,jsxs as zu}from"react/jsx-runtime";function Ko(){return q("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:q("path",{d:"M5.74023 18.7266V5.17188C5.74023 4.68359 5.86068 4.32552 6.10156 4.09766C6.34245 3.86328 6.62891 3.74609 6.96094 3.74609C7.25391 3.74609 7.55339 3.83073 7.85938 4L19.2363 10.6504C19.64 10.8848 19.9199 11.0964 20.0762 11.2852C20.2389 11.4674 20.3203 11.6888 20.3203 11.9492C20.3203 12.2031 20.2389 12.4245 20.0762 12.6133C19.9199 12.8021 19.64 13.0137 19.2363 13.248L7.85938 19.8984C7.55339 20.0677 7.25391 20.1523 6.96094 20.1523C6.62891 20.1523 6.34245 20.0352 6.10156 19.8008C5.86068 19.5664 5.74023 19.2083 5.74023 18.7266Z"})})}function Qo(){return q("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:q("path",{d:"M7.3418 20.0254C6.91211 20.0254 6.58659 19.9147 6.36523 19.6934C6.15039 19.472 6.04297 19.1465 6.04297 18.7168V5.17188C6.04297 4.74219 6.15039 4.41992 6.36523 4.20508C6.58659 3.98372 6.91211 3.87305 7.3418 3.87305H9.56836C9.99154 3.87305 10.3138 3.97721 10.5352 4.18555C10.7565 4.39388 10.8672 4.72266 10.8672 5.17188V18.7168C10.8672 19.1465 10.7565 19.472 10.5352 19.6934C10.3138 19.9147 9.99154 20.0254 9.56836 20.0254H7.3418ZM14.4414 20.0254C14.0117 20.0254 13.6862 19.9147 13.4648 19.6934C13.2435 19.472 13.1328 19.1465 13.1328 18.7168V5.17188C13.1328 4.74219 13.2435 4.41992 13.4648 4.20508C13.6862 3.98372 14.0117 3.87305 14.4414 3.87305H16.6582C17.0879 3.87305 17.4102 3.97721 17.625 4.18555C17.8464 4.39388 17.957 4.72266 17.957 5.17188V18.7168C17.957 19.1465 17.8464 19.472 17.625 19.6934C17.4102 19.9147 17.0879 20.0254 16.6582 20.0254H14.4414Z"})})}function Jo(){return q("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:q("path",{d:"M8.03125 15.5391C7.5 15.5391 7.10156 15.4036 6.83594 15.1328C6.57031 14.8568 6.4375 14.4375 6.4375 13.875V10.8828C6.4375 10.362 6.55208 9.97135 6.78125 9.71094L15.6875 18.6094C15.625 18.8333 15.5208 18.9974 15.375 19.1016C15.2292 19.2057 15.0547 19.2578 14.8516 19.2578C14.6745 19.2578 14.5052 19.2188 14.3438 19.1406C14.1823 19.0625 14.0104 18.9375 13.8281 18.7656L10.4531 15.6094C10.401 15.5625 10.3359 15.5391 10.2578 15.5391H8.03125ZM15.7422 14.3984L10.3203 8.99219H10.5547C10.6016 8.99219 10.6458 8.97135 10.6875 8.92969L13.8281 6.01562C14.0312 5.82812 14.2057 5.69271 14.3516 5.60938C14.4974 5.52083 14.6615 5.47656 14.8438 5.47656C15.1094 5.47656 15.3255 5.56771 15.4922 5.75C15.6589 5.92708 15.7422 6.14323 15.7422 6.39844V14.3984ZM18.4453 20.0781L5.05469 6.70312C4.9401 6.58854 4.88281 6.44792 4.88281 6.28125C4.88281 6.10938 4.9401 5.96615 5.05469 5.85156C5.17448 5.73177 5.31771 5.67448 5.48438 5.67969C5.65104 5.67969 5.79427 5.73698 5.91406 5.85156L19.2891 19.2266C19.4089 19.3464 19.4688 19.487 19.4688 19.6484C19.4688 19.8151 19.4089 19.9583 19.2891 20.0781C19.1797 20.1979 19.0391 20.2578 18.8672 20.2578C18.7005 20.2578 18.5599 20.1979 18.4453 20.0781Z"})})}function ea(){return q("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:q("path",{d:"M11.7031 19.2578C11.5208 19.2578 11.349 19.2188 11.1875 19.1406C11.026 19.0625 10.8568 18.9375 10.6797 18.7656L7.35156 15.6094C7.29948 15.5625 7.23438 15.5391 7.15625 15.5391H4.91406C4.38802 15.5391 3.98438 15.3958 3.70312 15.1094C3.42188 14.8229 3.28125 14.3958 3.28125 13.8281V10.9219C3.28125 10.3594 3.42188 9.9349 3.70312 9.64844C3.98438 9.35677 4.38802 9.21094 4.91406 9.21094H7.15625C7.23438 9.21094 7.29948 9.1875 7.35156 9.14062L10.6797 6.01562C10.8828 5.82812 11.0547 5.69271 11.1953 5.60938C11.3411 5.52083 11.5052 5.47656 11.6875 5.47656C11.9531 5.47656 12.1693 5.56771 12.3359 5.75C12.5026 5.92708 12.5859 6.14323 12.5859 6.39844V18.3828C12.5859 18.6328 12.5026 18.8411 12.3359 19.0078C12.1745 19.1745 11.9635 19.2578 11.7031 19.2578ZM15.375 15.6875C15.2188 15.5781 15.1302 15.4375 15.1094 15.2656C15.0885 15.0938 15.138 14.9245 15.2578 14.7578C15.4818 14.4401 15.6562 14.0755 15.7812 13.6641C15.9062 13.2474 15.9688 12.8125 15.9688 12.3594C15.9688 11.9062 15.9062 11.4714 15.7812 11.0547C15.6615 10.638 15.487 10.2734 15.2578 9.96094C15.1328 9.79948 15.0807 9.63281 15.1016 9.46094C15.1276 9.28385 15.2188 9.14062 15.375 9.03125C15.5104 8.9375 15.6589 8.90625 15.8203 8.9375C15.9818 8.96875 16.1146 9.0599 16.2188 9.21094C16.5208 9.60677 16.7552 10.0807 16.9219 10.6328C17.0938 11.1849 17.1797 11.7604 17.1797 12.3594C17.1797 12.9583 17.0938 13.5339 16.9219 14.0859C16.7552 14.638 16.5208 15.112 16.2188 15.5078C16.1146 15.6589 15.9818 15.75 15.8203 15.7812C15.6589 15.8073 15.5104 15.776 15.375 15.6875ZM18.2734 17.7266C18.1328 17.6276 18.0521 17.4974 18.0312 17.3359C18.0104 17.1693 18.0547 17.0052 18.1641 16.8438C18.5859 16.2344 18.9141 15.5443 19.1484 14.7734C19.388 13.9974 19.5078 13.1927 19.5078 12.3594C19.5078 11.526 19.3906 10.7214 19.1562 9.94531C18.9219 9.16927 18.5911 8.47917 18.1641 7.875C18.0495 7.71354 18.0026 7.55208 18.0234 7.39062C18.0495 7.22396 18.1328 7.09115 18.2734 6.99219C18.4193 6.89323 18.5729 6.85938 18.7344 6.89062C18.8958 6.92188 19.0286 7.01302 19.1328 7.16406C19.638 7.84115 20.0286 8.63542 20.3047 9.54688C20.5807 10.4583 20.7188 11.3958 20.7188 12.3594C20.7188 13.3229 20.5781 14.2578 20.2969 15.1641C20.0208 16.0703 19.6328 16.8672 19.1328 17.5547C19.0286 17.7057 18.8958 17.7969 18.7344 17.8281C18.5729 17.8542 18.4193 17.8203 18.2734 17.7266Z"})})}function ze(){return q("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:q("path",{d:"M5.42188 13.1953V6.4375C5.42188 5.625 5.6224 5.01302 6.02344 4.60156C6.42969 4.1901 7.03646 3.98438 7.84375 3.98438H11.4297V9.71875C11.4297 10.7031 11.9219 11.1953 12.9062 11.1953H18.5625V18.2891C18.5625 19.1016 18.3594 19.7109 17.9531 20.1172C17.5521 20.5286 16.9479 20.7344 16.1406 20.7344H9.78125C10 20.3646 10.1667 19.9688 10.2812 19.5469C10.401 19.125 10.4609 18.6901 10.4609 18.2422C10.4609 17.5495 10.3307 16.8984 10.0703 16.2891C9.8099 15.6797 9.44792 15.1432 8.98438 14.6797C8.52083 14.2161 7.98438 13.8542 7.375 13.5938C6.76562 13.3281 6.11458 13.1953 5.42188 13.1953ZM12.9297 10.125C12.6432 10.125 12.5 9.98438 12.5 9.70312V4.07031C12.6615 4.09635 12.8255 4.16667 12.9922 4.28125C13.1589 4.39062 13.3333 4.53906 13.5156 4.72656L17.8203 9.10938C18.0078 9.30208 18.1562 9.47917 18.2656 9.64062C18.375 9.80208 18.4427 9.96354 18.4688 10.125H12.9297ZM5.42188 22.2109C4.88021 22.2109 4.36979 22.1068 3.89062 21.8984C3.41146 21.6953 2.98958 21.4115 2.625 21.0469C2.26042 20.6823 1.97396 20.2604 1.76562 19.7812C1.55729 19.3021 1.45312 18.7891 1.45312 18.2422C1.45312 17.6953 1.55729 17.1849 1.76562 16.7109C1.97396 16.2318 2.26042 15.8099 2.625 15.4453C2.98958 15.0755 3.41146 14.7891 3.89062 14.5859C4.36979 14.3776 4.88021 14.2734 5.42188 14.2734C5.96875 14.2734 6.48177 14.3776 6.96094 14.5859C7.4401 14.7891 7.86198 15.0729 8.22656 15.4375C8.59115 15.8021 8.875 16.224 9.07812 16.7031C9.28646 17.1823 9.39062 17.6953 9.39062 18.2422C9.39062 18.7839 9.28646 19.2943 9.07812 19.7734C8.86979 20.2526 8.58073 20.6745 8.21094 21.0391C7.84635 21.4036 7.42448 21.6901 6.94531 21.8984C6.46615 22.1068 5.95833 22.2109 5.42188 22.2109ZM5.42188 20.7266C5.56771 20.7266 5.68229 20.6823 5.76562 20.5938C5.85417 20.5052 5.89844 20.3906 5.89844 20.25V18.7188H7.42969C7.57031 18.7188 7.6849 18.6745 7.77344 18.5859C7.86198 18.5026 7.90625 18.388 7.90625 18.2422C7.90625 18.0964 7.86198 17.9818 7.77344 17.8984C7.6849 17.8099 7.57031 17.7656 7.42969 17.7656H5.89844V16.2344C5.89844 16.0938 5.85417 15.9792 5.76562 15.8906C5.68229 15.8021 5.56771 15.7578 5.42188 15.7578C5.27604 15.7578 5.15885 15.8021 5.07031 15.8906C4.98698 15.9792 4.94531 16.0938 4.94531 16.2344V17.7656H3.41406C3.27344 17.7656 3.15885 17.8099 3.07031 17.8984C2.98177 17.9818 2.9375 18.0964 2.9375 18.2422C2.9375 18.388 2.98177 18.5026 3.07031 18.5859C3.15885 18.6745 3.27344 18.7188 3.41406 18.7188H4.94531V20.25C4.94531 20.3906 4.98698 20.5052 5.07031 20.5938C5.15885 20.6823 5.27604 20.7266 5.42188 20.7266Z"})})}function ta(){return q("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:q("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M5.75 6.5A3.75 3.75 0 0 0 2 10.25v3.5a3.75 3.75 0 0 0 3.75 3.75h7.5A3.75 3.75 0 0 0 17 13.75v-.46l2.9 2.16A1.25 1.25 0 0 0 22 14.45v-4.9a1.25 1.25 0 0 0-2.1-1L17 10.71v-.46a3.75 3.75 0 0 0-3.75-3.75h-7.5ZM6 8h7a2.5 2.5 0 0 1 2.5 2.5v3A2.5 2.5 0 0 1 13 16H6a2.5 2.5 0 0 1-2.5-2.5v-3A2.5 2.5 0 0 1 6 8Zm11 4.6v-1.2l3.5-2.61v6.42L17 12.6Z"})})}function Ir(){return q("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:q("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M5.25 6.75C3.46 6.75 2 8.21 2 10v4c0 1.79 1.46 3.25 3.25 3.25h3.24c.83 0 1.55-.54 1.8-1.33l.52-1.67h2.38l.52 1.67c.25.79.97 1.33 1.8 1.33h3.24c1.79 0 3.25-1.46 3.25-3.25v-4c0-1.79-1.46-3.25-3.25-3.25H5.25Zm.67 3.42c-.84 0-1.52.68-1.52 1.52v.62c0 .84.68 1.52 1.52 1.52h1.96c.84 0 1.52-.68 1.52-1.52v-.62c0-.84-.68-1.52-1.52-1.52H5.92Zm10.2 0c-.84 0-1.52.68-1.52 1.52v.62c0 .84.68 1.52 1.52 1.52h1.96c.84 0 1.52-.68 1.52-1.52v-.62c0-.84-.68-1.52-1.52-1.52h-1.96Z"})})}function Fr(){return zu("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:[q("path",{d:"M5.5 3.75c-.97 0-1.75.78-1.75 1.75v2.25c0 .41-.34.75-.75.75s-.75-.34-.75-.75V5.5A3.25 3.25 0 0 1 5.5 2.25h2.25c.41 0 .75.34.75.75s-.34.75-.75.75H5.5ZM16.25 3c0-.41.34-.75.75-.75h1.5a3.25 3.25 0 0 1 3.25 3.25v2.25c0 .41-.34.75-.75.75s-.75-.34-.75-.75V5.5c0-.97-.78-1.75-1.75-1.75H17c-.41 0-.75-.34-.75-.75ZM3 15.5c.41 0 .75.34.75.75v2.25c0 .97.78 1.75 1.75 1.75h2.25c.41 0 .75.34.75.75s-.34.75-.75.75H5.5a3.25 3.25 0 0 1-3.25-3.25v-2.25c0-.41.34-.75.75-.75ZM21 15.5c.41 0 .75.34.75.75v2.25a3.25 3.25 0 0 1-3.25 3.25H17c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h1.5c.97 0 1.75-.78 1.75-1.75v-2.25c0-.41.34-.75.75-.75Z"}),q("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12 7.25a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5Zm0 1.5a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5Z"})]})}function ra(){return q("svg",{className:"gr-player__icon",viewBox:"0 0 24 24","aria-hidden":"true",children:q("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5ZM8.97 8.97a.75.75 0 0 1 1.06 0L12 10.94l1.97-1.97a.75.75 0 1 1 1.06 1.06L13.06 12l1.97 1.97a.75.75 0 0 1-1.06 1.06L12 13.06l-1.97 1.97a.75.75 0 0 1-1.06-1.06L10.94 12l-1.97-1.97a.75.75 0 0 1 0-1.06Z"})})}function na(){return q("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:q("path",{d:"m480-236 93-93q12-12 29-12t29 12q12 12 12 29t-12 29L508-148q-6 6-13 8.5t-15 2.5q-8 0-15-2.5t-13-8.5L329-271q-12-12-12-29t12-29q12-12 29-12t29 12l93 93Zm0-484-93 93q-12 12-29 12t-29-12q-12-12-12-29t12-29l123-123q6-6 13-8.5t15-2.5q8 0 15 2.5t13 8.5l123 123q12 12 12 29t-12 29q-12 12-29 12t-29-12l-93-93Z"})})}function ia({active:t=!1}){return q("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:t?q("path",{d:"M240-240h-80q-17 0-28.5-11.5T120-280q0-17 11.5-28.5T160-320h120q17 0 28.5 11.5T320-280v120q0 17-11.5 28.5T280-120q-17 0-28.5-11.5T240-160v-80Zm480 0v80q0 17-11.5 28.5T680-120q-17 0-28.5-11.5T640-160v-120q0-17 11.5-28.5T680-320h120q17 0 28.5 11.5T840-280q0 17-11.5 28.5T800-240h-80ZM240-720v-80q0-17 11.5-28.5T280-840q17 0 28.5 11.5T320-800v120q0 17-11.5 28.5T280-640H160q-17 0-28.5-11.5T120-680q0-17 11.5-28.5T160-720h80Zm480 0h80q17 0 28.5 11.5T840-680q0 17-11.5 28.5T800-640H680q-17 0-28.5-11.5T640-680v-120q0-17 11.5-28.5T680-840q17 0 28.5 11.5T720-800v80Z"}):q("path",{d:"M200-200h80q17 0 28.5 11.5T320-160q0 17-11.5 28.5T280-120H160q-17 0-28.5-11.5T120-160v-120q0-17 11.5-28.5T160-320q17 0 28.5 11.5T200-280v80Zm560 0v-80q0-17 11.5-28.5T800-320q17 0 28.5 11.5T840-280v120q0 17-11.5 28.5T800-120H680q-17 0-28.5-11.5T640-160q0-17 11.5-28.5T680-200h80ZM200-760v80q0 17-11.5 28.5T160-640q-17 0-28.5-11.5T120-680v-120q0-17 11.5-28.5T160-840h120q17 0 28.5 11.5T320-800q0 17-11.5 28.5T280-760h-80Zm560 0h-80q-17 0-28.5-11.5T640-800q0-17 11.5-28.5T680-840h120q17 0 28.5 11.5T840-800v120q0 17-11.5 28.5T800-640q-17 0-28.5-11.5T760-680v-80Z"})})}function Nr(){return q("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:q("path",{d:"m432-480 156 156q11 11 11 28t-11 28q-11 11-28 11t-28-11L348-452q-6-6-8.5-13t-2.5-15q0-8 2.5-15t8.5-13l184-184q11-11 28-11t28 11q11 11 11 28t-11 28L432-480Z"})})}function Dr(){return q("svg",{className:"gr-player__icon",viewBox:"0 -960 960 960","aria-hidden":"true",children:q("path",{d:"M504-480 348-636q-11-11-11-28t11-28q11-11 28-11t28 11l184 184q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L404-268q-11 11-28 11t-28-11q-11-11-11-28t11-28l156-156Z"})})}function sa(){return q("svg",{className:"gr-player__icon",viewBox:"0 0 20 20","aria-hidden":"true",children:q("path",{d:"M3.33333 10.8333V9.16667H9.66667L13.8333 5H11.6667V3.33333H16.6667V8.33333H15V6.16667L10.3333 10.8333H3.33333ZM11.6667 16.6667V15H13.8333L11.1667 12.375L12.375 11.1667L15 13.8333V11.6667H16.6667V16.6667H11.6667Z"})})}var oa=[{type:"orbit",label:"Orbit",hint:`Left-click drag to orbit / Right-click drag to pan
Scroll to zoom / WASD to fly`},{type:"look",label:"Look",hint:`Left-click drag to look around / Right-click drag to pan
W/S forward & back / A/D strafe / R/F up & down / Q/E roll`}];function ht(t){return t==="vr"||t==="ar"}var aa="Open file",zr="local://",Bu=".sog";function la(t){return t.toLowerCase().endsWith(Bu)}function Qn(t){let e=De(t);return e==="mint"?{}:{format:e}}function Be(t){return typeof t!="object"||t===null?!1:"file"in t&&t.file?!0:"url"in t&&typeof t.url=="string"&&t.url.startsWith(zr)}var Gu=[1,.75,.5,.25],Te=.1,ye=1,Uu=.035,Wt=[...Gu].sort((t,e)=>t-e),Jn=(t,e,r)=>Math.min(r,Math.max(e,t)),qt=t=>Math.round(Jn(Number.isFinite(t)?t:1,Te,ye)*100)/100,ei=t=>`${qt(t)}\xD7`,Br=t=>(Jn(Number.isFinite(t)?t:1,Te,ye)-Te)/(ye-Te),ca=t=>Wt.find(e=>Math.abs(e-t)<.002)??null,ha=(t,e=!0)=>{let r=Te+Jn(t,0,1)*(ye-Te);return(e?Wt.find(i=>Math.abs(r-i)<=Uu):void 0)??qt(r)};var pa="stepper";var Xu="@gracia/web-sdk/wasm";function ua(){return typeof __GRACIA_MODULE_URL__=="string"?__GRACIA_MODULE_URL__:Xu}function da(){return typeof __GRACIA_STREAMING_BASE_URL__=="string"?__GRACIA_STREAMING_BASE_URL__:void 0}function Vu(){return typeof navigator>"u"?!1:!!navigator.gpu}var Wu={xr:"xr-failed",scenario:"invalid-scenario",fullscreen:"fullscreen-failed","local-file":"local-file-failed"};function qu(t){let e=t.match(/http\s+(-?\d+)/i);return e?Number(e[1]):null}function fa(t){return t===401||t===403?"access-denied":t===404?"not-found":t>=500?"server-error":"network"}function Hu(t,e){let r=e&&Wu[e];if(r)return r;let n=t;if(n.code==="newer-opset")return"newer-scene";if(n.code==="http"&&typeof n.httpStatus=="number")return fa(n.httpStatus);let i=t.message.toLowerCase();if(i.includes("needs a newer player"))return"newer-scene";if(i.includes("webgpu")||i.includes("not supported")||i.includes("getcontext"))return"unsupported-browser";let s=qu(i);return s!==null?fa(s):i.includes("failed to fetch dynamically imported module")?"load-failed":i.includes("forbidden")||i.includes("unauthorized")?"access-denied":Vu()?"unknown":"unsupported-browser"}var Yu=new Set(["unsupported-browser","newer-scene","not-found","access-denied","xr-failed","fullscreen-failed","local-file-failed","invalid-scenario"]),$u=new Set(["xr-failed","fullscreen-failed","local-file-failed"]);function ju(t,e){let r=!Yu.has(t);return t==="unsupported-browser"?{presentation:"blocking",recoverable:r}:$u.has(t)?{presentation:"toast",recoverable:r}:{presentation:e?"toast":"blocking",recoverable:r}}var Zu={"unsupported-browser":{title:"This browser can\u2019t run the player",body:"The player requires WebGPU. Open it in a supported browser and device."},"newer-scene":{title:"This scene needs a newer player",body:"This version of the player can\u2019t play it."},network:{title:"Connection lost",body:"We couldn\u2019t reach the stream. Check your connection and try again."},"not-found":{title:"Scene not found",body:"This content is no longer available."},"access-denied":{title:"Access denied",body:"You don\u2019t have permission to view this content."},"server-error":{title:"Something went wrong",body:"The server had a problem loading this scene. Please try again."},"load-failed":{title:"Couldn\u2019t load the scene",body:"We couldn\u2019t load this scene. Please try again."},"xr-failed":{title:"Couldn\u2019t enter immersive mode",body:"Immersive mode isn\u2019t available right now."},"fullscreen-failed":{title:"Couldn\u2019t enter fullscreen",body:"Fullscreen isn\u2019t available right now."},"local-file-failed":{title:"Couldn\u2019t open the file",body:"We couldn\u2019t open that file. Try a different one."},"invalid-scenario":{title:"Couldn\u2019t play this story",body:"Its scenes are linked incorrectly, so it can\u2019t be played through."},unknown:{title:"Something went wrong",body:"We couldn\u2019t load this scene. Please try again."}};function Ku(t){return Zu[t]}function ga(t,e,r){let n=Hu(t,r);return{kind:n,cause:t,...ju(n,e),...Ku(n)}}var ma=t=>({sceneOrder:t?.sceneOrder,scenarioName:t?.scenarioName,nextSceneOrders:t?.nextSceneOrders,modalTitle:t?.modalTitle}),ya=t=>t.map((e,r)=>e.sceneOrder??r),be=(t,e)=>e===-1?t.root:t.byOrder.get(e),Ht=(t,e)=>be(t,e)?.next??[],xa=(t,e)=>{let r=t?.roots?.length?t.roots:e.slice(0,1),{defaultRoot:n}=t??{};return n===void 0?r:[n,...r.filter(i=>i!==n)]},Qu=t=>{let e=(r,n)=>{if(n.has(r))return 0;n.add(r);let i=Ht(t,r).reduce((s,o)=>Math.max(s,e(o,n)),0);return n.delete(r),i+1};return e(-1,new Set)-1},Yt=(t,e)=>{if(!t.length)return null;let r=t.map(a=>ma(typeof a=="object"?a:void 0)),n=ya(r),i=new Map(r.map((a,l)=>[n[l],{order:n[l],scenarioName:a.scenarioName,modalTitle:a.modalTitle,next:a.nextSceneOrders??n.slice(l+1,l+2)}])),s=xa(e,n),o={byOrder:i,order:n,root:{order:-1,modalTitle:e?.modalTitle,next:s},depth:0,isBranching:r.some(a=>a.nextSceneOrders)||s.length>1};return{...o,depth:Qu(o)}},va=t=>[...t.order.filter((e,r)=>t.order.indexOf(e)!==r).map(e=>`sceneOrder ${e} is used by more than one scene`),...[t.root,...t.byOrder.values()].flatMap(e=>e.next.filter(r=>!t.byOrder.has(r)).map(r=>e.order===-1?`root ${r} is not a scene of the pack`:`scene ${e.order} links to ${r}, which is not a scene of the pack`))],ti=(t,e,r)=>{let n=[[e]],i=new Set([e]);for(let s of n){let o=s[s.length-1];if(o===r)return s;for(let a of Ht(t,o))i.has(a)||(i.add(a),n.push([...s,a]))}return null},Ze=(t,e,r)=>{let n=e.indexOf(r),i=n>=0?e[n+1]:void 0;return i!==void 0&&Ht(t,r).includes(i)?i:void 0},$t=(t,e)=>{let r=[],n=new Set,i=-1,s=null;for(;i!==void 0&&be(t,i)&&!n.has(i);){n.add(i),i!==-1&&r.push(i);let o=Ht(t,i);if(o.length===0)break;if(o.length===1){i=o[0];continue}let a=Ze(t,e,i);if(a===void 0){s=i;break}i=a}return{scenes:r,openFork:s}},ba=(t,e,r)=>Ht(t,e).map(n=>({order:n,label:r(n)})),_a=(t,e)=>Yt(t,e)?.isBranching?t.map(r=>({...r,autoSwitchToNext:!1})):t,wa=(t,e)=>{let r=ya(t.map(i=>ma(typeof i=="object"?i:void 0))),n=xa(e,r);return n.length===1?r.indexOf(n[0]):null};var Sa=(t,e,r,n)=>{let i=[],s=new Set,o=-1;for(;o!==void 0&&!s.has(o);){s.add(o),o!==-1&&i.push({order:o,label:String(i.filter(c=>c.order!==void 0).length+1),isActive:o===r});let l=be(t,o)?.next??[];if(l.length===0)break;if(l.length===1){o=l[0];continue}let h=Ze(t,e,o);i.push({isFork:!0,forkFrom:o,...o===n&&{isOpen:!0},...h!==void 0&&{taken:h,branchNumber:l.indexOf(h)+1}}),o=h}let a=t.depth+i.filter(l=>l.isFork).length;for(;i.length<a;)i.push({});return i};var Ma="data:font/woff2;base64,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";var Ta=`@font-face {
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

html:has(.gr-player--fullscreen) {
    overflow: hidden;
}

.gr-player.gr-player--fullscreen {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: #000;
}

.gr-player.gr-player--fullscreen::backdrop {
    background: #000;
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
`;var Pa="gracia-player-default-styles",ri=Ta.replace('url("./assets/GolosText-Regular.woff2")',`url("${Ma}")`);function Gr(t){if(typeof document>"u")return;let e=typeof ShadowRoot<"u"&&t instanceof ShadowRoot?t:t?.head??document.head;if(e.querySelector(`#${Pa}`))return;let r=document.createElement("style");r.id=Pa,r.textContent=ri,e.appendChild(r)}function Q(...t){let e=[];for(let r of t)if(r){if(typeof r=="string"){e.push(r);continue}for(let[n,i]of Object.entries(r))i&&e.push(n)}return e.join(" ")}function le(t){if(typeof t=="string")return t;let e="file"in t?t.file:void 0,r=typeof e?.name=="string"?e.name:void 0;for(let n of[t.label,t.displayName,t.id,r,t.url,t.streamingId])if(typeof n=="string"&&n)return n;return"Untitled"}function ni(t){return!Number.isFinite(t)||t<0?"0:00":`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`}function Ge(t){return t instanceof Error?t:new Error(String(t))}function Ea(t,e){return{event:(r,n)=>t?.event?.(r,n),error:(r,n)=>{t?.error?.(r,n),e?.(r,n)}}}import{jsx as Ra,jsxs as td}from"react/jsx-runtime";var ce=({variant:t="primary",className:e,type:r="button",children:n,...i})=>{let s=Array.isArray(t)?t:[t];return Ra("button",{type:r,className:Q("gr-player__button",...s.map(o=>`gr-player__button--${o}`),e),...i,children:n})},Ue=({variant:t="icon",srLabel:e,children:r,...n})=>td(ce,{variant:t,...n,children:[r,e&&Ra("span",{className:"gr-player__sr",children:e})]});import{jsx as jt,jsxs as rd}from"react/jsx-runtime";var pt=({icon:t,title:e,body:r,detail:n,action:i,className:s,role:o,ariaLive:a})=>jt("div",{className:s,role:o,"aria-live":a,children:rd("div",{className:"gr-player__state-message",children:[jt("div",{className:"gr-player__state-icon",children:t}),jt("h2",{children:e}),jt("p",{children:r}),n&&jt("span",{className:"gr-player__sr",children:n}),i]})});import{jsx as Ca}from"react/jsx-runtime";var ii=({message:t})=>Ca("div",{className:"gr-player__error",role:"alert",children:Ca("span",{className:"gr-player__error-text",children:t})});import{jsx as La}from"react/jsx-runtime";var si=({title:t,body:e,detail:r,action:n})=>La(pt,{icon:La(ra,{}),title:t,body:e,detail:r,action:n,className:"gr-player__error-screen",role:"alert",ariaLive:"assertive"});import{jsx as ka}from"react/jsx-runtime";var oi=()=>ka("div",{className:"gr-player__loader",role:"status","aria-live":"polite",children:ka("div",{className:"gr-player__spinner"})});import{forwardRef as s1,useImperativeHandle as o1,useMemo as a1,useRef as _l}from"react";import{createContext as nd,useContext as id}from"react";var Aa=nd(null),ai=Aa.Provider,Z=()=>{let t=id(Aa);if(!t)throw new Error("usePlayerContext must be used within a PlayerProvider");return t};var Ur=(t,e,r)=>Math.min(Math.max(t,e),r),sd=t=>t<=0?0:t>=1?1:t,Oa=75,Ia=64,Fa=8;var od=new Float64Array(3),Zt=t=>typeof t=="number"&&Number.isFinite(t),ad=t=>!!t&&Zt(t.x)&&Zt(t.y)&&Zt(t.z),hi=t=>Ur(Math.abs(t??90),1,360)*Math.PI/360,Na=t=>t>=Math.PI-1e-6,Da=(t,e)=>Array.from({length:65},(r,n)=>{let i=-e+n/64*2*e;return[Math.sin(i)*t,Math.cos(i)*t]});function Wr(t,e){if(Na(hi(t.angleDeg)))return 0;let r=Math.min(e[0],e[2]),n=Ur(t.tiltDeg??0,-75,75)*Math.PI/180;return Ur(2*e[1]*Math.tan(n),-.9*r,.9*r)}function za(t){switch(t?.type){case"box":case"sphere":return!0;case"sector":return(t.angleDeg==null||Zt(t.angleDeg))&&(t.tiltDeg==null||Zt(t.tiltDeg));case"polygon":return!!Ba(t);default:return!1}}function qr(t,e){let r=[e[0],e[1],e[2]];switch(t.type){case"sphere":return vd(r);case"sector":return Wr(t,r)?yd(t,r):md(t,r);case"polygon":return xd(t,r);default:return gd(r)}}function ld(t,e){let r=Math.abs(t[0])-e[0],n=Math.abs(t[2])-e[2];return Math.hypot(Math.max(r,0),Math.max(n,0))+Math.min(Math.max(r,n),0)}function cd(t,e){let r=Math.hypot(t[0]/e[0],t[1]/e[1],t[2]/e[2]);if(r===0)return-Math.min(e[0],e[1],e[2]);let n=Math.hypot(t[0]/(e[0]*e[0]),t[1]/(e[1]*e[1]),t[2]/(e[2]*e[2]));return r*(r-1)/n}function hd(t,e,r){let n=Math.abs(e)-r;return Math.min(Math.max(t,n),0)+Math.hypot(Math.max(t,0),Math.max(n,0))}function li(t){let e=t.length/2,r=0;for(let n=0;n<e;n++){let i=(n+1)%e*2;r+=t[n*2]*t[i+1]-t[i]*t[n*2+1]}return r/2}var Xe=(t,e,r,n,i,s)=>(r-t)*(s-e)-(n-e)*(i-t);function ut(t,e,r,n,i,s){let o=i-r,a=s-n,l=sd(((t-r)*o+(e-n)*a)/(o*o+a*a));return Math.hypot(t-r-o*l,e-n-a*l)}function pd(t,e,r){let n=t.length/2,i=e*2,s=(e+1)%n*2,o=r*2,a=(r+1)%n*2,l=Xe(t[o],t[o+1],t[a],t[a+1],t[i],t[i+1]),h=Xe(t[o],t[o+1],t[a],t[a+1],t[s],t[s+1]),c=Xe(t[i],t[i+1],t[s],t[s+1],t[o],t[o+1]),p=Xe(t[i],t[i+1],t[s],t[s+1],t[a],t[a+1]);return l*h<0&&c*p<0?0:Math.min(ut(t[i],t[i+1],t[o],t[o+1],t[a],t[a+1]),ut(t[s],t[s+1],t[o],t[o+1],t[a],t[a+1]),ut(t[o],t[o+1],t[i],t[i+1],t[s],t[s+1]),ut(t[a],t[a+1],t[i],t[i+1],t[s],t[s+1]))}function ud(t){let e=t.length/2;for(let r=0;r<e;r++){let n=(r+e-1)%e*2,i=r*2,s=(r+1)%e*2;if(Math.hypot(t[s]-t[i],t[s+1]-t[i+1])<.001||ut(t[s],t[s+1],t[n],t[n+1],t[i],t[i+1])<.001||ut(t[n],t[n+1],t[i],t[i+1],t[s],t[s+1])<.001)return!1}for(let r=0;r<e;r++)for(let n=r+2;n<e;n++)if(!(r===0&&n===e-1)&&pd(t,r,n)<.001)return!1;return!0}function dd(t,e,r,n){for(let i=0;i<e.length;i++)t[i]=e[i]+(r[i]-e[i])*n;return t}function Ba(t){let{layers:e}=t;if(!Array.isArray(e)||e.length<2||e.length>8)return null;let r=Array.isArray(e[0])?e[0].length:0;if(r<3||r>64||!e.every(a=>Array.isArray(a)&&a.length===r&&a.every(ad)))return null;let n=e.map(a=>Float64Array.from(a.flatMap(l=>[l.x,l.y,l.z])));for(let a=1;a<n.length;a++)for(let l=0;l<r;l++)if(n[a][l*3+1]-n[a-1][l*3+1]<.001)return null;let i=n.map(Xr),s=Math.sign(li(i[0])),o=new Float64Array(r*2);for(let a=0;a<i.length-1;a++)for(let l=a?1:0;l<=8;l++){dd(o,i[a],i[a+1],l/8);let h=li(o);if(Math.abs(h)<1e-6||Math.sign(h)!==s||!ud(o))return null}return s>0?n:n.map(fd)}function Xr(t){let e=t.length/3,r=new Float64Array(e*2);for(let n=0;n<e;n++)r[n*2]=t[n*3],r[n*2+1]=t[n*3+2];return r}function fd(t){let e=t.length/3,r=new Float64Array(t.length);for(let n=0;n<e;n++)r.set(t.subarray((e-1-n)*3,(e-n)*3),n*3);return r}function ci(t){let e=t.length/2,r=Math.sign(li(t))||1,n=Array.from({length:e},(l,h)=>h),i=[],s=l=>t[l*2],o=l=>t[l*2+1],a=(l,h,c)=>{if(Xe(s(l),o(l),s(h),o(h),s(c),o(c))*r<=1e-6*1e-6)return!1;for(let p of n){if(p===l||p===h||p===c)continue;let d=Xe(s(l),o(l),s(h),o(h),s(p),o(p))*r,u=Xe(s(h),o(h),s(c),o(c),s(p),o(p))*r,m=Xe(s(c),o(c),s(l),o(l),s(p),o(p))*r;if(d>=0&&u>=0&&m>=0)return!1}return!0};for(;n.length>3;){let l=n.length,h=!1;for(let c=0;c<l;c++){let p=n[(c+l-1)%l],d=n[c],u=n[(c+1)%l];if(a(p,d,u)){i.push(p,d,u),n.splice(c,1),h=!0;break}}if(!h)break}return n.length===3&&i.push(n[0],n[1],n[2]),i}function gd(t){let e=new Float32Array([-t[0],-t[2],t[0],-t[2],t[0],t[2],-t[0],t[2]]);return Ga(r=>ld(r,t),e,[0,1,2,3],t[1])}function md(t,e){let r=Math.min(e[0],e[2]),n=hi(t.angleDeg),i=Na(n),s=Math.sin(n),o=Math.cos(n),a=h=>{let c=Math.hypot(h[0],h[2])-r;if(i)return c;let p=Math.abs(h[0]),d=Ur(p*s+h[2]*o,0,r),u=Math.hypot(p-s*d,h[2]-o*d);return Math.max(c,u*Math.sign(o*p-s*h[2]))},l=i?fi(r,r):Float32Array.from([0,0,...Da(r,n).flat()]);return Ga(a,l,i?[]:[0,1,65],e[1])}function yd(t,e){let r=e[1],n=Math.min(e[0],e[2]),i=hi(t.angleDeg),s=Wr(t,e),o=Da(n,i),a=(h,c)=>{let p=-r+2*r*h,d=s*h,u=[0,p,d],m=([f,g],y)=>u.push(f*y,p,d+(g-d)*y);for(let f=1;f<c;f++)m(o[0],f/c);for(let[f,g]of o)u.push(f,p,g);for(let f=c-1;f>0;f--)m(o[64],f/c);return Float64Array.from(u)},l=[a(0,1),a(1,1)];return Ua([a(0,16),a(1,16)],l,()=>di(l,[0,1,65]))}function xd(t,e){let r=Ba(t).map(n=>n.map((i,s)=>i*2*e[s%3]));return Ua(r,[r[0],r[r.length-1]],()=>di(r))}function Ga(t,e,r,n){let i=[Vr(e,-n),Vr(e,n)];return pi(s=>hd(t(s),s[1],n),i,()=>ui(i,i,!0),()=>di(i,r))}function Ua(t,e,r){let n=bd(t,e);return pi(i=>_d(i,n),e.map(i=>Float32Array.from(i)),()=>ui(t,e,!0),r)}function vd(t){return pi(e=>cd(e,t),[Vr(fi(t[0],t[2]),-t[1])],()=>Md(t),()=>Td(t))}function pi(t,e,r,n){let i=null,s=null;return{signedDistance:t,outlines:e,get mesh(){return i??=r()},get lines(){return s??=n()}}}function bd(t,[e,r]){let n=t[0].length/3,i=(h,c)=>h.subarray(c*3,c*3+3),s=[],o=(h,c,p)=>s.push(...h,...c,...p);for(let h=0;h<t.length-1;h++)for(let c=0;c<n;c++){let p=(c+1)%n;o(i(t[h],c),i(t[h+1],c),i(t[h+1],p)),o(i(t[h],c),i(t[h+1],p),i(t[h],p))}let a=ci(Xr(r));for(let h=0;h<a.length;h+=3)o(i(r,a[h]),i(r,a[h+2]),i(r,a[h+1]));let l=ci(Xr(e));for(let h=0;h<l.length;h+=3)o(i(e,l[h]),i(e,l[h+1]),i(e,l[h+2]));return Float64Array.from(s)}function _d(t,e){let r=0,n=Number.POSITIVE_INFINITY;for(let i=0;i<e.length;i+=9)r+=Sd(t,e,i),n=Math.min(n,wd(t,e,i,od));return Math.abs(r)>2*Math.PI?-n:n}function Ke(t,e,r,n,i){for(let s=0;s<3;s++)t[s]=e[r+s]+(e[r+3+s]-e[r+s])*n+(e[r+6+s]-e[r+s])*i}function wd(t,e,r,n){let i=e[r+3]-e[r],s=e[r+4]-e[r+1],o=e[r+5]-e[r+2],a=e[r+6]-e[r],l=e[r+7]-e[r+1],h=e[r+8]-e[r+2],c=i*(t[0]-e[r])+s*(t[1]-e[r+1])+o*(t[2]-e[r+2]),p=a*(t[0]-e[r])+l*(t[1]-e[r+1])+h*(t[2]-e[r+2]),d=i*(t[0]-e[r+3])+s*(t[1]-e[r+4])+o*(t[2]-e[r+5]),u=a*(t[0]-e[r+3])+l*(t[1]-e[r+4])+h*(t[2]-e[r+5]),m=i*(t[0]-e[r+6])+s*(t[1]-e[r+7])+o*(t[2]-e[r+8]),f=a*(t[0]-e[r+6])+l*(t[1]-e[r+7])+h*(t[2]-e[r+8]),g=d*f-m*u,y=m*p-c*f,v=c*u-d*p;if(c<=0&&p<=0)Ke(n,e,r,0,0);else if(d>=0&&u<=d)Ke(n,e,r,1,0);else if(v<=0&&c>=0&&d<=0)Ke(n,e,r,c/(c-d),0);else if(f>=0&&m<=f)Ke(n,e,r,0,1);else if(y<=0&&p>=0&&f<=0)Ke(n,e,r,0,p/(p-f));else if(g<=0&&u-d>=0&&m-f>=0){let _=(u-d)/(u-d+(m-f));Ke(n,e,r,1-_,_)}else{let _=1/(g+y+v);Ke(n,e,r,y*_,v*_)}return Math.hypot(t[0]-n[0],t[1]-n[1],t[2]-n[2])}function Sd(t,e,r){let n=e[r]-t[0],i=e[r+1]-t[1],s=e[r+2]-t[2],o=e[r+3]-t[0],a=e[r+4]-t[1],l=e[r+5]-t[2],h=e[r+6]-t[0],c=e[r+7]-t[1],p=e[r+8]-t[2],d=Math.sqrt(n*n+i*i+s*s),u=Math.sqrt(o*o+a*a+l*l),m=Math.sqrt(h*h+c*c+p*p),f=n*(a*p-l*c)-i*(o*p-l*h)+s*(o*c-a*h),g=n*o+i*a+s*l,y=o*h+a*c+l*p,v=h*n+c*i+p*s;return 2*Math.atan2(f,d*u*m+g*m+y*d+v*u)}function ui(t,e,r){let n=t[0].length/3,i=[],s=[],o=[],a=Number.POSITIVE_INFINITY;for(let f of t)for(let g=1;g<f.length;g+=3)a=Math.min(a,f[g]);let l=(f,g)=>{let y=g*3,v=(g+1)%n*3;return Math.hypot(f[v]-f[y],f[v+1]-f[y+1],f[v+2]-f[y+2])},h=f=>{let g=0;for(let y=0;y<n;y++)g+=l(f,y);return g},c=t.reduce((f,g)=>h(g)>h(f)?g:f),p=new Float64Array(n*2),d=[0];for(let f=0;f<n;f++){let g=f*3,y=(f+1)%n*3,v=0,_=0,w=0;for(let L of t)v+=L[y]-L[g],_+=L[y+2]-L[g+2],w=Math.max(w,l(L,f));let x=Math.hypot(v,_);x>1e-6&&(p[f*2]=v/x,p[f*2+1]=_/x);let b=(c[y]-c[g])*p[f*2]+(c[y+2]-c[g+2])*p[f*2+1];d.push(d[f]+(r?b:w))}let u=(f,g,y,v,_)=>{let w=g%n*3,x=y*3,b=r?d[y]+(f[w]-c[x])*p[y*2]+(f[w+2]-c[x+2])*p[y*2+1]:d[y+v];i.push(f[w],f[w+1],f[w+2]),s.push(b*_,f[w+1]-a,_)};for(let f=0;f<t.length-1;f++)for(let g=0;g<n;g++){let y=i.length/3,v=r?1:l(t[f],g),_=r?1:l(t[f+1],g);u(t[f],g,g,0,v),u(t[f],g+1,g,1,v),u(t[f+1],g+1,g,1,_),u(t[f+1],g,g,0,_),o.push(y,y+1,y+2,y,y+2,y+3)}let m=o.length;for(let f of[...e].reverse()){let g=i.length/3;for(let y=0;y<f.length;y+=3)i.push(f[y],f[y+1],f[y+2]),s.push(0,f[y+1]-a,1);for(let y of ci(Xr(f)))o.push(g+y)}return{positions:new Float32Array(i),grid:new Float32Array(s),indices:new Uint32Array(o),capStart:m}}function Vr(t,e){let r=t.length/2,n=new Float32Array(r*3);for(let i=0;i<r;i++)n.set([t[i*2],e,t[i*2+1]],i*3);return n}function di(t,e=Array.from({length:t[0].length/3},(r,n)=>n)){let r=t[0].length/3,n=[],i=(s,o)=>n.push(s[o*3],s[o*3+1],s[o*3+2]);for(let s of t)for(let o=0;o<r;o++)i(s,o),i(s,(o+1)%r);for(let s=0;s<t.length-1;s++)for(let o of e)i(t[s],o),i(t[s+1],o);return new Float32Array(n)}function fi(t,e){let r=new Float32Array(128);for(let n=0;n<64;n++){let i=n/64*2*Math.PI;r[n*2]=Math.sin(i)*t,r[n*2+1]=Math.cos(i)*e}return r}function Md(t){let e=[];for(let r=0;r<=24;r++){let n=-Math.PI/2+r/24*Math.PI,i=Math.cos(n);e.push(Vr(fi(t[0]*i,t[2]*i),t[1]*Math.sin(n)))}return ui(e,[],!1)}function Td(t){let e=[],r=n=>{for(let i=0;i<64;i++)e.push(...n(i/64*2*Math.PI),...n((i+1)/64*2*Math.PI))};return r(n=>[Math.cos(n)*t[0],Math.sin(n)*t[1],0]),r(n=>[Math.cos(n)*t[0],0,Math.sin(n)*t[2]]),r(n=>[0,Math.cos(n)*t[1],Math.sin(n)*t[2]]),new Float32Array(e)}var Wa=.75,qa=.35,Ha=.9,Pd=.1,Ed=.15,Xa=3,Rd=.5,gi=[1,.72,.05],Yr=Float32Array.of(1,.08,.04,.9),Cd=.001,mi=new Float32Array(0),Ld=.25,kd=1e-5,Pe=Ne.create(),Ya=(t,e,r)=>{if(e===r)return t>=r?1:0;let n=(t-e)/(r-e);return n<=0?0:n>=1?1:n},Ad=(t,e,r)=>Math.abs(t[0]-e[0])<=r&&Math.abs(t[1]-e[1])<=r&&Math.abs(t[2]-e[2])<=r;function Od(t,e,r,n){M.set(e,t[12],t[13],t[14]);let i=Math.hypot(t[0],t[1],t[2]),s=Math.hypot(t[4],t[5],t[6]),o=Math.hypot(t[8],t[9],t[10]);A.determinant(t)<0&&(i=-i),M.set(n,i,s,o);let a=i?1/i:0,l=s?1/s:0,h=o?1/o:0;Pe[0]=t[0]*a,Pe[1]=t[1]*a,Pe[2]=t[2]*a,Pe[3]=t[4]*l,Pe[4]=t[5]*l,Pe[5]=t[6]*l,Pe[6]=t[8]*h,Pe[7]=t[9]*h,Pe[8]=t[10]*h,z.normalize(r,z.fromMat3(r,Pe))}var Qe={ramp:[[Wa,...gi,.12],[0,...Yr]],reach:Number.POSITIVE_INFINITY,dark:{from:qa,to:0,max:Ha}},Kt={ramp:[[Wa,...gi,.7],[.2,...gi,.9],[-.3,...Yr]],reach:4.5,dark:{from:.3,to:-.5,max:Ha}},Hr=t=>typeof t=="number"&&Number.isFinite(t),yi=t=>!!t&&Hr(t.x)&&Hr(t.y)&&Hr(t.z),Id=t=>yi(t)&&Hr(t.w);function vi(t){return!t||typeof t!="object"||!za(t)||!yi(t.position)||!Id(t.rotation)||!yi(t.scale)?!1:t.scale.x>0&&t.scale.y>0&&t.scale.z>0}var bi=(t,e,r)=>{let n=Ya(r,t,e);return n*n*(3-2*n)};function Fd(t,e=Qe.ramp,r=new Float32Array(4)){if(t>=e[0][0])return r.fill(0);let n=1;for(;n<e.length-1&&t<e[n][0];)n++;let i=e[n-1],s=e[n],o=bi(i[0],s[0],t);for(let a=0;a<4;a++)r[a]=i[a+1]+(s[a+1]-i[a+1])*o;return r}var Nd=t=>bi(qa,0,t),Dd=(t,{dark:e}=Qe)=>e.max*bi(e.from,e.to,t),zd=t=>1-Ya(t,Xa,Xa+Rd);function Bd(t,e,r){r.set(t);let n=Yr[3]*zd(e);return n>t[3]&&(r.set(Yr),r[3]=n),r}function Va(t,e,r){if(e[3]>0){t[3]===0&&(t.set(e),t[3]=0);for(let n=0;n<4;n++)t[n]+=(e[n]-t[n])*r}else t[3]-=t[3]*r;t[3]<Cd&&(t[3]=0)}var dt=(t,e,r,n)=>(t[e]=r[n],t[e+1]=r[n+1],t[e+2]=r[n+2],e+3),xi=class{#e;#n=null;#t=M.create();#r=M.create();#i=M.create();#s=z.create();#o=mi;#c=mi;#l=M.create();#a=A.create();#p=M.create();#h=z.create();#u=z.create();#g=M.create();#d=1;#f=M.create();#m=A.create();constructor(e){this.#e=e,M.set(this.#r,e.position.x,e.position.y,e.position.z),M.set(this.#i,e.scale.x,e.scale.y,e.scale.z),z.set(this.#s,e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.w),z.normalize(this.#s,this.#s),this.setRoomMatrix(null)}setRoomMatrix(e){return A.fromRotationTranslationScale(this.#a,this.#s,this.#r,this.#i),e&&A.multiply(this.#a,e,this.#a),Od(this.#a,this.#p,this.#h,this.#g),z.invert(this.#u,this.#h),this.#d=this.#g[0]<0?-1:1,M.set(this.#g,Math.abs(this.#g[0])*.5,Math.abs(this.#g[1])*.5,Math.abs(this.#g[2])*.5),M.set(this.#f,this.#d,1,1),A.fromRotationTranslationScale(this.#m,this.#h,this.#p,this.#f),(!this.#n||!Ad(this.#t,this.#g,kd))&&this.#y(),this}signedDistance(e){return this.#n.signedDistance(this.#v(e))}get mesh(){return this.#n.mesh}get meshMatrix(){return this.#m}outlineRibbon(e,r=!1){let n=e*.5,i=this.#o,s=this.#c,o=0,a=0;for(let l of this.#n.outlines){let h=l.length/3;for(let c=0;c<h;c++)this.#b(l,c,h,n,(o+c)*6);for(let c=0;c<h;c++){let p=(o+c)*6,d=(o+(c+1)%h)*6;a=dt(s,a,i,p),a=dt(s,a,i,d),a=dt(s,a,i,d+3),a=dt(s,a,i,p),a=dt(s,a,i,d+3),a=dt(s,a,i,p+3)}if(o+=h,r)break}return s.subarray(0,a)}#y(){M.copy(this.#t,this.#g),this.#n=qr(this.#e,this.#g);let e=this.#n.outlines.reduce((r,n)=>r+n.length/3,0);this.#o=new Float32Array(e*6),this.#c=new Float32Array(e*18)}#b(e,r,n,i,s){let o=(r+n-1)%n*3,a=(r+1)%n*3,l=e[r*3],h=e[r*3+1],c=e[r*3+2],p=l-e[o],d=c-e[o+2],u=e[a]-l,m=e[a+2]-c,f=Math.hypot(p,d),g=Math.hypot(u,m),y=d/f+m/g,v=-p/f-u/g,_=Math.hypot(y,v),w=i/(_*Math.max(_/2,Ld));this.#_(s,l+y*w,h,c+v*w),this.#_(s+3,l-y*w,h,c-v*w)}#v(e){return M.sub(this.#l,e,this.#p),M.transformQuat(this.#l,this.#l,this.#u),this.#l[0]*=this.#d,this.#l}#_(e,r,n,i){M.set(this.#l,r*this.#d,n,i),M.transformQuat(this.#l,this.#l,this.#h),M.add(this.#l,this.#l,this.#p),this.#o.set(this.#l,e)}},ft=class{#e=null;#n=Qe;#t=0;#r=new Float32Array(4);#i=new Float32Array(4);#s=0;#o=0;#c=new Float32Array(4);#l=new Float32Array(4);#a=!1;#p=null;#h=!1;#u=M.create();get active(){return!!this.#e}get darkness(){return this.#t}get outline(){return this.#r}get surface(){return this.#i}get aboveSplats(){return this.#s}get reach(){return this.#n.reach}get outside(){return this.#o}get mesh(){return this.#e?.mesh??null}get meshMatrix(){return this.#e?.meshMatrix??null}setBounds(e){return this.#e=vi(e)?new xi(e):null,this.#g()}setRoomMatrix(e){return this.#e?.setRoomMatrix(e),this}setHidden(e){return this.#h=e,this.#g()}queueIntro(){return this.#a=!0,this}reset(e=this.#n){return this.#n=e,this.#a=!1,this.#g()}update(e,r){if(!this.#e||this.#h)return this.#g();this.#a?(this.#a=!1,this.#p=0):this.#p!==null&&(this.#p+=r),M.set(this.#u,e.x??e[0]??0,e.y??e[1]??0,e.z??e[2]??0);let n=-this.#e.signedDistance(this.#u),i=Fd(n,this.#n.ramp,this.#c),s=this.#p===null?i:Bd(i,this.#p,this.#l),o=1-Math.exp(-r/Ed);Va(this.#r,s,o),Va(this.#i,i,o),this.#s+=(Nd(n)-this.#s)*o,this.#o+=((n<0?1:0)-this.#o)*o;let a=Dd(n,this.#n);return this.#t+=(a-this.#t)*(1-Math.exp(-r/Pd)),this}ribbon(e){let r=this.#i[3]===0;return this.#e?.outlineRibbon(e,r)??mi}#g(){return this.#t=0,this.#r.fill(0),this.#i.fill(0),this.#s=0,this.#o=0,this.#p=null,this}};var gt=class{#e;#n=null;#t;#r;#i;constructor(e,{linear:r=!1}={}){this.#e=e,this.#i=r,this.#t=new e.PerspectiveCamera(50,1,.01,1e4),this.#t.matrixAutoUpdate=!1,this.#r=new e.WebGLRenderTarget(1,1)}get renderer(){return this.#n}init(e){if(!e||this.#n?.getContext()===e)return this.#n;this.#n?.dispose();let r=new this.#e.WebGLRenderer({context:e,canvas:e.canvas});return r.autoClear=!1,this.#i?(r.outputColorSpace=this.#e.LinearSRGBColorSpace,r.setClearColor(0,0)):(r.setRenderTarget(this.#r),r.setRenderTarget(null)),this.#n=r,r}renderEye(e,r,n,i,s,o,a,l,{scissor:h=!1,clearDepth:c=!1}={}){let p=this.#n;if(!p)return;let d=this.#t;d.projectionMatrix.fromArray(i.projectionMatrix),d.projectionMatrixInverse.copy(d.projectionMatrix).invert(),d.matrix.fromArray(i.transform.matrix),d.matrixWorld.copy(d.matrix),d.matrixWorldInverse.fromArray(i.transform.inverse.matrix),p.resetState(),p.setRenderTargetFramebuffer(this.#r,n),p.setRenderTarget(this.#r),p.setViewport(s,o,a,l),h&&(p.setScissor(s,o,a,l),p.setScissorTest(!0)),c&&p.clearDepth(),p.render(e,d),p.resetState(),r.bindFramebuffer(r.FRAMEBUFFER,n)}renderDirect(e,r,n){let i=this.#n;if(!i)return;let s=this.#t;s.projectionMatrix.fromArray(r),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.matrixWorld.fromArray(n),i.render(e,s)}dispose(){this.#n?.dispose(),this.#n=null,this.#r.dispose()}};var Gd=`
struct Draw { mvp: mat4x4f, color: vec4f }
@group(0) @binding(0) var<uniform> draw: Draw;
struct Out { @builtin(position) pos: vec4f, @location(0) color: vec4f }

@vertex fn vs_plain(@location(0) p: vec3f) -> Out {
    return Out(draw.mvp * vec4f(p, 1.0), draw.color);
}
@vertex fn vs_color(@location(0) p: vec3f, @location(1) c: vec4f) -> Out {
    return Out(draw.mvp * vec4f(p, 1.0), draw.color * c);
}
@fragment fn fs(in: Out) -> @location(0) vec4f { return in.color; }`,Ud={color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}},Ve=256,$a=20,Xd=t=>t.isMesh?"triangle-list":t.isLineSegments?"line-list":t.isLine?"line-strip":null,mt=class{#e;#n;#t;#r;#i=new Map;#s=new Map;#o=null;#c=null;#l=null;#a=0;#p=null;#h;#u;constructor(e,r,n){this.#e=r,this.#n=n,this.#h=new e.Matrix4,this.#u=new e.Matrix4,this.#t=r.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{hasDynamicOffset:!0,minBindingSize:$a*4}}]}),this.#r=r.createShaderModule({code:Gd})}renderPass(e,r,n,i,s,o=0){(o===0||!this.#p)&&(this.#p=this.#g(s));let a=this.#p;if(!a.length)return;this.#y(a.length*Math.max(2,o+1));let l=this.#c,h=o*a.length;this.#h.fromArray(n),this.#h.multiply(this.#u.fromArray(r.transform.inverse.matrix));let c=i.viewport;e.setViewport(c.x,c.y,c.width,c.height,0,1),a.forEach((p,d)=>{let u=h+d;l.set(this.#u.multiplyMatrices(this.#h,p.object.matrixWorld).elements,u*(Ve/4)),l.set(p.color,u*(Ve/4)+16),e.setPipeline(p.pipeline),e.setBindGroup(0,this.#l,[u*Ve]),e.setVertexBuffer(0,p.geo.position),p.geo.color&&e.setVertexBuffer(1,p.geo.color),p.geo.index?(e.setIndexBuffer(p.geo.index,p.geo.indexFormat),e.drawIndexed(p.geo.count)):e.draw(p.geo.count)}),this.#e.queue.writeBuffer(this.#o,h*Ve,l,h*(Ve/4),a.length*(Ve/4))}dispose(){for(let e of this.#s.values())e.position.destroy(),e.color?.destroy(),e.index?.destroy();this.#s.clear(),this.#o?.destroy(),this.#o=this.#c=this.#l=this.#p=null,this.#a=0,this.#i.clear()}#g(e){e.updateMatrixWorld();let r=[];return e.traverseVisible(n=>{let i=n.material,s=Xd(n);if(!s||!i||Array.isArray(i)||i.visible===!1)return;let o=this.#d(n.geometry,!!i.vertexColors);if(!o)return;let a=i.color??{r:1,g:1,b:1};r.push({object:n,geo:o,pipeline:this.#m(s,o),transparent:!!i.transparent,order:n.renderOrder??0,color:[a.r,a.g,a.b,i.transparent?i.opacity:1]})}),r.sort((n,i)=>Number(n.transparent)-Number(i.transparent)||n.order-i.order)}#d(e,r){let n=e?.attributes?.position;if(!n||n.isInterleavedBufferAttribute)return null;let i=r?e.attributes.color:null,s=this.#s.get(e),o=`${n.version}/${i?.version??-1}/${e.index?.version??-1}`,a=Math.min(e.index?e.index.count:n.count,e.drawRange?.count??1/0);return s&&s.version===o?(s.count=a,s):(s={version:o,position:this.#f(s?.position??null,n.array,GPUBufferUsage.VERTEX),color:i?this.#f(s?.color??null,i.array,GPUBufferUsage.VERTEX):(s?.color?.destroy(),null),colorFormat:i?i.itemSize===4?"float32x4":"float32x3":null,index:e.index?this.#f(s?.index??null,e.index.array,GPUBufferUsage.INDEX):(s?.index?.destroy(),null),indexFormat:e.index?.array instanceof Uint32Array?"uint32":"uint16",count:a},this.#s.set(e,s),s)}#f(e,r,n){let i=Math.max(Math.ceil(r.byteLength/4)*4,4),s=e&&e.size>=i?e:(e?.destroy(),this.#e.createBuffer({size:i,usage:n|GPUBufferUsage.COPY_DST}));if(r.byteLength)if((r.byteLength&3)===0)this.#e.queue.writeBuffer(s,0,r.buffer,r.byteOffset,r.byteLength);else{let o=new Uint8Array(i);o.set(new Uint8Array(r.buffer,r.byteOffset,r.byteLength)),this.#e.queue.writeBuffer(s,0,o)}return s}#m(e,r){let n=e==="line-strip"&&r.index?r.indexFormat:void 0,i=`${e}/${r.colorFormat}/${n}`,s=this.#i.get(i);if(s)return s;let o=[{arrayStride:12,attributes:[{shaderLocation:0,offset:0,format:"float32x3"}]}];return r.colorFormat&&o.push({arrayStride:r.colorFormat==="float32x4"?16:12,attributes:[{shaderLocation:1,offset:0,format:r.colorFormat}]}),s=this.#e.createRenderPipeline({layout:this.#e.createPipelineLayout({bindGroupLayouts:[this.#t]}),vertex:{module:this.#r,entryPoint:r.colorFormat?"vs_color":"vs_plain",buffers:o},fragment:{module:this.#r,entryPoint:"fs",targets:[{format:this.#n,blend:Ud}]},primitive:{topology:e,cullMode:"none",stripIndexFormat:n}}),this.#i.set(i,s),s}#y(e){e<=this.#a||(this.#a=Math.max(e,this.#a*2,32),this.#o?.destroy(),this.#c=new Float32Array(Ve/4*this.#a),this.#o=this.#e.createBuffer({size:this.#a*Ve,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.#l=this.#e.createBindGroup({layout:this.#t,entries:[{binding:0,resource:{buffer:this.#o,size:$a*4}}]}))}};var Vd=.01,_i=.002,ja=.25,Wd=.005,qd=.3,Hd=.4,Yd=.7,$d=.3,jd=.8,wi=2,Zd="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;background:none!important",Kd=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,Qd=`
uniform float uOpacity;
void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uOpacity); }`,Ka=`
varying vec3 vWorld;
vec4 project() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    return projectionMatrix * viewMatrix * world;
}`,Za=`${Ka}
attribute vec3 grid;
varying vec3 vGrid;
void main() {
    vGrid = grid;
    gl_Position = project();
}`,Jd=`${Ka}
void main() { gl_Position = project(); }`,Qa=`
uniform float uReachInv;
uniform sampler2D uSplats;
uniform vec2 uScreen;
uniform float uMask;
varying vec3 vWorld;
float shown() {
    float near = 1.0 - smoothstep(0.5, 1.0, distance(vWorld, cameraPosition) * uReachInv);
    return near * (1.0 - uMask * texture2D(uSplats, gl_FragCoord.xy / uScreen).a);
}`,ef=`${Qa}
uniform vec3 uColor;
uniform float uOpacity;
void main() { gl_FragColor = vec4(uColor, uOpacity * shown()); }`,Ja=`${Qa}
uniform vec3 uColor;
uniform float uOpacity;
varying vec3 vGrid;
vec4 muted(float alpha) {
    float grey = dot(uColor, vec3(0.2126, 0.7152, 0.0722));
    return vec4(mix(uColor, vec3(grey), ${$d.toFixed(3)}), uOpacity * alpha * ${jd.toFixed(3)} * shown());
}`,tf=`${Ja}
void main() {
    vec2 cells = vec2(vGrid.x / max(vGrid.z, 1e-5), vGrid.y) / ${ja.toFixed(3)};
    vec2 cellsPerPixel = fwidth(cells);
    vec2 toLine = abs(fract(cells + 0.5) - 0.5);
    float halfLine = ${(.5*Wd/ja).toFixed(4)};
    vec2 onLine = 1.0 - smoothstep(vec2(halfLine), halfLine + cellsPerPixel, toLine);
    float moire = 1.0 - smoothstep(0.2, 0.5, max(cellsPerPixel.x, cellsPerPixel.y));
    float lines = max(onLine.x, onLine.y) * moire * ${Yd.toFixed(3)};
    gl_FragColor = muted(max(lines, ${qd.toFixed(3)}));
}`,rf=`${Ja}
void main() {
    gl_FragColor = muted(${Hd.toFixed(3)});
}`,yt=class{#e;#n=new ft;#t;#r;#i;#s;#o;#c;#l;#a=null;#p;#h;#u;#g=[0,0];#d=1;#f=null;#m;#y;#b;#v=null;#_=!1;#M=!0;#T=!1;constructor(e){this.#e=e,this.#t=new gt(e,{linear:!0}),this.#h=new e.Texture,this.#h.generateMipmaps=!1,this.#h.minFilter=this.#h.magFilter=e.LinearFilter,this.#u=new e.DataTexture(new Uint8Array(4),1,1),this.#u.needsUpdate=!0,this.#p={uReachInv:{value:0},uSplats:{value:this.#u},uScreen:{value:new e.Vector2(1,1)},uMask:{value:1}};let r=(l,h,c,p=e.DoubleSide)=>new e.ShaderMaterial({uniforms:l,vertexShader:h,fragmentShader:c,transparent:!0,depthTest:!1,depthWrite:!1,side:p}),n=(l,h,c)=>{let p=new e.Mesh(l,h);return p.frustumCulled=!1,p.visible=!1,p.renderOrder=c,p},i={value:new e.Color},s=l=>{let h={uOpacity:{value:0},uColor:i,...this.#p},c=n(new e.BufferGeometry,[r(h,Za,tf),r(h,Za,rf)],l);return c.matrixAutoUpdate=!1,c},o=new e.BufferGeometry;o.setAttribute("position",new e.BufferAttribute(new Float32Array(0),3)),this.#i=n(new e.PlaneGeometry(2,2),r({uOpacity:{value:0}},Kd,Qd,e.FrontSide),10),this.#o=s(11),this.#s=n(o,r({uColor:{value:new e.Color},uOpacity:{value:0},...this.#p},Jd,ef),12),this.#l=s(0),this.#r=new e.Scene().add(this.#i,this.#o,this.#s),this.#c=new e.Scene().add(this.#l);let a=l=>new e.MeshBasicMaterial({color:0,transparent:!0,depthTest:!1,depthWrite:!1,side:l});this.#y=n(new e.BoxGeometry(wi,wi,wi),a(e.BackSide),10),this.#b=n(o,a(e.DoubleSide),12),this.#m=new e.Scene().add(this.#y,this.#b),this.#n.reset(Kt)}get boundary(){return this.#n}get visible(){return this.#M}setVisible(e){this.#M=!!e,this.#n.setHidden(!this.#M),this.sync(this.#n)}setBounds(e){this.#n.setBounds(e),this.sync(this.#n)}onSource(e){this.setBounds(e?.bounds??null)}onScreenFrame({dt:e,canvas:r,pose:n,projection:i,player:s,splatsMask:o}){this.#T||!s.isReady||(this.#n.setRoomMatrix(null).update([n[12],n[13],n[14]],e),this.sync(this.#n),this.renderOver(r,{matrixWorld:n,projectionMatrix:i},o))}onXRStart({xr:e,gpu:r}){this.#T=!0,this.#f?.remove(),this.#n.reset(Qe).queueIntro(),this.init(e.gl,r)}onXRFrame({dt:e,pose:r,roomMatrix:n,player:i}){i.isReady&&(this.#n.setRoomMatrix(n).update(r.transform.position,e),this.sync(this.#n))}onXRDraw(e){if(e.phase==="eye"&&e.api==="webgpu")this.renderView(e.renderPass,e.view,e.projection,e.sub,e.eye);else if(e.phase==="beforeEye"&&e.api==="webgl"){let{gl:r,framebuffer:n,view:i,viewport:s}=e;this.renderUnderlay(r,n,i,s.x,s.y,s.width,s.height)}else if(e.phase==="eye"&&e.api==="webgl"){let{gl:r,framebuffer:n,view:i,viewport:s}=e;this.renderEye(r,n,i,s.x,s.y,s.width,s.height)}}onXREnd(){this.#T=!1,this.#L(),this.#n.reset(Kt),this.sync(this.#n)}init(e,r=null){if(r){this.#v?.dispose(),this.#v=new mt(this.#e,r.device,r.format);return}this.#t.init(e)}sync(e){this.#P(this.#i,e.darkness),this.#d=1-e.outside,this.#p.uReachInv.value=this.#d/e.reach;let r=e.outline;this.#P(this.#s,r[3]),this.#s.visible&&(this.#C(this.#s,r),this.#R(e.ribbon(Vd))),this.#w(e),this.#S(this.#y,this.#i),this.#S(this.#b,this.#s),this.#_=this.#i.visible||this.#s.visible||this.#o.visible||this.#l.visible,this.#_||this.#f?.remove()}renderUnderlay(e,r,n,i,s,o,a){this.#l.visible&&(this.#p.uSplats.value=this.#u,this.#t.renderEye(this.#c,e,r,n,i,s,o,a))}renderEye(e,r,n,i,s,o,a){this.#_&&(this.#p.uSplats.value=this.#u,this.#t.renderEye(this.#r,e,r,n,i,s,o,a))}renderView(e,r,n,i,s){!this.#v||!this.#_||(s===0&&this.#y.position.copy(r.transform.position),this.#v.renderPass(e,r,n,i,this.#m,s))}renderOver(e,r,n){if(!this.#_)return;let i=this.#f??=sf(),s=i.getContext("webgl2");if(!s)return;i.previousSibling!==e&&e.after(i);let o=this.#t.init(s),{width:a,height:l}=e;(i.width!==a||i.height!==l)&&o.setSize(a,l,!1),this.#p.uScreen.value.set(a,l);let h=this.#d>_i?n?.():null;this.#p.uSplats.value=h?this.#x(h):this.#u,this.#p.uMask.value=this.#d,o.clear(),this.#t.renderDirect(this.#c,r.projectionMatrix,r.matrixWorld),this.#t.renderDirect(this.#r,r.projectionMatrix,r.matrixWorld)}dispose(){this.#L(),this.#f?.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),this.#f=null;for(let e of[this.#i,this.#s,this.#o,this.#l,this.#y,this.#b]){e.geometry.dispose();for(let r of[e.material].flat())r.dispose()}this.#h.dispose(),this.#g=[0,0],this.#u.dispose(),this.#u.needsUpdate=!0,this.#_=!1,this.#T=!1}#L(){this.#t.dispose(),this.#v?.dispose(),this.#v=null,this.#f?.remove()}#x(e){let[r,n]=this.#g;return(e.width!==r||e.height!==n)&&(this.#h.dispose(),this.#g=[e.width,e.height]),this.#h.image=e,this.#h.needsUpdate=!0,this.#h}#w(e){let r=e.surface,n=r[3]>_i?e.mesh:null,i=n?r[3]:0;if(this.#P(this.#o,i*e.aboveSplats),this.#P(this.#l,i*(1-e.aboveSplats)),!!n){if(this.#C(this.#o,r),n!==this.#a){this.#a=n;let s=nf(this.#e,n);for(let o of[this.#o,this.#l])o.geometry.dispose(),o.geometry=s}this.#o.matrix.fromArray(e.meshMatrix),this.#l.matrix.fromArray(e.meshMatrix)}}#P(e,r){e.visible=r>_i,Si(e).uOpacity.value=r}#S(e,r){let{uOpacity:n,uColor:i}=Si(r);e.visible=r.visible,e.material.opacity=n.value,i&&e.material.color.copy(i.value)}#C(e,[r,n,i]){Si(e).uColor.value.setRGB(r,n,i,this.#e.LinearSRGBColorSpace)}#R(e){let r=this.#s.geometry,n=r.getAttribute("position");if(n.array.length<e.length)r.dispose(),r.setAttribute("position",new this.#e.BufferAttribute(e.slice(),3));else{if(r.drawRange.count===e.length/3&&e.every((i,s)=>n.array[s]===i))return;n.array.set(e),n.needsUpdate=!0}r.setDrawRange(0,e.length/3)}};function Si(t){return[t.material].flat()[0].uniforms}function nf(t,e){let r=new t.BufferGeometry;return r.setAttribute("position",new t.BufferAttribute(e.positions,3)),r.setAttribute("grid",new t.BufferAttribute(e.grid,3)),r.setIndex(new t.BufferAttribute(e.indices,1)),r.addGroup(0,e.capStart,0),r.addGroup(e.capStart,e.indices.length-e.capStart,1),r}function sf(){let t=document.createElement("canvas");return t.style.cssText=Zd,t.getContext("webgl2",{depth:!1}),t}import{useState as of}from"react";import*as af from"three";function Mi(t=!0){let[e]=of(()=>t?new yt(af):null);return e}import{useEffect as el,useRef as lf,useState as cf}from"react";function Ti(t,e,r){let[n,i]=cf(!1);el(()=>{let a=t.current;if(!a)return;let l=()=>i(!0),h=c=>{c.touches.length>1&&l()};return a.addEventListener("pointerdown",l),a.addEventListener("wheel",l),a.addEventListener("touchmove",h),()=>{a.removeEventListener("pointerdown",l),a.removeEventListener("wheel",l),a.removeEventListener("touchmove",h)}},[t]);let s=lf(e);return el(()=>{s.current!==e&&(s.current=e,i(!1))},[e]),{hasInteracted:n,resetView:()=>{r.reset(),i(!1)}}}import{useEffect as hf,useState as pf}from"react";var uf=500;function Pi(t,e=uf){let[r,n]=pf(!1);return hf(()=>{if(!t){n(!1);return}let i=setTimeout(()=>n(!0),e);return()=>clearTimeout(i)},[t,e]),t&&r}import{useEffect as df,useRef as ff}from"react";var Qt=(t,e,r)=>{let n=ff(r);n.current=r,df(()=>{if(!e)return;let i=o=>{t.current?.contains(o.target)||n.current()},s=o=>{o.code==="Escape"&&n.current()};return document.addEventListener("pointerdown",i),document.addEventListener("keydown",s),()=>{document.removeEventListener("pointerdown",i),document.removeEventListener("keydown",s)}},[t,e])};import{useEffect as gf,useRef as mf,useState as yf}from"react";var xf=2e3;function Ei({coreError:t,interactionError:e,isSceneReady:r,currentSource:n,open:i,clearError:s}){let[o,a]=yf(null),l=mf(new WeakMap);e?.phase&&l.current.set(e.error,e.phase);let h=t&&e?.error===t?e.phase:t?l.current.get(t):void 0,c=t?{error:t,phase:h}:e,p=c?ga(c.error,r,c.phase):null,d=p?.presentation==="blocking",u=p?.presentation==="toast"&&p.cause!==o?p:null,m=u?.cause??null;return gf(()=>{if(!m)return;let y=setTimeout(()=>{a(m),s()},xf);return()=>clearTimeout(y)},[m,s]),{playerError:p,isBlocking:!!d,toast:u,retry:()=>n?i(n):window.location.reload(),dismiss:()=>{u&&a(u.cause),s()}}}import{useCallback as vf,useLayoutEffect as bf,useState as _f}from"react";function Ri(t){let[e,r]=_f(!1),n=vf(async()=>{t.current&&r(i=>!i)},[t]);return bf(()=>{let i=t.current;if(!e||!i)return;let s=!1;if(typeof i.showPopover=="function"){i.setAttribute("popover","manual");try{i.showPopover(),s=!0}catch{i.removeAttribute("popover")}}let o=a=>{a.key!=="Escape"||a.defaultPrevented||(a.preventDefault(),r(!1))};return window.addEventListener("keydown",o),()=>{if(window.removeEventListener("keydown",o),s){try{i.hidePopover()}catch{}i.removeAttribute("popover")}}},[e,t]),{isFullscreen:e,toggleFullscreen:n}}import{useRef as wf}from"react";function tl(t){return{url:`${zr}${t.name}`,label:t.name,file:t,...Qn(t.name)}}async function Sf(t){return la(t.name)?tl(await t.getFile()):{url:`${zr}${t.name}`,label:t.name,file:t,...Qn(t.name)}}function Mf(){return typeof window>"u"?null:window.showOpenFilePicker??null}function Tf(t){return t instanceof DOMException&&t.name==="AbortError"}function Pf(t){let e=t.currentTarget.files?.[0]??null;return t.currentTarget.value="",e?tl(e):null}function Ci({localFiles:t,logger:e,reportError:r,playlist:n,clearError:i}){let s=wf(null),o=!!t,a=c=>{i();let p=[...n.sources,c];n.setSources(p),n.goTo(p.length-1),e.event?.("local_file_open",{label:le(c)})};return{enabled:o,fileInputProps:{ref:s,onChange:c=>{try{let p=Pf(c);p&&a(p)}catch(p){r(Ge(p),{phase:"local-file"})}}},localLabel:aa,openLocalFile:async()=>{if(!o)return;let c=Mf();if(!c){s.current?.click();return}try{let[p]=await c();p&&a(await Sf(p))}catch(p){Tf(p)||r(Ge(p),{phase:"local-file"})}}}}import{useCallback as Li,useMemo as rl,useState as Ef}from"react";function Rf(t){switch(t){case"init":case"load":case"xr":case"streaming":case"scenario":case"fullscreen":case"local-file":return t;default:return}}function ki(t,e){let[r,n]=Ef(null),i=rl(()=>Ea(t,e),[t,e]),s=Li((h,c)=>{n({error:h,phase:Rf(c?.phase)})},[]),o=rl(()=>({event:(h,c)=>i.event?.(h,c),error:(h,c)=>{s(h,c),i.error?.(h,c)}}),[i,s]),a=Li((h,c)=>{s(h,c),i.error?.(h,c)},[i,s]),l=Li(()=>n(null),[]);return{interactionError:r,logger:o,reportError:a,clearError:l}}import{useEffect as Bi,useRef as vt}from"react";import{useEffect as Cf,useMemo as Lf,useRef as kf}from"react";var nl=new WeakMap,Af=1;function Of(t){let e=nl.get(t);return e||(e=Af++,nl.set(t,e)),e}function Ai(t){if(t==null)return String(t);if(typeof t!="object")return JSON.stringify(t);if(Array.isArray(t))return`[${t.map(Ai).join(",")}]`;if(t instanceof ArrayBuffer||ArrayBuffer.isView(t)||typeof File<"u"&&t instanceof File||"getFile"in t)return`#${Of(t)}`;let e=t;return`{${Object.keys(e).sort().map(n=>`${JSON.stringify(n)}:${Ai(e[n])}`).join(",")}}`}function Oi({isInitialized:t,sources:e,streamingBaseUrl:r,scenario:n,playlist:i,reportError:s}){let o=kf({sources:e,scenario:n,streamingBaseUrl:r,reportError:s});o.current={sources:e,scenario:n,streamingBaseUrl:r,reportError:s};let a=Lf(()=>Ai({sources:e,scenario:n,streamingBaseUrl:r??null}),[e,n,r]);Cf(()=>{if(!t)return;let{sources:l,scenario:h,streamingBaseUrl:c}=o.current;if(l.length===0)return;let p=d=>{if(d.length===0)return;let u=Yt(d,h),m=u.isBranching?va(u):[];if(m.length){o.current.reportError(new Error(`Invalid scenario: ${m.join("; ")}`),{phase:"scenario"});return}let f=_a(d,h);i.setSources(f);let g=wa(f,h);g!==null&&i.goTo(g)};if(l.some(d=>Ut(d))){let d=new AbortController;return at(l,{streamingBaseUrl:c??da(),signal:d.signal}).then(u=>{d.signal.aborted||p(u)}).catch(u=>{d.signal.aborted||o.current.reportError(Ge(u),{phase:"streaming"})}),()=>d.abort()}p(l.map(d=>Me(d)))},[t,a,i.setSources,i.goTo])}import{useCallback as Ee,useEffect as Jt,useMemo as $r,useRef as xt,useState as Ii}from"react";var Fi=15,If=.3;function Ni({playlist:t,pack:e,playback:r,isSceneReady:n=!0,onFork:i,onHold:s,onChoose:o,onDismiss:a}){let{sources:l,index:h,goTo:c}=t,p=$r(()=>Yt(l,e),[l,e]),d=p?.order??[],u=h>=0?d[h]??h:-1,m=Ee(R=>c(d.indexOf(R)),[c,d]),[f,g]=Ii([-1]),[y,v]=Ii(null),[_,w]=Ii(null);Jt(()=>{g([-1]),v(null)},[l]);let x=xt(y);x.current=y;let b=xt(a);b.current=a;let L=xt(s);L.current=s,Jt(()=>{h<0||!p||(g(R=>{let{scenes:N,openFork:F}=$t(p,R);return N.includes(u)?R:F!==null&&be(p,F).next.includes(u)?R.includes(F)?[...R,u]:[...R,F,u]:ti(p,-1,u)??[-1,u]}),x.current&&(v(null),b.current?.()))},[h,u,p]);let O=Ee(R=>{let N=l[d.indexOf(R)];return(p?be(p,R)?.scenarioName:void 0)||(N?le(N):`Scene ${R+1}`)},[p,l,d]),C=Ee((R,N=!1)=>{let F=p?be(p,R):void 0;if(!p||!F||F.next.length<2)return;let V=Ze(p,f,R);v({from:R,...F.modalTitle&&{title:F.modalTitle},options:ba(p,R,O),...V!==void 0&&{selected:V},...N&&{isReopened:!0}}),i?.(R,N)},[p,f,O,i]),B=Ee(R=>C(R,!0),[C]),G=Ee(()=>{v(null),a?.()},[a]),P=Ee(R=>{let N=p?be(p,R)?.next:void 0;if(!p||!N?.length)return;if(N.length===1){m(N[0]);return}let F=Ze(p,f,R);if(F!==void 0){m(F);return}L.current?.(),x.current?.from!==R&&C(R)},[p,f,m,C]),S=Ee(R=>{p?.isBranching&&P(p.order[R]??R)},[p,P]),E=Ee((R,N=!1)=>{let F=y?.from;F!==void 0&&(N||o?.(F,R,p?be(p,R)?.scenarioName:void 0),g(V=>{let ve=V.indexOf(F);if(ve>=0)return[...V.slice(0,ve+1),R];if(!p)return[...V,F,R];let{scenes:nt}=$t(p,V);return nt.includes(F)?V[V.length-1]===F?[...V,R]:[...V,F,R]:[...ti(p,-1,F)??[-1,F],R]})),v(null),m(R)},[y,p,m,o]),U=xt(C);U.current=C;let Y=xt(f);Y.current=f,Jt(()=>{if(!p||h<0||!n||!r||r.duration<=0)return;let R=()=>{x.current||r.duration-r.getTime()>If||Ze(p,Y.current,u)===void 0&&U.current(u)};return R(),r.subscribeTime(R)},[p,h,u,n,r]),Jt(()=>{!p||h>=0||x.current||$t(p,f).openFork===-1&&C(-1)},[p,h,f,C]);let H=xt(E);H.current=E,Jt(()=>{if(!y||y.isReopened){w(null);return}w(Fi);let R=setInterval(()=>w(F=>F===null?null:Math.max(0,F-1)),1e3),N=setTimeout(()=>H.current(y.options[0].order,!0),Fi*1e3);return()=>{clearInterval(R),clearTimeout(N)}},[y]);let I=$r(()=>p?Sa(p,f,u,y?.from).map(R=>{if(R.isFork)return{...R,question:be(p,R.forkFrom)?.modalTitle,answer:R.taken===void 0?void 0:O(R.taken)};let N=l[p.order.indexOf(R.order)];return R.order===void 0||!N?R:{...R,title:le(N)}}):[],[p,f,u,y?.from,O,l]),W=$r(()=>p?$t(p,f):null,[p,f]),$e=$r(()=>y&&{...y,isStart:y.from===-1},[y]),xe=Ee(()=>{let R=W?.scenes.indexOf(u)??-1;W&&R>0&&m(W.scenes[R-1])},[W,u,m]),ke=Ee(()=>{x.current||P(u)},[P,u]);return{isInteractive:!!p?.isBranching,chips:I,prompt:$e,secondsLeft:_,choiceTimeoutSec:Fi,stepBack:xe,stepForward:ke,choose:E,reopenFork:B,dismissPrompt:G,goTo:m,handleSceneEnd:S}}import{useEffect as Ff,useRef as il}from"react";function Di({currentSource:t,index:e,onSceneChange:r}){let n=il(r);n.current=r;let i=il(null);Ff(()=>{if(!t||e<0)return;let s=`${e}:${le(t)}`;i.current!==s&&(i.current=s,n.current?.(t,e))},[t,e])}var Nf=500;function zi(t,e,r){let n=ht(t.xrMode)?t.xrMode:null,i=l=>{r(),t.xr.enter(l).catch(h=>{e(Ge(h),{phase:"xr",target:l})})},s=()=>{t.xr.exit().catch(l=>{e(Ge(l),{phase:"xr",target:"none"})})},a=Pi(t.xr.isActive&&!t.error,Nf)&&t.xr.isActive?n:null;return{enter:i,exit:s,activeScreenMode:a}}function Df(t){return"sources"in t&&"onSceneChange"in t}function sl(t){return"setBounds"in t&&"setVisible"in t}function Gi(t,e){let{sources:r=[],streamingBaseUrl:n,scenario:i,muted:s=!1,cameraControls:o=!1,sceneSelector:a,renderer:l,xrRenderer:h,xrScale:c,plugins:p,wasmUrl:d,moduleFactory:u,onReady:m,onProgress:f,onRendererChange:g,onXRChange:y,onXRStart:v,onXREnd:_,onSceneChange:w,onError:x,eventLogger:b,localFiles:L}=t,{interactionError:O,logger:C,reportError:B,clearError:G}=ki(b,x),P=vt(null);P.current===null&&(P.current=(p??[]).filter(Boolean));let S=P.current.some(sl),E=Mi(!S),U=vt(null);U.current===null&&(U.current=E?[E,...P.current]:P.current);let Y=U.current,H=Y.find(Df)??null,I=Y.find(sl)??null;Bi(()=>{Gr()},[]),Bi(()=>{H&&("eventLogger"in H&&(H.eventLogger=C),H.onBoundaryToggle=I?it=>I.setVisible(it):null)},[H,C,I]);let W=vt(m);W.current=m;let $e=vt(null),xe=vt(!1),ke=vt(()=>{}),R=Ar({containerRef:e.container,renderer:l,xrRenderer:h,xrScale:c,plugins:Y,moduleFactory:u,wasmUrl:u?void 0:d??ua(),eventLogger:C,onReady(){xe.current||(xe.current=!0,s||$e.current?.app?.enableAudio()),W.current?.()},onProgress:f,onRendererChange:g,onXRChange:y,onXRStart:v,onXREnd:_});$e.current=R;let N=Or(R,{overlay:H,onSceneEnd:(it,st)=>ke.current(st)});Oi({isInitialized:R.isInitialized,sources:r,streamingBaseUrl:n,scenario:i,playlist:N,reportError:B});let F=R.isContentReady&&!R.isLoading,{playback:V}=R,ve=Ni({playlist:N,pack:i,playback:V,isSceneReady:F,onFork:(it,st)=>{st&&V.pause(),C.event?.("scenario_prompt",{from:it,reopened:st})},onHold:()=>{V.pause(),R.player?.seek?.(V.duration)},onChoose:(it,st,Rc)=>C.event?.("scenario_choose",{from:it,to:st,scenarioName:Rc}),onDismiss:()=>V.play()});ke.current=ve.handleSceneEnd,Bi(()=>{H&&"scenario"in H&&(H.scenario=ve.isInteractive?ve:null)}),Di({currentSource:N.currentSource,index:N.index,onSceneChange:w});let{fileInputProps:nt,enabled:yr,localLabel:xr,openLocalFile:Nt}=Ci({localFiles:L,logger:C,reportError:B,playlist:N,clearError:G}),{isFullscreen:vr,toggleFullscreen:Bs}=Ri(e.root),{playerError:Gs,isBlocking:Us,toast:Mc,retry:Tc,dismiss:Pc}=Ei({coreError:R.error,interactionError:O,isSceneReady:F,currentSource:N.currentSource,open:R.open,clearError:G}),Ec=!Gs&&!ve.prompt&&(!R.isInitialized||!F),kn=zi(R,B,G);return{contextValue:{gracia:R,playlist:N,scenario:ve,config:{sceneSelector:a,cameraControls:o},refs:e,presentation:{isBusy:Ec,isSceneReady:F,isBlocking:Us,playerError:Gs,toast:Mc,retry:Tc,dismiss:Pc},shell:{isFullscreen:vr,toggleFullscreen:Bs,localFilesEnabled:yr,fileInputProps:nt,openLocalFile:Nt,localLabel:xr},xr:{enter:kn.enter,exit:kn.exit,activeScreenMode:Us?null:kn.activeScreenMode}},gracia:R,playlist:N,openLocalFile:Nt,toggleFullscreen:Bs}}import{useEffect as ol,useRef as al,useState as zf}from"react";import{jsx as se,jsxs as er}from"react/jsx-runtime";var Bf=t=>{let e=r=>{let n=t.sources[r];return String(n.id??n.url??r)};return{segments:t.sources.map((r,n)=>({key:e(n),isActive:n===t.index})),rows:t.sources.map((r,n)=>({key:e(n),marker:Be(r)?se(ze,{}):n+1,title:le(r),isActive:n===t.index,select:()=>t.goTo(n)})),hasPrev:t.hasPrev,hasNext:t.hasNext,prev:t.prev,next:t.next}},Gf=t=>{let e=t.chips.filter(a=>a.order!==void 0||a.isFork),r=e.findIndex(a=>a.isActive),i=e.some(a=>a.isFork&&a.taken===void 0)?t.chips:e,s=0,o=i.map((a,l)=>a.isFork?{key:`fork-${a.forkFrom}`,marker:se(sa,{}),title:a.question||"Choose what happens next",detail:a.branchNumber===void 0?"Not chosen":String(a.branchNumber),hint:a.answer,isActive:!!a.isOpen,select:()=>t.reopenFork(a.forkFrom)}:(s+=1,a.order===void 0?{key:`blank-${l}`,marker:s,title:"\u2013",isActive:!1,isBlank:!0,select:()=>{}}:{key:String(a.order),marker:a.label,title:a.title??`Scene ${a.label}`,isActive:!!a.isActive,select:()=>t.goTo(a.order)}));return{segments:i.map((a,l)=>({key:a.order===void 0?`blank-${l}`:String(a.order),isActive:!!a.isActive,isBlank:a.order===void 0,isFork:a.isFork})).filter(a=>!a.isFork),rows:o,hasPrev:r>0&&e.slice(0,r).some(a=>a.order!==void 0),hasNext:r>=0&&r<e.length-1,prev:t.stepBack,next:t.stepForward}},Ui=()=>{let{playlist:t,scenario:e}=Z(),r=al(null),n=al(t.index),[i,s]=zf(!1),o=t.currentSource,a=o?le(o):"Select scene",l=t.total>1,h=e.isInteractive?Gf(e):Bf(t);return ol(()=>{n.current!==t.index&&(n.current=t.index,s(!1))},[t.index]),ol(()=>{if(!i)return;let c=p=>{r.current&&!r.current.contains(p.target)&&s(!1)};return document.addEventListener("click",c),()=>document.removeEventListener("click",c)},[i]),er("div",{ref:r,className:"gr-player__scene",children:[er("div",{className:"gr-player__scene-inner",children:[er("button",{className:"gr-player__scene-main",type:"button",disabled:!l,onClick:()=>s(!i),"aria-haspopup":"menu","aria-expanded":i,children:[se(na,{}),er("span",{className:"gr-player__scene-main-copy",children:[se("span",{className:"gr-player__scene-copy",children:se("span",{className:"gr-player__scene-label",children:a})}),l&&se("span",{className:"gr-player__scene-segments","aria-hidden":"true",children:h.segments.map(c=>se("span",{className:Q("gr-player__scene-segment",c.isActive&&"is-active",c.isBlank&&"gr-player__scene-segment--blank")},c.key))})]})]}),se("button",{className:"gr-player__scene-nav",type:"button",disabled:!h.hasPrev,onClick:()=>h.prev(),"aria-label":"Previous scene",children:se(Nr,{})}),se("button",{className:"gr-player__scene-nav",type:"button",disabled:!h.hasNext,onClick:()=>h.next(),"aria-label":"Next scene",children:se(Dr,{})})]}),i&&l&&se("div",{className:"gr-player__scene-menu",children:h.rows.map(c=>er("button",{type:"button",className:Q("gr-player__scene-item",c.isActive&&"is-active"),disabled:c.isBlank,title:c.hint,"aria-label":c.isBlank?`Scene ${c.marker}, not reached yet`:void 0,onClick:()=>{c.select(),s(!1)},children:[se("span",{children:c.marker}),se("strong",{children:c.title}),c.detail&&se("small",{children:c.detail})]},c.key))})]})};import{jsx as _e,jsxs as Xi}from"react/jsx-runtime";var ll=()=>{let{playlist:t}=Z(),e=t.currentSource,r=Be(e);return _e("div",{className:"gr-player__scene gr-player__scene--stepper",children:Xi("div",{className:"gr-player__scene-inner",children:[_e("button",{className:"gr-player__scene-nav",type:"button",disabled:!t.hasPrev,onClick:()=>t.prev(),"aria-label":"Previous scene",children:_e(Nr,{})}),_e("div",{className:"gr-player__scene-main",children:Xi("span",{className:"gr-player__scene-main-copy",children:[r&&e?Xi("span",{className:"gr-player__scene-count gr-player__scene-count--local",children:[_e(ze,{}),_e("span",{className:"gr-player__scene-label",children:le(e)})]}):_e("span",{className:"gr-player__scene-count",children:t.index>=0?`${t.index+1} of ${t.total}`:`${t.total} scenes`}),_e("span",{className:"gr-player__scene-segments","aria-hidden":"true",children:t.sources.map((n,i)=>_e("span",{className:Q("gr-player__scene-segment",i===t.index&&"is-active",Be(n)&&"gr-player__scene-segment--local")},n.id??n.url??i))})]})}),_e("button",{className:"gr-player__scene-nav",type:"button",disabled:!t.hasNext,onClick:()=>t.next(),"aria-label":"Next scene",children:_e(Dr,{})})]})})};import{useEffect as Uf,useRef as Xf}from"react";import{jsx as tr}from"react/jsx-runtime";var cl=()=>{let{playlist:t}=Z(),e=Xf(null),r=t.index;return Uf(()=>{e.current?.querySelector(`.gr-player__scene-tab[data-scene-index="${r}"]`)?.scrollIntoView({block:"nearest",inline:"nearest"})},[r]),tr("div",{className:"gr-player__scene",children:tr("div",{className:"gr-player__scene-inner",children:tr("div",{ref:e,className:"gr-player__scene-tabs-scroll",children:t.sources.map((n,i)=>tr("button",{type:"button","data-scene-index":i,className:Q("gr-player__scene-tab",i===t.index&&"is-active",Be(n)&&"gr-player__scene-tab--local"),onClick:()=>t.goTo(i),"aria-label":`Open ${le(n)}`,"aria-current":i===t.index?"true":void 0,children:Be(n)?tr(ze,{}):i+1},n.id??n.url??i))})})})};import{jsx as Wf}from"react/jsx-runtime";var Vf={tabs:cl,stepper:ll,menu:Ui},jr=()=>{let{config:t,scenario:e}=Z(),{sceneSelector:r=pa}=t,n=e.isInteractive?Ui:Vf[r];return Wf(n,{})};import{useRef as hl,useState as qf}from"react";import{jsx as Zr,jsxs as Hf}from"react/jsx-runtime";var Vi=({progress:t,duration:e,onSeek:r,disabled:n=!1})=>{let i=hl(null),s=hl(!1),[o,a]=qf(0),l=p=>{if(!i.current)return 0;let d=i.current.getBoundingClientRect();return Math.min(1,Math.max(0,(p.clientX-d.left)/d.width))},h=p=>{e>0&&r(l(p)*e)},c=n?void 0:{onPointerDown(p){s.current=!0,p.currentTarget.setPointerCapture(p.pointerId),h(p)},onPointerMove(p){a(l(p)),s.current&&h(p)},onPointerLeave(){a(0)},onPointerUp(p){s.current=!1,p.currentTarget.releasePointerCapture(p.pointerId)},onPointerCancel(){s.current=!1}};return Zr("div",{className:"gr-player__seek-shell","aria-disabled":n||void 0,children:Hf("div",{ref:i,className:"gr-player__seek",role:"slider","aria-valuemin":0,"aria-valuemax":Math.max(e,0),"aria-valuenow":Math.round(t*Math.max(e,0)),"aria-disabled":n||void 0,tabIndex:n?-1:0,...c,children:[Zr("span",{className:"gr-player__seek-fill",style:{width:`${t*100}%`}}),Zr("span",{className:"gr-player__seek-hover",style:{width:`${o*100}%`}}),Zr("span",{className:"gr-player__seek-thumb",style:{left:`${t*100}%`}})]})})};import{useRef as Kr,useState as pl}from"react";import{jsx as Re,jsxs as bt}from"react/jsx-runtime";var Yf=Wt.filter(t=>t>Te&&t<ye),ul=()=>{let{gracia:t,presentation:e}=Z(),{isSceneReady:r}=e,{speed:n,setSpeed:i}=t.playback,[s,o]=pl(!1),[a,l]=pl(0),h=Kr(null),c=Kr(null),p=Kr(!1),d=Kr(null);Qt(h,s,()=>o(!1));let u=Math.abs(n-ye)>.005,m=ca(n),f=Br(n),g=ei(n),y=x=>{p.current&&d.current===x||!p.current&&Math.abs(n-x)<.001||(d.current=x,i(x))},v=x=>{let b=c.current?.getBoundingClientRect();return!b||b.width<=0?0:Math.min(1,Math.max(0,(x.clientX-b.left)/b.width))},_=x=>{let b=v(x);l(b),y(ha(b,!x.altKey))},w=x=>{let b=x.altKey||x.shiftKey?.01:.05,L={ArrowLeft:n-b,ArrowDown:n-b,ArrowRight:n+b,ArrowUp:n+b,Home:Te,End:ye};x.key in L&&(x.preventDefault(),y(qt(L[x.key])))};return bt("div",{ref:h,className:"gr-player__speed",children:[Re(ce,{variant:"secondary",className:Q("gr-player__button--speed",u&&"is-modified"),onClick:r?()=>o(x=>!x):void 0,"aria-label":`Playback speed ${g}`,"aria-haspopup":"dialog","aria-expanded":s,"aria-disabled":!r||void 0,title:"Playback speed",children:g}),s&&r&&bt("div",{className:"gr-player__speed-panel",role:"dialog","aria-label":"Playback speed",children:[bt("div",{className:"gr-player__speed-head",children:[Re("span",{className:"gr-player__speed-title",children:"Playback speed"}),bt("div",{className:"gr-player__speed-actions",children:[Re("span",{className:"gr-player__speed-value",children:g}),Re("button",{type:"button",className:"gr-player__speed-reset",disabled:!u,onClick:()=>y(ye),children:"Reset"})]})]}),bt("div",{className:"gr-player__speed-control",children:[bt("div",{ref:c,className:Q("gr-player__speed-track",m!==null&&"is-snapped"),role:"slider","aria-label":"Playback speed","aria-valuemin":Te,"aria-valuemax":ye,"aria-valuenow":qt(n),"aria-valuetext":g,tabIndex:0,onPointerDown:x=>{p.current=!0,x.currentTarget.setPointerCapture(x.pointerId),_(x)},onPointerMove:x=>{l(v(x)),p.current&&_(x)},onPointerLeave:()=>l(0),onPointerUp:x=>{p.current=!1,d.current=null,x.currentTarget.hasPointerCapture(x.pointerId)&&x.currentTarget.releasePointerCapture(x.pointerId)},onPointerCancel:()=>{p.current=!1,d.current=null},onDoubleClick:()=>y(ye),onKeyDown:w,children:[Re("span",{className:"gr-player__speed-fill",style:{width:`${f*100}%`}}),Re("span",{className:"gr-player__speed-hover",style:{width:`${a*100}%`}}),Yf.map(x=>Re("span",{className:Q("gr-player__speed-divider",m===x&&"is-snapped"),style:{left:`${Br(x)*100}%`}},x)),Re("span",{className:"gr-player__speed-thumb",style:{left:`clamp(2.5px, ${f*100}%, calc(100% - 2.5px))`}})]}),Re("div",{className:"gr-player__speed-scale",children:Wt.map(x=>Re("button",{type:"button",className:Q("gr-player__speed-mark",x===ye&&"is-edge-right",m===x&&"is-active"),style:{left:`${Br(x)*100}%`},onClick:()=>y(x),children:ei(x)},x))})]})]})]})};import{jsx as he,jsxs as Wi}from"react/jsx-runtime";function $f(t,e){return e>0?Math.min(1,Math.max(0,t/e)):0}function jf({playback:t,disabled:e}){let r=kr(t),n=$f(r,t.duration);return Wi("div",{className:"gr-player__seek-group",children:[he(Vi,{progress:n,duration:t.duration,onSeek:i=>t.seek(i),disabled:e}),Wi("div",{className:"gr-player__time",children:[he("span",{className:"gr-player__time-current",children:ni(r)}),he("span",{className:"gr-player__time-total",children:ni(t.duration)})]})]})}var dl=()=>{let{gracia:t,playlist:e,presentation:r,shell:n}=Z(),{isSceneReady:i}=r,{isFullscreen:s,toggleFullscreen:o}=n,{playback:a}=t;return Wi("div",{className:"gr-player__controls",children:[he(ce,{className:"gr-player__button--play",onClick:i?()=>a.togglePlay():void 0,"aria-label":a.isPlaying?"Pause":"Play","aria-disabled":!i||void 0,children:a.isPlaying?he(Qo,{}):he(Ko,{})}),he(jr,{}),e.hasAudio&&he(Ue,{className:"gr-player__mute",onClick:i?()=>a.toggleMute():void 0,"aria-label":a.isMuted?"Unmute":"Mute","aria-disabled":!i||void 0,children:a.isMuted?he(Jo,{}):he(ea,{})}),he(jf,{playback:a,disabled:!i}),e.currentSource?.slowMo&&he(ul,{}),he(Ue,{variant:["icon","secondary"],className:"gr-player__fullscreen",onClick:o,"aria-label":s?"Exit fullscreen":"Enter fullscreen","aria-pressed":s,title:s?"Exit fullscreen":"Enter fullscreen",children:he(ia,{active:s})})]})};import{useEffect as Zf,useRef as Kf,useState as Qf}from"react";import{jsx as rr,jsxs as qi}from"react/jsx-runtime";var fl=()=>{let{gracia:t,config:e,presentation:r}=Z(),{isSceneReady:n,isBlocking:i}=r,[s,o]=Qf(!1),a=Kf(null),l=e.cameraControls&&n&&!i&&!ht(t.xrMode);if(Zf(()=>{l||o(!1)},[l]),Qt(a,s,()=>o(!1)),!l)return null;let{controlsType:h,setControls:c}=t.camera;return qi("div",{ref:a,className:"gr-player__camera-control",children:[rr(Ue,{className:"gr-player__button--camera",onClick:()=>o(p=>!p),"aria-label":"Camera controls","aria-expanded":s,title:"Camera controls",srLabel:"Camera controls",children:rr(ta,{})}),s&&qi("div",{className:"gr-player__camera-panel",role:"menu","aria-label":"Camera controls",children:[rr("div",{className:"gr-player__camera-title",children:"Camera"}),oa.map(p=>qi("button",{className:Q("gr-player__camera-option",p.type===h&&"is-active"),type:"button",role:"menuitemradio","aria-checked":p.type===h,onClick:()=>c(p.type),children:[rr("span",{className:"gr-player__camera-label",children:p.label}),rr("span",{className:"gr-player__camera-hint",children:p.hint})]},p.type))]})]})};import{jsx as nr,jsxs as e1}from"react/jsx-runtime";var Hi=({className:t})=>{let{gracia:e,presentation:r,xr:n}=Z(),{isSceneReady:i,isBlocking:s}=r,{enter:o}=n;if(s)return null;let a=e.xr.arSupported?"ar":e.xr.vrSupported?"vr":null;if(!a)return null;let l=a==="ar";return nr("div",{className:["gr-player__xr-actions",t].filter(Boolean).join(" "),children:nr(Jf,{active:e.xrMode===a,disabled:!i,icon:l?nr(Fr,{}):nr(Ir,{}),label:l?"View in AR":"Play in VR",mode:a,onEnter:o})})},Jf=({active:t,disabled:e,icon:r,label:n,mode:i,onEnter:s})=>e1(ce,{className:"gr-player__button--xr",onClick:e?void 0:()=>s(i),"aria-disabled":e||void 0,"aria-pressed":t||void 0,title:n,children:[nr("span",{children:n}),r]});import{jsx as _t,jsxs as Yi}from"react/jsx-runtime";var gl=()=>{let{gracia:t,playlist:e,refs:r,presentation:n,shell:i}=Z(),{isBlocking:s}=n,{localFilesEnabled:o,openLocalFile:a,localLabel:l}=i,{hasInteracted:h,resetView:c}=Ti(r.container,e.index,t.camera);return Yi("div",{className:"gr-player__top",children:[Yi("div",{className:"gr-player__top-left",children:[o&&_t(Ue,{className:"gr-player__button--local",onClick:a,"aria-label":l,title:l,srLabel:"Open local file",children:_t(ze,{})}),_t(Hi,{className:"gr-player__xr-actions--desktop"})]}),Yi("div",{className:"gr-player__top-right",children:[_t(fl,{}),_t(Hi,{className:"gr-player__xr-actions--mobile"}),!s&&h&&_t(ce,{variant:"secondary",className:"gr-player__reset",onClick:c,children:"Reset View"})]})]})};import{jsx as $i,jsxs as ml}from"react/jsx-runtime";var Qr=()=>{let{presentation:t}=Z(),{isBlocking:e,toast:r}=t;return ml("div",{className:"gr-player__overlay",children:[$i(gl,{}),!e&&ml("div",{className:"gr-player__bottom",children:[r&&$i(ii,{message:r.title}),$i(dl,{})]})]})};import{jsx as Je}from"react/jsx-runtime";var yl=({onExit:t})=>Je(ce,{className:"gr-player__xr-exit",onClick:t,children:"Back to 2D"}),xl=({onExit:t})=>Je(pt,{icon:Je(Fr,{}),title:"Running in AR",body:"View the scene in AR mode on your device",action:Je(yl,{onExit:t}),className:"gr-player__xr-active",role:"status",ariaLive:"polite"}),vl=({onExit:t})=>Je(pt,{icon:Je(Ir,{}),title:"Running in VR",body:"Put on your VR-headset and explore the scene",action:Je(yl,{onExit:t}),className:"gr-player__xr-active",role:"status",ariaLive:"polite"}),ji={ar:xl,vr:vl};import{Fragment as t1,jsx as wt,jsxs as r1}from"react/jsx-runtime";var Zi=()=>{let{gracia:t,presentation:e,xr:r}=Z(),{isBusy:n,isBlocking:i,playerError:s}=e,{retry:o}=e,{activeScreenMode:a,exit:l}=r,h=a?ji[a]:null;return r1(t1,{children:[n&&wt(oi,{}),i&&s&&wt(si,{title:s.title,body:s.body,detail:s.cause.message,action:s.recoverable?wt(ce,{className:"gr-player__state-action",onClick:o,children:"Try again"}):void 0}),h&&wt(h,{onExit:l}),!n&&t.isRebuffering&&wt("div",{className:"gr-player__rebuffer-spinner",children:wt("div",{className:"gr-player__spinner"})})]})};import{useId as i1}from"react";var bl='data:image/svg+xml,<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">%0A<g id="Frame 2087329768">%0A<path id="Vector" d="M3.58369 22L2 20.4163L10.4163 12L2 3.58369L3.58369 2L12 10.4163L20.4163 2L22 3.58369L13.5837 12L22 20.4163L20.4163 22L12 13.5837L3.58369 22Z" fill="%23E9F2FF" fill-opacity="0.3" style="fill:%23E9F2FF;fill:color(display-p3 0.9137 0.9490 1.0000);fill-opacity:0.3;"/>%0A</g>%0A</svg>%0A';import{jsx as St,jsxs as Ki}from"react/jsx-runtime";var Qi=()=>{let{gracia:t,scenario:e}=Z(),{prompt:r,secondsLeft:n,choiceTimeoutSec:i,choose:s,dismissPrompt:o}=e,a=i1();return!r||ht(t.xrMode)?null:St("div",{className:"gr-player__prompt",children:Ki("div",{className:"gr-player__prompt-panel",role:"dialog","aria-modal":"true","aria-labelledby":a,children:[Ki("div",{className:"gr-player__prompt-head",children:[St("h2",{id:a,className:"gr-player__prompt-title",children:r.title||"Choose what happens next"}),r.isReopened&&St("button",{type:"button",className:"gr-player__prompt-close",onClick:o,"aria-label":"Close",children:St("img",{src:bl,width:"24",height:"24",alt:""})})]}),Ki("div",{className:"gr-player__prompt-options",children:[n!==null&&St("div",{className:"gr-player__prompt-countdown",style:{width:`${n/i*100}%`},"aria-hidden":"true"}),r.options.map(l=>St("button",{type:"button",className:Q("gr-player__prompt-option",l.order===r.selected&&"is-selected"),onClick:()=>s(l.order),children:l.label},l.order))]})]})})};import{jsx as Mt,jsxs as c1}from"react/jsx-runtime";var l1=[],ir=s1(function(e,r){let{controls:n=!0,className:i,style:s,children:o,sources:a=l1,...l}=e,h=_l(null),c=_l(null),{contextValue:p,gracia:d,playlist:u,openLocalFile:m,toggleFullscreen:f}=Gi({...l,sources:a},{root:h,container:c}),{presentation:g,shell:y}=p,{isBusy:v}=g,{isFullscreen:_}=y,w=a1(()=>{if(!_||!s)return s;let x=Object.entries(s).filter(([b])=>b.startsWith("--"));return x.length?Object.fromEntries(x):void 0},[_,s]);return o1(r,()=>({gracia:d,playlist:u,get cameraControlsType(){return d.camera.controlsType},play:()=>d.playback.play(),pause:()=>d.playback.pause(),seek:x=>d.playback.seek(x),open:x=>d.open(x),close:()=>d.close(),next:()=>u.next(),prev:()=>u.prev(),goTo:x=>u.goTo(x),resetCamera:()=>d.camera.reset(),setCameraControls:x=>d.camera.setControls(x),setRenderer:x=>d.setRenderer(x),enterXR:x=>d.xr.enter(x),exitXR:()=>d.xr.exit(),toggleFullscreen:f,openLocalFile:m}),[d,m,u,f]),Mt(ai,{value:p,children:c1("section",{ref:h,className:Q("gr-player",i,{"gr-player--loading":v,"gr-player--ready":d.isContentReady,"gr-player--scenes-single":u.total<=1,"gr-player--scenes-multiple":u.total>1,"gr-player--fullscreen":_,"gr-player--error":g.isBlocking}),style:w,children:[Mt("div",{ref:c,className:"gr-player__canvas"}),Mt("input",{className:"gr-player__file-input",type:"file",...y.fileInputProps}),Mt(Zi,{}),n&&Mt(Qr,{}),Mt(Qi,{}),typeof o=="function"?o({gracia:d,playlist:u}):o]})})});import{createRef as h1}from"react";import{flushSync as p1}from"react-dom";import{createRoot as u1}from"react-dom/client";import{jsx as d1}from"react/jsx-runtime";function wl(t,e){let r=h1(),n=u1(t),i=e,s=!0,o=()=>{p1(()=>{n.render(d1(ir,{...i,ref:r}))})};return o(),{get player(){return r.current},update(a){s&&(i=a,o())},unmount(){s&&(s=!1,r.current?.close(),n.unmount())},async openLocalFile(){await r.current?.openLocalFile()}}}import{Box3 as R1,BufferGeometry as C1,Float32BufferAttribute as L1,Matrix4 as kl,Mesh as k1,MeshBasicMaterial as A1,Quaternion as O1,Sphere as I1,Vector3 as ar,Vector4 as Al}from"three";var Sl=["pointerdown","keydown","touchend"],Ji=Symbol("gracia.ownedAudio");function sr(t){if(!t)return null;if(t.type==="AudioListener")return t;let e=t.children;if(!Array.isArray(e))return null;for(let r=0;r<e.length;r++){let n=sr(e[r]);if(n)return n}return null}var Jr=class{#e;#n;#t;#r=null;#i=null;#s=null;#o=null;#c=!1;constructor(e,{audioListener:r=null,autoAudio:n=!0}={}){this.#e=e,this.#t=r,this.#n=n}get listener(){return this.#t??this.#r}setListener(e){this.#t=e??null,this.#r=null,this.#n&&this.#l()&&this.#h(this.#t)}sync(e,r,n,i=null){let s=this.#a(r,n,i);return this.#n&&this.#l()&&(s?.context?(this.#h(s),s.context.state==="suspended"&&this.#g(e?.domElement)):this.#e.hasSounds&&(e?.xr?.isPresenting?this.#u():this.#g(e?.domElement))),s?(s.updateMatrixWorld?.(),s.matrixWorld.elements):(i??n).matrixWorld.elements}unlock(){if(this.#c||!this.#n||!this.#l())return;let e=this.listener;if(e?.context){this.#h(e),e.context.state==="suspended"&&e.context.resume?.().catch(()=>{});return}(this.#e.hasSounds||this.#s)&&this.#u()}dispose(){if(this.#c=!0,this.#d(),!((this.#e?.objects?.length??0)>0)){let r=this.#e?.audio;r&&(r===this.#i||r[Ji])?(this.#e.audio=null,r[Ji]&&r.context?.close?.().catch(()=>{})):this.#s?.close?.().catch(()=>{})}this.#i=null,this.#s=null,this.#r=null}#l(){return!this.#e.audio||this.#e.audio===this.#i}#a(e,r,n){if(this.#t)return this.#t;let i=this.#r;return i&&(this.#p(i,r,e)||n&&i.parent)?i:(this.#r=sr(r)??(n&&n!==r?sr(n):null)??sr(r?.parent)??sr(e),this.#r)}#p(e,r,n){let i=e;for(;i;){if(i===r||i===n)return!0;i=i.parent}return!1}#h(e){if(!e?.context)return;let r=e.getInput?.()??e.gain??e.context.destination;if(this.#i&&this.#i.context===e.context&&this.#i.destination===r){this.#e.audio=this.#i;return}this.#s?.close?.().catch(()=>{}),this.#s=null,this.#i={context:e.context,destination:r},this.#e.audio=this.#i}#u(){if(!this.#s){let e=globalThis.AudioContext;if(!e)return;try{this.#s=new e}catch{return}}this.#s.state==="suspended"&&this.#s.resume?.().catch(()=>{}),(!this.#i||this.#i.context!==this.#s)&&(this.#i={context:this.#s,destination:this.#s.destination,[Ji]:!0}),this.#e.audio=this.#i}#g(e){let r=e??(typeof window<"u"?window:null);if(!(!r?.addEventListener||this.#o===r)){this.#d(),this.#o=r;for(let n of Sl)r.addEventListener(n,this.#f,{passive:!0})}}#d(){let e=this.#o;if(e){for(let r of Sl)e.removeEventListener(r,this.#f);this.#o=null}}#f=()=>{this.unlock();let e=this.#i?.context??this.listener?.context;e&&e.state!=="suspended"&&this.#d()}};import{LessEqualDepth as f1,NoBlending as Ml,NormalBlending as g1}from"three";function es(t,e,r,n,i){if(n&&r.viewport){let o=r.viewport;return{x:o.x,y:o.y,width:o.z,height:o.w}}if(t.getCurrentViewport){let o=t.getCurrentViewport(i.vp);return{x:o.x,y:o.y,width:o.z,height:o.w}}let s=e.getParameter(e.VIEWPORT);return s?{x:s[0],y:s[1],width:s[2],height:s[3]}:null}function ts(t,e){if(Pl(t))return null;let r=t.getScissorTest?t.getScissorTest():e.isEnabled?.(e.SCISSOR_TEST);return{rt:t.getRenderTarget?.()??null,face:t.getActiveCubeFace?.()??0,mip:t.getActiveMipmapLevel?.()??0,scissor:r?e.getParameter(e.SCISSOR_BOX):null}}function rs(t,e,{saved:r,viewport:n,splats:i,uploaded:s,scratch:o}){if(!Pl(t)){y1(t,r,n,o);return}let{state:a}=t;a.useProgram(null),a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.depth.setFunc(f1),i?(a.buffers.color.setMask(!0),a.disable(e.CULL_FACE),a.buffers.stencil.setTest(!1),a.setBlending(g1,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,!0),a.setBlending(Ml),Tl(a,e,4),s&&m1(a,e)):(a.setBlending(Ml),Tl(a,e,1)),a.viewport(o.vp.set(n.x,n.y,n.width,n.height))}function Pl(t){let e=t.state;return!!(e?.useProgram&&e.buffers?.depth&&e.buffers?.color&&e.buffers?.stencil&&e.setBlending&&e.activeTexture&&e.unbindTexture)}function Tl(t,e,r){t.activeTexture(e.TEXTURE0+r);for(let n=r-1;n>=0;n--)t.activeTexture(e.TEXTURE0+n),t.unbindTexture()}function m1(t,e){t.pixelStorei&&(t.pixelStorei(e.UNPACK_ALIGNMENT,1),t.pixelStorei(e.UNPACK_ROW_LENGTH,0),t.pixelStorei(e.UNPACK_SKIP_ROWS,0),t.pixelStorei(e.UNPACK_SKIP_PIXELS,0),t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1))}function y1(t,e,r,n){t.resetState?.(),e?.rt&&t.setRenderTarget?.(e.rt,e.face,e.mip),t.state?.viewport?.(n.vp.set(r.x,r.y,r.width,r.height)),e?.scissor&&(t.state?.scissor?.(n.scissor.set(e.scissor[0],e.scissor[1],e.scissor[2],e.scissor[3])),t.state?.setScissorTest?.(!0))}import{Color as x1}from"three";var ns=Symbol("gracia.wgpuPass"),v1=16,b1=4,_1=2,w1=`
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
@fragment fn resolveRev(@builtin(position) pos: vec4<f32>) -> @builtin(frag_depth) f32 { return resolve(pos, true); }`,S1=t=>t==="depth24plus-stencil8"||t==="depth32float-stencil8",is=(t,e,r="all")=>t.createView({dimension:"2d",baseArrayLayer:e,arrayLayerCount:1,aspect:r});function en(t){t&&(t.pipeline=null,Array.isArray(t.bindingGroups)&&(t.bindingGroups.length=0))}function M1(t){let e=typeof MessageChannel=="function"?new MessageChannel:null;e?.port1.unref?.(),e?.port2.unref?.();let r=null,n=!1,i=()=>{if(n||!r)return;let s=r;r=null,t(s)};return e&&(e.port1.onmessage=i),{schedule(s){n||(r=s,e?e.port2.postMessage(0):setTimeout(i,0))},flush:i,filter(s){r&&(r=r.filter(s),r.length||(r=null))},clear(){r=null},cancel(){n=!0,r=null,e?.port1.close(),e?.port2.close()}}}function or(t){if(t.viewport&&t.viewportValue){let e=t.viewportValue;return{x:e.x,y:e.y,width:e.z,height:e.w}}return{x:0,y:0,width:t.width,height:t.height}}function T1(t){return t?.isArrayCamera&&t.cameras?.length>=2?t.cameras:null}function Rl(t,e,r){if(!r)return[or(e)];let n=e.renderTarget;if(n?.texture?.isArrayTexture&&(n.texture.image?.depth??1)>1)return r.map(()=>or(e));let i=!n||n.isPostProcessingRenderTarget?t.getPixelRatio?.()??1:1;return r.map(({viewport:s})=>s?{x:Math.floor(s.x*i),y:Math.floor(s.y*i),width:Math.floor(s.z*i),height:Math.floor(s.w*i)}:or(e))}function El({renderer:t,rc:e,camera:r,cams:n,player:i,model:s,listener:o,colorFormat:a,pipelined:l,mesh:h}){if(n){let u=n[0].viewport?.z>0?n[0].viewport.z:e.width,m=n[0].viewport?.w>0?n[0].viewport.w:e.height;return u<=0||m<=0?null:i.beginFrame({width:u,height:m,model:s,listener:o,colorFormat:a,pipelined:l,mesh:h,camera:{pose:n[0].matrixWorld.elements,projection:n[0].projectionMatrix.elements,rightPose:n[1].matrixWorld.elements,rightProjection:n[1].projectionMatrix.elements}})?{width:u,height:m}:null}t.xr?.isPresenting||r.updateMatrixWorld();let{width:c,height:p}=or(e);return c<=0||p<=0?null:i.beginFrame({width:c,height:p,model:s,listener:o,colorFormat:a,pipelined:l,mesh:h,camera:{pose:r.matrixWorld.elements,projection:r.projectionMatrix.elements}})?{width:c,height:p}:null}function P1(t,e,r){if(e.storeMultisampledDepthBuffer!==!1)return;e.storeMultisampledDepthBuffer=!0;let n=t.getOutputRenderTarget?.();n&&(n.storeMultisampledDepthBuffer=!0);for(let i of r.layerDescriptors??[])i.depthStencilAttachment&&(i.depthStencilAttachment.depthStoreOp="store")}function E1({renderer:t,rc:e,rcData:r,cams:n,player:i,target:s}){if(n&&r.bundleEncoders?.length){let a=Math.min(n.length,r.bundleEncoders.length);for(let l=0;l<a;l++)i.draw({bundle:r.bundleEncoders[l],eye:l,...s}),en(r.bundleSets?.[l]);return!0}if(!r.currentPass)return!0;let o=Rl(t,e,n);for(let a=0;a<o.length;a++)i.draw({pass:r.currentPass,eye:a,viewport:o[a],...s});return en(r.currentSets),!0}var ss=class{#e;#n=null;#t=[];#r=null;#i=null;#s=null;#o=null;#c=new Map;#l=new WeakMap;#a=new WeakMap;constructor(e){this.#e=e}prepare(e,r,n,i,s,o){let a=r?e.backend.get?.(r):null,l=a?.msaaTextures?.[0]??a?.texture;if(!l)return null;if((l.sampleCount??1)<=1){let u=this.#a.get(l);(!u||u.length!==n)&&(u=Array.from({length:n},(f,g)=>is(l,g)),this.#a.set(l,u));let m=l.format??a.format??(o?"depth32float":"depth24plus");return{views:u,format:m,width:l.width??i,height:l.height??s}}let h=globalThis.GPUTextureUsage?.TEXTURE_BINDING??b1;if(((l.usage??h)&h)===0)return null;let c=o?"depth32float":"depth24plus";this.#p(i,s,n,c);let p=this.#h(c,o),d=this.#e.createCommandEncoder({label:"GraciaDepthResolve"});for(let u=0;u<n;u++){let m=a.msaaTextures?.[u]??a.texture,f=this.#l.get(m);f||(f=this.#e.createBindGroup({layout:this.#s,entries:[{binding:0,resource:is(m,0,"depth-only")}]}),this.#l.set(m,f));let g=d.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:this.#t[u],depthLoadOp:"clear",depthStoreOp:"store",depthClearValue:o?0:1}});g.setPipeline(p),g.setBindGroup(0,f),g.draw(3),g.end()}return this.#e.queue.submit([d.finish()]),{views:this.#t,format:c,width:i,height:s}}#p(e,r,n,i){this.#n&&this.#n.width===e&&this.#n.height===r&&this.#t.length===n&&this.#r===i||(this.dispose(),this.#r=i,this.#n=this.#e.createTexture({label:"GraciaResolvedDepth",size:{width:e,height:r,depthOrArrayLayers:n},format:i,usage:globalThis.GPUTextureUsage?.RENDER_ATTACHMENT??v1}),this.#t=Array.from({length:n},(s,o)=>is(this.#n,o)))}#h(e,r){let n=`${e}|${r?1:0}`,i=this.#c.get(n);if(i)return i;if(!this.#s){let s=globalThis.GPUShaderStage?.FRAGMENT??_1;this.#s=this.#e.createBindGroupLayout({entries:[{binding:0,visibility:s,texture:{sampleType:"depth",multisampled:!0}}]}),this.#o=this.#e.createPipelineLayout({bindGroupLayouts:[this.#s]}),this.#i=this.#e.createShaderModule({code:w1})}return i=this.#e.createRenderPipeline({label:"GraciaDepthResolve",layout:this.#o,vertex:{module:this.#i,entryPoint:"vs"},fragment:{module:this.#i,entryPoint:r?"resolveRev":"resolveStd",targets:[]},depthStencil:{format:e,depthWriteEnabled:!0,depthCompare:"always"}}),this.#c.set(n,i),i}dispose(){this.#n?.destroy?.(),this.#n=null,this.#t=[],this.#r=null}},os=class t{#e;#n;#t;#r;#i=new x1;#s;#o;#c;#l=new Set;#a=[];#p=null;#h=null;#u=!1;#g=null;#d=null;#f=null;#m=new WeakMap;#y=new Set;#b=new Map;#v=!1;static acquire(e,r){let n=e[ns];return n||(n=new t(e),e[ns]=n),n.#l.add(r),r.trackRendererPass(n),n}constructor(e){this.#e=e,this.#n=e.backend.device,this.#t=new ss(this.#n),this.#r=M1(r=>{for(let{player:n,width:i,height:s}of r)n.endFrame?.({width:i,height:s})}),this.#s=e._renderOutputLayers,e._renderOutputLayers=(r,n)=>this.#w(this.#s,r,n),this.#o=typeof e._renderScene=="function"?e._renderScene:null,this.#o&&(e._renderScene=(r,n,i=!0)=>this.#L(this.#o,r,n,i)),this.#c=typeof e.backend.beginRender=="function"?e.backend.beginRender:null,this.#c&&(e.backend.beginRender=r=>this.#M(this.#c,r))}flushDeferred(){this.#r.flush()}enqueue(e,r){if(!this.#b.has(e)){let n=()=>this.#_();this.#b.set(e,n),e.addEventListener?.("dispose",n)}this.#p!==e&&(this.#a=[],this.#p=e),this.#a.push(r)}releaseOwner(e){this.#l.delete(e),this.#a=this.#a.filter(r=>r.player!==e.player),this.#r.filter(r=>r.player!==e.player),this.#l.size===0&&this.dispose()}dispose(){if(this.#v)return;this.#v=!0,this.#r.cancel(),this.#T(),this.#g=null,this.#f=null,this.#a=[],this.#p=null,this.#_();for(let[r,n]of this.#b)r.removeEventListener?.("dispose",n);this.#b.clear();let e=this.#e;e._renderOutputLayers=this.#s,this.#o&&(e._renderScene=this.#o),this.#c&&(e.backend.beginRender=this.#c),delete e[ns]}#_(){this.#r.clear(),this.#t.dispose(),this.#h=null;for(let e of this.#y)e.dispose?.();this.#y.clear()}#M(e,r){let n=this.#e.backend,i=this.#g;if(!i||r.fullscreenPass!==!0||r.width&&i.width!==r.width||r.height&&i.height!==r.height)return e.call(n,r);let s=i.views.length>1?r.activeCubeFace??0:0,o=i.views[s];if(!o)return e.call(n,r);let a={view:o,depthReadOnly:!0,...i.stencil&&{stencilReadOnly:!0}},l=this.#n,h=l.createCommandEncoder;l.createCommandEncoder=(...c)=>{let p=h.apply(l,c),d=p.beginRenderPass;return p.beginRenderPass=u=>d.call(p,{...u,depthStencilAttachment:a}),p};try{e.call(n,r)}finally{l.createCommandEncoder=h}this.#d={rc:r,depth:r.depth,stencil:r.stencil,depthTexture:r.depthTexture},r.depth=!0,r.stencil=i.stencil,r.depthTexture=null,this.#f=i.format}#T(){let e=this.#d;e&&(this.#d=null,e.rc.depth=e.depth,e.rc.stencil=e.stencil,e.rc.depthTexture=e.depthTexture)}#L(e,r,n,i){let s=this.#e;if(!(i!==!1&&!r?.overrideMaterial&&!s.getRenderTarget?.()&&!s.xr?.isPresenting&&this.#h!==null&&(s.autoClear===!1||s.autoClearColor===!1)))return e.call(s,r,n,i);let a={auto:s.autoClear,color:s.autoClearColor,depth:s.autoClearDepth,stencil:s.autoClearStencil,alpha:s.getClearAlpha?.()??1};s.getClearColor?.(this.#i),s.autoClear=!0,s.autoClearColor=!0,a.auto||(s.autoClearDepth=!1,s.autoClearStencil=!1),s.setClearColor?.(0,0),this.#u=!0;try{return e.call(s,r,n,i)}finally{this.#u=!1,s.setClearColor?.(this.#i,a.alpha),s.autoClear=a.auto,s.autoClearColor=a.color,s.autoClearDepth=a.depth,s.autoClearStencil=a.stencil}}#x(e){if(!e?.material?.clone)return e;let r=this.#m.get(e);if(r)r.material.fragmentNode!==e.material.fragmentNode&&(r.material.fragmentNode=e.material.fragmentNode,r.material.needsUpdate=!0);else{let n=e.material.clone();n.transparent=!0,n.premultipliedAlpha=!0,n.depthTest=!1,n.depthWrite=!1,r=new e.constructor(n),this.#m.set(e,r),this.#y.add(n)}return r}#w(e,r,n){let i=this.#p===n&&this.#a.length>0,s=this.#u?this.#x(r):r;if(!i){this.#u||(this.#h=null),e.call(this.#e,s,n);return}let o=this.#a;this.#a=[],this.#p=null,this.#h=n;let a=n.texture?.isArrayTexture?Math.max(1,n.texture.image?.depth??1):1,l=this.#t.prepare(this.#e,o[0].depthTexture,a,n.width,n.height,o[0].reversedDepth);s?.material&&(s.material.depthTest=!1,s.material.depthWrite=!1,s.material.stencilWrite=!1,s.material.stencilWriteMask=0),this.#g=l?{...l,stencil:S1(l.format)}:null,this.#f=null;let h=s.onAfterRender;s.onAfterRender=(...c)=>{h?.apply(s,c);let p=this.#f;this.#f=null,this.#T(),this.#P(a>1?this.#e._activeCubeFace??0:0,a,o,p)};try{e.call(this.#e,s,n)}finally{s.onAfterRender=h,this.#g=null,this.#f=null,this.#T()}if(this.#e.xr?.isPresenting)this.#r.schedule(o);else for(let{player:c}of o)c.endFrame?.({width:0,height:0})}#P(e,r,n,i){let s=this.#e._currentRenderContext,o=s?this.#e.backend.get?.(s):null,a=o?.currentPass;if(!a)return;let l=this.#e.backend.utils,h=l?.getCurrentColorFormat?.(s)??"bgra8unorm",c=i??l?.getCurrentDepthStencilFormat?.(s)??null,p=l?.getSampleCountRenderContext?.(s)??(s.sampleCount||1);for(let d of n){let u=r>1?e:0,m=r>1?e+1:d.viewports.length;for(let f=u;f<m;f++)d.player.draw({pass:a,eye:f,viewport:d.viewports[f]??d.viewports[0],colorFormat:h,depthFormat:c,sampleCount:p,reversedDepth:d.reversedDepth})}en(o.currentSets)}};function Cl({renderer:t,camera:e,player:r,coord:n,model:i,listener:s}){let o=t.backend,a=t._currentRenderContext,l=a?o.get?.(a):null;if(!l||!n.claimWebGPUEncoder(l.encoder))return!1;let h=T1(e),c=a.renderTarget,p=!!t.reversedDepthBuffer,d=!!n.needsMesh?.();if(!!c?.isPostProcessingRenderTarget&&typeof t._renderOutputLayers=="function"&&!!o.device){let v=os.acquire(t,n),_=!!t.xr?.isPresenting;_&&v.flushDeferred(),P1(t,c,l);let w=El({renderer:t,rc:a,camera:e,cams:h,player:r,model:i,listener:s,colorFormat:"rgba8unorm",pipelined:_,mesh:d});return w&&v.enqueue(c,{player:r,width:w.width,height:w.height,viewports:Rl(t,a,h),reversedDepth:p,depthTexture:a.depthTexture??c.depthTexture??null}),!0}let m=o.utils,f=m?.getCurrentColorFormat?.(a)??"bgra8unorm",g=m?.getCurrentDepthStencilFormat?.(a)??null,y=m?.getSampleCountRenderContext?.(a)??(a.sampleCount||1);return El({renderer:t,rc:a,camera:e,cams:h,player:r,model:i,listener:s,colorFormat:f,pipelined:!1,mesh:d})?E1({renderer:t,rc:a,rcData:l,cams:h,player:r,target:{colorFormat:f,depthFormat:g,sampleCount:y,reversedDepth:p}}):!0}function Ll({renderer:t,player:e,coord:r,mvp:n}){let i=t.backend,s=t._currentRenderContext,o=s?i.get?.(s):null,a=o?.currentPass;if(!a||!r.claimWebGPUShadowPass(a))return!1;let l=or(s);if(l.width<=0||l.height<=0)return!1;let h=i.utils,c=h?.getCurrentColorFormat?.(s)??null,p=h?.getCurrentDepthStencilFormat?.(s)??null,d=h?.getSampleCountRenderContext?.(s)??(s.sampleCount||1),u=!!t.reversedDepthBuffer;return e.drawMesh({pass:a,mvp:n,viewport:l,colorFormat:c,depthFormat:p,sampleCount:d,reversedDepth:u}),en(o.currentSets),!0}var ls=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),as=Symbol("gracia.threeCoord");function F1(t,e){let r=typeof e=="string"?{url:e}:{...e},n=r.format;if(!n){let s=(r.file?.name??r.url??"").split(/[?#]/)[0].toLowerCase();s.endsWith(".sog")?n="sog":s.endsWith(".grv")?n="grv":n="mint"}let i={...r,independentClock:!0};return n==="sog"?i.bytes?t.openSogBytes(i.bytes,i):i.file?t.openSogFile(i.file,i):t.openSogUrl(i.url,i):n==="grv"?i.file?t.openGrvFile(i.file,i):t.openGrvStream(i.url,i):i.file?t.openMintFile(i.file,i):i.token?t.openMintApi(i.url,i.token,i):t.openMintStream(i.url,i)}function tn(t){for(let e=t;e;e=e.parent)if(!e.visible)return!1;return!0}function Ol(t){let e=t;for(;e.parent;)e=e.parent;return e}function Il(t,e){let r=!1;for(let n=t;n;n=n.parent){if(!n.visible)return!1;n===e&&(r=!0)}return r}var cs=class t{player;scratch={vp:new Al,scissor:new Al};#e=new Set;#n=new Set;#t=null;#r=null;#i=null;#s=-1;#o=null;#c=null;#l=null;#a=null;static attach(e,r){let n=e[as];return n||(n=new t(e),e[as]=n),n.#e.add(r),n}constructor(e){this.player=e}trackRendererPass(e){this.#n.add(e)}detach(e){if(this.#e.delete(e),!(this.#e.size>0)){for(let r of this.#n)r.releaseOwner(this);this.#n.clear(),this.#t=null,this.#r=null,this.#o=null,this.#l=null,delete this.player[as]}}claimWebGPUEncoder(e){return e&&this.#t===e?!1:(e&&(this.#t=e),!0)}claimWebGPUShadowPass(e){return e&&this.#r===e?!1:(e&&(this.#r=e),!0)}needsMesh(){for(let e of this.#e)if(e.castShadow||e.enableMesh)return!0;return!1}claimWebGLFrame(e,r,n){return this.#i===e&&this.#s===r&&this.#o===n?!1:(this.#i=e,this.#s=r,this.#o=n,!0)}claimWebGLStereo(e,r){return(e!==null?this.#c===e:r>0)?!1:(this.#c=e,!0)}clearWebGLStereo(){this.#c=null}claimWebGLShadow(e,r){return this.#l===e&&this.#a===r?!1:(this.#l=e,this.#a=r,!0)}syncPeers(e,r,n){let i=e&&Il(r,e)?e:Ol(r).isScene?Ol(r):null,s=!1;for(let o of this.#e){if(!o.object)continue;s=!0;let a=i?Il(o,i):tn(o);o.syncObject(a)}return s?ls:n}},rn=class extends k1{isSplatsObject=!0;#e;#n;#t=null;#r;#i;#s=new kl;#o=!1;#c=1;#l=!0;#a=null;#p=0;#h=Promise.resolve(null);#u=!1;constructor(e,{source:r=null,audioListener:n=null,autoAudio:i=!0,enableMesh:s=!1,visibility:o=1,autoPlay:a=!0}={}){let l=new C1;l.setAttribute("position",new L1([0,0,0,0,0,0,0,0,0],3)),l.setDrawRange(0,0),super(l,new A1({colorWrite:!1,depthWrite:!1,transparent:!0})),this.#e=e,this.#n=cs.attach(e,this),this.#r=new Jr(e,{audioListener:n,autoAudio:i}),this.#l=a,this.frustumCulled=!1,this.renderOrder=1e3,this.visibility=o,this.enableMesh=s,this.onBeforeRender=this.#f,this.onBeforeShadow=this.#d,this.addEventListener("removed",()=>this.#t?.setVisibility(0)),this.addEventListener("added",()=>{this.#t&&this.syncObject(tn(this))}),r&&this.load(r)}get enableMesh(){return this.#o}set enableMesh(e){this.#o=!!e,this.castShadow=this.#o}get visibility(){return this.#c}set visibility(e){this.#c=Math.min(1,Math.max(0,Number.isFinite(e)?e:1)),this.#t&&this.#t.setVisibility(tn(this)?this.#c:0)}get player(){return this.#e}get object(){return this.#t}get ready(){return this.#h}get audioListener(){return this.#r.listener}get isDynamic(){return this.#t?this.#t.isDynamic:this.#e.duration>0}get isReady(){return this.#t?this.#t.isReady:this.#e.isReady}get isBuffering(){return this.#t?this.#t.isBuffering:this.#e.isBuffering}get duration(){return this.#t?this.#t.duration:this.#e.duration}get progress(){return this.#t?this.#t.progress:this.#e.progress}get error(){return this.#t?this.#t.error:this.#e.error}get playing(){return this.#t?this.#t.playing:this.#e.clock?.playing??!1}get currentTime(){return this.#t?this.#t.time:this.#e.clock?.time??0}get speed(){return this.#t?this.#t.speed:this.#e.clock?.speed??1}load(e,{play:r=this.#l}={}){if(this.#u)return Promise.resolve(null);let n=++this.#p;this.#g();let i=Promise.resolve(F1(this.#e,e)).then(s=>this.#u||n!==this.#p?(s&&this.#e.remove(s),null):(this.#t=s,this.#i=void 0,this.syncObject(tn(this)),this.#a!==null&&s.setEnvLighting?.(this.#a),r&&s.isDynamic&&s.play?.(),s));return this.#h=i,i}unload(){++this.#p,this.#g(),this.#h=Promise.resolve(null)}play(){this.#t?this.#t.play?.():this.#e.play?.()}pause(){this.#t?this.#t.pause?.():this.#e.pause?.()}seek(e){this.#t?this.#t.seek?.(e):this.#e.seek?.(e)}setSpeed(e){this.#t?this.#t.setSpeed?.(e):this.#e.setSpeed?.(e)}loop(e,r){this.#t?this.#t.loop?.(e,r):this.#e.loop?.(e,r)}unloop(){this.#t?this.#t.unloop?.():this.#e.unloop?.()}setEnvLighting(e){this.#a=e??null,this.#t?this.#t.setEnvLighting?.(this.#a):this.#e.setEnvLighting?.(this.#a)}clearEnvLighting(){this.#a=null,this.#t?this.#t.clearEnvLighting?.():this.#e.clearEnvLighting?.()}getViewpoint(e="display"){this.updateWorldMatrix(!0,!1);let r=this.#t?this.#t.worldViewpoint?.(e):this.#e.viewpoint?.(e,this.matrixWorld.elements);if(!r)return null;let n=new kl().fromArray(r),i=new ar,s=new O1;return n.decompose(i,s,new ar),{position:i,quaternion:s}}getPivot(){this.updateWorldMatrix(!0,!1);let e=this.#t?this.#t.worldPivot?.():this.#e.pivot?.(this.matrixWorld.elements);return e?new ar(e[0],e[1],e[2]):null}setAudioListener(e){this.#r.setListener(e)}unlockAudio(){this.#r.unlock()}syncAudio(e,r,n,i=null){return this.#r.sync(e,r,n,i)}syncObject(e){this.#t&&(this.updateWorldMatrix(!0,!1),this.#t.setTransform(this.matrixWorld.elements),this.#t.setVisibility(e?this.#c:0),this.updateBounds())}updateBounds(){let e=this.#t??this.#e.objects?.[0]??null;if(e===this.#i||(this.#i=void 0,!(this.#t?this.#t.isReady:this.#e.isReady)))return;let r=this.#t?this.#t.bounds:this.#e.bounds?.();if(!r)return;let n=new R1(new ar(...r.min),new ar(...r.max));this.geometry.boundingBox=n,this.geometry.boundingSphere=new I1,n.getBoundingSphere(this.geometry.boundingSphere),this.#i=e}dispose(){this.#u||(this.#u=!0,++this.#p,this.#g(),this.#n.detach(this),this.#r.dispose(),this.geometry.dispose(),this.material.dispose())}[Symbol.dispose](){this.dispose()}#g(){this.#t&&(this.#e.remove?.(this.#t),this.#t=null,this.#i=void 0)}#d=(e,r,n,i)=>{if(!this.castShadow&&!this.#o)return;if(e.backend?.isWebGPUBackend){this.#m(e,i);return}let s=e.info?.render?.frame??null;this.#n.claimWebGLShadow(i,s)&&this.#M(e,i)};#f=(e,r,n)=>{if(r?.overrideMaterial)return;if(e.backend?.isWebGPUBackend){this.#y(e,r,n);return}let i=e.xr,s=i?.isPresenting?i.getCamera():null,o=s?.cameras,a=Array.isArray(o)?o.indexOf(n):-1,l=e.info?.render?.frame??null;this.#t&&l!==null&&!this.#n.claimWebGLFrame(l,a,n)||this.#b(e,r,n,i,s,o,a)};#m(e,r){if(this.#e.renderer!=="webgpu")return;this.updateWorldMatrix(!0,!1);let n=this.#n.syncPeers(null,this,this.matrixWorld.elements);r.updateMatrixWorld(),this.#s.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n!==ls&&this.#s.multiply(this.matrixWorld),Ll({renderer:e,player:this.#e,coord:this.#n,mvp:this.#s.elements})}#y(e,r,n){if(this.#e.renderer!=="webgpu")return;this.updateWorldMatrix(!0,!1);let i=this.#n.syncPeers(r,this,this.matrixWorld.elements),s=e.xr?.isPresenting?e.xr.getCamera?.():null,o=this.#r.sync(e,r,n,s);Cl({renderer:e,camera:n,player:this.#e,coord:this.#n,model:i,listener:o}),this.updateBounds()}#b(e,r,n,i,s,o,a){let l=e.getContext(),h=o?.length>=2&&a>=0,c=es(e,l,n,h,this.#n.scratch);if(!c||c.width===0||c.height===0)return;this.updateWorldMatrix(!0,!1);let p=this.#n.syncPeers(r,this,this.matrixWorld.elements),d=ts(e,l),u=!1;h?u=this.#v(e,r,n,i,s,o,a,c,p):(this.#_(e,r,n,i,s,c,p),u=!0),rs(e,l,{saved:d,viewport:c,splats:!0,uploaded:u,scratch:this.#n.scratch}),this.updateBounds()}#v(e,r,n,i,s,o,a,l,h){let c=e.info?.render?.frame,p=c??i.getFrame?.()??null,d=!1;if(this.#n.claimWebGLStereo(p,a)){let u=this.#r.sync(e,r,n,s);this.#e.beginFrame({width:l.width,height:l.height,mesh:this.#n.needsMesh(),model:h,listener:u,camera:{pose:o[0].matrixWorld.elements,projection:o[0].projectionMatrix.elements,rightPose:o[1].matrixWorld.elements,rightProjection:o[1].projectionMatrix.elements}}),d=!0}return this.#e.draw({viewport:l,eye:a,writeMeshDepth:this.#o}),d}#_(e,r,n,i,s,o,a){this.#n.clearWebGLStereo(),i?.isPresenting||n.updateMatrixWorld();let l=this.#r.sync(e,r,n,s);this.#e.beginFrame({width:o.width,height:o.height,mesh:this.#n.needsMesh(),model:a,listener:l,camera:{pose:n.matrixWorld.elements,projection:n.projectionMatrix.elements}}),this.#e.draw({viewport:o,eye:0,writeMeshDepth:this.#o})}#M(e,r){let n=e.getContext(),i=es(e,n,r,!1,this.#n.scratch);if(!i||i.width===0||i.height===0)return;let s=ts(e,n);this.updateWorldMatrix(!0,!1);let o=this.#n.syncPeers(null,this,this.matrixWorld.elements);r.updateMatrixWorld(),this.#s.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),o!==ls&&this.#s.multiply(this.matrixWorld),this.#e.drawMesh({mvp:this.#s.elements,viewport:i}),rs(e,n,{saved:s,viewport:i,splats:!1,uploaded:!1,scratch:this.#n.scratch})}};var hs=M.fromValues(0,1,0),ps=M.fromValues(0,0,-1),lr=A.fromScaling(A.create(),[1,1,-1]),us=A.multiply(A.create(),lr,A.fromTranslation(A.create(),[0,1,-1])),N1=A.create(),D1=.04,z1=.5,B1=1,G1=Math.PI/6,Nl=(t,e,r)=>Math.min(Math.max(t,e),r),U1=(t,e,r)=>e===r?t>=r?1:0:Nl((t-e)/(r-e),0,1),X1=t=>Math.atan2(Math.sin(t),Math.cos(t));function Fl(t,e){let r=e?.rotation?[e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.w]:[0,0,0,1],n=e?.translation?[e.translation.x,e.translation.y,e.translation.z]:[0,0,0],i=e?.scale?[e.scale.x,e.scale.y,e.scale.z]:[1,1,1];return A.fromRotationTranslationScale(t,r,n,i)}function ds(t,e,r){return A.fromQuat(t,e),t[12]=r.x??r[0],t[13]=r.y??r[1],t[14]=r.z??r[2],t}function V1(t,e,r,n,i,s,o,a){return A.fromTranslation(t,e),A.scale(t,t,n),A.translate(t,t,i),A.multiply(t,t,A.fromQuat(o,r)),A.translate(t,t,M.negate(a,i)),A.multiply(t,t,s)}var nn=class{#e=M.create();#n=z.create();#t=1;#r=M.create();#i=A.clone(us);#s=A.clone(us);#o=null;#c=!1;#l=!1;#a;#p=A.create();#h=null;#u=!1;#g=A.create();#d=A.create();#f="none";#m=M.create();#y={mid:M.create(),dist:0,axX:0,axZ:0};#b="undecided";#v=0;#_=0;#M=!1;#T=!1;#L=!1;#x=M.create();#w=M.create();#P=M.create();#S=z.create();#C=A.create();#R=A.create();constructor(e=null){this.#a=e}get position(){return this.#e}get scale(){return this.#t}get sceneTransform(){return this.#i}get scaleLocked(){return this.#M}set scaleLocked(e){this.#M=!!e}setCenter(e,r,n){M.set(this.#r,e,r,n)}setSceneTransform(e,r=null,n=null){let i=typeof r=="string"?r:n??"floor",s=r&&typeof r=="object"?r:null;if(this.#o=e,this.#c=!!e&&i==="eyes"&&!s,this.#l=this.#c,this.#u=!!s,!e&&!s){this.#h=null,this.#O(us);return}let o=this.#p;if(e?Fl(o,e):A.identity(o),s){let a=typeof s.length=="number"&&s.length===16?s:ds(this.#C,z.set(this.#S,s.rotation[0],s.rotation[1],s.rotation[2],s.rotation[3]),s.position);this.#h=A.multiply(A.create(),o,a),this.#A(N1)}else this.#h=null,this.#O(lr)}spawn(e){if(!this.#u||!e)return!1;this.#u=!1;let r=e.orientation;return z.set(this.#S,r.x,r.y,r.z,r.w),this.#A(ds(this.#C,this.#S,e.position)),!0}#A(e){if(A.copy(this.#s,lr),A.copy(this.#i,lr),this.#h&&this.#a){let r=this.#a(this.#R,this.#h,e);A.multiply(this.#s,this.#s,r),A.multiply(this.#i,this.#i,r)}A.multiply(this.#i,this.#i,this.#p)}resetToInitial(){M.set(this.#e,0,0,0),this.#t=1,z.identity(this.#n),this.reanchor()}reanchor(){this.#l=this.#c}anchor(e){if(!this.#l||!e)return!1;this.#l=!1;let r=e.orientation;return z.set(this.#S,r.x,r.y,r.z,r.w),M.transformQuat(this.#x,ps,this.#S),z.setAxisAngle(this.#S,hs,Math.atan2(-this.#x[0],-this.#x[2])),ds(this.#C,this.#S,e.position),A.multiply(this.#C,lr,this.#C),this.#O(this.#C),!0}#O(e){A.copy(this.#s,e),this.#o?(Fl(this.#i,this.#o),A.multiply(this.#i,e,this.#i)):A.copy(this.#i,e)}reset(){this.#f="none"}isHeld(e){return this.#f==="dual"||this.#f===e}update(e,r,n,i,s=!0,o=null){for(let d of n)this.#D(d,i,o);let a=e.gripTransform?.position,l=r.gripTransform?.position,h=s&&e.active&&e.gripping&&!!a,c=s&&r.active&&r.gripping&&!!l,p=h&&e.grabRestart||c&&r.grabRestart;h&&c?this.#F(a,l,p):h?this.#E("left",a,p):c?this.#E("right",l,p):this.reset()}buildModelMatrix(){return this.#k(this.#g,this.#i)}buildRoomMatrix(){return this.#k(this.#d,this.#s)}#k(e,r){return M.transformMat4(this.#x,this.#r,this.#i),M.set(this.#w,this.#t,this.#t,-this.#t),V1(e,this.#e,this.#n,this.#w,this.#x,r,this.#C,this.#P)}#E(e,r,n){if(n||this.#f!==e){this.#f=e,M.set(this.#m,r.x,r.y,r.z);return}M.set(this.#x,r.x-this.#m[0],r.y-this.#m[1],r.z-this.#m[2]),M.set(this.#m,r.x,r.y,r.z),!(M.squaredLength(this.#x)>.01)&&M.add(this.#e,this.#e,this.#x)}#F(e,r,n){M.set(this.#x,(e.x+r.x)*.5,(e.y+r.y)*.5,(e.z+r.z)*.5);let i=Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z),s=i||1,o=(r.x-e.x)/s,a=(r.z-e.z)/s,l=this.#y;if(n||this.#f!=="dual"){this.#f="dual",M.copy(l.mid,this.#x),l.dist=i,l.axX=o,l.axZ=a,this.#b="undecided",this.#v=0,this.#_=0;return}let h=0;l.dist>.03&&i>.03&&(h=Math.abs(Math.log(i/l.dist)));let c=l.axX,p=l.axZ;l.axX=o,l.axZ=a;let d=U1(Math.min(Math.hypot(c,p),Math.hypot(o,a)),.08,.33),u=d>0?X1(Math.atan2(a,o)-Math.atan2(p,c))*d:0;if(this.#b==="undecided"){this.#M||(this.#v+=h),this.#_+=Math.abs(u);let m=D1;(this.#v>=m||this.#_>=m)&&(this.#b=this.#v>=this.#_?"scale":"rotate")}if(this.#b==="scale"&&!this.#M&&l.dist>.03&&i>.03){let m=this.#t;this.#t=Nl(m*(i/l.dist),.01,100);let f=this.#t-m;M.transformMat4(this.#w,this.#r,this.#i),this.#e[0]-=this.#w[0]*f,this.#e[1]-=this.#w[1]*f,this.#e[2]+=this.#w[2]*f}this.#b==="rotate"&&Math.abs(u)>5e-4&&(z.setAxisAngle(this.#S,hs,u),z.multiply(this.#n,this.#S,this.#n)),M.sub(this.#P,this.#x,l.mid),M.add(this.#e,this.#e,this.#P),M.copy(l.mid,this.#x),l.dist=i}#D(e,r,n){let i=e.gamepad;if(!i?.axes||i.axes.length<2)return;let s=i.axes.length>=4?2:0;this.#G(i.axes[s],-i.axes[s+1],r,n);let o=i.buttons?.[3]?.pressed??!1;e.handedness==="left"?(o&&!this.#T&&this.resetToInitial(),this.#T=o):(o&&!this.#L&&this.resetToInitial(),this.#L=o)}#G(e,r,n,i){if(Math.hypot(e,r)<=z1)return;if(Math.abs(r)<=Math.abs(e)){z.setAxisAngle(this.#S,hs,-Math.sign(e)*G1*n),z.multiply(this.#n,this.#S,this.#n);return}if(!i)return;let s=i.orientation;z.set(this.#S,s.x,s.y,s.z,s.w),M.transformQuat(this.#x,ps,this.#S),this.#x[1]=0;let o=M.length(this.#x);o>1e-6?M.scale(this.#x,this.#x,1/o):M.copy(this.#x,ps),M.scaleAndAdd(this.#e,this.#e,this.#x,-r*B1*n)}};var W1=M.fromValues(1,0,0),sn=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z),Dl=t=>({x:t[0],y:t[1],z:t[2]}),zl=t=>({x:t[0],y:t[1],z:t[2],w:t[3]}),fs=class{on=!1;#e=-1;update(e){this.#e<0?this.#e=e:this.#e=e>this.#e?e:(this.#e+e)*.5,this.on=this.#e<(this.on?.018:.015)}reset(){this.on=!1,this.#e=-1}},gs=class t{static#e=30;static#n=300;static#t=.02;#r=!1;#i=0;#s=null;tapped=!1;update(e,r){if(this.tapped=!1,e&&!this.#r)this.#i=performance.now(),this.#s=r?{x:r.x,y:r.y,z:r.z}:null;else if(!e&&this.#r){let n=performance.now()-this.#i,i=this.#s&&r?sn(r,this.#s):0;n>=t.#e&&n<=t.#n&&i<t.#t&&(this.tapped=!0)}this.#r=e}reset(){this.#r=!1,this.tapped=!1,this.#s=null}},on=class t{static#e=30;static#n=300;#t=!1;#r=0;tapped=!1;update(e){if(this.tapped=!1,e&&!this.#t)this.#r=performance.now(),this.#t=!0;else if(!e&&this.#t){let r=performance.now()-this.#r;r>=t.#e&&r<=t.#n&&(this.tapped=!0),this.#t=!1}}reset(){this.#t=!1,this.tapped=!1}},ms=class{#e=[!1,!1];update(e){if(!e||e.length<=6)return 0;let r=e[5]?.pressed??!1,n=e[6]?.pressed??!1,i=r&&!this.#e[0]?-1:n&&!this.#e[1]?1:0;return this.#e[0]=r,this.#e[1]=n,i}reset(){this.#e[0]=this.#e[1]=!1}};function Bl(){return{active:!1,gripping:!1,grabRestart:!1,triggerPressed:!1,menuPressed:!1,microSwipe:0,isTransientPointer:!1,rayTransform:null,gripTransform:null,indexTip:null,thumbTip:null,isHandProfile:!1}}var Tt=class{#e=z.setAxisAngle(z.create(),W1,-.8);left=Bl();right=Bl();stickSrcs=[];#n=null;#t=null;#r;#i=M.create();#s=z.create();#o;#c=new on;#l=new on;constructor({directGrab:e=!1}={}){this.#o=e;let r=n=>({side:n,pinch:new fs,tap:new gs,swipe:new ms,smooth:M.create(),smoothActive:!1,rayPos:M.create(),rayOri:z.create(),rayActive:!1});this.#r=new Map([[this.left,r("left")],[this.right,r("right")]])}#a(e){e.active=e.gripping=e.isHandProfile=e.grabRestart=e.triggerPressed=e.menuPressed=e.isTransientPointer=!1,e.microSwipe=0,e.rayTransform=e.gripTransform=e.indexTip=e.thumbTip=null}read(e,r,n,i){this.#a(this.left),this.#a(this.right),this.stickSrcs.length=0;let s=null,o=null;for(let a of n||[]){if(a.targetRayMode==="transient-pointer"){let h=e.getPose(a.targetRaySpace,r);if(!h)continue;let p=((a.gripSpace?e.getPose(a.gripSpace,r):null)??h).transform,d=this.#p(a,p.position,s,o);this.#h(d,h.transform,p,a,i),d===this.left?s=a:o=a;continue}a.gripSpace&&!a.hand&&a.gamepad?.axes?.length>=2&&!a.profiles?.some(h=>h.includes("hand"))&&this.stickSrcs.push(a);let l=a.handedness==="left"?this.left:a.handedness==="right"?this.right:null;!l||l.active||(a.hand?this.#u(l,a,e,r,i):a.gripSpace&&this.#g(l,a,e,r,i))}this.#n=s,this.#t=o,(s||o)&&(this.stickSrcs.length=0,s||(this.left.gripping=!1),o||(this.right.gripping=!1)),i.uiActive?(this.#c.reset(),this.#l.reset()):(this.#c.update(!!s),this.#l.update(!!o)),this.#c.tapped&&(this.left.menuPressed=!0),this.#l.tapped&&(this.right.menuPressed=!0);for(let[a,l]of this.#r)a.indexTip||(l.pinch.reset(),l.tap.reset(),l.swipe.reset(),l.smoothActive=!1,l.rayActive=!1)}#p(e,r,n,i){if(e.handedness==="left")return this.left;if(e.handedness==="right")return this.right;if(n&&!i)return this.right;if(i&&!n)return this.left;let s=this.left.gripTransform?.position,o=this.right.gripTransform?.position,a=s?sn(r,s):1/0,l=o?sn(r,o):1/0;return a<=l?this.left:this.right}#h(e,r,n,i,{isHeld:s,hitTest:o,uiActive:a}){e.rayTransform=r,e.gripTransform=n,e.active=e.triggerPressed=e.isTransientPointer=!0;let{side:l}=this.#r.get(e),h=l==="left"?this.#n:this.#t,c=h!=null&&h!==i,p=h===i;!c&&s(l)?e.gripping=!0:a||(this.#o&&p||!this.#o&&o&&o(r)||s(l==="left"?"right":"left"))&&(e.gripping=!0,c&&(e.grabRestart=!0))}#u(e,r,n,i,{isHeld:s,uiActive:o,viewerPose:a}){let l=r.hand.get("wrist");if(!l)return;let h=n.getJointPose?.(l,i);if(!h)return;e.gripTransform=h.transform;let c=this.#d(r.hand,"index-finger-tip",n,i),p=this.#d(r.hand,"thumb-tip",n,i),d=this.#d(r.hand,"index-finger-phalanx-proximal",n,i);c&&(e.indexTip=c.transform.position),p&&(e.thumbTip=p.transform.position);let u=this.#r.get(e);if(d){let f=h.transform.orientation;z.set(this.#s,f.x,f.y,f.z,f.w),z.multiply(this.#s,this.#s,this.#e);let g=d.transform.position;M.set(this.#i,g.x,g.y,g.z),u.rayActive?(M.lerp(u.rayPos,u.rayPos,this.#i,.5),z.slerp(u.rayOri,u.rayOri,this.#s,.5)):(M.copy(u.rayPos,this.#i),z.copy(u.rayOri,this.#s),u.rayActive=!0),e.rayTransform={position:Dl(u.rayPos),orientation:zl(u.rayOri)}}else e.rayTransform=c?.transform??null,u.rayActive=!1;if(c&&p)u.pinch.update(sn(c.transform.position,p.transform.position)),e.gripping=e.triggerPressed=u.pinch.on;else{u.pinch.reset();let f=r.gamepad?.buttons?.[0];e.gripping=f?f.pressed||f.value>.5:!1,e.triggerPressed=e.gripping}o?(u.tap.reset(),s(u.side)||(e.gripping=!1)):(u.tap.update(u.pinch.on,h.transform.position),u.tap.tapped&&(e.menuPressed=!0)),e.gripping&&!s(u.side)&&!this.#m(h.transform.position,a)&&(e.gripping=!1),e.active=!0,e.microSwipe=u.swipe.update(r.gamepad?.buttons);let m=h.transform.position;M.set(this.#i,m.x,m.y,m.z),u.smoothActive||(M.copy(u.smooth,this.#i),u.smoothActive=!0),M.lerp(u.smooth,u.smooth,this.#i,.4),e.gripTransform={position:Dl(u.smooth),orientation:h.transform.orientation}}#g(e,r,n,i,{isHeld:s,uiActive:o,viewerPose:a}){let l=n.getPose(r.gripSpace,i);l&&(e.gripTransform=l.transform);let h=n.getPose(r.targetRaySpace,i);if(h&&(e.rayTransform=h.transform),!e.gripTransform&&!e.rayTransform)return;if(e.isHandProfile=r.profiles?.some(d=>d.includes("hand"))??!1,r.targetRayMode==="tracked-pointer"&&r.gamepad?.buttons?.[0]){let d=r.gamepad.buttons[0],u=d.pressed||d.value>.5;e.gripping=e.isHandProfile?u:r.gamepad?.buttons?.[1]?.pressed??!1}else e.gripping=r.gamepad?.buttons?.[1]?.pressed??!1;e.triggerPressed=r.gamepad?.buttons?.[0]?.pressed??!1;let c=r.gamepad?.buttons;e.menuPressed=!!(c?.[4]?.pressed||c?.[5]?.pressed||c?.[12]?.pressed);let{side:p}=this.#r.get(e);e.isHandProfile&&e.gripping&&!s(p)&&(o||!this.#m(e.gripTransform?.position,a))&&(e.gripping=!1),e.gripping&&!e.gripTransform&&(e.gripping=!1),e.active=!0,e.isHandProfile&&e.rayTransform&&(e.rayTransform=this.#f(e.rayTransform.orientation,e.rayTransform.position))}#d(e,r,n,i){let s=e.get(r);return s?n.getJointPose?.(s,i)??null:null}#f(e,r){return z.set(this.#s,e.x,e.y,e.z,e.w),z.multiply(this.#s,this.#s,this.#e),{position:r,orientation:zl(this.#s)}}#m(e,r){if(!r||!e)return!0;let n=r.position,i=r.orientation;M.set(this.#i,e.x-n.x,e.y-n.y,e.z-n.z),z.set(this.#s,i.x,i.y,i.z,i.w),z.invert(this.#s,this.#s),M.transformQuat(this.#i,this.#i,this.#s);let s=Math.hypot(this.#i[0],this.#i[2]);return s<.05||this.#i[1]>-1.19*s}};function q1(t){return t?t.min&&t.max?{minX:t.min[0],minY:t.min[1],minZ:t.min[2],maxX:t.max[0],maxY:t.max[1],maxZ:t.max[2]}:t:null}var an=class{xrFeatures=["hand-tracking"];#e=null;#n=null;#t=null;#r=null;#i=null;#s=null;#o=null;#c={locked:!1,scaleLocked:!0};#l=!0;#a=!1;#p=!1;#h=!1;constructor(e=null,{directGrab:r=!1,spawnOf:n=null,locked:i=!1,scaleLocked:s=!0}={}){this.#c={locked:!!i,scaleLocked:!!s},e&&this.#g(e,{directGrab:r,spawnOf:n})}onSource(e,{viewpoint:r=null,initialTransform:n}={}){this.#i=e,this.#s=r,this.#o=n!==void 0?n:e?.initialTransform??null,this.#d(e),this.#r?.setSceneTransform(this.#o,r,e?.origin),this.#l=!0,this.#f()}onReady({source:e,viewpoint:r}){this.#i=e,this.#s=r,this.#o=e?.initialTransform??null,this.#r&&(this.#r.setSceneTransform(this.#o,r,e?.origin),e?.resetPositionOnStart!==!1&&this.resetToInitial(),this.invalidateBBox())}onXRStart(e){let{xr:r,player:n,source:i,viewpoint:s,spawnOf:o}=e;this.#i=i??this.#i,this.#s=s??this.#s,this.#g(n,{directGrab:r?.headset==="visionos",spawnOf:o}),this.#d(this.#i);let a=this.#o??this.#i?.initialTransform??null;this.setInitialTransform(a,this.#s,this.#i?.origin),e.manipulator=this}onXRInput(e){if(!this.#r)return;let r=this.update(e.dt,e.frame,e.space,e.sources,!!e.uiActive,!!e.uiDragging);e.placement=r,e.roomMatrix=this.roomMatrix,e.scale=this.scale,e.hands={left:this.leftHand,right:this.rightHand},e.manipulator=this}onXRReset(){this.reanchor()}onXREnd(){this.reset(),this.#n=null,this.#t=null,this.#r=null,this.#e=null,this.#a=!1}dispose(){this.onXREnd()}setOverlay(e){this.#n=e,this.#l=!0}get#u(){return this.#n?this.#n.hasBBox:this.#a}reset(){this.#r?.reset(),this.#p=this.#h=!1}invalidateBBox(){this.#l=!0}setInitialTransform(e,r=null,n=null){this.#o=e??null,this.#r?.setSceneTransform(e,r,n),this.#l=!0,this.#f()}reanchor(){this.#r?.reanchor()}get scene(){return this.#n?.scene??null}get scale(){return this.#r?.scale??1}get modelMatrix(){return this.#r?this.#r.buildModelMatrix():null}get roomMatrix(){return this.#r?this.#r.buildRoomMatrix():null}get leftHand(){return this.#t?.left??null}get rightHand(){return this.#t?.right??null}get locked(){return this.#c.locked}set locked(e){this.#c.locked=!!e,this.#c.locked&&this.#r?.reset()}get scaleLocked(){return this.#r?this.#r.scaleLocked:this.#c.scaleLocked}set scaleLocked(e){this.#c.scaleLocked=!!e,this.#r&&(this.#r.scaleLocked=this.#c.scaleLocked)}resetToInitial(){this.#r?.resetToInitial(),this.#r?.reset()}update(e,r,n,i,s,o=!1){let a=r.getViewerPose(n);this.#r.anchor(a?.transform??null)&&(this.#l=!0),this.#t.read(r,n,i,{isHeld:c=>this.#r.isHeld(c),hitTest:c=>this.#n?.hitTest(c)??!1,uiActive:s,viewerPose:a?.transform??null}),this.#r.spawn(a?.transform??null)&&(this.#l=!0),(this.#l||!this.#u)&&this.#m();let l=this.#t.left,h=this.#t.right;if(l.held=h.held=!1,!this.#c.locked){this.#r.update(l,h,this.#t.stickSrcs,e,this.#u&&!o,a?.transform??null);let c=this.#r.isHeld("left"),p=this.#r.isHeld("right");l.held=c&&this.#p,h.held=p&&this.#h,this.#p=c,this.#h=p}return this.#f(),this.#r.buildModelMatrix()}#g(e,{directGrab:r=!1,spawnOf:n=null}={}){this.#e=e,this.#t=new Tt({directGrab:r}),this.#r=new nn(n),this.#r.scaleLocked=this.#c.scaleLocked,this.#l=!0,this.#a=!1,this.#p=this.#h=!1}#d(e){this.#c={locked:e?.locked??this.#c.locked,scaleLocked:e?.scaleLocked??this.#c.scaleLocked},this.#r&&(this.#r.scaleLocked=this.#c.scaleLocked,this.#c.locked&&this.#r.reset())}#f(){this.#r&&this.#u&&this.#n?.applyTransform(this.#r.position,this.#r.scale)}#m(){let e=q1(this.#e?.bounds?.());if(!e)return;this.#n?this.#n.rebuildBBox(e,this.#r.sceneTransform):this.#a=!0;let r=this.#e?.pivot?.(),[n,i,s]=r?.length>=3?r:[(e.minX+e.maxX)*.5,(e.minY+e.maxY)*.5,(e.minZ+e.maxZ)*.5];this.#r.setCenter(n,i,s),this.#l=!1}};import{signal as k}from"@preact/signals-core";import{Container as X,Fullscreen as a0,Image as l0,Svg as K,Text as ne}from"@react-three/uikit";import{forwardHtmlEvents as H1}from"@pmndrs/pointer-events";import{createRoot as Y1}from"@react-three/fiber";var ln=class{#e;#n;#t;#r;#i;#s;#o=null;#c=null;#l;#a;#p=null;#h=null;#u=null;#g=!1;#d=!1;#f=!1;#m=!1;#y=!1;#b=!1;constructor(e,{pixelWidth:r,pixelHeight:n,cursorFactory:i,react:s=!1}){this.#i=e,this.#s=i,this.#g=s,this.#e=r*2,this.#n=n*2,this.#t=document.createElement("canvas"),this.#t.width=this.#e,this.#t.height=this.#n,this.#r=new e.WebGLRenderer({canvas:this.#t,alpha:!0,antialias:!0,premultipliedAlpha:!1}),this.#r.setClearColor(0,0),this.#r.setSize(this.#e,this.#n,!1),this.#l=new e.Scene,this.#a=new e.OrthographicCamera(0,r,n,0,.1,10),this.#a.position.z=5}get canvas(){return this.#t}get scene(){return this.#l}get pixelWidth(){return this.#e/2}get pixelHeight(){return this.#n/2}get internalWidth(){return this.#e}get internalHeight(){return this.#n}get pointer(){return this.#o}get ptrPressed(){return this.#f}get reactPending(){return this.#g}set linear(e){this.#d=e,this.#r.outputColorSpace=e?this.#i.LinearSRGBColorSpace:this.#i.SRGBColorSpace}async mountReact(e,r=null){if(this.#b)return;let n=Y1(this.#t);if(this.#p=n,await n.configure({frameloop:"never",orthographic:!0,size:{width:this.#e/2,height:this.#n/2},dpr:2,gl:this.#r,linear:this.#d,events:()=>({enabled:!1,priority:0,handlers:{}}),onCreated:()=>r?.()}),this.#b){n.unmount();return}if(this.#h=n.render(e),r){let i=this.#h.getState(),s=i.invalidate;i.set({invalidate:(o=1)=>(r(),s(o))})}this.#l=this.#h.getState().scene,this.#u=H1(this.#t,()=>this.#h.getState().camera,this.#l,{batchEvents:!1}),this.#g=!1}patchCanvasForXR(){let e=this.pixelWidth,r=this.pixelHeight;this.#t.getBoundingClientRect=()=>({x:0,y:0,left:0,top:0,right:e,bottom:r,width:e,height:r,toJSON(){}});let n=new Set;this.#t.setPointerCapture=i=>n.add(i),this.#t.releasePointerCapture=i=>n.delete(i),this.#t.hasPointerCapture=i=>n.has(i)}setPointer(e,r,n,i=!1){if(!this.#o){if(!this.#l)return;this.#o={x:e,y:r,pressed:n};let l=this.#s(this.#i);l.position.z=.06,this.#l.add(l),this.#c={mesh:l,sx:e,sy:this.pixelHeight-r}}let s=this.#o;s.x=e,s.y=r,s.pressed=n;let o=this.#c,a=this.pixelHeight-r;o.sx=e,o.sy=a,o.mesh.visible=!0,this.#h?o.mesh.position.set(o.sx-this.pixelWidth/2,o.sy-this.pixelHeight/2,.06):o.mesh.position.set(o.sx,o.sy,.06),o.mesh.material.opacity=n?1:.7,i&&this.#v(e,r,n)}clearPointer(e=!1){e&&this.#o&&(this.#m?this.#y=!0:this.#_()),this.#o=null,this.#c&&(this.#c.mesh.visible=!1)}renderScene(){this.#g||(this.#u?.update(),this.#h?this.#h.getState().advance(performance.now(),!0):this.#r&&this.#r.render(this.#l,this.#a))}clampAlpha(e){let r=this.#r.getContext();r.colorMask(!1,!1,!1,!0),r.clearColor(0,0,0,e),r.clear(r.COLOR_BUFFER_BIT),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0)}initFlat(){let e=!1,r=n=>{let i=this.#t.getBoundingClientRect();return{x:(n.clientX-i.left)/i.width*this.pixelWidth,y:(n.clientY-i.top)/i.height*this.pixelHeight}};this.#t.addEventListener("pointerdown",n=>{e=!0,this.#t.setPointerCapture(n.pointerId);let i=r(n);this.setPointer(i.x,i.y,!0)}),this.#t.addEventListener("pointermove",n=>{let i=r(n);this.setPointer(i.x,i.y,e)}),this.#t.addEventListener("pointerup",n=>{e=!1;let i=r(n);this.setPointer(i.x,i.y,!1)}),this.#t.addEventListener("pointerleave",()=>{e=!1,this.clearPointer()})}renderFlat(){this.renderScene()}dispose(){if(this.#b=!0,this.#u?.destroy(),this.#u=null,this.#p&&(this.#p.unmount(),this.#p=null,this.#h=null),this.#r){let e=this.#r.getContext();this.#r.dispose(),e?.isContextLost?.()||this.#r.forceContextLoss(),this.#r.forceContextLoss=()=>{},this.#r=null}}#v(e,r,n){let i=this.#f;this.#f=n;let s={clientX:e,clientY:r,pointerId:1,pointerType:"mouse",isPrimary:!0};this.#m=!0,n&&!i&&this.#t.dispatchEvent(new PointerEvent("pointerdown",{...s,button:0,buttons:1,bubbles:!0})),this.#t.dispatchEvent(new PointerEvent("pointermove",{...s,buttons:n?1:0,bubbles:!0})),!n&&i&&this.#t.dispatchEvent(new PointerEvent("pointerup",{...s,button:0,buttons:0,bubbles:!0})),this.#m=!1,this.#y&&(this.#y=!1,this.#_())}#_(){let e={pointerId:1,pointerType:"mouse",isPrimary:!0};this.#f&&this.#t.dispatchEvent(new PointerEvent("pointerup",{...e,button:0,buttons:0,bubbles:!0})),this.#t.dispatchEvent(new PointerEvent("pointerleave",{...e,bubbles:!1})),this.#f=!1}};var $1=`attribute vec2 a_pos;
varying vec2 v_uv;
uniform mat4 u_mvp;
void main() {
    v_uv = a_pos + 0.5;
    gl_Position = u_mvp * vec4(a_pos, 0.0, 1.0);
}`,j1=`precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform float u_alpha;
void main() {
    vec4 c = texture2D(u_tex, v_uv);
    gl_FragColor = vec4(c.rgb, c.a * u_alpha);
}`,cn=class{#e;#n;#t;#r;#i;#s;#o;constructor(e,r,n){this.#e=e;let i=e.createShader(e.VERTEX_SHADER);e.shaderSource(i,$1),e.compileShader(i);let s=e.createShader(e.FRAGMENT_SHADER);e.shaderSource(s,j1),e.compileShader(s),this.#n=e.createProgram(),e.attachShader(this.#n,i),e.attachShader(this.#n,s),e.linkProgram(this.#n),e.deleteShader(i),e.deleteShader(s),this.#s=e.getUniformLocation(this.#n,"u_mvp"),this.#o=e.getUniformLocation(this.#n,"u_alpha"),e.useProgram(this.#n),e.uniform1i(e.getUniformLocation(this.#n,"u_tex"),0);let o=e.getAttribLocation(this.#n,"a_pos");this.#t=e.createVertexArray(),e.bindVertexArray(this.#t),this.#r=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.#r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-.5,-.5,.5,-.5,-.5,.5,.5,.5]),e.STATIC_DRAW),e.enableVertexAttribArray(o),e.vertexAttribPointer(o,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),this.#i=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.#i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,r,n,0,e.RGBA,e.UNSIGNED_BYTE,null),e.generateMipmap(e.TEXTURE_2D)}upload(e){let r=this.#e;r.bindTexture(r.TEXTURE_2D,this.#i),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D)}renderEye(e,r,n,i,s,o){let a=this.#e;a.viewport(r,n,i,s),a.enable(a.BLEND),a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA),a.useProgram(this.#n),a.uniformMatrix4fv(this.#s,!1,e),a.uniform1f(this.#o,o),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.#i),a.bindVertexArray(this.#t),a.drawArrays(a.TRIANGLE_STRIP,0,4),a.bindVertexArray(null),a.disable(a.BLEND),a.useProgram(null)}dispose(){let e=this.#e;e.deleteProgram(this.#n),e.deleteVertexArray(this.#t),e.deleteBuffer(this.#r),e.deleteTexture(this.#i)}};var Z1=`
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
}`,K1={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}},ys=256,Gl=20,Ul=2,hn=class{#e;#n;#t;#r=new Float32Array(Gl);#i;#s;#o;#c;constructor(e,r,n,i){this.#e=e,this.#o=n,this.#c=i,this.#n=e.createTexture({size:[n,i],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),this.#t=e.createBuffer({size:ys*Ul,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let s=e.createShaderModule({code:Z1});this.#i=e.createRenderPipeline({layout:"auto",vertex:{module:s,entryPoint:"vs"},fragment:{module:s,entryPoint:"fs",targets:[{format:r,blend:K1}]},primitive:{topology:"triangle-strip",cullMode:"none"}});let o=this.#n.createView(),a=e.createSampler({magFilter:"linear",minFilter:"linear"});this.#s=Array.from({length:Ul},(l,h)=>e.createBindGroup({layout:this.#i.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.#t,offset:h*ys,size:Gl*4}},{binding:1,resource:o},{binding:2,resource:a}]}))}upload(e){this.#e.queue.copyExternalImageToTexture({source:e},{texture:this.#n,premultipliedAlpha:!0},[this.#o,this.#c])}renderPass(e,r,n,i,s=0){this.#r.set(r,0),this.#r[16]=i,this.#e.queue.writeBuffer(this.#t,s*ys,this.#r);let o=n.viewport;e.setViewport(o.x,o.y,o.width,o.height,0,1),e.setPipeline(this.#i),e.setBindGroup(0,this.#s[s]),e.draw(4)}dispose(){this.#n.destroy(),this.#t.destroy()}};function Xl(t,e,r){t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,r),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}function Q1(t,e,r,n){if(!t.READ_FRAMEBUFFER)return{upload(a,l,h){h?.(),Xl(t,a,e)},dispose(){}};let i=t.createTexture();t.bindTexture(t.TEXTURE_2D,i),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8??t.RGBA,r,n,0,t.RGBA,t.UNSIGNED_BYTE,null);let s=t.createFramebuffer();t.bindFramebuffer(t.READ_FRAMEBUFFER,s),t.framebufferTexture2D(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null);let o=!1;return{upload(a,l,h){(l||!o)&&(h?.(),Xl(t,i,e),o=!0),t.bindFramebuffer(t.READ_FRAMEBUFFER,s),t.bindTexture(t.TEXTURE_2D,a),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.copyTexSubImage2D(t.TEXTURE_2D,0,0,0,0,0,r,n),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,null)},dispose(){t.deleteFramebuffer(s),t.deleteTexture(i)}}}function J1(t,e,r,n){let i=t.createTexture?.({size:n,format:e,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC|GPUTextureUsage.RENDER_ATTACHMENT})??null,s=!1;return{upload(o,a,l,h){if(!i){l?.(),t.queue.copyExternalImageToTexture({source:r},{texture:o,premultipliedAlpha:!0},n);return}if((a||!s)&&(l?.(),t.queue.copyExternalImageToTexture({source:r},{texture:i,premultipliedAlpha:!0},n),s=!0),h){h().copyTextureToTexture({texture:i},{texture:o},n);return}let c=t.createCommandEncoder({label:"XRQuadCopy"});c.copyTextureToTexture({texture:i},{texture:o},n),t.queue.submit([c.finish()])},dispose(){i?.destroy()}}}var pn=class{#e=null;#n=null;#t=null;#r=null;#i=!1;#s=null;#o=null;#c;#l;#a;#p;#h;#u;#g;#d;#f;#m;#y;#b;#v;constructor(e,{worldWidth:r,worldHeight:n,internalWidth:i,internalHeight:s,canvas:o}){this.#y=r,this.#b=n,this.#f=i,this.#m=s,this.#v=o,this.#c=new e.Matrix4,this.#l=new e.Matrix4,this.#a=new e.Matrix4,this.#p=new e.Vector3,this.#h=new e.Quaternion,this.#u=new e.Vector3(r,n,1),this.#g=new e.Vector3,this.#d=new e.Vector3}get projected(){return!!this.#r}get layer(){return this.#e}get pose(){return this.#s??null}async init(e,r,n,i,s=null){if(this.#i=!1,r)try{return this.#n=r,this.#e=r.createQuadLayer({space:n,viewPixelWidth:this.#f,viewPixelHeight:this.#m,layout:"mono",isStatic:!1,width:this.#y/2,height:this.#b/2,...s&&{colorFormat:s.format,textureUsage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST}}),this.#t=s?J1(s.device,s.format,this.#v,[this.#f,this.#m]):Q1(i,this.#v,this.#f,this.#m),this.stash(),this.#e}catch{this.#t?.dispose(),this.#t=this.#e=this.#n=null}return this.#r=s?new hn(s.device,s.format,this.#f,this.#m):new cn(i,this.#f,this.#m),null}stash(){this.#o=null,this.#e&&(this.#e.transform=new XRRigidTransform({x:0,y:-1e3,z:0},{x:0,y:0,z:0,w:1}))}applyPose(e,r,n,i,s,o,a){let l=new XRRigidTransform({x:e,y:r,z:n},{x:i,y:s,z:o,w:a});this.#s=l,this.#o=l}hitTest(e,r,n=null){if(!this.#s)return null;let i=this.#s.position,s=this.#s.orientation;if(this.#h.set(s.x,s.y,s.z,s.w).invert(),this.#g.copy(e).sub(this.#p.set(i.x,i.y,i.z)).applyQuaternion(this.#h),this.#d.copy(r).applyQuaternion(this.#h),Math.abs(this.#d.z)<1e-6)return null;let o=-this.#g.z/this.#d.z;if(o<0)return null;let a=this.#g.x+this.#d.x*o,l=this.#g.y+this.#d.y*o;return Math.abs(a)>this.#y*.5||Math.abs(l)>this.#b*.5?null:(n?.copy(e).addScaledVector(r,o),{u:a/this.#y+.5,v:.5-l/this.#b,distance:o})}upload(e,{redraw:r=!0,render:n=null,getEncoder:i=null}={}){if(!this.#e)return(r||!this.#i)&&(n?.(),this.#r?.upload(this.#v),this.#i=!0),this.#o=null,!0;this.#o&&(this.#e.transform=this.#o,this.#o=null);let s=null;try{s=this.#n.getSubImage(this.#e,e)?.colorTexture??null}catch{return!1}return s?(this.#t.upload(s,r,n,i),!0):!1}renderEye(e,r,n,i,s,o,a,l){!this.#r||!l||!this.#s||this.#r.renderEye(this.#_(r,r.projectionMatrix),n,i,s,o,a)}renderPass(e,r,n,i,s,o,a){!this.#r||!a||!this.#s||this.#r.renderPass(e,this.#_(r,n),i,o,s)}dispose(){try{this.#e?.destroy?.()}catch{}this.#t?.dispose(),this.#r?.dispose(),this.#t=this.#r=this.#e=this.#n=null,this.#i=!1}#_(e,r){let n=this.#s.position,i=this.#s.orientation;return this.#p.set(n.x,n.y,n.z),this.#h.set(i.x,i.y,i.z,i.w),this.#c.compose(this.#p,this.#h,this.#u),this.#a.fromArray(e.transform.inverse.matrix),this.#l.multiplyMatrices(this.#a,this.#c),this.#a.fromArray(r),this.#l.premultiply(this.#a).elements}};function un(t,e,r){let n=Math.sqrt(t*t+e*e+r*r)||1,i=Math.atan2(t/n,r/n)+Math.PI,s=Math.asin(e/n),o=i/2,a=s/2,l=Math.cos(o),h=Math.sin(o),c=Math.cos(a),p=Math.sin(a);return{qx:l*p,qy:h*c,qz:-h*p,qw:l*c}}function vs(t,e,r,n){let i=e.transform.position,s=e.transform.orientation,o=Math.atan2(2*(s.w*s.y+s.x*s.z),1-2*(s.y*s.y+s.z*s.z)),a=i.x-Math.sin(o)*r,l=i.y+n,h=i.z-Math.cos(o)*r,{qx:c,qy:p,qz:d,qw:u}=un(a-i.x,l-i.y,h-i.z);t.applyPose(a,l,h,c,p,d,u)}var xs=class{#e;#n;#t;#r;#i;#s;#o;constructor(e,r,n){let{qx:i,qy:s,qz:o,qw:a}=un(0,n,-r);this.#e=new e.Vector3(0,n,-r),this.#n=new e.Quaternion(i,s,o,a),this.#t=this.#e.clone(),this.#r=this.#n.clone(),this.#i=new e.Vector3,this.#s=new e.Quaternion,this.#o=new e.Vector3(0,1,0)}reset(){this.#t.copy(this.#e),this.#r.copy(this.#n)}remember(e,{position:r,orientation:n}){let i=this.#c(e).invert();this.#t.set(r.x,r.y,r.z).sub(this.#i).applyQuaternion(i),this.#r.set(n.x,n.y,n.z,n.w).premultiply(i)}place(e){let r=this.#c(e),n=this.#t.clone().applyQuaternion(r).add(this.#i),i=this.#r.clone().premultiply(r);return{x:n.x,y:n.y,z:n.z,qx:i.x,qy:i.y,qz:i.z,qw:i.w}}#c(e){let r=e.transform.position,n=e.transform.orientation,i=Math.atan2(2*(n.x*n.z+n.w*n.y),1-2*(n.x*n.x+n.y*n.y));return this.#i.set(r.x,r.y,r.z),this.#s.setFromAxisAngle(this.#o,i)}},Ce=class{#e;#n;#t=!1;#r=!1;#i;#s=null;#o=null;#c=!1;#l=null;#a=!1;#p=!1;#h=!1;#u=!0;#g="";#d=1;#f=null;#m;#y;#b;alpha=1;onDragTick=null;onDragEnd=null;constructor(e,r){this.#i=new xs(e,r.quadZ??.5,r.quadY??-.5),this.#m=new e.Vector3,this.#y=new e.Vector3,this.#b=new e.Quaternion,this.#e=new ln(e,r),this.#n=new pn(e,{worldWidth:r.worldWidth,worldHeight:r.worldHeight,internalWidth:this.#e.internalWidth,internalHeight:this.#e.internalHeight,canvas:this.#e.canvas})}get canvas(){return this.#e.canvas}get scene(){return this.#e.scene}get pixelWidth(){return this.#e.pixelWidth}get pixelHeight(){return this.#e.pixelHeight}async mountReact(e){let r=await this.#e.mountReact(e,()=>this.markDirty());return this.#u=!0,r}get projected(){return this.#n.projected}get layer(){return this.#n.layer}get pose(){return this.#n.pose}hitTest(e,r,n=null){let i=this.#n.hitTest(e,r,n);return i?{x:i.u*this.pixelWidth,y:i.v*this.pixelHeight,distance:i.distance}:null}get visible(){return this.#t}get placing(){return this.#r}get session(){return this.#s}get interacting(){return this.#t&&(this.#p||this.#c||this.#h||!!this.#o)}get dragging(){return this.#c}set dragging(e){this.#c=e}get panelDragging(){return this.#h}set panelDragging(e){this.#h=e,e||this.onDragEnd?.()}setPointer(e,r,n){let i=this.#f;(!i||n!==i.pressed||Math.abs(e-i.x)>.25||Math.abs(r-i.y)>.25)&&(this.#u=!0),this.#f={x:e,y:r,pressed:n},this.#e.setPointer(e,r,n,!!this.#s)}clearPointer(){this.#f&&(this.#f=null,this.#u=!0),this.#e.clearPointer(!!this.#s)}markDirty(){this.#u=!0}setStateKey(e){e!==this.#g&&(this.#g=e,this.#u=!0)}initFlat(){this.#t=!0,this.#e.initFlat()}renderFlat(){this.#t&&this.#e.renderFlat()}async init(e,r,n,i,s=null){return this.#s=e,this.#u=!0,this.#e.patchCanvasForXR(),this.#e.linear=!!s,this.#n.init(e,r,n,i,s)}show(){this.#r=!0,this.#u=!0}recenter(){this.#i.reset(),this.#t&&this.show()}hide(){this.#e.clearPointer(!!this.#s),this.#c=!1,this.#l=null,this.#o=null,this.#h=!1,this.onDragEnd?.(),this.#t=this.#r=!1,this.#n.stash()}applyPose(e,r,n,i,s,o,a){this.#n.applyPose(e,r,n,i,s,o,a)}updatePosition(e){if(!this.#r||!e)return;this.#r=!1,this.#t=!0;let{x:r,y:n,z:i,qx:s,qy:o,qz:a,qw:l}=this.#i.place(e);this.applyPose(r,n,i,s,o,a,l)}drawContent(e,r=null){if(!this.#t||this.#e.reactPending)return;let n=this.#u||this.alpha!==this.#d,i=()=>{this.#u=!1,this.#d=this.alpha,this.#e.renderScene(),this.alpha<1&&!this.#n.projected&&this.#e.clampAlpha(this.alpha)};this.#n.upload(e,{redraw:n,render:i,getEncoder:r})}renderEye(e,r,n,i,s,o){this.#n.renderEye(e,r,n,i,s,o,this.alpha,this.#t)}renderPass(e,r,n,i,s){this.#n.renderPass(e,r,n,i,s,this.alpha,this.#t)}handleInput(e,r,n,i=null){if(!this.#s)return!1;let s=!1,o=!1,a=null,l=null;for(let[c,p]of[["left",e],["right",r]]){if(p?.menuPressed&&(s=!0),!p?.active||!this.#t||!p.rayTransform||p.held)continue;let d=i?i[c]:this.#v(p);if(d){let u={hand:p,hit:d,side:c,trigger:!!p.triggerPressed};c==="left"?a=u:l=u}}let h=!!(a||l);if(this.#h){if(this.#n.pose&&n?.transform&&this.onDragTick){let c=this.onDragTick(e,r,n,this.#l,this.#n.pose);c?(this.applyPose(c.x,c.y,c.z,c.qx,c.qy,c.qz,c.qw),this.#i.remember(n,this.#n.pose)):(this.#h=!1,this.onDragEnd?.())}}else{let c=null;if(this.#o){let p=this.#o==="left"?a:l,d=this.#o==="left"?e:r,u=!!d?.triggerPressed;c=p||(u?{hand:d,hit:null,side:this.#o,trigger:u}:null),u||(this.#o=null)}if(!c){let p=this.#l;c=p==="left"?a||l:p==="right"?l||a:a||l}if(c){if(this.#l=c.side??this.#l,c.hit){let p=this.#e.ptrPressed;this.setPointer(c.hit.x,c.hit.y,c.trigger),c.trigger&&!p&&!this.#o&&(this.#o=this.#l)}else this.#e.pointer?this.setPointer(this.#e.pointer.x,this.#e.pointer.y,c.trigger):this.clearPointer();c.hand?.isTransientPointer&&(o=!0)}else this.clearPointer(),this.#l=null;this.#p=!!(a||l)}return s&&!this.#a&&(this.#t||this.#r?h||this.hide():this.show()),this.#a=s,o}dispose(){this.#t=!1,this.#s=null,this.#e.dispose(),this.#n.dispose()}#v(e){let r=e.rayTransform.position,n=e.rayTransform.orientation;return this.#m.set(r.x,r.y,r.z),this.#y.set(0,0,-1).applyQuaternion(this.#b.set(n.x,n.y,n.z,n.w)),this.hitTest(this.#m,this.#y)}};import{signal as Pt}from"@preact/signals-core";import{Container as ue,Fullscreen as e0,Svg as Vl,Text as bs}from"@react-three/uikit";import{Fragment as o0,jsx as re,jsxs as Rt}from"react/jsx-runtime";var fn=[1,.75,.5,.25],de=9684710,et=1122603,t0=2636615,Wl={backgroundColor:1849416},cr=680,Ct=320,_s=26,ql=52,Ms=14,hr=26,ws=40,Ss=22,Et=16,Yl=28,Hl=42+Yl+14,r0=(Ct-Ms*2)/fn.length,n0=.02,i0=30,dn=(...t)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${t.map(e=>`<path d="${e}" fill="#93c6e6"/>`).join("")}</svg>`),gn={bounds:dn("M3 3h18v18H3zm2 2v14h14V5zm7 2a2 2 0 1 0 0 4 2 2 0 1 0 0-4zm-3.5 10c0-2 1.6-4 3.5-4s3.5 2 3.5 4z"),rays:dn("M0 11h24v2H0z","M17 6h2v12h-2z","M13.545 8.959 21.041 16.455 22.455 15.041 14.959 7.545z","M14.959 16.455 22.455 8.959 21.041 7.545 13.545 15.041z"),speed:dn("M10 7.5v9l6-4.5z","M11 4.07V2.05c-2.01.2-3.84 1-5.32 2.21L7.1 5.69c1.11-.86 2.44-1.44 3.9-1.62zM5.69 7.1 4.26 5.68C3.05 7.16 2.25 8.99 2.05 11h2.02c.18-1.46.76-2.79 1.62-3.9zM4.07 13H2.05c.2 2.01 1 3.84 2.21 5.32l1.43-1.43c-.86-1.1-1.44-2.43-1.62-3.89zm1.61 6.74C7.16 20.95 9 21.75 11 21.95v-2.02c-1.46-.18-2.79-.76-3.9-1.62l-1.42 1.43zM22 12c0 5.16-3.92 9.42-8.95 9.95v-2.02C16.97 19.41 20 16.05 20 12s-3.03-7.41-6.95-7.93V2.05C18.08 2.58 22 6.84 22 12z"),close:dn("M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z")},s0=[{key:"boundary",label:"SHOW BOUNDARIES",icon:gn.bounds,toggle:"onBoundaryToggle"},{key:"rays",label:"SHOW POINTER RAYS",icon:gn.rays,toggle:"onRaysToggle"}],Ts=t=>t===1?"NORMAL":`${t.toFixed(2)}X`,mn=class{#e;#n=null;#t;#r;#i;#s;#o;#c;#l;onSpeedSelect=null;onBoundaryToggle=null;onRaysToggle=null;onClose=null;constructor(e,r={}){this.#t=s0.filter(n=>r[n.key]),this.#r=_s+ql*this.#t.length+Hl,this.#e=new Ce(e,{pixelWidth:Ct,pixelHeight:this.#r,worldWidth:Ct/cr,worldHeight:this.#r/cr,react:!0,cursorFactory:n=>{let i=new n.Mesh(new n.CircleGeometry(5,32),new n.MeshBasicMaterial({color:de,transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1}));return i.renderOrder=999,i}}),this.#e.alpha=.9,this.#i=new e.Quaternion().setFromAxisAngle(new e.Vector3(0,1,0),e.MathUtils.degToRad(-i0)),this.#s=new e.Quaternion,this.#o=new e.Quaternion,this.#c=new e.Vector3,this.#l=new e.Vector3,this.#a().catch(n=>{})}get quad(){return this.#e}placeBeside(e){let r=e.pose;if(!r)return;let{position:n,orientation:i}=r,s=this.#s.set(i.x,i.y,i.z,i.w),o=this.#o.copy(s).multiply(this.#i),a=this.#c.set(e.pixelWidth/cr/2+n0,(e.pixelHeight-this.#r)/cr/2,0).applyQuaternion(s),l=this.#l.set(Ct/cr/2,0,0).applyQuaternion(o).add(a);this.#e.applyPose(n.x+l.x,n.y+l.y,n.z+l.z,o.x,o.y,o.z,o.w)}update(e){let r=this.#n;r&&(this.#t.forEach((n,i)=>{let s=!!e[n.key];r.switches[i].knobL.value=s?ws-Et-3:3,r.switches[i].trackC.value=s?de:t0,r.switches[i].knobC.value=s?et:de}),r.speedD.value=e.slowMo?"flex":"none",fn.forEach((n,i)=>{let s=n===e.speed;r.speeds[i].onD.value=s?"flex":"none",r.speeds[i].c.value=s?et:de}),this.#e.setStateKey(`${e.speed}|${!!e.slowMo}|${!!e.boundary}|${!!e.rays}`))}dispose(){this.#e.dispose()}async#a(){let e=this.#n={switches:this.#t.map(()=>({knobL:Pt(ws-Et-3),trackC:Pt(de),knobC:Pt(et)})),speedD:Pt("flex"),speeds:fn.map(s=>({onD:Pt(s===1?"flex":"none"),c:Pt(s===1?et:de)}))},r=()=>re(ue,{positionType:"absolute",positionLeft:0,positionTop:0,width:Ct,height:.5,backgroundColor:de,backgroundOpacity:.3,pointerEvents:"none"}),n=({icon:s,children:o})=>Rt(o0,{children:[re(Vl,{src:s,width:20,height:20,pointerEvents:"none"}),re(bs,{fontSize:12,fontWeight:"bold",color:de,flexGrow:1,marginLeft:12,pointerEvents:"none",children:o})]}),i=Rt(e0,{flexDirection:"column",children:[Rt(ue,{flexDirection:"column",backgroundColor:et,children:[re(ue,{height:_s,flexShrink:0,paddingLeft:12,alignItems:"center",backgroundColor:de,backgroundOpacity:.85,children:re(bs,{fontSize:11,fontWeight:"bold",color:et,children:"SETTINGS"})}),this.#t.map((s,o)=>Rt(ue,{height:ql,flexShrink:0,paddingX:Ms,flexDirection:"row",alignItems:"center",hover:Wl,onClick:()=>this[s.toggle]?.(),children:[o>0&&re(r,{}),re(n,{icon:s.icon,children:s.label}),re(ue,{width:ws,height:Ss,borderRadius:Ss/2,backgroundColor:e.switches[o].trackC,pointerEvents:"none",children:re(ue,{positionType:"absolute",positionLeft:e.switches[o].knobL,positionTop:(Ss-Et)/2,width:Et,height:Et,borderRadius:Et/2,backgroundColor:e.switches[o].knobC})})]},s.key)),Rt(ue,{height:Hl,flexShrink:0,paddingX:Ms,paddingTop:12,flexDirection:"column",gap:10,display:e.speedD,children:[this.#t.length>0&&re(r,{}),re(ue,{height:20,flexDirection:"row",alignItems:"center",children:re(n,{icon:gn.speed,children:"PLAYBACK SPEED"})}),re(ue,{height:Yl,flexDirection:"row",borderWidth:1,borderColor:de,borderOpacity:.6,children:fn.map((s,o)=>Rt(ue,{width:r0,height:"100%",alignItems:"center",justifyContent:"center",hover:Wl,onClick:()=>this.onSpeedSelect?.(s),children:[re(ue,{positionType:"absolute",positionLeft:0,positionTop:0,width:"100%",height:"100%",backgroundColor:de,backgroundOpacity:.85,display:e.speeds[o].onD,pointerEvents:"none"}),o>0&&re(ue,{positionType:"absolute",positionLeft:0,positionTop:0,width:.5,height:"100%",backgroundColor:de,backgroundOpacity:.3,pointerEvents:"none"}),re(bs,{fontSize:11,fontWeight:"bold",color:e.speeds[o].c,pointerEvents:"none",children:Ts(s)})]},s))})]})]}),re(ue,{positionType:"absolute",positionLeft:Ct-hr-4,positionTop:(_s-hr)/2,width:hr,height:hr,borderRadius:hr/2,backgroundColor:et,backgroundOpacity:.8,borderWidth:1,borderColor:de,borderOpacity:.3,hover:{borderOpacity:.7},alignItems:"center",justifyContent:"center",zIndexOffset:10,onClick:()=>this.onClose?.(),children:re(Vl,{src:gn.close,width:12,height:12,pointerEvents:"none"})})]});await this.#e.mountReact(i)}};import{Fragment as pc,jsx as T,jsxs as ie}from"react/jsx-runtime";var Ps=(t,e,r)=>Math.min(Math.max(t,e),r),c0=t=>t<=0?0:t>=1?1:t,rt=9684710,bn=1122603,h0=661021,p0=2636615,u0=4086636,d0=1849416;function _n(t,e){if(typeof t=="number"&&Number.isFinite(t)){let r=t&16777215;return{num:r,hex:`#${r.toString(16).padStart(6,"0")}`}}if(typeof t=="string"){let r=t.trim().replace(/^#/,"");if(r.length===3&&(r=r[0]+r[0]+r[1]+r[1]+r[2]+r[2]),/^[0-9a-fA-F]{6}$/.test(r))return{num:Number.parseInt(r,16),hex:`#${r.toLowerCase()}`}}return _n(e,0)}function yn(t,e,r){let n=t>>16&255,i=t>>8&255,s=t&255,o=e>>16&255,a=e>>8&255,l=e&255;return Math.round(n+(o-n)*r)<<16|Math.round(i+(a-i)*r)<<8|Math.round(s+(l-s)*r)}function f0({backgroundColor:t=bn,borderColor:e=rt,tint:r=rt}={}){let n=_n(t,bn),i=_n(e,rt),s=_n(r,rt),o=n.num===bn&&s.num===rt,a=(.299*(n.num>>16&255)+.587*(n.num>>8&255)+.114*(n.num&255))/255,l=o?h0:yn(n.num,0,a<.5?.38:.08),h=o?d0:yn(n.num,s.num,.14),c=o?p0:yn(n.num,s.num,.2),p=o?u0:yn(n.num,s.num,.35);return{bg:n.num,bgHex:n.hex,border:i.num,tint:s.num,tintHex:s.hex,pnl:l,pnlHex:`#${l.toString(16).padStart(6,"0")}`,hovBg:{backgroundColor:h},slate:c,preview:p}}var $=680,Cs=248,we=34,Oe=48,ur=we+Oe,uc=Oe,pr=26,g0=Cs+uc,$l=32,oe=88,Ae=60,m0=Cs-Ae,We=($-oe)/7,Le=Math.round($/3),dc=12,ee=34,fe=oe+dc,kt=$-oe-dc*2,y0=ur+50,Ls=kt-ee,qe=24,xn=18,fc=fe+qe,gc=Ls-qe*2,jl={phase:"off",start:0,end:1,gap:0},Lt=48,Zl=t=>{let e=t?Lt:0;return{strip:t,mainY:ur+e,trkY:y0+e,btnY:m0+e,bodyH:Cs+e,panelH:g0+e}},tt=24,wn=$/7,Es="-",Kl=18,Ql=4,Jl=3,ec=.85,tc=20,rc=20,nc=12,ic=.55,x0=t=>Math.min(1,t/wn),vn=(t,e,r)=>Math.max(r,Math.round(t*e)),dr=(t,e)=>e?fc+gc*t:fe+Ls*t,Rs=(t,e)=>c0((t-(e?fc:fe))/(e?gc:Ls)),sc=t=>dr(t,!0)-qe,oc=t=>dr(t,!0)+ee,J=(t,e)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${t}" fill="${e}"/></svg>`),v0=(t,e)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${kt*2}" height="${ee*2}" viewBox="0 0 ${kt} ${ee}"><defs><pattern id="h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.5" height="6" fill="${t}" fill-opacity="0.2"/></pattern></defs><rect width="100%" height="100%" fill="${e}"/><rect width="100%" height="100%" fill="url(#h)"/></svg>`),ac="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z",lc="M8.76 21.6 7.221 20.1177 8.949 18.4235H8.76c-2.106 0-3.8925-.7191-5.3595-2.1573C1.9335 14.8279 1.2 13.0765 1.2 11.0118s.7335-3.81621 2.2005-5.25444C4.8675 4.31912 6.654 3.60001 8.76 3.60001h6.48c2.106 0 3.8925.71911 5.3595 2.15735C22.0665 7.19559 22.8 8.94707 22.8 11.0118s-.7335 3.8161-2.2005 5.2544c-1.467 1.4382-3.2535 2.1573-5.3595 2.1573v-2.1176c1.494 0 2.7675-.5162 3.8205-1.5485 1.053-1.0324 1.5795-2.2809 1.5795-3.7456s-.5265-2.71326-1.5795-3.74562c-1.053-1.03235-2.3265-1.54853-3.8205-1.54853H8.76c-1.494 0-2.7675.51618-3.8205 1.54853C3.8865 8.29854 3.36 9.54707 3.36 11.0118s.5265 2.722 1.5795 3.772c1.053 1.05 2.3265 1.628 3.8205 1.7339h.432l-1.944-1.9059 1.512-1.4824 4.32 4.2353L8.76 21.6Z",b0=(t,e)=>({play:J("M8 5v14l11-7z",t),pause:J("M6 4h4v16H6zm8 0h4v16h-4z",t),spin:J("M12 2a10 10 0 1 1-10 10h3a7 7 0 1 0 7-7z",t),bulb:J("M9 21c0 .5.4 1 1 1h4c.6 0 1-.5 1-1v-1H9zm3-19C8.1 2 5 5.1 5 9c0 2.4 1.2 4.5 3 5.7V17c0 .5.4 1 1 1h6c.6 0 1-.5 1-1v-2.3c1.8-1.3 3-3.4 3-5.7 0-3.9-3.1-7-7-7z",t),mute:J("M7 9v6h4l5 5V4l-5 5H7z",t),vol:J("M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.8-1-3.3-2.5-4v8c1.5-.7 2.5-2.2 2.5-4zM14 3.2v2.1c2.9.9 5 3.5 5 6.7s-2.1 5.8-5 6.7v2.1c4-.9 7-4.5 7-8.8s-3-7.9-7-8.8z",t),loop:J(lc,t),loopOn:J(lc,e),settings:J(ac,t),settingsOn:J(ac,e),reset:J("M12 5V1L7 6l5 5V7c3.3 0 6 2.7 6 6s-2.7 6-6 6-6-2.7-6-6H4c0 4.4 3.6 8 8 8s8-3.6 8-8-3.6-8-8-8z",t),exit:J("M17 7l-1.4 1.4L18.2 11H8v2h10.2l-2.6 2.6L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z",t),grip:J("M15.5 15.4V8.6L18.9 12l-3.4 3.4zM8.5 8.6v6.8L5.1 12l3.4-3.4z",t),close:J("M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z",t),scale:J("M21 11V3h-8l3.29 3.29-10 10L3 13v8h8l-3.29-3.29 10-10z",t),lock:J("M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z",t),unlk:J("M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10z",t),fork:J("M14 4l2.29 2.29-2.88 2.88 1.42 1.42 2.88-2.88L20 10V4h-6zm-4 0H4v6l2.29-2.29 4.71 4.7V20h2v-8.41l-5.29-5.3L10 4z",t),arrL:J("M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20v-2z",t),arrR:J("M12 4l-1.4 1.4L16.2 11H4v2h12.2l-5.6 5.6L12 20l8-8z",t)}),cc=.9,_0=-.55,hc=.866,At=class{_quad;_sig=null;#e;#n=null;#t=jl;#r=null;#i=null;#s;#o;#c;#l;#a=new Array(tt).fill(null);#p=0;onPlayPause=null;onSeek=null;onPresetCycle=null;onExit=null;onClose=null;onSceneNav=null;onSceneSelect=null;onSceneAction=null;onMuteToggle=null;onScaleLockToggle=null;onLockToggle=null;onReset=null;onAbLoopToggle=null;onAbLoopSet=null;onSettingsToggle=null;constructor(e,{strip:r=!1,backgroundColor:n=bn,borderColor:i=rt,tint:s=rt}={}){let o=f0({backgroundColor:n,borderColor:i,tint:s});this.#l=o;let{panelH:a}=Zl(r);this._quad=new Ce(e,{react:!0,pixelWidth:$,pixelHeight:a,worldWidth:1,worldHeight:a/$,quadZ:cc,quadY:_0,cursorFactory:l=>{let h=new l.Mesh(new l.CircleGeometry(5,32),new l.MeshBasicMaterial({color:o.tint,transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1}));return h.renderOrder=999,h}}),this.#e=e,this.#c=Zl(r),this.#s=new e.Vector3,this.#o=new e.Quaternion,this._quad.alpha=.9,this._quad.onDragTick=(l,h,c,p,d)=>this.#h(l,h,c,p,d),this._quad.onDragEnd=()=>{this.#n=null,this._quad.alpha=.9},this.#m().catch(l=>{})}get quad(){return this._quad}render(e){let r=this._sig;if(!this._quad.visible||!r)return;let n=r.loadingD.value==="flex",i=n?20:r.spinFast.value?14:6;if(r.spinD.value==="flex"||n){r.spinR.value-=e*i;let s=performance.now();s-this.#p>=66&&(this.#p=s,this._quad.markDirty())}}_createBaseSignals(){return{loadingD:k("none"),contentD:k("flex"),playD:k("flex"),pauseD:k("none"),spinD:k("none"),spinR:k(0),spinFast:k(!1)}}_updatePlayback(e,{loading:r,playing:n,spinning:i,buffering:s,progress:o}){e.loadingD.value=r?"flex":"none",e.contentD.value=r?"none":"flex",e.playD.value=!i&&!n?"flex":"none",e.pauseD.value=!i&&n?"flex":"none",e.spinD.value=i?"flex":"none",e.spinFast.value=i&&!s,this._quad.dragging||this._setProgress(o)}_seekFromEvent(e){this._seekTo(e.point.x+this._quad.pixelWidth/2)}#h(e,r,n,i,s){let o=this.#e,a=this.#n,l=a?.side??i??"right",h=l==="left"?e:r;if(!h?.triggerPressed)return this.#n=null,null;let c=h.rayTransform?.orientation;if(!c){let x=s.position,b=s.orientation;return{x:x.x,y:x.y,z:x.z,qx:b.x,qy:b.y,qz:b.z,qw:b.w}}let p=this.#s.set(0,0,-1).applyQuaternion(this.#o.set(c.x,c.y,c.z,c.w));if(!a){let x=n.transform.position,b=new o.Vector3(x.x,x.y,x.z),L=s.position,O=new o.Vector3(L.x,L.y,L.z).sub(b);this.#n={side:l,R:O.length()||cc,oQ:new o.Quaternion().setFromUnitVectors(p.clone(),O.normalize()),eye:b};let C=s.orientation;return{x:L.x,y:L.y,z:L.z,qx:C.x,qy:C.y,qz:C.z,qw:C.w}}if(p.applyQuaternion(a.oQ),Math.abs(p.y)>hc){p.y=Math.sign(p.y)*hc;let x=Math.sqrt(p.x*p.x+p.z*p.z)||1e-6,b=Math.sqrt(1-p.y*p.y)/x;p.x*=b,p.z*=b}let d=a.eye,u=a.R,m=d.x+p.x*u,f=d.y+p.y*u,g=d.z+p.z*u,{qx:y,qy:v,qz:_,qw:w}=un(p.x,p.y,p.z);return{x:m,y:f,z:g,qx:y,qy:v,qz:_,qw:w}}update({loading:e=!1,playing:r=!1,spinning:n=!1,buffering:i=!1,progress:s=0,timeText:o="0:00 / 0:00",presetName:a=null,muted:l=!1,locked:h=!1,scaleLocked:c=!0,abLoop:p=jl,speed:d=1,settingsOpen:u=!1,sceneText:m=null,sceneLabel:f=null,bannerText:g=null,scenario:y=null}){let v=this._sig;if(!v)return;p.phase!=="active"&&(this.#i=null),p.phase!=="setB"&&(this.#r=null);let _=this.#i;if(this.#t=_?{...p,start:_.start,end:_.end}:p,this._updatePlayback(v,{loading:e,playing:r,spinning:n,buffering:i,progress:s}),this.#d(v),v.playTextD.value=n?"none":"flex",v.playLbl.value=r?"PAUSE":"PLAY",v.timeT.value=o,a!=null&&(v.presetT.value=a),v.icA.value=l?"none":"flex",v.icB.value=l?"flex":"none",v.muteLbl.value=l?"UNMUTE":"MUTE",v.sclLkLbl.value=c?"UNLOCK SCALE":"LOCK SCALE",v.lockA.value=h?"none":"flex",v.lockB.value=h?"flex":"none",v.lockLbl.value=h?"UNLOCK SCENE":"LOCK SCENE",v.spdTagD.value=d===1?"none":"flex",v.spdTagT.value=Ts(d),v.settingsOnD.value=u?"flex":"none",v.settingsOffD.value=u?"none":"flex",v.settingsTxtC.value=u?this.#l.bg:this.#l.tint,f!=null){let w=String(f);v.sceneSub.value=w.length>$l?`${w.slice(0,$l-2)}...`:w}g!=null&&(v.bannerT.value=g),this.#u(y,m,e?0:s),this._quad.setStateKey(`${e}|${r}|${n}|${i}|${o}|${a}|${l}|${h}|${c}|${d}|${u}|${this.#t.phase}|${this.#t.start.toFixed(3)}|${this.#t.end.toFixed(3)}|${m}|${f}|${g}|${y?.chips?.length??0}|${y?.prompt?.order??""}`)}#u(e,r,n){let i=this._sig,s=e?.chips??[],o=s.filter(u=>!u.isFork);if(o.length){let u=Math.max(1,o.findIndex(m=>m.isActive)+1);i.sceneT.value=`${u}/${o.length}`}else r!=null&&(i.sceneT.value=r);if(!i.slots)return;let a=Math.max(0,s.findIndex(u=>u.isActive)),l=Math.min(s.length,tt),h=l?$/l:wn,c=s.length<=tt?0:Math.min(Math.max(0,a-(tt>>1)),s.length-tt),p=x0(h),d=vn(Kl,p,10);for(let u=0;u<tt;u++){let m=s[c+u]??null,f=i.slots[u],g=!!m&&(m.order!==void 0||m.forkFrom!==void 0);f.d.value=u<l?"flex":"none",f.sepD.value=u>0&&u<l?"flex":"none",f.x.value=u*h,f.w.value=h,f.lbl.value=m?.isFork?Es:m?.label??Es,f.lblD.value=m?.isFork?"none":"flex",f.lblFs.value=vn(tc,p,10),f.icD.value=m?.isFork?"flex":"none",f.icS.value=vn(rc,p,10),f.badge.value=m?.branchNumber?String(m.branchNumber):"",f.badgeD.value=m?.branchNumber?"flex":"none",f.badgeS.value=d,f.badgeFs.value=vn(nc,p,8),f.badgeX.value=(u+1)*h-d-Ql;let y=!m?.isFork&&!!m?.isActive;f.progD.value=y?"flex":"none",f.progW.value=y?h*n:0,f.lblOpa.value=g&&!m?.isActive?ic:1,f.lblFw.value=m?.isActive?"bold":"normal",f.opa.value=g?1:.35,this.#a[u]=m}}#g(){let{phase:e,start:r,end:n,gap:i}=this.#t,s=this.#r==null?null:Ps(this.#r,r+i,1);return{a:e==="off"?null:r,b:e==="active"?n:s}}#d(e){let{phase:r,start:n}=this.#t,i=r!=="off",{b:s}=this.#g(),o=sc(n),a=oc(s??1);e.abOnD.value=i?"flex":"none",e.abOffD.value=i?"none":"flex",e.abTxtC.value=i?this.#l.bg:this.#l.tint,e.abLbl.value=r==="setB"?"A/B LOOP (2/2)":"A/B LOOP",e.abAL.value=o,e.abBL.value=a,e.abBD.value=s==null?"none":"flex",e.abMarkerPE.value=r==="active"?"auto":"none",e.abPreW.value=o-fe,e.abHoverD.value=this.#r==null?"none":"flex",e.abHoverL.value=o+qe,e.abHoverW.value=Math.max(0,a-o-qe)}#f(e){let{a:r,b:n}=this.#g(),i=e+(ee-xn)/2,s=o=>i<o+qe&&o<i+xn;return r!=null&&s(sc(r))||n!=null&&s(oc(n))}_seekTo(e){let{phase:r,start:n,end:i}=this.#t,s=Ps(Rs(e-ee/2,r!=="off"),n,i);this._setProgress(s),this.onSeek?.(s)}_setProgress(e){let r=this._sig;if(!r)return;let{phase:n,start:i,end:s}=this.#t,o=n!=="off",a=dr(Ps(e,i,s),o),l=dr(i,o);r.thumbL.value=a,r.fillL.value=l,r.fillW.value=Math.max(0,a+ee-l),r.thumbIconD.value=this.#f(a)?"none":"flex"}async#m(){let{strip:e,mainY:r,trkY:n,btnY:i,bodyH:s,panelH:o}=this.#c,a=this.#l,l=b0(a.tintHex,a.bgHex),h=v0(a.tintHex,a.pnlHex),c=this._sig={...this._createBaseSignals(),playTextD:k("flex"),playLbl:k("PAUSE"),fillL:k(fe),fillW:k(ee),thumbL:k(fe),thumbS:k(1),thumbIconD:k("flex"),timeT:k("0:00 / 0:00"),sceneT:k("1/5"),sceneSub:k("SCENE"),icA:k("flex"),icB:k("none"),muteLbl:k("MUTE"),sclLkLbl:k("LOCK SCALE"),lockA:k("flex"),lockB:k("none"),lockLbl:k("LOCK SCENE"),abLbl:k("A/B LOOP"),abOnD:k("none"),abOffD:k("flex"),abTxtC:k(a.tint),abAL:k(fe),abBD:k("none"),abBL:k(fe),abMarkerPE:k("none"),abPreW:k(0),abHoverD:k("none"),abHoverL:k(fe),abHoverW:k(0),presetT:k("OFF"),bannerT:k(""),spdTagD:k("none"),spdTagT:k(""),settingsOnD:k("none"),settingsOffD:k("flex"),settingsTxtC:k(a.tint),...e&&{slots:Array.from({length:tt},(S,E)=>({d:k("none"),sepD:k("none"),x:k(E*wn),w:k(wn),lbl:k(Es),lblD:k("flex"),lblFs:k(tc),lblFw:k("normal"),lblOpa:k(ic),icD:k("none"),icS:k(rc),badge:k(""),badgeD:k("none"),badgeS:k(Kl),badgeFs:k(nc),badgeX:k(0),progD:k("none"),progW:k(0),opa:k(.35)}))}},p=({x:S,y:E,w:U,h:Y,z:H=0})=>T(X,{positionType:"absolute",positionLeft:S,positionTop:E,width:U,height:Y,backgroundColor:a.border,backgroundOpacity:.3,zIndexOffset:H,pointerEvents:"none"}),d=({slot:S,index:E})=>ie(pc,{children:[T(X,{positionType:"absolute",positionLeft:S.x,positionTop:0,width:S.w,height:Lt,backgroundColor:a.bg,hover:a.hovBg,display:S.d,onClick:()=>{let U=this.#a[E];U?.forkFrom!==void 0?this.onSceneAction?.(U.forkFrom):U?.order!==void 0&&this.onSceneSelect?.(U.order)}}),ie(X,{positionType:"absolute",positionLeft:S.x,positionTop:0,width:S.w,height:Lt,alignItems:"center",justifyContent:"center",gap:4,pointerEvents:"none",display:S.d,opacity:S.opa,zIndexOffset:2,children:[T(ne,{fontSize:S.lblFs,fontWeight:S.lblFw,color:a.tint,opacity:S.lblOpa,display:S.lblD,children:S.lbl}),T(K,{src:l.fork,width:S.icS,height:S.icS,display:S.icD,transformRotateZ:-90})]}),T(X,{positionType:"absolute",positionLeft:S.badgeX,positionTop:Ql,width:S.badgeS,height:S.badgeS,borderRadius:3,backgroundColor:a.tint,backgroundOpacity:ec,alignItems:"center",justifyContent:"center",display:S.badgeD,zIndexOffset:2,pointerEvents:"none",children:T(ne,{fontSize:S.badgeFs,fontWeight:"bold",color:a.bg,zIndexOffset:3,children:S.badge})}),T(X,{positionType:"absolute",positionLeft:S.x,positionTop:Lt-Jl,width:S.progW,height:Jl,backgroundColor:a.tint,backgroundOpacity:ec,display:S.progD,zIndexOffset:2,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:S.x,positionTop:0,width:.5,height:Lt,backgroundColor:a.border,backgroundOpacity:.3,display:S.sepD,zIndexOffset:3,pointerEvents:"none"})]}),u=({idx:S,left:E=oe+S*We,width:U=We,onClick:Y,active:H=null,children:I})=>ie(X,{positionType:"absolute",positionLeft:E,positionTop:i,width:U,height:Ae,backgroundColor:a.bg,hover:a.hovBg,onClick:Y,children:[H&&T(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:U,height:Ae,backgroundColor:a.tint,display:H,pointerEvents:"none"}),T(X,{width:"100%",height:"100%",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:4,pointerEvents:"none",children:I})]}),m=this._quad,f=S=>S.point.x+m.pixelWidth/2,g=S=>Rs(f(S)-qe/2-ee,!0),y=()=>{c.thumbS.value=1.08},v=()=>{this.#r=null,m.dragging||(c.thumbS.value=1)},_=S=>{if(this.#t.phase==="setB"){this.#r=null,this.onAbLoopSet?.(this.#t.start,g(S));return}S.target.setPointerCapture(S.pointerId),m.dragging=!0,this._seekFromEvent(S)},w=S=>{this.#t.phase==="setB"?this.#r=g(S):m.dragging&&this._seekFromEvent(S)},x=()=>{m.dragging=!1,c.thumbS.value=1},b=S=>E=>{E.target.setPointerCapture(E.pointerId);let{start:U,end:Y}=this.#t,H=f(E)-dr(S==="a"?U:Y,!0);this.#i={marker:S,grab:H,start:U,end:Y}},L=S=>{let E=this.#i;if(!E)return;let U=Rs(f(S)-E.grab,!0),Y=this.#t.gap;E.marker==="a"?E.start=Math.min(U,E.end-Y):E.end=Math.max(U,E.start+Y)},O=()=>{let S=this.#i;S&&(this.#i=null,this.onAbLoopSet?.(S.start,S.end))},C=({label:S,left:E,display:U,onPointerDown:Y})=>T(X,{positionType:"absolute",positionLeft:E,positionTop:n,width:qe,height:ee,backgroundColor:a.bg,borderWidth:1,borderColor:a.border,hover:a.hovBg,alignItems:"center",justifyContent:"center",display:U,pointerEvents:c.abMarkerPE,zIndex:1,zIndexOffset:8,onPointerDown:Y,onPointerMove:L,onPointerUp:O,children:T(ne,{fontSize:13,fontWeight:"bold",color:a.tint,pointerEvents:"none",children:S})}),B=S=>{S.target.setPointerCapture(S.pointerId),m.panelDragging=!0,m.alpha=.3},G=()=>{m.panelDragging=!1},P=ie(a0,{backgroundColor:a.bg,children:[ie(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:$,height:o,display:c.contentD,children:[T(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:$,height:we,backgroundColor:a.tint,backgroundOpacity:.85}),T(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:$,height:we,alignItems:"center",justifyContent:"center",children:T(ne,{fontSize:13,fontWeight:"bold",color:a.bg,children:c.bannerT})}),T(X,{positionType:"absolute",positionLeft:0,positionTop:we,width:Le,height:Oe,backgroundColor:a.bg,hover:a.hovBg,onClick:()=>this.onSceneNav?.(-1)}),T(X,{positionType:"absolute",positionLeft:0,positionTop:we,width:Le,height:Oe,alignItems:"center",justifyContent:"center",pointerEvents:"none",children:T(K,{src:l.arrL,width:28,height:28})}),T(p,{x:Le,y:we,w:.5,h:Oe}),ie(X,{positionType:"absolute",positionLeft:Le,positionTop:we,width:$-Le*2,height:Oe,flexDirection:"column",alignItems:"center",justifyContent:"center",gap:2,overflow:"hidden",children:[T(ne,{fontSize:22,color:a.tint,children:c.sceneT}),T(ne,{fontSize:10,color:a.tint,opacity:.45,children:c.sceneSub})]}),T(p,{x:$-Le,y:we,w:.5,h:Oe}),T(X,{positionType:"absolute",positionLeft:$-Le,positionTop:we,width:Le,height:Oe,backgroundColor:a.bg,hover:a.hovBg,onClick:()=>this.onSceneNav?.(1)}),T(X,{positionType:"absolute",positionLeft:$-Le,positionTop:we,width:Le,height:Oe,alignItems:"center",justifyContent:"center",pointerEvents:"none",children:T(K,{src:l.arrR,width:28,height:28})}),T(p,{x:0,y:ur,w:$,h:.5}),e&&ie(pc,{children:[T(X,{positionType:"absolute",positionLeft:0,positionTop:ur,width:$,height:Lt,children:c.slots.map((S,E)=>T(d,{slot:S,index:E},E))}),T(p,{x:0,y:ur,w:$,h:.5,z:10}),T(p,{x:0,y:r,w:$,h:.5,z:10})]}),T(X,{positionType:"absolute",positionLeft:0,positionTop:r,width:oe,height:i-r,backgroundColor:a.bg,hover:a.hovBg,onClick:()=>this.onPlayPause?.()}),ie(X,{positionType:"absolute",positionLeft:0,positionTop:r,width:oe,height:i-r,flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,pointerEvents:"none",children:[T(K,{display:c.playD,src:l.play,width:20,height:24,marginLeft:2}),T(K,{display:c.pauseD,src:l.pause,width:20,height:24}),T(K,{display:c.spinD,src:l.spin,width:28,height:28,transformRotateZ:c.spinR}),T(ne,{fontSize:13,fontWeight:"bold",color:a.tint,display:c.playTextD,children:c.playLbl})]}),T(p,{x:oe,y:r,w:.5,h:s-r}),ie(X,{positionType:"absolute",positionLeft:oe+16,positionTop:r+14,width:240,height:20,flexDirection:"row",alignItems:"center",gap:10,children:[T(ne,{fontSize:14,color:a.tint,children:c.timeT}),T(X,{height:18,paddingX:6,alignItems:"center",borderWidth:1,borderColor:a.border,borderOpacity:.6,display:c.spdTagD,children:T(ne,{fontSize:10,fontWeight:"bold",color:a.tint,children:c.spdTagT})})]}),T(X,{positionType:"absolute",positionLeft:fe,positionTop:n,width:kt,height:ee,backgroundColor:a.pnl,onPointerEnter:y,onPointerLeave:v,onPointerDown:_,onPointerMove:w,onPointerUp:x}),T(l0,{src:h,positionType:"absolute",positionLeft:fe,positionTop:n,width:kt,height:ee,objectFit:"fill",keepAspectRatio:!1,zIndexOffset:1,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:c.abHoverL,positionTop:n,width:c.abHoverW,height:ee,backgroundColor:a.preview,display:c.abHoverD,zIndex:1,zIndexOffset:2,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:fe,positionTop:n,width:c.abPreW,height:ee,backgroundColor:a.slate,display:c.abOnD,zIndex:1,zIndexOffset:3,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:c.fillL,positionTop:n,width:c.fillW,height:ee,backgroundColor:a.tint,backgroundOpacity:.85,zIndex:1,zIndexOffset:4,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:fe,positionTop:n,width:kt,height:ee,borderWidth:1,borderColor:a.border,borderOpacity:.6,zIndex:1,zIndexOffset:5,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:c.thumbL,positionTop:n,width:ee,height:ee,backgroundColor:a.bg,borderWidth:1,borderColor:a.border,zIndex:1,zIndexOffset:6,transformScaleX:c.thumbS,transformScaleY:c.thumbS,pointerEvents:"none"}),T(X,{positionType:"absolute",positionLeft:c.thumbL,positionTop:n,width:ee,height:ee,alignItems:"center",justifyContent:"center",zIndex:1,zIndexOffset:7,transformScaleX:c.thumbS,transformScaleY:c.thumbS,pointerEvents:"none",children:T(K,{display:c.thumbIconD,src:l.grip,width:xn,height:xn})}),T(C,{label:"A",left:c.abAL,display:c.abOnD,onPointerDown:b("a")}),T(C,{label:"B",left:c.abBL,display:c.abBD,onPointerDown:b("b")}),T(p,{x:0,y:i,w:$,h:.5}),ie(u,{left:0,width:oe,active:c.settingsOnD,onClick:()=>this.onSettingsToggle?.(),children:[T(K,{display:c.settingsOffD,src:l.settings,width:20,height:20}),T(K,{display:c.settingsOnD,src:l.settingsOn,width:20,height:20}),T(ne,{fontSize:10,fontWeight:"bold",color:c.settingsTxtC,children:"SETTINGS"})]}),ie(u,{idx:0,onClick:()=>this.onPresetCycle?.(),children:[T(K,{src:l.bulb,width:20,height:20}),T(ne,{fontSize:10,fontWeight:"bold",color:a.tint,children:c.presetT})]}),T(p,{x:oe+We,y:i,w:.5,h:Ae}),ie(u,{idx:1,onClick:()=>this.onMuteToggle?.(),children:[T(K,{display:c.icA,src:l.mute,width:20,height:20}),T(K,{display:c.icB,src:l.vol,width:20,height:20}),T(ne,{fontSize:10,fontWeight:"bold",color:a.tint,children:c.muteLbl})]}),T(p,{x:oe+We*2,y:i,w:.5,h:Ae}),ie(u,{idx:2,onClick:()=>this.onScaleLockToggle?.(),children:[T(K,{src:l.scale,width:20,height:20}),T(ne,{fontSize:10,fontWeight:"bold",color:a.tint,children:c.sclLkLbl})]}),T(p,{x:oe+We*3,y:i,w:.5,h:Ae}),ie(u,{idx:3,active:c.abOnD,onClick:()=>this.onAbLoopToggle?.(),children:[T(K,{display:c.abOffD,src:l.loop,width:20,height:20}),T(K,{display:c.abOnD,src:l.loopOn,width:20,height:20}),T(ne,{fontSize:10,fontWeight:"bold",color:c.abTxtC,children:c.abLbl})]}),T(p,{x:oe+We*4,y:i,w:.5,h:Ae}),ie(u,{idx:4,onClick:()=>this.onLockToggle?.(),children:[T(K,{display:c.lockA,src:l.unlk,width:20,height:20}),T(K,{display:c.lockB,src:l.lock,width:20,height:20}),T(ne,{fontSize:10,fontWeight:"bold",color:a.tint,children:c.lockLbl})]}),T(p,{x:oe+We*5,y:i,w:.5,h:Ae}),ie(u,{idx:5,onClick:()=>this.onReset?.(),children:[T(K,{src:l.reset,width:20,height:20}),T(ne,{fontSize:10,fontWeight:"bold",color:a.tint,children:"RESET SCENE"})]}),T(p,{x:oe+We*6,y:i,w:.5,h:Ae}),ie(u,{idx:6,onClick:()=>this.onExit?.(),children:[T(K,{src:l.exit,width:20,height:20}),T(ne,{fontSize:10,fontWeight:"bold",color:a.tint,children:"EXIT"})]}),T(p,{x:0,y:s,w:$,h:.5}),T(X,{positionType:"absolute",positionLeft:0,positionTop:s+1,width:$,height:uc-1,backgroundColor:a.bg,hover:a.hovBg,alignItems:"center",justifyContent:"center",onPointerDown:B,onPointerUp:G,children:T(ne,{fontSize:12,color:a.tint,opacity:.45,pointerEvents:"none",children:"DRAG TO MOVE THE MENU"})}),T(X,{positionType:"absolute",positionLeft:$-pr-4,positionTop:(we-pr)/2,width:pr,height:pr,borderRadius:pr/2,backgroundColor:a.bg,backgroundOpacity:.8,borderWidth:1,borderColor:a.border,borderOpacity:.3,hover:{borderOpacity:.7},alignItems:"center",justifyContent:"center",zIndexOffset:10,onClick:()=>this.onClose?.(),children:T(K,{src:l.close,width:12,height:12,pointerEvents:"none"})}),T(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:$,height:.5,backgroundColor:a.border,backgroundOpacity:.3,zIndexOffset:10}),T(X,{positionType:"absolute",positionLeft:0,positionTop:o-.5,width:$,height:.5,backgroundColor:a.border,backgroundOpacity:.3,zIndexOffset:10}),T(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:.5,height:o,backgroundColor:a.border,backgroundOpacity:.3,zIndexOffset:10}),T(X,{positionType:"absolute",positionLeft:$-.5,positionTop:0,width:.5,height:o,backgroundColor:a.border,backgroundOpacity:.3,zIndexOffset:10})]}),T(X,{positionType:"absolute",positionLeft:0,positionTop:0,width:$,height:o,backgroundColor:a.bg,backgroundOpacity:1,display:c.loadingD,alignItems:"center",justifyContent:"center",children:T(K,{src:l.spin,width:64,height:64,transformRotateZ:c.spinR,pointerEvents:"none"})})]});await m.mountReact(P)}};import{computed as mc,signal as Se}from"@preact/signals-core";import{Container as Ie,Fullscreen as w0,Svg as S0,Text as Sn}from"@react-three/uikit";import{Fragment as C0,jsx as te,jsxs as As}from"react/jsx-runtime";var He=9684710,Mn=1122603,gr=4,ae=680,Ye=72,It=56,yc=Ye+It*gr,Ot=24,ks=80,fr=26,M0=3,T0=40,P0=48,xc=.85,E0={backgroundColor:1849416},vc=.8,Os=.9,Is=-.1,R0="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19 6.4L17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z" fill="#93c6e6"/></svg>'),bc=(t,e)=>{let r=String(t).toUpperCase();return r.length>e?`${r.slice(0,e-2)}...`:r},_c="CHOOSE WHAT HAPPENS NEXT",Tn=class{#e;#n=null;#t=new Array(gr).fill(null);onSelect=null;onDismiss=null;constructor(e){this.#e=new Ce(e,{pixelWidth:ae,pixelHeight:yc,worldWidth:vc,worldHeight:vc*yc/ae,quadZ:Os,quadY:Is,react:!0,cursorFactory:r=>{let n=new r.Mesh(new r.CircleGeometry(5,32),new r.MeshBasicMaterial({color:He,transparent:!0,opacity:.8,depthTest:!1,depthWrite:!1}));return n.renderOrder=999,n}}),this.#e.alpha=1,this.#r().catch(r=>{})}get quad(){return this.#e}update({prompt:e,secondsLeft:r,timeoutSec:n}){let i=this.#n;if(!i)return;let s=e?.options??[];i.title.value=bc(e?.title||_c,T0),i.rows.value=Math.min(s.length,gr);let o=s.length>0&&r!==null;i.secondsD.value=o?"flex":"none",i.seconds.value=o?`${r} S`:"",i.progressW.value=o?ae*Math.min(1,Math.max(0,1-r/n)):0,i.closeD.value=e?.isReopened?"flex":"none";for(let a=0;a<gr;a++){let l=s[a],h=i.options[a],c=!!l&&l.order===e?.selected;h.d.value=l?"flex":"none",l&&(h.lbl.value=bc(l.label,P0)),h.fillD.value=c?"flex":"none",h.lblD.value=l&&!c?"flex":"none",h.lblActD.value=c?"flex":"none",this.#t[a]=l?.order??null}this.#e.setStateKey(`${e?.title??""}|${e?.selected??""}|${!!e?.isReopened}|${s.length}|${r??""}`)}dispose(){this.#e.dispose()}async#r(){let e=Se(0),r=this.#n={title:Se(_c),rows:e,seconds:Se(""),secondsD:Se("none"),progressW:Se(0),closeD:Se("none"),options:Array.from({length:gr},()=>({d:Se("none"),fillD:Se("none"),lbl:Se(""),lblD:Se("flex"),lblActD:Se("none")}))},n=mc(()=>Ye+It*e.value),i=mc(()=>n.value-.5),s=({x:l,y:h,w:c,h:p,display:d})=>te(Ie,{positionType:"absolute",positionLeft:l,positionTop:h,width:c,height:p,backgroundColor:He,backgroundOpacity:.3,display:d,zIndexOffset:3,pointerEvents:"none"}),o=({row:l,index:h})=>{let c=Ye+h*It;return As(C0,{children:[te(Ie,{positionType:"absolute",positionLeft:0,positionTop:c,width:ae,height:It,backgroundColor:Mn,hover:E0,display:l.d,onClick:()=>{let p=this.#t[h];p!=null&&this.onSelect?.(p)}}),te(Ie,{positionType:"absolute",positionLeft:0,positionTop:c,width:ae,height:It,backgroundColor:He,backgroundOpacity:xc,display:l.fillD,zIndexOffset:1,pointerEvents:"none"}),As(Ie,{positionType:"absolute",positionLeft:Ot,positionTop:c,width:ae-Ot*2,height:It,alignItems:"center",justifyContent:"center",wordBreak:"keep-all",display:l.d,zIndexOffset:2,pointerEvents:"none",children:[te(Sn,{fontSize:15,fontWeight:"bold",color:He,display:l.lblD,children:l.lbl}),te(Sn,{fontSize:15,fontWeight:"bold",color:Mn,display:l.lblActD,children:l.lbl})]}),h>0&&te(s,{x:0,y:c,w:ae,h:.5,display:l.d})]})},a=As(w0,{backgroundOpacity:0,children:[te(Ie,{positionType:"absolute",positionLeft:0,positionTop:0,width:ae,height:n,backgroundColor:Mn}),te(Ie,{positionType:"absolute",positionLeft:Ot,positionTop:0,width:ae-Ot*2-ks,height:Ye,alignItems:"center",pointerEvents:"none",children:te(Sn,{fontSize:20,fontWeight:"bold",color:He,children:r.title})}),te(Ie,{positionType:"absolute",positionLeft:ae-Ot-ks,positionTop:0,width:ks,height:Ye,alignItems:"center",justifyContent:"flex-end",display:r.secondsD,pointerEvents:"none",children:te(Sn,{fontSize:20,fontWeight:"bold",color:He,children:r.seconds})}),te(Ie,{positionType:"absolute",positionLeft:ae-Ot-fr,positionTop:(Ye-fr)/2,width:fr,height:fr,borderRadius:fr/2,backgroundColor:Mn,backgroundOpacity:.8,borderWidth:1,borderColor:He,borderOpacity:.3,hover:{borderOpacity:.7},alignItems:"center",justifyContent:"center",display:r.closeD,zIndexOffset:10,onClick:()=>this.onDismiss?.(),children:te(S0,{src:R0,width:12,height:12,pointerEvents:"none"})}),te(s,{x:0,y:Ye,w:ae,h:.5}),te(Ie,{positionType:"absolute",positionLeft:0,positionTop:Ye,width:r.progressW,height:M0,backgroundColor:He,backgroundOpacity:xc,display:r.secondsD,zIndexOffset:4,pointerEvents:"none"}),r.options.map((l,h)=>te(o,{row:l,index:h},h)),te(s,{x:0,y:0,w:ae,h:.5}),te(s,{x:0,y:i,w:ae,h:.5}),te(s,{x:0,y:0,w:.5,h:n}),te(s,{x:ae-.5,y:0,w:.5,h:n})]});await this.#e.mountReact(a)}};var Pn=class{#e;#n;#t;#r=null;#i;#s;#o;constructor(e){this.#e=e,this.#n=new e.Scene,this.#t=new e.Group,this.#n.add(this.#t),this.#i=new e.Vector3,this.#s=new e.Vector3,this.#o=new e.Raycaster}get scene(){return this.#n}get anchor(){return this.#t}get bboxMesh(){return this.#r}get hasBBox(){return!!this.#r}rebuildBBox(e,r){let n=this.#e;this.#r&&(this.#t.remove(this.#r),this.#r.geometry.dispose(),this.#r.material.dispose());let i=(e.minX+e.maxX)/2,s=(e.minY+e.maxY)/2,o=(e.minZ+e.maxZ)/2,a=new n.Box3(new n.Vector3(e.minX,e.minY,e.minZ),new n.Vector3(e.maxX,e.maxY,e.maxZ)).applyMatrix4(new n.Matrix4().fromArray(r)),l=a.getSize(new n.Vector3).max(new n.Vector3(.1,.1,.1)),h=a.getCenter(new n.Vector3),c=new n.BoxGeometry(l.x,l.y,l.z);return this.#r=new n.Mesh(c,new n.MeshBasicMaterial({visible:!1,side:n.DoubleSide})),this.#r.position.copy(h),this.#t.add(this.#r),{cx:i,cy:s,cz:o}}applyTransform(e,r){this.#t.position.set(e[0],e[1],e[2]),this.#t.scale.set(r,r,-r),this.#t.quaternion.identity(),this.#t.updateMatrixWorld(!0)}hitTest(e){if(!this.#r)return!1;let r=e.position,n=e.orientation;return this.#i.set(r.x,r.y,r.z),this.#s.set(-2*(n.w*n.y+n.x*n.z),-2*(n.y*n.z-n.w*n.x),2*(n.x*n.x+n.y*n.y)-1),this.#o.set(this.#i,this.#s),this.#o.intersectObject(this.#r,!1).length>0}dispose(){this.#r&&(this.#t.remove(this.#r),this.#r.geometry.dispose(),this.#r.material.dispose(),this.#r=null)}};var En=class t{#e;#n;#t;#r;#i;#s;static#o=1.5;static#c=.04;static#l=.15;static#a=4;static#p=20;static#h=.003;static#u=.001;static#g=.7;constructor(e,r){this.#e=e,this.#n=this.#d(),this.#t=this.#d(),this.#r=this.#f(),this.#i=this.#f(),this.#s=new e.Vector3,r.add(this.#n.group,this.#t.group,this.#r,this.#i)}update(e,r,n,i=!0){this.#m(this.#n,this.#r,i?e:null,n?.[0]),this.#m(this.#t,this.#i,i?r:null,n?.[1])}dispose(){for(let e of[this.#n,this.#t])e.mesh.geometry.dispose(),e.mesh.material.dispose();for(let e of[this.#r,this.#i])e.geometry.dispose(),e.material.dispose()}#d(){let e=this.#e,r=t.#a,n=t.#p,i=t.#o,s=t.#c,o=t.#l,a=t.#h,l=t.#u,h=t.#g,c=n+1,p=r+1,d=c*p,u=new Float32Array(d*3),m=new Float32Array(d*4),f=[];for(let w=0;w<c;w++){let x=w/n,b=-s-x*i,L=a+(l-a)*x,O=Math.min(x/o,1),C=1-x,B=h*O*C;for(let G=0;G<=r;G++){let P=G/r*Math.PI*2,S=w*p+G;u[S*3]=Math.cos(P)*L,u[S*3+1]=Math.sin(P)*L,u[S*3+2]=b,m[S*4]=1,m[S*4+1]=1,m[S*4+2]=1,m[S*4+3]=B}}for(let w=0;w<n;w++)for(let x=0;x<r;x++){let b=w*p+x,L=b+1,O=b+p,C=O+1;f.push(b,O,L,L,O,C)}let g=new e.BufferGeometry;g.setAttribute("position",new e.BufferAttribute(u,3)),g.setAttribute("color",new e.BufferAttribute(m,4)),g.setIndex(f);let y=new e.MeshBasicMaterial({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!1,side:e.DoubleSide}),v=new e.Mesh(g,y);v.frustumCulled=!1,v.renderOrder=998;let _=new e.Group;return _.add(v),_.visible=!1,{mesh:v,group:_}}#f(){let e=this.#e,r=new e.RingGeometry(.004,.008,24),n=new e.MeshBasicMaterial({color:16777215,transparent:!0,opacity:.7,depthWrite:!1,depthTest:!1,side:e.DoubleSide}),i=new e.Mesh(r,n);return i.frustumCulled=!1,i.renderOrder=999,i.visible=!1,i}#m(e,r,n,i){if(!n?.active||!n.rayTransform||n.isTransientPointer){e.group.visible=!1,r.visible=!1;return}let s=n.rayTransform.position,o=n.rayTransform.orientation;e.group.position.set(s.x,s.y,s.z),e.group.quaternion.set(o.x,o.y,o.z,o.w),e.group.visible=!0,e.group.updateMatrixWorld(!0);let a=n.triggerPressed??!1;if(e.mesh.material.color.setRGB(a?.4:1,a?.75:1,1),i){let l=this.#s.set(s.x,s.y,s.z).distanceTo(i),h=t.#c+t.#o;e.mesh.scale.z=Math.min(1,l/h),r.position.copy(i),r.quaternion.set(o.x,o.y,o.z,o.w),r.visible=!0,r.updateMatrixWorld(!0)}else e.mesh.scale.z=1,r.visible=!1}};import{Fullscreen as L0}from"@react-three/uikit";import{jsx as F0}from"react/jsx-runtime";var k0=0,A0=.55,O0=4,I0=3,Fs=.7,Ns=0,Rn=class{#e;constructor(e){this.#e=new Ce(e,{pixelWidth:64,pixelHeight:48,worldWidth:O0,worldHeight:I0,quadZ:Fs,quadY:Ns,react:!0}),this.#e.alpha=A0,this.#e.mountReact(F0(L0,{backgroundColor:k0})).catch(r=>{})}get quad(){return this.#e}dispose(){this.#e.dispose()}};var Ds=(t,e,r)=>Math.min(Math.max(t,e),r),N0=t=>t<=0?0:t>=1?1:t,Cn=(t,e)=>e||!t?t:{...t,rayTransform:null},mr=t=>t?.menuPressed?{...t,menuPressed:!1}:t,Ft=Object.keys(Dt),wc=t=>!Number.isFinite(t)||t<0?"0:00":`${~~(t/60)}:${String(~~t%60).padStart(2,"0")}`,zs=t=>t.toUpperCase(),Sc=t=>Math.max(.1,t*.01),Ln=class{xrFeatures=["hand-tracking"];#e;#n;#t=null;#r=null;#i=null;#s=null;#o=!1;#c=null;#l=!1;#a=null;#p=null;#h=null;#u=null;#g=null;#d=null;#f=null;#m=0;#y=0;#b=0;#v=Ft.indexOf("off");#_=zs("off");#M=1;#T=!0;#L=!0;#x="off";#w=[];#P=0;#S=!0;#C=null;#R=null;#A=null;#O=null;#k=null;#E=null;#F=null;#D=null;#G=null;#W=null;#N=null;#U=null;#I=null;constructor(e,{rays:r=!0}={}){this.#e=e,this.#n=r}get manipulator(){return this.#a}set manipulator(e){this.#a=e}get uiActive(){return this.#X?!0:!this.#S&&!!(this.#t?.quad.interacting||this.#r?.quad.interacting)}get uiDragging(){if(this.#S)return!1;let e=this.#t?.quad;return(e?.dragging||e?.panelDragging)??!1}get quads(){return this.#z}get#q(){return[this.#t?.quad,this.#r?.quad,this.#i?.quad].filter(Boolean)}get#z(){return[this.#t?.quad,this.#r?.quad,this.#s?.quad,this.#i?.quad].filter(Boolean)}set sources(e){this.#w=e??[],this.#P=Math.min(this.#P,Math.max(0,this.#w.length-1))}get sources(){return this.#w}set sceneIndex(e){this.#w.length&&(this.#P=Math.max(0,Math.min(this.#w.length-1,e)),this.#S=!0)}get sceneIndex(){return this.#P}set onSceneChange(e){this.#O=e}get onSceneChange(){return this.#O}set onPresetChange(e){this.#A=e}get onPresetChange(){return this.#A}set boundaryVisible(e){this.#T=e}get boundaryVisible(){return this.#T}set onBoundaryToggle(e){this.#k=e}get onBoundaryToggle(){return this.#k}set raysVisible(e){this.#L=e}get raysVisible(){return this.#L}set scenario(e){let r=!!e?.prompt&&!this.#R?.prompt,n=!e?.prompt&&!!this.#R?.prompt;this.#R=e,r?this.#V():n&&(this.#i?.quad.hide(),this.#s?.quad.hide(),this.#B(!1)),this.#Y()}get scenario(){return this.#R}set bannerText(e){this.#C=e}get bannerText(){return this.#C}set eventLogger(e){this.#E=e}get eventLogger(){return this.#E}syncPreset(e){let r=Ft.indexOf(e);r<0||(this.#v=r,this.#_=zs(e))}onSource(e){this.#p=e,this.#S=!!e}onReady({source:e}){this.#p=e}async onXRStart({app:e,xr:r,player:n,gpu:i,source:s,manipulator:o=null}){this.#h=e,this.#p=s,o&&(this.#a=o),await this.init(n,r.session,r.binding,r.space,r.gl,i)}onXRFrame(e){e.manipulator&&!this.#a&&(this.#a=e.manipulator,this.#I&&this.#a.setOverlay(this.#I)),this.frame(e.dt,e.frame,e.pose,e.player,e.hands);for(let r of this.#z)r.layer&&(r.visible||r.placing)&&e.layers.push(r.layer)}onXRDraw(e){if(e.phase==="eye"&&e.api==="webgpu")this.renderView(e.renderPass,e.view,e.projection,e.sub,e.eye);else if(e.phase==="afterEyes"&&e.api==="webgpu")this.renderViews(e.eyes,e.frame);else if(e.phase==="eye"&&e.api==="webgl"){let{gl:r,framebuffer:n,view:i,viewport:s}=e;this.renderEye(r,n,i,s.x,s.y,s.width,s.height)}}onXRReset(){this.onRefReset()}onXREnd(){this.dispose()}async init(e,r,n,i,s,o=null){this.#u=e,this.#f=o?.device??null;let a=this.#e,l=!!this.#R;this.#t=new At(a,{strip:l}),this.#r=new mn(a,{boundary:!!this.#k,rays:this.#n}),l&&(this.#i=new Tn(a),this.#s=new Rn(a)),this.#F=new a.Vector3,this.#D=new a.Vector3,this.#G=new a.Quaternion,this.#W=[new a.Vector3,new a.Vector3],this.#N=new a.Vector3,this.#$(e,r);let h=this.#n?new Pn(a):null;this.#I=h,h&&(this.#a?.setOverlay(h),this.#U=new En(a,h.scene)),this.#te(e,Ft[this.#v],this.#M),o&&h?this.#d=new mt(a,o.device,o.format):h&&s&&(this.#g=new gt(a),this.#g.init(s));let c=await Promise.all([this.#t.quad.init(r,n,i,s,o),this.#r.quad.init(r,n,i,s,o),this.#s?.quad.init(r,n,i,s,o),this.#i?.quad.init(r,n,i,s,o)]);return this.#R?.prompt&&this.#V(),this.#m=setTimeout(()=>{this.#l=!0,this.#Y()},1e3),c.filter(Boolean)}frame(e,r,n,i,s=null){this.#ne(i);let o=this.#t?.quad,a=s?.left??this.#a?.leftHand,l=s?.right??this.#a?.rightHand;o?.updatePosition(n),this.#r&&this.#j(o,n),this.#i&&this.#Z(n),this.#H(n,a,l),o?.panelDragging&&this.#a?.reset(),this.#z.some(h=>h.visible||h.placing)&&(this.#ie(i),this.#t?.render(e)),this.#se(e);for(let h of this.#z)(!this.#f||h.projected)&&h.drawContent(r)}renderEye(e,r,n,i,s,o,a){for(let l of this.#z)l.renderEye(e,n,i,s,o,a);!this.#g||!this.#I||this.#g.renderEye(this.#I.scene,e,r,n,i,s,o,a,{scissor:!0,clearDepth:!0})}renderView(e,r,n,i,s){for(let o of this.#z)o.renderPass(e,r,n,i,s);!this.#d||!this.#I||this.#d.renderPass(e,r,n,i,this.#I.scene,s)}renderViews(e,r){if(!this.#f)return;let n=null,i=()=>n??=this.#f.createCommandEncoder({label:"XRQuads"});for(let s of this.#z)s.projected||s.drawContent(r,i);n&&this.#f.queue.submit([n.finish()])}onRefReset(){this.#t?.quad.recenter(),this.#s?.quad.visible&&this.#s.quad.show(),this.#i?.quad.visible&&(this.#o=!0,this.#i.quad.show())}dispose(){clearTimeout(this.#m),this.#l=!1,this.#x!=="off"&&this.#ee(this.#u),this.#U?.dispose(),this.#U=null,this.#I?.dispose(),this.#I=null,this.#g?.dispose(),this.#g=null,this.#t?.quad.dispose(),this.#t=null,this.#r?.dispose(),this.#r=null,this.#i?.dispose(),this.#i=null,this.#s?.dispose(),this.#s=null,this.#o=!1,this.#B(!1),this.#c=null,this.#d?.dispose(),this.#d=null,this.#f=null,this.#a?.setOverlay(null),this.#a=null,this.#y=0}get#X(){return!!this.#i?.quad.visible}#V(){this.#o=!0,this.#i?.quad.show(),this.#s?.quad.show(),this.#B(!0)}#B(e){let r=this.#a;r&&(e?(this.#c===null&&(this.#c=r.locked),r.locked=!0):this.#c!==null&&(r.locked=this.#c,this.#c=null))}#Y(){!this.#l||this.#R?.prompt?.isStart||(this.#l=!1,this.#t?.quad.show())}#j(e,r){let n=this.#r.quad;n.visible&&!e?.visible&&n.hide(),n.updatePosition(r),n.visible&&e&&this.#r.placeBeside(e)}#Z(e){let r=this.#i.quad,n=this.#s?.quad;n&&e&&(n.updatePosition(e),n.visible&&vs(n,e,Fs,Ns));let i=r.placing;r.updatePosition(e),i&&this.#o&&e&&(this.#o=!1,vs(r,e,Os,Is))}#H(e,r,n){let i=this.#t?.quad,s=this.#r?.quad,o=this.#i?.quad,a=this.#X,{held:l,left:h,right:c}=this.#K(r,n),p=(m,f)=>l?l===f:m?.quad===f,d=m=>({left:h?.quad===m?h.hit:null,right:c?.quad===m?c.hit:null}),u=(m,f)=>a?mr(Cn(m,!1)):Cn(m,f);i?.handleInput(u(r,p(h,i)),u(n,p(c,i)),e,d(i)),s?.handleInput(mr(u(r,p(h,s))),mr(u(n,p(c,s))),e,d(s)),o?.handleInput(mr(Cn(r,p(h,o))),mr(Cn(n,p(c,o))),e,d(o)),this.#U?.update(r,n,[h?.point??null,c?.point??null],this.#L&&!!(i?.visible||o?.visible))}#K(e,r){let n=this.#X?[this.#i.quad]:this.#q.filter(a=>a.visible);if(!n.length)return{held:null,left:null,right:null};let i=n.find(a=>a.panelDragging||a.dragging)??null,s=i?[i]:n,o={held:i,left:null,right:null};for(let[a,l]of[["left",e],["right",r]]){if(!l?.active||!l.rayTransform||l.held)continue;let h=l.rayTransform.position,c=l.rayTransform.orientation;this.#F.set(h.x,h.y,h.z),this.#D.set(0,0,-1).applyQuaternion(this.#G.set(c.x,c.y,c.z,c.w));let p=a==="left"?0:1,d=null;for(let u of s){let m=u.hitTest(this.#F,this.#D,this.#N);!m||d&&m.distance>=d.hit.distance||(this.#W[p].copy(this.#N),d={quad:u,hit:m,point:this.#W[p]})}o[a]=d}return o}#$(e,r){let n=this.#t,i=this.#r;n.onPlayPause=()=>{if(e?.isBuffering)return;let s=e?.clock?.playing??!1;s?e.pause():e.play(),this.#E?.event?.("play_pause",{playing:!s})},n.onSeek=s=>{e?.seek?.(s*(e?.duration??0)),this.#E?.event?.("seek",{position:s})},n.onPresetCycle=()=>{let s=Ft[(this.#v+1)%Ft.length];this.#te(e,s,this.#M),this.#A?.(s),this.#E?.event?.("preset_cycle",{preset:s})},n.onExit=()=>{this.#E?.event?.("exit"),r?.end()},n.onClose=()=>n.quad.hide(),n.onSceneNav=s=>{let o=this.#R;if(o){this.#E?.event?.("scene_nav",{dir:s}),s>0?o.stepForward():o.stepBack();return}if(!this.#w.length)return;let a=Ds(this.#P+s,0,this.#w.length-1);a!==this.#P&&(this.#P=a,this.#S=!0,this.#O?.(this.#w[a],a),this.#E?.event?.("scene_nav",{index:a,label:this.#w[a]?.label,dir:s}))},n.onSceneSelect=s=>{this.#E?.event?.("scene_select",{order:s}),this.#R?.goTo(s)},n.onSceneAction=s=>{this.#E?.event?.("scene_action",{order:s}),this.#R?.reopenFork(s)},this.#i&&(this.#i.onSelect=s=>{this.#E?.event?.("prompt_select",{order:s}),this.#R?.choose(s)},this.#i.onDismiss=()=>{this.#E?.event?.("prompt_dismiss"),this.#R?.dismissPrompt()}),n.onSettingsToggle=()=>{i.quad.visible?i.quad.hide():i.quad.show()},i.onClose=()=>i.quad.hide(),i.onSpeedSelect=s=>{e?.setSpeed(s),this.#E?.event?.("speed",{speed:s})},i.onBoundaryToggle=()=>{this.#T=!this.#T,this.#k?.(this.#T),this.#E?.event?.("boundaries_toggle",{shown:this.#T})},i.onRaysToggle=()=>{this.#L=!this.#L,this.#E?.event?.("rays_toggle",{shown:this.#L})},n.onMuteToggle=()=>{let s=!(this.#h?.audioEnabled??!1);s?this.#h?.enableAudio():this.#h?.disableAudio(),this.#E?.event?.("mute_toggle",{muted:!s})},n.onReset=()=>{this.#a?.resetToInitial(),this.#E?.event?.("reset")},n.onLockToggle=()=>{this.#a&&(this.#a.locked=!this.#a.locked,this.#E?.event?.("lock_toggle",{locked:this.#a.locked}))},n.onAbLoopToggle=()=>{this.#x==="off"?this.#Q(e):this.#ee(e),this.#E?.event?.("ab_loop_toggle",{enabled:this.#x!=="off"})},n.onAbLoopSet=(s,o)=>{if(this.#x==="off")return;let a=e.duration;this.#J(e,s*a,o*a),this.#x="active",this.#E?.event?.("ab_loop_set",e.clock.range)},n.onScaleLockToggle=()=>{this.#a&&(this.#a.scaleLocked=!this.#a.scaleLocked,this.#E?.event?.("scale_lock_toggle",{scaleLocked:this.#a.scaleLocked}))}}#Q(e){let r=e?.duration??0;r<=0||(this.#J(e,e.clock.time,r),this.#x="setB")}#J(e,r,n){let i=e.duration,s=Sc(i),o=Ds(r,0,i-s);e.loop(o,Ds(n,o+s,i))}#ee(e){e?.unloop?.(),this.#x="off"}#te(e,r,n=1){let i=Ft.indexOf(r);if(i<0)return;this.#v=i,this.#_=zs(r);let s=Dt[r];s?e?.setEnvLighting?.(wr(s,n)):e?.clearEnvLighting?.()}get#re(){return{locked:this.#a?.locked??!1,scaleLocked:this.#a?.scaleLocked??!0}}#ne(e){!this.#S||!e.isReady||(this.#S=!1,this.#x="off")}#ie(e){let r=!(this.#h?.audioEnabled??!1),n=e?.clock?.speed??1,i=this.#w.length?`${this.#P+1}/${this.#w.length}`:"1/1",s=(this.#w[this.#P]?.label??this.#p?.label??"SCENE").toUpperCase();if(this.#S)this.#t?.update({loading:!0,muted:r,...this.#re,sceneText:i,sceneLabel:s,bannerText:this.#C,scenario:this.#R});else{let o=e?.isBuffering??!1,a=e?.duration??0;a>0&&(this.#b=a);let l=this.#b,h=e?.clock?.time??0,c=d=>d/(l||1),p=e?.clock?.looped?e.clock.range:{start:0,end:l||1};this.#t?.update({loading:!1,playing:e?.clock?.playing??!1,spinning:o,buffering:o,progress:N0(c(h)),timeText:`${wc(h)} / ${wc(l)}`,presetName:this.#_,muted:r,...this.#re,speed:n,settingsOpen:!!this.#r?.quad.visible,abLoop:{phase:this.#x,start:c(p.start),end:c(p.end),gap:c(Sc(l))},sceneText:i,sceneLabel:s,bannerText:this.#C,scenario:this.#R})}this.#r?.update({speed:n,slowMo:this.#w[this.#P]?.slowMo??this.#p?.slowMo,boundary:this.#T,rays:this.#L}),this.#i?.update({prompt:this.#R?.prompt??null,secondsLeft:this.#R?.secondsLeft??null,timeoutSec:this.#R?.choiceTimeoutSec??1})}#se(e){if(this.#X)return;if(this.#y>0){this.#y-=e;return}let r=this.#a?.leftHand.microSwipe||this.#a?.rightHand.microSwipe;r&&(this.#y=.45,this.#t?.onSceneNav(r))}};export{yt as BoundaryRenderer,Dt as ENV_PRESETS,ot as ExternalAudio,ri as GRACIA_PLAYER_DEFAULT_CSS,lt as GraciaApp,ir as GraciaPlayer,_r as GraciaSplats,At as ModernControls,Ia as POLYGON_MAX_CORNERS,Fa as POLYGON_MAX_LAYERS,Kt as SCREEN_LOOK,Oa as SECTOR_TILT_MAX,ft as SceneBoundary,an as SceneManipulator,rn as SplatsObject,Tt as XRInputReader,Ln as XROverlay,Qe as XR_LOOK,qr as boundsShape,wr as envCoefsFromPreset,Yn as fetchStreamingMetadata,De as inferFormat,Gr as installGraciaPlayerStyles,Ut as isStreamingSource,vi as isValidBounds,Lr as loadGraciaPlayer,wl as mountGraciaPlayer,Me as normalizeSource,at as resolveSources,Wr as sectorApexShift,Ar as useGraciaPlayer,Or as useGraciaPlaylist,kr as usePlaybackTime};
