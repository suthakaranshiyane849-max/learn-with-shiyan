"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { 
  ROADMAP_NODES, 
  FEATURED_COURSES, 
  FEATURED_PROJECTS, 
  RESOURCE_ITEMS, 
  BLOG_POSTS, 
  DAILY_FOCUS_TASKS,
  RoadmapNode,
  Course,
  Project,
  ResourceItem,
  BlogPost,
  DailyFocusTask,
  ResourceCategory
} from "./data";
import { auth, googleProvider, githubProvider, signInWithPopup, firebaseSignOut } from "./firebase";
import { onAuthStateChanged, User } from "firebase/auth";

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}

interface AppContextType {
  user: User | null;
  isMockUser: boolean;
  isAdmin: boolean;
  mockLogin: (provider: "google" | "github", isAdmin?: boolean) => void;
  loginWithFirebase: (provider: "google" | "github") => Promise<void>;
  logout: () => void;
  
  // Roadmap state
  completedNodes: string[];
  toggleNodeCompletion: (id: string) => void;
  
  // Daily Focus
  focusTasks: DailyFocusTask[];
  toggleFocusTask: (id: string) => void;
  
  // Saved Items
  bookmarks: string[];
  toggleBookmark: (id: string) => void;
  
  // Content Lists (Admin CMS editable)
  courses: Course[];
  projects: Project[];
  blogs: BlogPost[];
  resources: ResourceItem[];
  
  addCourse: (course: Course) => void;
  addProject: (project: Project) => void;
  addBlog: (blog: BlogPost) => void;
  addResource: (resource: ResourceItem) => void;

  deleteCourse: (id: string) => void;
  deleteProject: (id: string) => void;
  deleteBlog: (id: string) => void;
  deleteResource: (id: string) => void;
  
  // UI & Toast
  toasts: ToastMessage[];
  addToast: (message: string, type?: "success" | "error" | "info") => void;
  removeToast: (id: string) => void;
  
  // Streak
  dailyStreak: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isMockUser, setIsMockUser] = useState<boolean>(true);
  const [isAdmin, setIsAdmin] = useState<boolean>(true); // Default true for testing admin features
  
  const [completedNodes, setCompletedNodes] = useState<string[]>(["beginner", "python"]);
  const [focusTasks, setFocusTasks] = useState<DailyFocusTask[]>(DAILY_FOCUS_TASKS);
  const [bookmarks, setBookmarks] = useState<string[]>(["res-py-1", "cyber-rag-assistant", "mcp-protocol-guide"]);
  
  const [courses, setCourses] = useState<Course[]>(FEATURED_COURSES);
  const [projects, setProjects] = useState<Project[]>(FEATURED_PROJECTS);
  const [blogs, setBlogs] = useState<BlogPost[]>(BLOG_POSTS);
  const [resources, setResources] = useState<ResourceItem[]>(RESOURCE_ITEMS);
  
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [dailyStreak, setDailyStreak] = useState<number>(7);

  useEffect(() => {
    // Default mock user for instant preview
    const defaultMockUser = {
      uid: "shiyan-admin-123",
      displayName: "Shiyan (GenAI Lead)",
      email: "shiyan@learnwithshiyan.ai",
      photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
    } as unknown as User;
    
    setUser(defaultMockUser);
    setIsAdmin(true);

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        setIsMockUser(false);
        if (firebaseUser.email?.includes("shiyan") || firebaseUser.email?.includes("admin")) {
          setIsAdmin(true);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const addToast = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const mockLogin = (provider: "google" | "github", makeAdmin: boolean = true) => {
    const mockUser = {
      uid: `mock-${Date.now()}`,
      displayName: makeAdmin ? "Shiyan (Admin)" : "Alex Rivera (Student)",
      email: makeAdmin ? "shiyan@learnwithshiyan.ai" : "learner@shiyan.ai",
      photoURL: provider === "google" 
        ? "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"
        : "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=200"
    } as unknown as User;

    setUser(mockUser);
    setIsMockUser(true);
    setIsAdmin(makeAdmin);
    addToast(`Signed in as ${mockUser.displayName}!`, "success");
  };

  const loginWithFirebase = async (provider: "google" | "github") => {
    try {
      const selectedProvider = provider === "google" ? googleProvider : githubProvider;
      const res = await signInWithPopup(auth, selectedProvider);
      if (res.user.email?.includes("shiyan") || res.user.email?.includes("admin")) {
        setIsAdmin(true);
      }
      addToast(`Authenticated via ${provider}!`, "success");
    } catch (err: any) {
      console.warn("Firebase Auth fallback to Mock:", err?.message);
      mockLogin(provider, true);
    }
  };

  const logout = async () => {
    try {
      if (!isMockUser) {
        await firebaseSignOut(auth);
      }
    } catch (e) {
      console.error(e);
    }
    setUser(null);
    setIsAdmin(false);
    addToast("Logged out successfully.", "info");
  };

  const toggleNodeCompletion = (id: string) => {
    setCompletedNodes((prev) => {
      const isCompleted = prev.includes(id);
      const updated = isCompleted ? prev.filter((item) => item !== id) : [...prev, id];
      addToast(isCompleted ? "Step marked as pending" : "Step completed! +50 XP", isCompleted ? "info" : "success");
      return updated;
    });
  };

  const toggleFocusTask = (id: string) => {
    setFocusTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextState = !t.completed;
          if (nextState) addToast(`Task finished! +${t.points} XP`, "success");
          return { ...t, completed: nextState };
        }
        return t;
      })
    );
  };

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((b) => b !== id) : [...prev, id];
      addToast(exists ? "Removed from bookmarks" : "Saved to bookmarks!", "info");
      return next;
    });
  };

  const addCourse = (course: Course) => {
    setCourses((prev) => [course, ...prev]);
    addToast("Course added successfully!", "success");
  };

  const addProject = (project: Project) => {
    setProjects((prev) => [project, ...prev]);
    addToast("Project published to website!", "success");
  };

  const addBlog = (blog: BlogPost) => {
    setBlogs((prev) => [blog, ...prev]);
    addToast("Blog article published!", "success");
  };

  const addResource = (resource: ResourceItem) => {
    setResources((prev) => [resource, ...prev]);
    addToast(`Resource added under ${resource.category}!`, "success");
  };

  const deleteCourse = (id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
    addToast("Course deleted", "info");
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    addToast("Project deleted", "info");
  };

  const deleteBlog = (id: string) => {
    setBlogs((prev) => prev.filter((b) => b.id !== id));
    addToast("Blog post deleted", "info");
  };

  const deleteResource = (id: string) => {
    setResources((prev) => prev.filter((r) => r.id !== id));
    addToast("Resource deleted", "info");
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isMockUser,
        isAdmin,
        mockLogin,
        loginWithFirebase,
        logout,
        completedNodes,
        toggleNodeCompletion,
        focusTasks,
        toggleFocusTask,
        bookmarks,
        toggleBookmark,
        courses,
        projects,
        blogs,
        resources,
        addCourse,
        addProject,
        addBlog,
        addResource,
        deleteCourse,
        deleteProject,
        deleteBlog,
        deleteResource,
        toasts,
        addToast,
        removeToast,
        dailyStreak
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
