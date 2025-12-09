import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Button,
  IconButton,
  Collapse,
  ListItemIcon,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import SearchIcon from "@mui/icons-material/Search";
import MonitorWeightIcon from "@mui/icons-material/MonitorWeight";
import MedicationIcon from "@mui/icons-material/Medication";
import BusinessIcon from "@mui/icons-material/Business";
import PeopleIcon from "@mui/icons-material/People";
import LayersIcon from "@mui/icons-material/Layers";
import PersonIcon from "@mui/icons-material/Person";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";

import { getUsuario, limparSessao } from "../auth";

const drawerWidth = 230; // largura do menu lateral

// componente de layout com menu lateral e barra superior
export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const usuario = getUsuario(); // pega usuario logado para exibir no topo

  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up("md")); // true em telas medias pra cima

  const [mobileOpen, setMobileOpen] = useState(false); // controla menu mobile aberto/fechado
  const [manejoAberto, setManejoAberto] = useState(true); // controla submenu manejo aberto/fechado
  const [cadastrosAberto, setCadastrosAberto] = useState(true); // controla submenu cadastros aberto/fechado

  // menus
  const menuPrincipal = [
    { label: "Dashboard", to: "/", icon: <DashboardIcon /> },
    { label: "Compras", to: "/compras", icon: <ShoppingCartIcon /> },
    { label: "Vendas", to: "/vendas", icon: <PointOfSaleIcon /> },
  ];

  const menuManejo = [
    { label: "Pesquisar animal", to: "/animais", icon: <SearchIcon /> },
    { label: "Registrar peso", to: "/pesagens", icon: <MonitorWeightIcon /> },
    {
      label: "Registrar aplicação de medicamento",
      to: "/medicacoes",
      icon: <MedicationIcon />,
    },
  ];

  const menuCadastros = [
    { label: "Fornecedores", to: "/fornecedores", icon: <BusinessIcon /> },
    { label: "Clientes", to: "/clientes", icon: <PeopleIcon /> },
    { label: "Lotes", to: "/lotes", icon: <LayersIcon /> },
    { label: "Usuários", to: "/usuarios", icon: <PersonIcon /> },
  ];

  // faz logout: limpa sessão e volta para tela de login
  function handleLogout() {
    limparSessao();
    navigate("/login", { replace: true });
  }
  
  // abre/fecha menu mobile
  function handleDrawerToggle() {
    setMobileOpen((prev) => !prev);
  }

  // navega para a rota clicada no menu
  function handleMenuItemClick(path) {
    navigate(path);
    if (!isMdUp) {
      setMobileOpen(false);
    }
  }

  // renderiza um item do menu
  function renderItem(item) {
    const selected = location.pathname === item.to;

    return (
      <ListItemButton
        key={item.to}
        selected={selected}
        onClick={() => handleMenuItemClick(item.to)}
        sx={{
          borderRadius: 2,
          mx: 1,
          mb: 0.5,
          "&.Mui-selected": {
            bgcolor: "rgba(255,255,255,0.15)",
          },
          "&:hover": {
            bgcolor: "rgba(255,255,255,0.08)",
          },
        }}
      >
        {item.icon && (
          <ListItemIcon
            sx={{
              color: "inherit",
              minWidth: 32,
            }}
          >
            {item.icon}
          </ListItemIcon>
        )}
        <ListItemText primary={item.label} />
      </ListItemButton>
    );
  }

  // conteúdo do menu lateral
  const drawerConteudo = (
    <>
      <Toolbar /> {/* espaço da AppBar */}
      <Box sx={{ p: 1, display: "flex", flexDirection: "column", gap: 1 }}>
        {/* Menu principal */}
        <List dense>{menuPrincipal.map(renderItem)}</List>

        <Divider sx={{ my: 0.5, borderColor: "rgba(255,255,255,0.2)" }} />

        {/* MANEJO DE ANIMAL */}
        <ListItemButton
          onClick={() => setManejoAberto((prev) => !prev)}
          sx={{
            mx: 1,
            borderRadius: 2,
            mb: 0.3,
            "&:hover": { bgcolor: "rgba(255,255,255,0.08)" },
          }}
        >
          <ListItemText
            primary={
              <Typography
                variant="subtitle2"
                sx={{ textTransform: "uppercase" }}
              >
                MANEJO DE ANIMAL
              </Typography>
            }
          />
          {manejoAberto ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        <Collapse in={manejoAberto} timeout="auto" unmountOnExit>
          <List dense>{menuManejo.map(renderItem)}</List>
        </Collapse>

        <Divider sx={{ my: 1, borderColor: "rgba(255,255,255,0.2)" }} />

        {/* CADASTROS */}
        <ListItemButton
          onClick={() => setCadastrosAberto((prev) => !prev)}
          sx={{
            mx: 1,
            borderRadius: 2,
            mb: 0.3,
            "&:hover": { bgcolor: "rgba(255,255,255,0.08)" },
          }}
        >
          <ListItemText
            primary={
              <Typography
                variant="subtitle2"
                sx={{ textTransform: "uppercase" }}
              >
                CADASTROS
              </Typography>
            }
          />
          {cadastrosAberto ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        {/* se cadastrosAberto = true, mostra os cadastros */}
        <Collapse in={cadastrosAberto} timeout="auto" unmountOnExit>
          <List dense>{menuCadastros.map(renderItem)}</List>
        </Collapse>
      </Box>
    </>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* Barra superior */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          bgcolor: "#355f3a",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {/* botão de menu só no mobile */}
            {!isMdUp && (
              <IconButton
                color="inherit"
                edge="start"
                onClick={handleDrawerToggle}
              >
                <MenuIcon />
              </IconButton>
            )}

            <Typography
              variant="h5"
              sx={{
                fontWeight: "bold",
                letterSpacing: 2,
                fontFamily: '"Georgia", "Times New Roman", serif',
              }}
            >
              Bouverie
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Typography variant="body1">
              {usuario?.nome_usuario || ""}
            </Typography>
            <IconButton sx={{ color: "white" }}>
              <PersonOutlineIcon />
            </IconButton>
            <Button
              variant="outlined"
              color="inherit"
              size="small"
              onClick={handleLogout}
            >
              Sair
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Menu lateral DESKTOP */}
      {isMdUp && (
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            [`& .MuiDrawer-paper`]: {
              width: drawerWidth,
              boxSizing: "border-box",
              bgcolor: "#2f5a36",
              color: "#fff",
              borderRight: "none",
            },
          }}
        >
          {drawerConteudo}
        </Drawer>
      )}

      {/* Menu lateral MOBILE */}
      {!isMdUp && (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            [`& .MuiDrawer-paper`]: {
              width: drawerWidth,
              boxSizing: "border-box",
              bgcolor: "#2f5a36",
              color: "#fff",
              borderRight: "none",
            },
          }}
        >
          {drawerConteudo}
        </Drawer>
      )}

      {/* Conteúdo das páginas */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: "#e8f1ea",
          p: 3,
        }}
      >
        <Toolbar /> {/* espaço da AppBar */}
        <Outlet />
      </Box>
    </Box>
  );
}
