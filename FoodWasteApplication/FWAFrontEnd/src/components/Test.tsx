import { Button, Card, CardContent, Typography } from "@mui/material";

function Test() {
    return (
        <Card sx={{ maxWidth: 350, margin: 3 }}>
            <CardContent>
                <Typography variant="h5">
                    Food Waste Application
                </Typography>

                <Typography sx={{ mb: 2 }}>
                    Material UI is working.
                </Typography>

                <Button variant="contained" color="success">
                    Add Food
                </Button>
            </CardContent>
        </Card>
    );
}

export default Test;