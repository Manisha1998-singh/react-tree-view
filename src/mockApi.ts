import type { TreeItem } from "./types";

const generateId = () => Math.random().toString(36).slice(2);

export const loadChildren = (parentId: string): Promise<TreeItem[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: generateId(), label: `Child of ${parentId}` },
        { id: generateId(), label: `Another child of ${parentId}` },
      ]);
    }, 800);
  });
};
