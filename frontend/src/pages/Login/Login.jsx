import {
  Button,
  TextField,
  Container,
  Typography,
  Box,
  Link as MuiLink,
} from "@mui/material";
import api from "../../services/api";
import { useAuth } from "../../store/authStore";
import { useNavigate, Link } from "react-router-dom";
import Toast from "../../components/Toast";
import { useState } from "react";

export default function Login() {
  const login = useAuth((s) => s.login);
  const navigate = useNavigate();

  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const form = new FormData(e.currentTarget);

      const res = await api.post("/auth/login", {
        email: form.get("email"),
        password: form.get("password"),
      });

      login(res.data.data);

      setToast({
        open: true,
        message: res.data.message,
        severity: "success",
      });

      setTimeout(() => navigate("/leads"), 800);
    } catch (err) {
      setToast({
        open: true,
        message: err.response?.data?.message || "Login failed",
        severity: "error",
      });
    }
  };

  return (
    <Container maxWidth="xs">
      <Box mt={10}>
        <Typography variant="h5" mb={2}>
          Login
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField fullWidth margin="normal" name="email" label="Email" />
          <TextField
            fullWidth
            margin="normal"
            name="password"
            type="password"
            label="Password"
          />
          <Button fullWidth type="submit" variant="contained">
            Login
          </Button>
          <Typography variant="body2" align="center" mt={2}>
            Don&apos;t have an account?{" "}
            <MuiLink component={Link} to="/register">
              Register
            </MuiLink>
          </Typography>
        </Box>
      </Box>
      <Toast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        onClose={() => setToast({ ...toast, open: false })}
      />
    </Container>
  );
}
