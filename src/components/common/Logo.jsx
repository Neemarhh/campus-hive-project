import React from "react";
import { House } from "lucide-react";
function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Campus Hive home">
      <span className="brand-mark">
        <House size={28} strokeWidth={2.5} />
      </span>

      <span>
        Campus
        <br />
        Hive
      </span>
    </a>
  );
}

export default Logo;