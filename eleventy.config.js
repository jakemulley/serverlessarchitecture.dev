module.exports = eleventyConfig => {
  // Layout aliases
  for (const name of ['home', 'page', 'list']) {
    eleventyConfig.addLayoutAlias(name, `layouts/${name}.njk`)
  }

  // Passthroughs
  eleventyConfig.addPassthroughCopy('./src/CNAME')
  eleventyConfig.addPassthroughCopy('./src/robots.txt')

  // Watch targets
  eleventyConfig.addWatchTarget('./src/**/*.uml')

  // Transforms
  eleventyConfig.addTransform('css', require('./src/_11ty/transforms/css'))
  eleventyConfig.addTransform('html', require('./src/_11ty/transforms/html'))

  // Shortcodes
  eleventyConfig.addShortcode('now', require('./src/_11ty/shortcodes/now'))
  eleventyConfig.addShortcode('icon', require('./src/_11ty/shortcodes/icon'))
  eleventyConfig.addAsyncShortcode('asyncUml2Svg', require('./src/_11ty/shortcodes/uml-to-svg'))

  // Plugins
  eleventyConfig.addPlugin(require('@11ty/eleventy-navigation'))
  eleventyConfig.addPlugin(require('@11ty/eleventy-plugin-inclusive-language'))
  eleventyConfig.addPlugin(require('eleventy-plugin-toc'), {
    tags: ['h2'],
    wrapperClass: 'prose-ol:pl-0 prose-li:list-none prose-li:pl-0'
  })

  // Libraries
  eleventyConfig.setLibrary('md', require('./src/_11ty/libraries/markdown'))

  return {
    dir: {
      input: './src',
      output: './docs'
    },
    markdownTemplateEngine: 'njk'
  }
}
