"use client";
import React, { useState } from "react";
import { Trash2, Plus, Clock } from "lucide-react";
import { Routines, Task } from "../app/types";
import { PixelButton, PixelCard } from "./PixelUi";

interface Props {
  routines: Routines;
  setRoutines: (routines: Routines) => void;
}

export default function RoutineEditor({ routines, setRoutines }: Props) {
  const [activeTab, setActiveTab] = useState<"weekday" | "weekend">("weekday");

  /**
   * FIX: Property 'map' does not exist on type '{}'
   * We use (routines[activeTab] as Task[]) to tell TypeScript explicitly
   * that this is the array of tasks defined in your interface.
   */
  const updateTask = (
    id: number,
    field: keyof Task,
    value: string | number,
  ) => {
    const currentTasks = routines[activeTab] as Task[];

    const updated = currentTasks.map((t: Task) =>
      t.id === id ? { ...t, [field]: value } : t,
    );

    setRoutines({ ...routines, [activeTab]: updated });
  };

  /**
   * FIX: Cannot find name 'Date'
   * Ensure "use client" is at the top. The global Date object is
   * available in the browser context.
   */
  const addTask = () => {
    const currentTasks = routines[activeTab] as Task[];
    const newTask: Task = {
      id: Date.now(),
      time: "12:00 – 1:00",
      task: "New Quest",
      category: "routine",
      xp: 10,
      priority: "medium",
    };

    setRoutines({
      ...routines,
      [activeTab]: [...currentTasks, newTask],
    });
  };

  const deleteTask = (id: number) => {
    const currentTasks = routines[activeTab] as Task[];
    const filtered = currentTasks.filter((t: Task) => t.id !== id);
    setRoutines({ ...routines, [activeTab]: filtered });
  };

  return (
    <div className="space-y-6">
      <PixelCard title="Quest Configuration">
        {/* Tab Selection */}
        <div className="flex gap-2 mb-6">
          <PixelButton
            variant={activeTab === "weekday" ? "primary" : "outline"}
            onClick={() => setActiveTab("weekday")}
            className="flex-1"
          >
            Weekdays
          </PixelButton>
          <PixelButton
            variant={activeTab === "weekend" ? "primary" : "outline"}
            onClick={() => setActiveTab("weekend")}
            className="flex-1"
          >
            Weekends
          </PixelButton>
        </div>

        {/* Task List */}
        <div className="space-y-4">
          {(routines[activeTab] as Task[]).map((task) => (
            <div
              key={task.id}
              className="flex flex-col md:flex-row gap-3 p-4 border-4 border-black bg-gray-50 shadow-[inset_4px_4px_0px_0px_rgba(0,0,0,0.1)]"
            >
              <div className="flex items-center gap-2 md:w-1/3">
                <Clock size={14} />
                <input
                  className="w-full bg-white border-2 border-black p-1 text-[8px] font-mono outline-none focus:bg-yellow-50"
                  value={task.time}
                  onChange={(e) => updateTask(task.id, "time", e.target.value)}
                />
              </div>
              <input
                className="flex-1 bg-white border-2 border-black p-1 text-[10px] font-mono font-bold outline-none focus:bg-yellow-50"
                value={task.task}
                onChange={(e) => updateTask(task.id, "task", e.target.value)}
              />
              <div className="flex items-center gap-2">
                <span className="text-[8px] font-black">XP</span>
                <input
                  type="number"
                  className="w-16 bg-white border-2 border-black p-1 text-[8px] outline-none"
                  value={task.xp}
                  onChange={(e) =>
                    updateTask(task.id, "xp", parseInt(e.target.value) || 0)
                  }
                />
                <button
                  onClick={() => deleteTask(task.id)}
                  className="bg-red-500 border-2 border-black p-1 text-white hover:bg-red-600 active:translate-y-0.5 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}

          <PixelButton
            variant="outline"
            className="w-full border-dashed opacity-70 hover:opacity-100"
            onClick={addTask}
          >
            <Plus size={16} /> Add Quest
          </PixelButton>
        </div>
      </PixelCard>
    </div>
  );
}
