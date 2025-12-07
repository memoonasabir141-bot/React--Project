

import React from "react";
import {
  TextField,
  Button,
  Typography,
  Box,
  Divider,
} from "@mui/material";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <Box
        className="bg-white rounded-xl p-6 w-full shadow-lg"
        sx={{
          maxWidth: { xs: 280, sm: 320, md: 340 }, 
          width: "100%",
        }}
      >
       
        <Typography
          variant="h5"
          textAlign="center"
          sx={{ fontWeight: "bold", color: "#3b6cf5" }}
        >
          Concept Labs 3D
        </Typography>

        <Typography textAlign="center" sx={{ color: "gray", mt: 1, fontSize: 12 }}>
          Turn Concept Into Reality
        </Typography>

   
        <Box className="flex justify-center space-x-3 mt-5 items-center">
          <Typography
            component={Link}
            to="/login"
            sx={{
              color: "#29294b",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            Login
          </Typography>

          <Typography sx={{ fontWeight: "bold", color: "#3b6cf5" }}>|</Typography>

          <Typography
            component={Link}
            to="/signup"
            sx={{
              color: "gray",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            Signup
          </Typography>
        </Box>

     
        <Box className="mt-5 space-y-4">

          
          <Typography sx={{ color: "black", fontSize: 13, fontWeight: 500 }}>
            Email
          </Typography>
          <TextField
            fullWidth
            type="email"
            variant="outlined"
            size="small"
            sx={{
              input: { color: "black", fontSize: 13 },
            }}
          />

          
          <Typography sx={{ color: "black", fontSize: 13, fontWeight: 500 }}>
            Password
          </Typography>
          <TextField
            fullWidth
            type="password"
            variant="outlined"
            size="small"
            sx={{
              input: { color: "black", fontSize: 13 },
            }}
          />

          <Typography
            textAlign="right"
            sx={{
              fontSize: 12,
              color: "#3b6cf5",
              cursor: "pointer",
              "&:hover": { textDecoration: "underline" },
            }}
          >
            Forgot Password?
          </Typography>

        
          <Button
            fullWidth
            variant="contained"
            sx={{
              backgroundColor: "#3561fe",
              py: 1,
              fontSize: 12,
              borderRadius: 2,
              "&:hover": { backgroundColor: "#3a20a0" },
            }}
          >
            Login
          </Button>
        </Box>

    
        <Box className="flex items-center my-4">
          <Divider className="flex-grow" />
          <span className="mx-3 text-gray-500 text-xs">or login with</span>
          <Divider className="flex-grow" />
        </Box>

    
        <Box className="flex justify-center space-x-5">
          <img src="/icons/google.png" alt="Google" className="w-7 cursor-pointer" />
          <img src="/icons/apple.png" alt="Apple" className="w-7 cursor-pointer" />
          <img src="/icons/facebook.png" alt="Facebook" className="w-7 cursor-pointer" />
        </Box>
      </Box>
    </div>
  );
};

export default Login;

