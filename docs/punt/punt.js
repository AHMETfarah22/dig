(()=>{
const $=s=>document.querySelector(s),kis=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),yum=(a,b,x)=>{x=kis((x-a)/(b-a));return x*x*(3-2*x)},ara=(a,b,t)=>a+(b-a)*t;
const sakin=matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOR=.7235;
const VS='attribute vec2 a;varying vec2 q;void main(){q=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const GUR='float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}';
const BAS='precision highp float;varying vec2 q;uniform vec2 cek,kay;uniform float T;uniform vec2 M;';
// ---- kıyı: gökyüzü, harfler, şehir, su, tekne tek gölgelendiricide
const FS=BAS+GUR+`uniform sampler2D A,S,K,Y,D;uniform float g,bat,ya;uniform vec4 tek;
float kiyi(float x){return x<.318?${HOR}:mix(.782,.872,clamp((x-.318)/.682,0.,1.));}
vec4 tekne(vec2 u){float en=tek.z,by=en*1.7778*.6686;vec2 d=(u-tek.xy);float c=cos(tek.w),s=sin(tek.w);d=vec2(d.x*c-d.y*s*.5625,d.x*s*1.7778+d.y*c);vec2 v=vec2(d.x/en+.5,d.y/by+.955);if(v.x<0.||v.x>1.||v.y<0.||v.y>1.)return vec4(0.);return texture2D(D,v);}
vec3 isik(vec3 c,vec3 a,float gn){float p=max(a.r-a.b*1.1,0.)*step(.62,a.r);return mix(a*vec3(.43,.42,.50)+p*vec3(1.5,.75,.2),a*vec3(1.,.80,.62)*.9,gn);}
void main(){vec2 u=kay+q*cek;
 float ks=kiyi(u.x),su=step(ks,u.y);float der=clamp((u.y-ks)/(1.-ks),0.,1.);
 vec2 w=u;float d1=0.;
 if(su>.5){vec2 k=vec2(u.x*46./(.35+der),pow(der+.02,.55)*70.);d1=n(k+vec2(T*.5,-T*1.5))-.5+.5*(n(k*2.1+vec2(-T*.7,-T*2.1))-.5);w.x+=d1*.010*(.25+der);w.y=max(ks+.002,w.y+d1*.016*(.2+der));}
 vec3 ge=texture2D(A,w).rgb,sa=texture2D(S,w).rgb;
 float yay=g*1.5-.5*clamp(distance(u*vec2(1.78,1.),vec2(.584,.594))/1.3,0.,1.);yay=smoothstep(0.,1.,clamp(yay,0.,1.));
 vec3 c=mix(ge,sa,yay);
 float sehir=texture2D(K,u).r*(1.-su);
 // yıldızlar
 if(u.y<.62){vec2 yz=u*vec2(160.,90.);vec2 i=floor(yz);float r=h(i);float pr=smoothstep(.13*fract(r*91.),0.,length(fract(yz)-.5-.3*(vec2(h(i+7.),h(i+3.))-.5)))*step(.93,r)*(.45+.55*sin(T*(1.+3.*fract(r*57.))+r*40.));c+=pr*(1.-smoothstep(.2,.62,u.y))*(1.-yay)*.8;}
 // harfler: gökte dik, suda yansıma
 float hy=su>.5?2.*${HOR}-(${HOR}+(u.y-ks)*1.0)+d1*.05*(.3+der):u.y;float hx=su>.5?u.x+d1*.022*(.3+der):u.x;
 float gor=su>.5?1.:step(u.y,${HOR});
 vec3 hd=texture2D(Y,vec2(hx,hy-bat)).rgb;float hf=hd.r*step(0.,hy-bat)*gor*ya;
 float ay=distance(vec2(hx,hy)*vec2(1.778,1.),vec2(.581,.59));
 float hk=clamp(hd.g/max(hd.r,.05),0.,1.);
 vec3 by=mix(vec3(.16,.50,.90),vec3(1.),smoothstep(.327,.339,hk));by=mix(by,vec3(.02,.60,.27),smoothstep(.661,.673,hk));by=mix(by,vec3(1.),hd.b);
 vec3 hr=by*mix(vec3(.90,.92,1.),vec3(1.,.96,.90),yay)*(.16+.50+.42*exp(-ay*1.9)+.16*smoothstep(.72,.2,hy)+.25*yay);
 float dm=smoothstep(.0738,.0722,distance(u*vec2(1.7778,1.),mix(vec2(.5836,.5920),vec2(.5843,.5912),yay)));
 if(su<.5)c=mix(c,hr,hf*(1.-sehir)*(1.-dm)*.96);else c=mix(c,hr*.8,hf*(.62-.4*der)*(1.-smoothstep(.0,.95,der)));
 // tekne ve yansıması
 vec4 t=tekne(u);float ys=2.*tek.y-u.y+d1*.03;vec4 r=u.y>tek.y-.004?tekne(vec2(u.x+d1*.02,ys)):vec4(0.);
 c=mix(c,isik(c,r.rgb,yay)*.55,r.a*.55*smoothstep(tek.z*1.1,0.,u.y-tek.y));
 float alt=smoothstep(tek.y+.003+d1*.006,tek.y-.003+d1*.006,u.y);
 c=mix(c,isik(c,t.rgb,yay),t.a*alt);
 vec2 fn=tek.xy+vec2(.395*tek.z,-.34*tek.z*1.1887);float fd=distance(u*vec2(1.778,1.),fn*vec2(1.778,1.));c+=vec3(1.,.56,.2)*exp(-fd/(tek.z*.16))*.5*(1.-yay)*(.92+.08*sin(T*9.));
 c*=1.-.32*(1.-yay)*smoothstep(.35,1.05,length(q-.5)*1.25);
 c+=(h(q*917.+fract(T))-.5)*.022;gl_FragColor=vec4(c,1.);}`;
// ---- duman
const FD=BAS+GUR+`uniform sampler2D A;uniform float k;float f3(vec2 p){float s=0.,a=.54;for(int i=0;i<3;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
void main(){vec2 u=kay+q*cek;vec3 c=texture2D(A,u).rgb;
 float kor=max(c.r-c.b*1.5,0.);c+=kor*vec3(1.2,.42,.08)*(.35+.65*n(u*30.+T*.7))*(.4+k);
 float y=(.385-u.y);float e=clamp(y/.40,0.,1.4);
 if(y>-.004&&abs(u.x-.5)<.36){float ruz=(M.x-.5)*.55*e*e;float x=(u.x-.5-ruz*.5)*1.778;x+=(f3(vec2(e*2.4-T*.34,1.7))-.5)*.62*e+(n(vec2(e*5.-T*.75,8.))-.5)*.16*e;
 float s=0.,ac=smoothstep(-.004,.03,y);
 for(int i=0;i<7;i++){float j=float(i);float o=(f3(vec2(e*(1.9+.23*j)-T*(.30+.03*j),j*9.7))-.47)*(.10+.62*e)*e*1.5+(j-3.)*.012*(1.-e)+(n(vec2(e*7.-T*1.1,j*3.1))-.5)*.05*e;
  float g=.0035+.030*e*e+.006*e;float dx=abs(x-o);float ince=exp(-dx*dx/(g*g));float tul=exp(-dx/(g*3.4+.012))*.30;float kes=.35+.9*n(vec2(e*5.-T*.8,j*7.3));s+=(ince*.42+tul)*kes*(1.-.55*e);}
 float kat=f3(vec2(x*7.,e*4.-T*.55)+f3(vec2(x*5.+3.,e*3.-T*.4))*1.6);s*=.45+.95*kat;
 s*=ac*(1.-smoothstep(.55+.5*k,1.05+.4*k,e))*(.35+.65*k);s=1.-exp(-s*1.05);
 c=mix(c,mix(vec3(.98,.74,.52),vec3(.74,.75,.79),clamp(e*2.2,0.,1.)),clamp(s,0.,.80));}
 c+=vec3(1.,.4,.1)*exp(-distance(u*vec2(1.778,1.),vec2(.889,.40))*7.)*.13*(.8+.2*n(vec2(T*2.,0.)));
 c+=(h(q*917.+fract(T))-.5)*.02;gl_FragColor=vec4(c,1.);}`;
