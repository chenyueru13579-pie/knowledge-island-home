const fs=require('node:fs'),assert=require('node:assert/strict')
const manifest=require('./manifest.json'),versions=require('./versions.json')
assert.equal(versions[manifest.version],manifest.minAppVersion)
assert.match(manifest.version,/^\d+\.\d+\.\d+$/)
assert.equal(manifest.id,'knowledge-island-home')
const api={Plugin:class{},ItemView:class{},Modal:class{},PluginSettingTab:class{},TFolder:class{},TFile:class{}}
const code=fs.readFileSync(__dirname+'/main.js','utf8')
const {restoreSettings,diaryPath,writeJournal,sceneAt}=new Function('module','require',code+';return {restoreSettings,diaryPath,writeJournal,sceneAt}')({},name=>{assert.equal(name,'obsidian');return api})
const p={app:{vault:{},internalPlugins:{getPluginById:()=>({enabled:false})}},s:restoreSettings(null),t:(a,b)=>b}
const d={format:k=>k==='YYYY-MM-DD'?'2026-01-02':'other'}
assert.equal(p.s.welcomed,false)
assert.equal(diaryPath(p,d),'Journal/2026-01-02.md')
p.app.internalPlugins={getPluginById:()=>({enabled:true,instance:{options:{folder:'test'}}})}
assert.equal(diaryPath(p,d),'test/2026-01-02.md')
p.s.exclude=['test']
assert.equal(diaryPath(p,d),null)
p.s.exclude=[]
assert.equal(restoreSettings({layout:2}).layout,2)
for(let month=0;month<12;month++)for(let h=0;h<24;h++){
 assert.equal(sceneAt({},new Date(2026,month,1,h)).key,(h<6||h>=18?'night':'day')+'330001112223'[month])
}
;(async()=>{
 for(const getPluginById of [null,()=>{throw Error('unavailable')},()=>({enabled:true}),()=>({enabled:true,instance:{options:{folder:123}}})]){
  p.app.internalPlugins={getPluginById}
  assert.equal(diaryPath(p,d),null)
  await assert.rejects(writeJournal(p,'test',d),/Check the journal/)
 }
 console.log('PASS')
})().catch(e=>{console.error(e);process.exitCode=1})
