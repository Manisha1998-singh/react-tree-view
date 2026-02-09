// src/components/SimpleIcons.jsx
import React from "react";
import { FiEdit, FiPlus, FiTrash2 } from "react-icons/fi";

export default function SimpleIcons() {
  return (
    <div className="flex gap-4 text-2xl">
      <FiEdit title="Edit" className="cursor-pointer" />
      <FiPlus title="Add" className="cursor-pointer" />
      <FiTrash2 title="Delete" className="cursor-pointer" />
    </div>
  );
}
