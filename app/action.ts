"use server"

import prisma from "@/_lib/prisma"
import { authUser, Comment, Post, publicComment, publicPost, publicUser, publicUserLike, User, UserLike } from "@/_lib/schema"
import { createClient } from "@/_lib/supabase/server"
import { isAuthRetryableFetchError } from "@supabase/supabase-js"

export async function signUp(email : string, password : string) {
    const result = authUser.safeParse({ email, password })
    if (!result.success) return {
        success : false,
        message : "One or more following errors",
        error : result.error.issues[0]
    }

    try {
        const supabase = await createClient()
    
        const { data, error } = await supabase.auth.signUp({ email : result.data.email, password : result.data.password })
    
        if (!error) {
            return {
                success : true,
                message : "Successfully signed up!",
                data : { id : data.user?.id }
            }
        }

        console.log("signUp failed : ", error)

        if (isAuthRetryableFetchError(error)) return {
            success : false,
            message : "service unavailable, please try again.",
            error : "service unavailable, please try again."
        }

        return {
            success : false,
            message : "Could not sign up",
            error : error?.message
        }
    } catch (e) {
        console.error("signUp failed : ", e)

        return {
            success: false,
            message: "Something went wrong, please try again later"
        }
    }

}

export async function createAccount(user : User) {
    const result = publicUser.safeParse(user)
    if (!result.success) return {
        success : false,
        message : "One or more following errors",
        errors : result.error.issues
    }

    const {data, error} = await getCurrentUser()
    if (error || !data) return {
        success : false,
        message : "Not Authorized!",
        errors : error
    }

    const userId = data.id
    const userCreated = await prisma.user.create({data : {
        id : userId,
        username : user.username,
        displayName : user.displayName,
        description : user.description,
    }})

    return {
        success : true,
        message : "User succesfully created",
        data : userCreated
    }
}

export async function createPost(post : Post) {
    const result = publicPost.safeParse(post)
    if (!result.success) return {
        success : false,
        message : "One or more following errors",
        errors : result.error.issues
    }

    const { data, error } = await getCurrentUser()
    if (error || !data) return {
        success : false,
        message : "Not Authorized!",
        error : error
    }

    const userId = data.id
    const postGenerated = await prisma.post.create({
        data : {
            title : post.title,
            content : post.content,
            authorId : userId
        }
    })

    return {
        success : true,
        message : "post generated!",
        post : postGenerated
    }
}

export async function getCurrentUser() {
    const supabase = await createClient()

    const { data, error } = await supabase.auth.getUser()
    if (error || !data) return {
        data : undefined,
        error : error
    }

    return {
        data : data.user
    }
}

export async function validateCurrentUser() : Promise<boolean> {
    const supabase = await createClient()

    const { data, error } = await supabase.auth.getUser()
    if (error) return false

    const userId = data.user.id
    const user = await prisma.user.findUnique({
        where : {
            id : userId
        }
    })

    if (!user) return false
    
    return true
}

export async function getUser(userId : string) {
    const findUser = await prisma.user.findUnique({
        where : {
            id : userId
        }
    })
    if (!findUser) return {
        success : false,
        message : "user doesnt exist",
        error : "user doesnt exist"
    }

    return {
        success : true,
        message : "user exists",
        data : findUser
    }
}

export async function validateUser(userId : string) : Promise<boolean> {
    const findUser = await prisma.user.findUnique({
        where : {
            id : userId
        }
    })
    if (!findUser) return false

    return true
}

export async function createComment(comment : Comment) {
    const result = publicComment.safeParse(comment)
    if (!result.success) return {
        success : false,
        message : "One or more following errors",
        errors : result.error.issues
    }

    const { data, error } = await getCurrentUser()
    if (error || !data) return {
        success : false,
        message : "Something wrong happend",
        error : error
    }

    const post = await prisma.post.findUnique({
        where : {
            id : result.data.postId
        }
    })
    if (!post) return {
        success : false,
        message : "post doesnt even exist!",
    }

    const userId = data.id
    const commentGenerated = await prisma.comment.create({
        data : {
            content : result.data.content,
            authorId : userId,
            postId : result.data.postId
        }
    })

    return {
        success : true,
        message : "Comment successfully generated!",
        data : commentGenerated
    }
}

export async function likeUser(userLike : UserLike) {
    const result = publicUserLike.safeParse(userLike)
    if (!result.success) return {
        success : false,
        message : "Something wrong happend",
        erorrs : result.error.issues
    }

    const { data, error } = await getCurrentUser()
    if (error || !data) return {
        success : false,
        message : "something wrong happend",
        error : error
    }
}