// ---- çölden denize yol: denizin içinde küçük dalgalar ve güneş pırıltısı
const FY=BAS+GUR+`uniform sampler2D A;
float kiy(float x){return x<.2?mix(.915,.862,x/.2):x<.345?mix(.862,.725,(x-.2)/.145):x<.49?mix(.725,.600,(x-.345)/.145):mix(.600,.532,clamp((x-.49)/.06,0.,1.));}
void main(){vec2 u=kay+q*cek;float k=kiy(u.x),su=smoothstep(.0,.035,k-u.y)*smoothstep(.532,.56,u.y)*step(u.x,.55);float d=clamp((u.y-.53)/.4,0.,1.);
 float w=n(vec2(u.x*220./(.3+d),u.y*330.-T*1.6)+vec2(T*.6,0.))-.5;vec3 c=texture2D(A,u+vec2(w*.0012,w*.006)*su*(.3+d)).rgb;
 float p=pow(max(n(vec2(u.x*420./(.3+d)-T*.8,u.y*520.+T*2.2))*n(vec2(u.x*260.+T*.5,u.y*410.-T*1.7)),0.),3.);c+=vec3(1.,.78,.5)*p*su*exp(-abs(u.x-.21)*9.)*1.6;
 c+=(h(q*917.+fract(T))-.5)*.016;gl_FragColor=vec4(c,1.);}`;
const FK=BAS+`uniform sampler2D V;uniform float ha;uniform vec3 tn;void main(){vec2 u=kay+q*cek;float dis=max(-u.x,u.x-1.);float eg=u.x<.5?.590:.620;if(u.x<0.)u.x=-u.x;if(u.x>1.)u.x=2.-u.x;if(u.y<0.){gl_FragColor=vec4(0.);return;}float ek=dis>0.?smoothstep(eg,eg+.03,u.y+dis*.10):1.;u.x=abs(u.x-2.*floor(u.x*.5+.5));u.y=min(u.y,.985);
 vec3 c=texture2D(V,vec2(u.x,u.y*.5)).rgb;float a=texture2D(V,vec2(u.x,.5+min(u.y,.995)*.5+.001)).r;a=smoothstep(.06,.94,a);float yer=smoothstep(.56,.95,u.y);c=c*(1.22+.1*ha)+vec3(.035,.018,.004);c=mix(c,c*vec3(1.30,1.22,1.12)*tn,yer);
 a*=ek;gl_FragColor=vec4(c*a,a);}`;
// ---- Puntland durakları: iki resim arasında dalga geçişi; deniz, sis ve şelale kıpırdar
const FG=BAS+GUR+`uniform sampler2D A,B;uniform vec4 ka,kb,sa,sb;uniform float g;
// s: x ufuk, y tür (1 deniz, 2 sis, 3 şelale, 0 durgun), z suyun sağ sınırı, w karartma
vec3 yer(sampler2D R,vec2 u,vec4 s){vec3 c=texture2D(R,u).rgb;float d=clamp((u.y-s.x)/(1.-s.x),0.,1.);
 if(s.y>.5&&s.y<1.5){float su=smoothstep(.0,.03,u.y-s.x)*smoothstep(s.z,s.z-.05,u.x)*smoothstep(-.10,.02,c.b-c.r*.94);float w=n(vec2(u.x*150./(.25+d),u.y*260./(.4+d)-T*1.5)+vec2(T*.5,0.))-.5;
  c=mix(c,texture2D(R,u+vec2(w*.0014,w*.0052)*(.3+d)).rgb,su);float p=n(vec2(u.x*170./(.35+d)+sin(T*.7)*1.5,u.y*620./(.5+d)-T*.9))*n(vec2(u.x*95./(.35+d)-T*.35,u.y*900./(.5+d)+T*.6));c+=(c*1.1+.10)*smoothstep(.35,.85,p)*su*.17;}
 else if(s.y>1.5&&s.y<2.5){float be=smoothstep(.45,.75,min(c.r,c.b))*smoothstep(.16,.26,u.y);c=mix(c,texture2D(R,u+vec2(sin(T*.10+u.y*9.)*.006,cos(T*.13+u.x*11.)*.003)).rgb,be);
  float f=fb(vec2(u.x*3.2-T*.05,u.y*8.+T*.02));c=mix(c,vec3(.93,.92,.92),smoothstep(.45,.85,f)*smoothstep(.20,.42,u.y)*smoothstep(.95,.5,u.y)*.55);}
 else if(s.y>2.5){float k=smoothstep(.42,.45,u.x)*smoothstep(.60,.57,u.x)*smoothstep(.38,.41,u.y)*smoothstep(.81,.78,u.y)*smoothstep(.38,.62,min(c.r,c.b));float a=n(vec2(u.x*230.,u.y*24.-T*7.))*.6+n(vec2(u.x*480.,u.y*50.-T*11.))*.4;c*=1.+(a-.5)*.75*k;
  float pu=exp(-distance(u*vec2(1.6,2.6),vec2(.51*1.6,.79*2.6))*7.)*fb(vec2(u.x*14.+T*.25,u.y*18.+T*.6));c=mix(c,vec3(.95,.93,.88),clamp(pu*1.1,0.,.7));
  float su=smoothstep(.80,.84,u.y)*smoothstep(-.02,.05,c.g-c.r);float w=n(vec2(u.x*90.,u.y*190.-T*1.4))-.5;c=mix(c,texture2D(R,u+vec2(w*.002,w*.007)).rgb,su);}
 return c;}
void main(){float e=0.,yk=0.;
 if(g>.001){float kn=(1.-q.y)+(fb(vec2(q.x*2.3+T*.12,T*.10))-.5)*.34+sin(q.x*5.+T*.9)*.018;float s=g*1.5-.25;e=smoothstep(.012,-.012,kn-s);yk=exp(-abs(kn-s)*13.)*smoothstep(0.,.1,g)*smoothstep(1.,.9,g);}
 float w=(n(vec2(q.x*20.+T*.8,q.y*42.-T*2.5))-.5)*yk;vec2 z=vec2(w*.03,w*.10+yk*.035);
 vec3 c=e<1.?yer(A,ka.zw+(q+z)*ka.xy,sa):vec3(0.);if(e>0.)c=mix(c,yer(B,kb.zw+(q-z)*kb.xy,sb),e);
 c=mix(c,c*vec3(.72,.98,1.05)+vec3(.0,.05,.06),yk*.55);c+=vec3(1.,.97,.9)*pow(yk,7.)*smoothstep(.35,.75,n(vec2(q.x*70.+T,q.y*70.-T*2.)))*.6;
 float k=mix(sa.w,sb.w,e);c*=1.-k*smoothstep(.42,1.,q.y)*(1.-.45*smoothstep(.5,1.,q.x));c*=1.-.35*smoothstep(.2,0.,q.y);c*=1.-.46*smoothstep(.66,.12,q.y)*smoothstep(.80,.10,q.x);
 c+=(h(q*917.+fract(T))-.5)*.016;gl_FragColor=vec4(c,1.);}`;
// ---- dağdan ağaca, kabuktan reçineye; damlalar 24 karelik fark atlasından gelir
const FA=BAS+GUR+`uniform sampler2D A,B,S;uniform vec4 ka,kb;uniform float g,kr;
vec3 fr(float i,vec2 r){return (texture2D(S,vec2((mod(i,4.)+r.x)/4.,(floor(i/4.)+r.y)/6.)).rgb-.50196)*2.;}
void main(){vec3 c=vec3(0.);float e=0.;
 if(g>0.){float m=fb(q*vec2(3.2,2.4)+vec2(T*.06,-T*.04));e=smoothstep(m*.8-.04,m*.8+.24,g*1.1);}
 if(e<1.){vec2 u=ka.zw+q*ka.xy;c=texture2D(A,u).rgb;float be=smoothstep(.45,.75,min(c.r,c.b))*smoothstep(.16,.26,u.y);c=mix(c,texture2D(A,u+vec2(sin(T*.10+u.y*9.)*.006,cos(T*.13+u.x*11.)*.003)).rgb,be);
  float f=fb(vec2(u.x*3.2-T*.05,u.y*8.+T*.02));c=mix(c,vec3(.93,.92,.92),smoothstep(.45,.85,f)*smoothstep(.20,.42,u.y)*smoothstep(.95,.5,u.y)*.55);}
 if(e>0.){vec2 u=kb.zw+q*kb.xy;vec3 b=texture2D(B,u).rgb;vec2 r=(u-vec2(.375,.27778))/vec2(.559375,.61111);
  if(r.x>.004&&r.x<.996&&r.y>.004&&r.y<.996){float i=floor(kr);b+=mix(fr(i,r),fr(min(i+1.,23.),r),fract(kr));}
  b+=vec3(1.,.62,.28)*exp(-distance(u*vec2(1.78,1.),vec2(.41,.18))*3.2)*.10*(1.+.15*sin(T*.7));
  float sis=e*(1.-e)*4.;c=mix(c,b,e);c=mix(c,vec3(.93,.90,.87),sis*.55);}
 c*=1.-.50*smoothstep(.35,1.,q.y)*smoothstep(.75,.1,q.x);c*=1.-.35*smoothstep(.2,0.,q.y);
 c+=(h(q*917.+fract(T))-.5)*.016;gl_FragColor=vec4(c,1.);}`;
