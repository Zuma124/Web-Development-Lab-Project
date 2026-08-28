import {Link} from "react-router-dom";

const ErrorPage = () => {
    <div  className="Error">
        <h1>ERROR</h1>
        <p>Щось пішло не так.</p>
        <Link to ="/">Home</Link>
    </div>
}

export default ErrorPage;