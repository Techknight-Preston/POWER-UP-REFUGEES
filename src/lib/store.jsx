import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DEMO_ACCOUNTS, STORAGE_KEY, seedState } from "@/lib/demo-data";

const AppContext = createContext(null);

function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function AppProvider({ children }) {
  const [state, setState] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let loaded;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      loaded = raw ? JSON.parse(raw) : seedState();
      if (!raw) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(loaded));
    } catch {
      loaded = seedState();
    }
    setState(loaded);
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!state) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage may be unavailable */
    }
  }, [state]);

  const sessionUser = useMemo(
    () => state?.users.find((user) => user.id === state.sessionUserId) ?? null,
    [state]
  );

  const login = useCallback(
    (email, password) => {
      if (!state) return { ok: false, error: "Still loading. Try again in a moment." };
      const user = state.users.find(
        (item) => item.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (!user) return { ok: false, error: "No account found with that email address." };
      if (user.password !== password) {
        return { ok: false, error: "That password does not match. Use a demo account below." };
      }
      setState((prev) => ({ ...prev, sessionUserId: user.id }));
      return { ok: true, user };
    },
    [state]
  );

  const register = useCallback(
    (payload) => {
      if (!state) return { ok: false, error: "Still loading. Try again in a moment." };
      const email = payload.email.trim().toLowerCase();
      if (state.users.some((item) => item.email.toLowerCase() === email)) {
        return { ok: false, error: "An account already exists with that email address." };
      }
      const user = {
        id: uid("u"),
        role: "refugee",
        isDemo: false,
        email,
        password: payload.password,
        profile: {
          fullName: payload.fullName,
          title: payload.title,
          phone: payload.phone ?? "",
          location: payload.location,
          originCountry: payload.originCountry,
          languages: payload.languages ? [payload.languages] : [],
          summary: "",
          education: payload.qualification
            ? [
                {
                  id: uid("e"),
                  qualification: payload.qualification,
                  institution: payload.institution ?? "",
                  country: payload.originCountry ?? "",
                  year: payload.graduationYear ?? "",
                },
              ]
            : [],
          experience: payload.yearsExperience
            ? [
                {
                  id: uid("x"),
                  role: payload.title,
                  org: "Previous employment",
                  period: `${payload.yearsExperience} years experience`,
                  detail: "Add the detail of your most recent role in your profile.",
                },
              ]
            : [],
          skills: payload.skills
            ? payload.skills.split(",").map((skill) => skill.trim()).filter(Boolean)
            : [],
          targetPathway: payload.targetPathway ?? "",
          yearsExperience: payload.yearsExperience ?? "",
          availability: "Available immediately",
        },
      };
      setState((prev) => ({
        ...prev,
        users: [...prev.users, user],
        sessionUserId: user.id,
        activities: [
          {
            id: uid("a"),
            userId: user.id,
            type: "profile",
            message: "Created your POWER UP REFUGEES account.",
            at: new Date().toISOString(),
          },
          ...prev.activities,
        ],
      }));
      return { ok: true, user };
    },
    [state]
  );

  const demoLogin = useCallback(
    (role) => {
      if (!state) return { ok: false };
      const id = DEMO_ACCOUNTS[role];
      const user = state.users.find((item) => item.id === id);
      if (!user) return { ok: false };
      setState((prev) => ({ ...prev, sessionUserId: user.id }));
      return { ok: true, user };
    },
    [state]
  );

  const logout = useCallback(() => {
    setState((prev) => (prev ? { ...prev, sessionUserId: null } : prev));
  }, []);

  const updateProfile = useCallback((patch) => {
    setState((prev) => {
      if (!prev?.sessionUserId) return prev;
      return {
        ...prev,
        users: prev.users.map((user) =>
          user.id === prev.sessionUserId
            ? { ...user, profile: { ...user.profile, ...patch } }
            : user
        ),
      };
    });
  }, []);

  const logActivity = useCallback((message, type = "profile", userId = null) => {
    setState((prev) => {
      if (!prev) return prev;
      const target = userId ?? prev.sessionUserId;
      if (!target) return prev;
      return {
        ...prev,
        activities: [
          { id: uid("a"), userId: target, type, message, at: new Date().toISOString() },
          ...prev.activities,
        ],
      };
    });
  }, []);

  const addCredential = useCallback((payload) => {
    const credential = {
      id: uid("c"),
      status: "submitted",
      feedback: "",
      submittedAt: new Date().toISOString(),
      reviewedAt: null,
      ...payload,
    };
    setState((prev) => {
      if (!prev?.sessionUserId) return prev;
      return {
        ...prev,
        credentials: [{ ...credential, userId: prev.sessionUserId }, ...prev.credentials],
        activities: [
          {
            id: uid("a"),
            userId: prev.sessionUserId,
            type: "credential",
            message: `Submitted ${credential.qualification} for review.`,
            at: new Date().toISOString(),
          },
          ...prev.activities,
        ],
      };
    });
    return credential;
  }, []);

  const updateCredential = useCallback((credentialId, patch) => {
    setState((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        credentials: prev.credentials.map((credential) =>
          credential.id === credentialId ? { ...credential, ...patch } : credential
        ),
      };
    });
  }, []);

  const deleteCredential = useCallback((credentialId) => {
    setState((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        credentials: prev.credentials.filter((credential) => credential.id !== credentialId),
      };
    });
  }, []);

  const reviewCredential = useCallback((credentialId, status, feedback) => {
    setState((prev) => {
      if (!prev) return prev;
      const credential = prev.credentials.find((item) => item.id === credentialId);
      if (!credential) return prev;
      const label =
        status === "verified"
          ? "verified"
          : status === "needs_info"
            ? "requested more information for"
          : "moved to review";
      return {
        ...prev,
        credentials: prev.credentials.map((item) =>
          item.id === credentialId
            ? {
                ...item,
                status,
                feedback,
                reviewedAt: new Date().toISOString(),
              }
            : item
        ),
        activities: [
          {
            id: uid("a"),
            userId: credential.userId,
            type: "review",
            message: `Assessment unit ${label} ${credential.qualification}.`,
            at: new Date().toISOString(),
          },
          ...prev.activities,
        ],
      };
    });
  }, []);

  const saveResult = useCallback((result) => {
    setState((prev) => {
      if (!prev?.sessionUserId) return prev;
      const existing = prev.results.find(
        (item) => item.userId === prev.sessionUserId && item.trackId === result.trackId
      );
      const entry = {
        ...result,
        id: existing?.id ?? uid("r"),
        userId: prev.sessionUserId,
        completedAt: new Date().toISOString(),
      };
      return {
        ...prev,
        results: existing
          ? prev.results.map((item) => (item.id === existing.id ? entry : item))
          : [...prev.results, entry],
        activities: [
          {
            id: uid("a"),
            userId: prev.sessionUserId,
            type: "assessment",
            message: `Completed the ${result.trackName} assessment with a score of ${result.score}%.`,
            at: new Date().toISOString(),
          },
          ...prev.activities,
        ],
      };
    });
  }, []);

  const resetDemo = useCallback(() => {
    const fresh = seedState();
    setState(fresh);
  }, []);

  const value = useMemo(
    () => ({
      isReady,
      users: state?.users ?? [],
      credentials: state?.credentials ?? [],
      results: state?.results ?? [],
      activities: state?.activities ?? [],
      sessionUser,
      login,
      register,
      demoLogin,
      logout,
      updateProfile,
      logActivity,
      addCredential,
      updateCredential,
      deleteCredential,
      reviewCredential,
      saveResult,
      resetDemo,
    }),
    [
      isReady,
      state,
      sessionUser,
      login,
      register,
      demoLogin,
      logout,
      updateProfile,
      logActivity,
      addCredential,
      updateCredential,
      deleteCredential,
      reviewCredential,
      saveResult,
      resetDemo,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}

export function useMyData() {
  const { sessionUser, credentials, results, activities } = useApp();
  const userId = sessionUser?.id;
  return {
    user: sessionUser,
    profile: sessionUser?.profile ?? {},
    credentials: credentials.filter((item) => item.userId === userId),
    results: results.filter((item) => item.userId === userId),
    activities: activities
      .filter((item) => item.userId === userId)
      .sort((a, b) => new Date(b.at) - new Date(a.at)),
  };
}