// ---- suyun altı: ışık huzmeleri, su çizgisi, yüzen tanecikler
const FR=BAS+GUR+`uniform sampler2D A;uniform float cz;
void main(){vec2 u=kay+q*cek;float w=n(u*vec2(9.,14.)+vec2(T*.35,-T*.3))-.5;vec3 c=texture2D(A,u+vec2(w*.004,w*.003)).rgb;
 vec2 d=vec2((u.x-.55)*1.78,u.y+.35);float ac=atan(d.x,d.y);float is=n(vec2(ac*16.+T*.10,T*.12))*n(vec2(ac*37.-T*.16,T*.09+4.));c+=vec3(.55,.95,.95)*pow(is,1.6)*smoothstep(.95,.05,u.y)*.75;
 float de=smoothstep(.70,.95,u.y);vec2 k=u*vec2(26.,40.);float ca=1.-abs(n(k+vec2(T*.5,T*.3))+n(k*1.7-vec2(T*.4,-T*.35))-1.)*2.4;c+=c*vec3(1.1,1.4,1.3)*pow(max(ca,0.),3.)*de*.9;
 for(int i=0;i<3;i++){float j=float(i);vec2 p=q*vec2(16.+9.*j,9.+5.*j)+vec2(T*.05*(j+1.),-T*.07+j*3.3);vec2 a=floor(p);float r=h(a+j*17.);float s=smoothstep(.035+.03*r,0.,length(fract(p)-.5-.32*vec2(sin(T*.6+r*40.),cos(T*.5+r*60.))));c+=vec3(.6,.85,.85)*s*step(.80,r)*(.32-.07*j);}
 c*=1.-.28*smoothstep(.75,.1,q.x)*smoothstep(.75,.1,q.y);
 float l=cz+sin(q.x*9.+T*1.3)*.007+sin(q.x*23.-T*2.1)*.003+(n(vec2(q.x*30.+T,T))-.5)*.006;float al=smoothstep(l-.001,l+.003,q.y);float kp=exp(-max(q.y-l,0.)*95.);c=mix(c,vec3(.93,.98,.96),kp*.8*step(-.05,cz)+0.);
 c+=(h(q*917.+fract(T))-.5)*.016;gl_FragColor=vec4(c*al,al);}`;
// ---- reçine: gezen ışık, kehribarda kıvılcım, uçuşan toz
const FC=BAS+GUR+`uniform sampler2D A;
void main(){vec2 u=kay+q*cek;vec3 c=texture2D(A,u).rgb;float am=smoothstep(.10,.42,c.r-c.b);
 vec2 l=vec2(.62+.26*sin(T*.42)+(M.x-.5)*.35,.46+.16*cos(T*.31)+(M.y-.5)*.3);float d=distance(u*vec2(1.78,1.),l*vec2(1.78,1.));
 float is=exp(-d*d*7.);c*=.74+.75*is;c+=c*vec3(1.25,.62,.16)*am*(is*.95+.16*sin(T*.9+u.x*7.));
 float pr=pow(n(u*vec2(150.,84.)+vec2(T*.5,-T*.35))*n(u*vec2(210.,118.)-vec2(T*.42,T*.2)),5.);c+=vec3(1.,.86,.58)*pr*am*(.5+2.6*is)*2.2;
 for(int i=0;i<3;i++){float j=float(i);vec2 p=q*vec2(15.+8.*j,8.5+4.5*j)+vec2(T*.09*(j+1.),T*.05+j*5.1+.25*sin(T*.4+j));vec2 a=floor(p);float r=h(a+j*13.);float s=smoothstep(.055,0.,length(fract(p)-.5-.32*vec2(sin(T*.5+r*40.),cos(T*.4+r*60.))));c+=vec3(1.,.72,.38)*s*step(.80,r)*(.16+.6*is);}
 c+=(h(q*917.+fract(T))-.5)*.016;gl_FragColor=vec4(c,1.);}`;
// ---- bozkır: üç sürü tek tuvalde; arka planda sıcak hava, bulut, kuşlar, toz
const FH=BAS+GUR+`uniform sampler2D A,V0,V1,V2;uniform vec4 k0,k1,k2;uniform vec3 op;uniform float ak;
vec4 su(sampler2D V,vec4 k,float eg,float o){if(o<.004)return vec4(0.);vec2 v=vec2((q.x-k.x)/k.y,(q.y-k.z)/k.w);if(v.y<0.)return vec4(0.);float dis=max(-v.x,v.x-1.);float ek=dis>0.?smoothstep(eg,eg+.03,v.y+min(dis,.4)*.03):1.;v.x=abs(v.x-2.*floor(v.x*.5+.5));v.x=clamp(v.x,.002,.998);v.y=min(v.y,.985);
 vec3 c=texture2D(V,vec2(v.x,v.y*.5)).rgb;float a=smoothstep(.10,.92,texture2D(V,vec2(v.x,.502+min(v.y,.99)*.5)).r)*ek;c.g=max(c.g,min(c.r,c.b)*.97);c.b=min(c.b,c.g*1.03);
 float yr=smoothstep(eg,1.,v.y);c=mix(c*vec3(1.06,1.0,.93),c*vec3(1.0,.88,.74)*(1.-.30*yr),smoothstep(eg-.01,eg+.04,v.y));return vec4(c,1.)*a*o;}
void main(){vec2 u=kay+q*cek;float sk=1.-smoothstep(.42,.56,u.y);vec2 w=u+vec2(sin(T*.06+u.y*3.)*.012*sk,0.);float is=smoothstep(.52,.60,u.y)*smoothstep(.76,.62,u.y);w.y+=(n(vec2(u.x*90.,u.y*70.-T*2.4))-.5)*.0035*is;w.x+=sin(T*1.7+u.x*70.+u.y*40.)*.0009*smoothstep(.58,.64,u.y)*smoothstep(.95,.7,u.y);
 vec3 c=texture2D(A,w).rgb;float toz=fb(vec2(u.x*5.+T*.16,u.y*16.))*smoothstep(.60,.72,u.y);c=mix(c,vec3(.93,.72,.47),toz*.34);
 for(int i=0;i<9;i++){float j=float(i);float r=h(vec2(j,3.));vec2 b=vec2(fract(.9-T*(.012+.004*r)+j*.037+r*.09)*1.3-.15,.24+.10*r+.02*sin(T*.7+j));vec2 d=(q-b)*vec2(cek.x*1.778/cek.y,1.);float s=.011+.007*r;d/=s;float kn=sin(T*(5.+2.*r)+j*2.)*.55;float y=abs(d.x)*kn-.25*d.x*d.x*kn;c=mix(c,vec3(.20,.12,.09),smoothstep(.20,.06,abs(d.y+y)+.10*abs(d.x))*step(abs(d.x),1.)*.85);}
 vec4 p=su(V0,k0,.64,op.x);c=c*(1.-p.a)+p.rgb;p=su(V1,k1,.71,op.y);c=c*(1.-p.a)+p.rgb;p=su(V2,k2,.57,op.z);c=c*(1.-p.a)+p.rgb;
 float ti=fb(vec2(q.x*4.+T*.35,q.y*9.-T*.08))*smoothstep(.70,.95,q.y);c=mix(c,vec3(.95,.74,.50),ti*.16);
 c=mix(c,c*vec3(1.0,.66,.56)+vec3(.03,.006,.03),ak*(.86-.25*smoothstep(.35,.6,q.y)));
 c*=1.-.40*smoothstep(.55,.05,q.y)*smoothstep(.85,.1,q.x);c+=(h(q*917.+fract(T))-.5)*.016;gl_FragColor=vec4(c,1.);}`;
