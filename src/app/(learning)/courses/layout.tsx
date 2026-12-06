import type { ReactNode } from "react";

type props = {
    children: ReactNode;
};

export default function  CoursesLayout({children}: props){
    return(
        <section>
            <h2> Afghan Geeks Learning Center</h2>
            {children}
        </section>
    );
}