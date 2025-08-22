import { InputGroup,Form ,Button} from "react-bootstrap";
import { useState } from "react";


const SearchInput=({onsearch})=>{
    const [searchterm,setsearchterm]=useState("");
    const submitHandler=()=>{
        //console.log(searchterm);
        onsearch(searchterm);
    };
    return(
        <div>
            <InputGroup className="mt-3 mb-3">
            <Form.Control
                placeholder="Search..."
                value={searchterm}
                onChange={(e)=>setsearchterm(e.target.value)}
            />
            <Button variant="primary" onClick={submitHandler}>Search</Button>
            </InputGroup>
        </div>
    );
};
export default SearchInput;