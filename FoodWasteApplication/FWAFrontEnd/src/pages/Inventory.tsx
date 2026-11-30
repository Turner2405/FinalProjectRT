import { useState, useEffect } from "react";

import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from "@mui/material";

import { Add as AddIcon } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { getData } from "../RestAPI/get";

interface FoodItem {
  food_id: number;
  product_name: string;
  expiry_date: string;
  category_id: number | null;
  date_added: string;
  status: string;
  date_type: string;
}

function Inventory() {
  const [food, setFood] = useState<FoodItem[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const data = await getData("food");
        setFood(data);
      } catch (error) {
        console.error(error);
        setError("Unable to retrieve food products.");
      }
    };

    fetchFood();
  }, []);

  const filteredFood = food.filter((item) =>
    item.product_name.toLowerCase().includes(search.toLowerCase()),
  );

  function getDaysRemaining(expiryDate: string) {
    const today = new Date();

    const currentDate = Date.UTC(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );

    const expiry = new Date(expiryDate).getTime();

    return Math.round((expiry - currentDate) / (1000 * 60 * 60 * 24));
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            Food Inventory
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1 }}>
            View and manage your household food products.
          </Typography>
        </Box>

        <Button
          component={Link}
          to="/scan"
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            backgroundColor: "#2E7D32",
            textTransform: "none",
          }}
        >
          Add Product
        </Button>
      </Box>

      <TextField
        fullWidth
        size="small"
        placeholder="Search food products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{
          mb: 3,
          backgroundColor: "white",
        }}
      />

      {error && (
        <Typography color="error" sx={{ mb: 2 }}>
          {error}
        </Typography>
      )}

      <TableContainer component={Paper} variant="outlined">
        <Table>
          <TableHead sx={{ backgroundColor: "#EAF0EA" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Product Name</TableCell>

              <TableCell sx={{ fontWeight: "bold" }}>Expiry Date</TableCell>

              <TableCell sx={{ fontWeight: "bold" }}>Date Type</TableCell>

              <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredFood.map((item) => {
              const days = getDaysRemaining(item.expiry_date);

              return (
                <TableRow key={item.food_id} hover>
                  <TableCell>{item.product_name}</TableCell>

                  <TableCell>
                    {item.expiry_date.split("-").reverse().join("/")}
                  </TableCell>

                  <TableCell>
                    {item.date_type === "use_by"
                      ? "Use By"
                      : item.date_type === "best_before"
                        ? "Best Before"
                        : "Unknown"}
                  </TableCell>

                  <TableCell>
                    {item.status !== "available" ? (
                      <Chip label={item.status} size="small" />
                    ) : days < 0 ? (
                      <Chip label="Past date" color="error" size="small" />
                    ) : days <= 3 ? (
                      <Chip
                        label="Expiring Soon"
                        color="warning"
                        size="small"
                      />
                    ) : (
                      <Chip label="Available" color="success" size="small" />
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <Typography color="text.secondary" variant="body2" sx={{ mt: 2 }}>
        Showing {filteredFood.length} food products
      </Typography>
    </Container>
  );
}

export default Inventory;
