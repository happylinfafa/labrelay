const fs=require('node:fs'), vm=require('node:vm');
const html=fs.readFileSync(process.argv[2]||'outputs/LabRelay.html','utf8');
const context=vm.createContext({});
vm.runInContext(html.split('<script>')[1].split('let visits=')[0]+';globalThis.api={demos,parseLoose,parseReview,series,band};',context);
const {demos,parseLoose,parseReview,series,band}=context.api;
const report={extraction:{},guards:{}};
const count=(bucket,key,pass)=>{const score=bucket[key]??={pass:0,total:0};score.total++;score.pass+=Number(pass);};
for(const demo of Object.values(demos))for(const [key,unit,low,high,values] of demo.rows){
 const value=values.at(-1), range=high===null?'≥'+low:low+'–'+high;
 const corpus=[
 ['CSV',[key,value,unit,low,high??'',''].join(',')],
 ['Reference label',key+' '+value+' '+unit+' Reference range '+range],
 ['Tabs and colon',key+':\t'+value+'\t'+unit+'\t'+range],
 ['Arrow marker',key+' '+value+' ↑ '+unit+' '+range],
 ['Pipe-separated',key+' | '+value+' | '+unit+' | '+range],
 ['Trailing comment',key+' '+value+' '+unit+' '+range+' See note'],
 ['Header noise','Laboratory report\n'+key+' '+value+' '+unit+' '+range]
 ];
 for(const [label,input] of corpus){
  const parsed=parseLoose(input);
  const row=parsed.rows.length===1?parseReview(parsed.rows[0])[key]:undefined;
  const fields=[row?.value===value,row?.unit===unit,row?.low===low,row?.high===high,row?.strict===''];
  count(report.extraction,label,fields.every(Boolean));
  for(const [i,name] of ['Value','Unit','Lower bound','Upper bound','Strictness'].entries())count(report.extraction,name,fields[i]);
  count(report.extraction,'Exact row match',fields.every(Boolean));
 }
 const visits=demo.dates.map((date,i)=>({date,results:{[key]:{value:values[i],unit,low,high,strict:''}}}));
 const vary=patch=>visits.map((v,i)=>i===1?{...v,results:{[key]:{...v.results[key],...patch}}}:v);
 for(const [test,pass] of [
  ['Baseline comparable',series(visits,key,true).comparable],
  ['Unit mismatch blocks trend',!series(vary({unit:unit+'!'}),key,true).comparable],
  ['Unit spelling normalized',series(vary({unit:unit.toUpperCase()}),key,true).comparable],
  ['Unconfirmed conditions block trend',!series(visits,key,false).comparable],
  ['Fewer than two values blocks trend',!series(visits.slice(0,1),key,true).comparable],
  ['Changed limit hides band, keeps trend',!series(vary({low:low-1}),key,true).shared&&series(vary({low:low-1}),key,true).comparable],
  ['Missing limits hide band',!series(vary({low:null,high:null}),key,true).shared],
  ['Equal inclusive band permits shading',series(visits,key,true).shared===(high!==null)],
  ['Strict upper boundary flagged',band({value:10,low:null,high:10,strict:'<'})==='Above report limit'],
  ['Inclusive upper boundary accepted',band({value:10,low:null,high:10,strict:''})==='Meets supplied limit']
 ])count(report.guards,test,pass);
}
console.log(JSON.stringify(report,null,2));

