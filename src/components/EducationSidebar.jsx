import React, { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  GraduationCap,
  ClipboardList,
  CalendarDays,
  BarChart3,
  Settings,
  Search,
  ChevronRight,
  LogOut,
  School,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const EducationSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [openMenu, setOpenMenu] = useState("");
  const [search, setSearch] = useState("");
  const [activeItem, setActiveItem] = useState("Dashboard");

  const menuGroups = [
    {
      title: "MAIN",
      items: [
        { icon: LayoutDashboard, label: "Dashboard" },
        {
          icon: BookOpen,
          label: "Courses",
          children: ["All Courses", "Lessons", "Assignments"],
        },
        { icon: ClipboardList, label: "Exams" },
      ],
    },
    {
      title: "PEOPLE",
      items: [
        { icon: Users, label: "Students" },
        { icon: GraduationCap, label: "Teachers" },
        { icon: CalendarDays, label: "Attendance" },
      ],
    },
    {
      title: "SYSTEM",
      items: [
        { icon: BarChart3, label: "Reports" },
        { icon: Settings, label: "Settings" },
      ],
    },
  ];

  const filteredGroups = menuGroups
    .map((group) => {
      const items = group.items.filter((item) => {
        const labelMatch = item.label.toLowerCase().includes(search.toLowerCase());
        const childMatch = item.children?.some((c) =>
          c.toLowerCase().includes(search.toLowerCase())
        );
        return labelMatch || childMatch;
      });
      return { ...group, items };
    })
    .filter((group) => group.items.length > 0);

  return (
    <div className="flex h-screen bg-slate-950 text-slate-300 overflow-hidden">
      <motion.aside
        animate={{ width: collapsed ? 80 : 288 }}
        transition={{ type: "spring", stiffness: 260, damping: 25 }}
        className="relative flex flex-col border-r border-white/5 bg-slate-900"
      >
        {/* BRAND */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 border-b border-white/5"
        >
          <motion.div
            whileHover={{ rotate: 10, scale: 1.15 }}
            className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white"
          >
            <School size={22} />
          </motion.div>

          {!collapsed && (
            <div>
              <h2 className="text-white font-bold leading-tight">EduCore</h2>
              <p className="text-xs text-indigo-400">Learning System</p>
            </div>
          )}
        </motion.div>

        {/* SEARCH */}
        <div className="p-3">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className={`flex items-center bg-slate-800 rounded-xl px-3 py-2 ${
              collapsed ? "justify-center" : "gap-2"
            }`}
          >
            <Search size={16} />
            {!collapsed && (
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="bg-transparent outline-none text-sm w-full"
              />
            )}
          </motion.div>
        </div>

        {/* MENU */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-2">
          {(search ? filteredGroups : menuGroups).map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: gi * 0.05 }}
              className="mb-5"
            >
              {!collapsed && (
                <p className="text-xs px-3 mb-2 text-slate-500 font-semibold tracking-wider">
                  {group.title}
                </p>
              )}

              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activeItem === item.label;

                return (
                  <div key={item.label}>
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setActiveItem(item.label);
                        if (item.children) {
                          setOpenMenu(openMenu === item.label ? "" : item.label);
                        }
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition relative
                        ${active ? "bg-indigo-600 text-white" : "hover:bg-slate-800"}
                        ${collapsed ? "justify-center" : "justify-between"}`}
                    >
                      <div className="flex items-center gap-3">
                        <motion.div
                          animate={
                            active
                              ? { scale: 1.3, rotate: [0, 10, -10, 0] }
                              : { scale: 1, rotate: 0 }
                          }
                          transition={{ duration: 0.4 }}
                        >
                          <Icon size={18} />
                        </motion.div>

                        {!collapsed && (
                          <span className="text-sm">{item.label}</span>
                        )}
                      </div>

                      {!collapsed && item.children && (
                        <motion.div
                          animate={{ rotate: openMenu === item.label ? 90 : 0 }}
                        >
                          <ChevronRight size={14} />
                        </motion.div>
                      )}

                      {active && (
                        <motion.span
                          layoutId="activeGlow"
                          className="absolute inset-0 rounded-xl border border-indigo-400/30 shadow-[0_0_20px_rgba(99,102,241,0.45)]"
                        />
                      )}
                    </motion.button>

                    <AnimatePresence>
                      {!collapsed && item.children && openMenu === item.label && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="ml-9 mt-1 space-y-1 overflow-hidden"
                        >
                          {item.children
                            .filter((c) =>
                              c.toLowerCase().includes(search.toLowerCase())
                            )
                            .map((c) => (
                              <motion.div
                                key={c}
                                whileHover={{ x: 6 }}
                                className="text-xs text-slate-400 hover:text-indigo-400 cursor-pointer py-1"
                              >
                                {c}
                              </motion.div>
                            ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          ))}
        </div>

        {/* PROFILE */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="p-4 border-t border-white/5 flex items-center gap-3"
        >
          <motion.img
            src="https://api.dicebear.com/7.x/initials/svg?seed=Admin"
            className="w-10 h-10 rounded-lg bg-slate-800"
            whileHover={{ rotate: 10 }}
          />
          {!collapsed && (
            <>
              <div className="flex-1">
                <p className="text-sm text-white font-semibold">Admin User</p>
                <p className="text-xs text-slate-500">Administrator</p>
              </div>
              <motion.div whileHover={{ rotate: 20 }}>
                <LogOut size={16} className="hover:text-red-400 cursor-pointer" />
              </motion.div>
            </>
          )}
        </motion.div>

        {/* COLLAPSE BUTTON */}
        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-1/2 -translate-y-1/2 w-7 h-14 bg-slate-800 border border-white/10 rounded-full flex items-center justify-center"
        >
          <motion.div animate={{ rotate: collapsed ? 0 : 180 }}>
            <ChevronRight size={16} />
          </motion.div>
        </motion.button>
      </motion.aside>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>
    </div>
  );
};

export default EducationSidebar;


