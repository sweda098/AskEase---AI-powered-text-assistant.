import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RefreshCw, BookOpen, Heart, Briefcase, Lightbulb } from "lucide-react";

interface ActionSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
}

const actions = [
  { value: "rewrite", label: "Rewrite", icon: RefreshCw, description: "Make it clearer" },
  { value: "simplify", label: "Simplify", icon: BookOpen, description: "Use simpler words" },
  { value: "polite", label: "Make Polite", icon: Heart, description: "Add friendly tone" },
  { value: "professional", label: "Make Professional", icon: Briefcase, description: "Formal style" },
  { value: "explain", label: "Explain Clearly", icon: Lightbulb, description: "Break it down" },
];

export function ActionSelect({ value, onValueChange, disabled }: ActionSelectProps) {
  const selectedAction = actions.find(a => a.value === value);
  const Icon = selectedAction?.icon || RefreshCw;

  return (
    <Select value={value} onValueChange={onValueChange} disabled={disabled}>
      <SelectTrigger className="w-full bg-card border-border shadow-card hover:border-primary/50 transition-colors">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-primary" />
          <SelectValue placeholder="Select an action" />
        </div>
      </SelectTrigger>
      <SelectContent className="bg-card border-border shadow-soft">
        {actions.map((action) => {
          const ActionIcon = action.icon;
          return (
            <SelectItem
              key={action.value}
              value={action.value}
              className="cursor-pointer focus:bg-accent focus:text-accent-foreground"
            >
              <div className="flex items-center gap-3">
                <ActionIcon className="h-4 w-4 text-primary" />
                <div className="flex flex-col">
                  <span className="font-medium">{action.label}</span>
                  <span className="text-xs text-muted-foreground">{action.description}</span>
                </div>
              </div>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}
