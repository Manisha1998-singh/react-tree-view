import TreeNode from "./TreeNode";
import { useTreeState } from "../useTreeState";

export default function TreeView() {
  const { tree, toggleNode, addNode, deleteNode, renameNode } = useTreeState();

  return (
    <div className="max-w-md mx-auto mt-4 border rounded shadow p-4 bg-gray-100">
      {tree.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          toggleNode={toggleNode}
          addNode={addNode}
          deleteNode={deleteNode}
          renameNode={renameNode}
        />
      ))}
    </div>
  );
}
