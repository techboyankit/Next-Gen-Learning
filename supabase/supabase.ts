import { createClient } from "@supabase/supabase-js";


const supabaseUrl = "https://ksgchoaugkhgahksbugd.supabase.co";

const supabaseKey ="sb_publishable_x1DnA5HUA7KXGNchC0TjOQ_Tg1t3sai";

export const supabase =
createClient(
  supabaseUrl,
  supabaseKey
);
