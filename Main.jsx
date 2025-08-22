import {Image} from "react-bootstrap"
const Main=(props)=>{
    if(props.video===null) return <h1>loading..</h1>
    const videosrc = `https://www.youtube.com/embed/${props.video.id.videoId}`;
    return(
        <div>
           <iframe src={videosrc} style={{width:"100%",height:"450px"}}>
           </iframe>
           <h4>{props.video.snippet.channelTitle}</h4>
           <h4>{props.video.snippet.description}</h4>
        </div>
    );
};
export default Main;