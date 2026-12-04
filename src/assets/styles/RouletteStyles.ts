export const mainDivStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  backgroundColor: "green",
  height: "100vh",
  padding: "4vh",
  color: "white",
};

export const rouletteWinNumberStyle: React.CSSProperties = {
  marginTop: "2vh",
  fontSize: "5rem",
  border: "5px solid black",
};

export const rouletteGridStyle: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  paddingTop: "5%",
  alignItems: "center",
  justifyContent: "center",
};

export const rouletteButtonStyle = (red: boolean): React.CSSProperties => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "70px",
  width: "70px",
  border: "2px solid white",
  color: "white",
  backgroundColor: red ? "#ED1C24" : "black",
  position: "relative",
});

export const rouletteNumberBetTextStyle = (
  visible: boolean
): React.CSSProperties => ({
  position: "absolute",
  bottom: "3px",
  left: "50%",
  transform: "translateX(-50%)",
  fontSize: "1rem",
  whiteSpace: "nowrap",
  visibility: visible ? "visible" : "hidden",
});

export const rouletteBetButtonDivStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
};

export const rouletteBetButtonStyle: React.CSSProperties = {
  width: "25%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "green",
  border: "3px solid white",
  color: "white",
  height: "7vh",
};

export const rouletteSpinButtonStyle: React.CSSProperties = {
  width: "30vw",
  height: "100px",
  marginTop: "20px",
  border: "5px solid black",
};

export const rouletteResetButtonStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "30vw",
  height: "45px",
  marginTop: "5px",
  border: "5px solid black",
  borderRadius: "5px",
  backgroundColor: "green",
  color: "white",
};
