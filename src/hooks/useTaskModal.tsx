"use client";

import { useEffect, useState } from "react";
import { useTaskStore } from "@/store/useTaskStore";
import { useCreateTask, useUpdateTask } from "./tasks";
import { ColumnId, ModalState, Task } from "@/types";
import { z } from "zod";

const taskSchema = z.object({
  title: z.string().min(1, "Title is required").max(100, "Max 100 characters"),
  description: z.string().max(500, "Max 500 characters"),
  column: z.string(),
  priority: z.string(),
  tags: z.array(z.string()).max(5),
});

const EMPTY_STATE: ModalState = {
  title: "",
  description: "",
  column: "backlog" as ColumnId,
  priority: "medium",
  tags: [],
  tagInput: "",
  errors: {},
};

export const useTaskModal = () => {
  const { taskModal, closeModal } = useTaskStore();
  const { open, mode, task, defaultColumn } = taskModal;

  const createTask = useCreateTask();
  const updateTask = useUpdateTask();

  const [state, setState] = useState<ModalState>(EMPTY_STATE);

  useEffect(() => {
    if (!open) return;

    if (mode === "edit" && task) {
      setState({
        title: task.title,
        description: task.description,
        column: task.column as ColumnId, // Cast to ColumnId
        priority: task.priority,
        tags: task.tags ?? [],
        tagInput: "",
        errors: {},
      });
    } else {
      setState({
        ...EMPTY_STATE,
        column: (defaultColumn ?? "backlog") as ColumnId,
      });
    }
  }, [open, mode, task, defaultColumn]);

  const updateField = <K extends keyof typeof state>(
    key: K,
    value: (typeof state)[K],
  ) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const validateTask = () => {
    const result = taskSchema.safeParse({
      title: state.title.trim(),
      description: state.description.trim(),
      column: state.column,
      priority: state.priority,
      tags: state.tags,
    });

    if (!result.success) {
      const formattedErrors: Record<string, string> = {};

      result.error.issues.forEach((err) => {
        const field = err.path[0];
        if (field) {
          formattedErrors[field as string] = err.message;
        }
      });

      setState((prev) => ({ ...prev, errors: formattedErrors }));
      return false;
    }

    setState((prev) => ({ ...prev, errors: {} }));
    return true;
  };

  const handleSubmit = async () => {
    if (!validateTask()) return;

    const payload = {
      title: state.title.trim(),
      description: state.description.trim(),
      column: state.column as ColumnId,
      priority: state.priority as Task["priority"],
      tags: state.tags,
    };

    if (mode === "create") {
      await createTask.mutateAsync(payload);
    } else if (task) {
      await updateTask.mutateAsync({
        id: task.id,
        ...payload,
      });
    }

    closeModal();
  };

  const handleAddTag = () => {
    const t = state.tagInput.trim().toLowerCase().replace(/\s+/g, "-");

    if (t && !state.tags.includes(t) && state.tags.length < 5) {
      setState((prev) => ({
        ...prev,
        tags: [...prev.tags, t],
        tagInput: "",
      }));
    }
  };

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleRemoveTag = (tag: string) => {
    setState((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  };

  const isLoading = createTask.isPending || updateTask.isPending;

  return {
    state,
    updateField,
    handleSubmit,
    handleAddTag,
    handleTagKeyDown,
    handleRemoveTag,
    isLoading,
    open,
    mode,
    closeModal,
  };
};
