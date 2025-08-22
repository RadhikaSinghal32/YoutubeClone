import ListItem from "./ListItem";

const List=(props)=>{
    return(
        <>
           {props.list.map((item,idx) =>(
                <ListItem myitem={item} onVideoSelect={props.onVideoSelect} />
           ))}
        </>
    );
};
export default List;