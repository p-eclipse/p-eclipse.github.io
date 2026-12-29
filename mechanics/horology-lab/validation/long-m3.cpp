// Compile with clang++ -std=c++17 -O3 -ffp-contract=off. Input from seed.mjs.
// Active gear flanks and taut line eliminated exactly while reactions are compressive.
#include <cmath>
#include <chrono>
#include <sys/resource.h>
#include <cstdio>
#include <string>
#include <algorithm>
#include <cstdlib>
using namespace std;
constexpr double D=M_PI/180, pitch=6*D,
 gap=.00025, travel=.0098/480;
double A,T,drag;
double J,c,K,P, minForce[4]={1e9,1e9,1e9,1e9};
double axes[4], latest=0,prevTime=0,steady=0, precision=1e-8;

double work=0;
FILE* trace=nullptr;
struct State { double x,w,a,b,p,v; } s;
int beats=0, phase=0;
double margin=10, last=0, interval=0, peak=0, minimum=10, maximum=0, damp=0,loss=0;
double initial, worst=0, maxGap=0;
long long splits=0;
double energy(){return .5*(J*s.w*s.w+A*s.b*s.b+P*s.v*s.v)+2*K*pow(sin(s.p*.5),2)-T*s.x;}
void fail(const char* reason){fprintf(stderr,"%s beat %d\n",reason,beats);exit(1);}
void step(double t,double h){
 const int d=beats%2?-1:1;
 const double u=d*s.a;
 if(!phase && u>=-.85*D && d*s.b>0)phase=1;
 if(phase==1 && u>=1.15*D)phase=2;
 double slope=0,limit=phase==2?pitch:0;
 if(phase==1){
   double beta=d>0?1.1642825779603228:-3.5412960345896622;
   double distance=d>0?-11.184136750192465:11.152927821062018;
   double R=hypot(29.97,.045), angle=beta+s.a;
   double z=(distance+42.4264*sin(angle))/R;
   double origin=atan2(.045,29.97)+(d>0?42.5:132.5)*D;
   limit=angle-acos(z)-origin+(d<0?2*M_PI:0);
   slope=1+42.4264*cos(angle)/(R*sqrt(1-z*z));
 }
 double v=s.v-h*.5*(K*sin(s.p)+c*s.v)/P, w=s.w+h*T/J;
 // Project the free velocities onto the two fork stops and the pallet half-space.
 double freeGap=s.a-s.p+h*(s.b-v);
 double F=1/A+1/P, B=1/J+slope*slope/A;
 double violation=w-slope*s.b+(s.x-limit)/h;
 double L=max(0.,violation/B), fork=0;
 double offset=freeGap+h*slope*L/A;
 if(abs(offset)>gap){
   double e=(freeGap-copysign(gap,offset))/h;
   L=max(0.,(violation+slope*e/(A*F))/(B-slope*slope/(A*A*F)));
   fork=(e+slope*L/A)/F;
 }
 double nw=w-L/J, nb=s.b+(slope*L-fork)/A, nv=v+fork/P;
 double na=s.a+h*nb, np=s.p+h*nv, nx=s.x+h*nw;
 if(h>precision && ((!phase&&d*na>=-.85*D&&d*nb>0)||(phase==1&&d*na>=1.15*D)||(phase==2&&L>0))){
   splits++;step(t,h/2);step(t+h/2,h/2);return;
 }
 if(!isfinite(np)||abs(na)>3.5*D||abs(na-np)>gap+1e-9)fail("geometry");
 // Reconstruct the constraint reactions from upstream momentum balance.
 const double acc=(nw-s.w)/h;
 const double wire=.25*(9.81-travel*acc);
 const double mesh0=(wire*.0098-axes[0]*acc/480)/.048;
 const double mesh1=(mesh0*.006-axes[1]*acc/60)/.040;
 const double mesh2=(mesh1*.005-axes[2]*acc/7.5)/.0375;
 const double reactions[]={wire,mesh0,mesh1,mesh2};
 for(int i=0;i<4;i++){
   if(reactions[i]<0)fail("contact opened");
   minForce[i]=min(minForce[i],reactions[i]);
 }
 work+=.5*L*slope*(s.b+nb);
 maxGap=max(maxGap,max(0.,nx-limit-slope*(na-s.a))*.03);
 // Only differential impulse work counts as internal dissipation.
 loss+=.5*(L*(s.w+nw-slope*(s.b+nb))+fork*(s.b+nb-s.v-nv));
 damp+=h*c*(s.v*s.v+nv*nv)*.5;
 nv-=h*.5*(K*sin(np)+c*nv)/P;
 s={nx,nw,na,nb,np,nv};
 peak=max(peak,abs(np));
 if(phase==2&&L>0){
   margin=min(margin,min(d*na-.85*D,3.5*D-d*na));
   if(margin<=0)fail("capture");
   if(last)interval=max(interval,abs(t+h-last-1));
   last=t+h;
   latest=peak/D; maximum=max(maximum,peak);minimum=min(minimum,peak);peak=0;
   if(trace)fprintf(trace,"%d,%.10f,%.12g,%.12g\n",beats+1,last,work,abs(np));
   work=0;
   if((beats+1)%1000==0){
     if(prevTime>0)steady=(last-prevTime)/500;
     prevTime=last;
   }

   beats++;phase=0;s.x-=pitch;
   worst=max(worst,abs(initial-energy()+T*beats*pitch-damp-loss));
 }
}
struct Snapshot {
 State state;
 int count,mode;
 double lastTime,friction,contact;
};
Snapshot snapshot(){return {s,beats,phase,last,damp,loss};}
void restore(const Snapshot& z){
 s=z.state;beats=z.count;phase=z.mode;last=z.lastTime;damp=z.friction;loss=z.contact;
}
int main(int argc,char**argv){
 if(scanf("%lf%lf%lf%lf%lf%lf%lf",&J,&s.x,&s.w,&s.a,&s.b,&s.p,&s.v)!=7)return 2;
 if(scanf("%lf%lf%lf%lf%lf%lf%lf",&P,&K,&c,&axes[0],&axes[1],&axes[2],&axes[3])!=7)return 2;
 if(scanf("%lf%lf",&A,&drag)!=2)return 2;
 T=.25*9.81*travel*(1-drag);
 if(getenv("TIGHT"))precision=1e-9;
 if(getenv("TRACE")){trace=fopen(getenv("TRACE"),"w");if(!trace)fail("trace");}
 initial=energy();
 const long long scale=argc>2?atoll(argv[2]):1;
 if(scale<1 || scale>16)return 2;
 long long ticks=(argc>1?atoll(argv[1])*1000:691200000)*scale;
 const double dt=.001/scale;
 const bool extend=argc==5 && string(argv[4])=="extend";
 FILE* fp=argc>3?fopen(argv[3],extend?"rb":"w+b"):nullptr;
 if(argc>3&&!fp)fail("checkpoint file");
 if(extend){
   if(scale!=4 || fseek(fp,0,SEEK_END) || ftell(fp)!=69120*sizeof(Snapshot))fail("size");
   Snapshot end;
   if(fseek(fp,69119*sizeof(Snapshot),SEEK_SET)||fread(&end,sizeof end,1,fp)!=1)fail("checkpoint");
   restore(end);
   if(beats<690000||beats>700000)fail("invalid checkpoint");
   bool exported=false;
   for(long long i=691200000*scale;i<ticks;i++){
     step(i*dt,dt);
     double fall=.000005971875+(beats*pitch+s.x)*travel;
     if(!exported && fall>=1.5-3e-6 && phase==0){
       printf("{\"handoff\":%.10f,\"beats\":%d,\"fall\":%.17g,\"state\":[%.17g,%.17g,%.17g,%.17g,%.17g,%.17g]}\n",
         (i+1)*dt,beats,fall,s.x,s.w,s.a,s.b,s.p,s.v);
       exported=true;
     }
     if(fall>=1.5){
       printf("{\"limit_s\":%.7f,\"locks\":%d,\"fall_m\":%.12f}\n",(i+1)*dt,beats,fall);
       break;
     }
   }
 }
 for(long long i=extend?ticks:100*scale;i<ticks;i++){
   step(i*dt,dt);
   if(fp && (i+1)%(10000*scale)==0){
     auto z=snapshot();
     if(fwrite(&z,sizeof z,1,fp)!=1)fail("write");
   }
   double x=beats*pitch+s.x;
   if(.000005971875+x*travel>=1.5)fail("floor");
   if(i+1==12000*scale||(i+1)%(86400000*scale)==0||i+1==ticks){
     double t=(i+1)*dt;
     printf("{\"seconds\":%.3f,\"beats\":%d,\"error_s\":%.8f,\"fall_m\":%.10f,\"min_deg\":%.7f,\"max_deg\":%.7f,\"margin_deg\":%.8f,\"intervalError_s\":%.9f,\"maxLinearGapViolation_m\":%.4g,\"damping_J\":%.9g,\"contact_J\":%.9g,\"worstRelativeBalance\":%.6g,\"splits\":%lld}\n",t,beats,x/pitch-t,.000005971875+x*travel,minimum/D,maximum/D,margin/D,interval,maxGap,damp,loss,worst/(x*T),splits);
     fflush(stdout);
   }
 }

 if(trace){fclose(trace);trace=nullptr;}
 printf("{\"lastPeak\":%.9f,\"lastLock\":%.10f,\"period\":%.12f,\"minForceN\":[%.10g,%.10g,%.10g,%.10g]}\n",latest,last,steady,minForce[0],minForce[1],minForce[2],minForce[3]);
 if(fp && ticks>=691200000*scale){
   for(int index:{0,128,937,3904,8639,14542,32000,43054,60012,69118}){
     const auto start=chrono::steady_clock::now();
     Snapshot pair[2];
     if(fseek(fp,index*sizeof(Snapshot),SEEK_SET)||fread(pair,sizeof(Snapshot),2,fp)!=2)fail("read");
     restore(pair[0]);
     for(long long i=(index+1)*10000*scale;i<(index+2)*10000*scale;i++)step(i*dt,dt);
     const auto& z=pair[1];
     if(s.x!=z.state.x||s.w!=z.state.w||s.a!=z.state.a||s.b!=z.state.b||s.p!=z.state.p||s.v!=z.state.v||beats!=z.count||phase!=z.mode||last!=z.lastTime||damp!=z.friction||loss!=z.contact)fail("replay");
     double ms=chrono::duration<double,milli>(chrono::steady_clock::now()-start).count();
     printf("{\"at_s\":%d,\"recompute_ms\":%.4f}\n",10*(index+1),ms);
   }
   puts("{\"replayedIntervals\":10,\"identical\":true}");
 }
 if(fp)fclose(fp);
 struct rusage usage;
 if(getrusage(RUSAGE_SELF,&usage)==0)printf("{\"ru_maxrss\":%ld}\n",usage.ru_maxrss);
}
