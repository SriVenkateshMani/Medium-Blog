import { Hono } from "hono";
import { sign, verify } from 'hono/jwt';
import { getPrisma } from "../db";
import { blogCreation, blogUpdate } from "@srivenkateshmani/medium-common";

export const blogRouter = new Hono<{
    Bindings: {
        DATABASE_URL: string;
        JWT_SECRET: string;
    };
    Variables: {
        userId: string;
    };
}>();

// Middleware for blogs: verifies JWT and passes the user ID down to the routes
blogRouter.use('/*', async (c, next) => {
    //extract the user ID and pass it down 
    const authHeader = c.req.header('authorization') || "";

    try{
        const user = await verify(authHeader, c.env.JWT_SECRET, "HS256");
        if (typeof user.id !== "string") {
            return c.text("Invalid token", 401);
        }

    c.set("userId", user.id);

    }catch(e){
        return c.json({
            message: "User is not logged in"
        }, 401);
    }

    await next()
})

// Create new post route
blogRouter.post('/', async (c) => {
    try{
        const prisma = getPrisma(c.env.DATABASE_URL);
        const body = await c.req.json();
        const authorId = c.get("userId")
        console.log("Got the body and authorID from the middleware")

        const result = blogCreation.safeParse(body);

        if(!result.success){
            return c.json({
                message: "The inputs are not valid caught in zod"
            }, 400)
        }

        const blog = await prisma.blog.create({
            data:{
                title: result.data.title,
                content: result.data.content,
                authorId: authorId
            }
        })

        console.log("Created DB entry and returning the blog ID")

        return c.json({
            id: blog.id
        })
    }
    catch(e){
        console.error("Logging the error block if executed:", e);
        return c.text("Internal Service Error", 500)
    }
})


blogRouter.put('/', async (c) => {
    try{
        const prisma = getPrisma(c.env.DATABASE_URL);
        const body = await c.req.json();

        const result = blogUpdate.safeParse(body);

        if(!result.success){
            return c.json({
                message: "The inputs are not valid caught in zod"
            }, 400)
        }

        const blog = await prisma.blog.update({
            where:{
                id: result.data.id
            },
            data:{
                title: result.data.title,
                content: result.data.content
            }
        })
        return c.text(`The ${blog.id} has been updated`)
    }catch(e){
        c.status(500);
        console.log(e);
        return c.text(`Unable to update the body`)
    }

}) 

blogRouter.get('/bulk', async (c) => {
    const prisma = getPrisma(c.env.DATABASE_URL);
    const blogs = await prisma.blog.findMany({
        select:{
            content: true,
            title: true,
            id: true,
            author:{
                select:{
                    name: true
                }
            }
        }
    });

    return c.json({
        blogs
    })
})

blogRouter.get('/:id', async  (c) => { 
    const prisma = getPrisma(c.env.DATABASE_URL);
    try{
        const id = c.req.param("id");
        if(!id){
            return c.text("Blog ID is required", 400);
        }
        const blog = await prisma.blog.findFirst({
            where:{
                id: id
            },
            select:{
                title: true,
                content: true,
                author:{
                    select:{
                        name:true
                    }
                }
            }
        })

        if (!blog) {
            return c.text("Cannot find the blog", 404);
        }

        return c.json(({
            blog
        }))

    }
    catch(e){
        console.error(e);
        return c.text("Internal Server Error", 500);
    }
})


