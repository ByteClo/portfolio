const person = {
  firstName: "first-name",
  lastName: "last-name",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Dev",
  avatar: "/images/avatar.png",
  city: "US",
  location: "America/Chicago", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: (
    <>
      I occasionally write about design, technology, and share thoughts on the
      intersection of creativity and engineering.
    </>
  ),
};

const social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "mail@gmail.com",
    icon: "email",
    link: "mail@gmail.com",
  },
  {
    name: "+1 (xxx) xxx xxxx",
    icon: "phone",
    link: "tel:+xxxxxxxxxxx",
  },
  {
    name: "linkedin",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/first-name-last-name",
  },
  {
    name: "Github",
    icon: "github",
    link: "https://github.com",
  },
  {
    name: "Discord",
    icon: "discord",
    link: "https://discord.com",
  },
  // {
  //   name: 'Telegram',
  //   icon: 'telegram',
  //   link: '"https://t.me/@bLaze_ok',
  // },
];

const home = {
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <> Dev</>,
  subline: (
    <>
      Hi, I’m first-name last-name — xxxxx
    </>
  ),
};

const about = {
  label: "About",
  title: "About me",
  description: `Meet ${person.name}, ${person.role} from ${person.city}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I’m first-name last-name.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Pond",
        timeframe: "Oct 2023 - Present",
        role: "Senior Full Stack Developer",
        achievements: [
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
        ],
        images: [
          {
            src: "/images/projects/project-01/cover-01.png",
            alt: "Altos",
            width: 30,
            height: 15,
          },
        ],
      },
      {
        company: "Baidu, Inc",
        timeframe: "Nov 2020 – Aug 2023",
        role: "Senior Software Engineer",
        achievements: [
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
        ],
        images: [
          {
            src: "/images/projects/project-01/cover-02.png",
            alt: "Liongard",
            width: 30,
            height: 15,
          },
        ],
      },
      {
        company: "ByteDance",
        timeframe: "May 2020 – Sep 2020",
        role: "Intern Software Engineer",
        achievements: [
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
        ],
        images: [
          {
            src: "/images/projects/project-01/cover-03.png",
            alt: "Meltwater",
            width: 30,
            height: 15,
          },
        ],
      },
      {
        company: "Baidu, Inc",
        timeframe: "Jul 2019 - Nov 2019",
        role: "Intern Frontend Developer & Software Developer",
        achievements: [
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
          <>
            xxxx
          </>,
        ],
        images: [
          {
            src: "/images/projects/project-01/cover-04.png",
            alt: "Kandasoft",
            width: 30,
            height: 15,
          },
        ],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "University1",
        description: <>Master of Science in Software Engineering</>,
      },
      {
        name: "University2",
        description: <>Bachelor’s Degree in Software Engineering </>
      }
    ],
  },
  technical: {
    display: false, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Figma",
        description: (
          <>Able to prototype in Figma with Once UI with unnatural speed.</>
        ),
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-02.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Next.js",
        description: (
          <>Building next gen apps with Next.js + Once UI + Supabase.</>
        ),
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
};

const blog = {
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work = {
  label: "Work",
  title: "My projects",
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery = {
  label: "Gallery",
  title: "My photo gallery",
  description: `A photo collection by ${person.name}`,
  // Images from https://pexels.com
  images: [
    // {
    //   src: '/images/gallery/img-01.jpeg',
    //   alt: 'image',
    //   orientation: 'vertical',
    // },
    {
      src: "/images/gallery/img-02.jpeg",
      alt: "image",
      orientation: "horizontal",
    },

    {
      src: "/images/gallery/img-04.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/img-03.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/img-05.jpeg",
      alt: "image",
      orientation: "horizontal",
    },

    // {
    //   src: '/images/gallery/img-06.jpeg',
    //   alt: 'image',
    //   orientation: 'vertical',
    // },
    {
      src: "/images/gallery/img-07.jpeg",
      alt: "image",
      orientation: "horizontal",
    },
    // {
    //   src: '/images/gallery/img-08.jpeg',
    //   alt: 'image',
    //   orientation: 'vertical',
    // },
    {
      src: "/images/gallery/img-09.jpeg",
      alt: "image",
      orientation: "horizontal",
    },

    {
      src: "/images/gallery/img-10.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    // {
    //   src: '/images/gallery/img-11.jpeg',
    //   alt: 'image',
    //   orientation: 'vertical',
    // },
    {
      src: "/images/gallery/img-12.jpeg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/img-13.jpeg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/img-14.jpeg",
      alt: "image",
      orientation: "horizontal",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
