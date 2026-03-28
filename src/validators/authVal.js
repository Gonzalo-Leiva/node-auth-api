const {z} = require("zod");

const regiSch= z.object({
    email:z.string().email(),
    password: z.string().min(0),
    name: z.string()
});

const logSch = z.object({
    email:z.string().email(),
    password: z.string().min(0)
})

module.exports = {
    regiSch,
    logSch
}