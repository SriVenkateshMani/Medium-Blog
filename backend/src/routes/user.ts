import { Hono } from "hono";
import { sign, verify } from 'hono/jwt';
import { getPrisma } from "../db";

export const userRouter = new Hono<{
    Bindings: {
        DATABASE_URL: string;
        JWT_SECRET: string;
    };
}>();

userRouter.post('signup', async (c) => {
  const prisma = getPrisma(c.env.DATABASE_URL);
  const body = await c.req.json()
 
  try{
    const user = await prisma.user.create({
      data:{
        email: body.email,
        password: body.password
    }})

    const token = await sign({
        id: user.id
    }, c.env.JWT_SECRET)

    return c.json({
        jwt:token
    })
  }catch(e){
    c.status(411);
    return c.text('Invalid')
  }
})

userRouter.post('/signin', async (c) => {
  const prisma = getPrisma(c.env.DATABASE_URL);

  try{
      const body = await c.req.json()
      const user = await prisma.user.findUnique({
      where:{
        email: body.email,
        password: body.password
      }
    })

    if(!body.email || !body.password || !user){
      c.status(403);
      return c.json({error: "Wrong Username or Password"})
    }

     const jwt = await sign({
        id: user.id
      }, c.env.JWT_SECRET);

      return c.json({ jwt });

  }catch(e){
    c.status(411);
    return c.text('Invalid');
  }
 
})