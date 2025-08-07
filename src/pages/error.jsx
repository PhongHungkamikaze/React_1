import { Button, Result } from "antd";
import { Link, useRouteError } from "react-router-dom";
export default function ErrorPage() {
    const error = useRouteError();
    return (
        <div id="error-page">

            <Result
                status="404"
                title="opps!"
                subTitle={error.statusText || error.message}
                extra={<Button type="primary">
                    <Link to='/'><span>Back to homepage</span></Link></Button>}
            />
        </div>

    );
}