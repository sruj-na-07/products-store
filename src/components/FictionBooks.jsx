import { Row, Col, Card } from "antd";
const { Meta } = Card;
import { useState, useEffect } from "react";
import axios from "axios";

const FictionBooks= () => {
  const [books, setBooks] = useState([]);

  const url = "https://gutendex.com/books/";

  const getData = async () => {
    try {
      const response = await axios.get(url);
      setBooks(response.data.results); // results array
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
        {books.map((item) => (
          <Col key={item.id}>
            <Card
              style={{ width: 280 }}
              cover={
                <img
                  draggable={false}
                  alt={item.title}
                  src={item.formats["image/jpeg"]}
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

export default FictionBooks;
