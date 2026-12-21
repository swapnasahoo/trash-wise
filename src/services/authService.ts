import { supabase } from "@/supabase/supabase";
import { User } from "@/types/User";
import { User as SupabaseUser } from "@supabase/supabase-js";
import Constants from "expo-constants";
import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";

WebBrowser.maybeCompleteAuthSession();

export function mapSupabaseUser(sbUser: SupabaseUser): User {
  return {
    id: sbUser.id,
    name:
      sbUser.user_metadata?.full_name ??
      sbUser.user_metadata?.name ??
      sbUser.email?.split("@")[0] ??
      (sbUser.is_anonymous ? "Guest" : "User"),
    email: sbUser.email ?? "",
  };
}

async function createSessionFromUrl(url: string) {
  const parsed = Linking.parse(url);
  const code =
    typeof parsed.queryParams?.code === "string"
      ? parsed.queryParams.code
      : null;

  if (code) {
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) throw error;
    return data.session;
  }

  const hashIndex = url.indexOf("#");
  if (hashIndex !== -1) {
    const params = new URLSearchParams(url.slice(hashIndex + 1));
    const access_token = params.get("access_token");
    const refresh_token = params.get("refresh_token");

    if (access_token && refresh_token) {
      const { data, error } = await supabase.auth.setSession({
        access_token,
        refresh_token,
      });
      if (error) throw error;
      return data.session;
    }
  }

  throw new Error("No auth credentials returned from Google sign-in.");
}

function getRedirectTo(): string {
  if (Constants.expoGoConfig && Constants.expoConfig?.hostUri) {
    return `exp://${Constants.expoConfig.hostUri}/--/auth/callback`;
  }
  return Linking.createURL("auth/callback");
}

export async function signInWithGoogleOAuth() {
  const redirectTo = getRedirectTo();
  console.log("[Auth] redirectTo:", redirectTo);

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo,
      skipBrowserRedirect: true,
    },
  });

  if (error) throw error;
  if (!data?.url) {
    throw new Error("Could not start Google sign-in.");
  }

  const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
  console.log("[Auth] openAuthSessionAsync result:", result.type);

  if (result.type === "cancel" || result.type === "dismiss") {
    return null;
  }

  if (result.type !== "success" || !result.url) {
    throw new Error("Google sign-in did not complete.");
  }

  return createSessionFromUrl(result.url);
}
