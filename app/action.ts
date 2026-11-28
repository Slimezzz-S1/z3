"use server"

import prisma from "@/_lib/prisma"
import { authUser, Post, publicPost, publicUser, User } from "@/_lib/schema"
import { createClient } from "@/_lib/supabase/server"

export async function signUp(email : string, password : string) {
    const result = authUser.safeParse({ email, password })
    if (!result.success) return {
        success : false,
        message : "One or more following errors",
        errors : result.error.issues
    }

    const supabase = await createClient()

    const { data, error } = await supabase.auth.signUp({ email : result.data.email, password : result.data.password })

    if (error || !data) {
        return {
            success : false,
            message : "Could not sign up",
            error : error?.message
        }
    }

    return {
        success : true,
        message : "Successfully signed up!",
        data : data
    }
}

export async function createAccount(user : User) {
    const result = publicUser.safeParse(user)
    if (!result.success) return {
        success : false,
        message : "One or more following errors",
        errors : result.error.issues
    }

    const {data, error} = await getUser()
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

    const { data, error } = await getUser()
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

export async function getUser() {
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

export async function validateUser() {
    const supabase = await createClient()

    const { data, error } = await supabase.auth.getUser()
    if (error) return {
        success : false,
        message : "Not authorized!",
        data : undefined,
        error : error
    }

    const userId = data.user.id
    const user = await prisma.user.findUnique({
        where : {
            id : userId
        }
    })

    if (!user) return {
        success : false,
        message : "User not found!",
        data : undefined,
        error : "User not found"
    }
    
    return {
        success : true,
        message : "user exists!",
        data : user
    }
}