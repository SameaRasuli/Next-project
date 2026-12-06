export type Course = {
    id: number;
    title: string;
    slug: string;
    duration: string;

}

export const courses: Course[] =[
    {id: 1 ,
     title: "React JS", 
     slug: "react-js", 
     duration: "3 months"},
    {
  id: 2,
  title: "JavaScript",
  slug: "javascript",
  duration: "4 months"},

  {id: 3 ,
     title: "CSS", 
     slug: "css", 
     duration: "5 months"},

 {id: 4 ,
     title: "TypeScript", 
     slug: "typescript", 
     duration: "2 months"},
]