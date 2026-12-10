import { Hono } from "hono";
import { sign, verify } from 'hono/jwt';
import { getPrisma } from "../db";

export const blogRouter = new Hono<{
    Bindings: {
        DATABASE_URL: string;
        JWT_SECRET: string;
    };
    Variables: {
        userId: string;
    };
}>();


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

blogRouter.post('/', async (c) => {

    try{
        const prisma = getPrisma(c.env.DATABASE_URL);
        const body = await c.req.json();
        const authorId = c.get("userId")
        console.log("Got the body and authorID from the middleware")

        const blog = await prisma.blog.create({
            data:{
                title: body.title,
                content: body.content,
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

        const blog = await prisma.blog.update({
            where:{
                id: body.id
            },
            data:{
                title: body.title,
                content: body.content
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
    const blogs = await prisma.blog.findMany();

    return c.json({
        blogs
    })
})

blogRouter.get('/:id', async  (c) => { 
    const prisma = getPrisma(c.env.DATABASE_URL);
    const id = c.req.param("id");
    try{
        if(!id){
            return c.text("Blog ID is required", 400);
        }
        const blog = await prisma.blog.findFirst({
            where:{
                id: id
            },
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


