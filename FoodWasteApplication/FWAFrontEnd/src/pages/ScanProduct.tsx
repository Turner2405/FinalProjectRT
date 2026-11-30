import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  MenuItem,
  Stack,
  IconButton,
} from "@mui/material";

import {
  CloudUpload as CloudUploadIcon,
  Close as CloseIcon,
  Save as SaveIcon,
} from "@mui/icons-material";

function ScanProduct() {
  const [images, setImages] = useState<File[]>([]);

  const [productName, setProductName] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [category, setCategory] = useState("");
  const [dateType, setDateType] = useState("unknown");

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: "bold" }}>
        Add Food Product
      </Typography>

      <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
        Scan product packaging or manually enter product information.
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, 1fr)",
          },
          gap: 3,
        }}
      >
        <Card variant="outlined">
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Scan Product
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Upload photographs of the product label and expiry date.
            </Typography>

            <Box
              sx={{
                border: "2px dashed #B0BDB0",
                borderRadius: 2,
                backgroundColor: "#F7FAF7",
                textAlign: "center",
                p: 4,
              }}
            >
              <CloudUploadIcon
                sx={{
                  fontSize: 50,
                  color: "#2E7D32",
                  mb: 1,
                }}
              />

              <Typography sx={{ mb: 2 }}>Upload product images</Typography>

              <Button
                variant="contained"
                component="label"
                sx={{
                  backgroundColor: "#2E7D32",
                  textTransform: "none",
                }}
              >
                Choose Images
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  hidden
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);

                    setImages((previous) => [...previous, ...files]);

                    e.target.value = "";
                  }}
                />
              </Button>
            </Box>

            <Typography
              variant="body2"
              sx={{ mt: 3, mb: 1, fontWeight: "bold" }}
            >
              Selected Images ({images.length})
            </Typography>

            <Stack spacing={1}>
              {images.map((image, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor: "#F1F5F1",
                    borderRadius: 1,
                    px: 2,
                    py: 0.5,
                  }}
                >
                  <Typography variant="body2" sx={{ overflowWrap: "anywhere" }}>
                    {image.name}
                  </Typography>

                  <IconButton
                    size="small"
                    aria-label={`Remove ${image.name}`}
                    onClick={() => {
                      setImages(images.filter((_, i) => i !== index));
                    }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Box>
              ))}
            </Stack>

            <Button
              fullWidth
              variant="contained"
              disabled={images.length === 0}
              sx={{
                mt: 3,
                py: 1.5,
                backgroundColor: "#2E7D32",
                textTransform: "none",
              }}
            >
              Process Images
            </Button>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Product Information
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Enter or verify detected product information.
            </Typography>

            <Stack spacing={3}>
              <TextField
                fullWidth
                required
                label="Product Name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
              />

              <TextField
                fullWidth
                required
                label="Expiry Date"
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
              />

              <TextField
                select
                fullWidth
                label="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <MenuItem value="">No Category</MenuItem>

                <MenuItem value="dairy">Dairy</MenuItem>

                <MenuItem value="meat">Meat</MenuItem>

                <MenuItem value="fruit">Fruit</MenuItem>

                <MenuItem value="vegetables">Vegetables</MenuItem>

                <MenuItem value="bakery">Bakery</MenuItem>

                <MenuItem value="other">Other</MenuItem>
              </TextField>

              <TextField
                select
                fullWidth
                label="Date Type"
                value={dateType}
                onChange={(e) => setDateType(e.target.value)}
              >
                <MenuItem value="use_by">Use By</MenuItem>

                <MenuItem value="best_before">Best Before</MenuItem>

                <MenuItem value="unknown">Unknown</MenuItem>
              </TextField>

              <Button
                fullWidth
                variant="contained"
                startIcon={<SaveIcon />}
                disabled={!productName.trim() || !expiryDate}
                sx={{
                  py: 1.5,
                  backgroundColor: "#2E7D32",
                  textTransform: "none",
                }}
              >
                Save to Inventory
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}

export default ScanProduct;
