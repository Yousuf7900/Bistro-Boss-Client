const MenuItem = ({ item }) => {
    const { name, price, image, recipe } = item;

    return (
        <div className="flex gap-4 items-start">
            <img style={{ borderRadius: '0 200px 200px 200px' }}
                src={image}
                alt={name}
                className="w-24 h-24 rounded-lg object-cover"
            />

            <div className="flex-1">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold uppercase">
                        {name} ------------------
                    </h3>
                    <p className="text-yellow-600 font-medium">
                        ${price}
                    </p>
                </div>

                <p className="mt-1 text-sm text-base-content/70">
                    {recipe}
                </p>
            </div>
        </div>
    );
};

export default MenuItem;
