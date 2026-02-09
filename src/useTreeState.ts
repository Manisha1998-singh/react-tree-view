import { useState } from "react";
import type { TreeItem } from "./types";
import {
  findNode,
  removeNode,
  updateNode,
  toggleExpand,
  addNodeToTree,
  addChildrenToTree,
} from "./utils/treeHelpers";
import { loadChildren } from "./mockApi";

export const useTreeState = () => {
  const [tree, setTree] = useState<TreeItem[]>([
    { id: "1", label: "Root 1", children: [] },
    { id: "2", label: "Root 2", children: [] },
  ]);

  const toggleNode = async (id: string) => {
    const node = findNode(tree, id);
    if (!node) return;

    let updatedTree = tree;

    if (!node.children) {
      const children = await loadChildren(id); // async load
      updatedTree = addChildrenToTree(tree, id, children); // add children immutably
    }

    setTree(toggleExpand(updatedTree, id));
  };

  const addNode = (parentId: string, label: string) => {
    const newNode: TreeItem = { id: crypto.randomUUID(), label, children: [] };
    setTree((prev) => addNodeToTree(prev, parentId, newNode));
  };

  const deleteNode = (id: string) =>
    setTree((prev) => removeNode(prev, id).tree);

  const renameNode = (id: string, label: string) =>
    setTree((prev) => updateNode(prev, id, label));

  return { tree, toggleNode, addNode, deleteNode, renameNode, setTree };
};