// ---- bugün: kum adası, giden tekne; sonra bayraklı gece
const FT=BAS+GUR+`uniform sampler2D A,B,D;uniform vec4 ka,kb;uniform vec3 bt;uniform float g;
vec4 bay(vec2 u,float K,float s){float d=u.y-.20;if(d<.22)return vec4(0.);vec2 p=vec2((u.x-.45)*1.778/d,log(d))*K+s;vec2 i=floor(p),f=fract(p)-.5;float r=h(i+s);if(r<.57)return vec4(0.);f-=.16*(vec2(h(i+3.),h(i+5.))-.5);
 float an=sin(T*(2.2+2.2*r)+r*40.)*.42-.12,cs=cos(an),sn=sin(an);f=vec2(f.x*cs-f.y*sn,f.x*sn+f.y*cs);float x=(f.x+.30)/.62,fz=x*5.-T*7.5+r*30.;float y=(f.y+.24+sin(fz)*.055*clamp(x,0.,1.))/.36;
 float ic=smoothstep(-.03,.03,x)*smoothstep(1.03,.97,x)*smoothstep(-.05,.05,y)*smoothstep(1.05,.95,y);vec3 c=mix(vec3(.20,.56,.93),vec3(.97),smoothstep(.29,.37,y));c=mix(c,vec3(.03,.58,.27),smoothstep(.63,.71,y));
 vec2 z=vec2((x-.5)*1.72,y-.17);float a=atan(z.x,-z.y),st=length(z)/(.075+.045*cos(a*5.));c=mix(c,vec3(1.),smoothstep(1.2,.8,st));c*=.72+.30*cos(fz);
 float dr=smoothstep(.035,.012,abs(f.x+.31))*step(-.26,f.y)*step(f.y,.36)*.6;float t=max(ic,dr);return vec4(mix(vec3(.55),c,ic),t);}
void main(){vec3 c=vec3(0.);float m=fb(q*vec2(2.6,2.)+vec2(T*.05,-T*.03)),e=g<=0.?0.:smoothstep(m*.8-.04,m*.8+.22,g*1.1);
 if(e<1.){vec2 u=ka.zw+q*ka.xy;c=texture2D(A,u).rgb;float d=clamp((u.y-.22)/.78,0.,1.),su=smoothstep(.0,.05,u.y-.225)*smoothstep(.02,.16,c.b-c.r);
  float w=n(vec2(u.x*120./(.25+d),u.y*230./(.4+d)-T*1.3)+vec2(T*.45,0.))-.5;c=mix(c,texture2D(A,u+vec2(w*.0016,w*.0055)*(.3+d)).rgb,su);
  float p=n(vec2(u.x*150./(.35+d)+sin(T*.6)*1.4,u.y*560./(.5+d)-T*.9))*n(vec2(u.x*85./(.35+d)-T*.4,u.y*820./(.5+d)+T*.6));c+=(c+.08)*smoothstep(.36,.85,p)*su*.30;
  float kp=smoothstep(.62,.82,min(c.r,c.b))*smoothstep(.12,.0,c.r-c.b);c+=kp*(n(u*vec2(80.,60.)+T*.8)-.5)*.22*step(.25,u.y);
  float by=bt.z*1.7778*.2588,s=sin(T*1.3)*.030+.01;vec2 z=u-bt.xy;z.y-=sin(T*1.6)*.0025;
  vec2 k=vec2(z.x-bt.z*.40,(z.y-by*.22)*.62);if(k.x>0.){float l=k.x/bt.z,yy=abs(k.y)/bt.z;float so=exp(-l*.75)*smoothstep(0.,.12,l);float kol=exp(-abs(yy-(.05+.17*l))*(26./(1.+l)))*(.4+.9*n(vec2(u.x*150.+T*5.,u.y*220.)));float or=exp(-yy*yy*(90./(.3+l)))*(.35+.9*n(vec2(u.x*210.-T*7.,u.y*260.)));c=mix(c,vec3(.93,.98,.98),clamp((kol*.55+or*.75)*so,0.,.9)*su);}
  float gl=length(vec2(z.x/(bt.z*.52),(z.y-by*.36)/(by*.30)));c*=1.-.45*smoothstep(1.15,.55,gl)*su;
  vec2 r=vec2(z.x*cos(s)-z.y*.5625*sin(s),z.x*1.7778*sin(s)+z.y*cos(s));vec2 v=vec2(r.x/bt.z+.5,r.y/by+.5);if(v.x>0.&&v.x<1.&&v.y>0.&&v.y<1.){vec4 t=texture2D(D,v);c=mix(c,t.rgb*1.05,smoothstep(.2,.9,t.a));}
  c=mix(c,c*vec3(.30,.28,.52),clamp(g*2.2,0.,1.));}
 if(e>0.){vec2 u=kb.zw+q*kb.xy;float ya=smoothstep(.284,.290,u.x)*smoothstep(.404,.398,u.x)*smoothstep(.395,.405,u.y)*step(u.y,.655)+smoothstep(.312,.318,u.x)*smoothstep(.374,.368,u.x)*step(.295,u.y)*step(u.y,.42);ya=clamp(ya,0.,1.);float ka2=smoothstep(.42,.50,u.y)*(1.-ya);vec2 w=(vec2(n(vec2(u.x*220.,u.y*160.)+T*2.3),n(vec2(u.x*200.,u.y*170.)-T*3.1))-.5)*vec2(.0012,.0042)*ka2*u.y;vec3 b=texture2D(B,u+w).rgb;
  float li=smoothstep(.55,.95,max(b.r,b.b));b*=1.+li*(n(u*vec2(260.,190.)+T*1.6)-.45)*.7*(1.-ka2)*(1.-ya);b*=1.+.30*ka2*sin((u.x-.45)*9.+(u.y-.4)*7.-T*1.8);
  float kr=h(floor(u*vec2(170.,100.))+floor(T*3.));b+=vec3(.9,.95,1.)*step(.9985,kr)*ka2*smoothstep(.5,.0,length(fract(u*vec2(170.,100.))-.5))*1.4;
  ya+=smoothstep(.82,.84,u.x)*step(u.y,.86);float yk=smoothstep(.45,.53,u.y)*(1.-clamp(ya,0.,1.));
  vec4 f=bay(u,15.,0.);b=mix(b,f.rgb*.92,f.a*yk);f=bay(u,11.,7.3);b=mix(b,f.rgb,f.a*yk);c=mix(c,b,e);}
 c*=1.-.45*smoothstep(.55,.05,q.y)*smoothstep(.9,.1,q.x);c+=(h(q*917.+fract(T))-.5)*.016;gl_FragColor=vec4(c,1.);}`;
function kur(cv,fs,ad,saydam){const gl=cv.getContext('webgl',{alpha:!!saydam,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'});if(!gl)return null;cv.style.opacity=0;
 const P=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(ad,gl.getShaderInfoLog(o));return null}gl.attachShader(P,o)}
 gl.linkProgram(P);gl.useProgram(P);const TB=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,TB);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 const yer={},u=n=>yer[n]??=gl.getUniformLocation(P,n);let say=0;const birim={};
 return {gl,cv,P,TB,l,yerTut:()=>say++,f:(n,...v)=>gl['uniform'+v.length+'f'](u(n),...v),doku(n,im){const b=birim[n]??=(()=>{const t=gl.createTexture(),i=say++;gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.uniform1i(u(n),i);return i})();gl.activeTexture(gl.TEXTURE0+b);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);return b},
 bag:(n,i)=>gl.uniform1i(u(n),i),
 boy(){const d=Math.min(devicePixelRatio||1,1.5),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h);return true}},ciz(){gl.drawArrays(gl.TRIANGLES,0,3);if(!cv.hazir){cv.hazir=1;cv.style.opacity=1}}}}
