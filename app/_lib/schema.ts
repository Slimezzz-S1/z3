import z from "zod"

export const authUser = z.object({
    email : z.email("Invalid Email"),
    password : z.string().min(8, "Password must be at least 8 characters long").regex(/^(?=.*[A-Za-z])(?=.*\d).+$/, "Password must contain letters and digits!")
})

const baseUser = z.object({
  id: z.uuid(),
  username : z.string(),
  displayName : z.string().optional(),
  description : z.string().optional(),
}).extend(authUser.shape)

export const updateUser = baseUser.pick({
    username : true,
    displayName : true,
    description : true,
    email : true,
    password : true
})

export const createUser = baseUser.pick({
    username : true,
    displayName : true,
    description : true
})

export const publicUser = baseUser.pick({
    username : true,
    displayName : true,
    description : true
})

export type User = z.infer<typeof publicUser>

export const post = z.object({
    id : z.cuid2(),
    title : z.string().optional(),
    content : z.string(),
    authorId : baseUser.shape.id
})

export const publicPost = post.pick({
    title : true,
    content : true
})

export type Post = z.infer<typeof publicPost>

export const comment = z.object({
    id : z.uuid(),
    content : z.string(),
    authorId : baseUser.shape.id,
    postId : post.shape.id
})

export const publicComment = comment.pick({
    content : true,
    postId : true
})

export type Comment = z.infer<typeof publicComment>


export const postLike = z.object({
    userId : baseUser.shape.id,
    postId : post.shape.id
})

export type PostLike = z.infer<typeof postLike>

export const userLike = z.object({
    likerId : baseUser.shape.id,
    likedId : baseUser.shape.id
})

export const publicUserLike = userLike.pick({
    likedId : true
})

export type UserLike = z.infer<typeof publicUserLike>