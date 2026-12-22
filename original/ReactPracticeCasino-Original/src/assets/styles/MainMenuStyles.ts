export const divOne: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  height: "100vh", // full viewport height
  position: "relative", // for balance positioning
  padding: "20px",
  boxSizing: "border-box",
  backgroundColor: "green",
};

export const balanceStyle: React.CSSProperties = {
  alignSelf: "flex-end", // push to top-right
  fontSize: "clamp(1rem, calc(2vw + 2vh), 2.5rem)",
};

export const titleStyle: React.CSSProperties = {
  fontSize: "clamp(1rem, calc(3vw + 2vh), 4rem)",
  color: "white",
  borderBottom: "5px solid black",
  marginBottom: "6vh",
};

export const gameButtonsDiv: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "0", // allows it to shrink on smaller screens
  color: "white",
};

export const gameButtons: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "60vh", // horizontal size
  fontSize: "clamp(0.5rem, calc(2vh + 2vh), 2rem)",
  backgroundColor: "green",
  height: "10vh",
  color: "white",
  border: "5px solid black",
  borderRadius: "10px",
  marginBottom: "2vh",
};
