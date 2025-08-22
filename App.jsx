import SearchInput from "./components/SearchInput"
import Main from "./components/Main"
import List from "./components/List"
import 'bootstrap/dist/css/bootstrap.min.css'
import {Container,Row,Col} from "react-bootstrap";
import { useEffect, useState } from "react";
import Youtube from "./api/Youtube";
function App() {
  const [listvideos,setlistvideos]=useState([]);
  const [mainvideo,setmainvideo]=useState(null);
  async function getData(searchitem){
    const response = await Youtube.get("search", {
      params: {
        part: "snippet",
        maxResults: 5,
        key: "AIzaSyC6xZtnDvlY_u3AvHcUm347E_AjZ9KDex4",
        q:searchitem,
      },
    });
    setlistvideos(response.data.items);
    setmainvideo(response.data.items[0]);
    //console.log(response.data);
  }
  const handlevideoselect=(selectedVideo)=>{
    setmainvideo(selectedVideo);
    
  };
  useEffect(()=>{
  //getData(" srk songs");
  },[]);
  return(
    <Container>
        <SearchInput onsearch={getData}/>
        <Row>
          <Col sm={8}>
            <Main video={mainvideo}/>
          </Col>
          <Col sm={4}>
            <List list={listvideos} onVideoSelect={handlevideoselect} />
          </Col>
        </Row>
    </Container>
  );

}
export default App;

