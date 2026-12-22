/* Phép tính thuần: ngày giờ, số buổi, việc cần làm, lương */
const pad2=n=>String(n).padStart(2,"0");
const iso=d=>d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate());
const today=()=>iso(new Date());
const toD=s=>{const[a,b,c]=s.slice(0,10).split("-").map(Number);return new Date(a,b-1,c)};
const addD=(s,n)=>{const d=toD(s);d.setDate(d.getDate()+n);return iso(d)};
const diffD=(a,b)=>Math.round((toD(b)-toD(a))/864e5);
const DAY=["CN","T2","T3","T4","T5","T6","T7"];
const fd=s=>s?DAY[toD(s).getDay()]+" "+s.slice(8,10)+"/"+s.slice(5,7)+(s.slice(0,4)!==today().slice(0,4)?"/"+s.slice(0,4):""):"";
const fdt=s=>s?(s.length>10?s.slice(11,16)+" ":"")+fd(s):"";
const money=n=>Math.round(n||0).toLocaleString("vi-VN")+" đ";
const num=s=>Number(String(s==null?"":s).replace(/[^\d]/g,""))||0;
const local=(s,tz)=>!s||s.length<16||!tz||tz==="Asia/Ho_Chi_Minh"?"":new Intl.DateTimeFormat("vi-VN",{timeZone:tz,weekday:"short",hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit"}).format(new Date(s+":00+07:00"));

/* Số buổi theo trang khóa học của phapngutroong.com, đọc ngày 22/12/2026. Mỗi chặng lớn gồm 2 nửa trên thang POS.
   A0-A2: 5 buổi phát âm + 20 + 20. Khóa luyện thi dùng cùng các chặng này rồi cộng buổi ôn thi. */
const WEB=[45,36,44,30];
const nua=(cfg,i)=>{const n=+cfg["wb"+(i+1)]||WEB[i],pa=i?0:5,d=pa+Math.ceil((n-pa)/2);return[d,n-d]};
function plan(c,cfg){
  const k=c.khoa,out={rows:[],n:0,warn:[]};
  if(!k)return out;
  const fixed=num(c.buoi);
  if(k==="phatam"){out.rows=[{t:"Phát âm - ngữ âm, kèm 10 video",n:15,p:"pa"}];}
  else if(BE[k]){const b=BE[k];out.rows=[{t:b[0]+", "+b[3]+" phút mỗi buổi",n:b[1],p:b[2]}];}
  else if(k==="tviet"){out.rows=[{t:"Tiếng Việt cho người Pháp, một khóa",n:30,p:""}];out.warn.push("Học phí khóa này trung tâm đang cập nhật.")}
  else{
    if(c.tu===""||c.tu==null||c.den===""||c.den==null){return out}
    const a=+c.tu,b=+c.den,thi=k!=="nentang",on=thi?+cfg.on||20:0;
    for(let i=0;i<4;i++){const lo=Math.max(a,2*i),hi=Math.min(b,2*i+2);if(hi<=lo)continue;
      const B=nua(cfg,i),n=(lo===2*i?B[0]:0)+(hi===2*i+2?B[1]:0);
      out.rows.push({t:PS[lo]+" → "+PS[hi],n,g:lo===0?"đã gồm 5 buổi phát âm":"",p:"n"+(i+1)})}
    if(b<=a&&!thi)out.warn.push("Trình độ mục tiêu cần cao hơn trình độ hiện tại.");
    if(thi)out.rows.push({t:"Luyện đề chuyên sâu, 2 bài thi thử",n:on,p:b<=2?"on2":b<=4?"on4":"on6"});
    if(b>6)out.warn.push("Khóa trên B2 tạm thời chưa bán đại trà. Hỏi chị My trước, hướng khách sang 1-1 theo sách riêng.");
    if(k==="delf")out.warn.push("Giới thiệu thêm TCF hoặc TEF để khách có nhiều lựa chọn.");
    out.gap=b-a;
  }
  out.sum=out.rows.reduce((s,r)=>s+r.n,0);out.n=fixed||out.sum;
  if(fixed&&fixed<15)out.warn.push("Trung tâm không bán lẻ dưới 15 buổi.");
  if(c.han){const m=diffD(today(),c.han);if(m>0&&m<92&&(out.gap||0)>=2)out.warn.push("Ca cấp tốc: còn "+m+" ngày mà trình độ còn cách mục tiêu từ một bậc trở lên. Sổ tay yêu cầu hạn chế nhận.")}
  Object.assign(out,sched(c,out.n));
  if(c.han&&out.end&&out.end>c.han)out.warn.push("Dự kiến học xong "+fd(out.end)+", sau hạn "+fd(c.han)+". Cần thêm buổi mỗi tuần hoặc lùi hạn.");
  return out;
}
function sched(c,n){
  const days=(c.thu||[]).map(Number),r={dates:[],per:days.length};
  if(!n||!days.length)return r;
  r.weeks=Math.ceil(n/days.length);
  const lui=num(c.lui);let d=c.bd||today(),i=0;r.guess=!c.bd;
  while(r.dates.length<n+lui&&i++<3000){if(days.includes(toD(d).getDay()))r.dates.push(d);d=addD(d,1)}
  const D=r.dates;r.first=D[0];r.end=D[D.length-1];r.mid=D[Math.ceil(D.length/2)-1];r.up=D[Math.max(0,D.length-3)];
  r.done=c.bd?Math.max(0,Math.min(n,D.filter(x=>x<today()).length-lui)):0;
  return r;
}
/* Học phí theo bảng giá. Giá sửa tay trong Cài đặt nằm ở cfg.giab, tính bằng đồng mỗi buổi. */
const giaB=(cfg,r,l)=>num(((cfg.giab||{})[r]||{})[l])||(GIA[r]?GIA[r][1+LK.indexOf(l)]*1000:0);
function hocPhi(c,p,cfg,l){
  let s=0;const L=[];for(const r of p.rows){const v=giaB(cfg,r.p,l);if(!v)return null;L.push({t:r.t,n:r.n,v,so:v*r.n});s+=v*r.n}
  if(!L.length)return null;
  /* Bảng giá ghi trọn A0-B2 lớp nhóm 31.050.000, lệch 45.000 so với cộng từng chặng */
  if(l==="nhom"&&L.length===4&&+c.tu===0&&+c.den===6&&s===31005000+5800000)s+=45000;
  const chot=!!p.sum&&p.n!==p.sum;if(chot)s=Math.round(s/p.sum*p.n/1000)*1000;
  const g=p.n>=50?Math.round(s*.05/1000)*1000:p.n>=30?300000:0;
  return{L,s,g,chot,ten:p.n>=50?"giảm 5% khi đóng 1 lần từ 50 buổi":p.n>=30?"giảm 300.000 đ khi đóng từ 30 buổi":""};
}
const nhip=k=>!k?0:["tcftp","tcfca","tcfirn","tef","delf"].includes(k)?3:k==="phatam"?0:2;

/* Việc cần làm sinh ra từ ngày tháng của khách */
function tasks(c,cfg){
  const T=[],t=today(),done=c.done||{},add=(k,d,ten,tpl,gap)=>{if(d&&!done[k])T.push({k,d,ten,tpl,gap,c})};
  if(c.tt==="khonghop")return T;
  const p=plan(c,cfg);
  (c.fb||[]).forEach(f=>{if(+f.sao<4&&!f.xl)add("fb"+f.id,f.ngay,"Phản hồi "+f.sao+" sao, liên hệ trong 12 giờ","hoitham",1)});
  if(c.hen)add("hen"+c.hen,c.hen.slice(0,10),"Tư vấn lại như đã hẹn"+(c.hen.length>10?" lúc "+c.hen.slice(11,16):""),"suynghi");
  if(c.tt!=="dangky"){
    const b=(c.tao||t).slice(0,10);
    add("tv",b,"Tư vấn, khai thác nhu cầu","khaithac",1);
    if(c.thu_ngay){const h=c.thu_ngay.slice(0,10);
      add("xep",addD(h,-2),"Mở nhóm học thử, nhờ chị My xếp giáo viên","moinhom",1);
      add("nhac"+h,addD(h,-1),"Nhắc lịch học thử "+fdt(c.thu_ngay),"nhacthu");
      add("fbthu"+h,h,"Xin nhận xét từ chị My, nhắn khách sau học thử","sauthu");
      add("chot"+h,addD(h,2),"Mời đăng ký sau học thử","fu4");
    }else if(!c.hen){add("fu2",addD(b,1),"Follow-up nhẹ hoặc mời học thử","fu2");add("fu3",addD(b,2),"Bổ sung thông tin khách băn khoăn","fu3");add("fu4",addD(b,3),"Mời đăng ký","fu4")}
  }else{
    const r=c.dk||t;
    add("hd",r,"Gửi thông tin cho chị Trang làm hợp đồng","hopdong");
    add("vh",r,"Chuyển bill cho kế toán, bàn giao vận hành xếp lớp","chuyenkhoan");
    if(c.hoc!=="baoluu"&&c.hoc!=="nghi"&&c.bd&&p.first){
      add("b1",p.first,"Hỏi thăm sau buổi đầu tiên, gửi khảo sát","buoi1");
      if(p.n>=4){add("giua",p.mid,"Hỏi thăm giữa khóa, gửi khảo sát","giua");add("up",p.up,"Tư vấn học tiếp, còn 2-3 buổi","taituc")}
      add("cuoi",p.end,"Gửi khảo sát cuối khóa","cuoi");add("dg",addD(p.end,2),"Xin đánh giá trên Page","danhgia");
      if(t>p.first&&t<p.end){const w=Math.floor(diffD(p.first,t)/7);add("w"+w,addD(p.first,w*7+3),"Hỏi thăm trong tuần","hoitham")}
    }
    if(c.thi)add("thi"+c.thi,addD(c.thi,1),"Hỏi thăm kết quả thi","hoithi");
  }
  (c.phi||[]).forEach(f=>{if(!f.ngay&&f.han)add("phi"+f.id+f.han,addD(f.han,-3),"Nhắc học phí "+money(f.so)+", hạn "+fd(f.han),"nhacphi")});
  return T.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
}
const own=c=>c.cua==="co"||(c.cua!=="khong"&&c.nguon!=="vong"&&c.nguon!=="tt");
function revenue(cs,m){const L=[];for(const c of cs)if(own(c))for(const f of c.phi||[])if(f.ngay&&f.ngay.slice(0,7)===m)L.push({c,so:num(f.so),ngay:f.ngay});return{L,sum:L.reduce((s,x)=>s+x.so,0)}}

/* Bảng lương part-time áp dụng từ 01/4/2026 */
function salary(r,cfg,x){
  const L=cfg.luong||LUONG;let i=0;for(let j=0;j<L.length;j++)if(r>=L[j][1])i=j;
  const[base,,pc]=L[i],hh=r*pc/100;let k=1,note="100% lương cứng + "+String(pc).replace(".",",")+"% doanh thu",tong;
  if(r<20000000){if(r>=18000000){k=.7;note="70% tổng lương (18-20 triệu)"}else if(r>=15000000){k=.5;note="50% tổng lương (15-18 triệu, cần xác nhận)"}else if(r>=7500000){k=.3;note="30% tổng lương (7,5-15 triệu)"}else{k=0;note="Mức cố định khi doanh thu dưới 7,5 triệu"}}
  tong=k?(base+hh)*k:200000;
  let th=0,tnext=null;for(const[a,b]of THUONG){if(r>=a)th=b;else if(!tnext)tnext=[a,b]}
  const them=num(x&&x.them),gross=tong+th+them,nguong=+cfg.nguongthue||2310000,thue=gross>=nguong?gross*.1:0;
  const steps=[7500000,15000000,18000000,20000000,...L.slice(1).map(l=>l[1])];
  return{muc:i+1,base,pc,hh,k,note,tong,th,them,gross,thue,net:gross-thue,next:steps.find(s=>s>r)||0,tnext};
}

/* ---------- Lịch và việc hằng ngày ---------- */
const LAP={ngay:"Hằng ngày",tt:"Thứ 2 đến thứ 6",tuan:"Hằng tuần"};
const NHAC={"0":"Đúng giờ","10":"Trước 10 phút","30":"Trước 30 phút","60":"Trước 1 giờ","1440":"Trước 1 ngày"};
const hitV=(v,d)=>d>=v.ngay&&(!v.lap?d===v.ngay:v.lap==="ngay"?true:v.lap==="tt"?![0,6].includes(toD(d).getDay()):toD(d).getDay()===toD(v.ngay).getDay());
/* Gom việc tự ghi, việc chăm khách, học thử và bài đăng thành một danh sách. Kèm việc trễ nếu khoảng ngày chứa hôm nay. */
function agenda(D,cfg,from,to){
  const t=today(),A=[],late=from<=t&&t<=to,ok=(d,x)=>(d>=from&&d<=to)||(late&&d<t&&!x);
  for(const v of D.v){if(!v.ngay)continue;
    if(!v.lap){const x=!!(v.done||{})[v.ngay];if(ok(v.ngay,x))A.push({d:v.ngay,gio:v.gio||"",ten:v.ten,phu:v.ghichu,loai:"viec",id:v.id,xong:x,nhac:v.nhac})}
    else for(let d=from<v.ngay?v.ngay:from;d<=to;d=addD(d,1))if(hitV(v,d))A.push({d,gio:v.gio||"",ten:v.ten,phu:v.ghichu,loai:"viec",id:v.id,xong:!!(v.done||{})[d],nhac:v.nhac,lap:v.lap})}
  for(const c of D.c){for(const x of tasks(c,cfg))if(ok(x.d))A.push({d:x.d,gio:"",ten:x.ten,phu:c.ten||"Chưa có tên",loai:"khach",id:c.id,k:x.k,tpl:x.tpl,c});
    if(c.thu_ngay&&c.tt!=="khonghop"){const d=c.thu_ngay.slice(0,10);if(d>=from&&d<=to)A.push({d,gio:c.thu_ngay.slice(11,16),ten:"Buổi học thử",phu:c.ten||"Chưa có tên",loai:"thu",id:c.id,nhac:"60",c})}}
  for(const p of D.p)if(p.tt!=="dang"&&p.ngay){const d=p.ngay.slice(0,10);if(ok(d))A.push({d,gio:p.ngay.slice(11,16),ten:"Đăng bài",phu:p.ten||"Bài chưa đặt tên",loai:"bai",id:p.id,nhac:"10"})}
  return A.sort((a,b)=>(a.d+(a.gio||"99")).localeCompare(b.d+(b.gio||"99")));
}
/* Tệp lịch .ics: chỉ ghi tên gọi của khách, không ghi số điện thoại */
function ics(D,cfg,days=60){
  const t=today(),end=addD(t,days),L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//So ech Troong//VI","CALSCALE:GREGORIAN","X-WR-CALNAME:Sổ ếch Troong","BEGIN:VTIMEZONE","TZID:Asia/Ho_Chi_Minh","BEGIN:STANDARD","DTSTART:19700101T000000","TZOFFSETFROM:+0700","TZOFFSETTO:+0700","TZNAME:+07","END:STANDARD","END:VTIMEZONE"];
  const q=s=>String(s||"").replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/([,;])/g,"\\$1"),n=s=>s.replace(/-/g,""),st=new Date().toISOString().replace(/[-:]|\.\d+/g,"");
  const ev=(uid,d,gio,ten,ghi,nhac,lap)=>{L.push("BEGIN:VEVENT","UID:"+uid+"@so-ech-troong","DTSTAMP:"+st);
    if(gio){const[h,m]=gio.split(":").map(Number),e=h*60+m+30,late=e>=1440;L.push("DTSTART;TZID=Asia/Ho_Chi_Minh:"+n(d)+"T"+pad2(h)+pad2(m)+"00","DTEND;TZID=Asia/Ho_Chi_Minh:"+n(late?addD(d,1):d)+"T"+pad2(Math.floor(e/60)%24)+pad2(e%60)+"00")}
    else L.push("DTSTART;VALUE=DATE:"+n(d),"DTEND;VALUE=DATE:"+n(addD(d,1)));
    if(lap)L.push("RRULE:FREQ="+(lap==="ngay"?"DAILY":"WEEKLY")+(lap==="tt"?";BYDAY=MO,TU,WE,TH,FR":""));
    L.push("SUMMARY:"+q(ten));if(ghi)L.push("DESCRIPTION:"+q(ghi));
    L.push("BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+q(ten),"TRIGGER:"+(gio?"-PT"+(+nhac||0)+"M":"PT8H"),"END:VALARM","END:VEVENT")};
  const goi=c=>c.goiten||(c.ten||"khách").trim().split(/\s+/).pop();
  for(const v of D.v){if(!v.ngay)continue;if(v.lap){let d=v.ngay;for(let i=0;i<8&&!hitV(v,d);i++)d=addD(d,1);ev(v.id,d,v.gio,v.ten,v.ghichu,v.nhac,v.lap)}else if(v.ngay>=t&&!(v.done||{})[v.ngay])ev(v.id,v.ngay,v.gio,v.ten,v.ghichu,v.nhac)}
  for(const a of agenda({v:[],c:D.c,p:D.p},cfg,t,end))if(a.d>=t)ev(a.id+"-"+(a.k||a.loai),a.d,a.gio,a.loai==="bai"?"Đăng bài: "+a.phu:a.ten+" ("+goi(a.c)+")","",a.nhac);
  L.push("END:VCALENDAR");
  return L.map(l=>{const c=[...l];let o=c.splice(0,24).join("");while(c.length)o+="\r\n "+c.splice(0,24).join("");return o}).join("\r\n")+"\r\n";
}
