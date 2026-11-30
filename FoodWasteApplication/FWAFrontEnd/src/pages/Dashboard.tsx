import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";

import { Link } from "react-router-dom";

function Dashboard() {
  const expiringFood = [
    {
      id: 1,
      product_name: "Whole Milk",
      expiry_date: "01/12/2026",
      daysRemaining: 1,
    },
    {
      id: 2,
      product_name: "Chicken Breast",
      expiry_date: "02/12/2026",
      daysRemaining: 2,
    },
    {
      id: 3,
      product_name: "Sliced Bread",
      expiry_date: "03/12/2026",
      daysRemaining: 3,
    },
  ];
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: "bold" }}>
        Dashboard
      </Typography>

      <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
        An overview of your household food inventory.
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(3, 1fr)",
          },
          gap: 2,
        }}
      >
        <Card variant="outlined">
          <CardContent sx={{ p: 3 }}>
            <Typography color="text.secondary">Total Food Items</Typography>

            <Typography
              variant="h3"
              sx={{
                color: "primary.main",
                fontWeight: "bold",
                mt: 1,
              }}
            >
              12
            </Typography>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardContent sx={{ p: 3 }}>
            <Typography color="text.secondary">Expiring Soon</Typography>

            <Typography
              variant="h3"
              sx={{
                color: "warning.main",
                fontWeight: "bold",
                mt: 1,
              }}
            >
              3
            </Typography>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardContent sx={{ p: 3 }}>
            <Typography color="text.secondary">Expired Items</Typography>

            <Typography
              variant="h3"
              sx={{
                color: "error.main",
                fontWeight: "bold",
                mt: 1,
              }}
            >
              1
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Typography
        variant="h6"
        sx={{
          fontWeight: "bold",
          mt: 4,
          mb: 2,
        }}
      >
        Quick Actions
      </Typography>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <Button
          component={Link}
          to="/scan"
          variant="contained"
          startIcon={<AddIcon />}
          fullWidth
          sx={{
            py: 1.5,
            textTransform: "none",
          }}
        >
          Scan / Add Product
        </Button>

        <Button
          component={Link}
          to="/inventory"
          variant="outlined"
          startIcon={<Inventory2OutlinedIcon />}
          fullWidth
          sx={{
            py: 1.5,
            textTransform: "none",
          }}
        >
          View Food Inventory
        </Button>
      </Stack>
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          Expiring Soon
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 2 }}>
          Food items expiring within the next 3 days.
        </Typography>

        <TableContainer component={Paper} variant="outlined">
          <Table>
            <TableHead sx={{ backgroundColor: "#EAF0EA" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Product Name</TableCell>

                <TableCell sx={{ fontWeight: "bold" }}>Expiry Date</TableCell>

                <TableCell sx={{ fontWeight: "bold" }}>
                  Time Remaining
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {expiringFood.map((food) => (
                <TableRow key={food.id} hover>
                  <TableCell>{food.product_name}</TableCell>

                  <TableCell>{food.expiry_date}</TableCell>

                  <TableCell>
                    <Chip
                      label={`${food.daysRemaining} ${
                        food.daysRemaining === 1 ? "day" : "days"
                      } left`}
                      color={food.daysRemaining <= 1 ? "error" : "warning"}
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Container>
  );
}

export default Dashboard;
