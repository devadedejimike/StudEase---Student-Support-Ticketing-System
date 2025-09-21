import { cn } from "@/lib/utils";
import { Badge } from "./badge";

const statusConfig = {
  new: {
    label: "New",
    className:
      "bg-status-new/10 text-status-new border-status-new/20 hover:bg-status-new/20",
  },
  in_progress: {
    label: "In Progress",
    className:
      "bg-status-in-progress/10 text-status-in-progress border-status-in-progress/20 hover:bg-status-in-progress/20",
  },
  solved: {
    label: "Solved",
    className:
      "bg-status-solved/10 text-status-solved border-status-solved/20 hover:bg-status-solved/20",
  },
  closed: {
    label: "Closed",
    className:
      "bg-status-closed/10 text-status-closed border-status-closed/20 hover:bg-status-closed/20",
  },
};

export const StatusBadge = ({ status, className }) => {
  const config = statusConfig[status] || {
    label: "Unknown",
    className: "bg-gray-200 text-gray-600 border-gray-300",
  };

  return (
    <Badge variant="outline" className={cn(config.className, className)}>
      {config.label}
    </Badge>
  );
};
