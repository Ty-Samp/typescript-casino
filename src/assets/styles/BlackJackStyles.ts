export const mainDivStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  backgroundColor: "green",
  height: "100vh",
  padding: "4vh",
  color: "white",
};

export const handLableStyle: React.CSSProperties = {
  fontSize: "clamp(1rem, calc(4vh + 1vw), 4rem)",
  borderBottom: "5px solid black",
};

export const totalAndCardDivStyle = (
  visible: boolean
): React.CSSProperties => ({
  visibility: visible ? "visible" : "hidden",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: visible ? "auto" : "15vh",
});

export const totalStyle: React.CSSProperties = {
  paddingTop: "10px",
  fontSize: "clamp(1rem, 3vh, 1.5rem)",
};

export const cardDivStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  alignContent: "center",
  border: "5px solid black",
  color: "black",
  padding: "1vh",
  backgroundColor: "white",
  borderRadius: "10px",
};

export const cardStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

export const cardTextStyle = (spaceLeft: boolean): React.CSSProperties => ({
  fontSize: "clamp(1.5rem, 4vh, 3rem)",
  marginLeft: spaceLeft ? "2vw" : "0px",
});

export const playButtonStyle = (visible: boolean): React.CSSProperties => ({
  width: "clamp(100px, 20vw, 300px)",
  height: "clamp(50px, 10vh, 80px",
  backgroundColor: "gold",
  border: "5px solid black",
  borderRadius: "10px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  visibility: visible ? "visible" : "hidden",
});

export const playButtonTextStyle: React.CSSProperties = {
  fontSize: "clamp(0.75rem, 10vh, 2.5rem)",
};

export const actionButtonDivStyle: React.CSSProperties = {
  position: "absolute",
  top: "80%",
  right: "10%",
  display: "flex",
  gap: "2vw",
};

export const actionButtonTextStyle: React.CSSProperties = {
  fontSize: "clamp(0.75rem, calc(2vh + 2vw), 2rem)",
  color: "white",
  height: "clamp(30px, 4vh, 80px)",
  width: "clamp(60px, 8vw, 150px)",
};

export const actionButtonStyle: React.CSSProperties = {
  backgroundColor: "green",
  border: "5px solid black",
  borderRadius: "10px",
};

export const gameStatusDivStyle: React.CSSProperties = {
  display: "flex",
  position: "absolute",
  top: "30vh",
  right: "20vw",
  rotate: "30deg",
};

export const gameStatusStyle = (color: string): React.CSSProperties => ({
  color: color,
  fontSize: "clamp(2rem, 4vw, 4rem)",
});
