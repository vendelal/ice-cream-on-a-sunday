const path = require('path')

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions
  const blogPostTemplate = path.resolve('./src/templates/blog-post.js')
  const result = await graphql(`
    {
      allContentfulRecipePost(limit: 100) {
        edges {
          node {
            slug
          }
        }
      }
    }
  `)

  if (result.errors) {
    throw result.errors
  }

  result.data.allContentfulRecipePost.edges.forEach((edge) => {
    createPage({
      path: edge.node.slug,
      component: blogPostTemplate,
      context: {
        slug: edge.node.slug,
      },
    })
  })
}
