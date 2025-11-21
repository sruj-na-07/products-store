import { Typography, Button} from "antd";
const { Title, Paragraph} = Typography;
import { useNavigate } from "react-router-dom";


const Welcome = () => {
    const navigate = useNavigate();
    return (
        <div style={{ backgroundColor:'#70025cff',textAlign: 'center',height:'100vh'}}>
            <Title style={{color:'white', paddingTop:250, fontSize:50}} >Welcome to Books Store!</Title>
            <Paragraph style={{color:'white'}}>Glad to see you!
            Explore..</Paragraph>
            <Button type="primary" size="large" style={{ backgroundColor:'#593feeff'}} onClick={()=>navigate('/login')}>Login</Button>
        </div>

    )
}
export default Welcome;