// resmi ekrana "cover" gibi yay; o: odak, z: yakınlık
const ort=(cv,ox,oy,z)=>{const e=cv.clientWidth/cv.clientHeight,r=16/9;let w=e>r?1:e/r,h=e>r?r/e:1;w/=z;h/=z;return [w,h,kis(ox-w/2,0,1-w),kis(oy-h/2,0,1-h)]};
const yukI=s=>new Promise((r,x)=>{const i=new Image;i.onload=()=>r(i);i.onerror=x;i.src=s});
// resim arka planda cozulur; ekran karti yuklemesi karelere tek tek dagitilir
// once acilis sahnesi iner, digerleri ondan sonra
let sira=Promise.resolve(),ilkBit;const ilk=new Promise(r=>ilkBit=r);setTimeout(()=>ilkBit(),9000);
const yuk=(s,once)=>{const al=()=>self.createImageBitmap?fetch(s).then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(b=>createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'})).catch(()=>yukI(s)):yukI(s),b=once?al():ilk.then(al);const m=sira.then(()=>b);sira=m.catch(()=>{}).then(()=>new Promise(r=>requestAnimationFrame(()=>r())));return m};
const kiyi=$('#kiyi'),dum=$('#duman'),ker=$('#kervan'),agac=$('.agac'),soz=[...document.querySelectorAll('.soz')],v=$('#yuru'),dev1=$('#dev1'),dev2=$('#dev2'),y1=$('.y1'),y2=$('.y2'),rec=$('.recine img'),recS=$('#recine'),ust=$('.ust'),iz=$('.iz');
const D=kur($('#deniz'),FS,'kiyi'),I=kur($('#is'),FD,'duman');const L=kur($('#yol'),FY,'yol'),B=kur($('#deve'),FK,'deve',true);let dH=false,iH=false,lH=false;
const harf=document.createElement('canvas');harf.width=2048;harf.height=1152;
function yaz(){const cv=D.cv,[w,h,x,y]=ort(cv,odakX(),.52,1);const c=harf.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,2048,1152);c.fillStyle='#fff';c.textBaseline='alphabetic';c.font='800 400px Bespoke';const m=c.measureText('PUNT'),yuks=m.actualBoundingBoxAscent;let en=w*2048*.9,b=400*en/m.width;const ust=(HOR-(y+h*.115))*1152;const ol=Math.min(1,ust/(yuks*b/400));b*=ol;c.font=`800 ${b}px Bespoke`;const g=c.measureText('PUNT').width;const sy=innerWidth<innerHeight?Math.max(1,Math.min(3.4,ust*.92/(yuks*b/400))):1;c.save();c.translate((x+w/2)*2048-g/2,HOR*1152+3);c.scale(1,sy);{const hy=yuks*b/400,gr=c.createLinearGradient(0,-hy,0,0);gr.addColorStop(0,'rgb(255,0,0)');gr.addColorStop(1,'rgb(255,255,0)');c.fillStyle=gr;c.fillText('PUNT',0,0);
 c.translate(g/2,-hy*5/6);c.scale(1,1/sy);c.globalCompositeOperation='lighter';c.fillStyle='rgb(255,0,255)';c.beginPath();const yr=Math.min(hy*sy*.145,g*.06);for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?yr*.382:yr;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill()}c.restore();D.doku('Y',harf)}
const odakX=()=>innerWidth/innerHeight<1?.405:.5;
const fare={x:.5,y:.5,hx:.5,hy:.5};for(const o of ['pointermove','pointerdown'])addEventListener(o,e=>{fare.t=performance.now();fare.hx=e.clientX/innerWidth;fare.hy=e.clientY/innerHeight},{passive:true});
Promise.all([document.fonts.load('800 100px Bespoke','PUNT'),...['gece','safak','maske','yelken'].map(n=>yuk('g/'+n+'.webp',1))]).then(([,a,s,k,y])=>{ilkBit();if(!D)return;D.boy();D.doku('A',a);D.doku('S',s);D.doku('K',k);D.gl.pixelStorei(D.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);D.doku('D',y);yaz();dH=true}).catch(e=>console.error(e));
yuk('g/yol.webp').then(a=>{if(L){L.boy();L.doku('A',a);lH=true}});
yuk('g/buhur.webp').then(a=>{if(!I)return;I.boy();I.doku('A',a);iH=true});
// ad, odak x/y (telefon), ufuk, tür, su sınırı, karartma
const YR=[['bandar',.30,.5,.32,1,.50,.10],['boosaaso',.56,.5,.47,1,.56,.10],['qandala',.66,.5,.67,1,.50,.10],['caluula',.74,.5,.48,1,.72,.10],['xaafuun',.46,.5,.505,1,.76,.10],['iskushuban',.51,.5,0,3,1,.20],['eyl',.62,.5,.515,1,.58,.10]];
const KUM=[[1.15,1.05,.95],[1.25,1.12,.98],[1.45,1.38,1.30],[1.55,1.46,1.34],[1.45,1.18,1.02],[1.15,1.02,.9],[1.45,1.34,1.18]];
const yl=$('.yerler'),dur=[...document.querySelectorAll('.durak')],gemi=$('#gemi'),kon=dur.map(d=>d.dataset.k.split(',').map(Number)),G=kur($('#gez'),FG,'gez'),Gb=[];let gH=false,yp=null;
function gezYukle(){if(gH||!G)return;gH=true;YR.forEach(([n],i)=>yuk('g/'+n+'.webp').then(a=>{Gb[i]=G.doku('R'+i,a)}).catch(e=>console.error('resim',n)))}
const Ag=kur($('#kabuk'),FA,'agac'),agc=$('#agac'),g1=$('.g1'),g2=$('.g2');let aH=0,ap=null;
if(Ag)for(const [n,d] of [['calmadow','A'],['govde','B'],['sizinti','S']])yuk('g/'+n+'.webp').then(a=>{Ag.doku(d,a);aH++});
const Su=kur($('#su'),FR,'resif',true),res=$('#resif'),resy=$('.resif .yazi');let sH=false,sB=false,sYuk=false,rp=null;
// ---- balıklar: kuyruk dalgası için 12 dilimli ağ, tek çizimde
const Bk=(()=>{if(!Su)return null;const gl=Su.gl,P=gl.createProgram();
 for(const [t,k] of [[gl.VERTEX_SHADER,'attribute vec2 p,u;attribute vec2 z;varying vec2 v;varying vec2 w;void main(){v=u;w=z;gl_Position=vec4(p,0.,1.);}'],[gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v,w;uniform sampler2D F;void main(){vec4 c=texture2D(F,v);float a=smoothstep(.25,.95,c.a);if(a<.01)discard;vec3 r=c.rgb;r=mix(r*vec3(.80,.98,1.02),r,.35)*w.y;r=mix(r,vec3(.035,.33,.43),w.x*.72);r=mix(vec3(.04,.25,.33),r,smoothstep(.0,.85,a));gl_FragColor=vec4(r*a,a);}']]){const o=gl.createShader(t);gl.shaderSource(o,k);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error('balik',gl.getShaderInfoLog(o));gl.attachShader(P,o)}
 gl.linkProgram(P);const vb=gl.createBuffer(),b=Su.yerTut();const at=['p','u','z'].map(n=>gl.getAttribLocation(P,n)),uF=gl.getUniformLocation(P,'F');
 let r=7;const R=()=>{r=(r*16807)%2147483647;return r/2147483647};
 // tür: atlas sırası, boy, hız, kanat hızı
 const TUR=[[0,.23,.050,5],[1,.17,.045,6],[2,.17,.060,6],[3,.085,.085,10],[4,.16,.130,9],[5,.25,.055,5]],L=[];
 const ek=(t,x,y,z,yon,sr)=>L.push({t,x,y,z,yon,sr,d:yon,vx:0,vy:0,f:R()*6,h:.85+.3*R(),y0:y,b:.85+.3*R()});
 for(let i=0;i<13;i++)ek(3,.55+(R()-.5)*.34,.60+(R()-.5)*.20,.15+.3*R(),-1,1);
 for(let i=0;i<9;i++)ek(4,.25+(R()-.5)*.44,.33+(R()-.5)*.17,.42+.35*R(),1,2);
 ek(0,.66,.44,0,-1);ek(0,1.02,.66,.28,-1);ek(1,.36,.62,.08,1);ek(1,.27,.68,.18,1);ek(1,.86,.30,.5,-1);ek(2,.80,.70,.05,-1);ek(2,.90,.76,.14,-1);ek(2,.12,.55,.45,1);ek(5,.10,.80,.10,1);ek(5,.70,.22,.62,-1);
 L.sort((a,b)=>b.z-a.z);const S=12,V=new Float32Array(L.length*S*6*6);
 return {doku(im){gl.activeTexture(gl.TEXTURE0+b);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im)},
 ciz(dt,T,R,el,cz){const iw=innerWidth,ih=innerHeight,M=Math.max(iw*.62,ih*.72),en=iw/ih;let n=0;
  for(const f of L){const [at,boy,hiz,kn]=TUR[f.t],ol=(1-.55*f.z)*f.b,len=boy*M*ol;
   if(!sakin){const kac=Math.hypot(f.vx,f.vy);f.x+=(f.yon*hiz*f.h*(1+.35*Math.sin(T*.5+f.f))*(f.sr?1:.9)/Math.max(en,.8)*1.4+f.vx)*dt;f.y+=((f.y0+Math.sin(T*.45+f.f*3)*.022-f.y)*.8+f.vy)*dt;f.vx*=Math.exp(-dt*1.7);f.vy*=Math.exp(-dt*1.7);f.f+=dt*(kn*(1+kac*3.5));
    const sy=f.y+(1-R)*.30*(1.25-f.z);if(el){const dx=(f.x-el[0])*en,dy=sy-el[1],m=Math.hypot(dx,dy);if(m<.24){const g=(1-m/.24)*3.4*dt/(m+.02);f.vx+=dx/en*g;f.vy+=dy*g*.7}}
    const k=len/iw*.6;if(f.x<-k-.04)f.x=1+k+.03;else if(f.x>1+k+.04)f.x=-k-.03;
    const h=f.yon*hiz+f.vx;f.d=ara(f.d,h<0?-1:1,1-Math.exp(-dt*7));}
   const w=len*512/492,hh=w*.75,cx=f.x*iw,cy=(f.y+(1-R)*.30*(1.25-f.z))*ih,yn=-(Math.abs(f.d)<.14?.14*Math.sign(f.d||1):f.d),eg=kis(f.vy*.8+Math.cos(T*.45+f.f*.02)*.03,-.45,.45)*(-yn),ce=Math.cos(eg),se=Math.sin(eg),ux=(at%3)/3,uy=(at/3|0)/2,isk=1.02+.10*Math.sin(T*1.7+f.x*30);
   const xs=[0],ys=[0];for(let i=0;i<S;i++){const q=(i+.5)/S,th=1.25*q*q*Math.sin(f.f-q*3.1)*(1+Math.min(1,Math.hypot(f.vx,f.vy)));xs.push(xs[i]+Math.cos(th)/S);ys.push(ys[i]+Math.sin(th)*.035/S)}
   const nk=(i,t)=>{const x=(xs[i]-.45)*w*yn,y=(t-.5+ys[i])*hh;V[n++]=(cx+x*ce-y*se)/iw*2-1;V[n++]=1-(cy+x*se+y*ce)/ih*2;V[n++]=ux+(.004+.992*i/S)/3;V[n++]=uy+(.004+.992*t)/2;V[n++]=f.z;V[n++]=isk};
   for(let i=0;i<S;i++){nk(i,0);nk(i+1,0);nk(i,1);nk(i,1);nk(i+1,0);nk(i+1,1)}}
  gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,V,gl.DYNAMIC_DRAW);at.forEach((a,i)=>{gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,24,i*8)});gl.uniform1i(uF,b);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);{const H=gl.drawingBufferHeight;gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,gl.drawingBufferWidth,Math.round(H*kis(1-cz-.012)));gl.drawArrays(gl.TRIANGLES,0,V.length/6);gl.disable(gl.SCISSOR_TEST);}
  gl.disable(gl.BLEND);at.forEach(a=>gl.disableVertexAttribArray(a));gl.useProgram(Su.P);gl.bindBuffer(gl.ARRAY_BUFFER,Su.TB);gl.enableVertexAttribArray(Su.l);gl.vertexAttribPointer(Su.l,2,gl.FLOAT,false,0,0);}}})();
