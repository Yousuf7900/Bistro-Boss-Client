import { Link } from "react-router-dom";
import MenuItem from "../../MenuItem/MenuItem";

const MenuCategory = ({ items }) => {
    return (
        <div className="max-w-6xl mx-auto px-4">

            {/* Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
                {items.map(item => (
                    <MenuItem key={item._id} item={item} />
                ))}
            </div>

            {/* CTA */}
            <div className="text-center pb-5">
                <Link to={'/order'}>
                    <button className="btn btn-outline border-b-4 border-black text-black
                        hover:bg-amber-100 hover:text-amber-900 transition">
                        ORDER YOUR FAVORITE FOOD
                    </button>
                </Link>
            </div>

        </div>
    );
};

export default MenuCategory;
