import {Row,Col,Image} from "react-bootstrap";
const ListItem=(props)=>{
    //const listvideosrc=`https://www.youtube.com/embed/${props.myitem.id.videoId}`;
    const handleclick=()=>{
        props.onVideoSelect(props.myitem);
    };
    return(
        <div onClick={handleclick}>
            <Row className="mb-3">
                <Col sm={7}>
                <Image src={props.myitem.snippet.thumbnails.high.url} rounded 
                      style={{width:"100%",height:"130px"}}
                ></Image>
                </Col>
                <Col sm={5}>
                    <h5>{props.myitem.snippet.title}</h5>
                </Col>
            </Row>
        </div>
    );
};
export default ListItem