import { Hono } from "hono";
import { sign } from 'hono/jwt';
import { getPrisma } from "../db";
import { signupInput, signinInput } from "@srivenkateshmani/medium-common";

export const userRouter = new Hono<{
    Bindings: {
        DATABASE_URL: string;
        JWT_SECRET: string;
    };
}>();


// Signup Route
userRouter.post('/signup', async (c) => {

  const dbUrl = new URL(c.env.DATABASE_URL);

  const prisma = getPrisma(c.env.DATABASE_URL);

  try{
    const body = await c.req.json()
    const result = signupInput.safeParse(body);

    if(!result.success){
      return c.json({
        message: "Invalid Inputs Zod caught it"
      }, 400);
    }

    const user = await prisma.user.create({
      data:{
        name: result.data.name,
        email: result.data.email,
        password: result.data.password
    }})

    console.log("4. After database operation");
    const token = await sign({
        id: user.id
    }, c.env.JWT_SECRET)

    return c.json({
        jwt:token
    })
  }catch(e){
    console.log("signup failed:", e)
    return c.text('Internal Server Error', 500)
  }
})

// SignIN Route
userRouter.post('/signin', async (c) => {
  const prisma = getPrisma(c.env.DATABASE_URL);

  try{
      const body = await c.req.json()
      const result = signinInput.safeParse(body);

      if(!result.success){
        return c.json({
          message: "Login Inputs are Invalid caught by Zod"
        }, 400)
      }

      const user = await prisma.user.findUnique({
      where:{
        email: result.data.email,
        password: result.data.password
      }
    })

    if(!user){
      return c.json({
        message: "User not found"
      }, 401);
    }

     const jwt = await sign({
        id: user.id
      }, c.env.JWT_SECRET);

      return c.json({ jwt });

  }catch (e) {
    console.error("Signin failed:", e);
    return c.text("Internal Server Error", 500);
  }
 
})