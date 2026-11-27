// =====================================================================
// خلاص · Khlass — تصدير Excel (.xlsx) احترافي في المتصفح عبر ExcelJS
// رأس أخضر داكن بخط أبيض عريض، تجميد الرأس، autoFilter، عرض أعمدة، '#,##0 "DA"'، تواريخ dd/mm/yyyy،
// مجاميع بمعادلات SUM، اتجاه الورقة RTL للعربية و LTR للفرنسية.
// =====================================================================
(function(){
'use strict';
const LIB='https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js';
const GREEN='FF0B3D33',GOLD='FFF2B33D',LIGHT='FFEEF3F1';
const FILLS={green:'FFDDF5EC',amber:'FFFFEFD6',red:'FFFFE4E5',blue:'FFE3E9FF',gray:'FFEEF1F0'};
const FONTS={green:'FF0B7A5E',amber:'FFA35F00',red:'FFC22B30',blue:'FF2F4FC2',gray:'FF55626C'};
const thin={style:'thin',color:{argb:'FFD5DDDA'}};
const KhXlsx={
  MONEY:'#,##0 "DA"',DATE:'dd/mm/yyyy',INT:'0',
  load(){return window.ExcelJS?Promise.resolve():new Promise((ok,ko)=>{const s=document.createElement('script');s.src=LIB;s.onload=ok;s.onerror=()=>ko(new Error('ExcelJS'));document.head.appendChild(s)})},
  // ISO date / timestamp → Excel date (UTC midnight, so no day shift)
  d(v){if(!v)return null;const s=String(v).slice(0,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return null;const [y,m,dd]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,dd))},
  col(n){let s='';while(n>0){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=Math.floor((n-1)/26)}return s},
  ref(sheet,addr){return `'${String(sheet).replace(/'/g,"''")}'!${addr}`},
  // a data sheet: header row + rows + optional total row with SUM formulas
  // o: {rtl, start (header row, default 1), cols:[{h, w, fmt:'money'|'date'|'int'|null, sum:true}], rows:[[values]], total:'label', colors:{col:i, map:{value:'green'|...}}, rowColor:(row)=>'gray'|null}
  table(ws,o){
    const start=o.start||1,cols=o.cols,n=cols.length;
    cols.forEach((c,i)=>{ws.getColumn(i+1).width=c.w||14});
    const hr=ws.getRow(start);hr.values=cols.map(c=>c.h);hr.height=24;
    hr.eachCell(c=>{c.fill={type:'pattern',pattern:'solid',fgColor:{argb:GREEN}};c.font={bold:true,color:{argb:'FFFFFFFF'},size:11};c.alignment={vertical:'middle',horizontal:'center',wrapText:true};c.border={bottom:{style:'medium',color:{argb:GOLD}}}});
    const fmt=f=>f==='money'?KhXlsx.MONEY:f==='date'?KhXlsx.DATE:f==='int'?KhXlsx.INT:null;
    o.rows.forEach((r,ri)=>{const row=ws.getRow(start+1+ri);row.values=r;
      cols.forEach((c,ci)=>{const cell=row.getCell(ci+1),f=fmt(c.fmt);if(f)cell.numFmt=f;cell.border={bottom:thin};cell.alignment={vertical:'middle',horizontal:c.fmt==='money'||c.fmt==='int'?'right':c.fmt==='date'?'center':undefined,wrapText:!!c.wrap}});
      const rc=o.rowColor&&o.rowColor(r,ri);if(rc)row.eachCell({includeEmpty:true},c=>{c.font={color:{argb:FONTS[rc]},italic:rc==='gray',strike:rc==='gray'}});
      if(o.colors){const k=o.colors.map[r[o.colors.col]];if(k){const c=row.getCell(o.colors.col+1);c.fill={type:'pattern',pattern:'solid',fgColor:{argb:FILLS[k]}};c.font={bold:true,color:{argb:FONTS[k]}};c.alignment={horizontal:'center'}}}});
    const last=start+o.rows.length;let totalRow=null;
    if(o.total){totalRow=last+1;const tr=ws.getRow(totalRow);
      cols.forEach((c,ci)=>{const cell=tr.getCell(ci+1);
        if(ci===0)cell.value=o.total;
        else if(c.sum){const L=KhXlsx.col(ci+1),res=o.rows.reduce((a,r)=>a+(typeof r[ci]==='number'?r[ci]:0),0);cell.value=o.rows.length?{formula:`SUM(${L}${start+1}:${L}${last})`,result:res}:0;cell.numFmt=fmt(c.fmt)||KhXlsx.MONEY}
        cell.font={bold:true,color:{argb:GREEN}};cell.fill={type:'pattern',pattern:'solid',fgColor:{argb:LIGHT}};cell.border={top:{style:'medium',color:{argb:GREEN}},bottom:thin}})}
    ws.views=[{rightToLeft:!!o.rtl,state:'frozen',ySplit:start,xSplit:0,activeCell:KhXlsx.col(1)+(start+1)}];
    ws.autoFilter={from:{row:start,column:1},to:{row:Math.max(start,last),column:n}};
    return {start,first:start+1,last,totalRow}},
  // title block above a table (summary sheets)
  title(ws,lines,o={}){lines.forEach((tx,i)=>{const r=ws.getRow(i+1);r.getCell(1).value=tx;
      r.getCell(1).font=i===0?{bold:true,size:16,color:{argb:GREEN}}:{size:11,color:{argb:'FF55626C'},bold:i===1};r.height=i===0?26:18;if(o.span)ws.mergeCells(i+1,1,i+1,o.span)});},
  newBook(){const wb=new ExcelJS.Workbook();wb.creator='Khlass';wb.created=new Date();return wb},
  safeName(s){return String(s||'').trim().replace(/[\\/:*?"<>|]+/g,'').replace(/\s+/g,'-').slice(0,60)||'shop'},
  sheetName(s){return String(s).replace(/[\\/?*[\]:]/g,' ').slice(0,31)},
  async save(wb,filename){const buf=await wb.xlsx.writeBuffer();const blob=new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);return blob}
};
window.KhXlsx=KhXlsx;
})();
