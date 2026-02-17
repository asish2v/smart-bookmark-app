import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://rgrfdkblaywbojlcaosh.supabase.co";
const supabaseAnonKey = "sb_publishable_BYkRxVPeEc1qPO1wMymo1w_ph3Ac3af";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
