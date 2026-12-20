const plugins = [
  require('@tailwindcss/postcss')({
    optimize: process.env.ELEVENTY_ENV === 'production'
  })
]

const postcss = require('postcss')(plugins)

module.exports = async function (content) {
  if ((this.page.outputPath || '').endsWith('.css')) {
    const { css } = await postcss.process(content, {
      from: this.page.inputPath
    })

    return css
  }

  return content
}
