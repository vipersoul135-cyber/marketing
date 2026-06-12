@tailwind base;
@tailwind components;
@tailwind utilities;

html, body { background: #0b0e14; color: #e6edf3; }
body { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }

.scrollbar::-webkit-scrollbar { width: 10px; height: 10px; }
.scrollbar::-webkit-scrollbar-thumb { background: #1f2630; border-radius: 6px; }
.scrollbar::-webkit-scrollbar-track { background: transparent; }

.flash-up { animation: flashUp 600ms ease-out; }
.flash-down { animation: flashDown 600ms ease-out; }
@keyframes flashUp { 0% { background: rgba(38,166,154,.35); } 100% { background: transparent; } }
@keyframes flashDown { 0% { background: rgba(239,83,80,.35); } 100% { background: transparent; } }
