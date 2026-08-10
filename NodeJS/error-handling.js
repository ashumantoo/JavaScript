/********************************************************************************************
 *                                   ERROR HANDLING
 * 
 *  ==> There are two ways to handle errors in nodejs/expressjs
 *      -At Function level
 *      -At App level
 * 
 *  ==> Function level: use try catch to handle the errors if you using async await syntax, if
 *      using promise then use .then().catch().finally()
 * 
 *  ==> At App level:
 *      - With Raw NodeJS (On Global Process failure) -> you need to handle the error at process 
 *                                                       level e.g. process.on('',{})
 *      - With ExpressJS  -> Create a centralized middleware to handle the error at app level
 */



//========================================1. Async/Await with Try-Catch===============================
async function getUserData(userId) {
  try {
    const user = await database.find(userId); 
    if (!user) {
      throw new Error('User not found'); // Creates a proper operational error
    }
    return user;
  } catch (error) {
    console.error('Failed to retrieve user data:', error.message);
    throw error; // Re-throw to propagate to the caller
  }
}



//========================================= 2. Promise .catch() Chains =================================
database.find(userId)
  .then(user => console.log(user))
  .catch(error => console.error('Database connection failed:', error));




//========================================3. Error-First Callbacks ======================================
const fs = require('fs');
fs.readFile('config.json', 'utf8', (err, data) => {
  if (err) {
    console.error('File read error:', err.code); // e.g., 'ENOENT'
    return;
  }
  console.log(data);
});



//==================================== App level - Global Process Failures ==============================

// Catches synchronous exceptions left unhandled
process.on('uncaughtException', (error) => {
  console.error('CRITICAL UNCAUGHT EXCEPTION:', error);
  // Perform a graceful shutdown: close DB pools, finish requests, then exit
  process.exit(1);
});

// Catches rejected Promises lacking a .catch() block
process.on('unhandledRejection', (reason, promise) => {
  console.error('UNHANDLED PROMISE REJECTION:', reason);
  process.exit(1);
});




//==================================== App level - Express.js Centralized Middleware =========================

// 1. Triggering the error in a route controller
app.get('/profile', async (req, res, next) => {
  try {
    const data = await fetchProfile(req.user.id);
    res.json(data);
  } catch (err) {
    next(err); // Forwards the error directly to the error middleware
  }
});

// 2. Centralized Error Handler (Define AFTER all routes)
app.use((err, req, res, next) => {
  console.error(err.stack);
  
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: 'error',
    message: err.message || 'Internal Server Error'
  });
});



///////////////////////////////////////////////////////////////////////////////////////////////////////
//
//                                          CUSTOM ERROR
//
///////////////////////////////////////////////////////////////////////////////////////////////////////


//1. Create a Base Custom Error Class by extending the Error class from nodejs or expressjs
class AppError extends Error {
  constructor(message, statusCode, errorCode = 'INTERNAL_ERROR') {
    super(message); // Calls parent constructor to set the message
    
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.isOperational = true; // Identifies this as a handled operational failure

    // Captures the correct stack trace, excluding this constructor call
    Error.captureStackTrace(this, this.constructor);
  }
}


//2. Create Specific Error Subclasses
// 404 Not Found
class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(message, 404, 'RESOURCE_NOT_FOUND');
  }
}

// 400 Bad Request
class ValidationError extends AppError {
  constructor(message = 'Invalid input data provided') {
    super(message, 400, 'VALIDATION_FAILED');
  }
}

// 401 Unauthorized
class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required') {
    super(message, 401, 'UNAUTHORIZED');
  }
}


//3. Usage in Your Application Logic
async function findUserById(id) {
  if (!id) {
    throw new ValidationError('User ID is required');
  }

  const user = await database.findById(id);
  if (!user) {
    throw new NotFoundError(`User with ID ${id} does not exist`);
  }

  return user;
}
