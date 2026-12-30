import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Nexora',
  description: 'Documentation for Nexora — AI-powered local computer execution.',
  cleanUrls: true,
  base: '/nexora-docs/',
  themeConfig: {
    logo: undefined,
    nav: [
      { text: 'Guide', link: '/overview' },
      { text: 'Security', link: '/permissions-and-security' },
      { text: 'Nexora', link: 'https://nexora.echowavs.com' }
    ],
    sidebar: [
      {
        text: 'Introduction',
        items: [
          { text: 'Overview', link: '/overview' },
          { text: 'Core concepts', link: '/core-concepts' },
          { text: 'Getting started', link: '/getting-started' }
        ]
      },
      {
        text: 'Using Nexora',
        items: [
          { text: 'Devices and connectivity', link: '/devices-and-connectivity' },
          { text: 'Tasks and execution', link: '/tasks-and-execution' },
          { text: 'AI client connections', link: '/api-reference' }
        ]
      },
      {
        text: 'Reference',
        items: [
          { text: 'Permissions and security', link: '/permissions-and-security' },
          { text: 'Platform support', link: '/platforms' },
          { text: 'Troubleshooting', link: '/troubleshooting' },
          { text: 'FAQ', link: '/faq' }
        ]
      }
    ],
    search: {
      provider: 'local'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/ECHOWAVS-LAB/nexora-docs' }
    ],
    footer: {
      message: 'Built for clarity, transparency, and user control.',
      copyright: 'Copyright © Echo Wavs Lab'
    }
  }
})
