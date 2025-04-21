import Badge, { BadgePool } from '@/components/UI/Badge';
import { Tool } from '@/types';

type ToolBadgesProps = {
  tools: Tool[];
};

const ToolBadges = ({ tools }: ToolBadgesProps) => {
  return (
    <BadgePool>
      {tools.map((tool) => (
        <Badge key={tool.name} icon={tool.icon} label={tool.name} />
      ))}
    </BadgePool>
  );
};

export default ToolBadges;
