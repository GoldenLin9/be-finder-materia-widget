// load the reusable legacy webpack config from materia-widget-dev
const path = require('path')
const srcPath = path.join(process.cwd(), 'src')
const widgetWebpack = require('materia-widget-development-kit/webpack-widget')
const entries = widgetWebpack.getDefaultEntries()

delete entries['creator']

entries['player'] = [
	path.join(srcPath, 'player.html'),
	path.join(srcPath, 'player.scss'),
	path.join(srcPath, 'player.coffee')
]

let options = {
	entries: entries,
}

module.exports = widgetWebpack.getLegacyWidgetBuildConfig(options)