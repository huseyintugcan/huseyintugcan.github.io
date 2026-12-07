// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "news-my-personal-academic-website-has-been-updated",
          title: 'My personal academic website has been updated.',
          description: "",
          section: "News",},{id: "news-we-submitted-a-paper-to-the-control-engineering-practise-paper",
          title: 'We submitted a paper to the Control Engineering Practise. Paper',
          description: "",
          section: "News",},{id: "news-i-presented-our-paper-in-ieee-conference-on-telepresence-2026-bristol-uk-paper",
          title: 'I presented our paper in IEEE Conference on Telepresence 2026, Bristol, UK. Paper...',
          description: "",
          section: "News",},{id: "news-we-submitted-a-paper-to-the-european-control-conference-ecc-2027",
          title: 'We submitted a paper to the European Control Conference (ECC) 2027.',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%75%65%73%65%79%69%6E.%64%69%6E%63@%74%75%77%69%65%6E.%61%63.%61%74", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/hüseyin-tuğcan-dinç-87968611a", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=6uWYo2gAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