// ---- yürüyen kervan (iki bölümde de aynı)
const kervanci=(B,v)=>{let vz=-1,vt=0,ok=false;return (t,T,x,kw,ha,tn)=>{if(!B)return;const cv=B.cv,hh=Math.round(kw*380/1600)+'px';if(cv.style.height!==hh)cv.style.height=hh;B.boy();
 if(v.paused&&!window.__elle&&!sakin)v.play().catch(()=>{});
 if(v.readyState>1&&v.currentTime!==vz){vz=v.currentTime;vt=t;B.doku('V',v);ok=true}else if(!window.__elle&&!sakin&&t-vt>1500){vt=t;if(v.readyState)v.currentTime=(Math.max(vz,0)+.05)%7.6;v.play().catch(()=>{})}
 if(ok){B.f('cek',innerWidth/kw,1);B.f('kay',-x/kw,0);B.f('T',T);B.f('ha',ha);B.f('tn',...tn);B.ciz()}}};
const v2=$('#yuru2'),kerv1=kervanci(B,v),kerv2=kervanci(kur($('#deve2'),FK,'deve2',true),v2);
const kerv3=kervanci(kur($('#deve3'),FK,'deve3',true),v),alt3=$('footer');
const C=kur($('#kehribar'),FC,'recine');let cH=false;yuk('g/recine.webp').then(a=>{if(C){C.boy();C.doku('A',a);cH=true}});
// ---- beş gemi: duvara kazınır gibi çizilir, sonra kürek çeker
const friz=$('.friz'),gmi=[];
{const o=(x,i)=>`<path class="c kurek" pathLength="1" style="transform-origin:${x}px 92px;animation-delay:${-i*.09}s" d="M${x} 92L${x+13} 126"/>`,
 par=['M10 66C12 84 30 101 62 103L152 103C184 101 202 86 207 58C209 44 201 36 194 43','M10 66C8 58 10 50 16 46','M22 80C50 91 160 92 197 78','M108 88L108 14','M48 30Q108 18 168 30','M42 72Q108 84 174 72','M48 30Q40 50 42 72','M168 30Q178 50 174 72','M78 25Q74 50 75 77','M138 25Q142 50 141 77','M108 14L22 62','M108 14L198 56','M184 72L200 118','M176 74L190 118'].map(d=>`<path class="c" pathLength="1" d="${d}"/>`).join(''),
 agc3=[34,160].map(x=>`<path class="c" pathLength="1" d="M${x-5} 86L${x-4} 78L${x+4} 78L${x+5} 86M${x} 78L${x} 66M${x} 70C${x-12} 70 ${x-11} 58 ${x} 57C${x+11} 58 ${x+12} 70 ${x} 70"/>`).join(''),
 kr=[52,68,84,100,116,132,148].map((x,i)=>o(x,i)+`<circle class="c" pathLength="1" cx="${x-3}" cy="83" r="3"/>`).join(''),ic=par+agc3+kr;
 const zz=Array.from({length:140},(_,i)=>`${i?'L':'M'}${i*20} ${i%2?6:20}`).join('');
 friz.innerHTML=Array.from({length:5},(_,i)=>`<svg class="gm" viewBox="0 0 216 130"><g class="sal" style="animation-delay:${-i*1.3}s"><g class="iz2">${ic}</g><g class="iz1">${ic}</g></g></svg>`).join('')+[0,1,2].map(i=>`<svg class="dalga" style="bottom:${44-i*22}px"><path d="${zz}"/></svg>`).join('');
 gmi.push(...friz.querySelectorAll('.gm'));}
const Bz=kur($('#bozkir'),FH,'bozkir'),hyv=$('#hayvan'),hyz=[...document.querySelectorAll('.hy')],svd=[...document.querySelectorAll('.sv')],svz=[-1,-1,-1],svh=[0,0,0];let bzH=false,bzY=false,hp=null;
const Gn=kur($('#gunluk'),FT,'bugun'),bgn=$('#bugun'),bg1=$('.bg1'),bg2=$('.bg2');let gnH=0,gnY=false,gp=null;
const ORT=[304/1280,468/1280,304/1280];
const goster=(e,o)=>{e.style.opacity=o;e.style.visibility=o<.01?'hidden':'visible'};
const oran=e=>{const r=e.getBoundingClientRect();return -r.top/(r.height-innerHeight)};
let p=null,k=null,r0=null,son=0;
// ---- sahneleri birbirine baglayan gecisler
const GC=[['kiyi'],['agac','sis'],['recine','damla'],['duman','kor'],['hayvan','is'],['kervan','yuru'],['resif','su'],['puntland','alt'],['bugun','gun']].map(([n,t])=>{const e=$('#'+n);return {n,t,e,s:e.querySelector('.sahne'),g:t?0:1,o:'',m:'',z:''}}),gor={},gg={};
const MASKE={sis:g=>`linear-gradient(to top,#000 ${g*150-50}%,rgb(0 0 0/.55) ${g*150-28}%,transparent ${g*150}%)`,
 damla:g=>`radial-gradient(ellipse ${1+g*g*150}vmax ${1+g*g*175}vmax at 60% ${ara(56,50,g)}%,#000 62%,transparent)`,
 kor:g=>`radial-gradient(circle ${1+g*g*165}vmax at 50% 42%,#000 48%,transparent)`,
 is:g=>`radial-gradient(ellipse ${20+g*190}vmax ${g*210}vh at 50% -12%,#000 55%,transparent)`,
 yuru:g=>`linear-gradient(to left,#000 ${g*135-35}%,transparent ${g*135}%)`,
 gun:g=>`radial-gradient(ellipse ${1+g*g*160}vmax ${1+g*g*130}vmax at 50% 72%,#000 60%,transparent)`};
