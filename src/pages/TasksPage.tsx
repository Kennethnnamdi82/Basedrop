import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Repeat,
  Users,
  Twitter,
  CheckCircle,
  Send,
} from "lucide-react";
import { useAppStore, TIER_MULTIPLIERS } from "@/store/useAppStore";
import TierBadge from "@/components/TierBadge";
import { useToast } from "@/hooks/use-toast";

const iconMap: Record<string, React.ElementType> = {
  twitter: Twitter,
  heart: Heart,
  message: MessageCircle,
  repeat: Repeat,
  users: Users,
};

const TasksPage = () => {
  const { tasks, tier, submitTask, getTierMultiplier } = useAppStore();
  const { toast } = useToast();
  const [links, setLinks] = useState<Record<string, string>>({});
  const multiplier = getTierMultiplier();

  const handleSubmit = (taskId: string, baseReward: number) => {
    const link = links[taskId];
    if (!link || !link.startsWith("http")) {
      toast({
        title: "Invalid Link",
        description: "Please paste a valid URL.",
        variant: "destructive",
      });
      return;
    }
    submitTask(taskId, link);
    toast({
      title: "✅ Task Completed!",
      description: `You earned ${Math.round(baseReward * multiplier)} BD points!`,
    });
  };

  return (
    <main className="px-4 pt-6 safe-bottom space-y-5">
      <header>
        <h1 className="text-2xl font-heading font-bold">Tasks</h1>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-sm text-muted-foreground">Tier bonus:</p>
          <TierBadge tier={tier} size="sm" />
          <span className="text-sm font-heading font-semibold text-neon-cyan">
            {multiplier}x
          </span>
        </div>
      </header>

      <div className="space-y-3" role="list">
        <AnimatePresence>
          {tasks.map((task, i) => {
            const Icon = iconMap[task.icon] || Twitter;
            return (
              <motion.article
                key={task.id}
                role="listitem"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="gradient-card rounded-xl p-4 border border-border space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-sm">
                        {task.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {task.description}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-heading font-bold text-neon-cyan whitespace-nowrap">
                    +{Math.round(task.baseReward * multiplier)} pts
                  </span>
                </div>

                {task.completed ? (
                  <div className="flex items-center gap-2 text-green-400 bg-green-400/10 rounded-lg px-3 py-2">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">Completed</span>
                  </div>
                ) : (
                  <form
                    className="flex gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSubmit(task.id, task.baseReward);
                    }}
                  >
                    <label className="sr-only" htmlFor={`link-${task.id}`}>
                      Task link for {task.title}
                    </label>
                    <input
                      id={`link-${task.id}`}
                      type="url"
                      placeholder="Paste your link..."
                      value={links[task.id] || ""}
                      onChange={(e) =>
                        setLinks({ ...links, [task.id]: e.target.value })
                      }
                      className="flex-1 bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring transition-colors"
                    />
                    <motion.button
                      type="submit"
                      className="gradient-primary rounded-lg px-4 py-2 text-primary-foreground hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      whileTap={{ scale: 0.95 }}
                      aria-label={`Submit ${task.title}`}
                    >
                      <Send className="w-4 h-4" />
                    </motion.button>
                  </form>
                )}
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </main>
  );
};

export default TasksPage;
