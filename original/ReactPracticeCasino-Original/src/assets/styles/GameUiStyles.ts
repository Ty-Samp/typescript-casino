export const divOne: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  width: "100vw",
  paddingLeft: "20px",
  paddingRight: "20px",
  justifyContent: "space-between",
  borderBottom: "10px solid black",
  backgroundColor: "green",
};

export const topLeftDivStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "4vw",
  borderRadius: "10px",
  padding: "10px",
  zIndex: 1,
  backgroundColor: "green",
};

export const mainMenuButtonStyle: React.CSSProperties = {
  backgroundColor: "gold",
  color: "black",
  border: "2px solid black",
  fontSize: "clamp(0.5rem, 3vw, 2rem)",
  height: "100px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

export const gameTextStyle: React.CSSProperties = {
  fontSize: "clamp(0.5rem, 2.5vw, 3rem)",
  color: "white",
  borderBottom: "7px solid black",
  padding: "10px",
};

export const topRightDivStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  paddingTop: "10px",
  paddingBottom: "10px",
};

export const betBorderBoxStyle: React.CSSProperties = {
  padding: "10px",
  display: "flex",
  zIndex: 1,
  backgroundColor: "white",
  borderRadius: "10px",
  border: "5px solid black",
};

export const betAmountLabelStyle: React.CSSProperties = {
  fontSize: "clamp(0.5rem, 2vw, 2.5rem)",
};

export const betNumberBoxStyle: React.CSSProperties = {
  boxSizing: "border-box",
  height: "50px",
  lineHeight: "40px", // vertically centers text
  padding: "0 10px",
  border: "2px solid black",
  borderRadius: "6px",
  outline: "none",
  fontSize: "clamp(0.5rem, 2vw, 2rem)",
  width: "100px", // fixed width
  textAlign: "center",
};

export const betButtonsDivStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "0.25rem",
  border: "5px solid black",
  padding: "10px",
  zIndex: 1,
  backgroundColor: "white",
  borderRadius: "10px",
};

export const betButtonsStyle: React.CSSProperties = {
  height: "30px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  border: "2px solid black",
};

export const balanceStyle: React.CSSProperties = {
  fontSize: "clamp(0.5rem, 2vw, 2.5rem)",
  padding: "13px",
  zIndex: 1,
  backgroundColor: "white",
  borderRadius: "10px",
  border: "5px solid black",
};

export const winAmountStyle = (
  showChange: boolean,
  winAmount: number | null
): React.CSSProperties => ({
  transition: "opacity 1s ease",
  opacity: showChange && winAmount != 0 ? 1 : 0,
  color: winAmount! >= 0 ? "limegreen" : "red",
  fontSize: "5rem",
  zIndex: 2,
  fontWeight: "bold",
  position: "absolute",
  top: "20px",
  left: "35%",
  transform: "translateX(-50%)",
});
