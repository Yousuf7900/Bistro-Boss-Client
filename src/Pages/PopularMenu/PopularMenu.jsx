// import { useEffect, useState } from "react";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import MenuItem from "../MenuItem/MenuItem";
import useMenu from "../../hooks/useMenu";

const PopularMenu = () => {
    const [menu] = useMenu();
    const popular = menu.filter(item => item.category === 'popular');

    // const [menu, setMenu] = useState([]);
    // useEffect(() => {
    //     fetch('menu.json')
    //         .then(res => res.json())
    //         .then(data => {
    //             const popularItems = data.filter(item => item.category === 'popular')
    //             setMenu(popularItems);
    //         })
    // }, [])

    return (
        <section>
            <SectionTitle
                heading={"FROM OUR MENU"}
                subHeading={"---Check it out---"}
            >
            </SectionTitle>
            <div className="grid my-10 grid-cols-1 md:grid-cols-2 gap-8">
                {
                    popular.map(item => (
                        <MenuItem key={item._id} item={item} />
                    ))
                }
            </div>

        </section>
    );
};

export default PopularMenu;