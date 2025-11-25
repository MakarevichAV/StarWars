import {useContext} from "react";
import {SWContext} from "../utils/context.js";

const NavItem = ({itemTitle}) => {
    const {setPage} = useContext(SWContext);
    return (
        <li
            onClick={() => setPage(itemTitle)}
            className="nav-item btn btn-danger mx-1 border-warning"
        >{itemTitle}</li>
    )
}

export default NavItem;