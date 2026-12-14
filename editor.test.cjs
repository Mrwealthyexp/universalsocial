const assert = require('node:assert/strict')
const fs = require('node:fs')
const html = fs.readFileSync('public/index.html','utf8')
const elements = Object.fromEntries([...html.matchAll(/ id="(\w+)"/g)].map(m => [m[1], {value:''}]))
global.document = {getElementById: id => elements[id]}
require('./public/editor.js')
assert.equal(elements.copy.disabled, true)
elements.post.value = '   '
elements.post.oninput()
assert.equal(elements.save.disabled, true)
elements.post.value = '🌍'
elements.post.oninput()
assert.equal(elements.count.textContent, '1 character')
assert.equal(elements.copy.disabled, false)
