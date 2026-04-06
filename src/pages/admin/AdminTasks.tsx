import { useState } from "react";
import { Plus, Trash2, Edit, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/store/useAppStore";

const pendingSubmissions = [
  {
    id: "s1",
    user: "@cryptoking",
    task: "Follow @BaseDrop on X",
    link: "https://x.com/...",
    time: "5 min ago",
  },
  {
    id: "s2",
    user: "@basemaxi",
    task: "Like the pinned post",
    link: "https://x.com/...",
    time: "12 min ago",
  },
  {
    id: "s3",
    user: "@degenfarmer",
    task: "Comment on the post",
    link: "https://x.com/...",
    time: "18 min ago",
  },
];

const AdminTasks = () => {
  const { tasks } = useAppStore();
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newReward, setNewReward] = useState("5");

  return (
    <div className="p-6 lg:p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">
            Task Management
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Create, edit, and manage platform tasks.
          </p>
        </div>
        <Button
          onClick={() => setShowCreate(!showCreate)}
          className="gap-2 gradient-primary border-0"
        >
          <Plus className="w-4 h-4" /> New Task
        </Button>
      </div>

      {showCreate && (
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="text-sm font-semibold text-foreground">
            Create New Task
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              placeholder="Task title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="bg-secondary border-border"
            />
            <Input
              placeholder="Base reward (BD pts)"
              type="number"
              value={newReward}
              onChange={(e) => setNewReward(e.target.value)}
              className="bg-secondary border-border"
            />
          </div>
          <div className="flex gap-2">
            <Button className="gradient-primary border-0 text-xs">
              Create Task
            </Button>
            <Button
              variant="ghost"
              className="text-xs"
              onClick={() => setShowCreate(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Active tasks */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-foreground">
          Active Tasks ({tasks.length})
        </h2>
        <div className="grid gap-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="rounded-xl border border-border bg-card p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {task.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {task.baseReward} BD pts base reward
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <Edit className="w-4 h-4 text-muted-foreground" />
                </button>
                <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <Trash2 className="w-4 h-4 text-destructive" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pending submissions */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <Clock className="w-4 h-4 text-yellow-400" /> Pending Submissions (
          {pendingSubmissions.length})
        </h2>
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                  User
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                  Task
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                  Submitted
                </th>
                <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {pendingSubmissions.map((sub) => (
                <tr
                  key={sub.id}
                  className="border-b border-border/50 hover:bg-secondary/20 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-foreground">
                    {sub.user}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {sub.task}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    {sub.time}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        className="h-7 text-xs gradient-primary border-0"
                      >
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-7 text-xs text-destructive"
                      >
                        Reject
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminTasks;
