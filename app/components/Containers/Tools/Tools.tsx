import React from 'react';

import Section from '@/components/Layout/Section';
import SectionHeader from '@/components/UI/Typography/SectionHeader';
import SectionSubheader from '@/components/UI/Typography/SectionSubheader';
import Badge, { BadgePool } from '@/components/UI/Badge';

import toolsData from './toolsData';

const Tools = () => {
  return (
    <Section isNarrow>
      <SectionHeader>Tools</SectionHeader>

      <p>
        I use a versatile set of tools to help build efficient, maintainable
        interfaces and design systems. My stack includes modern frontend
        frameworks, UI design tools, prototyping software, and version control —
        plus a few legacy platforms I&apos;ve wrangled along the way.
      </p>

      <div>
        {Object.entries(toolsData).map(([type, tools]) => (
          <div key={type}>
            <SectionSubheader>{type}</SectionSubheader>
            <BadgePool>
              {tools.map((tool) => (
                <Badge key={tool.name} icon={tool.icon} label={tool.name} />
              ))}
            </BadgePool>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Tools;
