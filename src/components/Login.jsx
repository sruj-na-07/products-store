import Home from "./Home";
import { Form, Input, Button, Checkbox, Typography } from "antd";
import { useNavigate } from "react-router-dom";

const { Title } = Typography;

const Login = () => {
  const navigate = useNavigate();

  const onFinish = (values) => {
    console.log("Success:", values);
    navigate("/home"); // values contains all the inputs.
  };
  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
    alert("please enter the correct details!");
    navigate("/login");
  };

  return (
    <div>
      <Form
        style={{
          backgroundColor:'#70025cff',
          width: "600px",
          height: "600px",
          alignItems: "center",
          padding: "40px",
          borderRadius: "10px",
          marginLeft: "430px",
          marginTop: "80px",
        }}
        onFinish={onFinish} // This executes when all fields are correct.
        onFinishFailed={onFinishFailed} //This executes when all fields are not correct.
      >
        <Title
          level={2}
          style={{ textAlign: "center", color: "white", marginBottom: "30px" }}
        >
          Welcome to login page!
        </Title>

        <Form.Item
          label="Company Code"
          name="companycode" //stores the value.
          rules={[
            { required: true, message: "Please enter the Company Code!" },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="E-mail"
          name="email"
          rules={[
            { type: "email", message: "Not a valid E-mail!" },
            { required: true, message: "Please enter the E-mail!" },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[
            { required: true, message: "Please enter the password!" },
            { min: 6, message: "Password must be atleast 6 characters!" },
          ]}
        >
          <Input.Password />
        </Form.Item>

        <Form.Item name="remember" valuePropName="checked" label={null}>
          <Checkbox style={{ color: "white" }}>Remember me</Checkbox>
        </Form.Item>

        <Form.Item label={null}>
          <Button
            type="primary"
            style={{ backgroundColor:'#593feeff'}}
            htmlType="submit"
            onClick={() => navigate("/home")}
          >
            Login
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};
export default Login;
