import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Container,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import { CircularProgress } from "@mui/material";
import { useEffect, useState, useCallback } from "react";
import api from "../../services/api";
import { useAuth } from "../../store/authStore";
import { Edit, Delete } from "@mui/icons-material";
import LeadForm from "../../components/LeadForm";
import DeleteForm from "../../components/DeleteForm";
import Toast from "../../components/Toast";

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const logout = useAuth((s) => s.logout);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [deleteLead, setDeleteLead] = useState(null);
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [loading, setLoading] = useState(false);

  const fetchLeads = useCallback(async () => {
    setLoading(true);

    try {
      const res = await api.get("/leads");

      if (res.status === 200 && res.data.success) {
        setLeads(res.data.data);
      } else {
        setToast({
          open: true,
          message: res.data.message || "Failed to load leads",
          severity: "error",
        });
      }
    } catch (error) {
      setToast({
        open: true,
        message:
          error.response?.data?.message || "Server error while fetching leads",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleSave = async (data) => {
    try {
      let res;

      if (selectedLead) {
        res = await api.put(`/leads/${selectedLead._id}`, data);
      } else {
        res = await api.post("/leads", data);
      }

      if (res.status === 200 || res.status === 201) {
        setToast({
          open: true,
          message: res.data.message,
          severity: "success",
        });

        setOpenDialog(false);
        setSelectedLead(null);
        fetchLeads();
      }
    } catch (error) {
      setToast({
        open: true,
        message: error.response?.data?.message || "Operation failed",
        severity: "error",
      });
    }
  };

  const handleDelete = async () => {
    try {
      const res = await api.delete(`/leads/${deleteLead._id}`);

      if (res.status === 200) {
        setToast({
          open: true,
          message: res.data.message,
          severity: "success",
        });
        setDeleteLead(null);
        fetchLeads();
      }
    } catch (error) {
      setToast({
        open: true,
        message: error.response?.data?.message || "Delete failed",
        severity: "error",
      });
    }
  };

  return (
    <Container>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
        padding={"6px 0"}
      >
        <Typography variant="h5">Leads</Typography>

        <Box display="flex" gap={2}>
          <Button variant="contained" onClick={() => setOpenDialog(true)}>
            Add Lead
          </Button>

          <Button color="error" variant="outlined" onClick={logout}>
            Logout
          </Button>
        </Box>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : leads.length === 0 ? (
        <Typography align="center" mt={4}>
          No leads found. Click "Add Lead" to create one.
        </Typography>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {leads.map((l) => (
              <TableRow key={l._id}>
                <TableCell>{l.name}</TableCell>
                <TableCell>{l.email}</TableCell>
                <TableCell>{l.phone}</TableCell>
                <TableCell>{l.status}</TableCell>
                <TableCell align="right">
                  <IconButton
                    onClick={() => {
                      setSelectedLead(l);
                      setOpenDialog(true);
                    }}
                  >
                    <Edit />
                  </IconButton>
                  <IconButton color="error" onClick={() => setDeleteLead(l)}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      <LeadForm
        open={openDialog}
        onClose={() => {
          setOpenDialog(false);
          setSelectedLead(null);
        }}
        onSave={handleSave}
        lead={selectedLead}
      />
      <DeleteForm
        open={!!deleteLead}
        onClose={() => setDeleteLead(null)}
        onConfirm={handleDelete}
      />
      <Toast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        onClose={() => setToast({ ...toast, open: false })}
      />
    </Container>
  );
}