// gecis sirasinda iki sahne sirayla cizilir, boylece yavaslamaz
const HAFIF={kiyi:1,agac:1,recine:1,duman:1,resif:1,bugun:1};let GS=0;
function gecis(){const ih=innerHeight;GS++;for(const x of GC)if(x.t)x.g=kis(-x.e.getBoundingClientRect().top/(ih*.7));
 GC.forEach((x,i)=>{const n=GC[i+1],c=n?n.g:0,a=x.g>0&&c<1;gor[x.n]=a&&(window.__elle||sakin||!HAFIF[x.n]||!(x.g<1||c>0)||(GS+i)%2===0);{const yz=a?(x.t?yum(.62,.92,x.g):1)*(1-yum(.02,.28,c)):0;if(x.y!==yz)x.s.style.setProperty('--y',x.y=yz)}gg[x.n]=x.g;gg[x.n+'2']=c;
  const f=MASKE[x.t],g=x.g,o=!a?'0':sakin&&f?String(g):'1',m=a&&f&&!sakin&&g<1?f(g*g*(3-2*g)):'none';
  // giden sahne hafifce yaklasir, gelen yerine oturur
  const z=sakin||!a||x.n==='resif'?'none':g<1&&f?`scale(${(1.07-.07*yum(0,1,g)).toFixed(4)})`:c>0&&n.n!=='resif'?`scale(${(1+.09*c*c).toFixed(4)})`:'none';
  if(x.o!==o)x.s.style.opacity=x.o=o;if(x.m!==m){x.m=m;x.s.style.webkitMaskImage=m;x.s.style.maskImage=m}if(x.z!==z)x.s.style.transform=x.z=z})}
