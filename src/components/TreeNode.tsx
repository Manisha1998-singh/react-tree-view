import { useState } from "react";
import type { TreeItem } from "../types";
import { FiFolder, FiFile, FiEdit, FiPlus, FiTrash2 } from "react-icons/fi";
import "./TreeNode.css";

type Props = {
  node: TreeItem;
  setTree: React.Dispatch<React.SetStateAction<TreeItem[]>>;
  addNode: (parentId: string, label: string) => void;
  deleteNode: (id: string) => void;
  renameNode: (id: string, label: string) => void;
  toggleNode: (id: string) => void;
  level?: number;
};

const TreeNode = ({
  node,
  setTree,
  addNode,
  deleteNode,
  renameNode,
  toggleNode,
  level = 0,
}: Props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [value, setValue] = useState(node.label);
  const [newChildLabel, setNewChildLabel] = useState("");

  const saveEdit = () => {
    if (value.trim() && value !== node.label) renameNode(node.id, value.trim());
    setIsEditing(false);
  };

  const handleAddChild = () => {
    if (newChildLabel.trim()) {
      addNode(node.id, newChildLabel.trim());
      setNewChildLabel("");
      setIsAdding(false);
    }
  };

  const hasChildren = node.children && node.children.length > 0;

  return (
    <div style={{ marginLeft: level * 32 }}>
      {/* Node card */}
      <div className="tree-node">
        <div className="tree-node-left">
          <span
            className={`node-icon ${hasChildren ? "node-folder" : "node-file"}`}>
            {hasChildren ? <FiFolder /> : <FiFile />}
          </span>

          {isEditing ? (
            <input
              value={value}
              autoFocus
              className="node-label"
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") saveEdit();
                if (e.key === "Escape") {
                  setValue(node.label);
                  setIsEditing(false);
                }
              }}
              onBlur={saveEdit}
            />
          ) : (
            <span
              className="node-label"
              onDoubleClick={() => setIsEditing(true)}>
              {node.label}
            </span>
          )}
        </div>

        {!isAdding && (
          <div className="node-actions">
            <span className="edit" onClick={() => setIsEditing(true)}>
              <FiEdit size={16} />
            </span>
            <span className="delete" onClick={() => deleteNode(node.id)}>
              <FiTrash2 size={16} />
            </span>
            <span className="add" onClick={() => setIsAdding(true)}>
              <FiPlus size={16} />
            </span>
          </div>
        )}
      </div>

      {/* Add child input */}
      {isAdding && (
        <div className="add-child">
          <input
            placeholder="Enter child name..."
            value={newChildLabel}
            autoFocus
            onChange={(e) => setNewChildLabel(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddChild()}
          />
          <span className="add" onClick={handleAddChild}>
            <FiPlus size={16} />
          </span>
          <button onClick={() => setIsAdding(false)}>Cancel</button>
        </div>
      )}

      {/* Children */}
      {node.isExpanded &&
        node.children?.map((child) => (
          <TreeNode
            key={child.id}
            node={child}
            setTree={setTree}
            addNode={addNode}
            deleteNode={deleteNode}
            renameNode={renameNode}
            toggleNode={toggleNode}
            level={level + 1}
          />
        ))}
    </div>
  );
};

export default TreeNode;
