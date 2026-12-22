export const containerStyle: React.CSSProperties = {
  display: "flex",
  alignContent: "center",
  justifyContent: "space-between",
  padding: "30px",
  backgroundColor: "green",
  height: "100%",
};

export const leftPanelStyle: React.CSSProperties = {
  width: "30vw",
  height: "100%",
};

export const leftInnerPanelStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "20px",
};

export const middlePanelStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignContent: "center",
  alignItems: "center",
  bottom: "50px",
  gap: "10px",
  width: "50vw",
  height: "100%",
};

export const popupMessageStyle: React.CSSProperties = {
  color: "white",
};

export const diceContainerStyle: React.CSSProperties = {
  display: "flex",
  gap: "10px",
};

export const diceStyle: React.CSSProperties = {
  width: "clamp(75px, calc(6vh + 6vw), 150px)",
  height: "clamp(75px, calc(6vh + 6vw), 150px)",
  fontSize: "clamp(1.5rem, calc(2vh + 2vw), 4rem)",
  border: "7px solid black",
  borderRadius: "25px",
  display: "flex",
  zIndex: 1,
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "white",
};

export const mainButtonStyle: React.CSSProperties = {
  width: "clamp(100px, 20vw, 500px)",
  height: "clamp(50px, 15vh, 150px)",
  fontSize: "clamp(1.5rem, calc(2vh + 2vw), 3rem)",
  backgroundColor: "gold",
  border: "5px solid black",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

export const actionButtonStyle = (
  height: string,
  color?: string,
): React.CSSProperties => ({
  width: "40vw",
  height: "clamp(50px, 18vh, " + height + ")",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  backgroundColor: "green",
  color,
  fontSize: "clamp(0.75rem, 2vw, 2rem)",
  border: "5px solid black",
});

export const rightPanelDivStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  width: "20vw",
  height: "100%",
};

export const placeBetDivStyle: React.CSSProperties = {
  display: "flex",
  gap: "10px",
  justifyContent: "center",
};

export const placeBetButtonStyle: React.CSSProperties = {
  width: "clamp(50px, 20vh - 35px, 300px)",
  aspectRatio: "1 / 1",
  fontSize: "clamp(1rem, 3vw, 3rem)",
  backgroundColor: "green",
  color: "white",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  border: "5px solid black",
  position: "relative",
};

export const placeBetSpanStyle = (visible: boolean): React.CSSProperties => ({
  position: "absolute",
  top: "0px",
  left: "50%",
  transform: "translateX(-50%)",
  fontSize: "clamp(0.5rem, 1vw, 3rem)",
  whiteSpace: "nowrap",
  visibility: visible ? "visible" : "hidden",
});

export const comeBetSpanStyle = (visible: boolean): React.CSSProperties => ({
  position: "absolute",
  top: "107px",
  left: "50%",
  transform: "translateX(-50%)",
  fontSize: "1rem",
  color: "yellow",
  whiteSpace: "nowrap",
  visibility: visible ? "visible" : "hidden",
});

export const dontComeBetSpanStyle = (
  visible: boolean,
): React.CSSProperties => ({
  position: "absolute",
  top: "127px",
  left: "50%",
  transform: "translateX(-50%)",
  fontSize: "1rem",
  color: "red",
  whiteSpace: "nowrap",
  visibility: visible ? "visible" : "hidden",
});

export const clearBoardButtonStyle: React.CSSProperties = {
  fontSize: "1rem",
  backgroundColor: "green",
  color: "white",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-start",
  position: "relative",
  border: "5px solid black",
  borderRadius: "5px",
};