function kare(t){const dt=Math.min(.1,(t-son)/1000||.016);son=t;const T=sakin?4:t/1000,y=1-Math.exp(-dt*11);
 gecis();fare.x=ara(fare.x,fare.hx,1-Math.exp(-dt*3));fare.y=ara(fare.y,fare.hy,1-Math.exp(-dt*3));
 const P=oran(kiyi),fx=sakin?0:(fare.x-.5)*.4,fy=sakin?0:(fare.y-.5)*.4;p=p===null||sakin?kis(P):ara(p,kis(P),y);
 if(gor.kiyi&&dH){if(D.boy())yaz();
  const z=1.03+.12*yum(0,1,p),[w,h,x,yy]=ort(D.cv,odakX()+fx*.02-.02*p,.52+fy*.015+.03*p,z);
  D.f('cek',w,h);D.f('kay',x,yy);D.f('T',T);D.f('g',yum(.30,.76,p));D.f('bat',.62*Math.pow(yum(.40,.86,p),1.25));D.f('ya',1);
  const dar=innerWidth<innerHeight,bx=ara(dar?.56:.80,dar?.335:.17,yum(.10,.92,p))-T*.0006%.02;
  D.f('tek',bx,ara(.925,.845,yum(.1,.95,p))+Math.sin(T*1.1)*.0025,ara(dar?.17:.27,dar?.10:.155,yum(.1,.95,p)),Math.sin(T*.8)*.018);D.ciz();}
 const c=yum(0,.42,p);agac.style.transform=`translate3d(${c*46-fx*2.4}vw,${c*16-fy*1.6}vh,0) scale(${1+c*.75})`;agac.style.filter=`brightness(${.42+.3*c})`;agac.style.visibility=c>.99?'hidden':'visible';
 [[-1,-1,.11,.17],[.23,.29,.43,.49],[.58,.65,1.5,2]].forEach(([a,b,d,e],i)=>{const o=yum(a,b,p)*(1-yum(d,e,p));soz[i].style.opacity=o;soz[i].style.transform=`translate3d(0,${(1-yum(a,b,p))*30-yum(d,e,p)*30}px,0)`;soz[i].style.visibility=o<.01?'hidden':'visible'});
 {const f=friz.getBoundingClientRect();if(f.top<innerHeight*1.1&&f.bottom>0){const e=sakin?1:kis((innerHeight-f.top)/(innerHeight*.22+f.height)),dar=innerWidth<innerHeight,gw=gmi[0].clientWidth;
  gmi.forEach((g,i)=>{const yol=sakin?0:(1-e)*innerWidth*.42;g.style.transform=`translate3d(${dar?(i*.62-.1)*gw-e*gw*.9+yol*.4:innerWidth*(.012+i*.195)+yol}px,${dar?(i%2)*64:(i%2)*f.height*.07}px,0)`;g.style.setProperty('--c',1-yum(.04+i*.07,.34+i*.09,e))})}}
 const Rr=kis(oran(recS));if(gor.recine&&cH){C.boy();const r=Rr,dar=innerWidth<innerHeight,z=ort(C.cv,dar?.78:.30,ara(.35,.65,r),1.06+.10*r);C.f('cek',z[0],z[1]);C.f('kay',z[2],z[3]);C.f('T',T);C.f('M',fare.x,fare.y);C.ciz()}
 if(gor.recine)rec.style.transform=`translate3d(0,${-16*Rr}%,0) scale(1.04)`;
 const Q=oran(dum);if(gor.duman&&iH){k=k===null?kis(Q):ara(k,kis(Q),y);I.boy();const z=1.02+.10*k,[w,h,x,yy]=ort(I.cv,innerWidth<innerHeight?.5:.46,.40,z);I.f('cek',w,h);I.f('kay',x,yy);I.f('T',T);I.f('k',.25+.75*yum(0,.7,k));I.f('M',fare.x,fare.y);I.ciz();}
 const W=oran(agc);if(gor.agac&&Ag&&aH===3){ap=ap===null||sakin?kis(W):ara(ap,kis(W),y);Ag.boy();const dar=innerWidth<innerHeight,z1=1.03+1.5*yum(.18,.60,ap),a=ort(Ag.cv,ara(dar?.6:.5,.615,yum(.1,.55,ap))+fx*.012,ara(.5,.60,yum(.1,.55,ap)),z1),b=ort(Ag.cv,(dar?.70:ara(.52,.60,yum(.4,1,ap)))+fx*.012,.5+fy*.012,1.04+(dar?0:.22)*yum(.4,1,ap));
  Ag.f('ka',...a);Ag.f('kb',...b);Ag.f('g',yum(.42,.59,ap));Ag.f('kr',22.6*kis((ap-.56)/.36));Ag.f('T',T);Ag.ciz();
  const o1=1-yum(.37,.45,ap),o2=yum(.56,.63,ap);g1.style.opacity=o1;g1.style.visibility=o1<.01?'hidden':'visible';g2.style.opacity=o2;g2.style.visibility=o2<.01?'hidden':'visible';}
 const Z=oran(res);if(Z>-1.6&&!sYuk&&Su){sYuk=true;yuk('g/resif.webp').then(a=>{Su.doku('A',a);sH=true});yuk('g/balik.webp').then(a=>{Bk.doku(a);sB=true})}
 if(gor.resif&&sH){rp=rp===null||sakin?kis(Z):ara(rp,kis(Z),y);Su.boy();const z=ort(Su.cv,.5+fx*.03,ara(.30,.62,yum(0,.9,rp)),1.28);Su.f('cek',z[0],z[1]);Su.f('kay',z[2],z[3]);Su.f('T',T);const cz=gg.resif2>0?ara(-.09,1.07,yum(0,1,gg.resif2)):ara(1.07,-.09,yum(0,1,gg.resif));Su.f('cz',cz);Su.ciz();
  if(sB){const r=Su.cv.getBoundingClientRect(),el=fare.t&&t-fare.t<2500&&r.top<innerHeight*.5&&r.bottom>innerHeight*.5?[fare.hx,(fare.hy*innerHeight-r.top)/innerHeight]:null;Bk.ciz(dt,T,yum(0,.7,rp),el,cz)}
  resy.style.opacity=yum(.26,.36,rp)*(1-yum(0,.22,gg.resif2));}
 const H=oran(hyv);if(H>-1.8&&!bzY&&Bz){bzY=true;yuk('g/bozkir.webp').then(a=>{Bz.boy();Bz.doku('A',a);bzH=true;Bz.cv.style.opacity=1});svd.forEach(v=>{v.preload='auto'})}
 if((gor.hayvan||H>-.12&&H<=0)&&bzH){hp=hp===null||sakin?H:ara(hp,H,y);Bz.boy();const R=kis(hp),iw=innerWidth,ih=innerHeight,dar=iw<ih,op=[];
  svd.forEach((v,i)=>{const f=(i?hp:Math.max(hp,-.3))*3-i,o=(i?yum(-.24,-.10,f):1)*(i<2?1-yum(1.06,1.2,f):1),kw=[Math.max(iw*1.0,ih*1.62),Math.max(iw*.94,ih*(dar?1.25:1.5)),Math.max(iw*1.0,ih*(dar?1.45:1.6))][i],hh=kw*ORT[i],a=dar?iw*.08:(iw-kw)/2,b=dar?ara(a,iw*.92-kw,i<2?1:.62):a;
   let x=ara(ara(iw*1.04,a,yum(-.22,.24,f)),b,kis((f-.2)/.55));if(i<2)x=ara(x,-kw*1.03,yum(.74,1.14,f));op[i]=o;Bz.f('k'+i,x/iw,kw/iw,1-hh/ih,hh/ih);
   if(o>.004){if(v.paused&&!window.__elle&&!sakin)v.play().catch(()=>{});if(v.readyState>1&&v.currentTime!==svz[i]){svz[i]=v.currentTime;Bz.doku('V'+i,v);svh[i]=1}}else if(!v.paused)v.pause();
   if(!svh[i])op[i]=0;goster(hyz[i],i<2?yum(i?-.02:-.3,i?.12:-.1,f)*(1-yum(.78,.90,f)):yum(-.02,.12,f))});
  const z=ort(Bz.cv,ara(.56,.44,R)+fx*.02+(sakin?0:.012*Math.sin(T*.05)),.5+fy*.01,1.22);Bz.f('cek',z[0],z[1]);Bz.f('kay',z[2],z[3]);Bz.f('T',T);Bz.f('op',...op);Bz.f('ak',yum(.60,.80,R));Bz.ciz();
 }else svd.forEach(v=>{if(!v.paused)v.pause()});
 const N1=oran(bgn);if(N1>-2.6&&!gnY&&Gn){gnY=true;Gn.gl.pixelStorei(Gn.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);for(const [n,d] of [['kumada','A'],['bayram','B'],['balikci','D']])yuk('g/'+n+'.webp').then(a=>{Gn.doku(d,a);if(++gnH===3)Gn.cv.style.opacity=1})}
 if(gor.bugun&&gnH===3){gp=gp===null||sakin?N1:ara(gp,N1,y);Gn.boy();const R=kis(gp),dar=innerWidth<innerHeight,a=ort(Gn.cv,(dar?.36:.5)+fx*.015,.5+fy*.012,1.03+.16*R),b=ort(Gn.cv,(dar?.344:.30)+fx*.015,.42+fy*.012,(dar?1.3:1.5)-(dar?.12:.34)*yum(.5,1,R));
  Gn.f('ka',...a);Gn.f('kb',...b);Gn.f('T',T);Gn.f('g',yum(.50,.68,R));Gn.f('bt',ara(dar?.52:.40,dar?.22:.12,kis((gp+.3)/.85)),.60+.05*R,dar?.13:.17);Gn.ciz();goster(bg1,yum(.06,.18,gp)*(1-yum(.46,.54,R)));goster(bg2,yum(.64,.74,R));}
 const V=oran(ker);if(gor.kervan||V>-.12&&V<=0){r0=r0===null?V:ara(r0,V,y);const R=kis(r0),iw=innerWidth,ih=innerHeight;
  // yol: sağ uç (çöl) -> sol uç (deniz)
  const g=yum(-.05,.88,R)*.35+kis(R*1.15)*.65,en=4*ih/1.0,vw=Math.min(1,iw/en),dar=iw<ih,bas=dar?.93:1-vw,son2=dar?.10:0,yx=ara(Math.min(bas,1-vw),son2,g);
  if(lH){L.boy();L.f('cek',vw,1);L.f('kay',yx,0);L.f('T',T);L.ciz();}
  const px=(yx)*en;dev1.style.transform=`translate3d(${(dar?.60:.52)*en-px*1.0+iw*.05}px,0,0)`;dev2.style.transform=`translate3d(${dar?son2*en-px+iw*.13:-px+(iw-dev2.offsetWidth)*.62}px,0,0)`;
  // kervan sağdan girer, ortada yürür, denizde sola yaklaşır
  const kw=Math.max(iw*1.18,ih*(dar?1.75:1.95)),x0=iw*(dar?1.05:.72),x1=dar?iw*.08-kw*.02:-iw*.03,x2=iw*(dar?.40:.37);
  kerv1(t,T,r0<.22?ara(x0,x1,yum(-.25,.22,r0)):ara(x1,x2,yum(.45,.86,R)),kw,R,[1,1,1]);
  const o=1-yum(.40,.49,R),o2=yum(.60,.70,R);y1.style.opacity=o;y1.style.visibility=o<.01?'hidden':'visible';y2.style.opacity=o2;y2.style.visibility=o2<.01?'hidden':'visible';
 }else{const f=alt3.getBoundingClientRect();if(f.top<innerHeight&&f.bottom>0){const iw=innerWidth,dar=iw<innerHeight,kw=iw*(dar?1.9:1.02),e=kis((innerHeight-f.top)/Math.min(f.height,innerHeight*1.2));kerv3(t,T,ara(iw*.75,dar?-iw*.35:-iw*.01,yum(.15,1,e)),kw,.5,[1.1,1,.88])}else if(!v.paused)v.pause()}
 const U=oran(yl);if(U>-.35){gezYukle();if(v2.preload!=='auto')v2.preload='auto'}
 if(gor.puntland||U>-.1&&U<=0){yp=yp===null||sakin?U:ara(yp,U,y);const N=YR.length,s=kis((yp-.05)/.86)*(N-.35),i=Math.min(N-1,Math.floor(s)),f=s-i,j=Math.min(N-1,i+1),gc=i===N-1?0:yum(.62,1,f)*.999;
  if(G&&Gb[i]!==undefined){G.boy();const ku=(m,x)=>{const r=YR[m],[w,h,a,b]=ort(G.cv,(innerWidth<innerHeight?r[1]:.5)+fx*.014,r[2]+fy*.012,1.03+.10*kis(x));return [w,h,a,b]};
   const tam=Gb[j]!==undefined;G.bag('A',Gb[i]);G.bag('B',tam?Gb[j]:Gb[i]);G.f('ka',...ku(i,(f+.38)/1.38));G.f('kb',...ku(j,(f-.62)/1.38));const o=m=>[YR[m][3],YR[m][4],YR[m][5],YR[m][6]];G.f('sa',...o(i));G.f('sb',...o(j));G.f('g',tam?gc:0);G.f('T',T);G.ciz();}
  dur.forEach((d,m)=>{const x=s-m,a=m?yum(-.12,.06,x):1,b=m===N-1?0:yum(.56,.72,x),o=a*(1-b);d.style.opacity=o;d.style.visibility=o<.01?'hidden':'visible';d.style.transform=`translate3d(0,${(1-a)*46-b*46}px,0)`});
  {const iw=innerWidth,ih=innerHeight,dar=iw<ih,kw=Math.max(iw*1.02,ih*(dar?1.05:1.5)),e=yum(.60,.95,f),x0=iw*(dar?.55:.62),x1=dar?-(kw-iw)*.10:-(kw-iw)*.5,x=yp<.05?ara(x0,x1,yum(-.16,.05,yp)):dar?ara(x1,-(kw-iw)*.92,kis((yp-.05)/.95)):x1;kerv2(t,T,x,kw,.6,KUM[i].map((c,m)=>ara(c,KUM[j][m],e)))}
  const yo=yum(.55,1,f);gemi.setAttribute('transform',`translate(${ara(kon[i][0],kon[j][0],yo).toFixed(1)} ${ara(kon[i][1],kon[j][1],yo).toFixed(1)})`);}else if(!v2.paused)v2.pause();
 ust.classList.toggle('git',iz.getBoundingClientRect().top<90);
 requestAnimationFrame(kare)}
requestAnimationFrame(kare);
})();
