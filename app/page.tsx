export default function() {
     const orders = [
      {
        id: "Order no",
        name: "Recipient Name",
      address: "Mailing Address",
      status: "Delivery status",
     
      },


    {
      id: "#56889",
      name: "Albert Flores",
      address: "8502 Preston Rd. Inglewood, Maine 98380",
      status: "Delivered",
      color: "bg-green-100 text-green-500",
    },
    {
      id: "#50924",
      name: "Marvin McKinney",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      status: "Pending",
      color: "bg-yellow-100 text-yellow-500",
    },
    {
      id: "#69398",
      name: "Cody Fisher",
      address: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
      status: "Pending",
      color: "bg-yellow-100 text-yellow-500",
    },
    {
      id: "#50929",
      name: "Darlene Robertson",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      status: "Delivered",
      color: "bg-green-100 text-green-500",
    },
    {
      id: "#63508",
      name: "Esther Howard",
      address: "3891 Ranchview Dr. Richardson, California 62639",
      status: "Failed",
      color: "bg-red-100 text-red-400",
    },
    {
      id: "#36683",
      name: "Jenny Wilson",
      address: "3517 W. Gray St. Utica, Pennsylvania 57867",
      status: "Pending",
      color: "bg-yellow-100 text-yellow-500",
    },
    {
      id: "#89281",
      name: "Theresa Webb",
      address: "2972 Westheimer Rd. Santa Ana, Illinois 85486",
      status: "Delivered",
      color: "bg-green-100 text-green-500",
    },
    {
      id: "#35760",
      name: "Cameron Williamson",
      address: "4140 Parker Rd. Allentown, New Mexico 31134",
      status: "Delivered",
      color: "bg-green-100 text-green-500",
    },
    {
      id: "#92019",
      name: "Savannah Nguyen",
      address: "6391 Elgin St. Celina, Delaware 10299",
      status: "Delivered",
      color: "bg-green-100 text-green-500",
    },
    {
      id: "#72173",
      name: "Bessie Cooper",
      address: "2464 Royal Ln. Mesa, New Jersey 45463",
      status: "Failed",
      color: "bg-red-100 text-red-400",
    },
  ];



  const list =[ "Overview", "Orders", "Transactions", "Products", "Customers", "Settings"] 


  return(
    <div>
      <div className="bg-white flex justify-left items-center w-full h-[10vh]"><h1 className="font-extrabold text-black text-3xl p-2">SHEEN</h1></div>

      {/* //nav ends */}

   <div className="flex">
     <div className="bg-white w-[18vw] h-screen flex-col flex  text-start p-2">
    {list.map((item, index) => {
      return (
        <div key={index} className="w-full hover:bg-purple-100 h-10 flex flex-col    justify-center  px-4 rounded-sm cursor-pointer">
          <h1 className="text-sm font-bold hover:text-purple-500 ">{item}</h1>
        </div>
      );
     })
    }
    </div>



{/* second part */}

    <div className="flex flex-col px-10 p-4 h-screen bg-[#e1f0f5] w-[80vw]">
      <h1 className="text-2xl font-semibold">Order</h1>
      <h1 className="text-xs mb-2">Stay up to date with all order sales</h1>
     

    <div>
       <div className="w-full h-[10vh] p-2 my-2 bg-white flex justify-between items-center">
        <div>
           <input className="bg-[#e1f0f5] w-[65vh] h-8 rounded-sm text-sm text-gray-500 placeholder:text-gray-500 p-2" type="text" placeholder="&#128269; Search orders" />
        </div>

        <div className="flex ">
          <h1 className="text-xs px-2">Filter:<span className="font-semibold">All orders</span> </h1>
          <h1 className="text-xs px-2">Sort:<span className="font-semibold">This month</span></h1>
        </div>
      </div>


<div className="w-full h-[80vh] p-3 my-2 bg-white flex flex-col gap-2">
  {
    orders.map((order, index) => {
      return (
        <div
          key={index}
          className="grid grid-cols-[80px_1fr_2fr_120px] gap4 text-sm py-2 items-start"
        >
          <p>{order.id}</p>
          <h1>{order.name}</h1>
          <h1>{order.address}</h1>
          <h1 className={order.color}>{order.status}</h1>
        </div>
      );
    })
  }
</div>
      </div>
    </div>


    </div>

   
   </div>

   
  )
} 