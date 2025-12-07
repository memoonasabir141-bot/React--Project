import { TextField, Button, MenuItem, Box } from "@mui/material";
import { Link } from "react-router-dom";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <Box
        className="bg-white rounded-xl p-8 w-full shadow-lg"
        sx={{
          maxWidth: { xs: 320, sm: 360, md: 380 },
          width: "100%",
          mt: { xs: -4, sm: 0 }, 
        }}
      >
    
        <h1
          className="text-center font-bold text-blue-600"
          style={{
            fontSize: "28px",   
            lineHeight: "32px",
          }}
        >
          Concept Labs 3D
        </h1>

        <p className="text-center text-gray-500 text-sm mt-1">
          Turn Concept into Reality
        </p>

        <Box className="mt-6 space-y-4">

          <div>
            <p className="text-black text-sm font-medium mb-1">Username</p>
            <TextField fullWidth size="small" />
          </div>

          <div>
            <p className="text-black text-sm font-medium mb-1">Email</p>
            <TextField fullWidth size="small" />
          </div>

          <div>
            <p className="text-black text-sm font-medium mb-1">Phone Number</p>
            <TextField fullWidth size="small" />
          </div>

          <div>
            <p className="text-black text-sm font-medium mb-1">Your Role</p>
            <TextField select fullWidth size="small">
              <MenuItem value="client">Client</MenuItem>
              <MenuItem value="designer">Designer</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </TextField>
          </div>

          <div>
            <p className="text-black text-sm font-medium mb-1">Password</p>
            <TextField fullWidth type="password" size="small" />
          </div>

          <div>
            <p className="text-black text-sm font-medium mb-1">Confirm Password</p>
            <TextField fullWidth type="password" size="small" />
          </div>

          <Button
            fullWidth
            variant="contained"
            sx={{
              backgroundColor: "#3561fe",
              py: 1.2,
              fontSize: 13,
              borderRadius: 2,
              "&:hover": { backgroundColor: "#2d26b9" },
            }}
          >
            Sign Up
          </Button>

          <div className="text-center text-gray-500 text-xs my-2">
            or signup with
          </div>

          
          <Box className="flex justify-center space-x-5 mt-2">
            <img src="/icons/google.png" alt="Google" className="w-7 cursor-pointer" />
            <img src="/icons/apple.png" alt="Apple" className="w-7 cursor-pointer" />
            <img src="/icons/facebook.png" alt="Facebook" className="w-7 cursor-pointer" />
          </Box>

          <p className="text-center mt-4 text-gray-600 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">
              Login
            </Link>
          </p>
        </Box>
      </Box>
    </div>
  );
}
