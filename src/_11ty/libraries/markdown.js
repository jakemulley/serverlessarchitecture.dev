const slugify = require('slugify')
const markdownIt = require('markdown-it')
const markdownItAnchor = require('markdown-it-anchor')

const markdown = markdownIt({
  html: true,
  linkify: true,
  typographer: true
}).use(markdownItAnchor, {
  slugify (string) {
    return slugify(string, {
      lower: true
    })
  }
})

// Preserve bare-domain links, which markdown-it 15 disables by default.
markdown.linkify.set({ fuzzyLink: true })

module.exports = markdown
