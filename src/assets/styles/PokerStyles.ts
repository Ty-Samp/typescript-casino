export const mainDivStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  padding: "30px",
  backgroundColor: "green",
  height: "100%",
  flexDirection: "column",
  color: "white",
};

export const cardDivStyle = (visible: boolean): React.CSSProperties => ({
  display: "flex",
  backgroundColor: "white",
  color: "black",
  border: "5px solid black",
  borderRadius: "5px",
  padding: "10px",
  visibility: visible ? "visible" : "hidden",
});

export const cardStyle: React.CSSProperties = {
  display: "flex",
};

export const buttonDivStyle: React.CSSProperties = {
  display: "flex",
  marginBottom: "10%",
  marginTop: "10%",
  gap: "3vw",
};

export const buttonStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "23vw",
  height: "8vh",
  color: "white",
  backgroundColor: "green",
  border: "5px solid black",
  borderRadius: "5px",
  fontSize: "clamp(1rem, 3vh, 2rem)",
};

export const gameStatusDivStyle: React.CSSProperties = {
  position: "absolute",
  top: "30vh",
  right: "6vw",
  rotate: "30deg",
};

export const gameStatusStyle = (color: string): React.CSSProperties => ({
  color: color,
  fontSize: "clamp(1rem, 4vw, 2rem)",
});
