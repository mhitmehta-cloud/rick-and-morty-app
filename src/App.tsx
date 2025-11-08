import React, { useState } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CharacterGrid from "./component/ChracterGrid";
import LocationModal from "./component/LocationModal"; 
import ChatBot from "./component/ChatBot"; 

const App: React.FC = () => {
  const [openLocations, setOpenLocations] = useState(false);

  return (
    <>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Rick & Morty — Characters</Typography>

          <Box sx={{ flexGrow: 1 }} />

          <Button color="inherit" onClick={() => setOpenLocations(true)}>
            Locations
          </Button>
        </Toolbar>
      </AppBar>

      <CharacterGrid />

      <LocationModal open={openLocations} onClose={() => setOpenLocations(false)} />
      <ChatBot />
    </>
  );
};

export default App;
