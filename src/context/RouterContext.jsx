import { createContext, useContext, useEffect, useState } from "react";

const RouterContext = createContext({
  path: "/",
  search: "",
  navigate: () => {},
});

function getInitialLocation(initialPath) {
  if (typeof window === "undefined") {
    const [pathPart, searchPart] = (initialPath || "/").split("?");
    return { path: pathPart || "/", search: searchPart ? `?${searchPart}` : "" };
  }
  return {
    path: window.location.pathname || "/",
    search: window.location.search || "",
  };
}

export function RouterProvider({ children, initialPath }) {
  const [location, setLocation] = useState(() => getInitialLocation(initialPath));

  useEffect(() => {
    function handlePopState() {
      setLocation({
        path: window.location.pathname || "/",
        search: window.location.search || "",
      });
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function navigate(to) {
    if (typeof window === "undefined") return;

    const [nextPathRaw, nextSearchRaw] = to.split("?");
    const nextPath = nextPathRaw || "/";
    const nextSearch = nextSearchRaw ? `?${nextSearchRaw}` : "";
    const targetUrl = `${nextPath}${nextSearch}`;

    if (nextPath !== location.path || nextSearch !== location.search) {
      window.history.pushState({}, "", targetUrl);
      setLocation({ path: nextPath, search: nextSearch });
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <RouterContext.Provider value={{ ...location, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
