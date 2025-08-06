import Image from "next/image";
import { Card } from "@material-tailwind/react";
import Link from "next/link";

const Categories = () => {

    return (
        <div>
        <div className="flex flex-wrap pb-9 ">
            <div className="pl-5 sm:pb-8 sm:pr-12">
                <Link href='/getStarted/mainHeader/categoryId'>
            <Card className="w-40 h-20  flex items-center justify-center bg-[#D9D9D9] " >
                <div className="">
                <Image src='/phone_case.svg' alt='' width='60' height='10' />
                </div>
            </Card>
            </Link>
            <div className=" flex items-center justify-center">Phones & Tablets</div>
            </div>
            {/*  */}

            <div className="pl-5 ">
            <Card className="w-40 h-20  flex items-center justify-center bg-[#D9D9D9] ">
                <div className="">
                <Image src='/grocery.svg' alt='' width='100' height='10' />
                </div>
            </Card>
            <div className=" flex items-center justify-center">Groceries</div>
            </div>

            <div className="pl-5 sm:pb-8 sm:pr-12">
            <Card className="w-40 h-20  flex items-center justify-center bg-[#D9D9D9] ">
                <div className="">
                <Image src='/laptop_sale.svg' alt='' width='100' height='10' />
                </div>
            </Card>
            <div className=" flex items-center justify-center">Computing Deals</div>
            </div>

            <div className="pl-5">
            <Card className="w-40 h-20  flex items-center justify-center bg-[#D9D9D9] ">
                <div className="">
                {/* <Image src='/laptop_sale.svg' alt='' width='100' height='10' /> */}
                </div>
            </Card>
            <div className=" flex items-center justify-center">Televisions</div>
            </div>

            <div className="pl-5 sm:pb-8 sm:pr-12">
            <Card className="w-40 h-20  flex items-center justify-center bg-[#D9D9D9] ">
                <div className="">
                {/* <Image src='/laptop_sale.svg' alt='' width='100' height='10' /> */}
                </div>
            </Card>
            <div className=" flex items-center justify-center">Fridges</div>
            </div>

            {/*  */}
            <div className="pl-5">
            <Card className="w-40 h-20  flex items-center justify-center bg-[#D9D9D9] ">
                <div className="">
                <Image src='/sneakers.svg' alt='' width='100' height='10' />
                </div>
            </Card>
            <div className=" flex items-center justify-center">Sneakers</div>
            </div>
        </div>


        <div className="flex flex-wrap">
            <div className="pl-5 sm:pb-8 sm:pr-12">
            <Card className="w-40 h-20  flex items-center justify-center bg-[#D9D9D9] ">
                <div className="">
                <Image src='/headset.svg' alt='' width='70' height='10' />
                </div>
            </Card>
            <div className=" flex items-center justify-center">Mobile Accessories </div>
            </div>
            {/*  */}

            <div className="pl-5">
            <Card className="w-40 h-20  flex items-center justify-center bg-[#D9D9D9] ">
                <div className="">
                <Image src='/grocery.svg' alt='' width='100' height='10' />
                </div>
            </Card>
            <div className=" flex items-center justify-center">Groceries</div>
            </div>

            <div className="pl-5 sm:pb-8 sm:pr-12">
            <Card className="w-40 h-20  flex items-center justify-center bg-[#D9D9D9] ">
                <div className="">
                <Image src='/shopping.svg' alt='' width='100' height='10' />
                </div>
            </Card>
            <div className=" flex items-center justify-center">Computing Deals</div>
            </div>

            <div className="pl-5">
            <Card className="w-40 h-20  flex items-center justify-center bg-[#D9D9D9] ">
                <div className="">
                {/* <Image src='/laptop_sale.svg' alt='' width='100' height='10' /> */}
                </div>
            </Card>
            <div className=" flex items-center justify-center">Televisions</div>
            </div>

            <div className="pl-5 sm:pb-8 sm:pr-12">
            <Card className="w-40 h-20  flex items-center justify-center bg-[#D9D9D9] ">
                <div className="">
                {/* <Image src='/laptop_sale.svg' alt='' width='100' height='10' /> */}
                </div>
            </Card>
            <div className=" flex items-center justify-center">Fridges</div>
            </div>

            {/*  */}
            <div className="pl-5">
            <Card className="w-40 h-20  flex items-center justify-center bg-[#D9D9D9] ">
                <div className="">
                <Image src='/watches.svg' alt='' width='100' height='10' />
                </div>
            </Card>
            <div className=" flex items-center justify-center">Watches</div>
            </div>
        </div>
        </div>
    )
}


export default Categories;