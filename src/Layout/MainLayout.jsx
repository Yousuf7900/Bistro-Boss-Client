import { Outlet, useLocation } from "react-router";
import Footer from "../Pages/shared/Footer";
import NavBar from "../Pages/shared/NavBar";

const MainLayout = () => {
    const location = useLocation();
    const noHeader = location.pathname.includes('login') || location.pathname.includes('register');
    return (
        <div>
            {noHeader || <nav>
                <NavBar></NavBar>
            </nav>}
            <div className="content">
                <Outlet></Outlet>
            </div>
            {noHeader || <footer>
                <Footer></Footer>
            </footer>}
        </div>
    );
};

export default MainLayout;