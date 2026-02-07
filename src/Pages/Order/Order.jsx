import { useState } from "react";
import Cover from "../../components/Cover/Cover";
import orderCover from "../../Images/shop/banner2.jpg";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import useMenu from "../../hooks/useMenu";
import { Helmet } from "react-helmet-async";
import OrderTab from "./OrderTab";

const Order = () => {
    const [tabIndex, setTabIndex] = useState(0);
    const [menu] = useMenu();

    const offered = menu.filter((item) => item.category === "offered");
    const dessert = menu.filter((item) => item.category === "dessert");
    const pizza = menu.filter((item) => item.category === "pizza");
    const soup = menu.filter((item) => item.category === "soup");
    const salad = menu.filter((item) => item.category === "salad");

    return (
        <div>
            <Helmet>
                <title>Bistro Boss | Order Food</title>
            </Helmet>

            <Cover img={orderCover} title="ORDER FOOD" desc="Would you like to try a dish?" />

            <div className="max-w-6xl mx-auto py-16 px-4">
                <Tabs selectedIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
                    <TabList className="flex justify-center gap-8 border-b mb-12 uppercase font-semibold text-sm">
                        <Tab className="cursor-pointer pb-2 outline-none" selectedClassName="border-b-2 border-yellow-600 text-yellow-600">
                            Salad
                        </Tab>
                        <Tab className="cursor-pointer pb-2 outline-none" selectedClassName="border-b-2 border-yellow-600 text-yellow-600">
                            Pizza
                        </Tab>
                        <Tab className="cursor-pointer pb-2 outline-none" selectedClassName="border-b-2 border-yellow-600 text-yellow-600">
                            Soup
                        </Tab>
                        <Tab className="cursor-pointer pb-2 outline-none" selectedClassName="border-b-2 border-yellow-600 text-yellow-600">
                            Dessert
                        </Tab>
                        <Tab className="cursor-pointer pb-2 outline-none" selectedClassName="border-b-2 border-yellow-600 text-yellow-600">
                            Offered
                        </Tab>
                    </TabList>

                    <TabPanel>
                        <OrderTab items={salad} />
                    </TabPanel>

                    <TabPanel>
                        <OrderTab items={pizza} />
                    </TabPanel>

                    <TabPanel>
                        <OrderTab items={soup} />
                    </TabPanel>

                    <TabPanel>
                        <OrderTab items={dessert} />
                    </TabPanel>

                    <TabPanel>
                        <OrderTab items={offered} />
                    </TabPanel>
                </Tabs>
            </div>
        </div>
    );
};

export default Order;
