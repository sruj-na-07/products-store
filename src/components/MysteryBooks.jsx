import { Row, Col, Card } from "antd";
const { Meta } = Card;
import { useState, useEffect } from "react";
import axios from "axios";

const Products = () => {
  const [productCard, setProductCard] = useState([]);

  const url = "https://gutendex.com/books/?topic=mystery";

  const getData = async () => {
    try {
      const response = await axios.get(url);
      setProductCard(response.data.results); // mystery book list
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <Row
        style={{ margin: 20 }}
        gutter={[20, 20]}
        justify="center"
      >
        {productCard.map((item) => (
          <Col key={item.id}>
            <Card
              style={{ width: 280 }}
              cover={
                <img
                  draggable={false}
                  alt={item.title}
                  src={
                    item.formats["image/jpeg"]
                      ? item.formats["image/jpeg"]
                      : "https://via.placeholder.com/280x200?text=No+Image"
                  }
                  style={{ height: 200, objectFit: "cover" }}
                />
              }
            >
              <Meta
                title={item.title}
                description={
                  item.authors.length > 0
                    ? item.authors[0].name
                    : "Unknown Author"
                }
              />
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default Products;
