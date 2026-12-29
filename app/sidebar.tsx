"use client";

import { useRef } from "react";
import { menu, sectionId } from "@/data/menu";

export function Sidebar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        className="corner-button sidebar-button"
        onClick={() => dialog.current?.showModal()}
        aria-label="Open menu sections"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <dialog
        ref={dialog}
        className="drawer sidebar"
        aria-labelledby="sidebar-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="drawer-panel">
          <div className="drawer-header">
            <h2 id="sidebar-title">Sections</h2>
            <button onClick={close}>Close</button>
          </div>

          <nav>
            <ul>
              {menu.map((section) => (
                <li key={section.title}>
                  <a href={`#${sectionId(section.title)}`} onClick={close}>
                    {section.title}
                  </a>
                  <ul>
                    {section.groups.map(
                      (group) =>
                        group.title && (
                          <li key={group.title}>
                            <a href={`#${sectionId(group.title)}`} onClick={close}>
                              {group.title}
                            </a>
                          </li>
                        ),
                    )}
                  </ul>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </>
  );
}
