// Health Check Endpoint
// Objective: Build a /health endpoint that returns live server status information.
// INSTRUCTIONS:
// 7. Add GET /health — respond with JSON: { status: 'OK', uptime: process.uptime(), timestamp:
// new Date().toISOString() }
// 8. Add GET /info — respond with: { node: process.version, platform: process.platform }
// 9. Test both with curl or your browser
// 10. Bonus: Add GET /env that returns { environment: process.env.NODE_ENV || 'development' }

const express = require("express");
const app = express();

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
    });
});
app.get("/info",(req,res)=>{
    res.status(200).json({
        node:process.version,
        platform:process.platform        
    })
})

app.listen(3000,()=>{
    console.log("SERVER IS LISTENING ON PORT 3000");
    
})