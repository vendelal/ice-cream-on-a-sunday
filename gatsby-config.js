module.exports = {
  siteMetadata: {
    title: 'Ice Cream on a Sunday',
    author: 'Vendela Larsson',
    description: 'A blog about ice cream.',
  },
  pathPrefix: '/gatsby-starter-blog',
  plugins: [
    {
      resolve: 'gatsby-source-contentful',
      options: {
        spaceId: 'ifq7gjg2x33g',
        accessToken:
          '587f19dc563501836bdf746a63164996fae79b1feab6ca085dd46ee1ed57b4f0',
      },
    },
    `gatsby-plugin-image`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-google-analytics`,
      options: {
        trackingId: `UA-143010707-1`,
        anonymize: true,
      },
    },
    `gatsby-plugin-netlify`,
    `gatsby-plugin-offline`,
    `gatsby-plugin-react-helmet`,
    {
      resolve: 'gatsby-plugin-typography',
      options: {
        pathToConfigModule: 'src/utils/typography',
      },
    },
  ],
}
