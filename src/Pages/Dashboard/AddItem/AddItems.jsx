import { useForm } from "react-hook-form";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import { FaUtensils } from "react-icons/fa";
import useAxiosPublic from "../../../hooks/useAxiosPublic";
import useAxios from "../../../hooks/useAxios";
import Swal from "sweetalert2";

const image_hosting_key = import.meta.env.VITE_IMAGE_HOSTING_KEY;
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`;

const AddItems = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const axiosPublic = useAxiosPublic();
    const axiosSecure = useAxios();

    const onSubmit = async (data) => {
        console.log(data);
        const imageFile = { image: data.image[0] };
        const res = await axiosPublic.post(image_hosting_api, imageFile, {
            headers: {
                'content-type': 'multipart/form-data'
            }
        });
        if (res.data.success) {
            // now send the data to the server
            const menuItem = {
                name: data.name,
                category: data.category,
                price: parseFloat(data.price),
                recipe: data.recipe,
                image: res.data.data.display_url
            }
            // 
            const menuRes = await axiosSecure.post('/menu', menuItem)
            if (menuRes.data.insertedId) {
                Swal.fire({
                    title: "Good job!",
                    text: "You clicked the button!",
                    icon: "success"
                });
            }
            console.log(menuRes.data);
        }
        console.log(res.data);
    };

    return (
        <div className="space-y-6">
            <SectionTitle heading="Add an Item" subHeading="What's new?" />

            {/* Form Card */}
            <div className="rounded-2xl border border-base-300 bg-base-100 shadow-sm">
                <div className="p-6 sm:p-8">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Recipe name */}
                        <div>
                            <label className="text-sm font-semibold text-base-content">
                                Recipe Name
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. Roast Duck Breast"
                                className="input input-bordered mt-2 w-full rounded-2xl"
                                {...register("name", { required: "Recipe name is required" })}
                            />
                            {errors.name && (
                                <p className="mt-1 text-xs text-error">{errors.name.message}</p>
                            )}
                        </div>

                        {/* Category + Price */}
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div>
                                <label className="text-sm font-semibold text-base-content">
                                    Category
                                </label>
                                <select
                                    className="select select-bordered mt-2 w-full rounded-2xl"
                                    defaultValue=""
                                    {...register("category", { required: "Category is required" })}
                                >
                                    <option value="" disabled>
                                        Select a category
                                    </option>
                                    <option value="salad">Salad</option>
                                    <option value="pizza">Pizza</option>
                                    <option value="soup">Soup</option>
                                    <option value="dessert">Dessert</option>
                                    <option value="drinks">Drinks</option>
                                </select>
                                {errors.category && (
                                    <p className="mt-1 text-xs text-error">{errors.category.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-base-content">
                                    Price
                                </label>
                                <div className="relative mt-2">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/60">
                                        $
                                    </span>
                                    <input
                                        type="number"
                                        step="0.01"
                                        placeholder="14.50"
                                        className="input input-bordered w-full rounded-2xl pl-9"
                                        {...register("price", { required: "Price is required" })}
                                    />
                                </div>
                                {errors.price && (
                                    <p className="mt-1 text-xs text-error">{errors.price.message}</p>
                                )}
                            </div>
                        </div>

                        {/* Details */}
                        <div>
                            <label className="text-sm font-semibold text-base-content">
                                Details
                            </label>
                            <textarea
                                className="textarea textarea-bordered mt-2 w-full rounded-2xl min-h-35"
                                placeholder="Write a short, tasty description..."
                                {...register("recipe", { required: "Details are required" })}
                            />
                            {errors.recipe && (
                                <p className="mt-1 text-xs text-error">{errors.recipe.message}</p>
                            )}
                        </div>

                        {/* File */}
                        <div className="rounded-2xl border border-base-300 bg-base-200/40 p-5">
                            <label className="text-sm font-semibold text-base-content">
                                Choose Image
                            </label>

                            <input
                                type="file"
                                className="file-input file-input-bordered mt-3 w-full rounded-2xl"
                                {...register("image", { required: "Image is required" })}
                            />

                            {errors.image && (
                                <p className="mt-2 text-xs text-error">{errors.image.message}</p>
                            )}

                            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-base-content/60">
                                <span className="badge badge-outline">PNG</span>
                                <span className="badge badge-outline">JPG</span>
                                <span className="badge badge-outline">Clear photo</span>
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="flex items-center justify-end">
                            <button type="submit" className="btn btn-primary rounded-2xl px-8 gap-2">
                                <FaUtensils />
                                Add Item
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddItems;
