const login = { 
  email: "user@user.com",
  password: "secret_user"
}

const user = {
  username: 'User',
  role: 'user',
  email: 'user@user.com',
  password: '$2a$08$Y8Abi8jXvsXyqm.rmp0B.uQBA5qUz7T6Ghlg/CvVr/gLxYj5UAZVO', 
}

const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwidXNlcm5hbWUiOiJVc2VyIiwicm9sZSI6InVzZXIiLCJlbWFpbCI6InVzZXJAdXNlci5jb20iLCJwYXNzd29yZCI6IiQyYSQwOCRZOEFiaThqWHZzWHlxbS5ybXAwQi51UUJBNXFVejdUNkdobGcvQ3ZWci9nTHhZajVVQVpWTyIsImlhdCI6MTY4NjkyNzM2OCwiZXhwIjoxNjg3NzkxMzY4fQ.C9-UbRg077aNYS_v20VPpFFFn5NdMKxDZbg7kTwGZaA';

const loginWithoutPassword = { email: "user@user.com" };

const loginWithoutEmail = { password: "secret_user" };

const loginWrongPassword = { 
  email: "user@usssser.com",
  password: "secret_user" 
};

const loginWrongEmail = { 
  email: "user@user.com",
  password: "secret_userddddd" 
};

export {
  login,
  user,
  token,
  loginWithoutPassword,
  loginWithoutEmail,
  loginWrongPassword,
  loginWrongEmail
};