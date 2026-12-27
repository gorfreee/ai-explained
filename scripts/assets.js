// Keep the static HTML usable without a build while invalidating stale Pages assets.
const fs = require('node:fs');
const {createHash} = require('node:crypto');

function versionAssets(html) {
  return html.replace(/((?:src|href)=")((?:js|css)\/[\w.-]+\.(?:js|css))(?:\?v=[a-f0-9]+)?"/g,
    (_,attr,file)=>{
      const version=createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0,12);
      return attr+file+'?v='+version+'"';
    });
}
if(require.main===module) fs.writeFileSync('index.html',versionAssets(fs.readFileSync('index.html','utf8')));
module.exports = {versionAssets};
