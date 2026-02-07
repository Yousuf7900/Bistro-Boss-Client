import { Helmet } from "react-helmet-async";
import menuImg from "../../Images/menu/banner3.jpg";
import dessertImg from "../../Images/menu/dessert-bg.jpeg";
import pizzaImg from "../../Images/menu/pizza-bg.jpg";
import saladImg from "../../Images/menu/salad-bg.jpg";
import soupImg from "../../Images/menu/soup-bg.jpg";

import Cover from "../../components/Cover/Cover";
import useMenu from "../../hooks/useMenu";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import MenuCategory from "./MenuCategory/MenuCategory";

const Menu = () => {
    const [menu] = useMenu();

    const offered = menu.filter((item) => item.category === "offered");
    const dessert = menu.filter((item) => item.category === "dessert");
    const pizza = menu.filter((item) => item.category === "pizza");
    const soup = menu.filter((item) => item.category === "soup");
    const salad = menu.filter((item) => item.category === "salad");

    return (
        <div>
            <Helmet>
                <title>Bistro Boss | Menu</title>
            </Helmet>

            {/* Main cover */}
            <Cover img={menuImg} title="OUR MENU" desc="Would you like to try a dish?" />

            {/* Today's offer */}
            <SectionTitle subHeading="---Don't miss---" heading="TODAY'S OFFER" />
            <MenuCategory items={offered} />

            {/* Dessert */}
            <Cover img={dessertImg} title={"DESSERTS"} desc="Sweet treats to finish your meal." />
            <MenuCategory items={dessert}/>

            {/* Pizza */}
            <Cover img={pizzaImg} title="PIZZA" desc="Hot, cheesy and freshly baked." />
            <MenuCategory items={pizza} />

            {/* Soup */}
            <Cover img={soupImg} title="SOUP" desc="Warm and comforting bowls." />
            <MenuCategory items={soup} />

            {/* Salad */}
            <Cover img={saladImg} title="SALADS" desc="Fresh, crunchy and healthy." />
            <MenuCategory items={salad} />
        </div>
    );
};

export default Menu;
