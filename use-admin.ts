import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

export function useAdminMe() {
  return useQuery({
    queryKey: [api.admin.me.path],
    queryFn: async () => {
      const res = await fetch(api.admin.me.path, { credentials: "include" });
      if (res.status === 401) return null;
      if (!res.ok) throw new Error("Failed to fetch admin profile");
      
      const data = await res.json();
      return api.admin.me.responses[200].parse(data);
    },
    retry: false,
  });
}

export function useAdminLogin() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (credentials: z.infer<typeof api.admin.login.input>) => {
      const validated = api.admin.login.input.parse(credentials);
      const res = await fetch(api.admin.login.path, {
        method: api.admin.login.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 401) throw new Error("بيانات الدخول غير صحيحة");
        throw new Error("حدث خطأ أثناء تسجيل الدخول");
      }
      
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.admin.me.path] });
    },
  });
}

export function useAdminLogout() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.admin.logout.path, {
        method: api.admin.logout.method,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to logout");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.setQueryData([api.admin.me.path], null);
      queryClient.clear();
    },
  });
}
