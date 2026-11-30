import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

import { Link, useLocation } from "react-router-dom";
import FoodBankSharpIcon from '@mui/icons-material/FoodBankOutlined';

function Navbar() {
  const location = useLocation();

  return (
    <AppBar position="static" elevation={0} sx={{ backgroundColor: "#2E7D32" }}>
      <Toolbar>
        <FoodBankSharpIcon
         sx={{ mr: 1, mb: 1, fontSize: 50 }}
        ></FoodBankSharpIcon>
        <Typography
          variant="h5"
          sx={{
            flexGrow: 1,
            fontWeight: "bold",
          }}
        >
          MindMyShelf
        </Typography>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            color="inherit"
            component={Link}
            to="/"
            sx={{
              textTransform: "none",
              borderBottom:
                location.pathname === "/"
                  ? "3px solid #A5D6A7"
                  : "3px solid transparent",
            }}
          >
            Dashboard
          </Button>

          <Button
            color="inherit"
            component={Link}
            to="/inventory"
            sx={{
              textTransform: "none",
              borderBottom:
                location.pathname === "/inventory"
                  ? "3px solid #A5D6A7"
                  : "3px solid transparent",
            }}
          >
            Inventory
          </Button>

          <Button
            color="inherit"
            component={Link}
            to="/scan"
            sx={{
              textTransform: "none",
              borderBottom:
                location.pathname === "/scan"
                  ? "3px solid #A5D6A7"
                  : "3px solid transparent",
            }}
          >
            Scan / Add
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
