import { create } from "zustand";

export const errorMesageStore=create((set)=>({
    isopen:false,
    setIsopen: (current)=>set((state)=>({isopen:current}))
 }
));

export const ArticleNameStore=create((set)=>({
    articleName:"",
    setName: (current)=>set((state)=>({articleName:current}))
}))

export const ArticleAuthorStore=create((set)=>({
    articleAuthor:"",
    setAuthor: (current)=>set((state)=>({articleAuthor:current}))
}))

export const ArticleReadStore=create((set)=>({
    articleRead:0,
    setRead: (current)=>set((state)=>({articleRead:current}))
}))

export const ArticleLikeStore=create((set)=>({
    articleLike:0,
    setLike: (current)=>set((state)=>({articleLike:current}))
}))

export const ArticleTimeStore=create((set)=>({
    articleTime:0,
    setTime: (current)=>set((state)=>({articleTime:current}))
}))
