import Card from "react-bootstrap/Card";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

const firstName = "Nayel";

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "40px",
      }}
    >
      <Card
        style={{
          width: "20rem",
          padding: "10px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        }}
      >
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <h2 style={{ marginTop: "20px" }}>
        {firstName ? `Hello, ${firstName}` : "Hello, there!"}
      </h2>

      {firstName && (
        <img
          src="https://em-content.zobj.net/source/apple/354/waving-hand_1f44b.png"
          alt="salutation"
          style={{ width: "80px", marginTop: "10px" }}
        />
      )}
    </div>
  );
}

export default App;
