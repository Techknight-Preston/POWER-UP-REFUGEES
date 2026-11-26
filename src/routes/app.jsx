import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import AppShell, { AppLoading } from "@/components/app/AppShell";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/app")({
  ssr: false,
  component: AppLayout,
});

function AppLayout() {
  const { isReady, sessionUser } = useApp();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    if (isReady && !sessionUser) {
      navigate({ to: "/login", search: { returnTo: pathname } });
    }
  }, [isReady, sessionUser, navigate, pathname]);

  if (!isReady) return <AppLoading />;
  if (!sessionUser) return <AppLoading label="Taking you to sign in" />;

  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}