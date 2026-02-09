import type { TreeItem } from "../types";

// Find a node by id
export function findNode(nodes: TreeItem[], id: string): TreeItem | undefined {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findNode(node.children, id);
      if (found) return found;
    }
  }
  return undefined;
}

// Add single child node
export function addNodeToTree(
  nodes: TreeItem[],
  parentId: string,
  newNode: TreeItem,
): TreeItem[] {
  return nodes.map((node) => {
    if (node.id === parentId) {
      const children = node.children ? [...node.children, newNode] : [newNode];
      return { ...node, children, isExpanded: true };
    } else if (node.children) {
      return {
        ...node,
        children: addNodeToTree(node.children, parentId, newNode),
      };
    } else {
      return node;
    }
  });
}

// Add multiple children
export function addChildrenToTree(
  nodes: TreeItem[],
  parentId: string,
  newChildren: TreeItem[],
): TreeItem[] {
  return nodes.map((node) => {
    if (node.id === parentId) {
      const children = node.children
        ? [...node.children, ...newChildren]
        : [...newChildren];
      return { ...node, children, isExpanded: true };
    } else if (node.children) {
      return {
        ...node,
        children: addChildrenToTree(node.children, parentId, newChildren),
      };
    } else {
      return node;
    }
  });
}

// Update node label
export function updateNode(
  nodes: TreeItem[],
  id: string,
  label: string,
): TreeItem[] {
  return nodes.map((node) => {
    if (node.id === id) return { ...node, label };
    else if (node.children)
      return { ...node, children: updateNode(node.children, id, label) };
    else return node;
  });
}

// Toggle expand/collapse
export function toggleExpand(nodes: TreeItem[], id: string): TreeItem[] {
  return nodes.map((node) => {
    if (node.id === id) return { ...node, isExpanded: !node.isExpanded };
    else if (node.children)
      return { ...node, children: toggleExpand(node.children, id) };
    else return node;
  });
}

// Remove node
export function removeNode(
  nodes: TreeItem[],
  id: string,
): { node?: TreeItem; tree: TreeItem[] } {
  let removedNode: TreeItem | undefined;
  const tree = nodes.filter((node) => {
    if (node.id === id) {
      removedNode = node;
      return false;
    }
    if (node.children) {
      const result = removeNode(node.children, id);
      node = { ...node, children: result.tree };
      if (result.node) removedNode = result.node;
    }
    return true;
  });
  return { node: removedNode, tree };
}
