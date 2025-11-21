import { Button, Typography, Card, Layout, Menu } from "antd";
import { useNavigate } from "react-router-dom";
import FictionBooks from "./FictionBooks";  
import MysteryBooks from "./MysteryBooks";

const { Title, Paragraph } = Typography;
const { Header } = Layout;
const Home = () => {
  const navigate = useNavigate();

  return (
    <Layout style={{ backgroundColor: "#70025cff", height: "100vh" }}>
        <Header style={{background: "#c6c5c3ff" }}>
        <Menu mode="horizontal" style={{ display: "flex", alignItems: "center", backgroundColor: "#c6c5c3ff" }}>
          <Menu.Item key="home" style={{paddingLeft:1000}} onClick={() => navigate("/home")}>
            Home
          </Menu.Item>

          <Menu.Item key="login" onClick={() => navigate("/fictionbooks")}>
           Fiction Books
          </Menu.Item>

          <Menu.Item key="products" onClick={() => navigate("/mysterybooks")}>
           Mystery Books
          </Menu.Item>
          <Menu.Item key="products" onClick={() => navigate("/")}>
           Log Out
          </Menu.Item>
        </Menu>
      </Header>
    <div
      style={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#70025cff",
        padding: 20,
      }}
    >
      <Card
        style={{
          width: 450,
          borderRadius: 16,
          textAlign: "center",
          boxShadow: "0px 8px 30px rgba(0,0,0,0.1)",
        }}
      >
        <Title level={2}>Welcome to Book Store!</Title>

        <Paragraph style={{ marginBottom: 30, color: "#555" }}>
          Explore books and gain knowledge!
        </Paragraph>

        <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
            <Button style={{backgroundColor:'#70025cff'}}
            type="primary"
            size="large"
            block
            onClick={() => navigate("/fictionbooks")}
          >
        Fiction Books
          </Button>
          <Button style={{backgroundColor:'#70025cff'}}
            type="primary"
            size="large"
            block
            onClick={() => navigate("/mysterybooks")}
          >
        Mystery Books
          </Button>
        </div>
      </Card>
    </div>
    </Layout>
  );
};

export default Home;
