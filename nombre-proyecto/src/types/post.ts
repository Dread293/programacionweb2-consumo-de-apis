export interface Post{
    userId:number;
    id:number;
    title:string;
    body:string;
}
export interface CreatepostDto {
  userId: number;
  title: string;
  body: string;
}