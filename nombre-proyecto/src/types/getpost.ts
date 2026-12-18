import type { Post } from "../types/post";
import { http } from "../Services/http";

export async function Getpost(): Promise<Post[]> {
  const { data } = await http.get<Post[]>("/posts");

  return data;
}
