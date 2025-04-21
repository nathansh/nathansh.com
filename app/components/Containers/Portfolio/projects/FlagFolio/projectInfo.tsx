import { Project } from '@/types';
import { FaSwift, FaTiktok, FaReact } from 'react-icons/fa';
import { GrSwift } from 'react-icons/gr';
import { SiSketch } from 'react-icons/si';

const projectInfo: Project = {
  name: 'FlagFolio',
  link: 'https://flagfolio.app',
  logo: '/projects/flagfolio/flagfolio-icon.gif',
  appTreatment: true,
  images: ['/projects/flagfolio/flagfolio-screenshot.gif'],
  tools: [
    {
      name: 'Swift',
      icon: GrSwift,
    },
    {
      name: 'SwiftUI',
      icon: FaSwift,
    },
    {
      name: 'UX/UI Design',
      icon: SiSketch,
    },
    {
      name: 'Social Media Marketing',
      icon: FaTiktok,
    },
    {
      name: 'React',
      icon: FaReact,
    },
  ],
  info: (
    <>
      <p>
        FlagFolio is a solo project where I handled everything from design and
        development to research and marketing. Built with Swift and SwiftUI, the
        app is designed for flag enthusiasts and those curious about
        vexillology. It features a split-view interface with a world map and a
        searchable flag database, offering detailed entries with technical
        symbols and historical context.
      </p>
      <p>
        I also designed and implemented interactive features like home screen
        flag widgets and a quiz to help users learn in a playful way. Beyond
        development, I conducted extensive research and wrote original content
        explaining flag meanings and design elements. To support launch, I
        created a marketing site and ran a successful social media campaign on
        TikTok.
      </p>
    </>
  ),
};

export default projectInfo;
