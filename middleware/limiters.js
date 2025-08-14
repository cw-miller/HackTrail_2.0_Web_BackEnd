import slowDown from "express-slow-down";
import rateLimit from "express-rate-limit";


// ===== Slow Down =====
const speedLimiter = slowDown({
  windowMs: 5 * 60 * 1000,
  delayAfter: 3,
  delayMs: () => 500,
});

// ===== Hard Rate Limit =====
const strictLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  max: 10,                 
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests, try again later." },
});


export{
    speedLimiter,
    strictLimiter
}