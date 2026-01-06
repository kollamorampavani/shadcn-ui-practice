import * as React from "react";

const Checkbox = ({ checked, onCheckedChange }) => (
  <input type="checkbox" checked={checked} onChange={onCheckedChange} />
);

export { Checkbox };
